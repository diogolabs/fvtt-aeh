export const AEH_ADVERSARIOS = [
  // ANIMAIS
  {
    nome: "Animal Médio (Lobo / Hiena / Lince)",
    categoria: "animal",
    saude: 6, postura: 6, vontade: 6, perigo: 10, loucura: 0, armadura: 0, danoReacao: 3,
    habilidades: "Mobilidade: desloca-se conforme sua natureza.",
    reacoes: [
      {
        nome: "Ataque Animal",
        dado: "1d10",
        faixa: "1-10",
        dano: 3,
        exigeTeste: true,
        atributoDefesa: "corpo",
        periciaDefesa: "Combate Corporal",
        descricao: "Caso o alvo falhe em um teste de Corpo (Combate Corporal), o Animal Médio causa 3 de dano à sua Saúde."
      }
    ],
    descricao: "Cães, linces, lobos, hienas, macacos, águias, lagartos médios."
  },
  {
    nome: "Animal Grande (Leão / Tigre / Urso)",
    categoria: "animal",
    saude: 10, postura: 10, vontade: 6, perigo: 10, loucura: 0, armadura: 0, danoReacao: 5,
    habilidades: "Mobilidade: desloca-se conforme sua natureza.",
    reacoes: [
      {
        nome: "Investida Feroz",
        dado: "1d10",
        faixa: "1-10",
        dano: 5,
        exigeTeste: true,
        atributoDefesa: "corpo",
        periciaDefesa: "Combate Corporal",
        descricao: "Caso o alvo falhe em um teste de Corpo (Combate Corporal), o Animal Grande causa 5 de dano à sua Saúde."
      }
    ],
    descricao: "Leões, tigres, ursos, crocodilos, gorilas, tubarões pequenos."
  },
  // ANIMAIS MONSTRUOSOS
  {
    nome: "Aranha Gigante",
    categoria: "monstruoso",
    saude: 10, postura: 8, vontade: 6, perigo: 12, loucura: 0, armadura: 0, danoReacao: 6,
    reacoes: [
      {
        nome: "Picada Venenosa",
        dado: "1d10",
        faixa: "1-6",
        dano: 6,
        exigeTeste: true,
        atributoDefesa: "corpo",
        periciaDefesa: "Combate Corporal",
        descricao: "Caso o alvo falhe em um teste de Corpo (Combate Corporal), sofre 6 de dano à Saúde."
      },
      {
        nome: "Teia",
        dado: "1d10",
        faixa: "7-10",
        dano: 0,
        exigeTeste: true,
        atributoDefesa: "corpo",
        periciaDefesa: "",
        descricao: "Caso o alvo falhe em um teste de Corpo, fica preso na teia (pode refazer o teste na próxima rodada para se soltar)."
      }
    ],
    descricao: "Aranha monstruosa das torres de Zamora e ruínas antigas."
  },
  {
    nome: "Cobra Gigante",
    categoria: "monstruoso",
    saude: 14, postura: 8, vontade: 6, perigo: 13, loucura: 0, armadura: 0, danoReacao: 8,
    reacoes: [
      {
        nome: "Mordida",
        dado: "1d10",
        faixa: "1-7",
        dano: 8,
        exigeTeste: true,
        atributoDefesa: "corpo",
        periciaDefesa: "Combate Corporal",
        descricao: "Caso o alvo falhe em um teste de Corpo (Combate Corporal), sofre 8 de dano à Saúde."
      },
      {
        nome: "Constrição",
        dado: "1d10",
        faixa: "8-10",
        dano: 6,
        exigeTeste: true,
        atributoDefesa: "corpo",
        periciaDefesa: "Combate Corporal",
        descricao: "Caso o alvo falhe em Corpo (Combate Corporal), é envolvido e sofre 6 de dano por rodada até se livrar com Corpo (Atletismo)."
      }
    ],
    descricao: "Serpente colossal consagrada a Set ou habitante de templos esquecidos."
  },
  {
    nome: "Gorila Gigante",
    categoria: "monstruoso",
    saude: 15, postura: 8, vontade: 6, perigo: 13, loucura: 0, armadura: 0, danoReacao: 8,
    reacoes: [
      {
        nome: "Golpe Brutal",
        dado: "1d10",
        faixa: "1-7",
        dano: 8,
        exigeTeste: true,
        atributoDefesa: "corpo",
        periciaDefesa: "Combate Corporal",
        descricao: "Caso o alvo falhe em um teste de Corpo (Combate Corporal), sofre 8 de dano à Saúde."
      },
      {
        nome: "Abraço Esmagador",
        dado: "1d10",
        faixa: "8-10",
        dano: 6,
        exigeTeste: true,
        atributoDefesa: "corpo",
        periciaDefesa: "Combate Corporal",
        descricao: "Caso o alvo falhe em Corpo (Combate Corporal), sofre 6 de dano por rodada até se livrar com Corpo (Atletismo)."
      }
    ],
    descricao: "Primata colossal das selvas do sul e ruínas perdidas."
  },
  {
    nome: "Hiena Gigante",
    categoria: "monstruoso",
    saude: 10, postura: 8, vontade: 6, perigo: 12, loucura: 0, armadura: 0, danoReacao: 6,
    reacoes: [
      {
        nome: "Mordida",
        dado: "1d10",
        faixa: "1-10",
        dano: 6,
        exigeTeste: true,
        atributoDefesa: "corpo",
        periciaDefesa: "Combate Corporal",
        descricao: "Caso o alvo falhe em Corpo (Combate Corporal), causa 6 de dano à Saúde."
      }
    ],
    descricao: "Predador monstruoso das savanas e ermos."
  },
  {
    nome: "Lagarto Gigante",
    categoria: "monstruoso",
    saude: 20, postura: 10, vontade: 7, perigo: 14, loucura: 0, armadura: 5, danoReacao: 8,
    habilidades: "Armadura Natural (5): couro extremamente espesso reduz 5 de dano.",
    reacoes: [
      {
        nome: "Mordida",
        dado: "1d10",
        faixa: "1-10",
        dano: 8,
        exigeTeste: true,
        atributoDefesa: "corpo",
        periciaDefesa: "Combate Corporal",
        descricao: "Caso o alvo falhe em Corpo (Combate Corporal), causa 8 de dano à Saúde."
      }
    ],
    descricao: "Réptil sobrevivente de eras pré-cataclismo."
  },
  {
    nome: "Tigre Dentes-de-Sabre",
    categoria: "monstruoso",
    saude: 16, postura: 10, vontade: 8, perigo: 14, loucura: 0, armadura: 0, danoReacao: 10,
    reacoes: [
      {
        nome: "Mordida",
        dado: "1d10",
        faixa: "1-10",
        dano: 10,
        exigeTeste: true,
        atributoDefesa: "corpo",
        periciaDefesa: "Combate Corporal",
        descricao: "Caso o alvo falhe em Corpo (Combate Corporal), causa 10 de dano à Saúde."
      }
    ],
    descricao: "Felino pré-histórico letal das terras do norte e montanhas."
  },
  // CRIATURAS DAS TREVAS
  {
    nome: "Desmorto",
    categoria: "trevas",
    saude: 8, postura: 7, vontade: 7, perigo: 10, loucura: 0, armadura: 0, danoReacao: 4,
    habilidades: "Imortal: não adoece e não sofre privações mortais.",
    reacoes: [
      {
        nome: "Golpe",
        dado: "1d10",
        faixa: "1-10",
        dano: 4,
        exigeTeste: true,
        atributoDefesa: "corpo",
        periciaDefesa: "Combate Corporal",
        descricao: "Caso o alvo falhe em Corpo (Combate Corporal), causa 4 de dano à Saúde."
      }
    ],
    descricao: "Cadáver em decomposição animado por feitiçaria sombria."
  },
  {
    nome: "Fantasma",
    categoria: "trevas",
    saude: 12, postura: 8, vontade: 8, perigo: 11, loucura: 0, armadura: 0, danoReacao: 5,
    habilidades: "Imortal; Incorpóreo (atravessa objetos sólidos).",
    reacoes: [
      {
        nome: "Toque Mortal",
        dado: "1d10",
        faixa: "1-10",
        dano: 5,
        exigeTeste: true,
        atributoDefesa: "corpo",
        periciaDefesa: "Combate Corporal",
        descricao: "Caso o alvo falhe em Corpo (Combate Corporal), causa 5 de dano à Saúde."
      }
    ],
    descricao: "Espírito inquieto que anseia tomar a vida dos mortais."
  },
  {
    nome: "Fantasma Ancestral",
    categoria: "trevas",
    saude: 15, postura: 10, vontade: 10, perigo: 13, loucura: 1, armadura: 0, danoReacao: 8,
    habilidades: "Imortal; Incorpóreo (atravessa objetos sólidos). Causa 1 Marcador de Loucura (teste Mente + Sobrevivência).",
    reacoes: [
      {
        nome: "Toque Mortal",
        dado: "1d10",
        faixa: "1-10",
        dano: 8,
        exigeTeste: true,
        atributoDefesa: "corpo",
        periciaDefesa: "Combate Corporal",
        descricao: "Caso o alvo falhe em Corpo (Combate Corporal), causa 8 de dano à Saúde."
      }
    ],
    descricao: "Espírito antigo que guarda tumbas ou ruínas amaldiçoadas."
  },
  {
    nome: "Licantropo",
    categoria: "trevas",
    saude: 14, postura: 12, vontade: 10, perigo: 13, loucura: 0, armadura: 0, danoReacao: 8,
    fraqueza: "Prata (+2 de dano extra)",
    habilidades: "Transformação (Humana 8/8/7, dano 4 | Híbrida 14/12/10, dano 8). Fraqueza a Prata (+2 dano).",
    reacoes: [
      {
        nome: "Garras e Presas",
        dado: "1d10",
        faixa: "1-10",
        dano: 8,
        exigeTeste: true,
        atributoDefesa: "corpo",
        periciaDefesa: "Combate Corporal",
        descricao: "Caso o alvo falhe em Corpo (Combate Corporal), causa 8 de dano à Saúde (4 em forma humana)."
      }
    ],
    descricao: "Mortal tomado por fúria bestial sob a lua cheia ou maldição."
  },
  {
    nome: "Múmia",
    categoria: "trevas",
    saude: 16, postura: 10, vontade: 8, perigo: 14, loucura: 1, armadura: 0, danoReacao: 7,
    fraqueza: "Fogo (+2 de dano extra)",
    habilidades: "Imortal; Fraqueza a Fogo (+2 dano). Causa 1 Marcador de Loucura ao ser avistada.",
    reacoes: [
      {
        nome: "Toque Mortal",
        dado: "1d10",
        faixa: "1-5",
        dano: 7,
        exigeTeste: true,
        atributoDefesa: "corpo",
        periciaDefesa: "Combate Corporal",
        descricao: "Caso o alvo falhe em Corpo (Combate Corporal), causa 7 de dano à Saúde."
      },
      {
        nome: "Feitiço Medo",
        dado: "1d10",
        faixa: "6-9",
        dano: 0,
        exigeTeste: true,
        atributoDefesa: "mente",
        periciaDefesa: "Sobrevivência",
        descricao: "Caso o alvo falhe em Mente (Sobrevivência), foge aterrorizado."
      },
      {
        nome: "Invocar Desmortos",
        dado: "1d10",
        faixa: "10",
        dano: 0,
        exigeTeste: false,
        atributoDefesa: "mente",
        periciaDefesa: "",
        descricao: "A Múmia invoca 1D10 Desmortos para entrar no combate!"
      }
    ],
    descricao: "Soberano ou sumo-sacerdote preservado por rituais profanos da Estígia."
  },
  {
    nome: "Rastejador",
    categoria: "trevas",
    saude: 12, postura: 7, vontade: 7, perigo: 11, loucura: 0, armadura: 0, danoReacao: 6,
    fraqueza: "Fogo (+2 de dano extra)",
    habilidades: "Imortal; Fraqueza a Fogo (+2 dano).",
    reacoes: [
      {
        nome: "Golpe Gélido",
        dado: "1d10",
        faixa: "1-10",
        dano: 6,
        exigeTeste: true,
        atributoDefesa: "corpo",
        periciaDefesa: "Combate Corporal",
        descricao: "Caso o alvo falhe em Corpo (Combate Corporal), causa 6 de dano à Saúde."
      }
    ],
    descricao: "Criatura reptiliana necrófaga que habita cemitérios e catacumbas."
  },
  {
    nome: "Vampiro",
    categoria: "trevas",
    saude: 12, postura: 9, vontade: 9, perigo: 13, loucura: 0, armadura: 0, danoReacao: 7,
    fraqueza: "Luz do Sol (destrói imediatamente) e Fogo",
    habilidades: "Imortal; Sede de Sangue; Fraqueza a Luz (destruído pelo sol); regenera se não destruído por sol ou fogo.",
    reacoes: [
      {
        nome: "Lutar",
        dado: "1d10",
        faixa: "1-10",
        dano: 7,
        exigeTeste: true,
        atributoDefesa: "corpo",
        periciaDefesa: "Combate Corporal",
        descricao: "Caso o alvo falhe em Corpo (Combate Corporal), causa 7 de dano à Saúde."
      }
    ],
    descricao: "Demônio que anima um cadáver e caça sangue humano nas trevas."
  },
  // HUMANOS
  {
    nome: "Assassino",
    categoria: "humano",
    saude: 11, postura: 9, vontade: 8, perigo: 13, loucura: 0, armadura: 0, danoReacao: 7,
    habilidades: "Silencioso: se o alvo falhar em Mente (Investigação), o Assassino ataca primeiro.",
    reacoes: [
      {
        nome: "Lutar",
        dado: "1d10",
        faixa: "1-10",
        dano: 7,
        exigeTeste: true,
        atributoDefesa: "corpo",
        periciaDefesa: "Combate Corporal",
        descricao: "Caso o alvo falhe em Corpo (Combate Corporal), causa 7 de dano à Saúde."
      }
    ],
    descricao: "Profissional das sombras de Shadizar ou das guildas do continente."
  },
  {
    nome: "Bandido / Pirata",
    categoria: "humano",
    saude: 8, postura: 7, vontade: 7, perigo: 10, loucura: 0, armadura: 0, danoReacao: 4,
    habilidades: "Fugir Desesperadamente: foge caso esteja em Desvantagem.",
    reacoes: [
      {
        nome: "Lutar",
        dado: "1d10",
        faixa: "1-10",
        dano: 4,
        exigeTeste: true,
        atributoDefesa: "corpo",
        periciaDefesa: "Combate Corporal",
        descricao: "Caso o alvo falhe em Corpo (Combate Corporal), causa 4 de dano à Saúde."
      }
    ],
    descricao: "Salteadores de estradas ou corsários das Ilhas Barachas."
  },
  {
    nome: "Bandido Líder / Capitão Pirata",
    categoria: "humano",
    saude: 9, postura: 8, vontade: 7, perigo: 13, loucura: 0, armadura: 0, danoReacao: 5,
    habilidades: "Capangas: escolta de 1D10 Bandidos/Piratas.",
    reacoes: [
      {
        nome: "Lutar",
        dado: "1d10",
        faixa: "1-10",
        dano: 5,
        exigeTeste: true,
        atributoDefesa: "corpo",
        periciaDefesa: "Combate Corporal",
        descricao: "Caso o alvo falhe em Corpo (Combate Corporal), causa 5 de dano à Saúde."
      }
    ],
    descricao: "Líder sanguinário de bando ou capitão pirata."
  },
  {
    nome: "Guarda",
    categoria: "humano",
    saude: 8, postura: 8, vontade: 8, perigo: 10, loucura: 0, armadura: 0, danoReacao: 4,
    habilidades: "Homem da Lei: goza dos direitos e deveres de sua categoria.",
    reacoes: [
      {
        nome: "Golpe com Arma",
        dado: "1d10",
        faixa: "1-10",
        dano: 4,
        exigeTeste: true,
        atributoDefesa: "corpo",
        periciaDefesa: "Combate Corporal",
        descricao: "Caso o alvo falhe em Corpo (Combate Corporal), causa 4 de dano à Saúde."
      }
    ],
    descricao: "Soldado da guarda urbana ou vigia de fortaleza."
  },
  {
    nome: "Guarda Treinado",
    categoria: "humano",
    saude: 10, postura: 8, vontade: 8, perigo: 11, loucura: 0, armadura: 0, danoReacao: 6,
    habilidades: "Homem da Lei.",
    reacoes: [
      {
        nome: "Golpe com Arma",
        dado: "1d10",
        faixa: "1-10",
        dano: 6,
        exigeTeste: true,
        atributoDefesa: "corpo",
        periciaDefesa: "Combate Corporal",
        descricao: "Caso o alvo falhe em Corpo (Combate Corporal), causa 6 de dano à Saúde."
      }
    ],
    descricao: "Veterano da guarda de elite ou Dragão Negro."
  },
  {
    nome: "Comerciante / Artesão",
    categoria: "humano",
    saude: 7, postura: 8, vontade: 8, perigo: 10, loucura: 0, armadura: 0, danoReacao: 2,
    habilidades: "Negociar: todos os testes para negociar com o Comerciante têm Perigo 12.",
    reacoes: [
      {
        nome: "Lutar",
        dado: "1d10",
        faixa: "1-10",
        dano: 2,
        exigeTeste: true,
        atributoDefesa: "corpo",
        periciaDefesa: "Combate Corporal",
        descricao: "Caso o alvo falhe em Corpo (Combate Corporal), causa 2 de dano à Saúde."
      }
    ],
    descricao: "Mercador astuto ou mestre artesão das cidades hiborianas."
  },
  {
    nome: "Cultista",
    categoria: "humano",
    saude: 7, postura: 8, vontade: 8, perigo: 10, loucura: 0, armadura: 0, danoReacao: 4,
    habilidades: "Ocultismo: vasto conhecimento em religião e ocultismo.",
    reacoes: [
      {
        nome: "Adaga Ritual",
        dado: "1d10",
        faixa: "1-7",
        dano: 4,
        exigeTeste: true,
        atributoDefesa: "corpo",
        periciaDefesa: "Combate Corporal",
        descricao: "Caso o alvo falhe em Corpo (Combate Corporal), causa 4 de dano à Saúde."
      },
      {
        nome: "Feitiço Medo",
        dado: "1d10",
        faixa: "8-10",
        dano: 0,
        exigeTeste: true,
        atributoDefesa: "mente",
        periciaDefesa: "Sobrevivência",
        descricao: "Caso o alvo falhe em Mente (Sobrevivência), foge aterrorizado."
      }
    ],
    descricao: "Servo infiltrado de divindades sinistras."
  },
  {
    nome: "Feiticeiro",
    categoria: "humano",
    saude: 10, postura: 12, vontade: 12, perigo: 13, loucura: 0, armadura: 0, danoReacao: 6,
    habilidades: "Ocultismo: domínio amplo de feitiços e segredos arcanos.",
    reacoes: [
      {
        nome: "Golpe de Bordão",
        dado: "1d10",
        faixa: "1-4",
        dano: 6,
        exigeTeste: true,
        atributoDefesa: "corpo",
        periciaDefesa: "Combate Corporal",
        descricao: "Caso o alvo falhe em Corpo (Combate Corporal), causa 6 de dano à Saúde."
      },
      {
        nome: "Feitiço Ferir",
        dado: "1d10",
        faixa: "5-8",
        dano: 8,
        exigeTeste: true,
        atributoDefesa: "corpo",
        periciaDefesa: "Combate à Distância",
        descricao: "Caso o alvo falhe em Corpo (Combate à Distância), causa 8 de dano à Saúde."
      },
      {
        nome: "Invocar Demônio",
        dado: "1d10",
        faixa: "9-10",
        dano: 0,
        exigeTeste: false,
        atributoDefesa: "mente",
        periciaDefesa: "",
        descricao: "O Feiticeiro invoca um Demônio para protegê-lo em combate!"
      }
    ],
    descricao: "Mestre das artes sombrias da Estígia, Khitai ou Hiperbórea."
  },
  {
    nome: "Selvagem",
    categoria: "humano",
    saude: 8, postura: 7, vontade: 7, perigo: 10, loucura: 0, armadura: 0, danoReacao: 5,
    habilidades: "Silencioso: em meio a matas, falha em Mente (Investigação) faz o Selvagem atacar primeiro.",
    reacoes: [
      {
        nome: "Lutar",
        dado: "1d10",
        faixa: "1-10",
        dano: 5,
        exigeTeste: true,
        atributoDefesa: "corpo",
        periciaDefesa: "Combate Corporal",
        descricao: "Caso o alvo falhe em Corpo (Combate Corporal), causa 5 de dano à Saúde."
      }
    ],
    descricao: "Guerreiro Picto ou membro de tribo selvagem das fronteiras."
  },
  {
    nome: "Líder Selvagem",
    categoria: "humano",
    saude: 12, postura: 8, vontade: 7, perigo: 13, loucura: 0, armadura: 0, danoReacao: 6,
    habilidades: "Silencioso em matas; Capangas: escolta de 1D10 Selvagens.",
    reacoes: [
      {
        nome: "Lutar",
        dado: "1d10",
        faixa: "1-10",
        dano: 6,
        exigeTeste: true,
        atributoDefesa: "corpo",
        periciaDefesa: "Combate Corporal",
        descricao: "Caso o alvo falhe em Corpo (Combate Corporal), causa 6 de dano à Saúde."
      }
    ],
    descricao: "Chefe guerreiro de tribo selvagem."
  },
  // PODERES SOBRENATURAIS
  {
    nome: "Cria de Set",
    categoria: "sobrenatural",
    saude: 15, postura: 10, vontade: 8, perigo: 13, loucura: 1, armadura: 0, danoReacao: 8,
    habilidades: "Ocultismo; fala todas as línguas vivas ou mortas. Causa 1 Marcador de Loucura.",
    reacoes: [
      {
        nome: "Constrição",
        dado: "1d10",
        faixa: "1-8",
        dano: 8,
        exigeTeste: true,
        atributoDefesa: "corpo",
        periciaDefesa: "Combate Corporal",
        descricao: "Caso o alvo falhe em Corpo (Combate Corporal), sofre 8 de dano por rodada até se livrar com Corpo (Atletismo)."
      },
      {
        nome: "Dominar Pessoa",
        dado: "1d10",
        faixa: "9-10",
        dano: 0,
        exigeTeste: true,
        atributoDefesa: "mente",
        periciaDefesa: "Sobrevivência",
        descricao: "Caso o alvo falhe em Mente (Sobrevivência), sofre os efeitos de Dominar Pessoa por 5 rodadas."
      }
    ],
    descricao: "Imensa serpente de rosto humano enviada pelo deus-serpente Set."
  },
  {
    nome: "Demônio",
    categoria: "sobrenatural",
    saude: 14, postura: 9, vontade: 8, perigo: 12, loucura: 1, armadura: 0, danoReacao: 7,
    habilidades: "Mobilidade (Marcha Rápida); Imortal. Causa 1 Marcador de Loucura.",
    reacoes: [
      {
        nome: "Lutar",
        dado: "1d10",
        faixa: "1-10",
        dano: 7,
        exigeTeste: true,
        atributoDefesa: "corpo",
        periciaDefesa: "Combate Corporal",
        descricao: "Caso o alvo falhe em Corpo (Combate Corporal), causa 7 de dano à Saúde."
      }
    ],
    descricao: "Entidade infernal invocada dos planos exteriores por feiticeiros."
  },
  {
    nome: "Divindade Menor",
    categoria: "sobrenatural",
    saude: 14, postura: 9, vontade: 8, perigo: 15, loucura: 2, armadura: 0, danoReacao: 10,
    habilidades: "Ocultismo; Imortal; Feitiçaria (conhece todos os feitiços). Causa 2 Marcadores de Loucura.",
    reacoes: [
      {
        nome: "Golpe Divino",
        dado: "1d10",
        faixa: "1-6",
        dano: 10,
        exigeTeste: true,
        atributoDefesa: "corpo",
        periciaDefesa: "Combate Corporal",
        descricao: "Caso o alvo falhe em Corpo (Combate Corporal), causa 10 de dano à Saúde."
      },
      {
        nome: "Feitiço Profano",
        dado: "1d10",
        faixa: "7-10",
        dano: 0,
        exigeTeste: true,
        atributoDefesa: "mente",
        periciaDefesa: "Sobrevivência",
        descricao: "A Divindade Menor conjura um feitiço devastador contra o alvo!"
      }
    ],
    descricao: "Entidade antiga de outros planos aprisionada ou adorada no Mundo Hiboriano."
  },
  {
    nome: "Monstruosidade Cósmica",
    categoria: "sobrenatural",
    saude: 25, postura: 12, vontade: 12, perigo: 14, loucura: 2, armadura: 0, danoReacao: 7,
    habilidades: "Mobilidade (Marcha Rápida); Imortal. Causa 2 Marcadores de Loucura.",
    reacoes: [
      {
        nome: "Lutar",
        dado: "1d10",
        faixa: "1-10",
        dano: 7,
        exigeTeste: true,
        atributoDefesa: "corpo",
        periciaDefesa: "Combate Corporal",
        descricao: "Caso o alvo falhe em Corpo (Combate Corporal), causa 7 de dano à Saúde."
      }
    ],
    descricao: "Horror amorfo portador de fagulha divina corrompida, eternamente faminto."
  },
  {
    nome: "Gigante de Gelo",
    categoria: "sobrenatural",
    saude: 12, postura: 10, vontade: 8, perigo: 13, loucura: 0, armadura: 0, danoReacao: 10,
    habilidades: "Imunidade a Frio; Silencioso na neve (Mente + Investigação ou ataca primeiro).",
    reacoes: [
      {
        nome: "Lutar",
        dado: "1d10",
        faixa: "1-10",
        dano: 10,
        exigeTeste: true,
        atributoDefesa: "corpo",
        periciaDefesa: "Combate Corporal",
        descricao: "Caso o alvo falhe em Corpo (Combate Corporal), causa 10 de dano à Saúde."
      }
    ],
    descricao: "Filho colossal de Ymir que caça humanos nas neves do extremo norte."
  }
];
