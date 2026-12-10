# Triskel — Documento de Design

**Versão:** 1
**Status:** vigente, alinhado aos capítulos 1–9 (2026-12-08).
**O que é este documento:** a constituição do jogo — identidade, pilares, invariantes e mapa de autoridade.
**O que ele não é:** capítulo de regra nem changelog. As regras estão nos capítulos 1–8; os números, no capítulo 9.

---

## 1. Identidade

Triskel é um RPG de mesa de fantasia medieval com motor **d20 + Atributo**, três atributos, **Moral**, **RD/Esquiva** e **magia livre com custo**.

O jogo não é um cenário. É um motor para qualquer mundo de fantasia medieval — do mais baixo ao mais alto — sem virar um jogo de super-heróis. A ambição não é emular mecanicamente Forgotten Realms ou Dark Sun; é entregar os tropos clássicos (masmorras, dragões, elfos, anões, orcs, magos, profetas, reinos e guildas) com a mesma matemática em qualquer mesa.

A pergunta que o design responde: **como um grupo de aventureiros comuns resolve problemas perigosos num mundo medieval sem uma ficha de quatro páginas?**

**Não objetivos:** psionismo, defiling, listas de magia por círculo, perícias, alinhamento, nichos de super-herói, linha de aventuras e mecânicas exclusivas de cenário.

---

## 2. Pilares

| # | Pilar | Na prática | Critério |
| --- | --- | --- | --- |
| 1 | **Mesma mesa, qualquer mundo** | Classe = arquétipo, Origem = povo, Ocupação = passado. A matemática não muda com o cenário. | O mesmo personagem atravessa dois mundos trocando só nomes, deuses e mapa. |
| 2 | **Pé no chão** | A Vitalidade é diária; o que dura é o ferimento. A morte é decidida no fim do combate e o núcleo não tem ressurreição. Itens mágicos são achados de ruína e mercado negro, não mercadoria de loja. Comida, água, sono e luz contam. | Um combate ruim deixa marcas por semanas e ninguém volta de graça. |
| 3 | **Magia é risco** | Sem slots e sem magia gratuita: o jogador descreve o efeito, o Mestre fixa a CD e a falha cobra o atributo. Arcanista paga Mente; Arauto paga Moral. | Toda conjuração tem CD, teste e consequência — inclusive para quem domina a Forma. |
| 4 | **Ficha pequena** | Três atributos, nenhuma perícia, treino = Vantagem, um poço de talentos e uma tabela d20 por classe. | A ficha cabe em uma página e não ganha subsistemas com o nível. |
| 5 | **Progressão por marcos** | Dez marcos por nível, nove subidas, teto 10. Crescimento horizontal; no topo, influência. | Ninguém sobe de nível por abater monstros; o Nv 10 encerra a escala pessoal. |
| 6 | **Sem cosmologia embutida** | Deuses, reinos, ordens e nomes são reskin. O motor não depende de um mundo. | O livro é jogável sem mapa, sem panteão e sem linha do tempo. |

> Onde o sistema ainda não cumpre um pilar, isso está em **§7**. Um documento de design que esconde a distância entre discurso e regra não serve para decidir nada.

---

## 3. O motor em uma página

| Elemento | Como funciona | Onde |
| --- | --- | --- |
| **Teste** | `d20 + COR/MEN/INS` (ou `Moral`) contra uma **CD**. Igualar ou superar vence. | 1.5 |
| **CD** | Fácil 12, Normal 15, Difícil 18, Extremo 21. Abaixo de 12 é automático; acima de 21 é automático. Magia usa 8–21. | 1.5, 7.6 |
| **Vantagem** | 2d20, usa o maior (Desvantagem: o menor). Não acumula; Vantagem e Desvantagem se anulam. **Margem** = quanto passou ou faltou. | 1.1 |
| **Triunfo / Desastre** | 20 natural = sucesso + `+1` Moral + benefício negociado. 1 natural = falha + `–1` Moral + `1d20` de gravidade. | 1.7 |
| **Atributos** | COR, MEN e INS em **0–8**. Teto natural = valor máximo do dado de evolução; teto global 8. | 1.2 |
| **Evolução** | Nove rolagens (níveis 2–10). Se o dado superar o valor atual, `+1`. | 2.7, 8.4 |
| **Moral** | 0–8. Base = `(COR+MEN+INS)÷3`, mínimo 2, teto 8; Arauto `+2`. Descanso move 1 ponto para a Base. Moral 0 = Desvantagem em testes de Moral. | 1.3, 8.2 |
| **Vitalidade** | `10 + 3×COR` (+ talentos). Não há Vitalidade por nível. | 2.6 |
| **Esquiva** | Base da classe (9 Combatente/Ladino; 8 Arauto/Especialista/Arcanista) + INS + escudo − 2 por ponto de COR faltante na armadura. **Especialista:** usa **Mente** no lugar de Instinto (*Defesa Astuta*). | 2.6, 6.9 |
| **RD** | Armadura + Armadura Familiar + Origem; **teto 8**. Todo golpe que acerta causa ao menos **1** de dano. | 5.4, 6.10 |
| **Proficiência** | Treino = Vantagem; sem treino = normal. Armas: todas abertas, ataque pelo **atributo regente** escolhido pelo jogador. Só a magia pune a falta de fluência (Desvantagem). | 1.4, 4 |
| **Magia** | Sete Formas; CD 8–21; registrada = Vantagem; sem fluência na Forma = Desvantagem; falha custa 1; Desastre custa 1 + 1 Moral (Arauto: 2 Moral). | 7.2 |
| **Progressão** | Dez marcos por nível; chassi no Nv 1, talento nos Nv 4/7/10, tabela de crescimento nos Nv 2/3/5/6/8/9; máximo 10. | 8.4 |

*Este quadro é resumo. Se ele divergir do capítulo, o capítulo vence.*

---

## 4. A ficha

| Camada | O que é | O que concede | O que não concede |
| --- | --- | --- | --- |
| **Origem** | O povo, a cultura, o corpo | 1 idioma + 1 proficiência (ferramenta ou idioma) + 1–2 traços | Bônus de atributo, treino de arma, conjuração |
| **Classe** | O arquétipo, o papel no grupo | `+1` atributo, Vitalidade, dados de evolução, **chassi**, **poço de talentos** (5 de 8), **tabela de crescimento**, treinos de ferramenta, fluência em Formas, equipamento | Povo, idioma, cultura |
| **Ocupação** | O ofício, o passado | Sorteada em `1d12`; bônus **a definir** (em branco) | Bônus de ataque, treino de arma, conjuração |

**Antecedente** = Origem + Ocupação. A Classe é o arquétipo: qualquer povo pode seguir qualquer Classe.

**Criação (seis passos):** Origem → Classe → Atributos (`2, 1, 1` + `+1` da classe) → Ocupação (sorteada em `1d12`) → derivados (Vitalidade, Esquiva, Moral Base, carga) → fechamento (proficiências, **2 talentos do poço**, equipamento, idiomas).

**O que a ficha tem:** Origem, Classe, Ocupação, os três atributos com o dado de evolução, Moral atual/Base, Vitalidade, Esquiva, RD, carga, proficiências, traços, idiomas, talentos, equipamento, os 10 marcos e as magias registradas (se conjurador).

O sistema tem **6 Origens**, **5 Classes**, **12 Ocupações** e **7 Formas**.

---

## 5. Autoridade dos documentos

| Pergunta | Responde | Observação |
| --- | --- | --- |
| "O que é o jogo e o que ele não é?" | este documento | identidade e invariantes |
| "Como se joga?" | capítulos 1–8 | regra |
| "Quanto vale um talento, uma armadura, um dado?" | capítulo 9 | única autoridade numérica |
| "Como adaptar a outro mundo?" | capítulo 10 (não escrito) | ver §7 |

**Regra de ouro:** nenhum talento, armadura, dado, arma ou item novo entra sem passar pelo capítulo 9.

---

## 6. Invariantes

São as decisões que não se mexem sem refazer o jogo — e cada uma tem uma razão.

| Invariante | Por quê | Onde |
| --- | --- | --- |
| `d20 + atributo` contra CD fixa (12/15/18/21) | Um teste para tudo; a CD não sobe com o nível, então o mundo não escala junto com o personagem. | 1.5 |
| Três atributos em 0–8 | Cada um cobre um pilar de ação (corpo, cabeça, sentidos) e 8 mantém o d20 relevante. | 1.2 |
| Nenhuma perícia | Competência é Vantagem, não bônus; a ficha não cresce em listas. | 1.4, 4 |
| Moral 0–8 com Base derivada | Mede convicção, não habilidade; é o recurso que a história move, não a classe. | 1.3 |
| Vitalidade `10 + 3×COR` | Corpo, não classe: o resistente é quem investiu em COR, não quem tem o melhor dado. | 2.6 |
| Esquiva = base da classe + INS; armadura só dá RD | Agilidade e proteção são eixos separados: armadura não torna ninguém difícil de acertar, só de ferir. | 5.4, 6.9 |
| RD total ≤ 8 e dano mínimo 1 | Sem teto, RD vira imunidade; sem piso, o combate trava contra armadura alta. | 5.4, 6.10 |
| Armas abertas a todos | O ataque é `atributo regente` + talento, não permissão de classe; qualquer povo e qualquer classe empunham qualquer arma. | 1.4, 5.5 |
| Treino é Vantagem, não permissão | Sem treino = normal; treinado = Vantagem; só a magia pune com Desvantagem a falta de fluência. Nada de bônus numéricos por perícia. | 1.4, 4.1 |
| Magia é risco, CD do Mestre, custo no atributo | O efeito é negociado, não tabelado; a moeda da magia é a CD, não o slot. | 7.2 |
| Sete Formas fixas | O espaço mágico é fechado: magia nova é efeito novo, não escola nova. | 4.4, 7.3 |
| Dez marcos por nível, teto 10 | Progressão por história, não por abate; o topo é influência, não mais poder pessoal. | 8.4 |
| Capítulo 9 decide os números | Decisão de balanceamento se prova na tabela, não no olho. | 9 |

---

## 7. Decisões em aberto

O documento não finge que o sistema está fechado. O que segue **não** é invariante: são escolhas que ainda estão em cima da mesa.

### 7.1 Três decisões de identidade

| # | Decisão | Hoje | Opções | Recomendação |
| --- | --- | --- | --- | --- |
| 1 | **Existe ressurreição?** | Não há nenhuma regra. | (a) Não existe; (b) ritual raro com custo permanente; (c) item único. | (a) no núcleo; (b) em suplemento |
| 2 | **A magia custa no sucesso?** | Só a falha custa. Com Vantagem e bônus alto, a falha fica rara no Nv 10. | (a) Manter; (b) cobrar 1 no sucesso acima de certo poder; (c) limitar conjurações por cena. | (b) ou (c), com o cap. 9 refazendo a conta |
| 3 | **Existe cura de classe?** | Não. O Arauto não tem talento de cura; a Forma Carne é de qualquer conjurador. | (a) Recurso de cura para o Arauto; (b) Guardião/Clérigo em suplemento; (c) assumir que cura é poção, erva e descanso. | (a), barato |

### 7.2 Tensões de design

| Tensão | O problema | Onde |
| --- | --- | --- |
| **Domínio de classe** | O Especialista (*Conhecimento/Astúcia*) cobre um leque amplo de **Mente fora de combate** — lábia, disfarce, leitura, falsificação, mapas, venenos, medicina, história —, o que beira "perícias: sim" e esvazia a Vantagem situacional da Ocupação. A escolha entre os dois campos separa os pacotes, mas cada um continua largo. O Ladino foi reduzido a uma lista nomeada de ladinagem (*Domínio da Ladinagem*). | 3.2, 3.3, 1.4 |
| **Orçamento das Origens** | Não há moeda comum: o Fomoriano tem RD 1 permanente; o Humano, duas proficiências que quase nunca rolam. | 2.2 |
| **Raridade dos itens** | O pilar diz "itens raros"; o cap. 7 lista itens de raridade **Comum**. | 7.9, §2 |
| **Nomes** | "Combatente" e "Especialista" são genéricos; **Arauto** substituiu "Druida" para nomear o híbrido de fé, e "Fomoriano" e "Shide" são os últimos nomes de cenário no núcleo. | 2.2, 3 |

### 7.3 Dívidas de regra

| Tema | O que falta | Onde |
| --- | --- | --- |
| **Desastre** | Duas definições: `1` natural (1.7, 6.10) x `1` natural **ou** margem ≥ 8 (7.2). | 1.7, 6.10, 7.2 |
| **Confuso / Adormecido** | São usados em magia e não estão definidos entre as condições. | 6.13, 7.6, 7.7 |
| **Idiomas** | São concedidos e nenhuma regra diz quando importam. | 2.2, 4 |
| **Foco arcano** | O Arauto não conjura sem amuleto; o Arcanista não tem regra equivalente para o grimório. | 3.4, 3.5 |
| **Halfling** | "Pequeno" proíbe armas de duas mãos, e todas as armas de projétil são de duas mãos. | 2.2, 5.5 |
| **Bestiário** | A fórmula `10 + 3×COR` não reproduz a Abominação (Vit 44 exigiria COR acima de 11). | 8.5 |
| **Moral Base** | Bênção soma `+1` permanente e a ficha deixa de fechar com a fórmula. | 3.5 |
| **Regras duplicadas** | 1.3/8.2 (Moral) e 2.7/8.4 (subida de nível): duas fontes para a mesma regra. | 1.3, 2.7, 8.2, 8.4 |
| **CD 8 de magia** | Conflita com o sucesso automático abaixo de 12; hoje resolvido por nota de rodapé. | 1.5, 7.6 |
| **Antecedentes** | Bônus de Origem e Ocupação não fechados; a Ocupação é sorteada e a tabela do cap. 2 é provisória. | 1.4, 2.2, 2.5 |
| **Categorias de arma** | Deixaram de existir; a Especialização passou a ser por tipo (Corte/Perfuração/Contusão) e o cap. 9 ainda não refez a conta. | 3, 5.5, 9 |

---

## 8. Mapa dos capítulos

| Cap. | Título | O que é | Estado |
| --- | --- | --- | --- |
| 0 | Documento de Design | este documento | vigente |
| 1 | Básico | resolução, atributos, Moral, proficiência, testes, salvaguardas, Triunfo/Desastre | vigente |
| 2 | Criando um Personagem | Origem, Classe, Atributos, Ocupação, derivados, evolução, exemplo | vigente |
| 3 | Classes | as cinco classes, talentos e tabelas d20 | vigente |
| 4 | Proficiências e Antecedentes | treino, armas por atributo regente, ferramentas, Formas e Antecedentes | vigente |
| 5 | Equipamento | carga, itens, armaduras, armas, venenos, suprimentos | vigente |
| 6 | Combate | rodadas, iniciativa, reação, manobras, ferimentos, descanso, condições | vigente |
| 7 | Magia | conjuração, Formas, rituais, CDs, itens, zonas instáveis | vigente |
| 8 | O Ritmo da Aventura | exploração, Moral, sorte, progressão, Mestre, bestiário | vigente |
| 9 | Tabelas de Evolução e Balanceamento | evolução, grades, classes, derivados, registro de decisões | vigente — autoridade numérica |
| 10 | Guia de Cenários | reskin, dials e glossário | **não escrito** |

---

## 9. Fora do núcleo

- **Fomoriano e Shide** deixaram de ser classes; são Origens. Os chassis de bárbaro e gish rúnico ficam para suplemento (**Bárbaro** e **Feiticeiro Rúnico**).
- **Magia rúnica** do Shide: suplemento.
- **Clérigo, Bárbaro e Feiticeiro** como classes: suplemento, não núcleo.
- **Lore de cenário específico**: deuses, reinos e história ficam fora do núcleo.
- **Psionismo e defiling**: nunca no núcleo — no máximo, reskin de Formas e consequência narrativa.

---

*Fim do documento. As regras vivem nos capítulos; este documento diz por que elas são assim.*
