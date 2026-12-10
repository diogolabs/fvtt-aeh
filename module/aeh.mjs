import { AEH } from "./constants.mjs";
import {
  PersonagemDataModel,
  AdversarioDataModel,
  DominioDataModel,
  AnimalDataModel,
  PericiaDataModel,
  QualidadeDataModel,
  FeiticoDataModel,
  ArmaDataModel,
  ArmaduraDataModel,
  EquipamentoDataModel,
  ArtefatoDataModel,
  ArmadilhaDataModel,
  MetaDataModel,
  ReacaoDataModel
} from "./data-models.mjs";
import { AehActor } from "./documents/actor.mjs";
import { AehItem } from "./documents/item.mjs";
import { AehCombat, enhanceCombatTrackerHTML } from "./documents/combat.mjs";
import { AehPersonagemSheet, AehAdversarioSheet, AehDominioSheet, AehAnimalSheet } from "./sheets/actor-sheet.mjs";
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
  CONFIG.Combat.documentClass = AehCombat;

  // DataModels (Foundry VTT v13 & v14)
  CONFIG.Actor.dataModels = {
    personagem: PersonagemDataModel,
    adversario: AdversarioDataModel,
    dominio: DominioDataModel,
    animal: AnimalDataModel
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
    meta: MetaDataModel,
    reacao: ReacaoDataModel
  };

  // Configuração de Reação Automática do Adversário ao falhar no ataque
  game.settings.register("aeh", "reacaoAutomatica", {
    name: "Reação Automática do Adversário ao Falhar Ataque",
    hint: "Quando ativado, se um ataque falhar contra um Adversário marcado como alvo (tecla T), a Reação do Adversário é rolada e publicada automaticamente no Chat.",
    scope: "world",
    config: true,
    type: Boolean,
    default: true
  });

  // Efeitos de Status temáticos da Era Hiboriana para overlays em Tokens (v13/v14)
  const aehStatusEffects = [
    { id: "aeh-inconsciente", name: "Inconsciente", img: "icons/svg/unconscious.svg" },
    { id: "aeh-morto", name: "Derrotado / Morto", img: "icons/svg/skull.svg" },
    { id: "aeh-desmoralizado", name: "Desmoralizado (Postura 0)", img: "icons/svg/downgrade.svg" },
    { id: "aeh-desmotivado", name: "Desmotivado (Vontade 0)", img: "icons/svg/daze.svg" },
    { id: "aeh-fome-critica", name: "Fome Crítica (Desvantagem)", img: "icons/svg/degen.svg" },
    { id: "aeh-loucura-critica", name: "Loucura Crítica (Desvantagem)", img: "icons/svg/terror.svg" },
    { id: "aeh-enredado", name: "Enredado / Preso", img: "icons/svg/net.svg" },
    { id: "aeh-envenenado", name: "Envenenado", img: "icons/svg/poison.svg" }
  ];
  if (Array.isArray(CONFIG.statusEffects)) {
    const existingStatusIds = new Set(CONFIG.statusEffects.map((s) => s.id));
    for (const st of aehStatusEffects) {
      if (!existingStatusIds.has(st.id)) {
        CONFIG.statusEffects.push(st);
      }
    }
  }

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
    DocumentSheetConfig.registerSheet(Actor, "aeh", AehAnimalSheet, {
      types: ["animal"],
      makeDefault: true,
      label: "AEH.SheetAnimal"
    });
    DocumentSheetConfig.registerSheet(Item, "aeh", AehItemSheet, {
      types: ["pericia", "qualidade", "feitico", "arma", "armadura", "equipamento", "artefato", "armadilha", "meta", "reacao"],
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
    ActorsCollection.registerSheet("aeh", AehAnimalSheet, {
      types: ["animal"],
      makeDefault: true,
      label: "AEH.SheetAnimal"
    });
    ItemsCollection.registerSheet("aeh", AehItemSheet, {
      types: ["pericia", "qualidade", "feitico", "arma", "armadura", "equipamento", "artefato", "armadilha", "meta", "reacao"],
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
    criarCompanheiroAnimalParaItem,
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

/**
 * Cria automaticamente uma Ficha de Companheiro Animal (Actor tipo "animal") vinculada ao Personagem
 * com permissão OWNER para o jogador dono editar e controlar o animal e seu token.
 */
export async function criarCompanheiroAnimalParaItem(personagem, item, triggerUserId = null) {
  if (!personagem || personagem.type !== "personagem" || !item) return null;
  if (item.system?.linkedActorId && game.actors?.get(item.system.linkedActorId)) {
    return game.actors.get(item.system.linkedActorId);
  }

  const porte = item.system?.porteAnimal || "grande";
  const cfg = AEH.PORTES_ANIMAL[porte] ?? AEH.PORTES_ANIMAL.grande;
  const OWNER = CONST.DOCUMENT_OWNERSHIP_LEVELS?.OWNER ?? 3;

  // Herda ownership do personagem e garante OWNER ao jogador que adicionou e aos donos do personagem
  const ownership = foundry.utils.deepClone(personagem.ownership ?? { default: 0 });
  if (triggerUserId) ownership[triggerUserId] = OWNER;
  for (const user of game.users ?? []) {
    if (user.character?.id === personagem.id || personagem.testUserPermission?.(user, OWNER)) {
      ownership[user.id] = OWNER;
    }
  }

  const animalActor = await Actor.create({
    name: `${item.name} (${personagem.name})`,
    type: "animal",
    img: item.img || "icons/svg/pawprint.svg",
    ownership,
    system: {
      donoId: personagem.id,
      itemOrigemId: item.id,
      porte,
      especie: item.name,
      saude: { value: cfg.saude, max: cfg.saude },
      postura: { value: cfg.postura, max: cfg.postura },
      vontade: { value: cfg.vontade, max: cfg.vontade },
      danoAtaque: cfg.dano,
      ataqueTexto: `Realiza ataques conforme sua natureza, causando ${cfg.dano} de dano à Saúde do alvo.`,
      habilidades: "Mobilidade: desloca-se conforme sua natureza.",
      descricao: item.system?.descricao || ""
    }
  });

  if (animalActor) {
    await item.update({ "system.linkedActorId": animalActor.id });
    ui.notifications.info(`Companheiro Animal "${animalActor.name}" criado e vinculado a ${personagem.name}!`);
  }
  return animalActor;
}

function shouldHandleAutoAnimalCreation(userId) {
  const triggerUser = game.users?.get(userId);
  const triggerCanCreate = Boolean(triggerUser?.can?.("ACTOR_CREATE"));
  if (triggerCanCreate) {
    return game.user?.id === userId;
  }
  const activeGM = game.users?.activeGM ?? game.users?.find((u) => u.isGM && u.active);
  return Boolean(activeGM && game.user?.id === activeGM.id);
}

function refreshLinkedOwnerSheet(donoId) {
  if (!donoId || !foundry.applications?.instances) return;
  for (const app of foundry.applications.instances.values()) {
    if (app?.document?.id === donoId) app.render();
  }
}

/**
 * Configura defaults inteligentes de Prototype Token por tipo de Ator ao criar novos Atores.
 */
Hooks.on("preCreateActor", (actor, data) => {
  const DISPLAY = CONST.TOKEN_DISPLAY_MODES ?? { NONE: 0, OWNER_HOVER: 30, HOVER: 40, ALWAYS: 50 };
  const DISP = CONST.TOKEN_DISPOSITIONS ?? { HOSTILE: -1, NEUTRAL: 0, FRIENDLY: 1 };
  const existing = data?.prototypeToken ?? {};

  let defaults = null;
  if (actor.type === "personagem") {
    defaults = {
      actorLink: true,
      disposition: DISP.FRIENDLY,
      displayName: DISPLAY.HOVER,
      displayBars: DISPLAY.ALWAYS,
      bar1: { attribute: "saude" },
      bar2: { attribute: "postura" },
      sight: { enabled: true }
    };
  } else if (actor.type === "animal") {
    defaults = {
      actorLink: true,
      disposition: DISP.FRIENDLY,
      displayName: DISPLAY.HOVER,
      displayBars: DISPLAY.ALWAYS,
      bar1: { attribute: "saude" },
      bar2: { attribute: "postura" },
      sight: { enabled: true }
    };
  } else if (actor.type === "adversario") {
    defaults = {
      actorLink: false,
      disposition: DISP.HOSTILE,
      displayName: DISPLAY.HOVER,
      displayBars: DISPLAY.HOVER,
      bar1: { attribute: "saude" },
      bar2: { attribute: "postura" }
    };
  } else if (actor.type === "dominio") {
    defaults = {
      actorLink: true,
      disposition: DISP.NEUTRAL,
      displayName: DISPLAY.ALWAYS,
      displayBars: DISPLAY.NONE
    };
  }

  if (defaults) {
    actor.updateSource({
      prototypeToken: foundry.utils.mergeObject(defaults, existing, { inplace: false })
    });
  }
});

/**
 * Sincroniza automaticamente overlays e ícones de status nos tokens conforme Saúde, Postura, Vontade, Fome e Loucura.
 */
const _syncingStatusActors = new Set();
export async function syncActorTokenStatuses(actor) {
  if (!actor || actor.type === "dominio" || typeof actor.toggleStatusEffect !== "function") return;
  const key = actor.uuid || actor.id;
  if (!key || _syncingStatusActors.has(key)) return;

  _syncingStatusActors.add(key);
  try {
    const sys = actor.system;
    const desired = {};

    if (actor.type === "personagem") {
      const morto = Boolean(sys.mortoFome || sys.mortoLoucura);
      desired["aeh-morto"] = { active: morto, overlay: true };
      desired["aeh-inconsciente"] = { active: Boolean(sys.inconsciente && !morto), overlay: true };
      desired["aeh-desmoralizado"] = { active: Boolean(sys.desmoralizado), overlay: false };
      desired["aeh-desmotivado"] = { active: Boolean(sys.desmotivado), overlay: false };
      desired["aeh-fome-critica"] = { active: Boolean(sys.fomeCritica && !sys.mortoFome), overlay: false };
      desired["aeh-loucura-critica"] = { active: Boolean(sys.loucuraCritica && !sys.mortoLoucura), overlay: false };
    } else if (actor.type === "adversario") {
      desired["aeh-morto"] = { active: Boolean(sys.derrotadoSaude), overlay: true };
      desired["aeh-desmoralizado"] = { active: Boolean(sys.derrotadoPostura), overlay: false };
      desired["aeh-desmotivado"] = { active: Boolean(sys.derrotadoVontade), overlay: false };
    } else if (actor.type === "animal") {
      desired["aeh-inconsciente"] = { active: Boolean(sys.derrotadoSaude), overlay: true };
      desired["aeh-desmoralizado"] = { active: Boolean(sys.derrotadoPostura), overlay: false };
      desired["aeh-desmotivado"] = { active: Boolean(sys.derrotadoVontade), overlay: false };
    }

    for (const [statusId, cfg] of Object.entries(desired)) {
      const hasNow = Boolean(actor.statuses?.has(statusId));
      if (hasNow !== cfg.active) {
        await actor.toggleStatusEffect(statusId, { active: cfg.active, overlay: cfg.overlay });
      }
    }
  } catch (err) {
    console.warn("AEH | Aviso ao sincronizar status de token:", err);
  } finally {
    _syncingStatusActors.delete(key);
  }
}

Hooks.on("updateActor", (actor, changed, options, userId) => {
  if (actor.type === "personagem") refreshLinkedDominios(actor.id);
  if (actor.type === "animal" && actor.system?.donoId) refreshLinkedOwnerSheet(actor.system.donoId);

  if (game.user?.id === userId && changed?.system) {
    const touched = ["saude", "postura", "vontade", "fome", "loucura", "atributos"].some((k) => k in changed.system);
    if (touched) {
      syncActorTokenStatuses(actor);
    }
  }
});

Hooks.on("deleteActor", (actor) => {
  if (actor.type === "personagem") refreshLinkedDominios(actor.id);
  if (actor.type === "animal" && actor.system?.donoId) refreshLinkedOwnerSheet(actor.system.donoId);
});

/**
 * 1) Ao adicionar uma Qualidade que concede bônus em Saúde/Postura/Vontade, soma também no valor atual.
 * 2) Ao adicionar um Equipamento de categoria "animal" a um Personagem, cria automaticamente
 *    a ficha de Companheiro Animal vinculada com ownership OWNER para o jogador!
 */
Hooks.on("createItem", async (item, options, userId) => {
  const actor = item.parent;
  if (!actor || actor.type !== "personagem") return;

  if (item.type === "qualidade" && game.user?.id === userId) {
    const bS = Number(item.system?.bonusSaude || 0);
    const bP = Number(item.system?.bonusPostura || 0);
    const bV = Number(item.system?.bonusVontade || 0);
    const updates = {};
    if (bS) updates["system.saude.value"] = Number(actor.system.saude.value || 0) + bS;
    if (bP) updates["system.postura.value"] = Number(actor.system.postura.value || 0) + bP;
    if (bV) updates["system.vontade.value"] = Number(actor.system.vontade.value || 0) + bV;
    if (Object.keys(updates).length > 0) await actor.update(updates);
  }

  if (item.type === "equipamento" && item.system?.categoria === "animal" && !item.system?.linkedActorId) {
    if (shouldHandleAutoAnimalCreation(userId)) {
      await criarCompanheiroAnimalParaItem(actor, item, userId);
    }
  }
});

/**
 * Se o jogador alterar um Equipamento já existente para categoria "animal", cria a ficha vinculada automaticamente.
 */
Hooks.on("updateItem", async (item, changed, options, userId) => {
  const actor = item.parent;
  if (!actor || actor.type !== "personagem" || item.type !== "equipamento") return;
  if (changed?.system?.categoria === "animal" && !item.system?.linkedActorId) {
    if (shouldHandleAutoAnimalCreation(userId)) {
      await criarCompanheiroAnimalParaItem(actor, item, userId);
    }
  }
});

/**
 * Resolve uma lista de Atores-alvo a partir de um UUID salvo no card, dos tokens marcados com T
 * ou dos tokens atualmente selecionados no canvas.
 */
async function resolveTargetActors(targetUuid = null) {
  if (targetUuid) {
    const doc = await fromUuid(targetUuid);
    const resolved = doc?.actor ?? doc;
    return resolved ? [resolved] : [];
  }
  const targeted = Array.from(game.user?.targets ?? []).map((t) => t?.actor).filter(Boolean);
  if (targeted.length > 0) return targeted;
  const controlled = (canvas?.tokens?.controlled ?? []).map((t) => t?.actor).filter(Boolean);
  return controlled;
}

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
      const actorUuid = card?.dataset?.actorUuid;
      const actorId = card?.dataset?.actorId || message.speaker?.actor;
      let actor = null;
      if (actorUuid) {
        const doc = await fromUuid(actorUuid);
        actor = doc?.actor ?? doc;
      }
      if (!actor) {
        actor = game.actors?.get(actorId) || canvas?.tokens?.controlled?.[0]?.actor || game.user?.character;
      }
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
      } else if (action === "aplicarDanoAlvo") {
        const alvos = await resolveTargetActors(btn.dataset.targetUuid || null);
        if (!alvos.length) {
          ui.notifications.warn("Marque um alvo com a tecla T ou selecione um token na mesa para aplicar o dano.");
          return;
        }
        const dano = Number(btn.dataset.dano || 0);
        const fonte = btn.dataset.fonte || actor?.name || "";
        for (const alvo of alvos) {
          if (!alvo.isOwner && !game.user?.isGM) {
            ui.notifications.warn(`Sem permissão para aplicar dano diretamente em ${alvo.name}. Peça ao Mestre.`);
            continue;
          }
          await alvo.aplicarDanoRecebido(dano, { fonte });
        }
      } else if (action === "aplicarDanoTodosAlvos") {
        const savedAlvos = message.flags?.aeh?.rollConfig?.alvos ?? [];
        const dano = Number(btn.dataset.dano || 0);
        const fonte = actor?.name || "Ataque em Arco";
        const targets = [];
        for (const entry of savedAlvos) {
          if (!entry?.actorUuid) continue;
          const doc = await fromUuid(entry.actorUuid);
          const resolved = doc?.actor ?? doc;
          if (resolved) targets.push(resolved);
        }
        if (!targets.length) {
          ui.notifications.warn("Nenhum alvo encontrado na cena para aplicar o dano em área.");
          return;
        }
        for (const alvo of targets) {
          if (!alvo.isOwner && !game.user?.isGM) {
            ui.notifications.warn(`Sem permissão para aplicar dano diretamente em ${alvo.name}. Peça ao Mestre.`);
            continue;
          }
          await alvo.aplicarDanoRecebido(dano, { fonte });
        }
      } else if (action === "aplicarPosturaAlvo") {
        const alvos = await resolveTargetActors(btn.dataset.targetUuid || null);
        if (!alvos.length) {
          ui.notifications.warn("Marque um alvo com a tecla T ou selecione um token na mesa para reduzir a Postura.");
          return;
        }
        const postura = Number(btn.dataset.postura || 0);
        const fonte = actor?.name || "";
        for (const alvo of alvos) {
          if (!alvo.isOwner && !game.user?.isGM) {
            ui.notifications.warn(`Sem permissão para alterar a Postura de ${alvo.name}. Peça ao Mestre.`);
            continue;
          }
          await alvo.aplicarDanoPostura(postura, { fonte });
        }
      } else if (action === "marcarStatusAlvo") {
        const statusId = btn.dataset.statusId;
        const alvos = await resolveTargetActors(btn.dataset.targetUuid || null);
        if (!statusId || !alvos.length) {
          ui.notifications.warn("Marque um alvo com a tecla T ou selecione um token na mesa.");
          return;
        }
        for (const alvo of alvos) {
          if (!alvo.isOwner && !game.user?.isGM) {
            ui.notifications.warn(`Sem permissão para alterar condições de ${alvo.name}.`);
            continue;
          }
          await alvo.toggleStatusEffect(statusId, { active: true });
          ui.notifications.info(`Condição aplicada em ${alvo.name}.`);
        }
      } else if (action === "dispararReacaoAlvo") {
        const alvos = await resolveTargetActors(btn.dataset.targetUuid || null);
        const adversarios = alvos.filter((a) => a.type === "adversario");
        if (!adversarios.length) {
          ui.notifications.warn("Marque um Adversário com a tecla T ou selecione o token dele para disparar a Reação.");
          return;
        }
        const ataqueSelvagem = Boolean(message.flags?.aeh?.rollConfig?.ataqueSelvagem);
        for (const adv of adversarios) {
          await adv.dispararReacaoAdversario({ atacante: actor, ataqueSelvagem });
        }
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
      } else if (action === "sofrerDanoSelvagem") {
        let defensor = null;
        if (btn.dataset.atacanteUuid) {
          const doc = await fromUuid(btn.dataset.atacanteUuid);
          defensor = doc?.actor ?? doc;
        }
        if (!defensor) defensor = getPlayerActor();
        if (!defensor) {
          ui.notifications.warn("Selecione um Personagem para aplicar o dano da Reação!");
          return;
        }
        await defensor.aplicarDanoRecebido(Number(btn.dataset.dano || 0), {
          fonte: btn.dataset.nome || "Reação (Ataque Selvagem)"
        });
      } else if (action === "defenderReacao") {
        let defensor = null;
        if (btn.dataset.atacanteUuid) {
          const doc = await fromUuid(btn.dataset.atacanteUuid);
          defensor = doc?.actor ?? doc;
        }
        if (!defensor || defensor.type !== "personagem") {
          defensor = getPlayerActor();
        }
        if (!defensor) {
          ui.notifications.warn("Selecione um Personagem para rolar a Defesa!");
          return;
        }
        await promptAehRollDialog({
          actor: defensor,
          titulo: `Defesa contra ${btn.dataset.nome || "Adversário"}`,
          atributo: btn.dataset.atributo || "corpo",
          pericia: btn.dataset.pericia ?? "",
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

Hooks.on("renderCombatTracker", (app, html) => {
  enhanceCombatTrackerHTML(app, html);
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
