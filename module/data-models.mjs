const { TypeDataModel } = foundry.abstract;
const fields = foundry.data.fields;

/**
 * Modelo de dados do Personagem (Crônica de Personagem — Aventuras na Era Hiboriana)
 */
export class PersonagemDataModel extends TypeDataModel {
  static defineSchema() {
    return {
      jogador: new fields.StringField({ initial: "" }),
      origemNacao: new fields.StringField({ initial: "" }),
      tradicaoArcana: new fields.StringField({ initial: "" }),
      religiao: new fields.StringField({ initial: "" }),
      localizacaoAtual: new fields.StringField({ initial: "Tarântia (Aquilônia)" }),
      atributos: new fields.SchemaField({
        corpo: new fields.SchemaField({
          value: new fields.NumberField({ required: true, integer: true, initial: 3, min: 0 }),
          bonus: new fields.NumberField({ required: true, integer: true, initial: 0 })
        }),
        espirito: new fields.SchemaField({
          value: new fields.NumberField({ required: true, integer: true, initial: 3, min: 0 }),
          bonus: new fields.NumberField({ required: true, integer: true, initial: 0 })
        }),
        mente: new fields.SchemaField({
          value: new fields.NumberField({ required: true, integer: true, initial: 3, min: 0 }),
          bonus: new fields.NumberField({ required: true, integer: true, initial: 0 })
        })
      }),
      saude: new fields.SchemaField({
        value: new fields.NumberField({ required: true, integer: true, initial: 8, min: 0 }),
        max: new fields.NumberField({ required: true, integer: true, initial: 8, min: 0 }),
        bonus: new fields.NumberField({ required: true, integer: true, initial: 0 })
      }),
      postura: new fields.SchemaField({
        value: new fields.NumberField({ required: true, integer: true, initial: 8, min: 0 }),
        max: new fields.NumberField({ required: true, integer: true, initial: 8, min: 0 }),
        bonus: new fields.NumberField({ required: true, integer: true, initial: 0 })
      }),
      vontade: new fields.SchemaField({
        value: new fields.NumberField({ required: true, integer: true, initial: 8, min: 0 }),
        max: new fields.NumberField({ required: true, integer: true, initial: 8, min: 0 }),
        bonus: new fields.NumberField({ required: true, integer: true, initial: 0 })
      }),
      fome: new fields.SchemaField({
        value: new fields.NumberField({ required: true, integer: true, initial: 0, min: 0 })
      }),
      loucura: new fields.SchemaField({
        value: new fields.NumberField({ required: true, integer: true, initial: 0, min: 0 })
      }),
      alimentos: new fields.NumberField({ required: true, integer: true, initial: 3, min: 0 }),
      moedas: new fields.NumberField({ required: true, initial: 300 }),
      idiomasLista: new fields.StringField({ initial: "" }),
      experiencia: new fields.SchemaField({
        value: new fields.NumberField({ required: true, integer: true, initial: 0, min: 0 }),
        total: new fields.NumberField({ required: true, integer: true, initial: 0, min: 0 })
      }),
      diasVividos: new fields.NumberField({ required: true, integer: true, initial: 0, min: 0 }),
      investigadoCrime: new fields.BooleanField({ initial: false }),
      bonusMentalFuturo: new fields.NumberField({ required: true, integer: true, initial: 0 }),
      aventura: new fields.SchemaField({
        enredo: new fields.StringField({ initial: "" }),
        localidade: new fields.StringField({ initial: "" }),
        locaisVisitados: new fields.NumberField({ required: true, integer: true, initial: 0, min: 0, max: 5 }),
        ameacaEncontrada: new fields.BooleanField({ initial: false })
      }),
      campanha: new fields.SchemaField({
        ideiaCentral: new fields.StringField({ initial: "" }),
        falhas: new fields.NumberField({ required: true, integer: true, initial: 0, min: 0 }),
        notas: new fields.StringField({ initial: "" })
      }),
      passado: new fields.HTMLField({ initial: "" }),
      notas: new fields.HTMLField({ initial: "" })
    };
  }
}

/**
 * Modelo de dados do Adversário (Bestiário & NPCs da Era Hiboriana)
 */
export class AdversarioDataModel extends TypeDataModel {
  static defineSchema() {
    return {
      categoria: new fields.StringField({ initial: "humano" }), // animal | monstruoso | trevas | humano | sobrenatural
      saude: new fields.SchemaField({
        value: new fields.NumberField({ required: true, integer: true, initial: 10, min: 0 }),
        max: new fields.NumberField({ required: true, integer: true, initial: 10, min: 0 })
      }),
      postura: new fields.SchemaField({
        value: new fields.NumberField({ required: true, integer: true, initial: 8, min: 0 }),
        max: new fields.NumberField({ required: true, integer: true, initial: 8, min: 0 })
      }),
      vontade: new fields.SchemaField({
        value: new fields.NumberField({ required: true, integer: true, initial: 8, min: 0 }),
        max: new fields.NumberField({ required: true, integer: true, initial: 8, min: 0 })
      }),
      perigo: new fields.NumberField({ required: true, integer: true, initial: 10, min: 0, max: 15 }),
      loucura: new fields.NumberField({ required: true, integer: true, initial: 0, min: 0, max: 5 }),
      armadura: new fields.NumberField({ required: true, integer: true, initial: 0, min: 0 }),
      fraqueza: new fields.StringField({ initial: "" }),
      danoReacao: new fields.NumberField({ required: true, integer: true, initial: 4, min: 0 }),
      periciaDefesa: new fields.StringField({ initial: "Combate Corporal" }),
      dadoReacao: new fields.StringField({ initial: "1d10" }),
      ataqueReacao: new fields.StringField({
        initial: "Caso o alvo falhe em um teste de Corpo (Combate Corporal), o Adversário causa 4 de dano a sua Saúde."
      }),
      reacoesTabela: new fields.StringField({ initial: "" }),
      habilidades: new fields.HTMLField({ initial: "" }),
      reacoesTexto: new fields.HTMLField({ initial: "" }),
      descricao: new fields.HTMLField({ initial: "" })
    };
  }
}

/**
 * Modelo de dados do Domínio de Terras (Registro Domínio de Terras — pág. 65-68 & AH_FichaTerrasPB.pdf)
 */
export class DominioDataModel extends TypeDataModel {
  static defineSchema() {
    return {
      senhor: new fields.StringField({ initial: "" }),
      personagensIds: new fields.ArrayField(new fields.StringField()),
      localizacao: new fields.StringField({ initial: "Aquilônia" }),
      fortificacao: new fields.StringField({ initial: "casa" }),
      palicada: new fields.BooleanField({ initial: false }),
      plebeus: new fields.NumberField({ required: true, integer: true, initial: 10, min: 0 }),
      melhorias: new fields.SchemaField({
        biblioteca: new fields.BooleanField({ initial: false }),
        casaDeCura: new fields.BooleanField({ initial: false }),
        coletorAgua: new fields.BooleanField({ initial: false }),
        criadouro: new fields.BooleanField({ initial: false }),
        dormitorio: new fields.NumberField({ required: true, integer: true, initial: 0, min: 0 }),
        estabulos: new fields.BooleanField({ initial: false }),
        estufa: new fields.BooleanField({ initial: false }),
        forja: new fields.BooleanField({ initial: false }),
        jardim: new fields.BooleanField({ initial: false }),
        laboratorio: new fields.BooleanField({ initial: false }),
        passagemSecreta: new fields.BooleanField({ initial: false }),
        plantacao: new fields.BooleanField({ initial: false }),
        postoObservacao: new fields.BooleanField({ initial: false }),
        temploPequeno: new fields.BooleanField({ initial: false }),
        temploGrande: new fields.BooleanField({ initial: false })
      }),
      guarnicoes: new fields.SchemaField({
        aldeao: new fields.NumberField({ required: true, integer: true, initial: 0, min: 0 }),
        guarda: new fields.NumberField({ required: true, integer: true, initial: 0, min: 0 }),
        guardaTreinado: new fields.NumberField({ required: true, integer: true, initial: 0, min: 0 }),
        infantariaLeve: new fields.NumberField({ required: true, integer: true, initial: 0, min: 0 }),
        infantariaMedia: new fields.NumberField({ required: true, integer: true, initial: 0, min: 0 }),
        infantariaPesada: new fields.NumberField({ required: true, integer: true, initial: 0, min: 0 }),
        arqueria: new fields.NumberField({ required: true, integer: true, initial: 0, min: 0 }),
        besteiros: new fields.NumberField({ required: true, integer: true, initial: 0, min: 0 }),
        cavalariaLeve: new fields.NumberField({ required: true, integer: true, initial: 0, min: 0 }),
        cavalariaMedia: new fields.NumberField({ required: true, integer: true, initial: 0, min: 0 }),
        cavalariaPesada: new fields.NumberField({ required: true, integer: true, initial: 0, min: 0 }),
        elefantes: new fields.NumberField({ required: true, integer: true, initial: 0, min: 0 }),
        armaCercoPequena: new fields.NumberField({ required: true, integer: true, initial: 0, min: 0 }),
        armaCercoMedia: new fields.NumberField({ required: true, integer: true, initial: 0, min: 0 }),
        armaCercoGrande: new fields.NumberField({ required: true, integer: true, initial: 0, min: 0 })
      }),
      poderPersonagens: new fields.NumberField({ required: true, integer: true, initial: 0, min: 0 }),
      qualidadesExtra: new fields.StringField({ initial: "" }),
      notas: new fields.HTMLField({ initial: "" })
    };
  }
}

/**
 * Modelo de dados do Companheiro Animal (relacionado aos Animais do capítulo Adversários, vinculado a um Personagem)
 */
export class AnimalDataModel extends TypeDataModel {
  static defineSchema() {
    return {
      donoId: new fields.StringField({ initial: "" }),
      itemOrigemId: new fields.StringField({ initial: "" }),
      porte: new fields.StringField({ initial: "grande" }), // pequeno | medio | grande | gigante
      especie: new fields.StringField({ initial: "Cavalo Normal" }),
      saude: new fields.SchemaField({
        value: new fields.NumberField({ required: true, integer: true, initial: 10, min: 0 }),
        max: new fields.NumberField({ required: true, integer: true, initial: 10, min: 0 })
      }),
      postura: new fields.SchemaField({
        value: new fields.NumberField({ required: true, integer: true, initial: 10, min: 0 }),
        max: new fields.NumberField({ required: true, integer: true, initial: 10, min: 0 })
      }),
      vontade: new fields.SchemaField({
        value: new fields.NumberField({ required: true, integer: true, initial: 6, min: 0 }),
        max: new fields.NumberField({ required: true, integer: true, initial: 6, min: 0 })
      }),
      fome: new fields.SchemaField({
        value: new fields.NumberField({ required: true, integer: true, initial: 0, min: 0 })
      }),
      danoAtaque: new fields.NumberField({ required: true, integer: true, initial: 5, min: 0 }),
      cargaAlforge: new fields.NumberField({ required: true, integer: true, initial: 0, min: 0 }),
      ataqueTexto: new fields.StringField({
        initial: "Realiza ataques conforme sua natureza (dano à Saúde do alvo)."
      }),
      habilidades: new fields.HTMLField({
        initial: "Mobilidade: o Animal consegue se deslocar conforme sua natureza."
      }),
      descricao: new fields.HTMLField({ initial: "" })
    };
  }
}

/**
 * Perícia como Item modular independente de Atributo (+2 padrão, ou +4 com Qualidade Perito)
 */
export class PericiaDataModel extends TypeDataModel {
  static defineSchema() {
    return {
      slug: new fields.StringField({ initial: "" }),
      perito: new fields.BooleanField({ initial: false }),
      descricao: new fields.HTMLField({ initial: "" })
    };
  }
}

/**
 * Qualidade como Item modular com modificadores configuráveis
 */
export class QualidadeDataModel extends TypeDataModel {
  static defineSchema() {
    return {
      slug: new fields.StringField({ initial: "" }),
      tipo: new fields.StringField({ initial: "passiva" }), // passiva | ativa
      bonusSaude: new fields.NumberField({ required: true, integer: true, initial: 0 }),
      bonusPostura: new fields.NumberField({ required: true, integer: true, initial: 0 }),
      bonusVontade: new fields.NumberField({ required: true, integer: true, initial: 0 }),
      bonusRD: new fields.NumberField({ required: true, integer: true, initial: 0 }),
      bonusTeste: new fields.NumberField({ required: true, integer: true, initial: 0 }),
      concedeVantagem: new fields.BooleanField({ initial: false }),
      detalhe: new fields.StringField({ initial: "" }), // ex: Divindade, Nação, Caminho Arcano, Perícia de Perito
      descricao: new fields.HTMLField({ initial: "" })
    };
  }
}

/**
 * Feitiço da Era Hiboriana (Capítulo 5 — Feitiçaria)
 */
export class FeiticoDataModel extends TypeDataModel {
  static defineSchema() {
    return {
      atributo: new fields.StringField({ initial: "mente" }), // corpo | espirito | mente
      custoVontade: new fields.NumberField({ required: true, integer: true, initial: 3, min: 0 }),
      custoTexto: new fields.StringField({ initial: "3" }), // ex: "3/4/5", "Custo do Feitiço +1"
      custoFome: new fields.NumberField({ required: true, integer: true, initial: 0, min: 0 }),
      custoLoucura: new fields.NumberField({ required: true, integer: true, initial: 0, min: 0 }),
      domSobrenatural: new fields.BooleanField({ initial: false }),
      descricao: new fields.HTMLField({ initial: "" })
    };
  }
}

/**
 * Arma (Tabela 1 — Armas e Características Especiais)
 */
export class ArmaDataModel extends TypeDataModel {
  static defineSchema() {
    return {
      alcance: new fields.StringField({ initial: "corporal" }), // corporal | distancia
      tipoDano: new fields.StringField({ initial: "corpo" }), // corpo | fixo | nenhum
      bonusDano: new fields.NumberField({ required: true, integer: true, initial: 1 }),
      danoFixo: new fields.NumberField({ required: true, integer: true, initial: 0 }),
      leve: new fields.BooleanField({ initial: false }),
      pesada: new fields.BooleanField({ initial: false }),
      duasMaos: new fields.BooleanField({ initial: false }),
      agarrar: new fields.BooleanField({ initial: false }),
      enredar: new fields.BooleanField({ initial: false }),
      retorno: new fields.BooleanField({ initial: false }),
      veneno: new fields.BooleanField({ initial: false }),
      usaMunicao: new fields.BooleanField({ initial: false }),
      municao: new fields.NumberField({ required: true, integer: true, initial: 0, min: 0 }),
      equipada: new fields.BooleanField({ initial: true }),
      custo: new fields.NumberField({ required: true, initial: 0 }),
      descricao: new fields.HTMLField({ initial: "" })
    };
  }
}

/**
 * Armadura ou Escudo (Tabela 2 — Armaduras e Escudos)
 */
export class ArmaduraDataModel extends TypeDataModel {
  static defineSchema() {
    return {
      resistenciaDano: new fields.NumberField({ required: true, integer: true, initial: 1, min: 0 }),
      desajeitada: new fields.BooleanField({ initial: false }),
      leve: new fields.BooleanField({ initial: false }),
      pesada: new fields.BooleanField({ initial: false }),
      escudo: new fields.BooleanField({ initial: false }),
      combate: new fields.BooleanField({ initial: false }), // Farpas (Corpo +1)
      equipada: new fields.BooleanField({ initial: true }),
      custo: new fields.NumberField({ required: true, integer: true, initial: 0 }),
      descricao: new fields.HTMLField({ initial: "" })
    };
  }
}

/**
 * Equipamento dividido em 4 categorias: item, consumivel, vestuario, animal
 */
export class EquipamentoDataModel extends TypeDataModel {
  static defineSchema() {
    return {
      categoria: new fields.StringField({ initial: "item" }), // item | consumivel | vestuario | animal
      quantidade: new fields.NumberField({ required: true, integer: true, initial: 1, min: 0 }),
      custo: new fields.NumberField({ required: true, initial: 0 }),
      equipado: new fields.BooleanField({ initial: false }), // útil para vestuário
      efeitoConsumivel: new fields.StringField({ initial: "" }), // alimento | bebida | municao | utilidade
      porteAnimal: new fields.StringField({ initial: "grande" }), // pequeno | medio | grande | gigante
      linkedActorId: new fields.StringField({ initial: "" }), // ID da ficha de Companheiro Animal vinculada
      descricao: new fields.HTMLField({ initial: "" })
    };
  }
}

/**
 * Artefato de Poder ou Preparado Alquímico (Lótus, Runas, Grimórios, etc.)
 */
export class ArtefatoDataModel extends TypeDataModel {
  static defineSchema() {
    return {
      categoria: new fields.StringField({ initial: "artefato" }), // artefato | alquimia
      custo: new fields.StringField({ initial: "1.000 Moedas" }),
      cargas: new fields.NumberField({ required: true, integer: true, initial: 0, min: 0 }),
      reduzCustoVontade: new fields.NumberField({ required: true, integer: true, initial: 0, min: 0 }),
      concedeVantagemFeiticaria: new fields.BooleanField({ initial: false }),
      equipado: new fields.BooleanField({ initial: true }),
      descricao: new fields.HTMLField({ initial: "" })
    };
  }
}

/**
 * Armadilha (Qualidade Armadilheiro — pág. 68)
 */
export class ArmadilhaDataModel extends TypeDataModel {
  static defineSchema() {
    return {
      efeito: new fields.StringField({ initial: "dano" }),
      bonusPoder: new fields.NumberField({ required: true, integer: true, initial: 0 }),
      perigoSecundario: new fields.BooleanField({ initial: false }),
      descricao: new fields.HTMLField({ initial: "" })
    };
  }
}

/**
 * Meta Pessoal / Objetivo de Campanha
 */
export class MetaDataModel extends TypeDataModel {
  static defineSchema() {
    return {
      tipo: new fields.StringField({ initial: "meta" }),
      concluida: new fields.BooleanField({ initial: false }),
      descricao: new fields.HTMLField({ initial: "" })
    };
  }
}

/**
 * Reação de Adversário (Item arrastável para fichas de Adversário com faixa de dado, dano e teste de defesa)
 */
export class ReacaoDataModel extends TypeDataModel {
  static defineSchema() {
    return {
      dado: new fields.StringField({ initial: "1d10" }),
      faixa: new fields.StringField({ initial: "1-10" }), // ex: "1-6", "7-10", "10", "1, 3, 5", "1-3, 8-10"
      dano: new fields.NumberField({ required: true, integer: true, initial: 4, min: 0 }),
      exigeTeste: new fields.BooleanField({ initial: true }),
      atributoDefesa: new fields.StringField({ initial: "corpo" }), // corpo | espirito | mente
      periciaDefesa: new fields.StringField({ initial: "Combate Corporal" }), // vazio = apenas Atributo
      descricao: new fields.HTMLField({ initial: "" })
    };
  }
}
