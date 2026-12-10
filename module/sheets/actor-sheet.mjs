import { AEH } from "../constants.mjs";
import { executeAehRoll, promptAehRollDialog } from "../dice/rolls.mjs";
import { AehOracleApp } from "../apps/oracle-dialog.mjs";
import { abrirCompendioSistema } from "../compendiums.mjs";

const { ActorSheetV2 } = foundry.applications.sheets;
const { HandlebarsApplicationMixin } = foundry.applications.api;

function openImagePicker(document, attr = "img") {
  const current = foundry.utils.getProperty(document, attr);
  const FilePickerCls = foundry.applications?.apps?.FilePicker?.implementation ?? FilePicker;
  const fp = new FilePickerCls({
    type: "image",
    current,
    callback: (path) => document.update({ [attr]: path })
  });
  return fp.browse();
}

/**
 * Crônica de Personagem — Aventuras na Era Hiboriana
 */
export class AehPersonagemSheet extends HandlebarsApplicationMixin(ActorSheetV2) {
  constructor(options = {}) {
    super(options);
    this.activeTab = "cronica";
  }

  static DEFAULT_OPTIONS = {
    classes: ["aeh", "themed", "theme-light", "sheet", "actor", "personagem"],
    position: { width: 860, height: 820 },
    window: { resizable: true },
    form: { submitOnChange: true, closeOnSubmit: false },
    actions: {
      changeTab: AehPersonagemSheet.#onChangeTab,
      editImage: AehPersonagemSheet.#onEditImage,
      rollAtributo: AehPersonagemSheet.#onRollAtributo,
      rollPericia: AehPersonagemSheet.#onRollPericia,
      rollLivre: AehPersonagemSheet.#onRollLivre,
      abrirOraculo: AehPersonagemSheet.#onAbrirOraculo,
      abrirCompendio: AehPersonagemSheet.#onAbrirCompendio,
      descansar: AehPersonagemSheet.#onDescansar,
      tratamento: AehPersonagemSheet.#onTratamento,
      consumirAlimento: AehPersonagemSheet.#onConsumirAlimento,
      alterarFome: AehPersonagemSheet.#onAlterarFome,
      alterarLoucura: AehPersonagemSheet.#onAlterarLoucura,
      resistirLoucura: AehPersonagemSheet.#onResistirLoucura,
      tratarLoucura: AehPersonagemSheet.#onTratarLoucura,
      calcularMoedasIniciais: AehPersonagemSheet.#onCalcularMoedasIniciais,
      distribuirAtributos: AehPersonagemSheet.#onDistribuirAtributos,
      usarQualidadeAtiva: AehPersonagemSheet.#onUsarQualidadeAtiva,
      conjurarFeitico: AehPersonagemSheet.#onConjurarFeitico,
      togglePerito: AehPersonagemSheet.#onTogglePerito,
      createItem: AehPersonagemSheet.#onCreateItem,
      createEquipamento: AehPersonagemSheet.#onCreateEquipamento,
      usarConsumivel: AehPersonagemSheet.#onUsarConsumivel,
      toggleVestirItem: AehPersonagemSheet.#onToggleVestirItem,
      abrirFichaAnimal: AehPersonagemSheet.#onAbrirFichaAnimal,
      editItem: AehPersonagemSheet.#onEditItem,
      deleteItem: AehPersonagemSheet.#onDeleteItem,
      postItem: AehPersonagemSheet.#onPostItem,
      toggleEquipItem: AehPersonagemSheet.#onToggleEquipItem,
      toggleEquipArtefato: AehPersonagemSheet.#onToggleEquipArtefato,
      toggleMetaConcluida: AehPersonagemSheet.#onToggleMetaConcluida,
      atacarArma: AehPersonagemSheet.#onAtacarArma,
      atacarArmaduraCombate: AehPersonagemSheet.#onAtacarArmaduraCombate,
      recarregarMunicao: AehPersonagemSheet.#onRecarregarMunicao,
      defenderFisico: AehPersonagemSheet.#onDefenderFisico,
      fugirCombate: AehPersonagemSheet.#onFugirCombate,
      aplicarDanoDiverso: AehPersonagemSheet.#onAplicarDanoDiverso,
      testarOficio: AehPersonagemSheet.#onTestarOficio,
      montarArmadilha: AehPersonagemSheet.#onMontarArmadilha,
      acaoHiboriana: AehPersonagemSheet.#onAcaoHiboriana,
      addDiaVivido: AehPersonagemSheet.#onAddDiaVivido,
      addLocalAventura: AehPersonagemSheet.#onAddLocalAventura,
      gastarXp: AehPersonagemSheet.#onGastarXp
    }
  };

  static PARTS = {
    form: {
      template: "systems/aeh/templates/actor-personagem-sheet.hbs",
      scrollable: [".aeh-sheet-body"]
    }
  };

  async _prepareContext(options) {
    const context = await super._prepareContext(options);
    const actor = this.document;
    const sys = actor.system;

    const todosEquipamentos = actor.items.filter((i) => i.type === "equipamento");
    const consumiveis = todosEquipamentos.filter((i) => ["consumivel", "alimento"].includes(i.system.categoria));
    const vestuario = todosEquipamentos.filter((i) => i.system.categoria === "vestuario");
    const animais = todosEquipamentos
      .filter((i) => i.system.categoria === "animal")
      .map((i) => {
        const linkedActor = i.system.linkedActorId ? game.actors?.get(i.system.linkedActorId) ?? null : null;
        return {
          item: i,
          id: i.id,
          name: i.name,
          system: i.system,
          porteLabel: AEH.PORTES_ANIMAL[i.system.porteAnimal]?.label || "Grande",
          linkedActor
        };
      });
    const itensGerais = todosEquipamentos.filter(
      (i) => !["consumivel", "alimento", "vestuario", "animal"].includes(i.system.categoria)
    );

    return {
      ...context,
      actor,
      system: sys,
      activeTab: this.activeTab,
      atributosConfig: AEH.ATRIBUTOS,
      nacoes: AEH.NACOES,
      tradicoesArcanas: AEH.TRADICOES_ARCANAS,
      efeitosArmadilha: AEH.EFEITOS_ARMADILHA,
      pericias: actor.items.filter((i) => i.type === "pericia"),
      qualidades: actor.items.filter((i) => i.type === "qualidade"),
      feiticos: actor.items.filter((i) => i.type === "feitico"),
      armas: actor.items.filter((i) => i.type === "arma"),
      armaduras: actor.items.filter((i) => i.type === "armadura"),
      itensGerais,
      consumiveis,
      vestuario,
      animais,
      artefatos: actor.items.filter((i) => i.type === "artefato"),
      armadilhas: actor.items.filter((i) => i.type === "armadilha"),
      metas: actor.items.filter((i) => i.type === "meta")
    };
  }

  _onRender(context, options) {
    super._onRender(context, options);
    game.aeh?.applyHiborianThemeToElement?.(this.element);
  }

  static #onChangeTab(event, target) {
    const tab = target.dataset.tab;
    if (tab) {
      this.activeTab = tab;
      this.render();
    }
  }

  static async #onEditImage(event, target) {
    return openImagePicker(this.document, target.dataset.edit || "img");
  }

  static async #onRollAtributo(event, target) {
    const atributo = target.dataset.atributo || "corpo";
    const label = AEH.ATRIBUTOS[atributo]?.label || atributo;
    return promptAehRollDialog({ actor: this.document, titulo: `Teste de ${label}`, atributo });
  }

  static async #onRollPericia(event, target) {
    const item = this.document.items.get(target.dataset.itemId);
    const nomePericia = item?.name || "";
    const attrDefault = nomePericia.toLowerCase().includes("feitiçaria") ? "mente" : "corpo";
    return promptAehRollDialog({
      actor: this.document,
      titulo: `Teste com Perícia: ${nomePericia}`,
      atributo: attrDefault,
      pericia: nomePericia,
      usarPericia: true
    });
  }

  static async #onRollLivre() {
    return promptAehRollDialog({ actor: this.document, titulo: "Teste — Era Hiboriana", atributo: "corpo" });
  }

  static async #onAbrirOraculo(event, target) {
    const tab = target.dataset.tab || "cenario";
    return new AehOracleApp({ actorId: this.document.id, tab }).render({ force: true });
  }

  static async #onAbrirCompendio(event, target) {
    return abrirCompendioSistema(target.dataset.pack || "pericias");
  }

  static async #onDescansar() { return this.document.descansar(false); }
  static async #onTratamento() { return this.document.descansar(true); }
  static async #onConsumirAlimento() { return this.document.consumirAlimento(); }

  static async #onAlterarFome(event, target) {
    const delta = Number(target.dataset.delta || 1);
    return this.document.alterarMarcador("fome", delta, delta > 0 ? "Privação / Marcha" : "Recuperação");
  }

  static async #onAlterarLoucura(event, target) {
    const delta = Number(target.dataset.delta || 1);
    return this.document.alterarMarcador("loucura", delta, delta > 0 ? "Horror Hiboriano" : "Recuperação");
  }

  static async #onResistirLoucura() {
    return this.document.executarAcaoHiboriana("resistirLoucura");
  }

  static async #onTratarLoucura() {
    return this.document.executarAcaoHiboriana("tratarLoucura");
  }

  static async #onCalcularMoedasIniciais() {
    const valor = this.document.system.moedasIniciaisSugeridas;
    await this.document.update({ "system.moedas": valor });
    ui.notifications.info(`Moedas atualizadas para as Moedas Iniciais (Mente x 100): ${valor} Moedas.`);
  }

  static async #onDistribuirAtributos(event, target) {
    const modo = target.dataset.modo;
    if (modo === "333") {
      await this.document.update({
        "system.atributos.corpo.value": 3,
        "system.atributos.espirito.value": 3,
        "system.atributos.mente.value": 3
      });
      await this.document.update({
        "system.saude.value": this.document.system.saude.max,
        "system.postura.value": this.document.system.postura.max,
        "system.vontade.value": this.document.system.vontade.max
      });
    } else if (modo === "resetReservas") {
      await this.document.update({
        "system.saude.value": this.document.system.saude.max,
        "system.postura.value": this.document.system.postura.max,
        "system.vontade.value": this.document.system.vontade.max
      });
    }
  }

  static async #onUsarQualidadeAtiva(event, target) {
    const item = this.document.items.get(target.dataset.itemId);
    if (!item) return;
    const slug = (item.system.slug || item.name || "").toLowerCase();

    if (slug.includes("abastado")) {
      return promptAehRollDialog({ actor: this.document, titulo: `Qualidade: ${item.name}`, atributo: "espirito", pericia: "Manipulação", tipoTeste: "abastado" });
    } else if (slug.includes("curandeiro")) {
      return promptAehRollDialog({ actor: this.document, titulo: `Qualidade: ${item.name}`, atributo: "mente", pericia: "Conhecimento", tipoTeste: "curandeiro" });
    } else if (slug.includes("armadilheiro")) {
      return promptAehRollDialog({ actor: this.document, titulo: `Qualidade: ${item.name}`, atributo: "mente", pericia: "Sobrevivência", tipoTeste: "armadilha" });
    } else if (slug.includes("camale")) {
      return promptAehRollDialog({ actor: this.document, titulo: `Qualidade: ${item.name}`, atributo: "mente", pericia: "Subterfúgio", tipoTeste: "padrao" });
    } else if (slug.includes("arco") || slug.includes("desarme") || slug.includes("selvagem")) {
      return promptAehRollDialog({ actor: this.document, titulo: `Qualidade: ${item.name}`, atributo: "corpo", pericia: "Combate Corporal", tipoTeste: "ataque" });
    } else if (slug.includes("fe") && slug.includes("verdadeira")) {
      return promptAehRollDialog({ actor: this.document, titulo: `Qualidade: ${item.name}`, atributo: "espirito", pericia: "Conhecimento", tipoTeste: "padrao" });
    } else if (slug.includes("herban")) {
      return promptAehRollDialog({ actor: this.document, titulo: `Qualidade: ${item.name}`, atributo: "mente", pericia: "Ofícios", tipoTeste: "oficioPocao" });
    } else if (slug.includes("mensageiro")) {
      return promptAehRollDialog({ actor: this.document, titulo: `Qualidade: ${item.name}`, atributo: "mente", pericia: "Ofícios", tipoTeste: "oficioVeneno" });
    } else if (slug.includes("artifice") || slug.includes("artífice")) {
      return promptAehRollDialog({ actor: this.document, titulo: `Qualidade: ${item.name}`, atributo: "mente", pericia: "Feitiçaria", tipoTeste: "oficioArtefato" });
    } else if (slug.includes("falsificador")) {
      return promptAehRollDialog({ actor: this.document, titulo: `Qualidade: ${item.name}`, atributo: "mente", pericia: "Ofícios", tipoTeste: "padrao" });
    }
    return promptAehRollDialog({ actor: this.document, titulo: `Qualidade: ${item.name}`, atributo: "corpo" });
  }

  static async #onConjurarFeitico(event, target) {
    const feitico = this.document.items.get(target.dataset.itemId);
    if (!feitico) return;
    return promptAehRollDialog({
      actor: this.document,
      titulo: `Conjurar: ${feitico.name}`,
      atributo: feitico.system.atributo || "mente",
      pericia: "Feitiçaria",
      tipoTeste: "feitico",
      feitico
    });
  }

  static async #onTogglePerito(event, target) {
    const item = this.document.items.get(target.dataset.itemId);
    if (item) await item.update({ "system.perito": !item.system.perito });
  }

  static async #onCreateItem(event, target) {
    const type = target.dataset.type || "equipamento";
    const nomes = {
      pericia: "Nova Perícia",
      qualidade: "Nova Qualidade",
      feitico: "Novo Feitiço",
      arma: "Nova Arma",
      armadura: "Nova Armadura",
      equipamento: "Novo Pertence",
      artefato: "Novo Artefato",
      armadilha: "Nova Armadilha",
      meta: "Nova Meta"
    };
    const item = await Item.create({ name: nomes[type] || "Novo Item", type }, { parent: this.document });
    item?.sheet?.render({ force: true });
  }

  static async #onCreateEquipamento(event, target) {
    const categoria = target.dataset.categoria || "item";
    const nomes = {
      item: "Novo Item",
      consumivel: "Novo Consumível",
      vestuario: "Nova Vestimenta",
      animal: "Novo Companheiro Animal"
    };
    const imgs = {
      item: "icons/svg/chest.svg",
      consumivel: "icons/svg/item-bag.svg",
      vestuario: "icons/svg/cloak.svg",
      animal: "icons/svg/pawprint.svg"
    };
    const item = await Item.create(
      {
        name: nomes[categoria] || "Novo Pertence",
        type: "equipamento",
        img: imgs[categoria] || "icons/svg/chest.svg",
        system: {
          categoria,
          equipado: categoria === "vestuario",
          porteAnimal: "grande"
        }
      },
      { parent: this.document }
    );
    item?.sheet?.render({ force: true });
  }

  static async #onUsarConsumivel(event, target) {
    const item = this.document.items.get(target.dataset.itemId);
    if (!item) return;
    const qtd = Number(item.system.quantidade || 0);
    if (qtd <= 0) {
      ui.notifications.warn(`${item.name} está esgotado (quantidade 0).`);
      return;
    }
    await item.update({ "system.quantidade": qtd - 1 });

    let extra = "";
    if (item.system.efeitoConsumivel === "alimento") {
      const fomeAtual = Number(this.document.system.fome?.value || 0);
      if (fomeAtual > 0) {
        await this.document.update({ "system.fome.value": fomeAtual - 1 });
        extra = ` Removeu 1 marcador de Fome (${fomeAtual} &rarr; <strong>${fomeAtual - 1}</strong>).`;
      } else {
        extra = " Alimentou-se para o dia.";
      }
    }

    await ChatMessage.create({
      author: game.user.id,
      speaker: ChatMessage.getSpeaker({ actor: this.document }),
      content: `<div class="aeh-chat-card"><header class="aeh-card-header"><h3>Consumível Usado — ${foundry.utils.escapeHTML(item.name)}</h3></header><div class="aeh-card-effect"><strong>${foundry.utils.escapeHTML(this.document.name)}</strong> utilizou 1 unidade de <strong>${foundry.utils.escapeHTML(item.name)}</strong> (Restante: ${qtd - 1}).${extra}</div></div>`
    });
  }

  static async #onToggleVestirItem(event, target) {
    const item = this.document.items.get(target.dataset.itemId);
    if (item) await item.update({ "system.equipado": !item.system.equipado });
  }

  static async #onAbrirFichaAnimal(event, target) {
    const item = this.document.items.get(target.dataset.itemId);
    if (!item) return;
    let animalActor = item.system.linkedActorId ? game.actors?.get(item.system.linkedActorId) : null;
    if (!animalActor) {
      if (!game.user?.can?.("ACTOR_CREATE") && !game.user?.isGM) {
        ui.notifications.warn("Peça ao Cronista/GM para gerar a ficha deste Companheiro Animal (ou habilite a permissão Criar Atores).");
        return;
      }
      animalActor = await game.aeh?.criarCompanheiroAnimalParaItem?.(this.document, item, game.user.id);
    }
    animalActor?.sheet?.render({ force: true });
  }

  static async #onEditItem(event, target) {
    this.document.items.get(target.dataset.itemId)?.sheet?.render({ force: true });
  }

  static async #onDeleteItem(event, target) {
    const item = this.document.items.get(target.dataset.itemId);
    if (item) await item.delete();
  }

  static async #onPostItem(event, target) {
    const item = this.document.items.get(target.dataset.itemId);
    if (item) await item.postToChat();
  }

  static async #onToggleEquipItem(event, target) {
    const item = this.document.items.get(target.dataset.itemId);
    if (item) await item.update({ "system.equipada": !item.system.equipada });
  }

  static async #onToggleEquipArtefato(event, target) {
    const item = this.document.items.get(target.dataset.itemId);
    if (item) await item.update({ "system.equipado": !item.system.equipado });
  }

  static async #onToggleMetaConcluida(event, target) {
    const item = this.document.items.get(target.dataset.itemId);
    if (item) await item.update({ "system.concluida": !item.system.concluida });
  }

  static async #onAtacarArma(event, target) {
    const arma = target.dataset.itemId ? this.document.items.get(target.dataset.itemId) : null;
    const alcance = arma?.system?.alcance || target.dataset.alcance || "corporal";
    const pericia = alcance === "distancia" ? "Combate à Distância" : "Combate Corporal";
    return promptAehRollDialog({
      actor: this.document,
      titulo: arma ? `Ataque: ${arma.name}` : `Ataque (${pericia})`,
      atributo: "corpo",
      pericia,
      tipoTeste: "ataque",
      arma
    });
  }

  static async #onAtacarArmaduraCombate(event, target) {
    const armadura = this.document.items.get(target.dataset.itemId);
    if (!armadura) return;
    const pseudoArma = {
      name: armadura.name,
      system: { tipoDano: "corpo", bonusDano: 1, alcance: "corporal" }
    };
    return promptAehRollDialog({
      actor: this.document,
      titulo: `Golpe de Combate: ${armadura.name}`,
      atributo: "corpo",
      pericia: "Combate Corporal",
      tipoTeste: "ataque",
      arma: pseudoArma
    });
  }

  static async #onRecarregarMunicao(event, target) {
    const arma = this.document.items.get(target.dataset.itemId);
    if (arma) {
      await arma.update({ "system.municao": 10 });
      ui.notifications.info(`${arma.name}: munição recarregada para 10 disparos.`);
    }
  }

  static async #onDefenderFisico(event, target) {
    const pericia = target.dataset.pericia || "Combate Corporal";
    return promptAehRollDialog({
      actor: this.document,
      titulo: `Defesa (${pericia})`,
      atributo: "corpo",
      pericia,
      tipoTeste: "defesa"
    });
  }

  static async #onFugirCombate() {
    return promptAehRollDialog({
      actor: this.document,
      titulo: "Fugir do Combate — Corpo (Atletismo)",
      atributo: "corpo",
      pericia: "Atletismo",
      tipoTeste: "padrao"
    });
  }

  static async #onAplicarDanoDiverso(event, target) {
    const fonte = target.dataset.fonte;
    if (fonte === "queda") {
      const altura = Number(this.element.querySelector('[data-field="alturaQueda"]')?.value ?? 5);
      const dano = Math.max(0, altura - 3);
      if (dano <= 0) {
        ui.notifications.info(`Queda de altura ${altura}: sem dano (Altura - 3 <= 0).`);
        return;
      }
      return this.document.sofrerDano(dano);
    } else if (fonte === "fogo") {
      const dano = Number(this.element.querySelector('[data-field="danoFogoAcido"]')?.value ?? 3);
      const rd = this.document.getResistenciaDano();
      return this.document.sofrerDano(Math.max(0, dano - rd));
    } else if (fonte === "veneno") {
      const dano = Number(this.element.querySelector('[data-field="danoVeneno"]')?.value ?? 2);
      return this.document.sofrerDano(dano);
    }
  }

  static async #onTestarOficio(event, target) {
    const tipo = target.dataset.tipo || "oficios";
    const custo = Number(this.element.querySelector('[data-field="custoOficio"]')?.value ?? 100);
    const dias = Math.max(1, Math.ceil(custo / 100));
    const mapa = {
      oficios: { pericia: "Ofícios", label: "Criar/Melhorar Item ou Fortificação", tipoTeste: "padrao" },
      veiculos: { pericia: "Condução", label: "Criar/Melhorar Veículo", tipoTeste: "padrao" },
      pocao: { pericia: "Ofícios", label: "Preparar Poção / Unguento (Herbanário)", tipoTeste: "oficioPocao" },
      veneno: { pericia: "Ofícios", label: "Preparar Veneno (Mensageiro da Morte)", tipoTeste: "oficioVeneno" },
      artefato: { pericia: "Feitiçaria", label: "Forjar Artefato de Poder (Mestre Artífice)", tipoTeste: "oficioArtefato" },
      caca: { pericia: "Sobrevivência", label: "Caçar e Extrair Recursos de Animal", tipoTeste: "padrao" }
    };
    const cfg = mapa[tipo] || mapa.oficios;
    return promptAehRollDialog({
      actor: this.document,
      titulo: tipo === "caca" ? cfg.label : `${cfg.label} (${dias} dia(s) — ${custo} Moedas)`,
      atributo: "mente",
      pericia: cfg.pericia,
      tipoTeste: cfg.tipoTeste
    });
  }

  static async #onMontarArmadilha() {
    const efeito = this.element.querySelector('[data-field="efeitoNovaArmadilha"]')?.value || "dano";
    const perigoSec = Boolean(this.element.querySelector('[data-field="perigoSecArmadilha"]')?.checked);

    const msg = await executeAehRoll({
      actor: this.document,
      titulo: `Montar Armadilha (${AEH.EFEITOS_ARMADILHA[efeito]?.label || efeito})`,
      atributo: "mente",
      pericia: "Sobrevivência",
      usarPericia: this.document.hasPericia("sobrevivencia"),
      tipoTeste: "armadilha"
    });

    const res = msg?.flags?.aeh?.resultado;
    if (res?.sucesso) {
      const bp = res.bonusPoder;
      const mente = this.document.system.atributos.mente.total;
      let descEfeito = "";
      if (efeito === "dano") descEfeito = `Dano à Saúde: ${mente + bp} (Mente ${mente} + BP ${bp}).`;
      else if (efeito === "atraso") descEfeito = `Atraso: ${1 + bp} hora(s).`;
      else if (efeito === "envenenado") descEfeito = `Envenenado e dano à Saúde: ${bp}.`;
      else if (efeito === "preso") descEfeito = `Preso: exige Corpo (Subterfúgio) contra Perigo ${Math.min(15, bp)}.`;
      else if (efeito === "perigo") descEfeito = `Perigo para encontrar/desarmar: ${Math.min(15, 10 + bp)}.`;

      if (perigoSec && efeito !== "perigo") {
        descEfeito += ` | Perigo Secundário: ${Math.min(15, 10 + bp)}.`;
      }

      await Item.create(
        {
          name: `Armadilha (${AEH.EFEITOS_ARMADILHA[efeito]?.label || efeito})`,
          type: "armadilha",
          system: { efeito, bonusPoder: bp, perigoSecundario: perigoSec, descricao: descEfeito }
        },
        { parent: this.document }
      );
    }
  }

  static async #onAcaoHiboriana(event, target) {
    const acao = target.dataset.acao;
    if (acao) return this.document.executarAcaoHiboriana(acao);
  }

  static async #onAddDiaVivido() {
    const dias = Number(this.document.system.diasVividos || 0) + 1;
    const xpVal = Number(this.document.system.experiencia?.value || 0) + 1;
    const xpTot = Number(this.document.system.experiencia?.total || 0) + 1;
    await this.document.update({
      "system.diasVividos": dias,
      "system.experiencia.value": xpVal,
      "system.experiencia.total": xpTot
    });
    ui.notifications.info(`+1 Dia vivido na Era Hiboriana! ${this.document.name} ganhou +1 XP.`);
  }

  static async #onAddLocalAventura() {
    const xpVal = Number(this.document.system.experiencia?.value || 0) + 1;
    const xpTot = Number(this.document.system.experiencia?.total || 0) + 1;
    await this.document.update({
      "system.experiencia.value": xpVal,
      "system.experiencia.total": xpTot
    });
    ui.notifications.info(`Local visitado em Aventura! +1 Ponto de Experiência extra.`);
  }

  static async #onGastarXp(event, target) {
    const tipo = target.dataset.tipo;
    const xpAtual = Number(this.document.system.experiencia?.value || 0);
    const custos = { atributo: 20, pericia: 15, qualidade: 20, feitico: 10 };
    const custo = custos[tipo] ?? 20;

    if (xpAtual < custo) {
      ui.notifications.warn(`Experiência insuficiente! Necessário: ${custo} XP (Disponível: ${xpAtual} XP).`);
      return;
    }

    await this.document.update({ "system.experiencia.value": xpAtual - custo });

    const labels = {
      atributo: "Aumentar um Atributo em 1 ponto (20 XP)",
      pericia: "Aprender uma nova Perícia (15 XP)",
      qualidade: "Aprender uma nova Qualidade (20 XP)",
      feitico: "Aprender um novo Feitiço (10 XP)"
    };

    await ChatMessage.create({
      author: game.user.id,
      speaker: ChatMessage.getSpeaker({ actor: this.document }),
      content: `<div class="aeh-chat-card"><header class="aeh-card-header"><h3>Evolução — ${this.document.name}</h3></header><div class="aeh-card-effect">Gastou <strong>${custo} XP</strong> em: <strong>${labels[tipo]}</strong>. XP Restante: ${xpAtual - custo}.</div></div>`
    });
  }
}

/**
 * Ficha de Adversário — Visual inspirado nos blocos do Capítulo ADVERSÁRIOS (págs. 226-237)
 */
export class AehAdversarioSheet extends HandlebarsApplicationMixin(ActorSheetV2) {
  static DEFAULT_OPTIONS = {
    classes: ["aeh", "themed", "theme-light", "sheet", "actor", "adversario"],
    position: { width: 650, height: 640 },
    window: { resizable: true },
    form: { submitOnChange: true, closeOnSubmit: false },
    actions: {
      editImage: AehAdversarioSheet.#onEditImage,
      dispararReacao: AehAdversarioSheet.#onDispararReacao,
      dispararReacaoItem: AehAdversarioSheet.#onDispararReacaoItem,
      criarReacao: AehAdversarioSheet.#onCriarReacao,
      editItem: AehAdversarioSheet.#onEditItem,
      deleteItem: AehAdversarioSheet.#onDeleteItem
    }
  };

  static PARTS = {
    form: {
      template: "systems/aeh/templates/actor-adversario-sheet.hbs",
      scrollable: [".aeh-sheet-body"]
    }
  };

  async _prepareContext(options) {
    const context = await super._prepareContext(options);
    const reacoes = this.document.items
      .filter((i) => i.type === "reacao")
      .map((item) => {
        const attrLabel = AEH.ATRIBUTOS[item.system.atributoDefesa]?.label || item.system.atributoDefesa || "Corpo";
        const testeResumo = item.system.exigeTeste
          ? (item.system.periciaDefesa ? `${attrLabel} (${item.system.periciaDefesa})` : attrLabel)
          : "Sem teste";
        return {
          id: item.id,
          name: item.name,
          img: item.img,
          system: item.system,
          testeResumo
        };
      });
    return { ...context, actor: this.document, system: this.document.system, reacoes };
  }

  _onRender(context, options) {
    super._onRender(context, options);
    game.aeh?.applyHiborianThemeToElement?.(this.element);
  }

  static async #onEditImage(event, target) {
    return openImagePicker(this.document, target.dataset.edit || "img");
  }

  static async #onDispararReacao() {
    return this.document.dispararReacaoAdversario();
  }

  static async #onDispararReacaoItem(event, target) {
    const itemId = target.dataset.itemId;
    if (!itemId) return;
    return this.document.dispararReacaoAdversario({ reacaoId: itemId });
  }

  static async #onCriarReacao() {
    const dado = this.document.system.dadoReacao || "1d10";
    const item = await Item.create(
      {
        name: "Nova Reação",
        type: "reacao",
        img: "icons/svg/sword.svg",
        system: {
          dado,
          faixa: "1-10",
          dano: Number(this.document.system.danoReacao || 4),
          exigeTeste: true,
          atributoDefesa: "corpo",
          periciaDefesa: this.document.system.periciaDefesa || "Combate Corporal",
          descricao: ""
        }
      },
      { parent: this.document }
    );
    item?.sheet?.render({ force: true });
  }

  static async #onEditItem(event, target) {
    this.document.items.get(target.dataset.itemId)?.sheet?.render({ force: true });
  }

  static async #onDeleteItem(event, target) {
    const item = this.document.items.get(target.dataset.itemId);
    if (item) await item.delete();
  }
}

/**
 * Registro Domínio de Terras — Fiel ao AH_FichaTerrasPB.pdf e páginas 65-68 do livro
 */
export class AehDominioSheet extends HandlebarsApplicationMixin(ActorSheetV2) {
  static DEFAULT_OPTIONS = {
    classes: ["aeh", "themed", "theme-light", "sheet", "actor", "dominio"],
    position: { width: 780, height: 800 },
    window: { resizable: true },
    form: { submitOnChange: true, closeOnSubmit: false },
    actions: {
      editImage: AehDominioSheet.#onEditImage,
      publicarDominio: AehDominioSheet.#onPublicarDominio,
      enviarParaCombateMassa: AehDominioSheet.#onEnviarParaCombateMassa,
      abrirPersonagemVinculado: AehDominioSheet.#onAbrirPersonagemVinculado,
      removerPersonagemVinculado: AehDominioSheet.#onRemoverPersonagemVinculado,
      adicionarPersonagemSelect: AehDominioSheet.#onAdicionarPersonagemSelect
    }
  };

  static PARTS = {
    form: {
      template: "systems/aeh/templates/actor-dominio-sheet.hbs",
      scrollable: [".aeh-sheet-body"]
    }
  };

  async _prepareContext(options) {
    const context = await super._prepareContext(options);
    const sys = this.document.system;
    const fortificacoes = AEH.FORTIFICACOES_VEICULOS.filter((f) => f.tipo === "fortificacao" || f.tipo === "nenhuma");
    const melhoriasLista = AEH.MELHORIAS_DOMINIO.map((m) => ({
      ...m,
      ativa: Boolean(sys.melhorias?.[m.key])
    }));
    const unidadesLista = AEH.UNIDADES_EXERCITO.map((u) => ({
      ...u,
      qtd: Number(sys.guarnicoes?.[u.key] || 0),
      subtotal: Number(sys.guarnicoes?.[u.key] || 0) * u.poder
    }));

    const vinculadosIds = new Set(sys.personagensIds ?? []);
    const personagensDisponiveis = (game.actors ?? [])
      .filter((a) => a.type === "personagem" && !vinculadosIds.has(a.id))
      .map((a) => ({ id: a.id, name: a.name, poder: a.system.poderCombateMassa }));

    return {
      ...context,
      actor: this.document,
      system: sys,
      nacoes: AEH.NACOES,
      fortificacoes,
      melhoriasLista,
      unidadesLista,
      personagensVinculados: sys.personagensVinculados ?? [],
      personagensDisponiveis
    };
  }

  _onRender(context, options) {
    super._onRender(context, options);
    game.aeh?.applyHiborianThemeToElement?.(this.element);
    this._bindActorDropZone();
  }

  /**
   * Permite arrastar e soltar fichas de Personagem diretamente na ficha de Domínio de Terras
   * para vinculá-los como Senhores / Donos da Terra (inspirado na ficha de Sede de Vaesen).
   */
  _bindActorDropZone() {
    const root = this.element;
    if (!root || root.dataset.aehDropBound) return;
    root.dataset.aehDropBound = "true";

    const getDropZone = () => root.querySelector(".aeh-owners-dropzone");

    root.addEventListener("dragover", (ev) => {
      ev.preventDefault();
      getDropZone()?.classList.add("drag-over");
    });

    root.addEventListener("dragleave", (ev) => {
      if (!root.contains(ev.relatedTarget)) {
        getDropZone()?.classList.remove("drag-over");
      }
    });

    root.addEventListener("drop", async (ev) => {
      getDropZone()?.classList.remove("drag-over");
      const getDragData =
        foundry.applications?.ux?.TextEditor?.implementation?.getDragEventData ??
        TextEditor?.getDragEventData;
      if (!getDragData) return;

      const data = getDragData(ev);
      if (!data || data.type !== "Actor") return;

      ev.preventDefault();
      ev.stopPropagation();

      let droppedActor = null;
      if (data.uuid) {
        droppedActor = await fromUuid(data.uuid);
      } else if (data.id) {
        droppedActor = game.actors?.get(data.id);
      }

      if (!droppedActor || droppedActor.type !== "personagem") {
        ui.notifications.warn("Apenas fichas de Personagem podem ser vinculadas como Senhores/Donos do Domínio.");
        return;
      }

      await this._vincularPersonagem(droppedActor);
    });
  }

  async _vincularPersonagem(personagem) {
    const atuais = Array.isArray(this.document.system.personagensIds)
      ? [...this.document.system.personagensIds]
      : [];

    if (atuais.includes(personagem.id)) {
      ui.notifications.info(`${personagem.name} já está vinculado a ${this.document.name}.`);
      return;
    }

    atuais.push(personagem.id);
    const updates = { "system.personagensIds": atuais };
    if (!this.document.system.senhor?.trim()) {
      updates["system.senhor"] = personagem.name;
    }
    await this.document.update(updates);
    ui.notifications.info(`${personagem.name} vinculado como Senhor/Dono de ${this.document.name} (+${personagem.system.poderCombateMassa} Poder).`);
  }

  static async #onEditImage(event, target) {
    return openImagePicker(this.document, target.dataset.edit || "img");
  }

  static async #onAbrirPersonagemVinculado(event, target) {
    const actor = game.actors?.get(target.dataset.actorId);
    actor?.sheet?.render({ force: true });
  }

  static async #onRemoverPersonagemVinculado(event, target) {
    const removeId = target.dataset.actorId;
    const atuais = (this.document.system.personagensIds ?? []).filter((id) => id !== removeId);
    await this.document.update({ "system.personagensIds": atuais });
  }

  static async #onAdicionarPersonagemSelect() {
    const sel = this.element.querySelector('[data-field="vincularPersonagemId"]');
    const actorId = sel?.value;
    if (!actorId) return;
    const personagem = game.actors?.get(actorId);
    if (personagem) await this._vincularPersonagem(personagem);
  }

  static async #onPublicarDominio() {
    const sys = this.document.system;
    const melhoriasAtivas = AEH.MELHORIAS_DOMINIO.filter((m) => sys.melhorias?.[m.key]).map((m) => m.nome);
    if (sys.palicada) melhoriasAtivas.unshift("Paliçada (+50% Poder Fort.)");
    if (sys.melhorias?.dormitorio > 0) melhoriasAtivas.push(`Dormitórios (${sys.melhorias.dormitorio}x)`);
    const donosTxt = (sys.personagensVinculados ?? []).map((p) => `${p.name} (+${p.poder})`).join(", ");

    await ChatMessage.create({
      author: game.user.id,
      speaker: ChatMessage.getSpeaker({ actor: this.document }),
      content: `
        <div class="aeh-chat-card">
          <header class="aeh-card-header">
            <h3><i class="fas fa-chess-rook"></i> Domínio: ${foundry.utils.escapeHTML(this.document.name)}</h3>
            <span class="aeh-badge aeh-badge-gold">Poder Total: ${sys.poderTotal}</span>
          </header>
          <div class="aeh-card-breakdown">
            <div><strong>Senhor:</strong> ${foundry.utils.escapeHTML(sys.senhor || "—")} | <strong>Localização:</strong> ${foundry.utils.escapeHTML(sys.localizacao || "—")}</div>
            ${donosTxt ? `<div><strong>Donos / Personagens:</strong> ${foundry.utils.escapeHTML(donosTxt)}</div>` : ""}
            <div><strong>Fortificação:</strong> ${sys.fortObj?.nome || "Nenhuma"} (Capacidade: ${sys.capacidadeTotal} pessoas | Guarnição Mín.: ${sys.guarnicaoMinima})</div>
          </div>
          <div class="aeh-card-effect">
            <strong>Poder Fortificação:</strong> ${sys.poderFortificacao} | <strong>Poder Guarnições:</strong> ${sys.poderGuarnicoes} | <strong>Poder Personagens:</strong> ${(sys.poderPersonagensVinculados || 0) + (sys.poderPersonagens || 0)}
            ${melhoriasAtivas.length ? `<br/><strong>Qualidades/Melhorias:</strong> ${melhoriasAtivas.join(", ")}` : ""}
            <br/><strong>Produção Diária:</strong> ${sys.resumoProducao}
          </div>
        </div>
      `
    });
  }

  static async #onEnviarParaCombateMassa() {
    return new AehOracleApp({ tab: "exercito", dominioId: this.document.id }).render({ force: true });
  }
}

/**
 * Ficha de Companheiro Animal — Relacionada à ficha dos Adversários (Animais, pág. 226),
 * com vínculo ao Personagem dono e controle completo pelo jogador.
 */
export class AehAnimalSheet extends HandlebarsApplicationMixin(ActorSheetV2) {
  static DEFAULT_OPTIONS = {
    classes: ["aeh", "themed", "theme-light", "sheet", "actor", "animal"],
    position: { width: 580, height: 560 },
    window: { resizable: true },
    form: { submitOnChange: true, closeOnSubmit: false },
    actions: {
      editImage: AehAnimalSheet.#onEditImage,
      abrirDono: AehAnimalSheet.#onAbrirDono,
      aplicarPorte: AehAnimalSheet.#onAplicarPorte,
      atacarAnimal: AehAnimalSheet.#onAtacarAnimal,
      descansarAnimal: AehAnimalSheet.#onDescansarAnimal,
      alimentarAnimal: AehAnimalSheet.#onAlimentarAnimal
    }
  };

  static PARTS = {
    form: {
      template: "systems/aeh/templates/actor-animal-sheet.hbs",
      scrollable: [".aeh-sheet-body"]
    }
  };

  async _prepareContext(options) {
    const context = await super._prepareContext(options);
    const sys = this.document.system;
    const personagens = (game.actors ?? [])
      .filter((a) => a.type === "personagem")
      .map((a) => ({ id: a.id, name: a.name, selected: a.id === sys.donoId }));

    return {
      ...context,
      actor: this.document,
      system: sys,
      dono: sys.donoActor,
      personagens,
      portesAnimal: AEH.PORTES_ANIMAL
    };
  }

  _onRender(context, options) {
    super._onRender(context, options);
    game.aeh?.applyHiborianThemeToElement?.(this.element);
  }

  static async #onEditImage(event, target) {
    return openImagePicker(this.document, target.dataset.edit || "img");
  }

  static async #onAbrirDono() {
    this.document.system.donoActor?.sheet?.render({ force: true });
  }

  static async #onAplicarPorte() {
    const porte = this.element.querySelector('[name="system.porte"]')?.value || this.document.system.porte || "grande";
    await this.document.aplicarPorteAnimal(porte);
    ui.notifications.info(`Estatísticas do porte "${AEH.PORTES_ANIMAL[porte]?.label || porte}" aplicadas a ${this.document.name}.`);
  }

  static async #onAtacarAnimal() {
    return this.document.publicarAcaoAnimal();
  }

  static async #onDescansarAnimal() {
    return this.document.descansarAnimal(false);
  }

  static async #onAlimentarAnimal() {
    const fomeAtual = Number(this.document.system.fome?.value || 0);
    const novaFome = Math.max(0, fomeAtual - 1);
    await this.document.update({ "system.fome.value": novaFome });
    await ChatMessage.create({
      author: game.user.id,
      speaker: ChatMessage.getSpeaker({ actor: this.document }),
      content: `<div class="aeh-chat-card"><header class="aeh-card-header"><h3><i class="fas fa-paw"></i> ${foundry.utils.escapeHTML(this.document.name)} Alimentado</h3></header><div class="aeh-card-effect">Consumiu Ração para Animais. Fome atual: <strong>${novaFome}</strong>.</div></div>`
    });
  }
}
