# 9. Tabelas de Evolução e Balanceamento

Este capítulo é **referência de cálculo**, não regra de jogo. Ele guarda as probabilidades que sustentam as decisões do sistema: evolução de atributos, Esquiva, armadura e dano. Toda vez que alguém propuser um talento, uma armadura ou um dado novo, a conta deve ser refeita com estas tabelas.

*(O Guia de Cenários, quando for escrito, passa a ser o Capítulo 10.)*

---

## 1. Método

A evolução usa a regra **"role o dado; se o resultado for maior que o valor atual, +1"**, uma vez por atributo por nível. São **9 rolagens** (níveis 2 a 10).

Como a chance de subir cai conforme o atributo sobe, o valor esperado no Nv 10 não é `dado × 9`. A tabela foi obtida por **cadeia de Markov exata** (distribuição sobre os valores 0–8, 9 passos), não por simulação.

**Chance de acerto em combate** (usada no resto do capítulo):

> `Acerto = (21 − (Esquiva − Ataque)) ÷ 20`, com "igualar ou superar" acertando.
> Ex.: Esquiva 18 contra ataque +8 → precisa de 10 → `(21−10)/20 = 55%`.

**Dano esperado por ataque** contra um inimigo de referência:

> `Dano esperado = Acerto × (Dano médio − RD)`, nunca abaixo de 1 por golpe.

---

## 2. Todos os dados testados

Valor esperado no Nv 10, partindo do valor inicial indicado (1 ou 3), e chance de terminar no teto 8.

| Dado | Nv 10 (de 1) | Nv 10 (de 3) | P(8) de 3 | Teto natural |
|---|---|---|---|---|
| 1d4 | 3,77 | 3,92 | 0% | 4 |
| 1d6 Desvantagem | **3,96** | 4,40 | 0% | 6 |
| 1d8 Desvantagem | 4,66 | 5,19 | 0% | 8 |
| 1d6 | **5,03** | 5,42 | 0% | 6 |
| 1d8−1 | 5,20 | 5,80 | 0% | 7 |
| 1d8 | **5,90** | 6,50 | 11% | 8 |
| 1d8+1 | 6,58 | 7,14 | 37% | 8 |
| 1d10 | 6,50 | 7,18 | 42% | 8 |
| 1d10−1 | 5,90 | — | — | 8 |
| 1d8 Vantagem | **6,94** | 7,38 | 47% | 8 |
| 1d10+1 | 7,05 | 7,58 | 66% | 8 |
| 1d12 | 6,91 | 7,54 | 65% | 8 |
| 1d12−1 | 6,41 | 7,19 | 44% | 8 |
| 1d12+1 | 7,35 | 7,78 | 82% | 8 |
| 1d10 Vantagem | 7,58 | 7,88 | 89% | 8 |
| 1d12 Vantagem | **7,82** | **7,97** | 98% | 8 |

*"Teto natural" é o valor máximo que o dado consegue rolar; o teto global é 8. Um atributo que evolui com `1d6` nunca passa de 6 — a regra do "teto 6" virou consequência do dado, não exceção.*

---

## 3. A escada de grades (decisão fechada)

| Grade | Dado | Nv 1 | Nv 3 | Nv 7 | **Nv 10** | Alvo | Desvio | Teto |
|---|---|---|---|---|---|---|---|---|
| **low** | 1d6 Desvantagem | 1,00 | 2,22 | 3,45 | **3,96** | 4 | −0,04 | 6 |
| **mid-low** | 1d6 | 1,00 | 2,53 | 4,33 | **5,03** | 5 | +0,03 | 6 |
| **mid** | 1d8 | 1,00 | 2,64 | 4,86 | **5,90** | 6 | −0,10 | 8 |
| **mid-hig** | 1d8 Vantagem | 1,00 | 2,92 | 5,80 | **6,94** | 7 | −0,06 | 8 |
| **hig** | 1d12 Vantagem | 3,00 | 4,83 | 7,60 | **7,97** | 8 | −0,03 | 8 |

**Espaçamento entre grades: 1,07 · 0,87 · 1,04 · 1,03** — a escada mais uniforme encontrada na busca. Desvio máximo de 0,10 em relação aos alvos.

**Propriedades:**
- A ordem das cinco grades se mantém em todos os níveis (nenhum cruzamento).
- As curvas são monotônicas e desaceleram perto do teto, que é o comportamento desejado: um atributo `low` cresce rápido e empaca; um `hig` chega ao topo por volta do Nv 7 e depois só refina.
- O `hig` parte de 3 (o `2` da criação + o `+1` da classe) e mantém ~2 pontos de vantagem absoluta no Nv 10.

---

## 4. As classes

| Classe | Corpo | Instinto | Mente |
|---|---|---|---|
| **Combatente** | `hig` 1d12 Vant. | `mid` 1d8 | `low` 1d6 Desv. |
| **Ladino** | `mid-low` 1d6 | `hig` 1d12 Vant. | `mid-hig` 1d8 Vant. |
| **Especialista** | `mid` 1d8 | `mid` 1d8 | `hig` 1d12 Vant. |
| **Arcanista** | `low` 1d6 Desv. | `mid` 1d8 | `hig` 1d12 Vant. |
| **Arauto** | `mid` 1d8 | `mid` 1d8 | `mid` 1d8 |

**Valor esperado em Nv 1 / 3 / 7 / 10:**

| Classe | Atributo | Nv 1 | Nv 3 | Nv 7 | Nv 10 |
|---|---|---|---|---|---|
| **Combatente** | COR `hig` | 3,00 | 4,83 | 7,60 | **7,97** |
| | INS `mid` | 1,00 | 2,64 | 4,86 | 5,90 |
| | MEN `low` | 1,00 | 2,22 | 3,45 | **3,96** |
| **Ladino** | COR `mid-low` | 1,00 | 2,53 | 4,33 | **5,03** |
| | INS `hig` | 3,00 | 4,83 | 7,60 | **7,97** |
| | MEN `mid-hig` | 1,00 | 2,92 | 5,80 | **6,94** |
| **Especialista** | COR `mid` | 1,00 | 2,64 | 4,86 | **5,90** |
| | INS `mid` | 1,00 | 2,64 | 4,86 | 5,90 |
| | MEN `hig` | 3,00 | 4,83 | 7,60 | **7,97** |
| **Arcanista** | COR `low` | 1,00 | 2,22 | 3,45 | **3,96** |
| | INS `mid` | 1,00 | 2,64 | 4,86 | 5,90 |
| | MEN `hig` | 3,00 | 4,83 | 7,60 | **7,97** |
| **Arauto** | COR `mid` (+1) | 3,00 | 4,17 | 5,76 | **6,50** |
| | INS `mid` | 1,00 | 2,64 | 4,86 | 5,90 |
| | MEN `mid` | 1,00 | 2,64 | 4,86 | 5,90 |

*O `+1` de criação vale ~0,6 no Nv 10 — meia grade. Por isso o COR do Arauto (que recebe o `+1`) termina em 6,50, acima dos outros `mid` (5,90). Se o `+1` for para INS, troque os dois.*

**Teto de conjuração no Nv 10.** A Moral do Arauto e a Mente do Arcanista chegam perto do teto 8 (o Arauto para em **8,00** pela fórmula com `+2`; o Arcanista em **7,97**). O que separa os dois é o *Primor*: o Arcanista soma até `+3` por Forma, o Arauto até `+1`. Teto efetivo: **`7,97 + 3 = 10,97`** contra **`8,00 + 1 = 9,00`**. É essa diferença — somada à recuperação (Mente volta inteira em 8 h; Moral volta 1 por descanso) — que mantém o Arauto **abaixo do Arcanista na magia**, como o seu combate fica abaixo do Combatente.

---

## 5. Derivados no Nv 10 (com as decisões atuais)

Premissas: base por classe, escudo leve (+1) para os demais, escudo pesado (+2) para o Combatente e o Arauto, **sem talentos de Esquiva e sem teto**, escada de armadura `1/3/5/7/8` e chefe de referência **+8 / 2d8+6 (15)**.

| Classe | COR | Vitalidade | Esquiva | RD | Dano/ataque | Golpes até cair |
|---|---|---|---|---|---|---|
| **Combatente** | 7,97 | **34** | 16,9 | 6 | **5,4** | **6,3** |
| **Ladino** | 5,03 | 25 | 17,97 | 1 | 7,7 | 3,2 |
| **Arauto** | 6,50 | 30 | 15,9 | 3 | 7,9 | 3,8 |
| **Especialista** | 5,90 | 28 | 14,9 | 3 | 8,4 | 3,3 |
| **Arcanista** | 3,96 | 22 | 14,9 | 2 | 9,1 | **2,4** |

**Alvo do triângulo:** o Combatente toma ~30% menos dano por ataque que o Ladino (5,4 vs 7,7) e cai ~2x mais devagar. Contra **maça** o Ladino quase empata (8,25 vs 7,2) e contra **malho** empata (8,25 vs 8,4) — a contusão é o contrapeso do RD.

---

## 6. Como usar estas tabelas

1. **Talento novo:** se ele dá Vantagem em um pilar inteiro, vale ~+3,3 (≈ 3 pontos de atributo). Se dá +1, vale 5%. Se dá +3 Vitalidade, vale ~0,3 golpe.
2. **Armadura nova:** calcule o dano esperado contra o chefe do nível. RD 6+ zera inimigos de 1d6+2; use o **dano mínimo 1** para evitar imunidade.
3. **Dado novo:** procure o valor esperado no Nv 10 na tabela do §2 e veja o desvio ao alvo da grade. Se o dado não estiver lá, rode a cadeia de Markov de novo.
4. **Mudou a criação (2/1/1)?** As curvas mudam. As tabelas foram calculadas com início 1 e 3; recalcule para outros inícios.

---

## 7. Registro de decisões

**Fechado:**
- Escada de grades `1d6 Desv. / 1d6 / 1d8 / 1d8 Vant. / 1d12 Vant.`, alvos 4/5/6/7/8.
- Teto natural = valor máximo do dado; teto global 8; fim do "teto 6" como exceção.
- Esquiva = base da classe + INS + escudo − 2 × Corpo faltante; base 9/9/8/8/8.
- **Sem teto de Esquiva** — o maior valor do jogo é ~18 (Ladino).
- Escada de exigência de Corpo: `RD 1→1 · 2→3 · 3→5 · 4→7 · 5→8`; Armadura Familiar ignora 1.
- Dois escudos: leve +1 (todos), pesado +2 (talento do Combatente e do Arauto, sem Corpo); ambos ocupam uma mão.
- **Armadura Familiar é a única fonte de RD fora da armadura (+1).** `Defesa Aprimorada`, `Reflexos` e `Esquiva Aprimorada` foram removidos; o Ladino não tem bônus de Esquiva de classe nem de talento.
- Contusão: `min(max(0, COR − 2), teto da arma)` — desarmado/cajado 1, tacape/mangual 2, maça/martelo 3, **malho 5**.
- **RD total máximo 8** (armadura + Armadura Familiar + Origem).
- **`mid-low` = 1d6** (alvo 5,03) e **`hig` = 1d12 Vant.** (alvo 7,97).
- Ladino com a mesma resistência do Especialista/Arauto (~3,2–3,8 golpes) — **intencional**.
- Dano mínimo de 1 por golpe.
- Acerto exige **igualar ou superar** a Esquiva.
- **Armas:** todas abertas a todas as classes; ataque = `d20 + atributo regente` escolhido pelo jogador. Não há proficiência, categoria ou restrição de arma.
- **Treino:** sem treino = normal; treinado = **Vantagem**. Só a magia pune a falta de fluência na Forma (**Desvantagem**).
- **Antecedentes:** Origem escolhida; Ocupação sorteada em `1d12`; bônus de Ocupação em aberto.
- **Arauto** (antigo **Druida**): classe híbrida de fé; `+1` COR ou INS, `1d8`/`1d8`/`1d8`, Esquiva 8, Moral Base `+2`, **escudo pesado** como o Combatente. **Primor limitado a `+1` por Forma** e tabela com 35% de magia contra 45% do Arcanista — é o que garante o contrato: **abaixo do Combatente no combate, abaixo do Arcanista na magia**.

**Aberto (precisa de decisão):**
- Conjuradores 2x mais frágeis que o Combatente: **agendado — será corrigido com talentos**, não com regra de Esquiva.
- O Arauto com COR 6,50: o `+1` em COR é o que sustenta o lado marcial do híbrido (Vitalidade 30, acima do Arcanista e abaixo do Combatente). Mantém ou desce para `mid-low`?
- **Especialização por tipo de arma** (Corte/Perfuração/Contusão) substituiu a especialização por categoria: recalcular o dano esperado quando as entradas de classe forem fechadas.
- **Bônus de Ocupação** ainda não existem: a tabela do cap. 2 é provisória e não entra nesta conta.

---

*Fim do capítulo. Números gerados por [_sim_evolucao.js](_sim_evolucao.js) (cadeia de Markov exata, 9 rolagens).*
