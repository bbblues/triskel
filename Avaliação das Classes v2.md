# Avaliação das Classes — v2

**Versão:** 2 — jogabilidade
**Status:** documento de trabalho. **Não é regra** — mas o Capítulo 3 já incorporou as duas mudanças que esta avaliação recomendava: o *Estilo de Vanguarda* do Combatente e a virada do Especialista para o Astuto.
**Relação com os outros documentos:** complementa a [Análise de Classes e Balanceamento](Análise%20de%20Classes%20e%20Balanceamento.md) (o diagnóstico `D1`–`D14`) e a [Proposta de Talentos e Classes](Proposta%20de%20Talentos%20e%20Classes.md) (chassi × talento). A v1 perguntou *"a conta fecha?"*; esta pergunta *"a classe é gostosa de jogar?"*.
**Números:** [`_sim_classes_v2.js`](_sim_classes_v2.js) — o capítulo 9 continua sendo a autoridade numérica; este script só calcula o que a avaliação precisava e o capítulo não mede.

> **Nota de leitura.** A v1 foi escrita **antes** da fusão dos talentos de classe nas tabelas d20 (`8789e3f`). Onde ela fala em "Talento de Classe" (10–15% da tabela) ou em "75% numérico" no Combatente, o capítulo já mudou. Os números desta v2 são do capítulo atual; os da v1 ficam como registro do estado anterior.
>
> **Nota de atualização (2026-12-09):** o Capítulo 3 foi reescrito com **chassi + poço de 8 talentos (escolhe 5) + tabela de crescimento de 6 rolagens**. As seções 2 (Combatente) e 4 (Especialista) abaixo descrevem o diagnóstico que levou a essa estrutura; onde citam a tabela antiga, o capítulo atual já não a usa. Três regras mudaram depois desta avaliação: o `+1` do Combatente passou a ser **fixo em Corpo** (o build "Agilidade pura (+1 INS)" não existe mais; o equivalente é trocar os dados em todos os níveis, `COR 6,50 / INS 7,82`), a **interposição** deixou de ser regra geral — é chassi do Combatente e do Arauto — e o **escudo pesado** passou a exigir **Corpo 4**.
>
> **Nota de atualização (2026-12-10):** o Capítulo 3 fechou a *Defesa Astuta* na **opção A** — **Mente no lugar de Instinto**, sem o "maior entre" — e deu ao Especialista a *Armas de Mente* (`+1` de ataque com desarmado, adaga, cajado, sabre e espada curta; desarmado `1d6`); o Domínio virou uma escolha entre **Conhecimento** e **Astúcia**. A seção 4 abaixo mantém o diagnóstico e a tabela de 4.5 como registro: a Esquiva 17 e o eHP 3,89 continuam válidos; com o `+1` de ataque, o DPS sobe de ~8,3 para ~8,9.

---

## 0. O teste de cinco perguntas

Toda classe deste sistema tem que passar por cinco perguntas. Elas não substituem a planilha — são o que a planilha não vê.

| # | Pergunta | O que reprova |
| :---: | --- | --- |
| 1 | **Fantasia** — dá para descrever o personagem em uma frase que não seja "um X pior"? | O arquétipo não existe fora da ficha |
| 2 | **Decisão** — existe uma escolha, no turno ou na cena, que **só** essa classe toma? | O turno é sempre "ataco" |
| 3 | **Nicho** — o que ela faz que ninguém mais faz? | Outra classe faz melhor, ou faz igual |
| 4 | **Participação** — ela joga nos três pilares (combate, exploração, social)? | Só existe no combate — ou só fora dele |
| 5 | **Curva** — a subida de nível **abre** alguma coisa? | A progressão é só `+1` |

O placar abaixo é opinião fundamentada, não cálculo. A nota de diversão é a pergunta "eu jogaria uma campanha inteira com ela?".

| Classe | Fantasia | Decisão | Nicho | Participação | Curva | **Diversão** |
| --- | :---: | :---: | :---: | :---: | :---: | :---: |
| **Combatente** | ✓ | ✗ → ✓¹ | ✓ | ✓ | ~ | **3/5 → 4/5** |
| **Ladino** | ✓ | ✓ | ✓ | ✓ | ~ | **4/5** |
| **Especialista** | ~ | ✗ | ✗ | ~ | ~ | **2/5 → 3,5/5²** |
| **Arcanista** | ✓ | ✓ | ✓ | ✓ | ✓ | **4,5/5** |
| **Arauto** | ✓ | ~ | ~ | ✓ | ~ | **3,5/5** |

¹ com o *Estilo de Vanguarda* (3.1, já no capítulo).
² com a virada para "astuto" proposta na §4 — a maior mudança deste documento.

**A leitura do quadro:** não há classe ruim. Há **duas classes sem decisão** (Combatente e Especialista), **uma com decisão mas economia frágil** (Arauto) e **uma resolvida mas dependente da mesa** (Ladino). O Arcanista é a única que passa nas cinco — e paga com a fragilidade que a v1 já mediu.

---

## 1. O que mudou desde a v1 (e por que a v1 envelheceu em dois pontos)

| Mudança | Commit | O que resolveu | O que criou |
| --- | --- | --- | --- |
| Talentos de classe **fundidos nas tabelas d20** | `8789e3f` | Acabou o "bilhete de loteria" do *Talento de Classe* (`D3`): não existe mais entrada que sorteia "escolha um talento" | **Nenhuma classe escolhe nada na subida de nível.** A tabela virou 100% sorteada |
| O Arcanista deixou de oferecer "Armas Leves" em *Nova Proficiência* | `8789e3f` | O trap de `D7` (arma pior que a adaga) sumiu | A entrada 10–11 continua fraca para quem quer magia, não ferramenta |
| O Combatente ganhou *Com Tudo*, *Intimidar*, *Comandante de Campo* e *Eficiente* na tabela | `8789e3f` | A tabela não é mais 75% `+1`; hoje é ~70% | Ainda não há **escolha**; e o build dominante (`D8`) continua |

Consequência para esta avaliação: **a falta de escolha ficou pior, não melhor.** Antes, 10–15% da tabela sorteava uma escolha; hoje, 0% escolhe. O problema de identidade que a v1 atacava com o poço de talentos continua inteiro — só mudou de forma. As correções estruturais da v1 (chassi + 5 talentos + 6 rolagens) seguem sendo o conserto de fundo; esta v2 não as repete, e sim mostra **quais classes não podem esperar por elas**.

---

## 2. Combatente — o vanguardista que só tinha um caminho

### 2.1 O que está certo (e é muito)

- **O melhor chassi de combate do jogo, sem discussão:** base de Esquiva 9, escudo pesado (`+2`), *Armadura Familiar* (`+1 RD` e ignora 1 de exigência), `1d12++` em Corpo, *Proteger*, *Ambidestria*.
- **O dano:** duas armas de uma mão com *Ambidestria* entregam **11,9 por rodada** no Nv 10 — ~26% acima do melhor build de duas mãos (v1, `D8`). O Combatente não é o tanque que dá apoio: é quem decide a luta.
- **A resistência:** 34 de Vitalidade, RD 6, 6,3 rodadas de exposição ao chefe. É ~1,7× o eHP do Ladino e ~2,6× o do Arcanista.
- **A fantasia funciona:** "vanguarda" é a coisa mais fácil de vender no jogo. Qualquer jogador novo entende o Combatente em uma frase.

### 2.2 O que está errado

- **Instinto era uma promessa que o dado não pagava.** *Versatilidade Marcial* permite usar Instinto em qualquer arma corpo a corpo — mas o dado de Instinto é `1d8` e o de Corpo é `1d12++`. O Instinto termina em **5,90** contra **7,97** de Corpo. Ou seja: a classe *anuncia* um espadachim e *entrega* um tanque. O jogador que quer jogar de Instinto não tem como investir nele.
- **O build dominante apaga a tabela de armas.** Duas machadinhas `1d8` com *Ambidestria* batem a alabarda, o malho e o montante. A escolha de arma — que o Capítulo 5 abre para todo mundo — deixa de importar para a única classe que deveria vivê-la.
- **A subida de nível não decide nada.** Seis entradas somam número (Vigor, Esp. Dano, Esp. Ataque, Treino, Golpe Poderoso, Eficiente = 70%) e as outras quatro são situacionais ou ativas; nenhuma é escolhida. Dois Combatentes que sobem dez níveis lado a lado terminam diferentes por sorte, não por build.
- **A tabela tem uma armadilha:** *Segundo Fôlego* (`1d6` PV por uma **ação**, 1×/descanso) vale ~3,5 de cura contra ~12 de dano que a ação teria causado. É pior que não usar (`D7`).

### 2.3 A inversão — *Estilo de Vanguarda* (já no Capítulo 3)

Era o pedido central, e é a mudança certa: **o Combatente precisa poder ser de Instinto sem deixar de ser Combatente.**

> **Estilo de Vanguarda.** Corpo evolui com `1d12++` e Instinto com `1d8`. **A cada nível, antes de rolar a evolução, você escolhe qual dos dois recebe o dado maior** — a troca vale só para aquele nível, pode mudar em cada subida e **não move o `+1` de atributo da classe**, escolhido na criação. O teto natural dos dois é 8, então a troca não muda teto nenhum.

*Refinamento:* a versão anterior travava o estilo no Nv 1 (*Peso* / *Agilidade*) **e** permitia inverter a cada nível. Como a evolução só começa no Nv 2, a escolha inicial era decorativa — foi removida e sobrou só a decisão por nível. Os números não mudam: os *builds* abaixo passam a ser **políticas fixas** (sempre Corpo, sempre invertido), não escolhas de criação.

**O que ela entrega, em três builds de Nv 10** (inteiros, sem talentos, escudo pesado, contra o chefe `+8 / 15`):

| Build | COR | INS | Vitalidade | Esquiva | RD | Dano/rodada | eHP | DPS (2 armas) |
| --- | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: |
| **Peso** | 8 | 6 | 34 | 17 | 6 | 5,40 | **6,30** | 11,90 |
| **Agilidade pura** (+1 INS) | 6 | 8 | 28 | 19 | 5 | 5,00 | **5,60** | 11,90 |
| **Espadachim** (+1 COR, dados invertidos) | 7 | 8 | 31 | 19 | 6 | 4,50 | **6,89** | 11,90 |
| **Adaptativo** (COR 8 / INS 7) | 8 | 7 | 34 | 18 | 6 | 4,95 | **6,87** | 11,90 |

**Leitura honesta do quadro:**

1. **A promessa está cumprida.** O build de Instinto ataca tão bem quanto o de Corpo (11,9), tem a **melhor Esquiva do jogo** (19) e é o único Combatente que também é bom em furtividade, percepção e iniciativa. Ele paga com 6 de Vitalidade e 1 de RD. É uma troca, não um upgrade.
2. **O "invertido puro" é o mais fraco dos três** — e isso é um problema de desenho, não de conta. Ele perde o limiar de armadura: a RD 4 exige Corpo 7, e a *Armadura Familiar* ignora 1 ponto — logo o requisito cai para **6**. O valor esperado de Corpo do build invertido é **5,90**, e a distribuição importa: em **~68%** das fichas o Corpo chega a 6 e o RD sobe para 5; em **~32%** fica abaixo e o build perde 1 de RD. Média não é ficha. O otimizador vai preferir o **Espadachim** (o `+1` em Corpo cruza o limiar e o `1d12++` em Instinto continua levando o Instinto a 8). Com a troca **por nível**, porém, esse piso deixa de ser armadilha: o jogador leva o Instinto a 8 com o `1d12++` e depois devolve o dado maior ao Corpo — o total do par sobe para **14,95** (Capítulo 9, §4).
3. **O ganho de flexibilidade é real e mensurável.** A troca por nível permite dar o `1d12++` ao atributo que ainda pode subir. O total `COR + INS` sai de **13,87** (build fixo) para **14,70** (equilibrando os níveis) e até **14,95** no teto da programação dinâmica — **+0,8 a +1,1 de atributo**. Não é "dado extra": é usar melhor o mesmo dado.
4. **Isso não estoura a cota.** O total da classe vai de **17,83** (hoje) para **18,3–18,9**, dentro da faixa que as outras já ocupam (Arauto 18,30; Especialista 19,77; Ladino 19,94). O Combatente estava **um ponto abaixo** da cota; a inversão paga essa conta. Se a cota 19 da v1 for adotada, **não some as duas** — o `low` de Mente já é o preço.

**A decisão que sobra:** a troca por nível é mais divertida (o jogador decide), mas custa ~+1 ponto de atributo no total. A alternativa conservadora é **fixar a distribuição na criação** (sempre Corpo ou sempre invertido): zero ganho, troca pura, e ninguém otimiza. **Recomendo manter como está** (por nível), porque o ganho cai dentro da faixa existente e a decisão é justamente o que a classe não tinha. E a decisão é generosa: equilibrar rende **14,70** e focar o dado maior no atributo que já está à frente rende **14,95** — 0,25 de diferença.

### 2.4 O segundo ajuste (opcional): uma porta que não seja número

Mesmo com a inversão, a tabela do Combatente continua sendo a mais numérica do jogo. Uma correção barata, que dá à classe uma decisão tática que só ela toma:

> **Mestre de Manobras.** Você não sofre a Desvantagem da manobra **Desarmar** e pode usar Corpo ou Instinto no teste. Uma vez por combate, ao desarmar, a arma do oponente voa para **Próximo** em vez de cair **Perto**.

Isso custa uma linha no Capítulo 6, não mexe em dano e transforma "ataco" em "desarmo o capitão da guarda e o grupo passa". O conserto estrutural (poço de talentos) continua sendo o certo, mas não precisa vir antes.

### 2.5 Veredito

**O Combatente é a classe mais forte do jogo e a mais previsível de subir.** A inversão resolve a previsibilidade no eixo que importava (Instinto); a tabela e o build dominante de duas armas continuam sendo os dois defeitos reais. **Não mexeria** no chassi de dano, no escudo, na armadura ou em *Proteger* — o problema nunca foi poder.

---

## 3. Ladino — resolvido no conceito, dependente na mesa

### 3.1 O que está certo

- **A fantasia é a mais nítida do jogo:** "especialista em ladinagem e uma espécie de assassino". Não precisa de parágrafo.
- **O chassi é o melhor fora de combate:** base 9 + Instinto `1d12++` (17,97 de Esquiva), *Domínio do Instinto* (Vantagem em todo Instinto fora de combate), Ladinagem e Armadilhas.
- **O laço de combate é bom:** flanquear + *Oportunista* (dano com Vantagem) + *Assassino Silencioso* + veneno. É o único que faz "precisão" de verdade.
- **A progressão abre coisas:** Mobilidade, Veneno Rápido, Dano de Precisão, Recarga Rápida. É a tabela com mais decisões táticas depois do Arcanista.

> **Nota sobre a inversão do Combatente.** Com o *Estilo de Vanguarda*, o Combatente de Agilidade chega a **Esquiva 19** (base 9 + Instinto 8 + escudo pesado 2), um ponto acima do Ladino (18). O Ladino continua com o melhor **pacote** de furtividade, precisão e mobilidade, mas deixa de ter o título isolado de "mais difícil de acertar" — consequência aceitável da troca: o Combatente paga com 6 de Vitalidade e 1 de RD.

### 3.2 O que está errado

- **O laço depende dos outros.** Flanquear exige um aliado engajado; *Assassino Silencioso* exige "oponente surpreso", que é uma decisão do Mestre; veneno exige preparo e descanso. A classe **explora** condições que ela não **produz**. Numa mesa em que o Mestre não entrega surpresa, metade da fantasia não acontece.
- **A tabela gasta 25% em Vigor** (1–3 e 14–15, duas entradas idênticas) e entrega ~6,75 de Vitalidade na campanha. É a maior fatia de identidade da classe no efeito mais chato (`D6`).
- **A precisão é tributada duas vezes.** A perfuração sofre a RD **na jogada de ataque** e **de novo no dano** (5.5). *Finesse* só devolve 1 ponto da penalidade de ataque. Resultado: o Ladino é a **pior** classe contra um cavaleiro de armadura — o inverso do arquétipo (`D9`).
- ***Assassino Silencioso* é "win more":** quando o Mestre já deu a surpresa, o combate provavelmente já está ganho; quando não deu, o talento não existe.
- ***Domínio do Instinto* é Vantagem num pilar inteiro** (`D10`): vale ~3,3 de atributo e apaga a Vantagem situacional da Origem/Ocupação. É o talento mais forte do jogo no Nv 1.

### 3.3 O polimento (três linhas, não um redesenho)

O Ladino não precisa da virada do Especialista. Precisa de três arestas removidas:

| Aresta | Conserto |
| --- | --- |
| **Perfuração** | Aplicar o conserto da v1: perfuração **ignora 1 de RD** e **não** sofre penalidade de ataque. Com isso, *Finesse* passa a ser "ignora 2" e o Ladino vira o que deveria ser: o melhor contra armadura, não o pior |
| **Vigor duplicado** | Trocar a entrada 14–15 por **Golpe Baixo**: `1×`/combate, ao acertar, o alvo fica **Caído** ou **Envenenado** (salvaguarda de Corpo CD 14). É a condição que o Ladino produz sozinho — e o *Oportunista* passa a ter alvo |
| ***Assassino Silencioso*** | Trocar "oponente surpreso" por **"oponente que ainda não agiu neste combate"**. Deixa de depender do Mestre e vira a abertura natural do primeiro turno |

**Veredito:** é a classe mais saudável do jogo e a que eu **não redesenaria**. Os três consertos acima são de uma linha cada; os dois primeiros já estão na v1, o terceiro é novo.

---

## 4. Especialista — de estudioso a astuto (a virada)

### 4.1 O diagnóstico: por que ele parece um estudioso

O problema não é falta de poder. É que **a soma das features conta outra história**:

| Feature atual | O que ela diz | Onde ela pesa |
| --- | --- | --- |
| *Domínio da Mente* (Vantagem em **toda** Mente fora de combate) | "eu sei das coisas" | Investigação, conhecimento, medicina, reparos — **erudição** |
| *Organizado* (+4 espaços de carga) | "eu carrego o equipamento do grupo" | **Intendente** |
| *Alquimista de Campo* (Vantagem na extração) | "eu preparo reagentes" | **Boticário** |
| *Golpe de Estudo* (contra-ataque quando o inimigo erra) | "eu reajo" | Combate, mas **reativo** |
| *Olho Tático* (ação para dar Vantagem a um aliado) | "eu apoio" | **Suporte** |

Três de cinco são erudição, intendência ou boticário; as outras duas são reativas (uma gasta a reação, a outra a ação) e nenhuma é uma **ofensiva**. A tabela piora: *Médico de Guerra*, *Dose Dupla* e *Plano de Contingência* somam **25% de apoio**. O resultado é um personagem que **sabe** e **ajuda**, mas não tem uma coisa que só ele faz **na luta**. E "estudioso" já é o Arcanista — com grimório, Formas e o Primor, que é uma identidade de estudo muito melhor.

### 4.2 O pedido do autor, em uma frase

> "O combate dele se baseia na astúcia. Ele pode ter muitas proficiências de Mente; usar Mente para atacar com armas que normalmente não são; ser um patife das ruas, um pirata, um golpista. Como é astuto, tem mais Esquiva — e os jogos mentais podem fazer dele um bom combatente."

Isso é uma classe inteira, e ela é coerente: **o único não-conjurador que luta com Mente.** O Arcanista usa Mente para *magia*; o Ladino usa Instinto para *precisão*; o Combatente usa Corpo/Instinto para *força*. Ninguém usa Mente para *luta* — esse é o nicho vago.

### 4.3 A virada: **o Astuto**

> **Nome.** "Especialista" é genérico e hoje promete erudição. Se quiser marcar a virada, **Astuto** é o nome que o conceito pede. Não é obrigatório para a mecânica; o capítulo pode manter "Especialista" e mudar só o subtítulo. Fica como decisão sua (§9).

**A coisa que só ele faz:** *vence a luta lendo o adversário, não batendo mais forte.* Mente vira ataque, defesa e lábia. O preço é o corpo: sem armadura acima de RD 3, sem magia, sem o dano do Combatente.

**Chassi mínimo (troca duas features, não reescreve a classe):**

| Nova feature | Regra | Substitui |
| --- | --- | --- |
| **Astúcia** | Vantagem em testes de **Mente fora de combate** — mas a lista de exemplos muda de erudição para **malícia**: lábia e blefe, disfarce, jogo e aposta, mercado negro e suborno, leitura de pessoas, falsificação, mapas e rotas, venenos e doses | *Domínio da Mente* (mesma regra, outro sabor) |
| **Mente Afiada** | Você pode usar **Mente** como atributo regente de **qualquer arma de uma mão** (o dano soma Mente). Com armas de duas mãos, pode usar Mente, mas o ataque é feito com **Desvantagem** | *Organizado* (+4 espaços) |
| **Defesa Astuta** | Sua Esquiva usa **o maior entre Instinto e Mente** (em vez de só Instinto), desde que você **possa ver** o atacante. Contra surpresa, área ou ataque pelas costas, vale a fórmula normal | *Alquimista de Campo* |
| **Golpe de Estudo** (mantida) | Reação a um erro corpo a corpo: contra-ataca com Mente. Atualizar a lista de armas para "qualquer arma de uma mão" | — |
| **Olho Tático** (mantida) | Ação: um aliado que possa ouvir você tem Vantagem no próximo ataque contra um alvo que você vê | — |
| **Ferramentas** (mantidas) | Alquimia, Medicina Avançada e Reparos. São o lado prático do patife (veneno, curativo, reparo), não a identidade | — |

**O que sai:** *Organizado* e *Alquimista de Campo*. São exatamente as duas features de intendente/boticário que faziam o personagem parecer um estudioso. A proficiência em Alquimia continua (o pirata ainda prepara veneno), só perde a Vantagem automática na extração — que pode voltar como talento, se o jogador quiser o build de boticário.

**A tabela:** trocar as duas entradas de apoio por duas de astúcia em combate.

| Entrada atual | Trocar por | Regra |
| --- | --- | --- |
| *Médico de Guerra* (15–16) | **Provocar** | Ação; teste oposto de **Mente** contra **Moral** (ou Mente) de um oponente que possa ouvir e entender você. Sucesso: até o fim do seu próximo turno, ele tem **Desvantagem em ataques contra outros** e, se puder, escolhe você como alvo |
| *Dose Dupla* (17–18) | **Improviso** | `1×`/combate, ação: arremessa um frasco ou objeto — `2d6` em área **ou** nuvem que impõe Desvantagem por 2 rodadas |

*Médico de Guerra* e *Dose Dupla* podem voltar como talentos escolhidos (v1), para quem quiser o build de apoio. O que não pode é o **sorteio** entregar apoio a quem quer jogar de astuto.

### 4.4 O laço de combate (o que o jogador faz na mesa)

1. **Rodada 1 — Provocar.** O brutamontes avança no Astuto em vez de no Arcanista. O grupo respira.
2. **O inimigo ataca e erra** (Esquiva 17: o chefe acerta 60%, erra 40%). **Golpe de Estudo:** contra-ataque com Mente.
3. **Rodada 2 — ataca** com Mente na machadinha `1d8` (ou no que a mesa permitir) e **continua punindo** os erros.
4. **Quando o grupo precisa**, gasta a ação em *Olho Tático* ou *Improviso*; quando precisa de lábia, a *Astúcia* resolve fora do combate.

É um ciclo próprio: **provoca → lê → pune**. Nenhuma outra classe faz isso. E é o único ciclo do jogo em que a **defesa gera dano**.

### 4.5 Os números da virada

| Regra de Esquiva | Esquiva | Acerto do chefe | Dano/rodada | eHP | DPS (ataque + contra-ataque) |
| --- | :---: | :---: | :---: | :---: | :---: |
| **Hoje:** `8 + INS + escudo` | 15 | 70% | 8,40 | **3,33** | 7,73 |
| **A — Mente no lugar de INS** | 17 | 60% | 7,20 | **3,89** | 8,33 |
| **B — `8 + INS + 1` de Leitura** | 16 | 65% | 7,80 | 3,59 | 8,03 |

*Nv 10, Mente 8, um ataque `1d8 + Mente`, contra Esquiva 15 / RD 3. O DPS soma o contra-ataque de *Golpe de Estudo* na taxa de erro do inimigo. Sem *Provocar*, o contra-ataque só acontece quando o inimigo escolhe o Astuto — por isso os dois andam juntos.*

- **A é a recomendada.** Coloca a classe na **faixa alta de Esquiva** (17: empata com o Combatente de Peso e fica atrás do Ladino, 18, e do Combatente de Agilidade, 19) sem passar o Combatente no eHP, e dá sentido mecânico à frase "astuto tem mais esquiva".
- **B é mais barata e mais fraca** (16; eHP 3,59). Serve se você quiser preservar o Instinto como eixo principal.
- **C — só contra o alvo estudado** (usar a ação para analisar e ganhar +2): é a mais "tática", mas cobra uma ação por combate e devolve menos que A. **Não recomendo.**
- **Com a cota 19 da v1** (Corpo `mid` → `mid-low`, Vitalidade 25), o eHP da opção A cai para **3,47** — na faixa do Ladino. É o preço justo se você normalizar os atributos.
- **DPS efetivo ~8,3:** abaixo do Combatente (11,9), na altura do Ladino (8,9). O Astuto não é o dano — é o controle e a lábia. Está certo assim.

### 4.6 O que ele perde, o que ele mantém, o que o Arcanista herda

- **Perde:** a pose de estudioso (Organizado, Alquimista de Campo) e o apoio *garantido* pela tabela. Continua podendo apoiar por talento.
- **Mantém:** as três ferramentas, a Medicina, a Alquimia, os venenos, a lábia. O patife das ruas, o pirata e o golpista continuam no pacote.
- **O Arcanista herda:** a erudição, o grimório, o estudo, o conhecimento. É o estudioso do jogo — e o Especialista deixa de competir com ele por esse espaço.

**Fronteira com o Ladino:** o Ladino é **Instinto** (furtividade, armadilhas, assassinato); o Astuto é **Mente** (lábia, disfarce, veneno, leitura). Um entra pela janela, o outro pela porta da frente com uma história convincente. **Fronteira com o Arcanista:** magia vs. malícia. **Fronteira com o Combatente:** força vs. cabeça.

### 4.7 As três decisões que a virada abre

1. **Esquiva:** A (Mente no lugar de Instinto, recomendada), B (+1) ou C (só contra o estudado)?
2. **Cota:** manter Corpo `mid` (eHP 3,9) ou cortar para `mid-low` (3,5, cota 19)?
3. **Astúcia ampla:** manter "Vantagem em toda Mente" (simples, entrega as "muitas proficiências" que você pediu, mas vale ~3,3 e é o talento mais forte do jogo) ou encolher para uma lista de 6–8 situações nomeadas (`D10`)?

**Veredito:** é a classe que mais muda e a que mais precisa. O conceito atual não é ruim — é **de outra classe**. A virada não inventa um subsistema: usa as regras que já existem (atributo regente, Vantagem, reação, teste oposto) e troca o eixo de Corpo/Instinto para Mente. É a maior vitória de jogabilidade deste documento.

---

## 5. Arcanista — o estudioso, e ele está certo

### 5.1 O que está certo

- **É o melhor sistema de magia do jogo:** sem slots, CD negociada, custo no atributo, risco real. A conjuração em quatro passos resolve "lista de magias" sem criar outra lista.
- **A progressão é a que mais abre opção:** *Nova Magia* (20%), *Primor* (25%) e *Nova Proficiência* (10%) — 55% da tabela é escolha de Forma, magia ou ferramenta.
- **A fantasia é a mais clara do lado mágico:** "eu forcei a magia a obedecer". O grimório, o Primor e a Recuperação Rápida contam essa história sozinhos.

### 5.2 O que está errado

- **A fragilidade não tem ferramenta.** 2,4 de eHP; sob foco de três brutos, cai em **0,8 rodada**. Não é "conjurador frágil", é "conjurador que não joga o segundo turno" (`D4`).
- **A entrada 10–11 (*Nova Proficiência*) é fraca para a classe.** Ferramenta técnica ou idioma não é o que um Arcanista quer na subida de nível; ele quer magia ou Forma.
- **O Nv 1 é assimétrico:** dois talentos reais (*Grimório*, *Aprendizado*) contra seis do Combatente. É a desvantagem permanente do `D1` — e ela não fecha nunca, porque todo nível dá a mesma coisa para todos.
- **A tabela não escolhe nada** (como todas, pós-fusão). No caso dele, o dano é menor porque *Primor* e *Nova Magia* já são "escolha dentro da entrada".

### 5.3 O conserto (dois botões, sem tocar na magia)

| Conserto | Regra | Custo |
| --- | --- | --- |
| **Véu Arcano** (chassi) | **Reação**, `1×`/combate, gasta **1 Moral**: ganha `+3` Esquiva **e** `+3` RD contra um ataque que o alveja | Uma feature de chassi; resolve o "morri antes de agir" sem inflar o eHP médio |
| **Foco Menor** (substitui 10–11) | `1×`/descanso, reduz em 2 a CD de uma conjuração | Uma entrada de tabela; devolve à classe uma escolha de magia |

**O que não mexeria:** o custo em Mente, o Primor até `+3`, a Recuperação Rápida, a CD negociada. O Arcanista é a classe mais bem resolvida do jogo em conceito; o problema é sobreviver ao primeiro turno, não a magia.

**Veredito:** **4,5/5.** Se o Véu Arcano entrar, é a classe mais divertida do livro — e a única em que o jogador negocia o próprio risco.

---

## 6. Arauto — o híbrido está certo; a economia não

### 6.1 O que está certo

- **O contrato é explícito e coerente:** abaixo do Combatente no combate, abaixo do Arcanista na magia, com a **maior Moral Base do jogo** (`+2`), escudo pesado e `+4` de Vigor na tabela. É o meio-termo de verdade, não um "pior que os dois".
- **A magia pela Moral** é a melhor ideia de identidade do lado mágico: o recurso que ele gasta é o mesmo que resiste ao medo e move a sorte. Cada conjuração é uma aposta existencial.
- **A tabela é equilibrada:** 35% magia, 30% combate, 15% exclusivos, 20% geral.

### 6.2 O que está errado

- **A economia da Moral é assimétrica e depende do Mestre.** O Arcanista recupera **toda** a Mente em 8 h; o Arauto move **1 ponto** por descanso em direção à Base, e o resto é "atos de devoção, a critério do Mestre". O conjurador que paga Moral tem recuperação **~8× menor** e ainda entrega ao Mestre uma decisão que deveria ser do jogador (`D12`).
- ***Bênção* está morta.** A Moral Base do Arauto já bate no teto 8 por volta do Nv 8–10 pela fórmula com `+2`; `+1` para uma estatística que ia chegar ao 8 sozinha não é talento (`D7`).
- ***Voz da Terra* é nicho** (Vantagem com animais) numa tabela que precisa de coisas que o jogador queira rolar.
- **O lado marcial não tem assinatura.** O Arauto luta bem, mas não tem um "golpe de fé" — o Combatente tem *Proteger* e *Com Tudo*, o Ladino tem *Assassino*, o Astuto teria *Provocar*. O Arauto tem *Especialização em Ataque*, que é `+1`.

### 6.3 O conserto (a economia primeiro)

| Conserto | Regra | Resolve |
| --- | --- | --- |
| **Ritual de Devoção** (chassi) | 10 minutos de ritual, até **3×/dia**: recupera **1 Moral** até a Moral Base | A recuperação deixa de depender da permissão do Mestre; o jogador controla o recurso |
| ***Bênção*** (17) | `+1` Moral Base **e o teto de Moral sobe para 9** (máx. 10) | Deixa de ser morta — e é a única coisa no jogo que aumenta o teto de Moral |
| **Pele de Casca** (chassi) | **Reação**, `1×`/combate, gasta **1 Moral**: `+3 RD` por 1 rodada | Dá ao híbrido o botão de sobrevivência que o Combatente tem de graça |
| ***Voz da Terra*** → **Presságio** | `1×`/dia: uma pergunta ao Mestre sobre o futuro próximo, respondida com um indício | Troca um nicho por uma ferramenta de cena que o jogador usa |

**Veredito:** **3,5/5.** O conceito está fechado — "a fé é arma e escudo" é uma frase que se sustenta. O que falta é o jogador **controlar a Moral** em vez de esperar o Mestre lembrar dele.

---

## 7. Os cinco nichos (o quadro que deveria caber na parede)

| Classe | A coisa que só ela faz | Combate | Exploração | Social | A armadilha a evitar |
| --- | --- | :---: | :---: | :---: | --- |
| **Combatente** | Segura a linha e decide a luta | 5 | 2 | 2 | Só o build de duas armas |
| **Ladino** | Entra, abre, mata e sai | 3 | 5 | 3 | Esperar a surpresa do Mestre |
| **Astuto** (Especialista) | Luta com a cabeça: provoca, lê e pune | 4 | 4 | 5 | Construir o estudioso |
| **Arcanista** | A magia como risco calculado | 4 | 4 | 2 | Morrer no primeiro turno |
| **Arauto** | A fé que é arma e escudo | 4 | 3 | 3 | A seca de Moral |

**Três leituras do quadro:**

1. **Nenhuma classe é obrigatória — e nenhuma é inútil.** O Combatente é o melhor em combate, mas o Astuto cobre a linha com *Provocar* e o Arcanista com controle; o Ladino é o melhor em exploração, mas o Astuto cobre a lábia. A composição ideal tem **um de cada eixo**, não um de cada nome.
2. **O grupo sem Combatente ainda sofre** (`D14`): *Proteger* é a única interposição do jogo. A regra **Interpor-se** da v1 (qualquer um pode gastar a reação para virar o alvo; o Combatente impõe Desvantagem junto) resolve isso por uma linha no Capítulo 6. **É o conserto mais barato do documento.**
3. **As cinco classes respondem à mesma pergunta por cinco caminhos:** corpo, instinto, mente, magia e fé. Se a resposta de duas delas for a mesma (hoje, "eu sei das coisas"), uma está sobrando. A virada do Especialista é o que devolve a quinta resposta.

---

## 8. Números (anexo)

Premissas: Nv 10; sem talentos de Vitalidade/Esquiva; chefe de referência `+8` / `15` de dano; alvo do DPS Esquiva 15 / RD 4; escudo pesado no Combatente; acerto exige igualar ou superar. Fonte: [`_sim_classes_v2.js`](_sim_classes_v2.js).

### 8.1 Combatente — builds na ficha (inteiros)

| Build | COR | INS | Vit | Esq | RD | Dano/rodada | eHP | DPS |
| --- | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: |
| Peso | 8 | 6 | 34 | 17 | 6 | 5,40 | 6,30 | 11,90 |
| Agilidade pura | 6 | 8 | 28 | 19 | 5 | 5,00 | 5,60 | 11,90 |
| Espadachim (+1 COR) | 7 | 8 | 31 | 19 | 6 | 4,50 | 6,89 | 11,90 |
| Adaptativo | 8 | 7 | 34 | 18 | 6 | 4,95 | 6,87 | 11,90 |

### 8.2 Combatente — valor esperado (a convenção do cap. 9)

| Build | COR | INS | Soma | Vit | Esq | RD | eHP |
| --- | :---: | :---: | :---: | :---: | :---: | :---: | :---: |
| Peso | 7,97 | 5,90 | 13,87 | 34 | 16,90 | 6 | 6,30 |
| Invertido puro | 5,90 | 7,97 | 13,87 | 28 | 18,97 | 4 | 5,09 |
| Híbrido | 6,50 | 7,82 | 14,32 | 29 | 18,82 | 5 | 5,80 |
| Adaptativo (equilíbrio) | 7,17 | 7,53 | 14,70 | 32 | 18,53 | 6 | 7,11 |
| Adaptativo (teto DP) | 7,96 | 6,99 | **14,95** | — | — | — | — |

**O aviso metodológico:** o híbrido tem eHP 5,80 no valor esperado e 6,89 na ficha. A diferença é o limiar de armadura: com `COR 6,50`, a *Armadura Familiar* leva o requisito a 6, então a armadura RD 4 cabe e o total é **RD 5**; com `COR 7` inteiro, cabe a armadura RD 5 e o total é **RD 6**. **Decisão de limiar não se lê na média** — o capítulo 9 usa médias, e isso subestima ou superestima builds que cruzam limiar. Vale registrar no cap. 9.

**A inversão por nível:** o total `COR + INS` vai de **13,87** (fixo) para **14,70** (equilibrando) e **14,95** (teto). O ganho é de **+0,8 a +1,1**, dentro da faixa das outras classes (18,3–19,9 no total de três atributos).

### 8.3 Especialista — as opções de Esquiva

| Regra | Esq | Acerto do chefe | Dano/rodada | eHP | DPS efetivo |
| --- | :---: | :---: | :---: | :---: | :---: |
| Hoje (`8 + INS + escudo`) | 15 | 70% | 8,40 | 3,33 | 7,73 |
| A — Mente no lugar de INS | 17 | 60% | 7,20 | **3,89** | **8,33** |
| B — `+1` de Leitura | 16 | 65% | 7,80 | 3,59 | 8,03 |
| A com a cota 19 (COR 5) | 17 | 60% | 7,20 | 3,47 | 8,33 |

### 8.4 Conferência

O script confere os valores publicados no cap. 9 (7,97 / 5,90 / 6,30 / 7,97) e todos batem. O `_sim_evolucao.js` continua sendo o gerador oficial; este script é auxiliar da avaliação.

---

## 9. O que eu faria, em ordem

| # | Ação | Resolve | Custo |
| :---: | --- | --- | --- |
| **1** | **Estilo de Vanguarda** no Combatente (feito, cap. 3) | O Instinto deixar de ser promessa | Zero — já está |
| **2** | **Virada do Especialista:** *Astúcia*, *Mente Afiada*, *Defesa Astuta* e as duas entradas de tabela | A classe que não sabia o que era | Médio — reescreve 3.3, mas não mexe em matemática |
| **3** | **Perfuração** (ignora 1 RD, sem penalidade de ataque) + *Finesse* "ignora 2" + **Ambidestria** sem o "sem Desvantagem" | A precisão do Ladino e o build único do Combatente | Baixo — duas linhas no cap. 5 e uma no cap. 3 |
| **4** | **Interpor-se** no cap. 6 (qualquer um; o Combatente impõe Desvantagem) | O conjurador morrer no turno 1 e o "Combatente obrigatório" | Baixo — uma regra |
| **5** | **Ritual de Devoção** + *Bênção* com teto 9 no Arauto | A economia da Moral | Baixo — duas linhas |
| **6** | **Véu Arcano** + *Foco Menor* no Arcanista | O "morri antes de agir" | Baixo — duas linhas |
| **7** | Trocar o "Vigor duplicado" e o "Assassino" do Ladino | As três arestas do Ladino | Baixo — três linhas |
| **8** | O conserto estrutural da v1: **5 talentos escolhidos + 6 rolagens de tabela** | A falta de escolha em todas as classes | Alto — reescreve o cap. 3 inteiro |
| **9** | A **cota 19** da v1 | O orçamento de atributos | Médio — e **não somar** com a inversão do Combatente |

**A ordem importa:** 2–7 são baratas e resolvem a experiência de mesa; 8 é a certa a longo prazo, mas não deve vir antes de 2–7, porque a virada do Especialista já testa o formato "chassi + talentos" numa classe só. Se ela funcionar, o formato se generaliza.

---

## 10. As decisões que só o autor toma

| # | Decisão | Opções | Recomendo |
| :---: | --- | --- | --- |
| 1 | **Inversão do Combatente** | (a) por nível, sem escolha inicial (como está); (b) distribuição fixa na criação, sem ganho de atributo | **(a)** — o ganho é +0,8–1,1 e cabe na cota; (b) só se o +1 incomodar |
| 2 | **Nome do Especialista** | (a) manter "Especialista", mudar o subtítulo; (b) "Astuto" | **(b)** — o nome atual promete a classe errada |
| 3 | **Esquiva do Astuto** | (a) Mente no lugar de Instinto; (b) `+1`; (c) só contra o estudado | **(a)** — é o pedido e é o melhor número |
| 4 | **Cota do Astuto** | (a) manter Corpo `mid` (eHP 3,9); (b) cortar para `mid-low` (3,5) | **(b)** se a cota 19 entrar; **(a)** se não |
| 5 | ***Astúcia* ampla** | (a) Vantagem em toda Mente; (b) lista nomeada de 6–8 | **(a)** para entregar as "muitas proficiências"; (b) se `D10` incomodar |
| 6 | **Ladino** | (a) os três polimentos; (b) só a perfuração | **(a)** — são três linhas e a classe fica redonda |
| 7 | **Arauto** | (a) Ritual + Bênção 9 + Pele de Casca; (b) só o Ritual | **(a)** — a Bênção morta é dívida antiga |
| 8 | **Arcanista** | (a) Véu + Foco Menor; (b) só o Véu | **(a)** — *Nova Proficiência* não paga o slot |
| 9 | **Formato estrutural** | (a) agora, na virada do Especialista; (b) depois, nas cinco | **(a)** — uma classe como piloto |

---

*Fim da avaliação. Nada aqui entra em jogo sem passar pelo capítulo 9 — exceto a inversão do Combatente, que já está no capítulo 3 a pedido do autor.*
