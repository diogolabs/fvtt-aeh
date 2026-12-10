/**
 * Sistema de Combate Player-Facing de Aventuras na Era Hiboriana (Opção 2 — Ordem Livre por Rodada).
 *
 * Regras oficiais:
 * - Não existe rolagem de iniciativa (1D10).
 * - Personagens (e Companheiros Animais) agem primeiro, em ordem livre escolhida pelo grupo.
 *   Cada herói possui um marcador "Agiu nesta rodada", resetado ao avançar a rodada.
 * - Adversários não têm turno próprio: ficam marcados como "Reativos" e só agem em Reação
 *   quando um jogador falha em um teste/ataque.
 */
export class AehCombat extends Combat {
  static GROUP_ORDER = {
    personagem: 0,
    animal: 1,
    adversario: 2,
    dominio: 3
  };

  /**
   * Ordena combatentes por grupo (Personagens -> Animais -> Adversários Reativos),
   * sem depender de valores rolados de iniciativa.
   * @override
   */
  _sortCombatants(a, b) {
    const ga = AehCombat.GROUP_ORDER[a.actor?.type] ?? 4;
    const gb = AehCombat.GROUP_ORDER[b.actor?.type] ?? 4;
    if (ga !== gb) return ga - gb;

    // Dentro do grupo de heróis, quem ainda não agiu aparece primeiro opcionalmente?
    // Mantemos ordem estável por nome para não "pular" a lista ao clicar em Agiu.
    const nameDiff = String(a.name || "").localeCompare(String(b.name || ""), "pt-BR");
    if (nameDiff !== 0) return nameDiff;
    return String(a.id).localeCompare(String(b.id));
  }

  /**
   * Em AEH não existe iniciativa rolada com dados.
   * @override
   */
  async rollInitiative(ids, options = {}) {
    ui.notifications?.info("Em Aventuras na Era Hiboriana não há rolagem de iniciativa: os jogadores agem em ordem livre e os adversários apenas reagem.");
    return this;
  }

  /** @override */
  async rollAll(options = {}) {
    return this.rollInitiative([], options);
  }

  /** @override */
  async rollNPC(options = {}) {
    return this.rollInitiative([], options);
  }

  /**
   * Alterna o estado "Já agiu nesta rodada" de um Personagem / Companheiro Animal.
   */
  async toggleCombatantActed(combatantId) {
    const combatant = this.combatants.get(combatantId);
    if (!combatant) return null;
    if (combatant.actor?.type === "adversario") return null;

    const agiuAtual = Boolean(combatant.getFlag("aeh", "agiu"));
    return combatant.setFlag("aeh", "agiu", !agiuAtual);
  }

  /**
   * Reseta o marcador "Já agiu" de todos os combatentes para o início de uma nova rodada.
   */
  async resetActedFlags() {
    const updates = this.combatants
      .filter((c) => Boolean(c.getFlag("aeh", "agiu")))
      .map((c) => ({ _id: c.id, "flags.aeh.agiu": false }));
    if (updates.length > 0) {
      await this.updateEmbeddedDocuments("Combatant", updates);
    }
  }

  /**
   * Inicia o combate na Rodada 1 sem iniciativa rolada, resetando marcadores de ação.
   * @override
   */
  async startCombat() {
    await this.resetActedFlags();
    const firstHeroIndex = this.turns.findIndex((c) => c.actor?.type !== "adversario");
    return this.update({
      round: 1,
      turn: firstHeroIndex >= 0 ? firstHeroIndex : 0
    });
  }

  /**
   * Ao avançar a rodada, limpa os marcadores "Agiu" de todos os heróis.
   * @override
   */
  async nextRound() {
    await this.resetActedFlags();
    const firstHeroIndex = this.turns.findIndex((c) => c.actor?.type !== "adversario");
    const advanceTime = Math.max(this.turns.length - (this.turn ?? 0), 0) * CONFIG.time.turnTime;
    const round = (this.round ?? 0) + 1;
    return this.update(
      { round, turn: firstHeroIndex >= 0 ? firstHeroIndex : 0 },
      { advanceTime, direction: 1 }
    );
  }

  /**
   * Ao avançar turno manualmente, pula Adversários (eles não têm turno, apenas Reação).
   * @override
   */
  async nextTurn() {
    const turns = this.turns;
    if (!turns.length) return this;

    const currentTurn = this.turn ?? -1;
    for (let i = currentTurn + 1; i < turns.length; i++) {
      if (turns[i].actor?.type !== "adversario") {
        return this.update({ turn: i }, { advanceTime: CONFIG.time.turnTime, direction: 1 });
      }
    }
    return this.nextRound();
  }

  /**
   * Ao voltar turno manualmente, pula Adversários.
   * @override
   */
  async previousTurn() {
    const turns = this.turns;
    if (!turns.length) return this;

    const currentTurn = this.turn ?? 0;
    for (let i = currentTurn - 1; i >= 0; i--) {
      if (turns[i].actor?.type !== "adversario") {
        return this.update({ turn: i }, { advanceTime: -CONFIG.time.turnTime, direction: -1 });
      }
    }
    return this.previousRound();
  }
}

/**
 * Adapta o Combat Tracker do Foundry (v13/v14) para o modelo Player-Facing de AEH:
 * - Oculta botões de rolagem de iniciativa (1D10).
 * - Para Heróis/Animais: botão "Livre / Agiu" por rodada (Ordem Livre / Popcorn).
 * - Para Adversários: selo "Reativo" + botão rápido para disparar Reação.
 */
export function enhanceCombatTrackerHTML(app, html) {
  const root = html instanceof HTMLElement ? html : html?.[0];
  if (!root) return;

  const combat = app?.viewed ?? game.combat;
  if (!combat) return;

  // Oculta controles de "Rolar Todos" / "Rolar NPCs"
  root
    .querySelectorAll('[data-action="rollAll"], [data-action="rollNPC"], .combat-control[data-control="rollAll"], .combat-control[data-control="rollNPC"]')
    .forEach((btn) => {
      btn.style.display = "none";
    });

  // Ajusta cada linha de combatente
  root.querySelectorAll("li.combatant").forEach((li) => {
    const combatantId = li.dataset.combatantId;
    const combatant = combat.combatants.get(combatantId);
    if (!combatant) return;

    const actor = combatant.actor;
    const isAdversario = actor?.type === "adversario";
    const agiu = Boolean(combatant.getFlag("aeh", "agiu"));

    li.classList.toggle("aeh-combatant-adversario", isAdversario);
    li.classList.toggle("aeh-combatant-acted", !isAdversario && agiu);

    const initSlot = li.querySelector(".token-initiative");
    if (!initSlot) return;

    // Evita duplicação caso o hook dispare novamente no mesmo DOM
    initSlot.innerHTML = "";

    if (isAdversario) {
      const wrap = document.createElement("div");
      wrap.className = "aeh-tracker-reactive-wrap";
      wrap.innerHTML = `
        <span class="aeh-tracker-badge-reactive" title="Adversários não têm turno em AEH: eles reagem quando um jogador falha.">Reativo</span>
        <button type="button" class="aeh-tracker-btn aeh-tracker-btn-react" title="Disparar Reação de ${foundry.utils.escapeHTML(combatant.name)}">
          <i class="fas fa-bolt"></i>
        </button>
      `;
      const reactBtn = wrap.querySelector(".aeh-tracker-btn-react");
      reactBtn?.addEventListener("click", async (ev) => {
        ev.preventDefault();
        ev.stopPropagation();
        if (actor?.dispararReacaoAdversario) {
          await actor.dispararReacaoAdversario();
        }
      });
      initSlot.appendChild(wrap);
    } else {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = `aeh-tracker-btn aeh-tracker-btn-acted ${agiu ? "is-acted" : "is-ready"}`;
      btn.title = agiu
        ? "Já agiu nesta rodada (clique para marcar como livre novamente)"
        : "Ainda não agiu nesta rodada (clique ao concluir a ação)";
      btn.innerHTML = agiu
        ? `<i class="fas fa-check-circle"></i> Agiu`
        : `<i class="far fa-circle"></i> Livre`;

      btn.addEventListener("click", async (ev) => {
        ev.preventDefault();
        ev.stopPropagation();
        if (!combatant.isOwner && !game.user?.isGM) {
          ui.notifications?.warn("Apenas o dono do personagem ou o Mestre pode marcar esta ação.");
          return;
        }
        await combat.toggleCombatantActed(combatantId);
      });
      initSlot.appendChild(btn);
    }
  });
}
