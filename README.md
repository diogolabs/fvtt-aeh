# Aventuras na Era Hiboriana — Game System para Foundry VTT (v13 & v14)

Implementação dedicada do RPG **Aventuras na Era Hiboriana** (*101 Games*, baseado nos contos de Robert E. Howard) para **Foundry VTT v13 e v14**, utilizando `ApplicationV2`, `TypeDataModel` e visual inspirado na diagramação do livro base (pergaminho envelhecido, carmesim hiboriano, faixas negras e detalhes dourados).

## Funcionalidades Incluídas

- **Crônica de Personagem (`personagem`):**
  - Medalhões no estilo da ficha oficial: **Corpo / Saúde**, **Espírito / Postura**, **Mente / Vontade**, flanqueados pelos medidores de **Fome** (Crítico = Corpo -> Desvantagem; Máx. = Saúde) e **Loucura** (Crítico = Mente -> Desvantagem; Máx. = Vontade).
  - **Perícias modulares (`+2` ou `+4` com Qualidade Perito)** independentes de Atributo, incluindo **Feitiçaria**.
  - **Qualidades modulares** (todas as **60 Qualidades** do livro base no compêndio) com detecção automática em rolagens.
  - **Sistema completo de Feitiçaria:** conjuração integrada com cálculo de limite inicial (`Mente` ou `2× Mente`), desconto automático de **Vontade** (com suporte a *Dom Sobrenatural* e Artefatos como *Cajado Mágico* / *Anel da Serpente*), e aplicação automática de marcadores de **Fome** e **Loucura**.
  - **Combate, Armas, Armaduras, Artefatos & Alquimia:** suporte às características especiais (*Agarrar, Enredar, Retorno, Veneno, Desajeitada, Combate Corpo +1*), controle de munição (10 disparos), Danos Diversos (Tabela 7), Ofícios (Itens, Veículos, Poções, Venenos, Artefatos, Caça) e Armadilhas.
  - **Tokens, Alvo (`T`), Encontros & Overlays de Status:** marcação de alvos com preenchimento automático de Perigo/Inimigos Extras, aplicação de dano à Saúde (descontando Armadura/RD) e redução de Postura em 1 clique pelo Chat (incluindo *Ataque em Arco* multi-alvo e tokens desvinculados), **Combate Player-Facing sem iniciativa rolada** (Ordem Livre por rodada com controle *Livre / Agiu* para Heróis e selo *Reativo* para Adversários), **Reação Automática do Adversário** ao falhar no ataque, defaults automáticos de `prototypeToken` e overlays de status automáticos nos tokens.
  - **Equipamentos divididos em 4 seções:** **Consumíveis** (com botão *Usar* e remoção automática de Fome para alimentos), **Animais** (gera automaticamente uma ficha de Companheiro Animal com permissão `OWNER` para o jogador), **Vestuário** (com controle de uso) e **Itens**.
  - **Economia, Evolução & Campanha:** Moedas Iniciais (`Mente × 100`), ações hiborianas, evolução por XP (Atributo 20, Perícia 15, Qualidade 20, **Feitiço 10**), Metas, Aventuras e Passado.
- **Ficha de Companheiro Animal (`animal`):**
  - Baseada no bloco de Animais do capítulo *Adversários* (pág. 226 — portes Pequeno, Médio, Grande e Gigante), com vínculo ao Personagem dono, criação automática com ownership `OWNER` ao adicionar um animal no equipamento, controle de Fome, Descanso e botão de Ação/Ataque.
- **Ficha de Adversário (`adversario`):**
  - Bloco visual idêntico ao capítulo *Adversários* do livro, com **Perigo**, **Loucura**, **Armadura Natural**, **Fraquezas** e **Reações como Itens arrastáveis (`reacao`)** com dado configurável, faixas/valores (ex.: `1-6`, `7-10`, `1, 3, 5`), dano, descrição e botão direto no Chat exigindo o teste de Atributo/Perícia do jogador quando necessário (além de Teste de Loucura).
- **Registro Domínio de Terras (`dominio`):**
  - Ficha fiel ao *Registro Domínio de Terras*, com **arrastar e soltar fichas de Personagem** diretamente para vinculá-los como Senhores/Donos da terra (somando automaticamente o Poder de cada personagem e detectando *Senhor de Terras* / *Senhor da Guerra*), Fortificações (Tabela 6-A), Paliçada (`+50%`), todas as Melhorias da Tabela 6-B (produção diária e capacidade automática), Guarnições (15 unidades com desconto automático da Guarnição Mínima), medalhão de **Poder Total** e exportação direta para a Calculadora de Combate em Massa.
- **Oráculo, Viagens, Aventuras & Combate em Massa (`AehOracleApp`):**
  - Interação com Cenário (Tabela 15), Medidor 1D10, **Sentidos (Tab. 16)**, **Banco de Palavras (Tab. 17)**, **Frases de Conan (Tab. 14)**, **Personagens Importantes (Tab. 19)**.
  - Interação Social com controle de Postura do alvo.
  - **Viagens & Clima** (Marcha Lenta, Rápida e Forçada com custo automático de Fome/Saúde, Tabela 11 e Tabela 18 de Territórios), **Gerador de Aventuras/Masmorras (Tabelas 12-A a 12-D)** e **Tesouros (Tabela 13)**.
  - **Combate em Massa Completo (Tabelas 8, 9 e 10):** cálculo de Poder, Guarnição Mínima, Paliçada, Terreno, **Senhor da Guerra (`×1,5` / `×2,0`)**, Moral, **Duração (`1 ação / 50 Poder`)** e **rolagem automática de Perdas (Tabela 10)**.
- **10 Compêndios Autopopulados** na inicialização como GM: Perícias (13), Qualidades (60), Feitiços (50), Armas (37), Armaduras & Escudos (16), Artefatos & Alquimia (26), **Equipamentos & Consumíveis (42)**, **Vestuário (13)**, **Animais (12)** e Adversários (30).

## Instalação Online no Foundry VTT (Manifesto)

No menu **Game Systems → Install System → Manifest URL** do Foundry VTT, cole o link correspondente à sua versão:

- **Foundry VTT v14 (Release v14):**
  ```text
  https://github.com/diogolabs/fvtt-aeh/releases/download/v1.4.1-v14/system.json
  ```
- **Foundry VTT v13 (Release v13):**
  ```text
  https://github.com/diogolabs/fvtt-aeh/releases/download/v1.4.1-v13/system.json
  ```
- **Manifesto Universal (`main` — v13 e v14):**
  ```text
  https://raw.githubusercontent.com/diogolabs/fvtt-aeh/main/system.json
  ```

### Instalação Local

Copie ou crie um link simbólico da pasta `aeh` para `Data/systems/aeh` na sua instalação do Foundry VTT (v13 ou v14) e crie um mundo selecionando **Aventuras na Era Hiboriana**.
