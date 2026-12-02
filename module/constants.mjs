import { AEH_QUALIDADES } from "./catalog/qualidades.mjs";
import { AEH_FEITICOS } from "./catalog/feiticos.mjs";
import { AEH_ARMAS, AEH_ARMADURAS, AEH_ARTEFATOS } from "./catalog/equipamentos.mjs";
import { AEH_ADVERSARIOS } from "./catalog/adversarios.mjs";
import { AEH_PORTES_ANIMAL, AEH_EQUIPAMENTOS, AEH_VESTUARIO, AEH_ANIMAIS } from "./catalog/pertences.mjs";

export const AEH = {
  ATRIBUTOS: {
    corpo: {
      key: "corpo",
      label: "Corpo",
      reserva: "saude",
      reservaLabel: "Saúde",
      descricao: "Representa o quanto seu personagem é forte, ágil e resistente. Sempre será testado quando seu personagem tentar alguma proeza física."
    },
    espirito: {
      key: "espirito",
      label: "Espírito",
      reserva: "postura",
      reservaLabel: "Postura",
      descricao: "Representa a aparência, a manipulação e o carisma de seu personagem. Sempre será testado quando seu personagem tentar uma interação social com outras pessoas ou criaturas."
    },
    mente: {
      key: "mente",
      label: "Mente",
      reserva: "vontade",
      reservaLabel: "Vontade",
      descricao: "Representa a inteligência, o raciocínio, a percepção e a determinação de seu personagem. Sempre será testado quando solucionar um problema, perceber algo ou resistir ao medo e à loucura."
    }
  },

  PERICIAS: {
    artes: {
      key: "artes",
      label: "Artes",
      descricao: "Você é versado em pintura, canto, música, dança e demais expressões artísticas. Consegue criar, reconhecer, avaliar, falsificar ou encantar pessoas, influenciando a Postura de um grande número de pessoas ou tratando Loucura."
    },
    atletismo: {
      key: "atletismo",
      label: "Atletismo",
      descricao: "Você possui grandes habilidades em exercícios físicos, sabendo escalar, correr, saltar, nadar e praticar esportes, além de perseguir ou fugir de combates."
    },
    combateDistancia: {
      key: "combateDistancia",
      label: "Combate à Distância",
      descricao: "Você é versado na utilização de armas e técnicas de Combate à Distância, sabendo se posicionar em emboscadas e esquivar de ataques à distância."
    },
    combateCorporal: {
      key: "combateCorporal",
      label: "Combate Corporal",
      descricao: "Você é versado em técnicas de combate corporal e armas brancas, tanto para subjugar oponentes quanto para esquivar de ataques físicos."
    },
    conducao: {
      key: "conducao",
      label: "Condução",
      descricao: "Você é capaz de conduzir veículos terrestres e aquáticos e animais de montaria, conhecendo o básico na manutenção e utilização em combates e perseguições."
    },
    conhecimento: {
      key: "conhecimento",
      label: "Conhecimento",
      descricao: "Você é versado nos mais diversos conhecimentos científicos, políticos ou humanos: religião, medicina, política, ocultismo, história, geografia, dentre outros."
    },
    feiticaria: {
      key: "feiticaria",
      label: "Feitiçaria",
      descricao: "Você possui a habilidade de utilizar o poder dos feitiços ao seu bel prazer (criar artefatos exige a Qualidade Mestre Artífice). O poder da magia tem seu preço: consome Vontade e pode impor marcadores de Fome e Loucura."
    },
    idiomas: {
      key: "idiomas",
      label: "Idiomas",
      descricao: "Você possui um dom inato para compreender línguas e símbolos, dominando 5 línguas além da sua básica e sendo especialista em códigos diversos."
    },
    investigacao: {
      key: "investigacao",
      label: "Investigação",
      descricao: "Você consegue obter informações importantes de cenas de crime, perceber sons, cheiros e elementos a longas distâncias ou encontrar pistas onde poucos são capazes."
    },
    manipulacao: {
      key: "manipulacao",
      label: "Manipulação",
      descricao: "Você possui o dom de direcionar emocionalmente as pessoas por meio de sedução, mentiras ou intimidação, obtendo informações ou impulsionando pessoas aos seus objetivos."
    },
    oficios: {
      key: "oficios",
      label: "Ofícios",
      descricao: "Você é versado em técnicas para criar itens e construções simples (marcenaria, metalurgia, construção civil, alfaiataria). Poções, venenos e artefatos exigem Qualidades próprias."
    },
    sobrevivencia: {
      key: "sobrevivencia",
      label: "Sobrevivência",
      descricao: "Você é capaz de sobreviver nas mais adversas situações: encontrar abrigo, proteção e alimento, fazer fogo, montar armadilhas, viajar pelos ermos e resistir à Loucura."
    },
    subterfugio: {
      key: "subterfugio",
      label: "Subterfúgio",
      descricao: "Você é especialista em discrição: mover-se em silêncio, esconder-se, disfarçar-se, abrir fechaduras e cofres e roubar carteiras sem ser percebido."
    }
  },

  QUALIDADES: AEH_QUALIDADES,
  FEITICOS: AEH_FEITICOS,
  ARMAS_PADRAO: AEH_ARMAS,
  ARMADURAS_PADRAO: AEH_ARMADURAS,
  ARTEFATOS_PADRAO: AEH_ARTEFATOS,
  EQUIPAMENTOS_PADRAO: AEH_EQUIPAMENTOS,
  VESTUARIO_PADRAO: AEH_VESTUARIO,
  ANIMAIS_PADRAO: AEH_ANIMAIS,
  PORTES_ANIMAL: AEH_PORTES_ANIMAL,
  ADVERSARIOS_PADRAO: AEH_ADVERSARIOS,

  TRADICOES_ARCANAS: [
    "Anel Negro da Estígia",
    "Círculo Sombrio de Yimsha",
    "Filhos de Dagon e Derketo",
    "Sacerdotes do Crânio Amarelo de Khitai",
    "Sacerdotes do Culto Imortal da Hiperbórea"
  ],

  NACOES: [
    { nome: "Aquilônia", regiao: "Nações Hiborianas", descricao: "O mais orgulhoso império do oeste, governado de Tarântia." },
    { nome: "Argos", regiao: "Nações Hiborianas", descricao: "Reino costeiro de mercadores, navegadores e espiões em Messântia." },
    { nome: "Britúnia", regiao: "Nações Hiborianas", descricao: "Terras prósperas de bosques e cidades comerciais ao leste da Nemédia." },
    { nome: "Corinthia", regiao: "Nações Hiborianas", descricao: "Cidades-estado de mercadores, estradas movimentadas e intrigas." },
    { nome: "Koth", regiao: "Nações Hiborianas", descricao: "Reino sulista de nobres ambiciosos, fronteira com Shem (inclui Khauran e Khoraja)." },
    { nome: "Nemédia", regiao: "Nações Hiborianas", descricao: "Rival da Aquilônia, berço de academias, escribas e crônicas em Belverus." },
    { nome: "Ophir", regiao: "Nações Hiborianas", descricao: "Reino opulento famoso por suas minas de ouro e riquezas." },
    { nome: "Reino da Fronteira", regiao: "Nações Hiborianas", descricao: "Terras sem lei entre a Nemédia, Hiperbórea e Ciméria." },
    { nome: "Asgard", regiao: "Vastidão do Norte", descricao: "Terras geladas dos ferozes guerreiros Aesires de cabelos dourados." },
    { nome: "Ciméria", regiao: "Vastidão do Norte", descricao: "Colinas sombrias e tempestuosas do povo bárbaro de Crom." },
    { nome: "Hiperbórea", regiao: "Vastidão do Norte", descricao: "Terras gélidas governadas pelo sombrio Culto Imortal." },
    { nome: "Vanaheim", regiao: "Vastidão do Norte", descricao: "Terras nevadas dos temidos guerreiros ruivos Vanires." },
    { nome: "Darfar", regiao: "Sul Misterioso", descricao: "Terras selvagens de tribos canibais adoradoras de Yog." },
    { nome: "Estígia", regiao: "Sul Misterioso", descricao: "Império milenar de tumbas, serpentes e feiticeiros do Anel Negro de Set." },
    { nome: "Keshan", regiao: "Sul Misterioso", descricao: "Reino do sul repleto de ouro, selvas e sacerdotes sombrios." },
    { nome: "Kush", regiao: "Sul Misterioso", descricao: "Terras de lanceiros de elite e cidades antigas na Costa Negra." },
    { nome: "Punt", regiao: "Sul Misterioso", descricao: "Reino do sul célebre por marfim, ouro e rituais ancestrais." },
    { nome: "Reinos Negros", regiao: "Sul Misterioso", descricao: "Vastas savanas e selvas de guerreiros orgulhosos e bestas antigas." },
    { nome: "Shem", regiao: "Sul Misterioso", descricao: "Terras pastoris e cidades-estado de mercenários e arqueiros célebres." },
    { nome: "Zimbabo", regiao: "Sul Misterioso", descricao: "Terras místicas de Dagon e Derketo e seus necromantes." },
    { nome: "Hirkânia", regiao: "Terras Distantes", descricao: "Estepes orientais de cavaleiros nômades e guerreiros ferozes." },
    { nome: "Ilhas Barachas", regiao: "Terras Distantes", descricao: "Arquipélago pirata do Mar Oeste, lar de Tortage." },
    { nome: "Iranistão", regiao: "Terras Distantes", descricao: "Terras orientais de desertos, cidades muradas e rotas de caravanas." },
    { nome: "Khitai", regiao: "Terras Distantes", descricao: "Império distante do oriente, lar do lótus e dos Sacerdotes do Crânio Amarelo." },
    { nome: "Território Picto", regiao: "Terras Distantes", descricao: "Florestas selvagens a oeste da Aquilônia, habitadas por tribos ferozes." },
    { nome: "Turan", regiao: "Terras Distantes", descricao: "Império expansionista às margens do Mar Vilayet, aço, seda e ouro." },
    { nome: "Vendhya", regiao: "Terras Distantes", descricao: "Terras ricas e místicas ao sul do Monte Yimsha." },
    { nome: "Zamora", regiao: "Terras Distantes", descricao: "Terra de Shadizar a Maldita, torres assombradas e príncipes dos ladrões." },
    { nome: "Zíngara", regiao: "Terras Distantes", descricao: "Reino ocidental de espadachins orgulhosos, corsários e nobreza intriguista." }
  ],

  UNIDADES_EXERCITO: [
    { key: "aldeao", nome: "Aldeão / Serviçal", poder: 2 },
    { key: "guarda", nome: "Guarda", poder: 3 },
    { key: "guardaTreinado", nome: "Guarda Treinado", poder: 4 },
    { key: "infantariaLeve", nome: "Infantaria Leve", poder: 3 },
    { key: "infantariaMedia", nome: "Infantaria Média", poder: 4 },
    { key: "infantariaPesada", nome: "Infantaria Pesada", poder: 5 },
    { key: "arqueria", nome: "Arqueria", poder: 4 },
    { key: "besteiros", nome: "Besteiro", poder: 4 },
    { key: "cavalariaLeve", nome: "Cavalaria Leve", poder: 4 },
    { key: "cavalariaMedia", nome: "Cavalaria Média", poder: 5 },
    { key: "cavalariaPesada", nome: "Cavalaria Pesada", poder: 6 },
    { key: "elefantes", nome: "Elefantes de Guerra", poder: 10 },
    { key: "armaCercoPequena", nome: "Arma de Cerco Pequena", poder: 10 },
    { key: "armaCercoMedia", nome: "Arma de Cerco Média", poder: 15 },
    { key: "armaCercoGrande", nome: "Arma de Cerco Grande", poder: 20 }
  ],

  FORTIFICACOES_VEICULOS: [
    { key: "nenhuma", nome: "Nenhuma Fortificação / Veículo", tipo: "nenhuma", poder: 0, guarnicao: 0, capacidade: 0, custo: 0, armasCerco: "Nenhuma" },
    { key: "cabana", nome: "Cabana (Fortificação)", tipo: "fortificacao", poder: 10, guarnicao: 2, capacidade: 2, custo: 500, armasCerco: "Nenhuma" },
    { key: "casa", nome: "Casa (Fortificação)", tipo: "fortificacao", poder: 20, guarnicao: 5, capacidade: 5, custo: 1000, armasCerco: "Nenhuma" },
    { key: "mansao", nome: "Mansão (Fortificação)", tipo: "fortificacao", poder: 50, guarnicao: 10, capacidade: 10, custo: 3000, armasCerco: "2 Peças Pequenas" },
    { key: "torre", nome: "Torre (Fortificação)", tipo: "fortificacao", poder: 100, guarnicao: 20, capacidade: 15, custo: 5000, armasCerco: "2 Peças Médias" },
    { key: "fortim", nome: "Fortim (Fortificação)", tipo: "fortificacao", poder: 200, guarnicao: 30, capacidade: 50, custo: 20000, armasCerco: "2 Peças Grandes" },
    { key: "fortaleza", nome: "Fortaleza (Fortificação)", tipo: "fortificacao", poder: 500, guarnicao: 50, capacidade: 100, custo: 50000, armasCerco: "8 Peças Grandes" },
    { key: "biga", nome: "Biga (Veículo)", tipo: "veiculo", poder: 6, guarnicao: 2, capacidade: 2, custo: 80, armasCerco: "Nenhuma" },
    { key: "carrocaFortificada", nome: "Carroça Fortificada (Veículo)", tipo: "veiculo", poder: 8, guarnicao: 4, capacidade: 4, custo: 250, armasCerco: "1 Peça Pequena" },
    { key: "embarcacaoPequena", nome: "Embarcação Pequena (Veículo)", tipo: "veiculo", poder: 6, guarnicao: 2, capacidade: 4, custo: 80, armasCerco: "1 Peça Pequena" },
    { key: "embarcacaoMedia", nome: "Embarcação Média (Veículo)", tipo: "veiculo", poder: 10, guarnicao: 4, capacidade: 10, custo: 200, armasCerco: "1 Peça Média" },
    { key: "embarcacaoGrande", nome: "Embarcação Grande (Veículo)", tipo: "veiculo", poder: 20, guarnicao: 8, capacidade: 25, custo: 1000, armasCerco: "2 Peças Médias" },
    { key: "embarcacaoImensa", nome: "Embarcação Imensa (Veículo)", tipo: "veiculo", poder: 50, guarnicao: 16, capacidade: 60, custo: 2500, armasCerco: "4 Peças Médias" }
  ],

  MELHORIAS_DOMINIO: [
    { key: "biblioteca", nome: "Biblioteca", custo: "1.500 Moedas", maoDeObra: "2 Homens / 5 Dias", efeito: "Vantagem em todos os testes de Mente realizados no espaço." },
    { key: "casaDeCura", nome: "Casa de Cura", custo: "750 Moedas", maoDeObra: "2 Homens / 5 Dias", efeito: "Personagens que descansam aqui curam 2 pontos de Saúde por dia." },
    { key: "coletorAgua", nome: "Coletor de Água", custo: "500 Moedas", maoDeObra: "2 Homens / 5 Dias", efeito: "Fornece 2 unidades de Alimento (água) por dia." },
    { key: "criadouro", nome: "Criadouro", custo: "750 Moedas", maoDeObra: "2 Homens / 5 Dias", efeito: "Até 20 animais pequenos (1 Alimento/dia a cada 5, ou 2 Venenos/Seda/dia)." },
    { key: "estabulos", nome: "Estábulos", custo: "1.500 Moedas", maoDeObra: "2 Homens / 10 Dias", efeito: "20 animais médios ou 10 grandes (Alimento diário e Lã mensal)." },
    { key: "estufa", nome: "Estufa", custo: "1.000 Moedas", maoDeObra: "2 Homens / 10 Dias", efeito: "Fornece 2 unidades de Ervas por dia (protegida de clima/pragas)." },
    { key: "forja", nome: "Forja", custo: "1.500 Moedas", maoDeObra: "2 Homens / 10 Dias", efeito: "Permite forjar armas, armaduras e equipamentos de metal." },
    { key: "jardim", nome: "Jardim", custo: "500 Moedas", maoDeObra: "2 Homens / 10 Dias", efeito: "Fornece 2 unidades de Ervas por dia (sujeito a clima e pragas)." },
    { key: "laboratorio", nome: "Laboratório", custo: "1.500 Moedas", maoDeObra: "2 Homens / 5 Dias", efeito: "Permite preparar poções, venenos e artefatos alquímicos." },
    { key: "passagemSecreta", nome: "Passagem Secreta", custo: "750 Moedas", maoDeObra: "2 Homens / 10 Dias", efeito: "Túneis ocultos permitem fugir em segurança em caso de ataque." },
    { key: "plantacao", nome: "Plantação", custo: "500 Moedas", maoDeObra: "2 Homens / 10 Dias", efeito: "Fornece 5 unidades de Alimento por dia (sujeita a clima e pragas)." },
    { key: "postoObservacao", nome: "Posto de Observação", custo: "750 Moedas", maoDeObra: "2 Homens / 10 Dias", efeito: "Concede Vantagem nos testes para perceber aproximação de Adversários." },
    { key: "temploPequeno", nome: "Templo Pequeno", custo: "1.000 Moedas", maoDeObra: "2 Homens / 10 Dias", efeito: "Sacerdote + 2 Devotos; oferece serviços sacerdotais à região." },
    { key: "temploGrande", nome: "Templo Grande", custo: "3.000 Moedas", maoDeObra: "5 Homens / 30 Dias", efeito: "Sumo-Sacerdote (Fé Verdadeira) + 2 Sacerdotes + 10 Devotos." }
  ],

  TABELA_PERDAS: [
    { min: 1, max: 2, tipo: "Devastador", vencedorPct: 50, perdedorPct: 100 },
    { min: 3, max: 4, tipo: "Muito Difícil", vencedorPct: 40, perdedorPct: 90 },
    { min: 5, max: 6, tipo: "Difícil", vencedorPct: 30, perdedorPct: 80 },
    { min: 7, max: 8, tipo: "Fácil", vencedorPct: 20, perdedorPct: 70 },
    { min: 9, max: 10, tipo: "Muito Fácil", vencedorPct: 10, perdedorPct: 60 }
  ],

  SOBREVIVENCIA_TERRENO: [
    { terreno: "Planície / Florestas", abrigo: 10, comida: 10, agua: 10 },
    { terreno: "Pântanos", abrigo: 12, comida: 10, agua: 12 },
    { terreno: "Desertos", abrigo: 12, comida: 13, agua: 15 },
    { terreno: "Montanhas", abrigo: 12, comida: 12, agua: 12 },
    { terreno: "Terras Gélidas", abrigo: 13, comida: 13, agua: 12 },
    { terreno: "Rio / Lago", abrigo: 10, comida: 10, agua: 10 },
    { terreno: "Mar (Embarcação)", abrigo: 10, comida: 10, agua: 15 }
  ],

  EFEITOS_ARMADILHA: {
    dano: {
      label: "Dano",
      descricao: "Causa dano à Saúde do alvo igual ao valor de sua Mente + Bônus de Poder."
    },
    atraso: {
      label: "Atraso",
      descricao: "Causa um atraso no alvo por 1 + Bônus de Poder horas."
    },
    envenenado: {
      label: "Envenenado",
      descricao: "Envenena o alvo e causa dano à Saúde igual ao Bônus de Poder."
    },
    preso: {
      label: "Preso",
      descricao: "Prende o alvo. Exige teste de Corpo (Subterfúgio) contra Perigo igual ao Bônus de Poder (máx. 15)."
    },
    perigo: {
      label: "Perigo (Efeito Secundário)",
      descricao: "O Perigo para encontrar e desarmar sua armadilha será igual a 10 + Bônus de Poder (máx. 15)."
    }
  },

  ORACULO_TABELA: [
    { key: "simNao", label: "Sim / Não", baixo: "Não / Negativo", alto: "Sim / Positivo" },
    { key: "direcao", label: "Direção (Esquerda-Baixo / Direita-Cima)", baixo: "Para Esquerda / Para Baixo", alto: "Para Direita / Para Cima" },
    { key: "estado", label: "Estado (Fechado-Quebrado / Aberto-Funcionando)", baixo: "Fechado / Quebrado", alto: "Aberto / Funcionando" }
  ],

  FRASES_CONAN: [
    { min: 1, max: 4, texto: "Sempre há um caminho, se o desejo for aliado à coragem." },
    { min: 5, max: 7, texto: "Tudo que eu queria era uma espada afiada e um caminho direto para meus inimigos." },
    { min: 8, max: 10, texto: "Se esconda de mim e rasgarei montanhas para te encontrar! Te seguirei até no inferno!" }
  ],

  AVENTURA_ENREDO: {
    ameaca: [
      "Regente de Nação",
      "Líder Bandido / Capitão Pirata",
      "Divindade Menor",
      "Líder Cultista",
      "Líder / Xamã Selvagem",
      "Nobre Descontente",
      "Capitão de Tropas",
      "Sacerdote",
      "Feiticeiro",
      "Personagem Importante"
    ],
    quer: [
      "Destruir / Matar",
      "Corromper / Seduzir",
      "Roubar / Capturar",
      "Ameaçar",
      "Realizar um Ritual Profano",
      "Saquear / Usurpar",
      "Invadir / Dominar",
      "Amaldiçoar",
      "Trair",
      "Espalhar o Caos / Medo"
    ],
    alvo: [
      "Personagem Jogador",
      "Personagem Importante",
      "Cidade Inteira",
      "Fonte de Recursos",
      "Poderoso Artefato",
      "Influente Nobre",
      "Amigo / Amor / Parente",
      "Poderosa Criatura",
      "Regente de Nação",
      "Nação Vizinha"
    ]
  },

  AVENTURA_LOCALIDADE: {
    mansao: {
      label: "Mansão",
      locais: ["Salão", "Quarto", "Torre", "Pátio", "Jardim", "Sala de Jantar", "Biblioteca", "Cozinha", "Ala dos Criados", "Estábulos"]
    },
    fortaleza: {
      label: "Fortaleza",
      locais: ["Estábulos", "Salão Comunal", "Sala do Trono", "Corredores", "Pátio", "Cozinha", "Masmorras", "Sala do Tesouro", "Guarda", "Aposentos"]
    },
    templo: {
      label: "Templo",
      locais: ["Corredores", "Guarda", "Oratório", "Casa de Cura", "Altar", "Nave", "Presbitério", "Capela", "Biblioteca", "Aposentos"]
    },
    torre: {
      label: "Torre",
      locais: ["Biblioteca", "Pátio", "Aposentos", "Jardim / Estufa", "Escadas", "Corredores", "Cobertura", "Guardas", "Cozinha / Jantar", "Laboratório"]
    },
    ermo: {
      label: "Ermo",
      locais: ["Cavernas", "Fenda / Poço", "Área Aberta", "Clareira / Oásis", "Área Fechada (Mata/Garganta)", "Área Aberta", "Marco", "Área Fechada (Mata/Garganta)", "Cemitério", "Ruínas"]
    }
  },

  AVENTURA_DESAFIO: {
    baixo: [
      "Você terá um confronto (Tabela 12-D)",
      "Você descobre o plano da Ameaça Principal",
      "Você encontrou um Tesouro (Tabela 13)",
      "Rastros indicam o caminho",
      "Uma barreira bloqueia seu caminho",
      "Você encontrou um Personagem Importante (Tabela 19)",
      "Você precisa escalar para sair daqui",
      "Você sente algo (Tabela 16 — Sentidos)",
      "Você terá um confronto (Tabela 12-D)",
      "Você encontrou a Ameaça Principal!"
    ],
    alto: [
      "Uma barreira bloqueia seu caminho",
      "Seja discreto ou a Ameaça te encontrará",
      "Você terá um confronto (Tabela 12-D)",
      "Você encontrou um Personagem Importante (Tabela 19)",
      "Você encontrou a Ameaça Principal!",
      "Você sente algo (Tabela 16 — Sentidos)",
      "Você terá um confronto (Tabela 12-D)",
      "Um mistério revela o caminho",
      "Você encontrou um Tesouro (Tabela 13)",
      "O local está pegando fogo / ruindo!"
    ]
  },

  AVENTURA_AMEACA: {
    "Regente de Nação": ["5+ Guardas", "Guardas Treinados", "Feiticeiro"],
    "Líder Bandido / Capitão Pirata": ["Bandido / Pirata", "5+ Bandidos / Piratas", "Assassino"],
    "Divindade Menor": ["Celestial / Demônio", "Feiticeiro", "Monstruosidade"],
    "Líder Cultista": ["Cultista", "5+ Cultistas", "Celestial / Demônio"],
    "Líder / Xamã Selvagem": ["Selvagens", "5+ Animais Médios", "5+ Selvagens"],
    "Nobre Descontente": ["5+ Guardas", "Guardas Treinados", "Assassino"],
    "Capitão de Tropas": ["Infantaria Leve", "Infantaria Média", "Infantaria Pesada"],
    "Sacerdote": ["Guardas", "5+ Guardas", "Celestial / Demônio"],
    "Feiticeiro": ["Guardas", "Elementais", "Demônio"],
    "Personagem Importante": ["Especial (conforme Personagem Importante)", "Especial (conforme Personagem Importante)", "Especial (conforme Personagem Importante)"]
  },

  TESOUROS: {
    "1-3": ["Arma (Corpo +3)", "100 Moedas", "Armadura (Resistência 1)", "Joia (250 Moedas)", "Cinturão de Proteção", "Rubi (700 Moedas)", "Escudo Grande", "Pó de Fogo", "Obra de Arte (450 Moedas)", "Arma (Corpo +1)"],
    "4-6": ["Armadura (Resistência 3)", "Joia (400 Moedas)", "Adaga Ritual", "200 Moedas", "Arma (Corpo +3)", "Esmeralda (300 Moedas)", "Pó da Verdade", "Joias (300 Moedas)", "Arma (Corpo +2)", "Obra de Arte (400 Moedas)"],
    "7-9": ["Grimório", "Baú (400 Moedas)", "Arma (Corpo +1)", "Baú (300 Moedas)", "Armadura (Resistência 2)", "Joia (300 Moedas)", "Arma (Corpo +2)", "Topázio (250 Moedas)", "Escudo Médio", "500 Moedas"],
    "0": ["Cajado Mágico", "Joias (900 Moedas)", "Cristal de Energia", "Baú (750 Moedas)", "Lâmina Abençoada", "Obra de Arte (800 Moedas)", "Diamante (1.200 Moedas)", "Amuleto de Proteção", "Baú (1.500 Moedas)", "Livro de Skelos"]
  },

  SENTIDOS: {
    visao: ["Um corpo", "Um vulto", "Um rastro", "Um líquido", "Um vigia", "Algo sinistro", "Algo translúcido", "Um tesouro", "Pegadas", "Um animal"],
    audicao: ["Sussurro", "Pegadas", "Lamento", "Algo quebrando", "Risada", "Algo arrastando", "Som animal", "Choro", "Algo batendo", "Grito"],
    tato: ["Duro", "Calor / Quente", "Afiado / Pontudo", "Mole", "Seco", "Áspero", "Molhado", "Pulsante", "Macio", "Gelado / Frio"],
    paladar: ["Doce", "Insípido", "Picante", "Salgado", "Bom", "Ferruginoso", "Ácido", "Amargo", "Ruim", "Azedo"],
    olfato: ["Perfume", "Tempero", "Fumaça", "Óleo", "Carne Putrefata", "Floral / Seiva", "Mofo", "Tinta", "Sangue", "Azedume"]
  },

  BANCO_PALAVRAS: {
    acao: ["Atacar algo / alguém", "Fugir de algo / alguém", "Render-se", "Esconder-se", "Convencer / Seduzir", "Ameaçar / Intimidar", "Pedir algo / ajuda", "Roubar / Sequestrar", "Em guarda / À espera", "Enlouquecer"],
    qualidade: ["Velho", "Bonito", "Valorizado / Rico", "Decrépito", "Poderoso", "Feio", "Desvalorizado / Pobre", "Novo", "Fraco", "Conservado"],
    objeto: ["Chave", "Pergaminho", "Arma", "Joia", "Equipamento", "Baú", "Frasco com líquido", "Armadura", "Símbolo sagrado", "(Objeto) destruído"],
    assunto: ["Nobreza / Hierarquia", "Ciências Naturais", "Ocultismo", "Risco / Problema", "Família / Linhagem", "Ciências Humanas", "Trabalho / Ofício", "Leis / Crimes", "Mentira / Boato", "Honra"]
  },

  TERRITORIOS: [
    ["Tarântia (Aquilônia)", "Shadizar (Zamora)", "Abatar (Punt)", "Zamora", "Ajmain (Corinthia)"],
    ["Sukhmet (Estígia)", "Khawarism (Turan)", "Messântia (Argos)", "Reinos Negros", "Numália (Nemédia)"],
    ["Khoraja (Koth)", "Luxur (Estígia)", "Shushan (Shem)", "Hirkânia", "Sultanapur (Turan)"],
    ["Marcos Bossonianos", "Agrapur (Turan)", "Shumballa (Kush)", "Britúnia", "Eruk (Shem)"],
    ["Asgalun (Shem)", "Tortage (Barachas)", "Paikang (Khitai)", "Belverus (Nemédia)", "Valadelad (Zíngara)"],
    ["Darfar", "Kordava (Zíngara)", "Secunderam (Turan)", "Pelishtia (Shem)", "Khemi (Estígia)"],
    ["Gwawela (Pictos)", "Khauran (Koth)", "Hiperbórea", "Khurum (Iranistão)", "Vanaheim"],
    ["Zabhela (Kush)", "Ciméria", "Zamboula (Turan)", "Reino da Fronteira", "Gunderlândia"],
    ["Poitain (Aquilônia)", "Ayodhya (Vendhya)", "Khorala (Ophir)", "Asgard", "Dagon (Zimbabo)"],
    ["Hanumar (Nemédia)", "Keshia (Keshan)", "Kheshatta (Estígia)", "Khorshemish (Koth)", "Yezud (Zamora)"]
  ],

  PERSONAGENS_IMPORTANTES: {
    quem: [
      "Um jovem muito esperto...",
      "Um aventureiro adversário...",
      "Um morador de rua...",
      "Um sacerdote influente...",
      "Um amigo de longa data...",
      "Um nobre desta Nação...",
      "Uma pessoa muito bonita...",
      "Um velho combatente...",
      "Um comerciante sagaz...",
      "Um feiticeiro misterioso..."
    ],
    relacao: [
      "...viciado em bebida / drogas.",
      "...a quem você deve um favor.",
      "...caçado por outro Personagem Importante.",
      "...que guarda um grande rancor de você.",
      "...que sempre te arruma trabalho.",
      "...bastante influente no local.",
      "...a quem você pode confiar sua vida.",
      "...que te deve algo muito importante.",
      "...com um passado sinistro.",
      "...amaldiçoado por um poderoso feitiço."
    ]
  }
};
