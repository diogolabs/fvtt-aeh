import { AEH } from "../constants.mjs";

const renderTpl = (...args) =>
  (foundry.applications?.handlebars?.renderTemplate ?? renderTemplate)(...args);
const RollCls = foundry.dice?.Roll ?? Roll;

/**
 * Coleta os tokens atualmente marcados como alvo pelo usuário (tecla T).
 */
export function getTargetedTokens(excludeActorUuid = null) {
  const raw = Array.from(game.user?.targets ?? []);
  const lista = [];
  for (const token of raw) {
    const targetActor = token?.actor;
    if (!targetActor || targetActor.type === "dominio") continue;
    if (excludeActorUuid && targetActor.uuid === excludeActorUuid) continue;
    const armadura = targetActor.type === "adversario"
      ? Number(targetActor.system?.armadura ?? 0)
      : targetActor.type === "personagem"
        ? Number(targetActor.getResistenciaDano?.() ?? 0)
        : 0;
    lista.push({
      tokenId: token.id,
      tokenUuid: token.document?.uuid ?? targetActor.uuid,
      actorUuid: targetActor.uuid,
      actorId: targetActor.id,
      name: token.name || targetActor.name,
      type: targetActor.type,
      perigo: targetActor.type === "adversario" ? Number(targetActor.system?.perigo ?? 10) : 10,
      armadura,
      saude: Number(targetActor.system?.saude?.value ?? 0),
      saudeMax: Number(targetActor.system?.saude?.max ?? 0),
      postura: Number(targetActor.system?.postura?.value ?? 0),
      loucura: Number(targetActor.system?.loucura ?? 0),
      danoReacao: Number(targetActor.system?.danoReacao ?? 0)
    });
  }
  return lista;
}

function norm(str = "") {
  return String(str)
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .trim();
}

/**
 * Calcula modificadores automáticos e sugestões de Vantagem/Desvantagem segundo as regras de AEH.
 */
export function getActorRollModifiers(actor, { atributo = "corpo", pericia = "", tipoTeste = "padrao", arma = null } = {}) {
  let bonusQualidades = 0;
  const notasModificadores = [];
  let sugereVantagem = false;
  let sugereDesvantagem = false;

  if (!actor || actor.type !== "personagem") {
    return { bonusQualidades, notasModificadores, sugereVantagem, sugereDesvantagem };
  }

  const pNorm = norm(pericia);
  const hasQ = (slug, nome) => actor.hasQualidade(slug, nome);

  // Condições Críticas de Fome e Loucura impõem Desvantagem em TODOS os testes (pág. 76)
  if (actor.system.fomeCritica) {
    sugereDesvantagem = true;
    notasModificadores.push(`Fome Crítica (${actor.system.fome.value} >= ${actor.system.fome.critico}): Desvantagem em todos os testes!`);
  }
  if (actor.system.loucuraCritica) {
    sugereDesvantagem = true;
    notasModificadores.push(`Loucura Crítica (${actor.system.loucura.value} >= ${actor.system.loucura.critico}): Desvantagem em todos os testes!`);
  }

  // Vantagens automáticas por Qualidade
  if (atributo === "corpo" && pNorm.includes("atletismo") && hasQ("agilidadeDaPantera", "Agilidade da Pantera")) {
    sugereVantagem = true;
    notasModificadores.push("Agilidade da Pantera (Vantagem em Corpo + Atletismo)");
  }
  if (atributo === "mente" && (pNorm.includes("conhecimento") || pNorm.includes("idiomas")) && hasQ("genial", "Genial")) {
    sugereVantagem = true;
    notasModificadores.push("Genial (Vantagem em Mente + Conhecimento/Idiomas)");
  }
  if (atributo === "mente" && pNorm.includes("investigacao") && hasQ("sentidosAgucados", "Sentidos Aguçados")) {
    sugereVantagem = true;
    notasModificadores.push("Sentidos Aguçados (Vantagem em Mente + Investigação)");
  }
  if (atributo === "corpo" && pNorm.includes("subterfugio")) {
    if (hasQ("maosLeves", "Mãos Leves")) {
      sugereVantagem = true;
      notasModificadores.push("Mãos Leves (Vantagem em fechaduras/cofres/carteiras)");
    }
    if (hasQ("rastrosInvisiveis", "Rastros Invisíveis")) {
      sugereVantagem = true;
      notasModificadores.push("Rastros Invisíveis (Vantagem em furtividade/esconder-se)");
    }
  }
  if (pNorm.includes("sobrevivencia") && hasQ("viajante", "Viajante")) {
    notasModificadores.push("Viajante disponível (Vantagem em Sobrevivência durante viagens)");
  }
  if (atributo === "espirito" && pNorm.includes("manipulacao")) {
    if (hasQ("almaIluminada", "Alma Iluminada")) notasModificadores.push("Alma Iluminada (Vantagem em interação benéfica)");
    if (hasQ("ameacador", "Ameaçador")) notasModificadores.push("Ameaçador (Vantagem em interação forçada)");
    if (hasQ("golpista", "Golpista")) notasModificadores.push("Golpista (Vantagem para enganar)");
  }
  if (tipoTeste === "defesa" && hasQ("matadorDeFeiticeiros", "Matador de Feiticeiros")) {
    notasModificadores.push("Matador de Feiticeiros (Vantagem para resistir a feitiços)");
  }

  // Bônus numéricos por Qualidade
  if (tipoTeste === "feitico" || pNorm.includes("feiticaria")) {
    if (hasQ("conjuradorProdigio", "Conjurador Prodígio")) {
      bonusQualidades += 2;
      notasModificadores.push("Conjurador Prodígio (+2 em Feitiçaria)");
    }
    const art = actor.getArtefatoFeiticariaBonus();
    if (art.concedeVantagem) {
      sugereVantagem = true;
      notasModificadores.push(`Artefato equipado (${art.nomes.join(", ")}): Vantagem em Feitiçaria`);
    }
  }

  if (atributo === "corpo" && (pNorm.includes("combate a distancia") || pNorm === "combatedistancia")) {
    if (hasQ("atiradorDeElite", "Atirador de Elite")) {
      bonusQualidades += 2;
      notasModificadores.push("Atirador de Elite (+2)");
    }
    if (hasQ("arqueriaMontada", "Arqueria Montada")) {
      notasModificadores.push("Arqueria Montada disponível (Vantagem atacando montado)");
    }
  }

  if (atributo === "corpo" && (pNorm.includes("combate corporal") || pNorm === "combatecorporal")) {
    const isDesarmado = arma ? norm(arma.name).includes("desarmado") : false;
    if (isDesarmado && hasQ("caoDeBriga", "Cão de Briga")) {
      bonusQualidades += 2;
      notasModificadores.push("Cão de Briga (+2 desarmado)");
    }
    if (arma && (arma.system.pesada || arma.system.duasMaos) && hasQ("homemDeArmas", "Homem de Armas")) {
      bonusQualidades += 2;
      notasModificadores.push("Homem de Armas (+2 arma pesada/2 mãos)");
    }
    if (hasQ("lutadorVeloz", "Lutador Veloz") && actor.isUsandoEquipamentoLeveSemEscudo(arma)) {
      bonusQualidades += 2;
      notasModificadores.push("Lutador Veloz (+2 arma/armadura leve sem escudo)");
    }
    if (hasQ("investidaMontada", "Investida Montada")) {
      notasModificadores.push("Investida Montada disponível (Vantagem atacando montado)");
    }
  }

  if (tipoTeste === "defesa" && hasQ("defensor", "Defensor")) {
    bonusQualidades += 2;
    notasModificadores.push("Defensor (+2 defesa física)");
  }

  if (tipoTeste === "oficioPocao" && hasQ("herbanario", "Herbanário")) {
    bonusQualidades += 2;
    notasModificadores.push("Herbanário (+2 em Ofícios para poções/unguentos)");
  }
  if (tipoTeste === "oficioVeneno" && hasQ("mensageiroDaMorte", "Mensageiro da Morte")) {
    bonusQualidades += 2;
    notasModificadores.push("Mensageiro da Morte (+2 em Ofícios para venenos)");
  }
  if (tipoTeste === "oficioArtefato" && hasQ("mestreArtifice", "Mestre Artífice")) {
    bonusQualidades += 2;
    notasModificadores.push("Mestre Artífice (+2 em Feitiçaria para artefatos)");
  }

  // Penalidade de Armadura/Escudo Desajeitada em testes de agilidade
  if (atributo === "corpo" && (pNorm.includes("atletismo") || pNorm.includes("subterfugio"))) {
    if (actor.temArmaduraDesajeitada()) {
      sugereDesvantagem = true;
      notasModificadores.push("Armadura/Escudo Desajeitada (Desvantagem em agilidade)");
    }
  }

  return { bonusQualidades, notasModificadores, sugereVantagem, sugereDesvantagem };
}

/**
 * Executa uma rolagem do sistema Aventuras na Era Hiboriana e publica o card temático no Chat.
 */
export async function executeAehRoll({
  actor = null,
  titulo = "Teste de Atributo",
  atributo = "corpo",
  pericia = "",
  usarPericia = false,
  modoDados = "normal",
  perigoBase = 10,
  riscosExtras = 0,
  ignorarPerigoCuidadoso = false,
  modificadorExtra = 0,
  ataqueSelvagem = false,
  ataqueEmArco = false,
  desarme = false,
  tipoTeste = "padrao",
  armaData = null,
  feiticoData = null,
  danoReacaoInimigo = 0,
  loucuraAdversario = 1,
  alvos = [],
  isRerollVontade = false
} = {}) {
  const attrObj = AEH.ATRIBUTOS[atributo] ?? AEH.ATRIBUTOS.corpo;
  const valorAtributo = actor?.type === "personagem"
    ? Number(actor.system.atributos?.[atributo]?.value ?? 0) + Number(actor.system.atributos?.[atributo]?.bonus ?? 0)
    : Number(perigoBase || 0);

  const periciaItem = actor?.findPericiaItem?.(pericia);
  const periciaLabel = periciaItem?.name || AEH.PERICIAS[pericia]?.label || pericia || null;
  // Suporte à regra oficial de Perito em AEH (+4 em vez de +2)
  const bonusPericia = usarPericia ? (periciaItem?.system?.perito ? 4 : 2) : 0;

  const { bonusQualidades, notasModificadores } = getActorRollModifiers(actor, {
    atributo,
    pericia: periciaLabel || pericia,
    tipoTeste,
    arma: armaData
  });

  if (periciaItem?.system?.perito && usarPericia) {
    notasModificadores.push(`Qualidade Perito em ${periciaItem.name} (+4 em vez de +2)`);
  }

  const bonusSelvagem = ataqueSelvagem ? 5 : 0;
  if (ataqueSelvagem) {
    notasModificadores.push("Ataque Selvagem (+5 no ataque; sem defesa neste turno)");
  }

  // Custo automático de Feitiçaria (apenas na conjuração inicial, não na rerolagem por Vontade)
  let custoFeiticoResumo = "";
  if (tipoTeste === "feitico" && feiticoData && actor?.type === "personagem" && !isRerollVontade) {
    const baseVontade = Number(feiticoData.system?.custoVontade ?? 0);
    const art = actor.getArtefatoFeiticariaBonus();
    let custoVontade = feiticoData.system?.domSobrenatural
      ? Math.max(1, Math.ceil(baseVontade / 2))
      : Math.max(0, baseVontade - art.reduzVontade);

    const vontadeAtual = Number(actor.system.vontade?.value ?? 0);
    if (vontadeAtual < custoVontade) {
      ui.notifications.warn(`${actor.name} não possui Vontade suficiente (${vontadeAtual}/${custoVontade}) para conjurar ${feiticoData.name}!`);
      return null;
    }

    const updates = { "system.vontade.value": vontadeAtual - custoVontade };
    const addFome = Number(feiticoData.system?.custoFome || 0);
    const addLoucura = Number(feiticoData.system?.custoLoucura || 0);
    if (addFome > 0) updates["system.fome.value"] = Number(actor.system.fome?.value || 0) + addFome;
    if (addLoucura > 0) updates["system.loucura.value"] = Number(actor.system.loucura?.value || 0) + addLoucura;
    await actor.update(updates);

    const partes = [`-${custoVontade} Vontade`];
    if (addFome > 0) partes.push(`+${addFome} Fome`);
    if (addLoucura > 0) partes.push(`+${addLoucura} Loucura`);
    custoFeiticoResumo = `Custo arcano aplicado: ${partes.join(" | ")}`;
    notasModificadores.push(custoFeiticoResumo);
  }

  // Perigo Total (máximo 15)
  let perigoTotal = Math.max(0, Number(perigoBase) || 10) + Math.max(0, Number(riscosExtras) || 0);
  if (perigoTotal > 15) perigoTotal = 15;

  let dificuldade = Math.max(10, perigoTotal);
  if (ignorarPerigoCuidadoso) {
    dificuldade = 10;
    notasModificadores.push("Qualidade Cuidadoso (Ignora Perigo: Dificuldade 10)");
  }

  let diceFormula = "1d10";
  let modoDadosLabel = "Normal (1D10)";
  if (modoDados === "vantagem") {
    diceFormula = "2d10kh1";
    modoDadosLabel = "Vantagem (2D10 — Maior)";
  } else if (modoDados === "desvantagem") {
    diceFormula = "2d10kl1";
    modoDadosLabel = "Desvantagem (2D10 — Menor)";
  } else if (modoDados === "ambas") {
    diceFormula = "1d10";
    modoDadosLabel = "Vantagem + Desvantagem (Anulam-se: 1D10)";
  }

  const somaModificadores = valorAtributo + bonusPericia + bonusQualidades + bonusSelvagem + Number(modificadorExtra || 0);
  const roll = new RollCls(`${diceFormula} + ${somaModificadores}`);
  await roll.evaluate();

  const dieTerm = roll.terms[0];
  const dadosRolados = (dieTerm?.results ?? []).map((r) => ({
    result: r.result,
    active: r.active !== false,
    discarded: r.discarded === true
  }));

  const total = roll.total;
  const sucesso = total >= dificuldade;
  const bonusPoder = sucesso ? Math.max(0, total - dificuldade) : 0;

  let efeitoTexto = "";
  let danoTotal = null;
  let danoFeitico = null;
  let impactoPostura = null;
  let bonusMentalGerado = null;
  let curaGerada = null;
  let danoSofridoDefesa = null;
  let loucuraGanha = null;
  let loucuraRemovida = null;

  const corpoTotal = actor?.type === "personagem" ? actor.system.atributos.corpo.total : 0;
  const espiritoTotal = actor?.type === "personagem" ? actor.system.atributos.espirito.total : 0;
  const menteTotal = actor?.type === "personagem" ? actor.system.atributos.mente.total : 0;

  if (tipoTeste === "ataque") {
    if (sucesso) {
      if (ataqueEmArco) {
        danoTotal = bonusPoder;
        efeitoTexto = `Ataque em Arco bem-sucedido! Causa ${danoTotal} de dano (Bônus de Poder) a TODOS os Adversários engajados.`;
      } else if (desarme) {
        impactoPostura = bonusPoder;
        efeitoTexto = `Desarme bem-sucedido! Oponente desarmado e perde ${impactoPostura} de Postura. Se chegar a 0, ele se rende.`;
      } else if (armaData?.system?.tipoDano === "nenhum") {
        efeitoTexto = `Ataque especial bem-sucedido com ${armaData.name}! Aplique o efeito especial (Enredar / Veneno) com Bônus de Poder +${bonusPoder}.`;
      } else {
        const baseArma = armaData?.system?.tipoDano === "fixo"
          ? Number(armaData.system.danoFixo || 0)
          : corpoTotal + Number(armaData?.system?.bonusDano ?? 0);
        danoTotal = baseArma + bonusPoder;
        efeitoTexto = `Ataque certeiro! Dano Total: ${danoTotal} (Base ${baseArma} + Bônus de Poder ${bonusPoder}).`;
      }
      // Notas de propriedades especiais de armas de AEH
      if (armaData?.system?.enredar) notasModificadores.push("Propriedade Enredar: alvo fica Preso!");
      if (armaData?.system?.agarrar) notasModificadores.push("Propriedade Agarrar: pode imobilizar causando dano = Corpo/rodada.");
      if (armaData?.system?.retorno) notasModificadores.push("Propriedade Retorno: retorna às mãos 1 turno após lançada.");
      if (armaData?.system?.veneno) notasModificadores.push("Propriedade Veneno: aplica o veneno carregado.");
    } else {
      efeitoTexto = "O ataque falhou! A Reação do Adversário é ativada.";
    }
  } else if (tipoTeste === "feitico") {
    if (sucesso) {
      danoFeitico = menteTotal + bonusPoder;
      efeitoTexto = `Feitiço "${feiticoData?.name || "Arcano"}" conjurado com sucesso! Escala: (1 + Bônus de Poder = ${1 + bonusPoder}) | Dano/Efeito Mente+BP = ${danoFeitico}. ${feiticoData?.system?.descricao || ""}`;
    } else {
      efeitoTexto = `Falha na conjuração de "${feiticoData?.name || "Feitiço"}"! Os pontos de Vontade e marcadores arcanos foram consumidos.`;
    }
  } else if (tipoTeste === "defesa") {
    if (sucesso) {
      efeitoTexto = "Defesa bem-sucedida! Você evitou a reação do Adversário.";
    } else {
      const rd = actor?.type === "personagem" ? actor.getResistenciaDano() : 0;
      const bruto = Math.max(0, Number(danoReacaoInimigo) || 0);
      danoSofridoDefesa = Math.max(0, bruto - rd);
      efeitoTexto = bruto > 0
        ? `Falha na defesa! Dano da Reação (${bruto}) - Resistência a Dano (${rd}) = ${danoSofridoDefesa} de dano à Saúde.`
        : "Falha na defesa! Aplique o efeito da Reação do Adversário.";
    }
  } else if (tipoTeste === "loucura") {
    if (sucesso) {
      efeitoTexto = "Mente firme! Você resistiu ao horror sem receber marcadores de Loucura.";
    } else {
      loucuraGanha = Math.max(1, Number(loucuraAdversario || 1));
      efeitoTexto = `Falha contra o horror! Recebe +${loucuraGanha} marcador(es) de Loucura.`;
    }
  } else if (tipoTeste === "tratarLoucura") {
    if (sucesso) {
      loucuraRemovida = 1 + bonusPoder;
      efeitoTexto = `Tratamento mental bem-sucedido! Remove ${loucuraRemovida} marcador(es) de Loucura do alvo (1 + Bônus de Poder ${bonusPoder}).`;
    } else {
      efeitoTexto = "Não conseguiu acalmar a mente perturbada hoje.";
    }
  } else if (tipoTeste === "curandeiro") {
    if (sucesso) {
      curaGerada = 2 + bonusPoder;
      efeitoTexto = `Curandeiro bem-sucedido! Cura doença mundana ou recupera ${curaGerada} pontos de Saúde (2 + Bônus de Poder ${bonusPoder}).`;
    } else {
      efeitoTexto = "Falha ao administrar o tratamento de Curandeiro.";
    }
  } else if (tipoTeste === "barganha") {
    if (sucesso) {
      const desconto = Math.min(50, 10 + bonusPoder * 10);
      efeitoTexto = `Barganha bem-sucedida! Desconto obtido: ${desconto}% no valor do item/serviço (máx. 50%).`;
    } else {
      efeitoTexto = "O mercador não cedeu nenhum desconto.";
    }
  } else if (tipoTeste === "abastado") {
    if (sucesso) {
      const valorObtido = 100 + bonusPoder * 20;
      efeitoTexto = `Qualidade Abastado: obteve ${valorObtido} Moedas da sua fonte de renda (100 + ${bonusPoder * 20} do Bônus de Poder)!`;
    } else {
      efeitoTexto = "Não conseguiu obter moedas extras da sua fonte de renda agora.";
    }
  } else if (tipoTeste === "armadilha") {
    if (sucesso) {
      efeitoTexto = `Armadilha montada! Bônus de Poder: +${bonusPoder} (Dano: ${menteTotal + bonusPoder} | Atraso: ${1 + bonusPoder}h | Envenenado: ${bonusPoder} | Preso Perigo: ${Math.min(15, bonusPoder)} | Perigo Desarme: ${Math.min(15, 10 + bonusPoder)}).`;
    } else {
      efeitoTexto = "Falha ao montar a armadilha.";
    }
  } else if (tipoTeste === "social" || atributo === "espirito") {
    if (sucesso) {
      impactoPostura = espiritoTotal + bonusPoder;
      efeitoTexto = `Sucesso Social! Reduz a Postura do alvo em ${impactoPostura} pontos (Espírito ${espiritoTotal} + Bônus de Poder ${bonusPoder}).`;
    } else {
      efeitoTexto = "Falha na interação social.";
    }
  } else if (tipoTeste === "mental" || atributo === "mente") {
    if (sucesso && bonusPoder > 0) {
      bonusMentalGerado = bonusPoder;
      efeitoTexto = `Sucesso Mental! Concede +${bonusPoder} de bônus em testes futuros sobre o mesmo assunto.`;
    }
  }

  const podeGastarVontade = actor?.type === "personagem" && Number(actor.system.vontade?.value ?? 0) > 0;
  const alvosLista = Array.isArray(alvos) ? alvos : [];
  const alvosAdversarios = alvosLista.filter((a) => a.type === "adversario");
  const podeDispararReacaoAlvo = tipoTeste === "ataque" && !sucesso;
  const ataqueEmArcoMulti = Boolean(ataqueEmArco && danoTotal > 0 && alvosLista.length > 1);
  const aplicaEnredar = Boolean(tipoTeste === "ataque" && sucesso && armaData?.system?.enredar);
  const aplicaVeneno = Boolean(tipoTeste === "ataque" && sucesso && armaData?.system?.veneno);

  const rollConfig = {
    actorId: actor?.id ?? null,
    actorUuid: actor?.uuid ?? null,
    titulo,
    atributo,
    pericia: periciaLabel || pericia,
    usarPericia,
    modoDados,
    perigoBase,
    riscosExtras,
    ignorarPerigoCuidadoso,
    modificadorExtra,
    ataqueSelvagem,
    ataqueEmArco,
    desarme,
    tipoTeste,
    armaData: armaData ? { name: armaData.name, system: armaData.system } : null,
    feiticoData: feiticoData ? { name: feiticoData.name, system: feiticoData.system } : null,
    danoReacaoInimigo,
    loucuraAdversario,
    alvos: alvosLista
  };

  const templateData = {
    actorId: actor?.id ?? "",
    actorUuid: actor?.uuid ?? "",
    actorName: actor?.name ?? "Aventureiro",
    titulo,
    isRerollVontade,
    atributoLabel: attrObj.label,
    valorAtributo,
    periciaLabel,
    usarPericia,
    bonusPericia,
    bonusQualidades,
    bonusSelvagem,
    modificadorExtra: Number(modificadorExtra || 0),
    notasModificadores,
    modoDadosLabel,
    dadosRolados,
    dificuldade,
    total,
    sucesso,
    bonusPoder,
    efeitoTexto,
    danoTotal,
    danoFeitico,
    impactoPostura,
    bonusMentalGerado,
    curaGerada,
    danoSofridoDefesa,
    loucuraGanha,
    loucuraRemovida,
    podeGastarVontade,
    alvos: alvosLista,
    alvosAdversarios,
    podeDispararReacaoAlvo,
    ataqueEmArcoMulti,
    aplicaEnredar,
    aplicaVeneno
  };

  const content = await renderTpl("systems/aeh/templates/chat/roll-card.hbs", templateData);

  const chatMsg = await ChatMessage.create({
    author: game.user.id,
    speaker: ChatMessage.getSpeaker({ actor }),
    content,
    rolls: [roll],
    flags: {
      aeh: {
        rollConfig,
        resultado: {
          total,
          sucesso,
          bonusPoder,
          danoTotal,
          impactoPostura,
          bonusMentalGerado,
          curaGerada,
          danoSofridoDefesa,
          loucuraGanha,
          loucuraRemovida
        }
      }
    }
  });

  // Reação Automática do(s) Adversário(s) ao falhar no ataque (regra oficial de AEH)
  const autoReacaoAtiva = game.settings?.get("aeh", "reacaoAutomatica") !== false;
  if (podeDispararReacaoAlvo && autoReacaoAtiva && alvosAdversarios.length > 0) {
    for (const entry of alvosAdversarios) {
      if (!entry?.actorUuid) continue;
      const doc = await fromUuid(entry.actorUuid);
      const adv = doc?.actor ?? doc;
      if (adv?.type === "adversario" && typeof adv.dispararReacaoAdversario === "function") {
        await adv.dispararReacaoAdversario({ atacante: actor, ataqueSelvagem });
      }
    }
  }

  return chatMsg;
}

/**
 * Diálogo interativo (DialogV2) para configurar testes, ataques, defesas e conjurações de Feitiços.
 */
export async function promptAehRollDialog({
  actor,
  titulo = "Teste — Era Hiboriana",
  atributo = "corpo",
  pericia = "",
  usarPericia = null,
  tipoTeste = "padrao",
  arma = null,
  feitico = null,
  perigoInicial = null,
  danoReacaoInimigo = null,
  loucuraAdversario = 1
} = {}) {
  const alvosMarcados = getTargetedTokens(actor?.uuid ?? null);
  const alvoPrincipal = alvosMarcados[0] ?? null;

  const perigoSugerido = perigoInicial !== null
    ? Number(perigoInicial)
    : alvosMarcados.length > 0
      ? Math.max(...alvosMarcados.map((a) => Number(a.perigo || 10)))
      : 10;

  const riscosSugeridos = perigoInicial === null && alvosMarcados.length > 1 && ["ataque", "feitico", "defesa"].includes(tipoTeste)
    ? alvosMarcados.length - 1
    : 0;

  const danoReacaoSugerido = danoReacaoInimigo !== null
    ? Number(danoReacaoInimigo)
    : tipoTeste === "defesa" && alvoPrincipal?.type === "adversario"
      ? Number(alvoPrincipal.danoReacao || 4)
      : 4;

  const periciaEncontrada = pericia && actor?.type === "personagem"
    ? actor.findPericiaItem(pericia)
    : null;
  const checkPericia = usarPericia !== null ? usarPericia : Boolean(periciaEncontrada);
  const nomePericiaAlvo = periciaEncontrada?.name || AEH.PERICIAS[pericia]?.label || pericia || "";

  const { notasModificadores, sugereVantagem, sugereDesvantagem } = getActorRollModifiers(actor, {
    atributo,
    pericia: nomePericiaAlvo,
    tipoTeste,
    arma
  });

  let modoInicial = "normal";
  if (sugereVantagem && sugereDesvantagem) modoInicial = "ambas";
  else if (sugereVantagem) modoInicial = "vantagem";
  else if (sugereDesvantagem) modoInicial = "desvantagem";

  const hasCuidadoso = actor?.type === "personagem" && actor.hasQualidade("cuidadoso", "Cuidadoso");
  const hasAtaqueEmArco = actor?.type === "personagem" && actor.hasQualidade("ataqueEmArco", "Ataque em Arco");
  const hasDesarme = actor?.type === "personagem" && actor.hasQualidade("desarme", "Desarme");

  const atributosOptions = Object.values(AEH.ATRIBUTOS)
    .map(
      (a) =>
        `<option value="${a.key}" ${a.key === atributo ? "selected" : ""}>${a.label} (+${actor?.system?.atributos?.[a.key]?.total ?? 0})</option>`
    )
    .join("");

  const periciasItems = (actor?.items ?? []).filter((i) => i.type === "pericia");
  const opcoesPericiaHtml = [
    `<option value="" ${!periciaEncontrada && !nomePericiaAlvo ? "selected" : ""}>— Sem Perícia (+0) —</option>`,
    ...periciasItems.map((item) => {
      const isSelected = periciaEncontrada && periciaEncontrada.id === item.id;
      const bonusLbl = item.system?.perito ? "+4 Perito" : "+2 na Ficha";
      return `<option value="${foundry.utils.escapeHTML(item.name)}" data-possui="true" ${isSelected ? "selected" : ""}>${foundry.utils.escapeHTML(item.name)} (${bonusLbl})</option>`;
    })
  ];

  if (nomePericiaAlvo && !periciaEncontrada) {
    opcoesPericiaHtml.push(
      `<option value="${foundry.utils.escapeHTML(nomePericiaAlvo)}" data-possui="false" selected>${foundry.utils.escapeHTML(nomePericiaAlvo)} (Não possui: +0)</option>`
    );
  }

  const alvosHtml = alvosMarcados.length
    ? `<div class="aeh-dialog-notes aeh-dialog-targets">
        <strong><i class="fas fa-crosshairs"></i> Alvo(s) Marcado(s) (Tecla T):</strong>
        <ul>${alvosMarcados
          .map((t) => `<li><strong>${foundry.utils.escapeHTML(t.name)}</strong> — Perigo ${t.perigo}${t.armadura > 0 ? ` | Armadura ${t.armadura}` : ""} | Saúde ${t.saude}/${t.saudeMax}</li>`)
          .join("")}</ul>
      </div>`
    : "";

  const notasHtml = notasModificadores.length
    ? `<div class="aeh-dialog-notes"><strong>Condições / Qualidades detectadas:</strong><ul>${notasModificadores.map((n) => `<li>${n}</li>`).join("")}</ul></div>`
    : "";

  let feiticoInfoHtml = "";
  if (tipoTeste === "feitico" && feitico) {
    const art = actor?.getArtefatoFeiticariaBonus?.() ?? { reduzVontade: 0 };
    const baseV = Number(feitico.system.custoVontade || 0);
    const finalV = feitico.system.domSobrenatural
      ? Math.max(1, Math.ceil(baseV / 2))
      : Math.max(0, baseV - art.reduzVontade);
    feiticoInfoHtml = `
      <div class="aeh-dialog-notes aeh-dialog-magic">
        <strong>Conjuração de Feitiço:</strong> ${foundry.utils.escapeHTML(feitico.name)}<br/>
        <strong>Custo em Vontade:</strong> ${finalV} (Disp.: ${actor?.system?.vontade?.value ?? 0})
        ${feitico.system.custoFome > 0 ? ` | <strong>+${feitico.system.custoFome} Fome</strong>` : ""}
        ${feitico.system.custoLoucura > 0 ? ` | <strong>+${feitico.system.custoLoucura} Loucura</strong>` : ""}
      </div>
    `;
  }

  const combateExtrasHtml =
    tipoTeste === "ataque" || norm(nomePericiaAlvo).includes("combate corporal")
      ? `
      <div class="aeh-dialog-group">
        <label class="aeh-checkbox">
          <input type="checkbox" name="ataqueSelvagem" />
          <span><strong>Ataque Selvagem (+5):</strong> Abdica de defesa neste turno (só RD da armadura).</span>
        </label>
        ${hasAtaqueEmArco ? `
        <label class="aeh-checkbox">
          <input type="checkbox" name="ataqueEmArco" />
          <span><strong>Ataque em Arco:</strong> Dano igual ao Bônus de Poder a todos os engajados.</span>
        </label>` : ""}
        ${hasDesarme ? `
        <label class="aeh-checkbox">
          <input type="checkbox" name="desarme" />
          <span><strong>Desarme:</strong> Desarma e reduz Postura igual ao Bônus de Poder.</span>
        </label>` : ""}
      </div>
    `
      : "";

  const defesaExtrasHtml =
    tipoTeste === "defesa"
      ? `
      <div class="aeh-dialog-row">
        <label>Dano da Reação do Adversário (se falhar)</label>
        <input type="number" name="danoReacaoInimigo" value="${danoReacaoSugerido}" min="0" />
      </div>
    `
      : "";

  const content = `
    <div class="aeh-roll-dialog">
      ${alvosHtml}
      ${feiticoInfoHtml}
      ${notasHtml}
      <div class="aeh-dialog-row">
        <label>Atributo do Teste</label>
        <select name="atributo">${atributosOptions}</select>
      </div>
      <div class="aeh-dialog-row">
        <label>Perícia</label>
        <select name="pericia">${opcoesPericiaHtml.join("")}</select>
      </div>
      <div class="aeh-dialog-row">
        <label class="aeh-checkbox">
          <input type="checkbox" name="usarPericia" ${checkPericia ? "checked" : ""} />
          <span>Aplicar Bônus de Perícia (+2 ou +4 se Perito)</span>
        </label>
      </div>
      <div class="aeh-dialog-row">
        <label>Vantagem / Desvantagem</label>
        <select name="modoDados">
          <option value="normal" ${modoInicial === "normal" ? "selected" : ""}>Normal (1D10)</option>
          <option value="vantagem" ${modoInicial === "vantagem" ? "selected" : ""}>Vantagem (2D10 — Maior)</option>
          <option value="desvantagem" ${modoInicial === "desvantagem" ? "selected" : ""}>Desvantagem (2D10 — Menor)</option>
          <option value="ambas" ${modoInicial === "ambas" ? "selected" : ""}>Vantagem + Desvantagem (Anulam-se: 1D10)</option>
        </select>
      </div>
      <div class="aeh-dialog-grid-2">
        <div class="aeh-dialog-row">
          <label>Maior Perigo (Padrão 10)</label>
          <input type="number" name="perigoBase" value="${perigoSugerido}" min="0" max="15" />
        </div>
        <div class="aeh-dialog-row">
          <label>Riscos / Inimigos Extras (+1, máx. 15)</label>
          <input type="number" name="riscosExtras" value="${riscosSugeridos}" min="0" max="15" />
        </div>
      </div>
      ${hasCuidadoso ? `
      <div class="aeh-dialog-row">
        <label class="aeh-checkbox">
          <input type="checkbox" name="ignorarPerigoCuidadoso" />
          <span><strong>Cuidadoso:</strong> Armadilha ou Perigo Natural (Dificuldade 10)</span>
        </label>
      </div>` : ""}
      <div class="aeh-dialog-row">
        <label>Modificador Extra (Bônus Mental, Qualidades, etc.)</label>
        <input type="number" name="modificadorExtra" value="${atributo === "mente" ? Number(actor?.system?.bonusMentalFuturo || 0) : 0}" />
      </div>
      ${combateExtrasHtml}
      ${defesaExtrasHtml}
    </div>
  `;

  const DialogV2 = foundry.applications?.api?.DialogV2;
  if (!DialogV2) return null;

  return DialogV2.wait({
    window: { title: `${titulo} — ${actor?.name ?? "Era Hiboriana"}` },
    position: { width: 460 },
    classes: ["aeh", "themed", "theme-light", "aeh-dialog"],
    content,
    render: (event, dialog) => {
      const el = dialog.element;
      const selPericia = el.querySelector('[name="pericia"]');
      const chkPericia = el.querySelector('[name="usarPericia"]');
      if (selPericia && chkPericia) {
        selPericia.addEventListener("change", () => {
          const opt = selPericia.selectedOptions[0];
          chkPericia.checked = opt?.dataset?.possui === "true";
        });
      }
    },
    buttons: [
      {
        action: "roll",
        label: tipoTeste === "feitico" ? "Conjurar" : "Rolar 1D10",
        icon: "fas fa-dice-d10",
        default: true,
        callback: async (event, button, dialog) => {
          const form = button.form ?? dialog.element.querySelector("form") ?? dialog.element;
          const getVal = (name) => form.querySelector(`[name="${name}"]`);
          const selAttr = getVal("atributo")?.value || atributo;
          const selPericia = getVal("pericia")?.value || "";
          const selUsarPericia = Boolean(getVal("usarPericia")?.checked);
          const selModoDados = getVal("modoDados")?.value || "normal";
          const selPerigoBase = Number(getVal("perigoBase")?.value ?? 10);
          const selRiscosExtras = Number(getVal("riscosExtras")?.value ?? 0);
          const selCuidadoso = Boolean(getVal("ignorarPerigoCuidadoso")?.checked);
          const selModExtra = Number(getVal("modificadorExtra")?.value ?? 0);
          const selSelvagem = Boolean(getVal("ataqueSelvagem")?.checked);
          const selArco = Boolean(getVal("ataqueEmArco")?.checked);
          const selDesarme = Boolean(getVal("desarme")?.checked);
          const selDanoReacao = Number(getVal("danoReacaoInimigo")?.value ?? danoReacaoSugerido);

          // Se arma consome munição, reduz 1 disparo
          if (tipoTeste === "ataque" && arma?.system?.usaMunicao && arma.system.municao > 0) {
            await arma.update({ "system.municao": arma.system.municao - 1 });
          }

          return executeAehRoll({
            actor,
            titulo: tipoTeste === "feitico" && feitico
              ? `Feitiço: ${feitico.name}`
              : selPericia
                ? `Teste de ${AEH.ATRIBUTOS[selAttr]?.label || selAttr} (${selPericia})`
                : `Teste de ${AEH.ATRIBUTOS[selAttr]?.label || selAttr}`,
            atributo: selAttr,
            pericia: selPericia,
            usarPericia: selUsarPericia,
            modoDados: selModoDados,
            perigoBase: selPerigoBase,
            riscosExtras: selRiscosExtras,
            ignorarPerigoCuidadoso: selCuidadoso,
            modificadorExtra: selModExtra,
            ataqueSelvagem: selSelvagem,
            ataqueEmArco: selArco,
            desarme: selDesarme,
            tipoTeste,
            armaData: arma,
            feiticoData: feitico,
            danoReacaoInimigo: selDanoReacao,
            loucuraAdversario,
            alvos: alvosMarcados
          });
        }
      },
      {
        action: "cancel",
        label: "Cancelar",
        icon: "fas fa-times"
      }
    ],
    rejectClose: false
  });
}
