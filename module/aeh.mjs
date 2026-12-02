import { AEH } from "./constants.mjs";
import {
  PersonagemDataModel,
  AdversarioDataModel,
  DominioDataModel,
  PericiaDataModel,
  QualidadeDataModel,
  FeiticoDataModel,
  ArmaDataModel,
  ArmaduraDataModel,
  EquipamentoDataModel,
  ArtefatoDataModel,
  ArmadilhaDataModel,
  MetaDataModel
} from "./data-models.mjs";
import { AehActor } from "./documents/actor.mjs";
import { AehItem } from "./documents/item.mjs";
import { AehPersonagemSheet, AehAdversarioSheet, AehDominioSheet } from "./sheets/actor-sheet.mjs";
import { AehItemSheet } from "./sheets/item-sheet.mjs";
import { AehOracleApp } from "./apps/oracle-dialog.mjs";
import { executeAehRoll, promptAehRollDialog } from "./dice/rolls.mjs";
import { ensureSystemCompendiumsPopulated, abrirCompendioSistema } from "./compendiums.mjs";

/**
 * Aplica as classes do tema Pergaminho & Sangue Hiboriano às janelas do sistema AEH.
 */
export function applyHiborianThemeToElement(element) {
  if (!element) return;
  const targets = [
    element,
    element.querySelector?.(".window-content"),
    element.querySelector?.(".aeh-sheet-container"),
    element.querySelector?.(".aeh-oracle-container")
  ].filter(Boolean);

  for (const el of targets) {
    el.classList.remove("theme-dark");
    el.classList.add("themed", "theme-light", "aeh-theme");
  }
}

Hooks.once("init", () => {
  console.log("AEH | Inicializando Aventuras na Era Hiboriana (Foundry VTT v13/v14)");

  CONFIG.AEH = AEH;

  // Classes de Documento
  CONFIG.Actor.documentClass = AehActor;
  CONFIG.Item.documentClass = AehItem;

  // DataModels (Foundry VTT v13 & v14)
  CONFIG.Actor.dataModels = {
    personagem: PersonagemDataModel,
    adversario: AdversarioDataModel,
    dominio: DominioDataModel
  };

  CONFIG.Item.dataModels = {
    pericia: PericiaDataModel,
    qualidade: QualidadeDataModel,
    feitico: FeiticoDataModel,
    arma: ArmaDataModel,
    armadura: ArmaduraDataModel,
    equipamento: EquipamentoDataModel,
    artefato: ArtefatoDataModel,
    armadilha: ArmadilhaDataModel,
    meta: MetaDataModel
  };

  // Helpers Handlebars
  if (!Handlebars.helpers.eq) Handlebars.registerHelper("eq", (a, b) => a === b);
  if (!Handlebars.helpers.gt) Handlebars.registerHelper("gt", (a, b) => Number(a) > Number(b));
  if (!Handlebars.helpers.add) Handlebars.registerHelper("add", (a, b) => Number(a || 0) + Number(b || 0));

  // Registro de Fichas (compatível com Foundry v13 e v14 sem depreciações)
  const DocumentSheetConfig = foundry.applications?.apps?.DocumentSheetConfig;
  if (DocumentSheetConfig?.registerSheet) {
    DocumentSheetConfig.registerSheet(Actor, "aeh", AehPersonagemSheet, {
      types: ["personagem"],
      makeDefault: true,
      label: "AEH.SheetPersonagem"
    });
    DocumentSheetConfig.registerSheet(Actor, "aeh", AehAdversarioSheet, {
      types: ["adversario"],
      makeDefault: true,
      label: "AEH.SheetAdversario"
    });
    DocumentSheetConfig.registerSheet(Actor, "aeh", AehDominioSheet, {
      types: ["dominio"],
      makeDefault: true,
      label: "AEH.SheetDominio"
    });
    DocumentSheetConfig.registerSheet(Item, "aeh", AehItemSheet, {
      types: ["pericia", "qualidade", "feitico", "arma", "armadura", "equipamento", "artefato", "armadilha", "meta"],
      makeDefault: true,
      label: "AEH.SheetItem"
    });
  } else {
    const ActorsCollection = foundry.documents?.collections?.Actors ?? Actors;
    const ItemsCollection = foundry.documents?.collections?.Items ?? Items;

    ActorsCollection.registerSheet("aeh", AehPersonagemSheet, {
      types: ["personagem"],
      makeDefault: true,
      label: "AEH.SheetPersonagem"
    });
    ActorsCollection.registerSheet("aeh", AehAdversarioSheet, {
      types: ["adversario"],
      makeDefault: true,
      label: "AEH.SheetAdversario"
    });
    ActorsCollection.registerSheet("aeh", AehDominioSheet, {
      types: ["dominio"],
      makeDefault: true,
      label: "AEH.SheetDominio"
    });
    ItemsCollection.registerSheet("aeh", AehItemSheet, {
      types: ["pericia", "qualidade", "feitico", "arma", "armadura", "equipamento", "artefato", "armadilha", "meta"],
      makeDefault: true,
      label: "AEH.SheetItem"
    });
  }

  // API global do sistema
  game.aeh = {
    AEH,
    AehOracleApp,
    executeAehRoll,
    promptAehRollDialog,
    abrirCompendioSistema,
    applyHiborianThemeToElement,
    openOracle: (options = {}) => new AehOracleApp(options).render({ force: true })
  };
});

Hooks.once("ready", async () => {
  await ensureSystemCompendiumsPopulated();
});

/**
 * Mantém fichas abertas de Domínio de Terras sincronizadas quando um Personagem vinculado
 * tem seus atributos/nome/qualidades atualizados ou é removido.
 */
function refreshLinkedDominios(actorId) {
  if (!actorId || !foundry.applications?.instances) return;
  for (const app of foundry.applications.instances.values()) {
    const doc = app?.document;
    if (doc?.documentName === "Actor" && doc.type === "dominio") {
      if (doc.system?.personagensIds?.includes(actorId)) {
        doc.prepareData();
        app.render();
      }
    }
  }
}

Hooks.on("updateActor", (actor) => {
  if (actor.type === "personagem") refreshLinkedDominios(actor.id);
});

Hooks.on("deleteActor", (actor) => {
  if (actor.type === "personagem") refreshLinkedDominios(actor.id);
});

/**
 * Ao adicionar uma Qualidade que concede bônus em Saúde/Postura/Vontade, soma também no valor atual.
 */
Hooks.on("createItem", async (item, options, userId) => {
  if (game.user?.id !== userId) return;
  const actor = item.parent;
  if (!actor || actor.type !== "personagem" || item.type !== "qualidade") return;

  const bS = Number(item.system?.bonusSaude || 0);
  const bP = Number(item.system?.bonusPostura || 0);
  const bV = Number(item.system?.bonusVontade || 0);
  const updates = {};
  if (bS) updates["system.saude.value"] = Number(actor.system.saude.value || 0) + bS;
  if (bP) updates["system.postura.value"] = Number(actor.system.postura.value || 0) + bP;
  if (bV) updates["system.vontade.value"] = Number(actor.system.vontade.value || 0) + bV;
  if (Object.keys(updates).length > 0) await actor.update(updates);
});

/**
 * Listeners interativos nos Cards de Chat (Foundry v13/v14 — renderChatMessageHTML)
 */
function bindChatCardListeners(message, htmlElement) {
  const root = htmlElement instanceof HTMLElement ? htmlElement : htmlElement[0];
  if (!root) return;

  root.querySelectorAll(".aeh-chat-btn").forEach((btn) => {
    if (btn.dataset.aehBound) return;
    btn.dataset.aehBound = "true";

    btn.addEventListener("click", async (ev) => {
      ev.preventDefault();
      const action = btn.dataset.action;
      const card = btn.closest(".aeh-chat-card");
      const actorId = card?.dataset?.actorId || message.speaker?.actor;
      const actor = game.actors?.get(actorId) || canvas?.tokens?.controlled?.[0]?.actor || game.user?.character;
      const getPlayerActor = () =>
        canvas?.tokens?.controlled?.[0]?.actor?.type === "personagem"
          ? canvas.tokens.controlled[0].actor
          : game.user?.character || game.actors?.find((a) => a.type === "personagem");

      if (action === "rerollVontade") {
        const rollConfig = message.flags?.aeh?.rollConfig;
        if (!actor || !rollConfig) {
          ui.notifications.warn("Personagem não encontrado para gastar Vontade.");
          return;
        }
        await actor.gastarVontadeParaRerolar(rollConfig);
      } else if (action === "salvarBonusMental") {
        if (!actor) return;
        const bonus = Number(btn.dataset.bonus || 0);
        const atual = Number(actor.system.bonusMentalFuturo || 0);
        await actor.update({ "system.bonusMentalFuturo": atual + bonus });
        ui.notifications.info(`${actor.name}: +${bonus} de Bônus Mental guardado!`);
      } else if (action === "aplicarCura") {
        if (!actor) return;
        const cura = Number(btn.dataset.cura || 0);
        const nova = Math.min(actor.system.saude.max, Number(actor.system.saude.value || 0) + cura);
        await actor.update({ "system.saude.value": nova });
        ui.notifications.info(`${actor.name} recuperou +${cura} Saúde (${nova}/${actor.system.saude.max}).`);
      } else if (action === "sofrerDano") {
        if (!actor) return;
        await actor.sofrerDano(Number(btn.dataset.dano || 0));
      } else if (action === "aplicarLoucura") {
        if (!actor) return;
        await actor.alterarMarcador("loucura", Number(btn.dataset.loucura || 1), "Falha em Teste de Loucura");
      } else if (action === "removerLoucura") {
        const alvo = getPlayerActor();
        if (!alvo) return;
        await alvo.alterarMarcador("loucura", -Number(btn.dataset.loucura || 1), "Tratamento");
      } else if (action === "defenderReacao") {
        const defensor = getPlayerActor();
        if (!defensor) {
          ui.notifications.warn("Selecione um Personagem para rolar a Defesa!");
          return;
        }
        await promptAehRollDialog({
          actor: defensor,
          titulo: `Defesa contra ${btn.dataset.nome || "Adversário"}`,
          atributo: btn.dataset.atributo || "corpo",
          pericia: btn.dataset.pericia || "Combate Corporal",
          tipoTeste: "defesa",
          perigoInicial: Number(btn.dataset.perigo || 10),
          danoReacaoInimigo: Number(btn.dataset.dano || 4)
        });
      } else if (action === "testarLoucuraAdversario") {
        const alvo = getPlayerActor();
        if (!alvo) {
          ui.notifications.warn("Selecione um Personagem para testar Loucura!");
          return;
        }
        await promptAehRollDialog({
          actor: alvo,
          titulo: `Resistir à Loucura: ${btn.dataset.nome || "Horror"}`,
          atributo: "mente",
          pericia: "Sobrevivência",
          tipoTeste: "loucura",
          perigoInicial: Number(btn.dataset.perigo || 10),
          loucuraAdversario: Number(btn.dataset.loucura || 1)
        });
      }
    });
  });
}

Hooks.on("renderChatMessageHTML", (message, html) => {
  bindChatCardListeners(message, html);
});

/**
 * Barra rápida temática na aba do Chat (Oráculo, Aventuras/Viagens, Combate em Massa)
 */
Hooks.on("renderChatLog", (app, html) => {
  const root = html instanceof HTMLElement ? html : html[0];
  if (!root || root.querySelector(".aeh-chat-toolbar")) return;

  const toolbar = document.createElement("div");
  toolbar.className = "aeh-chat-toolbar";
  toolbar.innerHTML = `
    <button type="button" class="aeh-btn aeh-btn-xs aeh-btn-primary" data-tab="cenario">
      <i class="fas fa-eye"></i> Oráculo
    </button>
    <button type="button" class="aeh-btn aeh-btn-xs" data-tab="aventuras">
      <i class="fas fa-compass"></i> Aventuras
    </button>
    <button type="button" class="aeh-btn aeh-btn-xs" data-tab="exercito">
      <i class="fas fa-chess-rook"></i> Exércitos
    </button>
  `;

  toolbar.querySelectorAll("button").forEach((b) => {
    b.addEventListener("click", (ev) => {
      ev.preventDefault();
      game.aeh.openOracle({ tab: b.dataset.tab });
    });
  });

  const chatControls =
    root.querySelector("#chat-controls") ||
    root.querySelector(".chat-controls") ||
    root.querySelector("#chat-form") ||
    root.querySelector(".chat-form") ||
    root;
  chatControls.prepend(toolbar);
});
