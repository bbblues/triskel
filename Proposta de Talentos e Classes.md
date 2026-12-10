# Proposta de Talentos e Classes

**Versão:** 1 — proposta
**Status:** documento de trabalho. **Não é regra** e não substitui o capítulo 3. É a peça que se discute antes de reescrever os capítulos 2, 3 e 9.
**Leia junto com:** [Análise de Classes e Balanceamento](Análise%20de%20Classes%20e%20Balanceamento.md) — cada conserto abaixo cita o defeito (`D1`…`D14`) que ataca.

> **Nota (2026-12-09):** o Capítulo 3 foi reescrito com esta estrutura (chassi + poço de 8 + tabela de 6 rolagens). Onde a proposta difere do capítulo — categorias de arma, preços, nomes, escudo e interposição —, **o capítulo vence**.

---

## 0. Os cinco princípios

1. **Chassi não se sorteia.** O que todo membro da classe é, ele é em nível fixo. Buraco estrutural não se conserta em slot aleatório.
2. **Talento é verbo; número é tabela.** Talento cria uma *decisão* nova. `+1` pertence à tabela d20, não ao talento.
3. **A cota é a mesma para todos.** Mesma quantidade de talentos, mesmo orçamento de atributo, mesma curva de poder.
4. **Todo talento tem preço declarado.** Se não dá para dizer quanto vale, não entra.
5. **Um Domínio por vez continua valendo.** Nenhum talento reabre "Vantagem num pilar inteiro".

---

## 1. A moeda: quanto vale um talento

O cap. 9 §6 já dá a intuição ("Vantagem num pilar ≈ 3,3 pontos de atributo"). Falta a régua de combate. Proponho **duas moedas**, com paridade fixa:

| Moeda | Equivale a | Medida em |
| --- | --- | --- |
| **PT-C** (ponto de talento de combate) | `+1` ataque **ou** `+1` dano **ou** `+1` RD **ou** `+1` Esquiva **ou** `+3` Vitalidade | combate de **4 rodadas** contra o chefe do nível |
| **PT-S** (ponto de talento de cena) | `+1` num teste **em uma situação nomeada** | cena de exploração/social |

**Calibração.** No Nv 10, contra o chefe do cap. 9, cada um dos cinco efeitos acima rende quase exatamente o mesmo:

| Efeito | Ganho em 4 rodadas |
| --- | --- |
| `+1` ataque (de 70% para 75%) | +2,5 de dano causado |
| `+1` dano | +2,8 de dano causado |
| `+1` RD | +2,8 de dano evitado |
| `+1` Esquiva (de 60% para 55%) | +2,8 de dano evitado |
| `+3` Vitalidade | ~1,0 de dano evitado *(só paga quando você cairia)* |

Daí a régua de preço:

| Preço | Tipo de talento | Exemplos |
| :---: | --- | --- |
| **1 PT** | passivo simples | `+1` em algo; reação que impõe Desvantagem a 1 ataque |
| **1,5–2 PT** | ativo com custo, ou passivo forte com condição | `1×/combate`; `+2` condicionado a não se mover |
| **2–2,5 PT** | `1×/descanso`, define a cena | dano maximizado, ignorar toda a RD |
| **Pilar** | Vantagem permanente em situação nomeada — **no máximo 1 por personagem** | *Domínio de Ofício* |

> **Regra de ouro:** um talento nunca passa de **2,5 PT** sem custo explícito (recurso, ação, `1×/descanso`). E **Vantagem permanente num pilar** vale ~10 PT — por isso ela é exceção controlada, não talento comum (D10).

---

## 2. A regra nova: chassi × talento

Substitui o bloco "Talentos Iniciais" do capítulo 3.

| Camada | O que é | Quando | Quantos |
| --- | --- | --- | :---: |
| **Chassi** | O que a classe *é*: proficiências, recurso, fôlego, a defesa estrutural | Nv 1, fixo | — |
| **Poço de Talentos** | O que *você* escolheu ser dentro da classe | **2 no Nv 1**, +1 no **Nv 4**, **Nv 7** e **Nv 10** | **5 de 8** |
| **Tabela d20** | Crescimento orgânico: números e manias pequenas | Nv **2, 3, 5, 6, 8, 9** | 6 rolagens |

**Três consequências diretas:**

1. Todo personagem tem **exatamente 5 talentos escolhidos** e **6 rolagens de tabela** — o Combatente deixa de começar com 6 features contra 2 do Arcanista (**D1**).
2. A entrada "Talento de Classe" **sai da tabela**. A identidade passa a ser escolhida, não sorteada (**D3**).
3. O volume numérico da tabela cai ~33% (de 9 para 6 rolagens), mas os 5 talentos devolvem poder — e devolvem **em forma de opção**, não de `+1` (**D2**).

**Rolagem opcional recomendada — "dois dados, uma escolha":** em vez de `1d20`, role **`2d20` e escolha um** dos dois resultados. Mantém o sabor orgânico da tabela, mata a cauda de azar (três *Vigor* seguidos) e cria uma microdecisão a cada nível. Custo: uma linha de regra.

---

## 3. Cota de atributos (D5)

O cap. 9 §3 fixa a escada por atributo, mas **nunca declarou a cota por classe**. A conta de hoje:

| Classe | Grades (alvo) | Total | Soma esperada Nv 10 |
| --- | --- | :---: | :---: |
| Ladino | 5 + 8 + 7 | **20** | 19,94 |
| Especialista | 6 + 6 + 8 | **20** | 19,77 |
| Arauto | 6 + 6 + 6 | 18 | 18,30 |
| Combatente | 8 + 6 + 4 | 18 | 17,83 |
| Arcanista | 4 + 6 + 8 | 18 | 17,83 |

**Proposta: cota 19, uma grade ajustada por classe.** Uma troca por classe, nem mais nem menos — assim nenhuma classe "compra" grade extra.

| Classe | Hoje | Proposta | Mudança | Efeito |
| --- | --- | --- | --- | --- |
| **Combatente** | 8 / 6 / **4** | 8 / 6 / **5** | MEN `low` → `mid-low` | +1,1 MEN; **Moral Base sobe de 5 para 6** |
| **Ladino** | 5 / 8 / **7** | 5 / 8 / **6** | MEN `mid-hig` → `mid` | −1,0 MEN (deixa de empatar com o Especialista) |
| **Especialista** | **6** / 6 / 8 | **5** / 6 / 8 | COR `mid` → `mid-low` | −2,6 Vitalidade |
| **Arcanista** | **4** / 6 / 8 | **5** / 6 / 8 | COR `low` → `mid-low` | **+3,2 Vitalidade** — alivia D4 |
| **Arauto** | **6** / 6 / 6 | **7** / 6 / 6 | COR `mid` → `mid-hig` | +1,0 COR |

*Somas esperadas no Nv 10 após a normalização: 18,9 · 18,9 · 18,9 · 18,9 · 19,3 — dentro do arredondamento do alvo 19. Note o efeito colateral do Combatente: subir a MEN de `low` para `mid-low` leva a **Moral Base** de 5 para 6 — o tanque deixa de ser o pior em Moral junto com o Arcanista.*

> **Alternativa sem nerf:** levar todas a **20** em vez de 19. É mais fácil de vender na mesa (nenhuma classe perde nada), mas exige **duas** trocas no Combatente, no Arcanista e no Arauto, e sobe o poder geral em ~1 grade. **Recomendo a cota 19**, porque as duas classes que perdem são exatamente as duas que estão na frente, e a troca é de uma grade só.

---

## 4. Os consertos pontuais

Antes das classes, cinco correções que valem para todo mundo.

### 4.1 Duas armas e Ambidestria (D8)

`5.5` continua: **segundo ataque com Desvantagem e perde a reação.** Ambidestria passa a:

> **Ambidestria** *(1 PT-C)* — ao lutar com duas armas de uma mão, o segundo ataque **não faz você perder a reação**.

Sai o "sem Desvantagem". O Combatente de duas machadinhas cai de `11,9` para `10,1` de dano por rodada — encosta no malho (`9,4`), e o build de duas mãos deixa de ser estritamente pior.

### 4.2 Perfuração (D9)

A tributação dupla some. Nova redação de `5.5`:

> **Perfuração:** o dano **ignora 1 ponto de RD** e pode causar sangramento. **Não há penalidade na jogada de ataque.**

| Ataque (Nv 10, atributo 8, alvo Esquiva 15 / RD 4) | Hoje | Proposta |
| --- | :---: | :---: |
| Espada curta, **corte** | 5,95 | 5,95 |
| Adaga, **perfuração** | **4,25** | **5,95** |
| Adaga, **perfuração + Finesse** | 4,25 | **6,65** |
| Lança, **perfuração** | 5,75 | 8,05 |

A perfuração deixa de ser estritamente pior e passa a ser uma **troca honesta**: mesmo dano bruto do corte, mais a chance de sangrar, e a `Finesse` do Ladino a coloca à frente.

> **Efeito colateral que precisa de decisão (achado novo):** consertada a perfuração, a **lança** se revela a arma mais barata do jogo — `1d12`, categoria **Simples** (qualquer um usa sem Desvantagem), 5 po, atributo COR **ou** INS. Com perfuração funcional ela bate a alabarda marcial (`7,35`) e a espada bastarda. Recomendo **movê-la para Leves/Precisão** (aí exige proficiência de classe) **ou** baixá-la para `1d10`. Isso é independente das classes: é a tabela de armas do cap. 5 sendo honesta com ela mesma.

### 4.3 Vigor, Segundo Fôlego, Bênção (D6, D7)

| Entrada | Hoje | Proposta |
| --- | --- | --- |
| **Vigor** | `+3` (Ladino/Esp./Arc.) ou `+4` (Comb./Arauto) | **`+4` para todos**, e **uma única entrada** por tabela |
| **Segundo Fôlego** | `1d6` PV, ação, `1×`/descanso | **`1d6 + Nível`** PV (`13,5` no Nv 10) — passa a valer a ação |
| **Bênção** | `+1` Moral Base (teto 8) — morta, porque a fórmula já bate no 8 | **`+1` Moral Base *e* o teto de Moral sobe para `9`** (máx. 10) |
| **Nova Proficiência** (Arcanista) | Armas Leves — arma **pior** que a adaga | **Ferramenta técnica ou Forma**, nunca arma |

### 4.4 Interpor-se — a regra que falta (D4, D14)

Nova regra no capítulo 6, disponível para **qualquer** personagem:

> **Interpor-se** *(reação)* — quando um aliado **adjacente** é alvo de um ataque, você pode gastar sua reação para **se tornar o alvo**. O ataque é resolvido contra a sua Esquiva e a sua RD.
>
> O Combatente tem a versão superior: ao se interpor, **também** impõe Desvantagem naquele ataque (*Proteger*).

Isso transforma a sobrevivência do conjurador em **responsabilidade do grupo** — que é a resposta certa num jogo de esquadrão — em vez de um talento de sorte. E resolve o "Combatente obrigatório": qualquer um pode se jogar na frente, só o Combatente faz isso bem.

### 4.5 Vitalidade × dano crescente (D11) — decisão do autor

A erosão de eHP (metade do Nv 1 ao Nv 10) tem dois caminhos:

| Opção | Como | Efeito |
| --- | --- | --- |
| **A — aceitar e declarar** | Bestiário reaferido; o cap. 9 registra que o jogo fica ~2× mais letal no fim | Zero mudança de regra; combate final mais tenso |
| **B — `Vitalidade = 10 + 3×COR + Nível`** | `+1` por nível para todos | Arcanista 22 → 32 (+45% de eHP); Combatente 34 → 44 (+30%). Preserva o pilar: a diferença de COR continua valendo **12 PV**, e o `+Nível` é igual para todos |

**Recomendo A.** A erosão é coerente com "pé no chão" e com "a morte é decidida no fim do combate"; o que falta é **declarar** que ela existe. B é mais confortável, mas mexe num invariante do cap. 0 §6.

---

## 5. As cinco classes

Formato: **Chassi** (fixo) → **Poço de 8 talentos** (escolhe 5) → **Tabela** (6 rolagens). Preços em PT.

### 5.1 Combatente

**Chassi (Nv 1)**
- Todas as categorias de arma; escudo leve e **pesado** (`+2` Esquiva).
- **Armadura Familiar:** ignora 1 ponto de exigência de Corpo e recebe `+1` RD com armadura.
- **Linha de Frente:** sua versão de *Interpor-se* também impõe Desvantagem no ataque (o antigo *Proteger*).

**Poço de talentos**

| Talento | PT | Regra |
| --- | :---: | --- |
| **Versatilidade Marcial** | 1,5 C | Usa COR ou INS para atacar com qualquer arma corpo a corpo. |
| **Ambidestria** | 1 C | O segundo ataque com duas armas não custa a reação. |
| **Muralha** | 1,5 C | Ao se interpor, ganha `+2` RD contra aquele ataque. |
| **Golpe de Rompimento** | 1,5 C | `1×`/combate: um ataque com contusão **ignora toda a RD**. |
| **Comandante de Campo** | 2 C | `1×`/descanso, ação: Vantagem no próximo ataque de todos os aliados que o ouçam. |
| **Resiliência Marcial** | 1 C | Gasta 1 Moral para rerrolar um ataque falho. |
| **Investida** | 1 C | Move até *Próximo* e ataca; `+1` de dano se percorreu a distância. |
| **Guarda de Ferro** | 1,5 C | Se não atacar no turno, `+2` Esquiva até o próximo turno. |

**Tabela (`1d20`)**

| d20 | Entrada |
| :---: | --- |
| 1–3 | **Vigor** +4 Vitalidade |
| 4–6 | **Especialização em Dano** +1, máx. +3 por categoria |
| 7–9 | **Especialização em Ataque** +1, máx. +3 por categoria |
| 10–12 | **Treino Intensivo** — 1 teste extra de evolução |
| 13–14 | **Golpe Poderoso** +1 dano com armas de duas mãos (máx. +2) |
| 15–16 | **Com Tudo** — o primeiro acerto contra um inimigo ileso dobra os dados de dano |
| 17–18 | **Intimidar** — o primeiro ataque de cada oponente contra você tem Desvantagem |
| 19 | **Eficiente** — `1` no dado de dano conta como o valor máximo |
| 20 | **Segundo Fôlego** — `1d6 + Nível` PV, ação, `1×`/descanso |

---

### 5.2 Ladino

**Chassi (Nv 1)**
- Armas Simples, Leves/Precisão e Projéteis Avançados; Ladinagem e Armadilhas.
- **Finesse** *(movido do talento para o chassi — é metade do conserto de D9, todo Ladino precisa dele)*: a perfuração ignora **2** pontos de RD em vez de 1.
- Base de Esquiva **9**.

**Poço de talentos**

| Talento | PT | Regra |
| --- | :---: | --- |
| **Domínio de Ofício** *(pilar)* | 2 S | Vantagem em **furtividade, abrir fechaduras/desarmar armadilhas e escalada**. |
| **Oportunista** | 1 C | Flanqueando, rola o dado de dano com Vantagem. |
| **Golpe Baixo** | 2 C | `1×`/combate, ao acertar: alvo fica **Envenenado** ou **Caído** (salv. COR CD 14). |
| **Mobilidade** | 1 C | Desengaja sem gastar a ação, `1×`/combate. |
| **Flanqueamento à Distância** | 1 C | Flanqueia com armas de projétil. |
| **Veneno Rápido** | 1 C | Aplica veneno como reação; dura 2 ataques. |
| **Assassino Silencioso** | 2 C | Contra oponente surpreso, dano maximizado. |
| **Desaparecer** | 1,5 C | Um turno inteiro em cobertura sem atacar: fica **Invisível** até atacar. |

**Tabela (`1d20`)** — sem o segundo *Vigor*:

| d20 | Entrada |
| :---: | --- |
| 1–3 | **Vigor** +4 Vitalidade |
| 4–6 | **Especialização em Dano** |
| 7–9 | **Especialização em Ataque** |
| 10–12 | **Treino Intensivo** |
| 13–14 | **Nova Proficiência** — Armas Marciais |
| 15–16 | **Dano de Precisão** — sem se mover, dano à distância com Vantagem |
| 17–18 | **Recarga Rápida** — recarrega besta com a reação |
| 19–20 | **Golpe Certeiro** — `+1` de dano quando ataca com Vantagem (máx. +2) |

---

### 5.3 Especialista

O defeito central dele é **não ter identidade de combate** (§5 da análise). O chassi resolve isso com uma função que só ele tem:

**Chassi (Nv 1)**
- Armas Simples e Leves/Precisão; Alquimia, Medicina Avançada e Reparos.
- **Leitura da Cena** *(nova)*: no primeiro turno de combate, gaste sua ação e faça um teste de **Mente CD 15** contra um inimigo visível. Sucesso: você identifica uma fraqueza (RD, resistência, alcance, vício) e **todos os aliados causam `+1` de dano contra ele** até o fim do combate. Falha: nada.
- **Golpe de Estudo** *(movido para o chassi)*: reação a um erro corpo a corpo do inimigo, contra-ataca com Mente.

**Poço de talentos**

| Talento | PT | Regra |
| --- | :---: | --- |
| **Domínio de Ofício** *(pilar)* | 2 S | Vantagem em **investigação, persuasão/barganha e diagnóstico médico**. |
| **Olho Tático** | 1 C | Ação: Vantagem no próximo ataque de um aliado contra um alvo visível. |
| **Ponto Fraco** | 2 C | `1×`/combate: um ataque com Mente **ignora toda a RD**. |
| **Improviso** | 1,5 C | `1×`/combate, ação: arremessa um frasco — `2d6` em área **ou** nuvem que impõe Desvantagem por 2 rodadas. |
| **Médico de Guerra** | 1,5 S | Apoio médico garante a salvaguarda com 1 ferimento; com mais, Vantagem `+2`. |
| **Dose Dupla** | 1 S | Preparo alquímico rende 2 doses (3 no Triunfo). |
| **Plano de Contingência** | 2 S | `1×`/sessão: Intervenção Narrativa sem gastar Moral. |
| **Mão Firme** | 1 C | `+1` de dano com armas que usam Mente; `+1` de ataque se não se moveu. |

**Tabela (`1d20`)**: Vigor, Esp. Dano, Esp. Ataque, Treino Intensivo (10–13), Nova Proficiência (14–16), Mente Preparada (17–18), **Erudição** (19–20: proficiência em um idioma ou ferramenta nova **e** `+1` Moral Base até o teto).

---

### 5.4 Arcanista

**Chassi (Nv 1)** — aqui mora o conserto de **D4**:
- Armas Simples; 2 Formas.
- **Grimório:** 3 magias registradas; Vantagem ao conjurá-las.
- **Conjuração (Mente)** e **Recuperação Rápida** (8h = todos os pontos).
- **Véu Arcano** *(novo)*: **reação**, `1×`/combate, gasta **1 Moral** — ganha `+3` Esquiva **e** `+3` RD contra um ataque que o alveja.

**Poço de talentos**

| Talento | PT | Regra |
| --- | :---: | --- |
| **Resiliência Arcanista** | 1 S | Errar por até 2 não custa Mente. |
| **Canalizador Arcano** | 1,5 C | Gasta `1d4` de Vitalidade para reduzir a CD em 2. |
| **Foco Arcano** | 1 S | Gasta 1 Moral para rerrolar uma conjuração falha. |
| **Contramágica** | 2 C | Reação: teste de Mente contra a CD da magia inimiga; sucesso anula o efeito. |
| **Magia Gémea** | 2 C | `1×`/descanso: mesmo efeito em dois alvos (CD `+2`). |
| **Primor** | 1 S | `+1` permanente numa Forma já dominada (máx. `+3`). |
| **Forma Nova** | 1,5 S | Proficiência em uma nova Forma. |
| **Ritualista** | 1,5 S | Rituais em metade do tempo; conjura uma Forma não dominada sem Desvantagem. |

**Tabela (`1d20`)**: Vigor (1–2), Nova Magia (3–6), Treino Intensivo (7–9), **Ferramenta ou Forma** (10–11), Primor (12–16), Mente Fortificada (17–18), **Foco Menor** (19–20: `1×`/descanso, reduz em 2 a CD de uma conjuração).

---

### 5.5 Arauto

**Chassi (Nv 1)**
- Armas Simples e Leves/Precisão; 2 Formas; **Amuleto** (3 magias, Vantagem nelas).
- **Conexão (Moral)** e **Devoção** (`+2` na Moral Base, teto 8).
- **Pele de Casca** *(novo)*: **reação**, `1×`/combate, gasta **1 Moral** — `+3` RD por 1 rodada.
- **Ritual de Devoção** *(novo — conserta D12)*: 10 minutos de ritual, até **3×/dia**, recupera **1 Moral** até a Moral Base. A recuperação deixa de depender de permissão do Mestre.

**Poço de talentos**

| Talento | PT | Regra |
| --- | :---: | --- |
| **Resiliência Espiritual** | 1 S | Errar por até 2 não custa Moral. |
| **Devoção Duradoura** | 1,5 S | `1×`/descanso: trata a Moral como `+1` para um teste (inclusive acima do teto). |
| **Voz da Terra** | 1 S | Vantagem em reações com animais e criaturas naturais. |
| **Ritual de Cura** | 1,5 S | Fora de combate, 10 min e 2 Moral: cura `1d6 + Nível`. |
| **Fúria Natural** | 1,5 C | Forma Vital: `+1` de dano; se o alvo falhar na salvaguarda, fica **Preso**. |
| **Presságio** | 1 S | `1×`/dia: uma pergunta ao Mestre sobre o futuro próximo, respondida com um indício. |
| **Casca de Carvalho** | 1,5 C | Se não se mover no turno, `+2` RD até o próximo turno. |
| **Comunhão** | 2 S | `1×`/descanso, 1h: recupera **2 Moral** e remove 1 Fadiga de todos os presentes. |

**Tabela (`1d20`)**: Vigor (1–3), Nova Magia (4–6), Treino Intensivo (7–9), Esp. Ataque (10–12), Primor (13–16; **máx. `+1` por Forma**), **Bênção** (17: `+1` Moral Base **e teto sobe a 9**), Mente Fortificada (18), **Erudição** (19–20).

---

## 6. Fechando a decisão aberta dos conjuradores

O cap. 9 §7 diz "conjuradores 2× mais frágeis — será corrigido com talentos". A proposta troca a ferramenta:

| Camada | O que faz | Onde |
| --- | --- | --- |
| **Reação de chassi** (*Véu Arcano*, *Pele de Casca*) | Absorve **um** ataque por combate — não é conserto de eHP, é sobrevivência ao primeiro golpe | cap. 3 |
| **Interpor-se** (regra geral) | O grupo pode cobrir o conjurador; o Combatente faz melhor | cap. 6 |
| **Cota 19** (`COR low` → `mid-low` no Arcanista) | +3,2 de Vitalidade | cap. 9 |
| **Aceitar o resto** | Um conjurador **deve** ter metade do eHP do Combatente. O que ele não pode ter é 1/2,6 **e** nenhuma ferramenta | cap. 0 §7 |

Com as três primeiras, o Arcanista sai de `2,4` para **`2,8` de eHP** (a cota dá +3 de Vitalidade), e a distância cai de `2,6×` para **`2,3×`**. O Véu e o *Interpor-se* não mudam o eHP — mudam **quem recebe o golpe**, e é aí que a distância real fecha: o conjurador deixa de ser um alvo alcançável de graça.

Resta uma distância de `~2,3×` que **deve ser aceita**. Um conjurador com metade da resistência do Combatente é a fantasia funcionando; o que não podia continuar era `1/2,6` **sem nenhuma ferramenta**.

---

## 7. O que muda em cada capítulo

| Capítulo | Mudança | Defeito |
| --- | --- | --- |
| **0** §7 | Reclassificar "conjuradores frágeis"; declarar a cota de atributos como invariante | D4, D5 |
| **2** §2.3, §2.7 | Classe = chassi + 5 talentos escolhidos; tabela rola em 6 níveis | D1, D3 |
| **3** | Reescrita completa: chassi, poço de 8, tabela sem "Talento de Classe" | D1–D3, D6–D8, D10 |
| **5** §5.5 | Perfuração sem penalidade de ataque (ignora 1 de RD); duas armas inalterado; decidir a lança | D9 |
| **6** | Nova regra **Interpor-se**; definir **Confuso** e **Adormecido** (dívida do §7.3) | D4, D14 |
| **9** §3–4 | Tabela da cota por classe (18/20/20/18/18 → 19) | D5 |
| **9** §5 | Corrigir a RD do Ladino (1 → 3); acrescentar **DPS**, **rodadas para matar** e orçamento ofensivo | D11, D13 |
| **9** | Subir o `_sim_evolucao.js` | D13 |

---

## 8. As cinco decisões que só o autor toma

1. **A tabela sorteia ou escolhe?** (a) mantém `1d20`; (b) `2d20`, escolhe um *(recomendo)*; (c) escolha livre de uma lista de 3.
2. **Cota 19** (uma grade a menos nas duas classes da frente) ou **20** (uma grade a mais nas três de trás)? *Recomendo 19.*
3. **A cura de classe do Arauto entra?** *Ritual de Cura* resolve a decisão aberta do cap. 0 §7.1 (#3) por 1,5 PT — barato.
4. **Vitalidade `+Nível`?** *Recomendo não* (§4.5, opção A): a erosão é coerente com o pilar, só precisa ser declarada.
5. ***Domínio* continua sendo Vantagem num atributo inteiro?** A proposta o reduz a três situações nomeadas. Se a resposta for "não", o talento precisa de preço de pilar explícito (≈10 PT) e vira a escolha mais forte do jogo.

---

*Fim da proposta. Nada aqui entra em jogo sem passar pelo capítulo 9, e nenhum preço em PT substitui a conferência da tabela.*
