/**
 * Tabela oficial de estatísticas de Animais por Porte (pág. 226 — Capítulo ADVERSÁRIOS)
 */
export const AEH_PORTES_ANIMAL = {
  pequeno: {
    label: "Pequeno",
    saude: 4,
    postura: 4,
    vontade: 6,
    dano: 1,
    exemplos: "Rato, gato, corvo, falcão, ave de caça, animal de companhia pequeno."
  },
  medio: {
    label: "Médio",
    saude: 6,
    postura: 6,
    vontade: 6,
    dano: 3,
    exemplos: "Cão de caça, lobo domesticado, lince, cabra, porco."
  },
  grande: {
    label: "Grande",
    saude: 10,
    postura: 10,
    vontade: 6,
    dano: 5,
    exemplos: "Cavalo, camelo, boi, urso, leão."
  },
  gigante: {
    label: "Gigante",
    saude: 12,
    postura: 10,
    vontade: 6,
    dano: 8,
    exemplos: "Elefante, rinoceronte, mamute."
  }
};

/**
 * Tabela 3 — Equipamentos (Itens) e Consumíveis (Alimentação & Recursos de Uso) (págs. 54-56)
 */
export const AEH_EQUIPAMENTOS = [
  // ITENS (32 itens da Tabela 3)
  { nome: "Alforge para Animal", categoria: "item", custo: 30, descricao: "Permite carregar até 10 outros itens (cada unidade de recurso conta como um item) na montaria." },
  { nome: "Algemas", categoria: "item", custo: 50, descricao: "Deixa um Adversário preso (não consegue se deslocar até desfazer a situação)." },
  { nome: "Algibeira", categoria: "item", custo: 30, descricao: "Permite carregar até 5 outros itens sem ocupar as mãos." },
  { nome: "Aljava", categoria: "item", custo: 30, descricao: "Permite carregar até 5 unidades de munição." },
  { nome: "Ampulheta", categoria: "item", custo: 100, descricao: "Permite o registro de tempo de forma precisa." },
  { nome: "Apito", categoria: "item", custo: 5, descricao: "Serve para alertar ou emitir chamados a longas distâncias." },
  { nome: "Barraca", categoria: "item", custo: 50, descricao: "Permite abrigar até 4 personagens dos efeitos do clima (pág. 100)." },
  { nome: "Baú", categoria: "item", custo: 100, descricao: "Carrega até 10 itens trancados (exige chave ou Corpo + Subterfúgio para arrombar)." },
  { nome: "Cantil", categoria: "item", custo: 10, descricao: "Permite carregar uma unidade de Alimento (água ou outra bebida)." },
  { nome: "Corda com Gancho", categoria: "item", custo: 25, descricao: "Serve para amarrar alguém ou auxiliar em escalada (concede Vantagem em Corpo + Atletismo)." },
  { nome: "Equipamento de Pesca", categoria: "item", custo: 30, descricao: "Ferramentas básicas de pesca; concede Vantagem em Corpo (Sobrevivência) para pescar." },
  { nome: "Ferramentas", categoria: "item", custo: 100, descricao: "Conjunto de ferramentas profissionais; concede Vantagem em testes de Ofícios da referida área." },
  { nome: "Instrumento Musical", categoria: "item", custo: 100, descricao: "Concede Vantagem em testes de Espírito (Artes) ao ser tocado." },
  { nome: "Isqueiro", categoria: "item", custo: 5, descricao: "Permite acender fogueiras e outros materiais combustíveis." },
  { nome: "Kit de Arrombamento", categoria: "item", custo: 50, descricao: "Kit profissional que concede Vantagem em testes de arrombamento (Subterfúgio)." },
  { nome: "Kit de Estudos", categoria: "item", custo: 100, descricao: "Kit profissional que concede Vantagem em estudos e pesquisas (Conhecimento / Alquimia)." },
  { nome: "Kit de Medicina", categoria: "item", custo: 100, descricao: "Kit profissional que concede Vantagem em medicina/cura e preparo de unguentos." },
  { nome: "Kit de Sobrevivência", categoria: "item", custo: 50, descricao: "Kit profissional que concede Vantagem em testes de Sobrevivência." },
  { nome: "Lanterna", categoria: "item", custo: 25, descricao: "Lanterna a óleo que ilumina ambientes escuros (sem iluminação, testes visuais têm Desvantagem)." },
  { nome: "Luneta", categoria: "item", custo: 200, descricao: "Permite enxergar com perfeição qualquer elemento dentro de 1 km." },
  { nome: "Mapa", categoria: "item", custo: 30, descricao: "Permite orientar-se em terrenos desconhecidos (sem ele, Mente + Sobrevivência para achar lugares tem Desvantagem)." },
  { nome: "Mochila", categoria: "item", custo: 30, descricao: "Permite carregar até 10 outros itens sem ocupar as mãos." },
  { nome: "Pá", categoria: "item", custo: 30, descricao: "Ferramenta para cavar buracos, valas, trincheiras e extrair argila/pedra." },
  { nome: "Panelas", categoria: "item", custo: 30, descricao: "Ferramentas utilizadas para cozinhar em acampamentos." },
  { nome: "Pé-de-Cabra", categoria: "item", custo: 25, descricao: "Permite arrombar e alavancar elementos fechados (Vantagem em Corpo + Subterfúgio)." },
  { nome: "Pedra de Amolar", categoria: "item", custo: 10, descricao: "Ferramenta utilizada para amolar e manter armas." },
  { nome: "Pergaminho", categoria: "item", custo: 10, descricao: "Um rolo de pergaminho em branco." },
  { nome: "Picareta", categoria: "item", custo: 30, descricao: "Ferramenta para quebrar pedras, superfícies duras e minerar metais/joias." },
  { nome: "Saco de Dormir", categoria: "item", custo: 30, descricao: "Permite dormir ao relento de forma confortável e protegida contra o clima." },
  { nome: "Sela e Arreios", categoria: "item", custo: 100, descricao: "Montaria confortável (sem eles, testes de Corpo + Condução são feitos em Desvantagem)." },
  { nome: "Saco", categoria: "item", custo: 5, descricao: "Permite carregar até 5 outros itens." },
  { nome: "Tomo", categoria: "item", custo: 100, descricao: "Livro em branco para registro de diversas informações ou estudos." },

  // CONSUMÍVEIS (Alimentação + Recursos consumíveis da Tabela 3)
  { nome: "Ração para Viagem", categoria: "consumivel", efeitoConsumivel: "alimento", custo: 5, descricao: "1 unidade de Alimento: alimenta 1 personagem por um dia ou retira 1 marcador de Fome." },
  { nome: "Refeição Simples", categoria: "consumivel", efeitoConsumivel: "alimento", custo: 5, descricao: "1 unidade de Alimento em estalagem/taverna: alimenta por um dia ou retira 1 marcador de Fome." },
  { nome: "Refeição Suntuosa", categoria: "consumivel", efeitoConsumivel: "alimento", custo: 10, descricao: "Banquete farto que alimenta e retira 1 marcador de Fome." },
  { nome: "Água", categoria: "consumivel", efeitoConsumivel: "alimento", custo: 1, descricao: "Água potável para hidratação e sobrevivência em calor intenso." },
  { nome: "Cerveja ou Vinho", categoria: "consumivel", efeitoConsumivel: "bebida", custo: 3, descricao: "Bebida alcoólica (doses acima do valor de Corpo exigem Corpo + Sobrevivência ou Desvantagem por bebedeira)." },
  { nome: "Aguardente / Bebida Forte", categoria: "consumivel", efeitoConsumivel: "bebida", custo: 5, descricao: "Bebida forte (doses acima de Corpo exigem Corpo + Sobrevivência ou Desvantagem por bebedeira)." },
  { nome: "Ração para Animais", categoria: "consumivel", efeitoConsumivel: "alimentoAnimal", custo: 3, descricao: "Alimenta 1 animal por um dia ou retira 1 marcador de Fome do Companheiro Animal." },
  { nome: "Munição (10 disparos)", categoria: "consumivel", efeitoConsumivel: "municao", custo: 5, descricao: "Serve genericamente para qualquer arma à distância (10 ataques por unidade)." },
  { nome: "Óleo para Lanterna", categoria: "consumivel", efeitoConsumivel: "utilidade", custo: 10, descricao: "Material combustível utilizado em Lanternas." },
  { nome: "Tocha", categoria: "consumivel", efeitoConsumivel: "utilidade", custo: 2, descricao: "Ilumina ambientes escuros (sem iluminação, testes visuais sofrem Desvantagem)." }
];

/**
 * Tabela 3 — Vestuário (págs. 54 e 56)
 */
export const AEH_VESTUARIO = [
  { nome: "Botas", custo: 20, descricao: "Calçado resistente para longas jornadas e trilhas hiborianas." },
  { nome: "Calça", custo: 15, descricao: "Peça básica de vestuário." },
  { nome: "Camisa", custo: 15, descricao: "Peça básica de vestuário." },
  { nome: "Capa", custo: 15, descricao: "Capa de viagem contra vento e chuva leve." },
  { nome: "Chapéu", custo: 20, descricao: "Proteção contra sol e intempéries." },
  { nome: "Luvas", custo: 15, descricao: "Proteção simples para as mãos." },
  { nome: "Manto", custo: 20, descricao: "Manto amplo de viajante ou estudioso." },
  { nome: "Casaca", custo: 30, descricao: "Casaca robusta ou de corte urbano." },
  { nome: "Vestido", custo: 30, descricao: "Vestimenta comum ou formal." },
  { nome: "Roupas de Frio", custo: 40, descricao: "Ideal para climas frios (protege contra perda de 1 Saúde/hora em Frio Intenso — pág. 100). Preço base x2." },
  { nome: "Roupas de Qualidade", custo: 40, descricao: "Vestimenta adequada para eventos sociais e cortes. Preço base x2." },
  { nome: "Roupas Luxuosas", custo: 80, descricao: "Vestimenta refinada adequada para eventos na presença de nobres e reis. Preço base x4." },
  { nome: "Roupas de Trabalho", custo: 40, descricao: "Vestimenta resistente e adequada para todo tipo de ofício e trabalho pesado. Preço base x2." }
];

/**
 * Tabela 4 — Animais (pág. 57) — Ao adicionar à ficha do Personagem, gera automaticamente a Ficha de Companheiro Animal vinculada!
 */
export const AEH_ANIMAIS = [
  { nome: "Animal Pequeno", porte: "pequeno", custo: 5, descricao: "Pequenos animais domesticados (galinhas, galos, etc.). Saúde 4, Postura 4, Vontade 6, Dano 1." },
  { nome: "Animal Médio", porte: "medio", custo: 10, descricao: "Animais de médio porte domesticados (cães, porcos, cabras, bodes). Saúde 6, Postura 6, Vontade 6, Dano 3." },
  { nome: "Animal Grande", porte: "grande", custo: 20, descricao: "Animais de grande porte domesticados (bois, vacas, etc.). Saúde 10, Postura 10, Vontade 6, Dano 5." },
  { nome: "Animal de Companhia", porte: "pequeno", custo: 20, descricao: "Cães, gatos e aves exóticas mansos e conhecedores de pequenos truques. Saúde 4, Postura 4, Vontade 6, Dano 1." },
  { nome: "Animal de Caça", porte: "medio", custo: 25, descricao: "Cães e lobos especialistas em farejar e encontrar presas. Saúde 6, Postura 6, Vontade 6, Dano 3." },
  { nome: "Ave de Caça", porte: "pequeno", custo: 35, descricao: "Ave de rapina (falcão, águia) treinada para caçar e trazer pequenas presas ao dono. Saúde 4, Postura 4, Vontade 6, Dano 1." },
  { nome: "Camelo", porte: "grande", custo: 60, descricao: "Montaria e animal de carga afeito a climas quentes e desérticos; resiste grandes períodos sem água. Saúde 10, Postura 10, Vontade 6, Dano 5." },
  { nome: "Cavalo Normal", porte: "grande", custo: 60, descricao: "Montaria comum para viagens pelo Mundo Hiboriano. Saúde 10, Postura 10, Vontade 6, Dano 5." },
  { nome: "Cavalo de Corrida", porte: "grande", custo: 100, descricao: "Montaria veloz treinada para perseguições e grandes distâncias. Saúde 10, Postura 10, Vontade 6, Dano 5." },
  { nome: "Cavalo de Carga", porte: "grande", custo: 80, descricao: "Animal robusto para transporte de cargas pesadas e tração de carroças. Saúde 10, Postura 10, Vontade 6, Dano 5." },
  { nome: "Cavalo de Guerra", porte: "grande", custo: 150, descricao: "Montaria treinada para batalhas, investidas montadas e combate franco. Saúde 10, Postura 10, Vontade 6, Dano 5." },
  { nome: "Elefante", porte: "gigante", custo: 500, descricao: "Imensa montaria de carga e guerra de enorme força destrutiva. Saúde 12, Postura 10, Vontade 6, Dano 8." }
];
