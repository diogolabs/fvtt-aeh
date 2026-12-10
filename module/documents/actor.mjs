import { AEH } from "../constants.mjs";
import { executeAehRoll, promptAehRollDialog } from "../dice/rolls.mjs";

const RollCls = foundry.dice?.Roll ?? Roll;

function normalizeStr(str = "") {
  return String(str)
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .trim();
}

/**
 * Extrai a quantidade de faces de uma fórmula simples de dado (ex: "1d10" -> 10, "1d6" -> 6).
 */
function getDieFaces(formula = "1d10") {
  const m = String(formula || "1d10").match(/d(\d+)/i);
  return m ? Math.max(2, Number(m[1])) : 10;
}

/**
 * Verifica se o resultado rolado corresponde à faixa/valores configurados numa Reação.
 * Aceita: "1-6", "7-10", "8-0" (0 = 10 em 1d10), "10", "0", "1, 3, 5", "1-3, 7, 9-10", "*" ou vazio.
 */
export function matchesReactionRange(valor, faixaStr = "", faces = 10) {
  const raw = String(faixaStr || "").trim();
  if (!raw || raw === "*") return true;

  const parseNum = (s) => {
    const n = Number(String(s).trim());
    if (Number.isNaN(n)) return null;
    if (n === 0 && faces === 10) return 10;
    return n;
  };

  const tokens = raw.split(/[,;]+/).map((t) => t.trim()).filter(Boolean);
  for (const token of tokens) {
    if (token.includes("-")) {
      const [minS, maxS] = token.split("-");
      const min = parseNum(minS);
      const max = parseNum(maxS);
      if (min !== null && max !== null && valor >= Math.min(min, max) && valor <= Math.max(min, max)) {
        return true;
      }
    } else {
      const single = parseNum(token);
      if (single !== null && valor === single) {
        return true;
      }
    }
  }
  return false;
}

/**
 * Verifica se a faixa de uma reação única já cobre todo o dado (ex: "1-10" em 1d10 ou "*").
 */
function coversEntireDie(faixaStr = "", faces = 10) {
  const raw = String(faixaStr || "").trim();
  if (!raw || raw === "*") return true;
  for (let v = 1; v <= faces; v++) {
    if (!matchesReactionRange(v, raw, faces)) return false;
  }
  return true;
}

export class AehActor extends Actor {

  /** @override */
  prepareDerivedData() {
    super.prepareDerivedData();

    if (this.type === "personagem") {
      this._preparePersonagemData();
    } else if (this.type === "adversario") {
      this._prepareAdversarioData();
    } else if (this.type === "dominio") {
      this._prepareDominioData();
    } else if (this.type === "animal") {
      this._prepareAnimalData();
    }
  }

  _preparePersonagemData() {
    const sys = this.system;

    const corpoTotal = Number(sys.atributos?.corpo?.value ?? 3) + Number(sys.atributos?.corpo?.bonus ?? 0);
    const espiritoTotal = Number(sys.atributos?.espirito?.value ?? 3) + Number(sys.atributos?.espirito?.bonus ?? 0);
    const menteTotal = Number(sys.atributos?.mente?.value ?? 3) + Number(sys.atributos?.mente?.bonus ?? 0);

    sys.atributos.corpo.total = corpoTotal;
    sys.atributos.espirito.total = espiritoTotal;
    sys.atributos.mente.total = menteTotal;

    // Soma modular de bônus de Saúde, Postura e Vontade vindos de Itens do tipo Qualidade
    let bonusQualSaude = 0;
    let bonusQualPostura = 0;
    let bonusQualVontade = 0;

    for (const item of this.items ?? []) {
      if (item.type !== "qualidade") continue;
      bonusQualSaude += Number(item.system?.bonusSaude || 0);
      bonusQualPostura += Number(item.system?.bonusPostura || 0);
      bonusQualVontade += Number(item.system?.bonusVontade || 0);
    }

    // Fórmulas oficiais de Aventuras na Era Hiboriana:
    sys.saude.max = 5 + corpoTotal + bonusQualSaude + Number(sys.saude?.bonus ?? 0);
    sys.postura.max = 5 + espiritoTotal + bonusQualPostura + Number(sys.postura?.bonus ?? 0);
    sys.vontade.max = 5 + menteTotal + bonusQualVontade + Number(sys.vontade?.bonus ?? 0);

    // Fome (Crítico = Corpo -> Desvantagem em todos os testes; Máximo = Saúde -> Morte)
    sys.fome.critico = corpoTotal;
    sys.fome.max = sys.saude.max;
    sys.fomeCritica = sys.fome.value >= corpoTotal && corpoTotal > 0;
    sys.mortoFome = sys.fome.value >= sys.saude.max && sys.saude.max > 0;

    // Loucura (Crítico = Mente -> Desvantagem em todos os testes; Máximo = Vontade -> Morte)
    sys.loucura.critico = menteTotal;
    sys.loucura.max = sys.vontade.max;
    sys.loucuraCritica = sys.loucura.value >= menteTotal && menteTotal > 0;
    sys.mortoLoucura = sys.loucura.value >= sys.vontade.max && sys.vontade.max > 0;

    // Feitiços Iniciais = Mente (ou 2x Mente se possuir Perícia Feitiçaria + Qualidade Feiticeiro)
    const temPericiaFeiticaria = this.hasPericia("feiticaria");
    const temQualidadeFeiticeiro = this.hasQualidade("feiticeiro", "Feiticeiro");
    sys.podeConjurar = temPericiaFeiticaria || temQualidadeFeiticeiro || this.hasQualidade("domSobrenatural", "Dom Sobrenatural");
    sys.maxFeiticosIniciais = temPericiaFeiticaria
      ? menteTotal * (temQualidadeFeiticeiro ? 2 : 1)
      : temQualidadeFeiticeiro
        ? menteTotal
        : 0;

    // Poder do Personagem em Combate em Massa = somatória de todos os pontos de Atributos
    sys.poderCombateMassa = corpoTotal + espiritoTotal + menteTotal;

    // Moedas Iniciais (pág. 49) = Mente x 100 Moedas (x2 se possuir Abastado)
    const multAbastado = this.hasQualidade("abastado", "Abastado") ? 2 : 1;
    sys.moedasIniciaisSugeridas = menteTotal * 100 * multAbastado;

    // Resistência a Dano Total
    sys.resistenciaDanoTotal = this.getResistenciaDano();

    // Estados de reserva zerada
    sys.inconsciente = sys.saude.value <= 0 && (!this.hasQualidade("destemido", "Destemido") || sys.vontade.value <= 0);
    sys.desmoralizado = sys.postura.value <= 0;
    sys.desmotivado = sys.vontade.value <= 0;
  }

  _prepareAdversarioData() {
    const sys = this.system;
    sys.derrotadoSaude = sys.saude.value <= 0;
    sys.derrotadoPostura = sys.postura.value <= 0;
    sys.derrotadoVontade = sys.vontade.value <= 0;
  }

  _prepareDominioData() {
    const sys = this.system;
    const fortObj = AEH.FORTIFICACOES_VEICULOS.find((f) => f.key === sys.fortificacao)
      ?? AEH.FORTIFICACOES_VEICULOS.find((f) => f.key === "casa");

    const dormitorios = Number(sys.melhorias?.dormitorio || 0);
    sys.fortObj = fortObj;
    sys.capacidadeTotal = (fortObj?.capacidade || 0) + dormitorios * 5;
    sys.guarnicaoMinima = fortObj?.guarnicao || 0;

    // Cálculo do Poder das Guarnições com desconto automático da Guarnição Mínima
    const listaPoderUnidades = [];
    let poderArmasCerco = 0;
    for (const u of AEH.UNIDADES_EXERCITO) {
      const qtd = Math.max(0, Number(sys.guarnicoes?.[u.key] || 0));
      if (qtd <= 0) continue;
      if (u.key.startsWith("armaCerco")) {
        poderArmasCerco += qtd * u.poder;
      } else {
        for (let i = 0; i < qtd; i++) listaPoderUnidades.push(u.poder);
      }
    }

    const totalDefensores = listaPoderUnidades.length;
    const atendeGuarnicao = sys.guarnicaoMinima === 0 || totalDefensores >= sys.guarnicaoMinima;

    listaPoderUnidades.sort((a, b) => a - b);
    const descontadas = atendeGuarnicao ? sys.guarnicaoMinima : 0;
    const unidadesSomadas = listaPoderUnidades.slice(descontadas);
    const poderGuarnicoes = poderArmasCerco + unidadesSomadas.reduce((acc, v) => acc + v, 0);

    let poderFortificacao = atendeGuarnicao ? (fortObj?.poder || 0) : 0;
    if (poderFortificacao > 0 && sys.palicada) {
      poderFortificacao = Math.ceil(poderFortificacao * 1.5);
    }

    // Personagens / Senhores vinculados por arrastar-e-soltar (soma automática do Poder em Combate em Massa)
    const ids = Array.isArray(sys.personagensIds) ? sys.personagensIds : [];
    const personagensVinculados = [];
    let poderPersonagensVinculados = 0;
    let temSenhorDaGuerra = false;

    for (const id of ids) {
      const p = game.actors?.get(id);
      if (!p || p.type !== "personagem") continue;
      const corpo = Number(p.system?.atributos?.corpo?.value ?? 3) + Number(p.system?.atributos?.corpo?.bonus ?? 0);
      const espirito = Number(p.system?.atributos?.espirito?.value ?? 3) + Number(p.system?.atributos?.espirito?.bonus ?? 0);
      const mente = Number(p.system?.atributos?.mente?.value ?? 3) + Number(p.system?.atributos?.mente?.bonus ?? 0);
      const poder = corpo + espirito + mente;
      const isSenhorDaGuerra = p.hasQualidade?.("senhorDaGuerra", "Senhor da Guerra") ?? false;
      const isSenhorDeTerras = p.hasQualidade?.("senhorDeTerras", "Senhor de Terras") ?? false;
      if (isSenhorDaGuerra) temSenhorDaGuerra = true;

      poderPersonagensVinculados += poder;
      personagensVinculados.push({
        id: p.id,
        name: p.name,
        img: p.img,
        corpo,
        espirito,
        mente,
        poder,
        isSenhorDaGuerra,
        isSenhorDeTerras
      });
    }

    sys.personagensVinculados = personagensVinculados;
    sys.poderPersonagensVinculados = poderPersonagensVinculados;
    sys.temSenhorDaGuerra = temSenhorDaGuerra;
    sys.totalDefensores = totalDefensores;
    sys.atendeGuarnicao = atendeGuarnicao;
    sys.poderFortificacao = poderFortificacao;
    sys.poderGuarnicoes = poderGuarnicoes;
    sys.poderTotal = poderFortificacao + poderGuarnicoes + poderPersonagensVinculados + Number(sys.poderPersonagens || 0);

    // Resumo de Produção Diária das melhorias
    const producao = [];
    let alimentosDia = 0;
    let ervasDia = 0;
    if (sys.melhorias?.coletorAgua) alimentosDia += 2;
    if (sys.melhorias?.plantacao) alimentosDia += 5;
    if (sys.melhorias?.criadouro) producao.push("Criadouro (até 4 Alimentos ou 2 Veneno/Seda/dia)");
    if (sys.melhorias?.estabulos) producao.push("Estábulos (até 10 Alimentos/dia + Lã)");
    if (sys.melhorias?.estufa) ervasDia += 2;
    if (sys.melhorias?.jardim) ervasDia += 2;
    if (alimentosDia > 0) producao.unshift(`${alimentosDia} Alimento(s)/dia`);
    if (ervasDia > 0) producao.push(`${ervasDia} Erva(s)/dia`);
    sys.resumoProducao = producao.length ? producao.join(" • ") : "Sem produção configurada";
  }

  _prepareAnimalData() {
    const sys = this.system;
    const porteObj = AEH.PORTES_ANIMAL[sys.porte] ?? AEH.PORTES_ANIMAL.grande;
    sys.porteLabel = porteObj.label;
    sys.donoActor = sys.donoId ? game.actors?.get(sys.donoId) ?? null : null;
    sys.derrotadoSaude = sys.saude.value <= 0;
    sys.derrotadoPostura = sys.postura.value <= 0;
    sys.derrotadoVontade = sys.vontade.value <= 0;
  }

  /**
   * Aplica as estatísticas oficiais do livro (pág. 226) ao Companheiro Animal conforme o Porte.
   */
  async aplicarPorteAnimal(porte) {
    if (this.type !== "animal") return;
    const cfg = AEH.PORTES_ANIMAL[porte] ?? AEH.PORTES_ANIMAL.grande;
    return this.update({
      "system.porte": porte,
      "system.saude.value": cfg.saude,
      "system.saude.max": cfg.saude,
      "system.postura.value": cfg.postura,
      "system.postura.max": cfg.postura,
      "system.vontade.value": cfg.vontade,
      "system.vontade.max": cfg.vontade,
      "system.danoAtaque": cfg.dano
    });
  }

  /**
   * Publica uma ação ou ataque do Companheiro Animal no Chat.
   */
  async publicarAcaoAnimal() {
    if (this.type !== "animal") return;
    const sys = this.system;
    const donoNome = sys.donoActor?.name ? ` (Companheiro de ${foundry.utils.escapeHTML(sys.donoActor.name)})` : "";
    return ChatMessage.create({
      author: game.user.id,
      speaker: ChatMessage.getSpeaker({ actor: this }),
      content: `
        <div class="aeh-chat-card">
          <header class="aeh-card-header">
            <h3><i class="fas fa-paw"></i> ${foundry.utils.escapeHTML(this.name)}</h3>
            <span class="aeh-badge aeh-badge-gold">Porte ${sys.porteLabel}</span>
          </header>
          <div class="aeh-adv-chat-stats">
            <span><strong>SAÚDE:</strong> ${sys.saude.value}/${sys.saude.max}</span>
            <span><strong>POSTURA:</strong> ${sys.postura.value}/${sys.postura.max}</span>
            <span><strong>VONTADE:</strong> ${sys.vontade.value}/${sys.vontade.max}</span>
          </div>
          <div class="aeh-card-effect">
            <strong>Companheiro Animal${donoNome}</strong><br/>
            <strong>Ataque / Ação:</strong> ${foundry.utils.escapeHTML(sys.ataqueTexto || "Ataca conforme sua natureza.")}<br/>
            <strong>Dano Base:</strong> ${sys.danoAtaque} ponto(s) à Saúde.
          </div>
          ${sys.habilidades ? `<div class="aeh-card-notes">${sys.habilidades}</div>` : ""}
          ${sys.danoAtaque > 0 ? `
            <footer class="aeh-card-actions">
              <button type="button" class="aeh-chat-btn aeh-chat-btn-danger" data-action="aplicarDanoAlvo" data-dano="${sys.danoAtaque}" data-fonte="${foundry.utils.escapeHTML(this.name)}" title="Aplica dano no token marcado com T ou selecionado, descontando Armadura/RD">
                <i class="fas fa-paw"></i> Aplicar ${sys.danoAtaque} Dano no Alvo
              </button>
            </footer>` : ""}
        </div>
      `
    });
  }

  /**
   * Descanso para Companheiro Animal (+1 ou +2 Saúde/Postura/Vontade).
   */
  async descansarAnimal(comTratamento = false) {
    if (this.type !== "animal") return;
    const rec = comTratamento ? 2 : 1;
    const novaSaude = Math.min(this.system.saude.max, this.system.saude.value + rec);
    const novaPostura = Math.min(this.system.postura.max, this.system.postura.value + rec);
    const novaVontade = Math.min(this.system.vontade.max, this.system.vontade.value + rec);
    await this.update({
      "system.saude.value": novaSaude,
      "system.postura.value": novaPostura,
      "system.vontade.value": novaVontade
    });
    return ChatMessage.create({
      author: game.user.id,
      speaker: ChatMessage.getSpeaker({ actor: this }),
      content: `<div class="aeh-chat-card"><header class="aeh-card-header"><h3><i class="fas fa-paw"></i> Descanso — ${foundry.utils.escapeHTML(this.name)}</h3></header><div class="aeh-card-effect">Recuperou <strong>+${rec}</strong> em Saúde (${novaSaude}/${this.system.saude.max}), Postura (${novaPostura}/${this.system.postura.max}) e Vontade (${novaVontade}/${this.system.vontade.max}).</div></div>`
    });
  }

  /**
   * Busca um Item de Perícia na ficha (por id, slug ou nome).
   */
  findPericiaItem(ref = "") {
    if (!this.items || !ref) return null;
    const direct = this.items.get(ref);
    if (direct && direct.type === "pericia") return direct;

    const target = normalizeStr(ref);
    const labelRef = AEH.PERICIAS[ref]?.label ? normalizeStr(AEH.PERICIAS[ref].label) : "";

    return (
      this.items.find((i) => {
        if (i.type !== "pericia") return false;
        const iSlug = normalizeStr(i.system?.slug || "");
        const iName = normalizeStr(i.name || "");
        return iSlug === target || iName === target || (labelRef && iName === labelRef);
      }) ?? null
    );
  }

  hasPericia(ref = "") {
    return Boolean(this.findPericiaItem(ref));
  }

  /**
   * Retorna +4 se a Perícia estiver marcada como Perito, +2 se possuí-la normalmente, ou 0 caso não possua.
   */
  getPericiaBonus(ref = "") {
    const item = this.findPericiaItem(ref);
    if (!item) return 0;
    return item.system?.perito ? 4 : 2;
  }

  hasQualidade(slug, nome = "") {
    if (!this.items) return false;
    const targetSlug = normalizeStr(slug || "");
    const targetNome = normalizeStr(nome || "");
    return this.items.some((i) => {
      if (i.type !== "qualidade") return false;
      const itemSlug = normalizeStr(i.system?.slug || "");
      const itemName = normalizeStr(i.name || "");
      return (targetSlug && itemSlug === targetSlug) || (targetNome && itemName === targetNome);
    });
  }

  isUsandoEquipamentoLeveSemEscudo(armaAtiva = null) {
    const armadurasEquipadas = this.items.filter((i) => i.type === "armadura" && i.system.equipada);
    if (armadurasEquipadas.some((a) => a.system.escudo)) return false;
    if (armadurasEquipadas.some((a) => !a.system.leve)) return false;
    if (armaAtiva && !armaAtiva.system?.leve) return false;
    return true;
  }

  temArmaduraDesajeitada() {
    return this.items.some(
      (i) => i.type === "armadura" && i.system.equipada && i.system.desajeitada
    );
  }

  getResistenciaDano() {
    if (this.type === "adversario") return Number(this.system.armadura || 0);
    if (this.type !== "personagem") return 0;
    let rd = 0;
    for (const item of this.items) {
      if (item.type === "armadura" && item.system.equipada) {
        rd += Number(item.system.resistenciaDano || 0);
      } else if (item.type === "qualidade") {
        rd += Number(item.system?.bonusRD || 0);
      }
    }
    if (this.hasQualidade("lutadorVeloz", "Lutador Veloz") && this.isUsandoEquipamentoLeveSemEscudo()) {
      rd += 1;
    }
    return rd;
  }

  /**
   * Calcula modificadores de Artefatos equipados para Feitiçaria (ex: Cajado Mágico, Adaga Ritual, Anel da Serpente).
   */
  getArtefatoFeiticariaBonus() {
    if (!this.items) return { reduzVontade: 0, concedeVantagem: false, nomes: [] };
    let reduzVontade = 0;
    let concedeVantagem = false;
    const nomes = [];
    for (const item of this.items) {
      if (item.type !== "artefato" || !item.system.equipado) continue;
      const red = Number(item.system.reduzCustoVontade || 0);
      if (red > reduzVontade) reduzVontade = red; // Não acumulam indefinidamente
      if (item.system.concedeVantagemFeiticaria) concedeVantagem = true;
      if (red > 0 || item.system.concedeVantagemFeiticaria) nomes.push(item.name);
    }
    return { reduzVontade, concedeVantagem, nomes };
  }

  async descansar(comTratamento = false) {
    if (this.type !== "personagem") return;
    const rec = comTratamento ? 2 : 1;
    const novaSaude = Math.min(this.system.saude.max, this.system.saude.value + rec);
    const novaPostura = Math.min(this.system.postura.max, this.system.postura.value + rec);
    const novaVontade = Math.min(this.system.vontade.max, this.system.vontade.value + rec);

    await this.update({
      "system.saude.value": novaSaude,
      "system.postura.value": novaPostura,
      "system.vontade.value": novaVontade
    });

    const titulo = comTratamento ? "Tratamento / Casa de Cura" : "Descanso (8 horas)";
    const msg = `<div class="aeh-chat-card"><header class="aeh-card-header"><h3>${titulo} — ${this.name}</h3></header><div class="aeh-card-effect">Recuperou <strong>+${rec} ponto(s)</strong> em Saúde (${novaSaude}/${this.system.saude.max}), Postura (${novaPostura}/${this.system.postura.max}) e Vontade (${novaVontade}/${this.system.vontade.max}).</div></div>`;

    await ChatMessage.create({
      author: game.user.id,
      speaker: ChatMessage.getSpeaker({ actor: this }),
      content: msg
    });
  }

  /**
   * Consome 1 unidade de Alimento: reduz 1 marcador de Fome (se houver) ou alimenta no dia.
   */
  async consumirAlimento() {
    if (this.type !== "personagem") return;
    const alimentos = Number(this.system.alimentos || 0);
    const fomeAtual = Number(this.system.fome?.value || 0);
    if (alimentos <= 0) {
      ui.notifications.warn(`${this.name} não possui unidades de Alimento no inventário!`);
      return;
    }
    const novaFome = Math.max(0, fomeAtual - 1);
    await this.update({
      "system.alimentos": alimentos - 1,
      "system.fome.value": novaFome
    });

    const detalhe = fomeAtual > 0
      ? `Removeu 1 marcador de Fome (${fomeAtual} &rarr; <strong>${novaFome}</strong>).`
      : `Alimentou-se para o dia, suspendendo o ganho de marcadores de Fome.`;

    await ChatMessage.create({
      author: game.user.id,
      speaker: ChatMessage.getSpeaker({ actor: this }),
      content: `<div class="aeh-chat-card"><header class="aeh-card-header"><h3>Alimento Consumido — ${this.name}</h3></header><div class="aeh-card-effect">${detalhe} Alimentos restantes: <strong>${alimentos - 1}</strong>.</div></div>`
    });
  }

  async alterarMarcador(tipo, delta = 1, motivo = "") {
    if (this.type !== "personagem") return;
    const campo = tipo === "loucura" ? "loucura" : "fome";
    const label = tipo === "loucura" ? "Loucura" : "Fome";
    const atual = Number(this.system[campo]?.value || 0);
    const novo = Math.max(0, atual + delta);
    await this.update({ [`system.${campo}.value`]: novo });

    const critico = this.system[campo].critico;
    const max = this.system[campo].max;
    let alerta = "";
    if (novo >= max && max > 0) {
      alerta = `<br/><strong class="aeh-text-danger">LIMITE MÁXIMO (${max}) ATINGIDO! ${this.name} sucumbiu à ${label}!</strong>`;
    } else if (novo >= critico && critico > 0) {
      alerta = `<br/><strong class="aeh-text-warn">NÍVEL CRÍTICO (${critico})! ${this.name} sofre Desvantagem em todos os testes!</strong>`;
    }

    await ChatMessage.create({
      author: game.user.id,
      speaker: ChatMessage.getSpeaker({ actor: this }),
      content: `<div class="aeh-chat-card"><header class="aeh-card-header"><h3>Marcador de ${label} — ${this.name}</h3></header><div class="aeh-card-effect">${delta > 0 ? `+${delta}` : delta} marcador(es) de ${label}${motivo ? ` (${motivo})` : ""}. Total atual: <strong>${novo}</strong> (Crítico: ${critico} | Máx: ${max}).${alerta}</div></div>`
    });
  }

  async sofrerDano(dano) {
    const valor = Math.max(0, Number(dano) || 0);
    if (valor <= 0) return;

    let saudeAtual = Number(this.system.saude.value || 0);
    let vontadeAtual = Number(this.system.vontade?.value || 0);
    const destemido = this.type === "personagem" && this.hasQualidade("destemido", "Destemido");

    let danoRestante = valor;
    const absorvidoSaude = Math.min(saudeAtual, danoRestante);
    saudeAtual -= absorvidoSaude;
    danoRestante -= absorvidoSaude;

    let absorvidoVontade = 0;
    if (danoRestante > 0 && destemido) {
      absorvidoVontade = Math.min(vontadeAtual, danoRestante);
      vontadeAtual -= absorvidoVontade;
    }

    const updates = { "system.saude.value": saudeAtual };
    if (absorvidoVontade > 0) updates["system.vontade.value"] = vontadeAtual;
    await this.update(updates);

    let extraTxt = "";
    if (absorvidoVontade > 0) {
      extraTxt = ` (<strong>Destemido</strong>: ${absorvidoVontade} ponto(s) absorvidos pela Vontade!)`;
    }
    if (saudeAtual <= 0 && (!destemido || vontadeAtual <= 0)) {
      extraTxt += ` <strong>${this.name} caiu inconsciente!</strong>`;
    }

    await ChatMessage.create({
      author: game.user.id,
      speaker: ChatMessage.getSpeaker({ actor: this }),
      content: `<div class="aeh-chat-card"><header class="aeh-card-header"><h3>Ferimento Sofrido — ${this.name}</h3></header><div class="aeh-card-effect">Sofreu <strong>${valor}</strong> de dano à Saúde. Saúde atual: <strong>${saudeAtual}/${this.system.saude.max}</strong>.${extraTxt}</div></div>`
    });
  }

  /**
   * Aplica dano recebido a qualquer Ator combatente (Adversário, Personagem ou Animal),
   * descontando automaticamente a Armadura Natural / RD equipada.
   */
  async aplicarDanoRecebido(danoBruto, { ignorarArmadura = false, fonte = "" } = {}) {
    if (!this.system?.saude) return;
    const bruto = Math.max(0, Number(danoBruto) || 0);
    if (bruto <= 0) return;

    let armadura = 0;
    if (!ignorarArmadura) {
      if (this.type === "adversario") armadura = Math.max(0, Number(this.system.armadura || 0));
      else if (this.type === "personagem") armadura = Math.max(0, Number(this.getResistenciaDano?.() || 0));
    }

    const efetivo = Math.max(0, bruto - armadura);
    let saudeAtual = Number(this.system.saude.value || 0);
    let vontadeAtual = Number(this.system.vontade?.value || 0);
    const destemido = this.type === "personagem" && this.hasQualidade("destemido", "Destemido");

    let restante = efetivo;
    const absorvidoSaude = Math.min(saudeAtual, restante);
    saudeAtual -= absorvidoSaude;
    restante -= absorvidoSaude;

    let absorvidoVontade = 0;
    if (restante > 0 && destemido) {
      absorvidoVontade = Math.min(vontadeAtual, restante);
      vontadeAtual -= absorvidoVontade;
    }

    const updates = { "system.saude.value": saudeAtual };
    if (absorvidoVontade > 0) updates["system.vontade.value"] = vontadeAtual;
    await this.update(updates);

    let extraTxt = "";
    if (absorvidoVontade > 0) {
      extraTxt += ` (<strong>Destemido</strong>: ${absorvidoVontade} ponto(s) absorvidos pela Vontade!)`;
    }
    if (saudeAtual <= 0 && (!destemido || vontadeAtual <= 0)) {
      const estado = this.type === "adversario" ? "foi derrotado!" : "caiu inconsciente!";
      extraTxt += ` <strong class="aeh-text-danger">${foundry.utils.escapeHTML(this.name)} ${estado}</strong>`;
    }

    const armaduraTxt = armadura > 0 ? ` (${bruto} bruto − ${armadura} Armadura/RD)` : "";
    const fonteTxt = fonte ? ` de <strong>${foundry.utils.escapeHTML(fonte)}</strong>` : "";

    await ChatMessage.create({
      author: game.user.id,
      speaker: ChatMessage.getSpeaker({ actor: this }),
      content: `
        <div class="aeh-chat-card">
          <header class="aeh-card-header">
            <h3><i class="fas fa-heart-broken"></i> Dano Aplicado — ${foundry.utils.escapeHTML(this.name)}</h3>
          </header>
          <div class="aeh-card-effect">
            Sofreu <strong>${efetivo}</strong> de dano à Saúde${armaduraTxt}${fonteTxt}.
            <br/>Saúde atual: <strong>${saudeAtual}/${this.system.saude.max}</strong>.${extraTxt}
          </div>
        </div>
      `
    });
  }

  /**
   * Reduz a Postura do Ator (Desarme, Interação Social / Manipulação, etc.).
   */
  async aplicarDanoPostura(valor, { fonte = "" } = {}) {
    if (!this.system?.postura) return;
    const reducao = Math.max(0, Number(valor) || 0);
    if (reducao <= 0) return;

    const atual = Number(this.system.postura.value || 0);
    const nova = Math.max(0, atual - reducao);
    await this.update({ "system.postura.value": nova });

    const alerta = nova <= 0
      ? ` <strong class="aeh-text-danger">${foundry.utils.escapeHTML(this.name)} chegou a 0 de Postura (${this.type === "adversario" ? "rende-se / desmoralizado" : "desmoralizado"})!</strong>`
      : "";
    const fonteTxt = fonte ? ` (${foundry.utils.escapeHTML(fonte)})` : "";

    await ChatMessage.create({
      author: game.user.id,
      speaker: ChatMessage.getSpeaker({ actor: this }),
      content: `
        <div class="aeh-chat-card">
          <header class="aeh-card-header">
            <h3><i class="fas fa-comments"></i> Postura Reduzida — ${foundry.utils.escapeHTML(this.name)}</h3>
          </header>
          <div class="aeh-card-effect">
            Perdeu <strong>${reducao}</strong> ponto(s) de Postura${fonteTxt}.
            <br/>Postura atual: <strong>${nova}/${this.system.postura.max}</strong>.${alerta}
          </div>
        </div>
      `
    });
  }

  async gastarVontadeParaRerolar(rollConfig) {
    if (this.type !== "personagem") return;
    const vontadeAtual = Number(this.system.vontade?.value ?? 0);
    if (vontadeAtual <= 0) {
      ui.notifications.warn(`${this.name} não possui pontos de Vontade disponíveis para rerolar!`);
      return;
    }
    await this.update({ "system.vontade.value": vontadeAtual - 1 });
    return executeAehRoll({
      ...rollConfig,
      actor: this,
      isRerollVontade: true
    });
  }

  /**
   * Executa uma das Ações Básicas de Aventuras na Era Hiboriana (pág. 96-97).
   */
  async executarAcaoHiboriana(acao) {
    if (this.type !== "personagem") return;

    switch (acao) {
      case "abrigo":
        return promptAehRollDialog({
          actor: this,
          titulo: "Procurar Abrigo / Comida",
          atributo: "mente",
          pericia: "Sobrevivência",
          tipoTeste: "padrao"
        });

      case "comprar":
        return promptAehRollDialog({
          actor: this,
          titulo: "Comprar Algo / Contratar Alguém (Barganha)",
          atributo: "espirito",
          pericia: "Manipulação",
          tipoTeste: "barganha"
        });

      case "encontrarPessoa":
        return promptAehRollDialog({
          actor: this,
          titulo: "Encontrar uma Pessoa",
          atributo: "mente",
          pericia: "Investigação",
          tipoTeste: "padrao"
        });

      case "interagirPersonagem":
        return promptAehRollDialog({
          actor: this,
          titulo: "Interagir com Personagem (Oráculo)",
          atributo: "espirito",
          pericia: "Manipulação",
          tipoTeste: "social"
        });

      case "resistirLoucura":
        return promptAehRollDialog({
          actor: this,
          titulo: "Resistir à Loucura — Mente (Sobrevivência)",
          atributo: "mente",
          pericia: "Sobrevivência",
          tipoTeste: "loucura"
        });

      case "tratarLoucura":
        return promptAehRollDialog({
          actor: this,
          titulo: "Tratar Loucura de Alvo — Espírito (Artes / Conhecimento)",
          atributo: "espirito",
          pericia: this.hasPericia("artes") ? "Artes" : "Conhecimento",
          tipoTeste: "tratarLoucura"
        });

      case "trabalharHonesto": {
        const novoSaldo = Number(this.system.moedas || 0) + 25;
        await this.update({ "system.moedas": novoSaldo });
        return ChatMessage.create({
          author: game.user.id,
          speaker: ChatMessage.getSpeaker({ actor: this }),
          content: `<div class="aeh-chat-card"><header class="aeh-card-header"><h3>Trabalho Honesto (1 dia)</h3></header><div class="aeh-card-effect"><strong>${this.name}</strong> trabalhou honestamente por um dia e recebeu <strong>25 Moedas</strong> (Total: ${novoSaldo} Moedas).</div></div>`
        });
      }

      case "roubarEspancar":
      case "convencerLudibriar":
      case "baterCarteiras": {
        const mapa = {
          roubarEspancar: {
            titulo: "Conseguir Dinheiro: Roubar após Espancar (20 + 1D10 Moedas)",
            atributo: "corpo",
            pericia: "combateCorporal"
          },
          convencerLudibriar: {
            titulo: "Conseguir Dinheiro: Convencer ou Ludibriar (20 + 1D10 Moedas)",
            atributo: "espirito",
            pericia: "manipulacao"
          },
          baterCarteiras: {
            titulo: "Conseguir Dinheiro: Bater Carteiras (20 + 1D10 Moedas)",
            atributo: "corpo",
            pericia: "subterfugio"
          }
        };
        const cfg = mapa[acao];
        const periciaItem = this.findPericiaItem(cfg.pericia);
        const msg = await executeAehRoll({
          actor: this,
          titulo: cfg.titulo,
          atributo: cfg.atributo,
          pericia: periciaItem ? periciaItem.name : (AEH.PERICIAS[cfg.pericia]?.label || cfg.pericia),
          usarPericia: Boolean(periciaItem),
          tipoTeste: "padrao"
        });
        const res = msg?.flags?.aeh?.resultado;
        if (res?.sucesso) {
          const ganhoRoll = new RollCls("1d10 + 20");
          await ganhoRoll.evaluate();
          const ganho = ganhoRoll.total;
          const novoSaldo = Number(this.system.moedas || 0) + ganho;
          await this.update({ "system.moedas": novoSaldo });
          await ChatMessage.create({
            author: game.user.id,
            speaker: ChatMessage.getSpeaker({ actor: this }),
            rolls: [ganhoRoll],
            content: `<div class="aeh-chat-card"><header class="aeh-card-header"><h3>Moedas Obtidas!</h3></header><div class="aeh-card-effect">Ganho: <strong>${ganho} Moedas</strong> (20 + 1D10 [${ganho - 20}]). Saldo atual: <strong>${novoSaldo} Moedas</strong>.</div></div>`
          });
        } else {
          await ChatMessage.create({
            author: game.user.id,
            speaker: ChatMessage.getSpeaker({ actor: this }),
            content: `<div class="aeh-chat-card"><header class="aeh-card-header"><h3>Crime Mal Sucedido!</h3></header><div class="aeh-card-effect">A guarda pode ser chamada para prender <strong>${this.name}</strong>. Marque <strong>Procurado pela Guarda / Crime</strong> na ficha se aplicável!</div></div>`
          });
        }
        return msg;
      }
    }
  }

  /**
   * Publica a Reação do Adversário no Chat utilizando seus Itens de Reação (com rolagem do dado
   * definido e correspondência por faixa/valores), ou fallback legado caso não haja itens.
   */
  async dispararReacaoAdversario({ reacaoId = null, atacante = null, ataqueSelvagem = false } = {}) {
    if (this.type !== "adversario") return;
    const sys = this.system;

    const reacoesItems = this.items.filter((i) => i.type === "reacao");

    let nomeReacao = "Reação";
    let faixaReacao = "";
    let textoReacao = sys.ataqueReacao || "";
    let danoEfetivo = Number(sys.danoReacao || 0);
    let exigeTeste = true;
    let attrDefesa = "corpo";
    let periciaDefesa = sys.periciaDefesa || "Combate Corporal";
    let rollArr = [];
    let dadoBadge = "";
    let nenhumaCorrespondencia = false;

    if (reacoesItems.length > 0) {
      let escolhida = reacaoId ? reacoesItems.find((i) => i.id === reacaoId) : null;

      if (!escolhida) {
        const dadoFormula = String(sys.dadoReacao || reacoesItems[0]?.system?.dado || "1d10").trim() || "1d10";
        const faces = getDieFaces(dadoFormula);
        const precisaRolar = reacoesItems.length > 1 || !coversEntireDie(reacoesItems[0]?.system?.faixa, faces);

        if (precisaRolar) {
          const r = new RollCls(dadoFormula);
          await r.evaluate();
          rollArr = [r];
          const val = r.total;
          const valLabel = faces === 10 && val === 10 ? "0 (10)" : String(val);
          dadoBadge = `<span class="aeh-badge">${foundry.utils.escapeHTML(dadoFormula.toUpperCase())}: ${valLabel}</span>`;
          escolhida = reacoesItems.find((i) => matchesReactionRange(val, i.system.faixa, faces)) ?? null;
          if (!escolhida) {
            nenhumaCorrespondencia = true;
            nomeReacao = "Nenhuma Reação Correspondente";
            textoReacao = `O resultado <strong>${valLabel}</strong> em <strong>${foundry.utils.escapeHTML(dadoFormula)}</strong> não correspondeu a nenhuma faixa de reação configurada.`;
            danoEfetivo = 0;
            exigeTeste = false;
          }
        } else {
          escolhida = reacoesItems[0];
        }
      }

      if (escolhida) {
        nomeReacao = escolhida.name;
        faixaReacao = escolhida.system.faixa || "";
        textoReacao = escolhida.system.descricao || escolhida.name;
        danoEfetivo = Number(escolhida.system.dano || 0);
        exigeTeste = Boolean(escolhida.system.exigeTeste);
        attrDefesa = escolhida.system.atributoDefesa || "corpo";
        periciaDefesa = escolhida.system.periciaDefesa ?? "";
      }
    } else {
      // Fallback para fichas antigas (sem Itens de Reação)
      const linhas = String(sys.reacoesTabela || "")
        .split("\n")
        .map((l) => l.trim())
        .filter(Boolean);

      if (linhas.length > 0) {
        const dadoFormula = String(sys.dadoReacao || "1d10").trim() || "1d10";
        const faces = getDieFaces(dadoFormula);
        const r = new RollCls(dadoFormula);
        await r.evaluate();
        rollArr = [r];
        const dVal = r.total;
        dadoBadge = `<span class="aeh-badge">${foundry.utils.escapeHTML(dadoFormula.toUpperCase())}: ${faces === 10 && dVal === 10 ? "0 (10)" : dVal}</span>`;
        for (const linha of linhas) {
          const [faixa, desc, danoStr, perStr] = linha.split("|").map((s) => s?.trim() ?? "");
          if (matchesReactionRange(dVal, faixa, faces)) {
            faixaReacao = faixa;
            textoReacao = desc || textoReacao;
            danoEfetivo = Number(danoStr ?? danoEfetivo);
            if (perStr === "Nenhum") {
              exigeTeste = false;
              periciaDefesa = "";
            } else if (perStr === "Corpo") {
              attrDefesa = "corpo";
              periciaDefesa = "";
            } else if (perStr) {
              periciaDefesa = perStr;
              attrDefesa = perStr === "Sobrevivência" ? "mente" : "corpo";
            }
            break;
          }
        }
      } else {
        attrDefesa = periciaDefesa === "Sobrevivência" ? "mente" : "corpo";
        if (periciaDefesa === "Nenhum") {
          exigeTeste = false;
          periciaDefesa = "";
        }
      }
    }

    const attrLabel = AEH.ATRIBUTOS[attrDefesa]?.label || "Corpo";
    const testeLabel = periciaDefesa ? `${attrLabel} (${periciaDefesa})` : attrLabel;
    const atacanteUuidAttr = atacante?.uuid ? ` data-atacante-uuid="${foundry.utils.escapeHTML(atacante.uuid)}"` : "";

    const loucuraBtn = sys.loucura > 0
      ? `<button type="button" class="aeh-chat-btn" data-action="testarLoucuraAdversario" data-perigo="${sys.perigo}" data-loucura="${sys.loucura}" data-nome="${foundry.utils.escapeHTML(this.name)}"${atacanteUuidAttr} title="Mente (Sobrevivência) vs Perigo ${sys.perigo} — +${sys.loucura} Loucura se falhar">
          <i class="fas fa-eye"></i> Testar Loucura
        </button>`
      : "";

    let defesaBtn = "";
    let avisoSelvagemHtml = "";

    if (exigeTeste && !nenhumaCorrespondencia) {
      if (ataqueSelvagem) {
        avisoSelvagemHtml = `<div class="aeh-card-notes"><small>• <strong>Ataque Selvagem:</strong> ${foundry.utils.escapeHTML(atacante?.name || "O atacante")} abdicou da Defesa neste turno (aplica apenas RD da armadura).</small></div>`;
        if (danoEfetivo > 0) {
          defesaBtn = `<button type="button" class="aeh-chat-btn aeh-chat-btn-danger" data-action="sofrerDanoSelvagem" data-dano="${danoEfetivo}" data-nome="${foundry.utils.escapeHTML(this.name)} (${foundry.utils.escapeHTML(nomeReacao)})"${atacanteUuidAttr} title="Aplica ${danoEfetivo} de dano descontando apenas a RD da armadura">
            <i class="fas fa-heart-broken"></i> Sofrer ${danoEfetivo} Dano (Sem Defesa — só RD)
          </button>`;
        }
      } else {
        defesaBtn = `<button type="button" class="aeh-chat-btn aeh-chat-btn-primary" data-action="defenderReacao" data-perigo="${sys.perigo}" data-dano="${danoEfetivo}" data-atributo="${attrDefesa}" data-pericia="${foundry.utils.escapeHTML(periciaDefesa)}" data-nome="${foundry.utils.escapeHTML(this.name)} — ${foundry.utils.escapeHTML(nomeReacao)}"${atacanteUuidAttr} title="Rolar ${foundry.utils.escapeHTML(testeLabel)} vs Perigo ${sys.perigo}">
          <i class="fas fa-shield-alt"></i> Rolar Defesa: ${foundry.utils.escapeHTML(testeLabel)}
        </button>`;
      }
    }

    const html = `
      <div class="aeh-chat-card aeh-adversario-card" data-adversario-id="${this.id}" data-adversario-uuid="${this.uuid}">
        <header class="aeh-card-header aeh-adv-chat-header">
          <h3><i class="fas fa-skull"></i> ${foundry.utils.escapeHTML(this.name)}</h3>
          <div class="aeh-header-badges">
            ${dadoBadge}
            ${sys.loucura > 0 ? `<span class="aeh-badge aeh-badge-loucura"><i class="fas fa-eye"></i> ${sys.loucura}</span>` : ""}
            <span class="aeh-badge aeh-badge-perigo"><i class="fas fa-skull"></i> ${sys.perigo}</span>
          </div>
        </header>
        <div class="aeh-adv-chat-stats">
          <span><strong>SAÚDE:</strong> ${sys.saude.value}/${sys.saude.max}</span>
          <span><strong>POSTURA:</strong> ${sys.postura.value}/${sys.postura.max}</span>
          <span><strong>VONTADE:</strong> ${sys.vontade.value}/${sys.vontade.max}</span>
        </div>
        <div class="aeh-card-effect">
          <strong>Reação — ${foundry.utils.escapeHTML(nomeReacao)}${faixaReacao ? ` [${foundry.utils.escapeHTML(faixaReacao)}]` : ""}:</strong> ${textoReacao}
          ${danoEfetivo > 0 ? `<br/><strong>Dano da Reação:</strong> ${danoEfetivo} ponto(s) à Saúde.` : ""}
          ${exigeTeste && !nenhumaCorrespondencia && !ataqueSelvagem ? `<br/><strong>Teste para Evitar:</strong> ${foundry.utils.escapeHTML(testeLabel)} vs Perigo ${sys.perigo}.` : ""}
          ${!exigeTeste && !nenhumaCorrespondencia ? `<br/><em>Efeito imediato — não exige teste de defesa.</em>` : ""}
          ${sys.armadura > 0 ? `<br/><strong>Armadura Natural:</strong> reduz ${sys.armadura} de dano.` : ""}
          ${sys.fraqueza ? `<br/><strong>Fraqueza:</strong> ${foundry.utils.escapeHTML(sys.fraqueza)}` : ""}
        </div>
        ${avisoSelvagemHtml}
        ${sys.habilidades ? `<div class="aeh-card-notes"><strong>Habilidades:</strong> ${sys.habilidades}</div>` : ""}
        ${(defesaBtn || loucuraBtn) ? `<footer class="aeh-card-actions">${defesaBtn}${loucuraBtn}</footer>` : ""}
      </div>
    `;

    return ChatMessage.create({
      author: game.user.id,
      speaker: ChatMessage.getSpeaker({ actor: this }),
      rolls: rollArr,
      content: html
    });
  }
}
