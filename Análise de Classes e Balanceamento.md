# Análise de Classes e Balanceamento

**Versão:** 1 — diagnóstico
**Status:** documento de trabalho. **Não é regra** e **não é o capítulo 9**: não decide número nenhum. Ele audita o que os capítulos 3 e 9 afirmam e aponta onde a conta não fecha.
**Relação com os outros documentos:** o capítulo 9 continua sendo a autoridade numérica. Este texto é a pergunta que se faz *antes* de mexer nele; as correções propostas estão em [Proposta de Talentos e Classes](Proposta%20de%20Talentos%20e%20Classes.md).

> **Nota de atualização (2026-12-08):** este diagnóstico foi escrito antes da fusão dos talentos de classe nas tabelas d20 (`8789e3f`). Onde ele cita "Talento de Classe" ou "75% numérico" no Combatente, o capítulo já mudou. A leitura de jogabilidade atualizada — com a inversão de Corpo/Instinto já no cap. 3 e a virada do Especialista — está em [Avaliação das Classes v2](Avaliação%20das%20Classes%20v2.md).
>
> **Nota de atualização (2026-12-09):** o capítulo 3 foi reescrito com **chassi + poço de 8 talentos (escolhe 5) + tabela de crescimento de 6 rolagens**. Os diagnósticos **D1–D3** descrevem o estado anterior (tabela 100% sorteada); a estrutura nova resolve a falta de escolha e a assimetria dos talentos iniciais. Os números de atributos do cap. 9 seguem válidos; os derivados com talentos serão medidos à parte.

---

## 0. Método e premissas

Li os capítulos 0–9 e recalculei a matemática do capítulo 9 de forma independente.

- **A escada de evolução está correta.** Recalculei a cadeia de Markov do §2 para `1d6` partindo de 1 e obtive `4,01` no Nv 6 e `4,34` no Nv 7 — o capítulo publica `4,33` no Nv 7. Divergência de arredondamento, não de método. Uso a tabela do capítulo 9 como base sem reservas.
- **O capítulo 9 mede só defesa.** A coluna "Dano/ataque" do §5 é **dano recebido**, não causado: `34 ÷ 5,4 = 6,3` reproduz exatamente a coluna "Golpes até cair". Não existe nenhum modelo de **dano causado** no capítulo. Isso é o achado de método mais importante (D13), porque sem ele não há como precificar um talento ofensivo.
- **Montei o modelo que faltava.** Para todo dano causado abaixo:
  - Nv 10, atributos esperados do §4; Nv 1, atributos `3/1/1` de uma classe qualquer.
  - Inimigo de referência: **Esquiva 15, RD 4, ataque `+8`, dano `2d8+6` (média 15)** — a Abominação do §5 de 8.5.
  - Acerto exige **igualar ou superar**; dano mínimo 1; RD aplicada depois da contusão.
  - Armadura legal para o Corpo de cada classe no Nv 10 (isso já difere do cap. 9, que fixa RD 1 para o Ladino — ver D11).

**Unidades que uso:**

| Unidade | Definição |
| --- | --- |
| **eHP (rodadas)** | `Vitalidade ÷ (chance de acerto do inimigo × (15 − RD))` — quantas rodadas de exposição o personagem aguenta. |
| **DPS** | `ataques × chance de acerto × (dano médio da arma + atributo + bônus − RD do alvo)`. |
| **Índice de duelo** | `DPS × eHP` = dano total que o personagem entrega antes de cair. É uma medida **de duelo**, não de grupo: ignora utilidade, cura, controle e tudo o que é fora de combate. |

---

## 1. O que está sólido

Antes da crítica, o que eu não mexeria:

1. **A escada de grades `1d6-- / 1d6 / 1d8 / 1d8++ / 1d12++`** com alvos 4/5/6/7/8 é o melhor pedaço do sistema. Ela é monotônica, desacelera no teto e produz exatamente o comportamento que o cap. 9 descreve. Não é opinião: os desvios são ≤ 0,10 e o espaçamento entre grades é quase uniforme (1,07 · 0,87 · 1,04 · 1,03).
2. **O teto de RD 8 com dano mínimo 1.** É a decisão que impede o sistema de travar. Está certa e está bem justificada.
3. **A tripla moeda de armas (contusão fura RD, perfuração sangra, corte é neutro).** A *ideia* é excelente e resolve "armadura vira imunidade" sem magia. A *execução* está torta (D9), mas o desenho é bom.
4. **A Moral como eixo narrativo** e o Triunfo/Desastre amarrado a ela. É a melhor ideia de identidade do sistema: a sorte mexe no personagem, não no número.
5. **A resolução de conjuração em quatro passos** com CD negociada. É enxuta e escalável, e resolve o problema de listas de magia sem criar outra lista.

---

## 2. Os cinco problemas estruturais

São os que eu considero **graves** — mexem na experiência de mesa, não só na planilha.

### D1 — Os talentos iniciais não são simétricos: 6 × 1

O capítulo 3 chama de "Talentos Iniciais" coisas de naturezas diferentes. Contando **só o que é talento de verdade** (e não o chassi de conjuração):

| Classe | "Talentos Iniciais" | Sendo chassi de conjuração | **Talentos reais no Nv 1** |
| --- | :---: | :---: | :---: |
| Combatente | 6 | 0 | **6** |
| Ladino | 4 | 0 | **4** |
| Especialista | 5 | 0 | **5** |
| Arcanista | 4 | 2 (*Conjuração*, *Recuperação Rápida*) | **2** |
| Arauto | 4 | 2 (*Devoção*, *Conexão*) | **2** |

**O Combatente começa o jogo com três vezes mais features que o Arcanista**, e essa distância não fecha nunca: cada nível dá a mesma quantidade de coisa para todo mundo (3 testes de evolução + 1 rolagem de tabela). A desvantagem do Nv 1 é **permanente**.

O problema não é só a contagem — é a **força**. Compare o que cada um recebe no Nv 1:

- **Combatente:** *Versatilidade Marcial* (escolhe COR ou INS em qualquer arma corpo a corpo) + *Ambidestria* (dois ataques a pleno) + *Armadura Familiar* (+1 RD) + *Escudo Pesado* (+2 Esquiva) + *Proteger* + *Resiliência Marcial*.
- **Arcanista:** *Grimório* (3 magias e Vantagem nelas). Só.

**Causa:** o capítulo 3 mistura "o que a classe é" (chassi) com "o que você escolheu ser dentro dela" (talento) numa lista só, e cada classe mistura em proporção diferente.

**Onde corrigir:** capítulo 3 (todas as cinco classes) e capítulo 2 §2.3.

---

### D2 — A tabela do Combatente tem uma única porta de saída

O Pilar 5 promete "crescimento horizontal". Contando, entrada por entrada, **quanto de cada tabela apenas soma um número**:

| Classe | Entradas que só somam número | Fatia da tabela | O que abre opção nova |
| --- | --- | :---: | --- |
| **Combatente** | Vigor, Esp. Dano, Esp. Ataque, Treino, Golpe Poderoso | **75%** | **só** *Talento de Classe* (15%) |
| **Ladino** | Vigor ×2, Esp. Dano, Esp. Ataque, Treino | **70%** | *Nova Prof.*, *Mobilidade*, *Talento* (30%) |
| **Especialista** | Vigor, Esp. Dano, Esp. Ataque, Treino | **65%** | *Nova Prof.*, *Mente Prep.*, *Talento* (35%) |
| **Arauto** | Vigor, Treino, Esp. Ataque, Bênção + metade de *Primor* | **60%** | *Nova Magia*, *Primor* (Forma), *Talento* |
| **Arcanista** | Vigor, Treino + metade de *Primor* | **37%** | *Nova Magia*, *Nova Prof.*, *Mente Fort.*, *Talento* |

A leitura correta não é "marcial é chato, conjurador é legal" — é mais estreita e mais grave: **o Combatente é a única classe cuja tabela tem uma só entrada que abre opção.** Em dez níveis isso significa, na média, `6,75` rolagens numéricas contra `1,35` escolha de talento.

O Arcanista tem duas portas (*Nova Magia*, e *Primor* para uma Forma nova); o Arauto, idem. O Combatente tem uma — e ela é sorteada.

**Números:** o ganho acumulado esperado da tabela do Combatente em 9 níveis é `+1,35 ataque`, `+1,35 dano`, `+1,35 golpe poderoso`, `+5,4 Vitalidade` e **uma** escolha de talento de classe. Isso é *um* ponto de atributo e meio, espalhado por dez níveis.

**Onde corrigir:** capítulo 3.

---

### D3 — O talento de classe é um bilhete de loteria

A entrada "Talento de Classe" ocupa 10% (Ladino, Especialista, Arcanista) ou 15% (Combatente, Arauto) da tabela. Em 9 subidas de nível:

| Classe | p por nível | Esperado na campanha | P(ter ao menos 1) |
| --- | :---: | :---: | :---: |
| Combatente, Arauto | 15% | **1,35** | **77%** |
| Ladino, Especialista, Arcanista | 10% | **0,90** | **61%** |

**39% dos Arcanistas chegam ao Nv 10 sem nunca escolher um talento de classe.** E o poço é de 3 ou 4 opções, então a "identidade de classe" no topo é, na média, **uma escolha feita uma vez, no meio da campanha, sorteada**.

Some a isso: **a tabela não oferece escolha nenhuma.** Dois Combatentes que sobem dez níveis lado a lado podem terminar com `+2 ataque` e `+2 dano` um e `+8 Vitalidade` o outro, sem que nenhum dos dois tenha decidido nada. A variância não é *build*, é *sorte* — e ela não compensa em nada (não existe "compensação por azar" no cap. 9).

**Onde corrigir:** capítulo 3 (a tabela) e capítulo 2 §2.7 / 8.4 (a rolagem).

---

### D4 — A fragilidade do conjurador não tem conserto por talento

O cap. 9 §7 registra como decisão aberta: *"Conjuradores 2x mais frágeis que o Combatente: **agendado — será corrigido com talentos**"*. Isso é um erro de categoria, e a conta mostra por quê.

**eHP no Nv 10** (rodadas de exposição ao chefe `+8 / 15 de dano`):

| Classe | Vitalidade | Esquiva | RD | Dano recebido/rodada | **eHP** | vs. Combatente |
| --- | :---: | :---: | :---: | :---: | :---: | :---: |
| **Combatente** | 34 | 16,9 | 6 | 5,4 | **6,3** | 1,00× |
| **Ladino** | 25 | 18,0 | 3 | 6,6 | **3,8** | 1,7× |
| **Arauto** | 30 | 14,9 | 3 | 8,4 | **3,6** | 1,8× |
| **Especialista** | 28 | 14,9 | 3 | 8,4 | **3,3** | 1,9× |
| **Arcanista** | 22 | 14,9 | 2 | 9,1 | **2,4** | **2,6×** |

*O Combatente aqui usa **escudo pesado** (Esquiva 16,9). No índice de duelo do §5 ele usa **duas armas** — sem escudo, Esquiva 15,9, eHP 5,4 — porque é o build que maximiza dano. As duas leituras são válidas para builds diferentes; o número que importa é que a **distância até o Arcanista é de 2,4× a 2,6×** em qualquer uma delas.*

Isso já é pior que os "2×" do cap. 9. E piora no cenário que realmente acontece — **foco de fogo**:

> Três brutos (`+8 / 15`) escolhem o Arcanista. Dano por rodada: `3 × 0,70 × 13 = 27,3`. Com 22 de Vitalidade, ele cai em **0,81 rodada**. O Combatente, no mesmo cenário, aguenta **2,1 rodadas**.

O Arcanista morre **antes de agir** a partir do segundo turno da luta. Isso não é fragilidade gerenciável; é morte automática contra qualquer Mestre que jogue os inimigos como pessoas.

**Por que talento não conserta:**

1. **Não caberia no orçamento.** Fechar 2,6× exigiria ~+75% de Vitalidade (22 → 38) ou RD 2 → 8. Nenhum talento com preço razoável entrega isso.
2. **Não chega a todo mundo.** Ver D3: 39% dos conjuradores não recebem talento nenhum. Consertar um buraco **sistemático** num slot **aleatório** é consertar por sorteio — metade da mesa fica de fora.
3. **O buraco não é de número, é de regra.** O inimigo alcança qualquer um em um movimento (6.1: "Perto / Próximo / Longe", e engajar é automático). Não existe regra de **interposição**: o único jeito de proteger alguém é *Proteger* do Combatente, que é talento de uma classe só. Uma party sem Combatente não tem nenhuma ferramenta contra foco de fogo.

**Onde corrigir:** cap. 9 §7 (reclassificar a decisão), cap. 6 (regra de interposição) e cap. 3 (chassi dos conjuradores).

---

### D5 — O orçamento de atributos por classe não é uniforme

O cap. 9 §3 apresenta uma **escada uniforme** de grades com alvos 4/5/6/7/8. Mas as classes **gastam totais diferentes** nessa escada:

| Classe | Grades (alvo) | **Total do alvo** | Soma esperada no Nv 10 |
| --- | --- | :---: | :---: |
| **Ladino** | mid-low 5 + hig 8 + mid-hig 7 | **20** | **19,94** |
| **Especialista** | mid 6 + mid 6 + hig 8 | **20** | **19,77** |
| **Arauto** | mid 6 + mid 6 + mid 6 | **18** | **18,30** |
| **Combatente** | hig 8 + mid 6 + low 4 | **18** | **17,83** |
| **Arcanista** | low 4 + mid 6 + hig 8 | **18** | **17,83** |

**O Ladino tem 2,1 pontos de atributo a mais que o Combatente e o Arcanista** — e 2,1 é mais que **duas grades** inteiras. Não há nenhuma decisão registrada justificando esse orçamento: a escada é uniforme *por atributo*, e ninguém declarou a **cota por classe**. O resultado é que a classe que já tem a melhor Esquiva (INS `hig`) e o melhor talento de cena (*Domínio do Instinto*) é também a que soma mais pontos.

E o caso simétrico: **Combatente e Arcanista somam o mesmo total.** O tanque e o conjurador frágil têm a mesma quantidade de atributo; a diferença inteira está em *onde* ela foi gasta (COR 8 contra COR 4). Isso significa que o Arcanista não é "um Combatente que trocou corpo por magia" — ele é um Combatente **mais pobre**, porque o `low` em COR custa 12 de Vitalidade e não devolve nada.

**Onde corrigir:** cap. 9 §3–4 (declarar a cota) e cap. 9 §7.

---

## 3. Problemas de talento: o que não paga o slot

Aqui o problema não é estrutural — é que **entradas com a mesma probabilidade têm valor muito diferente**, e não há escolha para compensar.

### D6 — Vigor vale menos do que o slot sugere

`+3` ou `+4` de Vitalidade. O cap. 9 §6 diz "+3 Vitalidade ≈ 0,3 golpe", o que é honesto, mas não é o problema. O problema é **quando** ela paga: só quando você cairia. Num combate de 4 rodadas o Combatente toma `2,4 × 9 = 21,6` de dano contra 34 de reserva — os +4 de Vigor **não mudam o resultado**. É um seguro contra azar, não poder.

**Números:** no Ladino, Vigor ocupa **25% da tabela** (1–3 e 17–18) e entrega `6,75` de Vitalidade na campanha inteira — cerca de **0,55 golpe** no Nv 10. É a maior fatia de identidade da classe gasta no efeito mais chato do jogo.

### D7 — Entradas mortas ou armadilha

| Entrada | Classe | Problema |
| --- | --- | --- |
| **Segundo Fôlego** (1d6 PV por uma **ação**, 1×/descanso) | Combatente | Uma ação de ataque vale ~12 de dano; 3,5 de cura por uma ação é **pior que não usar**. Armadilha pura. |
| **Bênção** (+1 Moral Base, teto 8) | Arauto | A Moral Base do Arauto **já bate no teto 8 por volta do Nv 8–10** pela fórmula com `+2` (soma 18,30 ÷ 3 = 6,10 + 2 = 8,10). Bênção dá `+1` para uma estatística que ia chegar ao 8 sozinha. Quase morta; morta se rolada duas vezes. |
| **Nova Proficiência** (Armas Leves) | Arcanista | A adaga usa **Mente 7,97**; a espada curta usa **INS 5,90**. O talento entrega uma arma **pior**. Armadilha. |
| **Vigor** (duplicado) | Ladino | Duas entradas idênticas para o mesmo efeito fraco. |

### D8 — Ambidestria + Versatilidade Marcial: o melhor dano do jogo, de graça

Duas regras que, juntas, quebram a economia de ações:

- **5.5 Duas Armas:** dois ataques, o segundo com **Desvantagem**, e depois perde a reação.
- **Ambidestria:** "faz o segundo ataque **sem Desvantagem e sem perder sua reação**".

Com **Versatilidade Marcial** (usa COR em qualquer arma corpo a corpo), o Combatente empunha duas machadinhas `1d8` com COR 7,97 e ataca **duas vezes a pleno**:

| Build do Combatente (Nv 10, alvo RD 4) | Dano por rodada |
| --- | :---: |
| **Duas machadinhas + Ambidestria** | **11,9** |
| Malho (contusão, ignora a RD) | 9,4 |
| Alabarda `1d12` | 7,4 |

`11,9` é **+26% sobre o melhor build de duas mãos** e **+34% sobre o Ladino flanqueando**. O custo é não usar escudo (−1 Esquiva) — uma pechincha. Resultado: **existe um build certo** para o Combatente, e ele é o que ignora a tabela de armas.

### D9 — Perfuração é tributada duas vezes

5.5: a perfuração **sofre penalidade de ataque igual à RD do alvo** e **ainda** sofre a RD no dano, em troca de `+1` de dano e uma chance de sangrar. Contra RD 4:

| Ataque (Nv 10, ataque +8, alvo Esquiva 15 / RD 4) | Acerto | Dano/golpe | **DPS** |
| --- | :---: | :---: | :---: |
| Espada curta, **corte** | 70% | 8,5 | **5,95** |
| Espada curta, **perfuração** | **50%** | 9,5 | **4,75** |
| Adaga, **perfuração** | **50%** | 8,5 | **4,25** |

A penalidade de RD no ataque custa **20 pontos percentuais** de acerto a `−4`; o `+1` de dano devolve ~11%. **Perfuração é estritamente pior contra qualquer RD ≥ 2** e só ganha contra alvo sem armadura. Isso inverte o arquétipo: o Ladino — a classe de precisão — é a **pior** classe contra um cavaleiro de armadura, e o Combatente tem o único acesso ao malho (`RD 5` ignorada), que é a resposta certa.

### D10 — "Vantagem em todo um atributo" esvazia Origem e Ocupação

*Domínio do Instinto* (Ladino) e *Domínio da Mente* (Especialista) dão Vantagem em **todos** os testes do atributo fora de combate. Vantagem em d20 vale `+3,3` (o cap. 9 §6 já calcula isso). Ou seja: **o talento entrega três pontos e meio de atributo, de graça, no Nv 1, num pilar inteiro** — mais do que uma grade inteira de evolução.

O cap. 0 §7.2 já registra a consequência: "funciona como 'perícias: sim' e esvazia a Vantagem situacional da Ocupação". Confirmo o diagnóstico e acrescento o número: o talento vale **~10×** um `+1` normal.

---

## 4. Problemas de modelo

### D11 — RD fixa contra dano crescente: o tanque fica relativamente mais fraco

RD é um número fixo; o dano do inimigo cresce com o Corpo dele. Consequência: **a armadura vale muito no Nv 1 e pouco no Nv 10.**

| | Nv 1 (bandido `+2 / 1d6+2`) | Nv 10 (chefe `+8 / 2d8+6`) |
| --- | --- | --- |
| Combatente: Vitalidade | 19 | 34 |
| Combatente: RD | 3 (brunea + Armadura Familiar) | 6 (completa + Armadura Familiar) |
| Dano que passa por golpe | `5,5 − 3 = 2,5` | `15 − 6 = 9` |
| % do dano bloqueado | **55%** | **40%** |
| **eHP** | **12,7 rodadas** | **6,3 rodadas** |

O eHP do Combatente **cai pela metade** do Nv 1 ao Nv 10. O Arcanista também (`4,1` → `2,4`). O sistema fica ~2× mais letal no fim da campanha sem que nenhum capítulo diga isso — e justamente quando o personagem deveria estar no auge. Pode ser intencional ("pé no chão"), mas então precisa ser **declarado**, e o número de dano do bestiário precisa ser reaferido com isso em conta.

Detalhe relacionado: o cap. 9 fixa **RD 1 para o Ladino**, mas armadura não exige proficiência, só Corpo (5.4). Com COR 5,03 o Ladino qualifica para **RD 3** sem penalidade de Esquiva. A tabela do §5 subestima o Ladino em 2 de RD — e ele passa de `3,2` para `3,8` golpes.

### D12 — Recuperação assimétrica: orçamento contra permissão

- **Arcanista:** 8h de sono recupera **todos** os pontos de Mente. É um **orçamento diário** que o jogador controla.
- **Arauto:** cada descanso completo move a Moral **1 ponto** em direção à Base; o resto depende de "atos de devoção, a critério do Mestre".

O conjurador que paga **Moral** tem uma recuperação **~8× menor** que o que paga **Mente**, e o excedente é resolvido por **permissão do Mestre**. Isso é ruim duas vezes: desbalanceia as duas classes e transfere ao Mestre uma decisão que deveria ser do jogador.

### D13 — O capítulo 9 não mede ataque, e o script que gerou os números não está no repositório

- O §5 mede apenas **defesa**. Não há tabela de **dano causado por classe**, de **rodadas para matar**, nem de **orçamento ofensivo**. Sem isso, qualquer talento ofensivo novo é precificado "no olho" — o oposto do que o próprio cap. 9 §6 manda fazer.
- O cap. 9 fecha com "Números gerados por `_sim_evolucao.js`". **O arquivo não existe no repositório.** Pela regra do §6 ("se o dado não estiver lá, rode a cadeia de Markov de novo"), hoje não há como atender à própria regra.

### D14 — O Combatente é obrigatório (consequência de D4)

*Proteger* é o único talento de interposição do jogo e é exclusivo do Combatente. Uma party de Ladino + Especialista + Arcanista + Arauto não tem **nenhuma** ferramenta contra foco de fogo. O sistema diz que "qualquer Origem pode seguir qualquer Classe", mas não que "qualquer composição é jogável" — e na prática não é.

---

## 5. Veredito por classe

| Classe | Força real | Buraco | DPS | eHP | Índice de duelo |
| --- | --- | --- | :---: | :---: | :---: |
| **Combatente** | Melhor dano, melhor eHP, melhor armadura, única interposição | Tabela 75% numérica e **uma só porta de saída**; build dominante único (duas armas) | 11,9 | 5,4 | **64,0** |
| **Arauto** | Híbrido de fé: Moral 8, magia + corpo | Recuperação por permissão do Mestre; Bênção morta; teto de magia abaixo do Arcanista | 9,2 | 3,6 | **32,7** |
| **Ladino** | Maior total de atributos, melhor Esquiva, melhor fora de combate | Pior contra armadura (D9); tabela gasta 25% em Vigor | 8,9 | 3,8 | **33,7** |
| **Especialista** | Melhor Mente, melhor suporte de cena | **Nenhuma identidade de combate** — é um Combatente pior | 8,6 | 3,3 | **28,5** |
| **Arcanista** | Maior teto (magia) e maior variedade | Morre em 0,8 rodada sob foco; 39% sem talento de classe | 9,2 | 2,4 | **22,1** |

*DPS e eHP aqui são do **melhor build de cada classe** — para o Combatente, duas armas (sem escudo, Esquiva 15,9). Com escudo pesado o eHP dele sobe para 6,3 e o DPS cai para 9,4; o índice fica em ~59. Nos dois casos ele está ~1,8× acima da mediana.*

Leitura do quadro:

- **Em combate, o Combatente é ~1,9× a mediana.** Não é o "tanque que dá apoio": é o que decide a luta.
- **Fora de combate, o Ladino é o melhor** (maior total + Domínio do Instinto) e o Especialista o segue de perto.
- **O Especialista é o mais perdido.** Ele não tem nem o dano do Combatente, nem a Esquiva do Ladino, nem a magia dos conjuradores, nem eHP. O que ele tem (Vantagem em Mente, alquimia, medicina) é poderoso mas **não participa do combate**, que é onde os personagens morrem. É a classe que mais precisa de identidade própria.
- **O Arcanista é o mais frágil de longe** e o que mais depende de o Mestre não jogar os inimigos de forma competente.

*Ressalva honesta:* o índice de duelo mede só combate 1×1. Ele não captura controle, cura, utilidade nem a cena social — onde o Ladino e o Especialista são fortes. Use-o como termômetro, não como nota final.

---

## 6. O que eu faria, em ordem

| # | Ação | Resolve | Custo |
| :---: | --- | --- | --- |
| **1** | Separar **chassi** de **talento** em todas as classes e igualar o Nv 1 em **2 talentos reais** | D1 | Médio — reescreve o cap. 3, mas não muda a matemática |
| **2** | Trocar o "Talento de Classe" sorteado por **escolha garantida no Nv 4, 7 e 10** | D3, metade de D2 | Baixo — três linhas no cap. 2 §2.7 |
| **3** | Acrescentar ao cap. 9 o **modelo de dano** (DPS, rodadas para matar, orçamento ofensivo) e subir o `_sim_evolucao.js` | D13 | Baixo — é tabela, não regra |
| **4** | Declarar a **cota de atributos por classe** e normalizar (18/20/20/18/18 → 19 ou 20) | D5 | Baixo — uma grade em cada uma das 5 classes |
| **5** | **Regra de interposição** no cap. 6 + reação defensiva de chassi para os conjuradores | D4, D14 | Baixo — uma regra e uma feature por conjurador |
| **6** | Reprecificar as entradas mortas (Vigor, Segundo Fôlego, Bênção, Nova Prof. do Arcanista) | D6, D7 | Baixo |
| **7** | Nerf de **Ambidestria** e correção da **perfuração** | D8, D9 | Baixo — uma linha cada |
| **8** | Encolher **Domínio** de "atributo inteiro" para uma lista nomeada | D10 | Baixo |

As correções 1–8 estão escritas, com números e texto de regra, em [Proposta de Talentos e Classes](Proposta%20de%20Talentos%20e%20Classes.md).

---

*Fim da análise. Nenhum número deste documento entra em jogo sem passar pelo capítulo 9.*
