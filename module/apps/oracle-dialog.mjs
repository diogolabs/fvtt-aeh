import { AEH } from "../constants.mjs";
import { executeAehRoll } from "../dice/rolls.mjs";

const { ApplicationV2, HandlebarsApplicationMixin } = foundry.applications.api;
const RollCls = foundry.dice?.Roll ?? Roll;

export class AehOracleApp extends HandlebarsApplicationMixin(ApplicationV2) {
  constructor(options = {}) {
    super(options);
    this.activeTab = options.tab || "cenario";
    this.selectedActorId = options.actorId || game.user?.character?.id || "";
    this.selectedDominioId = options.dominioId || "";
    this.posturaAlvo = 8;
    this.perigoAlvo = 10;
    this.nomeAlvo = "Personagem do Cenário";
  }

  static DEFAULT_OPTIONS = {
    id: "aeh-oracle-app",
    classes: ["aeh", "themed", "theme-light", "aeh-oracle-window"],
    tag: "div",
    window: {
      title: "Oráculo & Ferramentas — Era Hiboriana",
      icon: "fas fa-eye",
      resizable: true
    },
    position: { width: 720, height: 740 },
    actions: {
      changeTab: AehOracleApp.#onChangeTab,
      rolarOraculoCenario: AehOracleApp.#onRolarOraculoCenario,
      rolarMedidorD10: AehOracleApp.#onRolarMedidorD10,
      rolarSentidos: AehOracleApp.#onRolarSentidos,
      rolarBancoPalavras: AehOracleApp.#onRolarBancoPalavras,
      rolarFraseConan: AehOracleApp.#onRolarFraseConan,
      rolarPersonagemImportante: AehOracleApp.#onRolarPersonagemImportante,
      rolarInteracaoPersonagem: AehOracleApp.#onRolarInteracaoPersonagem,
      rolarTerritorio: AehOracleApp.#onRolarTerritorio,
      viajarNacao: AehOracleApp.#onViajarNacao,
      rolarTabelaEvento: AehOracleApp.#onRolarTabelaEvento,
      gerarAventuraEnredo: AehOracleApp.#onGerarAventuraEnredo,
      rolarLocalDesafioAventura: AehOracleApp.#onRolarLocalDesafioAventura,
      rolarTesouro: AehOracleApp.#onRolarTesouro,
      visitarLocalAventura: AehOracleApp.#onVisitarLocalAventura,
      vencerAreaAventura: AehOracleApp.#onVencerAreaAventura,
      calcularCombateMassa: AehOracleApp.#onCalcularCombateMassa
    }
  };

  static PARTS = {
    main: {
      template: "systems/aeh/templates/oracle-app.hbs",
      scrollable: [".aeh-oracle-content"]
    }
  };

  async _prepareContext(options) {
    const personagens = (game.actors ?? []).filter((a) => a.type === "personagem");
    const dominios = (game.actors ?? []).filter((a) => a.type === "dominio");
    if (!this.selectedActorId && personagens.length > 0) {
      this.selectedActorId = personagens[0].id;
    }
    const actor = game.actors?.get(this.selectedActorId) ?? null;
    const dominio = this.selectedDominioId ? game.actors?.get(this.selectedDominioId) ?? null : null;
    const rollTables = (game.tables ?? []).map((t) => ({ id: t.id, name: t.name }));

    const unidadesExercito = AEH.UNIDADES_EXERCITO.map((u) => ({
      ...u,
      qtdAliado: dominio ? Number(dominio.system.guarnicoes?.[u.key] || 0) : 0
    }));

    return {
      activeTab: this.activeTab,
      personagens: personagens.map((p) => ({ id: p.id, name: p.name, selected: p.id === this.selectedActorId })),
      dominios: dominios.map((d) => ({ id: d.id, name: d.name, selected: d.id === this.selectedDominioId })),
      actor,
      dominio,
      nacoes: AEH.NACOES,
      sobrevivenciaTerreno: AEH.SOBREVIVENCIA_TERRENO,
      localidadesAventura: AEH.AVENTURA_LOCALIDADE,
      ameacasAventura: Object.keys(AEH.AVENTURA_AMEACA),
      oraculoTabela: AEH.ORACULO_TABELA,
      unidadesExercito,
      fortificacoesVeiculos: AEH.FORTIFICACOES_VEICULOS,
      rollTables,
      nomeAlvo: this.nomeAlvo,
      perigoAlvo: this.perigoAlvo,
      posturaAlvo: this.posturaAlvo,
      aliadoFortDefault: dominio?.system?.fortificacao || "nenhuma",
      aliadoPalicadaDefault: Boolean(dominio?.system?.palicada),
      aliadoNomeDefault: dominio ? `Guarnição de ${dominio.name}` : "Exército Aliado",
      aliadoPoderPersonagensDefault: dominio
        ? Number(dominio.system?.poderPersonagensVinculados || 0) + Number(dominio.system?.poderPersonagens || 0)
        : Number(actor?.system?.poderCombateMassa || 0),
      aliadoSenhorGuerra: Boolean(dominio?.system?.temSenhorDaGuerra || actor?.hasQualidade?.("senhorDaGuerra", "Senhor da Guerra"))
    };
  }

  _onRender(context, options) {
    super._onRender(context, options);
    game.aeh?.applyHiborianThemeToElement?.(this.element);
    const actorSelect = this.element.querySelector('[name="selectedActorId"]');
    if (actorSelect) {
      actorSelect.addEventListener("change", (ev) => {
        this.selectedActorId = ev.currentTarget.value;
        this.render();
      });
    }
    const domSelect = this.element.querySelector('[name="selectedDominioId"]');
    if (domSelect) {
      domSelect.addEventListener("change", (ev) => {
        this.selectedDominioId = ev.currentTarget.value;
        this.render();
      });
    }
  }

  static #onChangeTab(event, target) {
    const tab = target.dataset.tab;
    if (tab) {
      this.activeTab = tab;
      this.render();
    }
  }

  static async #onRolarOraculoCenario() {
    const root = this.element;
    const pergunta = root.querySelector('[name="oraculoPergunta"]')?.value?.trim() || "Pergunta ao Oráculo";
    const tipoProposta = root.querySelector('[name="oraculoProposta"]')?.value || "simNao";
    const customBaixo = root.querySelector('[name="customBaixo"]')?.value?.trim() || "Não / Negativo";
    const customAlto = root.querySelector('[name="customAlto"]')?.value?.trim() || "Sim / Positivo";

    const roll = new RollCls("1d10");
    await roll.evaluate();
    const d10 = roll.total;
    const isAlto = d10 >= 6;

    let respBaixo = customBaixo;
    let respAlto = customAlto;
    if (tipoProposta !== "custom") {
      const found = AEH.ORACULO_TABELA.find((o) => o.key === tipoProposta) ?? AEH.ORACULO_TABELA[0];
      respBaixo = found.baixo;
      respAlto = found.alto;
    }

    const content = `
      <div class="aeh-chat-card aeh-oraculo-card">
        <header class="aeh-card-header"><h3><i class="fas fa-eye"></i> Oráculo: Interação com o Cenário</h3></header>
        <div class="aeh-card-breakdown"><div><strong>Pergunta:</strong> <em>"${foundry.utils.escapeHTML(pergunta)}"</em></div></div>
        <div class="aeh-dice-strip">
          <span class="aeh-dice-label">1D10:</span>
          <span class="aeh-die active">${d10 === 10 ? "0 (10)" : d10}</span>
          <span class="aeh-badge">Faixa ${isAlto ? "6-0" : "1-5"}</span>
        </div>
        <div class="aeh-roll-total ${isAlto ? "sucesso" : "falha"}">
          <div class="aeh-status-banner"><strong>${foundry.utils.escapeHTML(isAlto ? respAlto : respBaixo)}</strong></div>
        </div>
        <div class="aeh-card-notes"><small><strong>1-5:</strong> ${foundry.utils.escapeHTML(respBaixo)} | <strong>6-0:</strong> ${foundry.utils.escapeHTML(respAlto)}</small></div>
      </div>
    `;
    await ChatMessage.create({ author: game.user.id, content, rolls: [roll] });
  }

  static async #onRolarMedidorD10() {
    const questao = this.element.querySelector('[name="medidorQuestao"]')?.value?.trim() || "Medida de Intensidade / Quantidade";
    const roll = new RollCls("1d10");
    await roll.evaluate();
    const d10 = roll.total;
    const avaliacao = d10 <= 3 ? "Baixo / Poucos (Favorável)" : d10 >= 8 ? "Alto / Muitos (Perigo à vista!)" : "Moderado / Médio";
    await ChatMessage.create({
      author: game.user.id,
      rolls: [roll],
      content: `<div class="aeh-chat-card"><header class="aeh-card-header"><h3><i class="fas fa-tachometer-alt"></i> Medidor 1D10</h3></header><div class="aeh-card-breakdown"><em>"${foundry.utils.escapeHTML(questao)}"</em></div><div class="aeh-dice-strip"><span class="aeh-die active">${d10}</span><span><strong>${d10}/10</strong> — ${avaliacao}</span></div></div>`
    });
  }

  static async #onRolarSentidos() {
    const rSentido = new RollCls("1d10");
    const rItem = new RollCls("1d10");
    await rSentido.evaluate();
    await rItem.evaluate();
    const s = rSentido.total;
    const idx = rItem.total - 1;
    const mapa = [
      { max: 2, key: "visao", label: "Visão (1-2)" },
      { max: 4, key: "audicao", label: "Audição (3-4)" },
      { max: 6, key: "tato", label: "Tato (5-6)" },
      { max: 8, key: "paladar", label: "Paladar (7-8)" },
      { max: 10, key: "olfato", label: "Olfato (9-0)" }
    ];
    const escolha = mapa.find((m) => s <= m.max) || mapa[0];
    const resultado = AEH.SENTIDOS[escolha.key][idx];
    await ChatMessage.create({
      author: game.user.id,
      rolls: [rSentido, rItem],
      content: `<div class="aeh-chat-card"><header class="aeh-card-header"><h3><i class="fas fa-hand-sparkles"></i> Tabela 16 — Sentidos</h3></header><div class="aeh-card-effect"><strong>${escolha.label}:</strong> ${resultado} <small>(Dados: ${s} e ${rItem.total})</small></div></div>`
    });
  }

  static async #onRolarBancoPalavras() {
    const r1 = new RollCls("1d10"); const r2 = new RollCls("1d10"); const r3 = new RollCls("1d10"); const r4 = new RollCls("1d10");
    await Promise.all([r1.evaluate(), r2.evaluate(), r3.evaluate(), r4.evaluate()]);
    const acao = AEH.BANCO_PALAVRAS.acao[r1.total - 1];
    const qual = AEH.BANCO_PALAVRAS.qualidade[r2.total - 1];
    const obj = AEH.BANCO_PALAVRAS.objeto[r3.total - 1];
    const ass = AEH.BANCO_PALAVRAS.assunto[r4.total - 1];
    await ChatMessage.create({
      author: game.user.id,
      rolls: [r1, r2, r3, r4],
      content: `<div class="aeh-chat-card"><header class="aeh-card-header"><h3><i class="fas fa-scroll"></i> Tabela 17 — Banco de Palavras</h3></header><div class="aeh-card-effect"><strong>Ação:</strong> ${acao}<br/><strong>Qualidade:</strong> ${qual}<br/><strong>Objeto:</strong> ${obj}<br/><strong>Assunto:</strong> ${ass}</div></div>`
    });
  }

  static async #onRolarFraseConan() {
    const r = new RollCls("1d10");
    await r.evaluate();
    const f = AEH.FRASES_CONAN.find((x) => r.total >= x.min && r.total <= x.max) || AEH.FRASES_CONAN[0];
    await ChatMessage.create({
      author: game.user.id,
      rolls: [r],
      content: `<div class="aeh-chat-card"><header class="aeh-card-header"><h3><i class="fas fa-quote-left"></i> O Cimério Disse (Tabela 14)</h3></header><div class="aeh-card-effect"><em>"${f.texto}"</em></div></div>`
    });
  }

  static async #onRolarPersonagemImportante() {
    const r1 = new RollCls("1d10");
    const r2 = new RollCls("1d10");
    await Promise.all([r1.evaluate(), r2.evaluate()]);
    const quem = AEH.PERSONAGENS_IMPORTANTES.quem[r1.total - 1];
    const rel = AEH.PERSONAGENS_IMPORTANTES.relacao[r2.total - 1];
    await ChatMessage.create({
      author: game.user.id,
      rolls: [r1, r2],
      content: `<div class="aeh-chat-card"><header class="aeh-card-header"><h3><i class="fas fa-user-tag"></i> Personagem Importante (Tabela 19)</h3></header><div class="aeh-card-effect"><strong>${quem}</strong> ${rel} <br/><small>(Dados: ${r1.total} e ${r2.total})</small></div></div>`
    });
  }

  static async #onRolarInteracaoPersonagem() {
    const root = this.element;
    const actor = game.actors?.get(this.selectedActorId);
    if (!actor) {
      ui.notifications.warn("Selecione um Personagem para realizar a interação!");
      return;
    }

    this.nomeAlvo = root.querySelector('[name="nomeAlvo"]')?.value?.trim() || "Personagem do Cenário";
    this.perigoAlvo = Number(root.querySelector('[name="perigoAlvo"]')?.value ?? 10);
    this.posturaAlvo = Number(root.querySelector('[name="posturaAlvo"]')?.value ?? 8);
    const modoDados = root.querySelector('[name="modoDadosSocial"]')?.value || "normal";
    const bonusHonrado = Boolean(root.querySelector('[name="bonusHonrado"]')?.checked) ? 2 : 0;

    const msg = await executeAehRoll({
      actor,
      titulo: `Interação com ${this.nomeAlvo}`,
      atributo: "espirito",
      pericia: "Manipulação",
      usarPericia: actor.hasPericia("manipulacao"),
      modoDados,
      perigoBase: this.perigoAlvo,
      modificadorExtra: bonusHonrado,
      tipoTeste: "social"
    });

    const res = msg?.flags?.aeh?.resultado;
    if (res?.sucesso && res?.impactoPostura > 0) {
      const posturaAnterior = this.posturaAlvo;
      this.posturaAlvo = Math.max(0, posturaAnterior - res.impactoPostura);
      const desmoralizado = this.posturaAlvo <= 0;

      await ChatMessage.create({
        author: game.user.id,
        speaker: ChatMessage.getSpeaker({ actor }),
        content: `<div class="aeh-chat-card"><header class="aeh-card-header"><h3>Postura de ${foundry.utils.escapeHTML(this.nomeAlvo)}</h3></header><div class="aeh-card-effect">Postura reduzida em <strong>${res.impactoPostura}</strong> (${posturaAnterior} &rarr; <strong>${this.posturaAlvo}</strong>).${desmoralizado ? `<br/><strong>Desmoralizado!</strong> ${foundry.utils.escapeHTML(this.nomeAlvo)} está sujeito a todas as suas vontades!` : ""}</div></div>`
      });
      this.render();
    }
  }

  static async #onRolarTerritorio() {
    const rCol = new RollCls("1d10");
    const rLin = new RollCls("1d10");
    await Promise.all([rCol.evaluate(), rLin.evaluate()]);
    const colIdx = Math.floor((rCol.total - 1) / 2);
    const linIdx = rLin.total - 1;
    const destino = AEH.TERRITORIOS[linIdx][colIdx];
    await ChatMessage.create({
      author: game.user.id,
      rolls: [rCol, rLin],
      content: `<div class="aeh-chat-card"><header class="aeh-card-header"><h3><i class="fas fa-compass"></i> Tabela 18 — Território Sorteado</h3></header><div class="aeh-card-effect"><strong>Destino:</strong> ${destino} <small>(Coluna ${rCol.total}, Linha ${rLin.total})</small></div></div>`
    });
  }

  static async #onViajarNacao(event, target) {
    const root = this.element;
    const actor = game.actors?.get(this.selectedActorId);
    const destino = root.querySelector('[name="destinoNacao"]')?.value || "Aquilônia";
    const ritmo = target.dataset.ritmo || "lenta";

    const cfg = {
      lenta: { label: "Marcha Lenta", fome: 0, dano: 0, desc: "Segue atento e poupando forças. Role 1 Evento de Ermo a cada 100 km." },
      rapida: { label: "Marcha Rápida", fome: 1, dano: 0, desc: "Recebe +1 Marcador de Fome. Role 1 Evento de Ermo a cada 100 km." },
      forcada: { label: "Marcha Forçada", fome: 1, dano: 5, desc: "Perde 5 pontos de Saúde e recebe +1 Marcador de Fome! Role 1 Evento de Ermo a cada 100 km." }
    }[ritmo];

    if (actor) {
      const updates = { "system.localizacaoAtual": destino };
      if (cfg.fome > 0) updates["system.fome.value"] = Number(actor.system.fome?.value || 0) + cfg.fome;
      if (cfg.dano > 0) updates["system.saude.value"] = Math.max(0, Number(actor.system.saude?.value || 0) - cfg.dano);
      await actor.update(updates);
    }

    await ChatMessage.create({
      author: game.user.id,
      speaker: ChatMessage.getSpeaker({ actor }),
      content: `<div class="aeh-chat-card"><header class="aeh-card-header"><h3><i class="fas fa-route"></i> Viagem para ${foundry.utils.escapeHTML(destino)}</h3><span class="aeh-badge">${cfg.label}</span></header><div class="aeh-card-effect">${cfg.desc}<br/><small>Lembre-se: cada personagem precisa de 1 Alimento por dia de viagem e acampar ao relento exige Evento de Ermo.</small></div></div>`
    });
    this.render();
  }

  static async #onRolarTabelaEvento(event, target) {
    const root = this.element;
    const tipo = target.dataset.tipo || "Evento";
    const dado = root.querySelector('[name="dadoTabelaEvento"]')?.value || "2d10";
    const tableId = root.querySelector('[name="rollTableId"]')?.value || "";

    if (tableId && game.tables?.get(tableId)) {
      await game.tables.get(tableId).draw();
      return;
    }

    const actor = game.actors?.get(this.selectedActorId);
    const local = actor?.system?.localizacaoAtual || "Era Hiboriana";

    if (dado === "2d10-par") {
      const r1 = new RollCls("1d10");
      const r2 = new RollCls("1d10");
      await Promise.all([r1.evaluate(), r2.evaluate()]);
      await ChatMessage.create({
        author: game.user.id,
        rolls: [r1, r2],
        content: `<div class="aeh-chat-card"><header class="aeh-card-header"><h3><i class="fas fa-map-marked-alt"></i> ${tipo} — ${foundry.utils.escapeHTML(local)}</h3></header><div class="aeh-card-effect"><strong>Tabela 2D10 (Coluna / Linha):</strong> 1º Dado = <strong>${r1.total === 10 ? "0 (10)" : r1.total}</strong> | 2º Dado = <strong>${r2.total === 10 ? "0 (10)" : r2.total}</strong></div></div>`
      });
      return;
    }

    const roll = new RollCls(dado);
    await roll.evaluate();
    await ChatMessage.create({
      author: game.user.id,
      rolls: [roll],
      content: `<div class="aeh-chat-card"><header class="aeh-card-header"><h3><i class="fas fa-map-marked-alt"></i> ${tipo} — ${foundry.utils.escapeHTML(local)}</h3></header><div class="aeh-card-effect"><strong>Resultado (${dado}):</strong> <strong>${roll.total}</strong></div></div>`
    });
  }

  static async #onGerarAventuraEnredo() {
    const r1 = new RollCls("1d10"); const r2 = new RollCls("1d10"); const r3 = new RollCls("1d10");
    await Promise.all([r1.evaluate(), r2.evaluate(), r3.evaluate()]);
    const ameaca = AEH.AVENTURA_ENREDO.ameaca[r1.total - 1];
    const quer = AEH.AVENTURA_ENREDO.quer[r2.total - 1];
    const alvo = AEH.AVENTURA_ENREDO.alvo[r3.total - 1];
    const enredo = `${ameaca} quer ${quer} ${alvo}`;

    const actor = game.actors?.get(this.selectedActorId);
    if (actor) {
      await actor.update({ "system.aventura.enredo": enredo, "system.aventura.locaisVisitados": 0, "system.aventura.ameacaEncontrada": false });
    }

    await ChatMessage.create({
      author: game.user.id,
      rolls: [r1, r2, r3],
      content: `<div class="aeh-chat-card"><header class="aeh-card-header"><h3><i class="fas fa-dungeon"></i> Nova Aventura (Tabela 12-A)</h3></header><div class="aeh-card-effect"><strong>Enredo:</strong> ${enredo}!<br/><small>(Ameaça: ${r1.total} | Ação: ${r2.total} | Alvo: ${r3.total})</small></div></div>`
    });
    this.render();
  }

  static async #onRolarLocalDesafioAventura() {
    const root = this.element;
    const tipoLoc = root.querySelector('[name="aventuraLocalidade"]')?.value || "torre";
    const tipoAmeaca = root.querySelector('[name="aventuraAmeaca"]')?.value || "Feiticeiro";

    const rLoc = new RollCls("1d10");
    const rCol = new RollCls("1d10");
    const rDes = new RollCls("1d10");
    await Promise.all([rLoc.evaluate(), rCol.evaluate(), rDes.evaluate()]);

    const locObj = AEH.AVENTURA_LOCALIDADE[tipoLoc] ?? AEH.AVENTURA_LOCALIDADE.torre;
    const sala = locObj.locais[rLoc.total - 1];
    const desafio = rCol.total <= 5
      ? AEH.AVENTURA_DESAFIO.baixo[rDes.total - 1]
      : AEH.AVENTURA_DESAFIO.alto[rDes.total - 1];

    let encontroHtml = "";
    if (desafio.includes("12-D")) {
      const rEnc = new RollCls("1d10");
      await rEnc.evaluate();
      const lista = AEH.AVENTURA_AMEACA[tipoAmeaca] ?? ["Guardas", "Guardas Treinados", "Assassino"];
      const encontro = rEnc.total <= 3 ? lista[0] : rEnc.total <= 6 ? lista[1] : lista[2];
      encontroHtml = `<br/><strong>Confronto (Tabela 12-D — ${tipoAmeaca}):</strong> ${encontro} <small>(D10: ${rEnc.total})</small>`;
    }

    await ChatMessage.create({
      author: game.user.id,
      rolls: [rLoc, rCol, rDes],
      content: `<div class="aeh-chat-card"><header class="aeh-card-header"><h3><i class="fas fa-compass"></i> Exploração: ${locObj.label} (Tabelas 12-B / 12-C)</h3></header><div class="aeh-card-effect"><strong>Local:</strong> ${sala} <small>(${rLoc.total})</small><br/><strong>Desafio:</strong> ${desafio} <small>(${rCol.total <= 5 ? "1-5" : "6-0"}, ${rDes.total})</small>${encontroHtml}</div></div>`
    });
  }

  static async #onRolarTesouro() {
    const r1 = new RollCls("1d10");
    const r2 = new RollCls("1d10");
    await Promise.all([r1.evaluate(), r2.evaluate()]);
    const faixa = r1.total <= 3 ? "1-3" : r1.total <= 6 ? "4-6" : r1.total <= 9 ? "7-9" : "0";
    const tesouro = AEH.TESOUROS[faixa][r2.total - 1];
    await ChatMessage.create({
      author: game.user.id,
      rolls: [r1, r2],
      content: `<div class="aeh-chat-card"><header class="aeh-card-header"><h3><i class="fas fa-gem"></i> Tesouro Encontrado (Tabela 13)</h3></header><div class="aeh-card-effect"><strong>${tesouro}</strong> <small>(Faixa ${faixa}, Dado ${r2.total})</small></div></div>`
    });
  }

  static async #onVisitarLocalAventura() {
    const actor = game.actors?.get(this.selectedActorId);
    if (!actor) return;
    const novo = Math.min(5, Number(actor.system.aventura?.locaisVisitados ?? 0) + 1);
    const quinto = novo >= 5;
    await actor.update({
      "system.aventura.locaisVisitados": novo,
      "system.aventura.ameacaEncontrada": quinto || actor.system.aventura?.ameacaEncontrada
    });
    await ChatMessage.create({
      author: game.user.id,
      speaker: ChatMessage.getSpeaker({ actor }),
      content: `<div class="aeh-chat-card"><header class="aeh-card-header"><h3>Aventura — Local ${novo}/5</h3></header><div class="aeh-card-effect"><strong>${actor.name}</strong> avançou para o <strong>${novo}º local</strong>.${quinto ? `<br/><strong class="aeh-text-danger">5º Local! A Ameaça Principal está obrigatoriamente aqui!</strong>` : ""}</div></div>`
    });
    this.render();
  }

  static async #onVencerAreaAventura() {
    const actor = game.actors?.get(this.selectedActorId);
    if (!actor) return;
    const xpVal = Number(actor.system.experiencia?.value ?? 0) + 1;
    const xpTot = Number(actor.system.experiencia?.total ?? 0) + 1;
    await actor.update({ "system.experiencia.value": xpVal, "system.experiencia.total": xpTot });
    await ChatMessage.create({
      author: game.user.id,
      speaker: ChatMessage.getSpeaker({ actor }),
      content: `<div class="aeh-chat-card"><header class="aeh-card-header"><h3>Local de Aventura Vencido!</h3></header><div class="aeh-card-effect"><strong>${actor.name}</strong> recebeu <strong>+1 XP extra</strong> (XP Disponível: ${xpVal}).</div></div>`
    });
    this.render();
  }

  /**
   * Resolução Completa de Combate em Massa (Tabelas 8, 9 e 10 + Senhor da Guerra + Duração + Perdas!)
   */
  static async #onCalcularCombateMassa() {
    const root = this.element;

    const calcularLado = (prefix) => {
      const nome = root.querySelector(`[name="${prefix}Nome"]`)?.value?.trim() || prefix;
      const poderPersonagens = Number(root.querySelector(`[name="${prefix}PoderPersonagens"]`)?.value ?? 0);
      const fortKey = root.querySelector(`[name="${prefix}Fortificacao"]`)?.value || "nenhuma";
      const palicada = Boolean(root.querySelector(`[name="${prefix}Palicada"]`)?.checked);
      const terreno = Boolean(root.querySelector(`[name="${prefix}Terreno"]`)?.checked);
      const senhorGuerra = Boolean(root.querySelector(`[name="${prefix}SenhorGuerra"]`)?.checked);
      const moral = Boolean(root.querySelector(`[name="${prefix}Moral"]`)?.checked);

      const fortObj = AEH.FORTIFICACOES_VEICULOS.find((f) => f.key === fortKey) ?? AEH.FORTIFICACOES_VEICULOS[0];
      const listaPoderUnidades = [];
      let poderArmasCerco = 0;

      for (const u of AEH.UNIDADES_EXERCITO) {
        const qtd = Math.max(0, Number(root.querySelector(`[name="${prefix}_unit_${u.key}"]`)?.value ?? 0));
        if (qtd <= 0) continue;
        if (u.key.startsWith("armaCerco")) {
          poderArmasCerco += qtd * u.poder;
        } else {
          for (let i = 0; i < qtd; i++) listaPoderUnidades.push(u.poder);
        }
      }

      const totalHumanas = listaPoderUnidades.length;
      const atendeGuarnicao = fortObj.guarnicao === 0 || totalHumanas >= fortObj.guarnicao;

      listaPoderUnidades.sort((a, b) => a - b);
      const descontadas = atendeGuarnicao ? fortObj.guarnicao : 0;
      const poderUnidades = poderPersonagens + poderArmasCerco + listaPoderUnidades.slice(descontadas).reduce((acc, v) => acc + v, 0);

      let poderFortificacao = atendeGuarnicao ? fortObj.poder : 0;
      if (poderFortificacao > 0 && palicada) {
        poderFortificacao = Math.ceil(poderFortificacao * 1.5);
      }

      const poderBase = poderUnidades + poderFortificacao;
      let poderFinal = poderBase;

      // Regra oficial da Qualidade Senhor da Guerra (pág. 47 & exemplo pág. 93):
      // Sem terreno: x1,5 | Com terreno: x2,0
      let multTerrenoLabel = "";
      if (senhorGuerra && terreno) {
        poderFinal = Math.ceil(poderFinal * 2.0);
        multTerrenoLabel = "Terreno + Senhor da Guerra (x2,0)";
      } else if (senhorGuerra) {
        poderFinal = Math.ceil(poderFinal * 1.5);
        multTerrenoLabel = "Senhor da Guerra (x1,5)";
      } else if (terreno) {
        poderFinal = Math.ceil(poderFinal * 1.5);
        multTerrenoLabel = "Terreno Vantajoso (x1,5)";
      }

      if (moral) {
        poderFinal = Math.ceil(poderFinal * 1.5);
      }

      return { nome, poderUnidades, poderFortificacao, poderBase, poderFinal, multTerrenoLabel, moral };
    };

    const aliado = calcularLado("aliado");
    const inimigo = calcularLado("inimigo");

    const menorPoder = Math.min(aliado.poderFinal, inimigo.poderFinal);
    const duracaoRodadas = Math.max(1, Math.floor(menorPoder / 50));

    // Rolagem automática da Tabela 10 (Cálculo das Perdas)
    const rAliado = new RollCls("1d10");
    const rInimigo = new RollCls("1d10");
    await Promise.all([rAliado.evaluate(), rInimigo.evaluate()]);
    const faixaA = AEH.TABELA_PERDAS.find((f) => rAliado.total >= f.min && rAliado.total <= f.max) ?? AEH.TABELA_PERDAS[2];
    const faixaI = AEH.TABELA_PERDAS.find((f) => rInimigo.total >= f.min && rInimigo.total <= f.max) ?? AEH.TABELA_PERDAS[2];

    let vencedor = "Empate Técnico!";
    let perdasAliado = Math.ceil(inimigo.poderBase * (faixaA.vencedorPct / 100));
    let perdasInimigo = Math.ceil(aliado.poderBase * (faixaI.vencedorPct / 100));
    let pctA = faixaA.vencedorPct;
    let pctI = faixaI.vencedorPct;

    if (aliado.poderFinal > inimigo.poderFinal) {
      vencedor = `Vitória de ${foundry.utils.escapeHTML(aliado.nome)} (${aliado.poderFinal} vs ${inimigo.poderFinal})`;
      pctA = faixaA.vencedorPct;
      pctI = faixaI.perdedorPct;
      perdasAliado = Math.ceil(inimigo.poderBase * (pctA / 100));
      perdasInimigo = Math.ceil(aliado.poderBase * (pctI / 100));
    } else if (inimigo.poderFinal > aliado.poderFinal) {
      vencedor = `Vitória de ${foundry.utils.escapeHTML(inimigo.nome)} (${inimigo.poderFinal} vs ${aliado.poderFinal})`;
      pctA = faixaA.perdedorPct;
      pctI = faixaI.vencedorPct;
      perdasAliado = Math.ceil(inimigo.poderBase * (pctA / 100));
      perdasInimigo = Math.ceil(aliado.poderBase * (pctI / 100));
    }

    const content = `
      <div class="aeh-chat-card">
        <header class="aeh-card-header">
          <h3><i class="fas fa-chess-rook"></i> Combate em Massa (Tabelas 8, 9 e 10)</h3>
          <span class="aeh-badge">Duração: ${duracaoRodadas} rodada(s)</span>
        </header>
        <div class="aeh-card-breakdown">
          <p><strong>${foundry.utils.escapeHTML(aliado.nome)}:</strong> Poder Final <strong>${aliado.poderFinal}</strong> (Base ${aliado.poderBase})<br/>
            <small>Unidades: ${aliado.poderUnidades} + Fort.: ${aliado.poderFortificacao}${aliado.multTerrenoLabel ? ` | ${aliado.multTerrenoLabel}` : ""}${aliado.moral ? " | Moral x1,5" : ""}</small>
          </p>
          <p><strong>${foundry.utils.escapeHTML(inimigo.nome)}:</strong> Poder Final <strong>${inimigo.poderFinal}</strong> (Base ${inimigo.poderBase})<br/>
            <small>Unidades: ${inimigo.poderUnidades} + Fort.: ${inimigo.poderFortificacao}${inimigo.multTerrenoLabel ? ` | ${inimigo.multTerrenoLabel}` : ""}${inimigo.moral ? " | Moral x1,5" : ""}</small>
          </p>
        </div>
        <div class="aeh-roll-total sucesso">
          <div class="aeh-status-banner"><strong>${vencedor}</strong></div>
        </div>
        <div class="aeh-card-effect">
          <strong>Cálculo das Perdas (Tabela 10):</strong><br/>
          • <strong>${foundry.utils.escapeHTML(aliado.nome)}</strong> (D10: ${rAliado.total} — ${faixaA.tipo}): perde <strong>${perdasAliado}</strong> de Poder (${pctA}% do inimigo).<br/>
          • <strong>${foundry.utils.escapeHTML(inimigo.nome)}</strong> (D10: ${rInimigo.total} — ${faixaI.tipo}): perde <strong>${perdasInimigo}</strong> de Poder (${pctI}% do inimigo).
        </div>
      </div>
    `;

    await ChatMessage.create({ author: game.user.id, rolls: [rAliado, rInimigo], content });
  }
}
