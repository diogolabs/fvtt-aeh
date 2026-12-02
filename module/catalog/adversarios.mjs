export const AEH_ADVERSARIOS = [
  // ANIMAIS
  {
    nome: "Animal Médio (Lobo / Hiena / Lince)",
    categoria: "animal",
    saude: 6, postura: 6, vontade: 6, perigo: 10, loucura: 0, armadura: 0, danoReacao: 3,
    habilidades: "Mobilidade: desloca-se conforme sua natureza.",
    ataqueReacao: "Caso o alvo falhe em um teste de Corpo (Combate Corporal), o Animal Médio causa 3 de dano à sua Saúde.",
    descricao: "Cães, linces, lobos, hienas, macacos, águias, lagartos médios."
  },
  {
    nome: "Animal Grande (Leão / Tigre / Urso)",
    categoria: "animal",
    saude: 10, postura: 10, vontade: 6, perigo: 10, loucura: 0, armadura: 0, danoReacao: 5,
    habilidades: "Mobilidade: desloca-se conforme sua natureza.",
    ataqueReacao: "Caso o alvo falhe em um teste de Corpo (Combate Corporal), o Animal Grande causa 5 de dano à sua Saúde.",
    descricao: "Leões, tigres, ursos, crocodilos, gorilas, tubarões pequenos."
  },
  // ANIMAIS MONSTRUOSOS
  {
    nome: "Aranha Gigante",
    categoria: "monstruoso",
    saude: 10, postura: 8, vontade: 6, perigo: 12, loucura: 0, armadura: 0, danoReacao: 6,
    ataqueReacao: "Picada venenosa (6 de dano) ou Teia (alvo preso).",
    reacoesTabela: "1-6|Picada Venenosa: falha em Corpo (Combate Corporal) causa 6 de dano à Saúde.|6|Combate Corporal\n7-10|Teia: falha em teste de força (Corpo) deixa o alvo preso na teia (refaz na próxima rodada).|0|Corpo",
    descricao: "Aranha monstruosa das torres de Zamora e ruínas antigas."
  },
  {
    nome: "Cobra Gigante",
    categoria: "monstruoso",
    saude: 14, postura: 8, vontade: 6, perigo: 13, loucura: 0, armadura: 0, danoReacao: 8,
    ataqueReacao: "Mordida (8 de dano) ou Constrição (6 de dano/rodada).",
    reacoesTabela: "1-7|Mordida: falha em Corpo (Combate Corporal) causa 8 de dano à Saúde.|8|Combate Corporal\n8-10|Constrição: falha em Corpo (Combate Corporal) causa 6 de dano/rodada até se livrar com Corpo (Atletismo).|6|Combate Corporal",
    descricao: "Serpente colossal consagrada a Set ou habitante de templos esquecidos."
  },
  {
    nome: "Gorila Gigante",
    categoria: "monstruoso",
    saude: 15, postura: 8, vontade: 6, perigo: 13, loucura: 0, armadura: 0, danoReacao: 8,
    ataqueReacao: "Golpe brutal (8 de dano) ou Abraço esmagador (6 de dano/rodada).",
    reacoesTabela: "1-7|Golpe: falha em Corpo (Combate Corporal) causa 8 de dano à Saúde.|8|Combate Corporal\n8-10|Abraço Esmagador: falha em Corpo (Combate Corporal) causa 6 de dano/rodada até se livrar com Corpo (Atletismo).|6|Combate Corporal",
    descricao: "Primata colossal das selvas do sul e ruínas perdidas."
  },
  {
    nome: "Hiena Gigante",
    categoria: "monstruoso",
    saude: 10, postura: 8, vontade: 6, perigo: 12, loucura: 0, armadura: 0, danoReacao: 6,
    ataqueReacao: "Mordida: caso o alvo falhe em Corpo (Combate Corporal), causa 6 de dano à Saúde.",
    descricao: "Predador monstruoso das savanas e ermos."
  },
  {
    nome: "Lagarto Gigante",
    categoria: "monstruoso",
    saude: 20, postura: 10, vontade: 7, perigo: 14, loucura: 0, armadura: 5, danoReacao: 8,
    habilidades: "Armadura Natural (5): couro extremamente espesso reduz 5 de dano.",
    ataqueReacao: "Mordida: caso o alvo falhe em Corpo (Combate Corporal), causa 8 de dano à Saúde.",
    descricao: "Réptil sobrevivente de eras pré-cataclismo."
  },
  {
    nome: "Tigre Dentes-de-Sabre",
    categoria: "monstruoso",
    saude: 16, postura: 10, vontade: 8, perigo: 14, loucura: 0, armadura: 0, danoReacao: 10,
    ataqueReacao: "Mordida: caso o alvo falhe em Corpo (Combate Corporal), causa 10 de dano à Saúde.",
    descricao: "Felino pré-histórico letal das terras do norte e montanhas."
  },
  // CRIATURAS DAS TREVAS
  {
    nome: "Desmorto",
    categoria: "trevas",
    saude: 8, postura: 7, vontade: 7, perigo: 10, loucura: 0, armadura: 0, danoReacao: 4,
    habilidades: "Imortal: não adoece e não sofre privações mortais.",
    ataqueReacao: "Golpe: caso o alvo falhe em Corpo (Combate Corporal), causa 4 de dano à Saúde.",
    descricao: "Cadáver em decomposição animado por feitiçaria sombria."
  },
  {
    nome: "Fantasma",
    categoria: "trevas",
    saude: 12, postura: 8, vontade: 8, perigo: 11, loucura: 0, armadura: 0, danoReacao: 5,
    habilidades: "Imortal; Incorpóreo (atravessa objetos sólidos).",
    ataqueReacao: "Toque Mortal: caso o alvo falhe em Corpo (Combate Corporal), causa 5 de dano à Saúde.",
    descricao: "Espírito inquieto que anseia tomar a vida dos mortais."
  },
  {
    nome: "Fantasma Ancestral",
    categoria: "trevas",
    saude: 15, postura: 10, vontade: 10, perigo: 13, loucura: 1, armadura: 0, danoReacao: 8,
    habilidades: "Imortal; Incorpóreo (atravessa objetos sólidos). Causa 1 Marcador de Loucura (teste Mente + Sobrevivência).",
    ataqueReacao: "Toque Mortal: caso o alvo falhe em Corpo (Combate Corporal), causa 8 de dano à Saúde.",
    descricao: "Espírito antigo que guarda tumbas ou ruínas amaldiçoadas."
  },
  {
    nome: "Licantropo",
    categoria: "trevas",
    saude: 14, postura: 12, vontade: 10, perigo: 13, loucura: 0, armadura: 0, danoReacao: 8,
    fraqueza: "Prata (+2 de dano extra)",
    habilidades: "Transformação (Humana 8/8/7, dano 4 | Híbrida 14/12/10, dano 8). Fraqueza a Prata (+2 dano).",
    ataqueReacao: "Garras e Presas: falha em Corpo (Combate Corporal) causa 8 de dano (4 em forma humana).",
    descricao: "Mortal tomado por fúria bestial sob a lua cheia ou maldição."
  },
  {
    nome: "Múmia",
    categoria: "trevas",
    saude: 16, postura: 10, vontade: 8, perigo: 14, loucura: 1, armadura: 0, danoReacao: 7,
    fraqueza: "Fogo (+2 de dano extra)",
    habilidades: "Imortal; Fraqueza a Fogo (+2 dano). Causa 1 Marcador de Loucura ao ser avistada.",
    ataqueReacao: "Role 1D10: 1-5 Toque Mortal (7 dano) | 6-9 Feitiço Medo | 0 Invoca 1D10 Desmortos.",
    reacoesTabela: "1-5|Toque Mortal: falha em Corpo (Combate Corporal) causa 7 de dano à Saúde.|7|Combate Corporal\n6-9|Feitiço Medo: falha em Mente (Sobrevivência) faz o alvo fugir aterrorizado.|0|Sobrevivência\n10-10|Invocar Desmortos: a Múmia invoca 1D10 Desmortos para o combate!|0|Nenhum",
    descricao: "Soberano ou sumo-sacerdote preservado por rituais profanos da Estígia."
  },
  {
    nome: "Rastejador",
    categoria: "trevas",
    saude: 12, postura: 7, vontade: 7, perigo: 11, loucura: 0, armadura: 0, danoReacao: 6,
    fraqueza: "Fogo (+2 de dano extra)",
    habilidades: "Imortal; Fraqueza a Fogo (+2 dano).",
    ataqueReacao: "Golpe Gélido: falha em Corpo (Combate Corporal) causa 6 de dano à Saúde.",
    descricao: "Criatura reptiliana necrófaga que habita cemitérios e catacumbas."
  },
  {
    nome: "Vampiro",
    categoria: "trevas",
    saude: 12, postura: 9, vontade: 9, perigo: 13, loucura: 0, armadura: 0, danoReacao: 7,
    fraqueza: "Luz do Sol (destrói imediatamente) e Fogo",
    habilidades: "Imortal; Sede de Sangue; Fraqueza a Luz (destruído pelo sol); regenera se não destruído por sol ou fogo.",
    ataqueReacao: "Lutar: falha em Corpo (Combate Corporal) causa 7 de dano à Saúde.",
    descricao: "Demônio que anima um cadáver e caça sangue humano nas trevas."
  },
  // HUMANOS
  {
    nome: "Assassino",
    categoria: "humano",
    saude: 11, postura: 9, vontade: 8, perigo: 13, loucura: 0, armadura: 0, danoReacao: 7,
    habilidades: "Silencioso: se o alvo falhar em Mente (Investigação), o Assassino ataca primeiro.",
    ataqueReacao: "Lutar: falha em Corpo (Combate Corporal) causa 7 de dano à Saúde.",
    descricao: "Profissional das sombras de Shadizar ou das guildas do continente."
  },
  {
    nome: "Bandido / Pirata",
    categoria: "humano",
    saude: 8, postura: 7, vontade: 7, perigo: 10, loucura: 0, armadura: 0, danoReacao: 4,
    habilidades: "Fugir Desesperadamente: foge caso esteja em Desvantagem.",
    ataqueReacao: "Lutar: falha em Corpo (Combate Corporal) causa 4 de dano à Saúde.",
    descricao: "Salteadores de estradas ou corsários das Ilhas Barachas."
  },
  {
    nome: "Bandido Líder / Capitão Pirata",
    categoria: "humano",
    saude: 9, postura: 8, vontade: 7, perigo: 13, loucura: 0, armadura: 0, danoReacao: 5,
    habilidades: "Capangas: escolta de 1D10 Bandidos/Piratas.",
    ataqueReacao: "Lutar: falha em Corpo (Combate Corporal) causa 5 de dano à Saúde.",
    descricao: "Líder sanguinário de bando ou capitão pirata."
  },
  {
    nome: "Guarda",
    categoria: "humano",
    saude: 8, postura: 8, vontade: 8, perigo: 10, loucura: 0, armadura: 0, danoReacao: 4,
    habilidades: "Homem da Lei: goza dos direitos e deveres de sua categoria.",
    ataqueReacao: "Golpe com Arma: falha em Corpo (Combate Corporal) causa 4 de dano à Saúde.",
    descricao: "Soldado da guarda urbana ou vigia de fortaleza."
  },
  {
    nome: "Guarda Treinado",
    categoria: "humano",
    saude: 10, postura: 8, vontade: 8, perigo: 11, loucura: 0, armadura: 0, danoReacao: 6,
    habilidades: "Homem da Lei.",
    ataqueReacao: "Golpe com Arma: falha em Corpo (Combate Corporal) causa 6 de dano à Saúde.",
    descricao: "Veterano da guarda de elite ou Dragão Negro."
  },
  {
    nome: "Comerciante / Artesão",
    categoria: "humano",
    saude: 7, postura: 8, vontade: 8, perigo: 10, loucura: 0, armadura: 0, danoReacao: 2,
    habilidades: "Negociar: todos os testes para negociar com o Comerciante têm Perigo 12.",
    ataqueReacao: "Lutar: falha em Corpo (Combate Corporal) causa 2 de dano à Saúde.",
    descricao: "Mercador astuto ou mestre artesão das cidades hiborianas."
  },
  {
    nome: "Cultista",
    categoria: "humano",
    saude: 7, postura: 8, vontade: 8, perigo: 10, loucura: 0, armadura: 0, danoReacao: 4,
    habilidades: "Ocultismo: vasto conhecimento em religião e ocultismo.",
    ataqueReacao: "Role 1D10: 1-7 Adaga Ritual (4 dano) | 8-0 Feitiço Medo.",
    reacoesTabela: "1-7|Adaga Ritual: falha em Corpo (Combate Corporal) causa 4 de dano à Saúde.|4|Combate Corporal\n8-10|Feitiço Medo: falha em Mente (Sobrevivência) faz o alvo fugir aterrorizado.|0|Sobrevivência",
    descricao: "Servo infiltrado de divindades sinistras."
  },
  {
    nome: "Feiticeiro",
    categoria: "humano",
    saude: 10, postura: 12, vontade: 12, perigo: 13, loucura: 0, armadura: 0, danoReacao: 6,
    habilidades: "Ocultismo: domínio amplo de feitiços e segredos arcanos.",
    ataqueReacao: "Role 1D10: 1-4 Bordão (6 dano) | 5-8 Feitiço Ferir (8 dano à distância) | 9-0 Invoca Demônio.",
    reacoesTabela: "1-4|Golpe de Bordão: falha em Corpo (Combate Corporal) causa 6 de dano à Saúde.|6|Combate Corporal\n5-8|Feitiço Ferir: falha em Corpo (Combate à Distância) causa 8 de dano à Saúde.|8|Combate à Distância\n9-10|Invocar Demônio: o Feiticeiro invoca um Demônio para protegê-lo!|0|Nenhum",
    descricao: "Mestre das artes sombrias da Estígia, Khitai ou Hiperbórea."
  },
  {
    nome: "Selvagem",
    categoria: "humano",
    saude: 8, postura: 7, vontade: 7, perigo: 10, loucura: 0, armadura: 0, danoReacao: 5,
    habilidades: "Silencioso: em meio a matas, falha em Mente (Investigação) faz o Selvagem atacar primeiro.",
    ataqueReacao: "Lutar: falha em Corpo (Combate Corporal) causa 5 de dano à Saúde.",
    descricao: "Guerreiro Picto ou membro de tribo selvagem das fronteiras."
  },
  {
    nome: "Líder Selvagem",
    categoria: "humano",
    saude: 12, postura: 8, vontade: 7, perigo: 13, loucura: 0, armadura: 0, danoReacao: 6,
    habilidades: "Silencioso em matas; Capangas: escolta de 1D10 Selvagens.",
    ataqueReacao: "Lutar: falha em Corpo (Combate Corporal) causa 6 de dano à Saúde.",
    descricao: "Chefe guerreiro de tribo selvagem."
  },
  // PODERES SOBRENATURAIS
  {
    nome: "Cria de Set",
    categoria: "sobrenatural",
    saude: 15, postura: 10, vontade: 8, perigo: 13, loucura: 1, armadura: 0, danoReacao: 8,
    habilidades: "Ocultismo; fala todas as línguas vivas ou mortas. Causa 1 Marcador de Loucura.",
    ataqueReacao: "Role 1D10: 1-8 Constrição (8 dano/rodada) | 9-0 Dominar Pessoa (5 rodadas).",
    reacoesTabela: "1-8|Constrição: falha em Corpo (Combate Corporal) causa 8 de dano/rodada até se livrar com Corpo (Atletismo).|8|Combate Corporal\n9-10|Dominar Pessoa: falha em Mente (Sobrevivência) sofre Dominar Pessoa por 5 rodadas.|0|Sobrevivência",
    descricao: "Imensa serpente de rosto humano enviada pelo deus-serpente Set."
  },
  {
    nome: "Demônio",
    categoria: "sobrenatural",
    saude: 14, postura: 9, vontade: 8, perigo: 12, loucura: 1, armadura: 0, danoReacao: 7,
    habilidades: "Mobilidade (Marcha Rápida); Imortal. Causa 1 Marcador de Loucura.",
    ataqueReacao: "Lutar: falha em Corpo (Combate Corporal) causa 7 de dano à Saúde.",
    descricao: "Entidade infernal invocada dos planos exteriores por feiticeiros."
  },
  {
    nome: "Divindade Menor",
    categoria: "sobrenatural",
    saude: 14, postura: 9, vontade: 8, perigo: 15, loucura: 2, armadura: 0, danoReacao: 10,
    habilidades: "Ocultismo; Imortal; Feitiçaria (conhece todos os feitiços). Causa 2 Marcadores de Loucura.",
    ataqueReacao: "Role 1D10: 1-6 Golpe (10 dano) | 7-0 Conjura um feitiço contra o alvo.",
    reacoesTabela: "1-6|Golpe Divino: falha em Corpo (Combate Corporal) causa 10 de dano à Saúde.|10|Combate Corporal\n7-10|Feitiço Profano: a Divindade Menor conjura um feitiço devastador contra o alvo!|0|Sobrevivência",
    descricao: "Entidade antiga de outros planos aprisionada ou adorada no Mundo Hiboriano."
  },
  {
    nome: "Monstruosidade Cósmica",
    categoria: "sobrenatural",
    saude: 25, postura: 12, vontade: 12, perigo: 14, loucura: 2, armadura: 0, danoReacao: 7,
    habilidades: "Mobilidade (Marcha Rápida); Imortal. Causa 2 Marcadores de Loucura.",
    ataqueReacao: "Lutar: falha em Corpo (Combate Corporal) causa 7 de dano à Saúde.",
    descricao: "Horror amorfo portador de fagulha divina corrompida, eternamente faminto."
  },
  {
    nome: "Gigante de Gelo",
    categoria: "sobrenatural",
    saude: 12, postura: 10, vontade: 8, perigo: 13, loucura: 0, armadura: 0, danoReacao: 10,
    habilidades: "Imunidade a Frio; Silencioso na neve (Mente + Investigação ou ataca primeiro).",
    ataqueReacao: "Lutar: falha em Corpo (Combate Corporal) causa 10 de dano à Saúde.",
    descricao: "Filho colossal de Ymir que caça humanos nas neves do extremo norte."
  }
];
