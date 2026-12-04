# Avaliação da v4 — Triskel

**Escopo:** leitura integral de `v4/` (0 a 8), comparação com `v3/` e com as decisões fechadas no `0 Documento de Design.md`. Números verificados por cálculo (método no Anexo A).
**O que este documento é:** revisão de design e balanceamento, com diagnóstico, números e propostas. Não altera nenhum arquivo de regra.

---

## Veredito em seis linhas

1. A **execução editorial da v4 é boa**: a separação Origem / Classe / Ocupação está coerente nos 8 capítulos, não sobrou termo de cenário nos arquivos de regra, as referências cruzadas conferem.
2. O **motor continua sólido**, mas a v4 decidiu *não mexer* em nada do chassi (`0 Documento de Design.md` §11.4, "o que não será tocado"). Isso significa que ela **herdou todos os desequilíbrios do v3** — e a avaliação abaixo é, em boa parte, sobre eles.
3. A v4 **introduziu dois desequilíbrios novos**: o orçamento de poder das Origens não é um orçamento de verdade (Fomoriano ≫ Humano) e o "Domínio" virou Vantagem global em um pilar inteiro do jogo (Ladino e Especialista).
4. O ponto mais frágil do livro é o **custo de magia por classe**: a promessa "magia é risco, não recurso" não se sustenta, e o Druida e o Arcanista não pagam o mesmo preço.
5. O segundo ponto mais frágil é **RD e Esquiva sem teto**: existem combinações em que o personagem fica literalmente invulnerável a inimigos de nível médio.
6. A **evolução de atributos não faz o que o livro diz que faz**: ela converge, não diferencia. A distribuição inicial `2,1,1` praticamente não importa no nível 10.

**Notas:** chassi 8/10 · execução editorial da v4 7,5/10 · balanceamento 5/10 · completude (Guia de Cenários ausente) 6/10.

---

## 1. TOP 10 — o que precisa de decisão

| # | Problema | Onde | Gravidade |
|---|---|---|---|
| 1 | **RD sem teto → invulnerabilidade.** RD 8 (armadura completa 5 + Pele Densa 1 + Experiência de Combate 2) anula todo dano de Bandido (1d6+2, máx. 8) e quase todo de Lobo/Saqueador. | 2.2, 3.1, 5.4, 8.5 | **P0** |
| 2 | **Druida e Arcanista não pagam o mesmo preço.** Arcanista recupera *todo* o Mental em 8h; Druida recupera *1 ponto de Moral* por descanso completo. Em aventura de vários dias, a magia do Druida é um recurso de uso único. | 3.4, 3.5, 7.2 | **P0** |
| 3 | **Custo de magia não é risco, é recurso generoso.** O custo só existe na falha; com Vantagem em magia registrada, um Arcanista de nível 10 tenta ~20–30 conjurações por dia. | 7.2, 7.5 | **P0** |
| 4 | **Controle está subprecificado em relação a dano.** 1d6 = CD 10, mas *Paralisado por 1d4 rodadas* = CD 16 — e Paralisado é "acertos críticos automáticos". | 7.6, 7.7, 6.13 | **P0** |
| 5 | **Evolução converge em vez de diferenciar.** Um 1d8 partindo de 1 chega a ~6,1; partindo de 3 chega a ~6,7. A assimetria desaparece. | 2.4, 2.7, 8.4 | **P0** |
| 6 | **Magias registradas sem teto + Vantagem.** "Nova Magia" não tem limite; "Vantagem ao conjurar registradas" é a maior fonte de poder do conjurador. | 3.4, 3.5, 7.5 | **P1** |
| 7 | **Origens com orçamento quebrado.** RD 1 permanente (Fomoriano) vs. 2 proficiências quase inúteis (Humano). | 2.2 | **P1** |
| 8 | **A Lança é a melhor arma do jogo** (1d12, Simples, 5 po, ainda com regra de haste/Antecipar). Torna "Armas Marciais" e a proficiência de classe quase irrelevantes. | 5.5, 6.8 | **P1** |
| 9 | **Esquiva empilhável sem retorno decrescente** (até ~24 no Ladino), enquanto monstros médios têm +4/+5 de ataque. | 3.2, 5.4, 6.9 | **P1** |
| 10 | **O capítulo 9 (Guia de Cenários) foi prometido e não existe.** Sem ele, "RPG genérico" é uma afirmação, não uma entrega. | Design §11.1 | **P1** |

**Também no radar (ver §3, §7, §9 e §12):** a Moral é volátil demais para ser moeda; a proficiência de ferramenta é ambígua ("profissão **ou** kit"?); não há dano mínimo; `Confuso` e `Adormecido` não existem; arco não tem penalidade de distância.

---

## 2. O que a v4 acertou (não jogar fora)

- **Origem / Classe / Ocupação** está bem resolvido e consistente em 2.2, 2.3, 2.5, 4.1, 4.5, 5, 6.9. A regra "armas são território da Classe" é repetida nos lugares certos.
- **Percepção como indício** (1.6) é a melhor página do livro. "O dado revela o arranhão, não a conclusão" é uma regra de OSR de verdade e resolve o teste de percepção chato.
- **Testes sociais** (1.5) com receptividade 3d6 + ajuste por qualidade do argumento é uma adição forte e barata.
- **Ladino × Especialista** foi separado de forma honesta: as ferramentas não se cruzam mais na progressão, e a fronteira está escrita nas duas classes.
- **Genericização** concluída: nos 8 arquivos de regra não há "Miska", "Tuatha", "Tir na Nog", "Caladmor", "Triskelion" nem "Zona de Exclusão". As referências cruzadas conferem (verifiquei todas as "Capítulo X" / "Seção Y.Z").
- **Receptividade 3d6** substituiu Hostilidade 0–20 e agora casa com o Capítulo 1.

---

## 3. O problema central: a moeda do sistema é Vantagem, não atributo

Antes de olhar classe por classe, é preciso nomear a economia real. O motor é `d20 + atributo` vs CD. Nessa escala:

| Recurso | Valor real | Equivalente aproximado |
|---|---|---|
| +1 de atributo | +1 no d20 | **+5 pontos percentuais** |
| Vantagem | média 13,8 em vez de 10,5 | **+3,3 no d20 ≈ +16,5 p.p.** |
| 1 ponto de Esquiva | −1 no ataque inimigo | **−5 p.p.** de acerto inimigo |
| +3 Vitalidade | ~0,3 golpe | ~1/3 de um acerto |
| +1 RD | −1 dano por golpe | ~+2 a +3 Vitalidade num combate de 5 golpes |

**Consequência 1 — Vantagem é ~3,3 pontos de atributo.** Portanto os talentos que dão Vantagem *em um pilar inteiro* valem mais que qualquer `+1` da tabela:

- **Domínio Sensorial (Ladino, 3.2):** Vantagem em *todos* os testes de Sensorial fora de combate. Em um jogo sem perícias, isso cobre furtividade, escalada, fechaduras, armadilhas, rastreamento e percepção — ou seja, **quase todo o pilar de exploração**.
- **Domínio Mental (Especialista, 3.3):** o mesmo para investigação, conhecimento, persuasão, enganação, medicina e reparos — **quase todo o pilar social e técnico**.

Isso é maior que qualquer coisa que Combatente, Arcanista ou Druida recebam fora de combate. Enquanto o Combatente não tem *nada* fora de combate, duas classes têm Vantagem permanente em 2/3 dos testes do jogo. O objetivo declarado ("sem perícias, ficha pequena") é furado por baixo: os Domínios funcionam como "perícias: sim" para duas classes.

**Consequência 2 — a tabela de talentos é incomparável.** "+4 Vitalidade" vale ~0,4 golpe; "Vantagem em todas as salvaguardas de Sensorial" vale ~+3,3. Não existe taxa de câmbio na tabela, e é por isso que ela está desbalanceada (ver §5).

**Consequência 3 — a escada de CD está calibrada para nível alto.** Com +3 (personagem competente no nível 1): Fácil 12 = **60%**, Normal 15 = **45%**, Difícil 18 = **30%**, Extremo 21 = **15%**. A escada só fica confortável com +6 (Fácil 75%, Normal 60%, Difícil 45%). Se "Normal" deve significar ~65%, a escada está **um degrau acima** do que a escala 0–8 suporta nos níveis 1–4 — o que faz o personagem de nível baixo parecer incompetente em tarefas que deveriam ser rotina.

**Consequência 4 — a Moral é volátil demais para ser moeda.** Todo personagem começa com Moral **2** (o piso da fórmula) e a escala vai até 8 — ou seja, **1 ponto = 25% da escala**. E 10% de *todos* os testes do jogo (Triunfo/Desastre) movem a Moral em ±1, além de: Teste de Sorte (±1), Intervenção Narrativa (−1), conjuração druídica (falha −1, Desastre −2) e os ajustes narrativos do Mestre. Numa sessão de ~40 rolagens, esperam-se ~2 Triunfos e ~2 Desastres — um passeio aleatório de ±2 em uma escala de 8. O resultado é "chicotada moral": o valor que deveria medir convicção acaba sendo dirigido por dados, e não por história. Para o Druida, que **conjura com essa mesma Moral**, um Desastre em combate custa 1/3 do orçamento diário de magia.

> **Proposta:** publicar a tabela de câmbio do §3 como ferramenta de design (uma página no Apêndice) e usá-la para revisar todo talento e todo traço. Sem isso, cada nova habilidade é calibrada no olho.

---

## 4. Evolução das classes — o ponto que mais precisa de conserto

### 4.1 O que a regra faz de verdade

A regra é "role o dado da classe; se o resultado for **maior** que o valor atual, +1" (2.7, 8.4). São **9 subidas de nível** (2 a 10), três dados por nível. A probabilidade de subir é `(D − v)/D`, que **cai conforme o atributo sobe**. Logo: atributos baixos sobem rápido, atributos altos sobem devagar. É uma regra **regressiva à média**.

### 4.2 Atributo esperado no nível 10 (método no Anexo A)

| Classe | FIS | MEN | SEN | Soma | Vitalidade no Nv 10 |
|---|---|---|---|---|---|
| Combatente (1d10 / 1d8 Desv. / 1d8) | 7,4 | 4,8 | 6,1 | 18,3 | **32,3** |
| Ladino (1d8 / 1d8 / 1d8 Vant.) | 6,1 | 6,1 | **7,6** | 19,7 | 28,2 |
| Especialista (1d8 Desv. / 1d8 Vant. / 1d8) | 4,8 | **7,6** | 6,1 | 18,5 | **24,5** |
| Arcanista (1d6 / 1d10 / 1d8) | 5,2 | 7,4 | 6,1 | 18,7 | 25,7 |
| Druida (1d8 / 1d8 / 1d8) | 6,7 | 6,1 | 6,1 | 18,8 | 30,0 |

*Druida considerando o `+1` de classe em FIS; com o `+1` em SEN, troque FIS e SEN. O Arcanista tem FIS 1d6 com teto 6, que de fato não morde (ver 4.4).*

### 4.3 Três consequências que o livro não percebeu

**(a) A distribuição inicial quase não importa.** Partindo de 1 e partindo de 3, com o mesmo 1d8:

| Início | Atributo esperado no Nv 10 | Diferença |
|---|---|---|
| 1 | 6,1 | — |
| 3 | 6,7 | **0,6** |

No nível 1 a diferença é de **2 pontos** (10 pontos percentuais). No nível 10 é de 0,6 (3 p.p.). Ou seja: **a escolha de atributos na criação (2.4) tem consequência quase só nos 3 primeiros níveis.** O jogador otimiza no escuro.

**(b) "Evolução assimétrica" vira homogeneização.** Todos terminam entre 4,8 e 7,6, e a soma total fica entre 18,3 e 19,7. A diferença entre classes é de **1,4 ponto de atributo no total** — ruído. O que era para ser "cada classe cresce diferente" termina como "todo mundo vira um generalista de 6".

**(c) Os dados "Desvantagem" não criam identidade, criam só lentidão.** 1d8 Desv. partindo de 1 chega a 4,8; partindo de 3, a 5,3. Comparado a um 1d8 normal partindo de 1 (6,1), o "Desvantagem" fica **~1,2 ponto atrás para sempre**. Não é "o Combatente é ruim de Mental" — é "ele é um pouco pior, sempre", o que é exatamente o que os outros dados já fazem.

### 4.4 O teto 6 do 1d6 é texto morto

`1d6` partindo de 1 chega a **5,2** no nível 10. O teto 6 **quase nunca é atingido** — só por quem tiver sorte acima da média. Então:

- a regra "teto 6 para 1d6" (1.2, 2.7, 8.4) gasta parágrafos para quase nunca valer;
- quando vale, ela **pune** o jogador que rolou bem (perde o excedente);
- e o Arcanista com FIS 6 ainda pode vestir armadura completa (exigência Físico 6, 5.4), o que é uma coincidência infeliz.

**Proposta:** ou eliminar o teto 6 (todos os atributos capam em 8 e o 1d6 só cresce mais devagar — o que já acontece), ou trocar por um teto de *classe* explícito e visível na ficha ("Físico máximo 6 — corpo franzino"), assumindo o trade-off.

### 4.5 A "válvula de teto" é um incentivo perverso

2.7/8.4: "se o atributo já atingiu o teto, ganhe +1 Vitalidade **ou faça 1 teste extra em outro atributo**". Ou seja: **maximizar um atributo acelera os outros**. Combinado com o cap 6 do 1d6, o Arcanista que satura FIS em 6 passa a ganhar testes extras para MEN/SEN. O sistema premia saturar, não equilibrar — o oposto da intenção.

**Proposta:** trocar a válvula por um **consolo de falha**: "se o dado não superar o valor atual, você ainda ganha +1 de Vitalidade máxima." Isso (i) dá sensação de progresso em todo nível, (ii) torna o teto irrelevante, (iii) elimina a re-rolagem.

### 4.6 Propostas para a evolução (escolher uma)

| Opção | Como funciona | Prós | Contras |
|---|---|---|---|
| **A. Determinística** | Cada nível: +1 no atributo primário da classe (até 8) e +1 à escolha entre os outros dois. | Fim da conversão, build planejável, zero rolagem. | Perde o "dado" como sabor. |
| **B. Dado como recurso** | Cada nível: role 3 dados da classe; cada resultado **≥ 6** vale +1 para o atributo correspondente (sem comparar com o valor atual). | Mantém assimetria (dado melhor = mais chances), acaba a convergência. | Mais "sorte pura"; precisa de teto. |
| **C. Híbrida (recomendada)** | +1 fixo no primário; role os outros dois dados e aplique +1 se o resultado superar o valor atual; consolo de +1 Vitalidade em falha. | Mantém o ritual do dado, cria identidade (o primário sempre cresce) e acaba com a válvula. | Uma linha a mais de regra. |
| **D. Manter e assumir** | Escrever no livro: "atributos convergem por design; a identidade vem da classe e dos talentos". | Custo zero. | Explicita que a criação não importa. |

---

## 5. Talentos

### 5.1 Entradas mortas

| Classe | Entrada | Problema |
|---|---|---|
| Ladino | 13–14 **Nova Proficiência** (Armas Marciais) | Vale **uma vez**. Depois disso, 10% da tabela é re-rolagem. |
| Especialista | 14–16 **Nova Proficiência** (Marciais **ou** Projéteis) | Vale **duas vezes** no máximo. |
| Combatente | 13–15 **Defesa Aprimorada** (máx. +2) | Morre no 2º acerto (15% da tabela). |
| Combatente | 16–17 **Experiência de Combate** (máx. +2) | Idem (10%). |
| Druida | 17 **Bênção** | Número único (5%); morta se a Moral Base já é 8 — e no Nv 10 ela **é** 8. |

Somando, um personagem de nível 10 rola ~9 vezes e encontra 1–3 entradas mortas. O livro manda "role novamente até obter resultado válido" — ou seja, **a tabela real de nível alto é outra tabela**, com as entradas comuns (Vigor) sobre-representadas.

### 5.2 A entrada dominante: Vigor

**Vigor é a única entrada sem teto** (Combatente +4, Druida +4, demais +3) e é das mais comuns (15%). Com 9 rolagens, espera-se 1,4 acertos de Vigor = **+5,6 de Vitalidade só de tabela**. Um Combatente que role Vigor 3 vezes fica com +12 (Vitalidade ~44), contra ~24 de um Especialista. A diferença de resistência entre classes passa a ser decidida por sorte de tabela, não por arquétipo.

**Proposta:** capar Vigor (ex.: "+4, máximo +12") ou trocar por "+1 Vitalidade por nível" fixo para todas as classes.

### 5.3 O "Talento de Classe" (19–20) costuma ser pior que a faixa comum

Comparando o valor real:

| Talento | Efeito | Valor real |
|---|---|---|
| Combatente — **Eficiente** | 1 no dano vira máximo (1d12) | ~+0,9 de dano por golpe |
| Combatente — **Com Tudo** | 1º acerto do combate dobra os dados | ~+6,5 de dano **uma vez por combate** |
| Ladino — **Dano de Precisão** | Vantagem no dado de dano se não mover | ~+1,3 de dano por golpe |
| Especialista — **Ponto Fraco** | 1×/combate ignora a RD | Forte contra alvo blindado, nulo contra o resto |
| Arcanista — **Canalizador Arcano** | 1d4 Vitalidade por −2 na CD | **~+10 p.p. de sucesso** (forte) |
| Arcanista — **Foco Arcano** | re-rola conjuração por 1 Moral | **Forte** (re-rolagem vale ~+5) |
| Druida — **Devoção Duradoura** | +1 Moral em 1 conjuração por descanso | Fraco (+5 p.p., 1×/dia) |

A faixa "uau" (10–15% da tabela) entrega coisas piores que "Especialização em Ataque" (+1 permanente, 15%). É o oposto do que a curva de excitação pede.

### 5.4 Propostas

1. **Role 2, escolha 1.** Rola-se 2d20 e o jogador fica com uma das duas entradas. Mantém o sabor OSR e acaba com o "nível perdido".
2. **Caps em tudo**, inclusive Vigor.
3. **Reescrever os Talentos de Classe** para que valham ≥ uma faixa comum. Regra de bolso: um Talento de Classe deve valer **+3 p.p. permanentes** ou **uma ação extra por combate**.
4. **Uma linha de "Talento de Classe" por nível 5 e 10 escolhida** (não rolada) para dar direção de build.

---

## 6. Balanceamento por classe

### 6.1 Combatente — o mais forte do jogo

**Por quê:** FIS 1d10 (Vitalidade 32 no Nv 10), RD, Esquiva, todas as armas, `Ambidestria` **inicial**, `Versatilidade Marcial` (usa o maior entre FIS e SEN) e a melhor tabela.

- **Ambidestria** remove a Desvantagem **e** a perda de reação do segundo ataque. Como o dano soma o atributo, duas armas dobram o bônus: no Nv 1, 2×(1d6+3) = 13 contra 1d12+3 = 9,5 (**+37%**); no Nv 10, 2×(1d6+7,4) = 16,8 contra 13,9. Ele também dobra as chances de Triunfo. **E o equipamento inicial da classe não oferece a segunda arma** — a melhor tática da classe não está no kit.
- **Versatilidade Marcial** é ambígua: "usar Físico ou Sensorial com qualquer arma corpo a corpo" *sobrepõe* a coluna Atributo da tabela de armas? Se sim, ele ignora a restrição de atributo das armas (ex.: usar SEN com Machado). Precisa de uma frase.
- **Nada fora de combate.** O Combatente é a única classe sem nenhuma ferramenta no pilar de exploração/social (o Arcanista e o Druida têm magia de utilidade; o Ladino e o Especialista têm Domínio).

**Propostas:** (i) `Ambidestria` só remove a Desvantagem, mantendo a perda de reação (ou exige armas leves); (ii) dar-lhe um talento de **liderança** (`Comando`: gastar 1 Moral para dar a um aliado uma reação ou re-rolagem), o que também justifica "protetor dos aliados"; (iii) incluir a segunda arma no equipamento inicial.

### 6.2 Ladino — o mais forte fora de combate, e não é um assassino

- **Domínio Sensorial** = Vantagem em todo o pilar de exploração (§3).
- **Nenhum dano extra.** "Oportunista" dá Vantagem no *dado de dano* quando flanqueia: com 1d8 isso vale **+1,3**, não um ataque furtivo. O Ladino bate *menos* que o Combatente e tem as mesmas armas de precisão.
- **Esquiva empilhável:** 8 + SEN 8 + 3 (escudo grande) + 1 (classe) + 2 (Defesa) + 2 (Reflexos) = **até 24**; com o SEN esperado de ~7,6 no Nv 10, **23,6**. Contra um Guarda (+4), isso é acertar em 20 = **5%**; contra o Saqueador (+5), 19+ = **10%**. Mesmo sem os dois talentos de Esquiva (~20–21), fica em 20–25%.
- **Duas entradas de Esquiva** (15–16 e 17–18) + a de classe + o escudo = +8 de Esquiva. Não há retorno decrescente.

**Propostas:** (i) criar **Golpe Preciso** de verdade (ex.: +1d6 quando tem Vantagem/flanqueia/surpreende, 1× por turno, teto +3d6); (ii) **teto de Esquiva** (ex.: 8 + SEN + 3, itens/talentos contam dentro do teto) ou converter o excedente em RD; (iii) trocar Defesa/Reflexos por algo não-Esquiva.

### 6.3 Especialista — o mais fraco, e por três motivos

1. **FIS 1d8 Desvantagem** → Vitalidade ~24,5, a menor do jogo. Ele não aguenta a linha de frente, e sua arma é de precisão (adaga/sabre), o que o obriga a ficar perto.
2. **Economia de ações ruim.** `Olho Tático` gasta **uma ação inteira** para dar Vantagem a **um** ataque de **um** aliado (~+3,3 uma vez). `Golpe de Estudo` gasta a reação para um contra-ataque (bom, mas reativo).
3. **A identidade ("bardo sem magia", "erudito") não tem mecânica.** Domínio Mental dá Vantagem genérica; não há nada de "presença", "plano" ou "improviso".

**Propostas:** (i) `Olho Tático` como **reação ou ação bônus** (1× por rodada); (ii) `Preparo`: antes do combate, 10 minutos para preparar uma dose/bandagem/óleo que dá um efeito concreto; (iii) `Improvisar`: usar Mental no lugar de outro atributo 1× por cena; (iv) FIS 1d8 normal (sem Desvantagem) — a fraqueza dele já é o estilo.

### 6.4 Arcanista — só tem uma vantagem real: a soneca

No Nv 10: MEN ~7,4 (+3 Primor = **+10,4** de conjuração) e Vitalidade 25,7. **O Druida tem +8 de Moral Base (+3 Primor = +11) e Vitalidade 30.** O Arcanista só ganha em **recuperação** (8h = tudo) e em aprender magias de pergaminhos.

- A "disciplina" não tem mecânica: nenhuma preparação diária, nenhum custo de grimório, nenhuma restrição de armadura (nem falha arcana!). Um Arcanista pode vestir armadura completa se chegar a FIS 6.
- **Não há regra "sem grimório, não conjura"** — o Druida tem ("sem o amuleto, não pode conjurar", 3.5), o Arcanista não.

**Propostas:** (i) **Preparo Arcano**: ao amanhecer, prepara 3 magias do grimório; conjurar uma preparada dá +1 (e o grimório passa a ser um item que pode ser perdido/roubado); (ii) restrição leve de armadura (Desvantagem em conjuração com RD ≥ 3); (iii) dar-lhe **3 Formas** em vez de 2, como contrapartida à fragilidade.

### 6.5 Druida — o melhor conjurador e o pior cliente da própria economia

- **Moral Base chega a 8 no Nv 10** (`((6,7+6,1+6,1)÷3)+2 = 8,27 → 8`). Ou seja: **conjura melhor que o Arcanista no fim da campanha**, com +4 de Vitalidade e FIS 1d8.
- Mas **Moral é o atributo mais taxado do jogo**: serve para conjurar, para salvaguarda contra medo, para Teste de Sorte, para Intervenção Narrativa e para o Triunfo/Desastre de qualquer teste. O Druida **não pode usar Intervenção Narrativa nem Teste de Sorte** sem enfraquecer a conjuração — dois subsistemas do Capítulo 8 ficam proibidos na prática.
- **Recuperação:** 1 ponto por descanso completo. Em uma expedição de 5 dias, o **orçamento** de falhas do Arcanista é ~7 por dia reiniciado à noite (≈35 no total); o do Druida é 8 + 1×4 = **12**, sem nada entre um dia e outro. Em uma aventura de 1 dia, o Druida é até melhor. **O custo foi calibrado para uma aventura de um dia e quebra em campanha** — e não existe recuperação *dentro* da aventura (o Arcanista tem a soneca de 4h; o Druida não tem nada).
- **Desastre = −2 Moral** (1 da falha + 1 do desastre). E o limiar "margem ≥ 8" fica perigoso porque o **bônus efetivo** do Druida é a própria Moral: ele gasta Moral para conjurar, para Teste de Sorte, para Intervenção Narrativa e para o Triunfo/Desastre — e recupera 1 por dia. Espiral: falha → Moral cai → conjura pior → falha mais.

**Propostas:** (i) criar **Fervor** = piscina separada, igual à Moral Base, que **recupera tudo no descanso completo** e é o que a conjuração gasta; a Moral continua sendo o atributo volátil de medo/sorte/narrativa. Isso resolve a assimetria sem mexer no sabor ("a fé se renova ao amanhecer, a convicção não"); (ii) alternativa barata: "descanso completo recupera Moral até a Base" para o Druida, e a Moral "normal" continua andando 1 ponto; (iii) restringir as Formas do Druida (Vital, Carne, Elemental, Mística) para separar de fato o divino do arcano.

### 6.6 O buraco de papéis

O elenco ficou: **1 linha de frente, 2 leves/hábeis, 2 conjuradores**. Não há **defensor/líder** (o Combatente é DPS) nem **curador** (só o Druida com a Forma Carne, e cura mágica é 1d6 por CD 10). O documento de design reconhece "falta de Clérigo" (`0 Documento de Design.md` §12) e manda o Druida cobrir — mas o Druida não tem nenhuma habilidade de cura de classe; cura é só a Forma Carne, que **qualquer** conjurador pode pegar. **A cura ficou sem dono.** Para uma mesa de fantasia clássica, isso é o maior risco de "não tem o que jogar".

**Proposta:** ou (a) dar ao Druida um `Toque Restaurador` de classe (1×/descanso, cura Moral Base), ou (b) promover o chassi arquivado de **Bárbaro** a 6ª classe e criar um **Guardião** (defensor/líder) a partir de Proteger + Comando, ou (c) aceitar e escrever no Capítulo 8 que "não há cura de classe; poções, ervas e a Forma Carne são a cura".

---

## 7. Origens e Ocupações

### 7.1 O "orçamento de poder" não é um orçamento

O documento de design (5.1) diz: "1 idioma + 1 proficiência + 1–2 traços; um pode ser maior se tiver custo". Na prática:

| Origem | O que dá | Valor real |
|---|---|---|
| **Fomoriano** | RD 1 que **acumula com armadura**, + kit de forja | **Altíssimo** — RD 1 vale em todo golpe, para sempre, e é o único traço de combate entre as origens |
| **Halfling** | +1 Esquiva vs. à distância; rerrolar 1×/sessão; **proibido** armas de duas mãos e RD 4+ | Médio, com **duas restrições duras** (perde a Lança 1d12 e as melhores armaduras) |
| **Anão** | Visão no escuro + Vantagem vs. veneno + Kit de Reparos (8 po) | Médio-alto (kit caro de graça) |
| **Elfo** | Visão na penumbra + Vantagem só contra surpresa | Baixo |
| **Shide** | Visão na penumbra + Vantagem vs. encantamento/ilusão | Baixo |
| **Humano** | 2 proficiências (quase inúteis sem perícias) + rerrolar 1 Moral/descanso | **Baixo** — e ainda é apresentado como "adaptável" |

**Consequência:** para qualquer linha de frente, Fomoriano é a escolha óbvia; Humano/Elfo/Shide são sabor. A camada que deveria dar variedade dá uma escolha dominante.

### 7.2 A "proficiência" é uma moeda fraca e ambígua

4.3 diz: "sem **proficiência ou kit**, rola com Desvantagem" (Ladinagem) e "sem proficiência, **não pode preparar** compostos complexos **ou** rola com Desvantagem" (Alquimia). Não está claro se **o kit basta**. Se bastar, a proficiência de ferramenta é inútil (e o traço do Humano é inútil). Se não bastar, o kit é inútil sozinho. **Escolher uma das leituras e escrever.**

### 7.3 Ocupação: 12 linhas, 1 mecânica

Todas as 12 ocupações dão "1 proficiência + Vantagem situacional", e a Vantagem situacional é a **mesma mecânica** com ficção diferente. Além disso, "Um Domínio por vez" (1.4, 2.2, 2.5) faz com que, para Ladino/Especialista, a Ocupação quase nunca acrescente — o Domínio já cobre. A camada é boa de leitura e fraca de jogo.

**Propostas:** dar a cada Ocupação **um recurso concreto e único** (Contrabandista: 1 contato por cidade; Coveiro: não é atacado por mortos-vivos sem provocação; Mensageiro: 1 cavalo/viagem grátis) — ou reduzir a lista a 6 e assumir que é sabor.

### 7.4 Idiomas são um subsistema morto

Seis idiomas + Antigo são listados, e nenhuma regra diz quando importam. O Anão gasta um traço inteiro para ter "Anão" e o Escriba também. **Proposta:** regra de uma linha — "sem o idioma, decifrar inscrições ou negociar é feito com Desvantagem; com o idioma, sem teste para o básico" — e "Antigo" vira a chave das ruínas (o que dá sentido ao pilar de exploração).

---

## 8. Magia

### 8.1 "Risco, não recurso" não se sustenta

O custo só existe **na falha**. No Nv 10, um Arcanista com magia registrada (Vantagem) e +10,4 contra CD 16 falha ~6% das vezes. Em 20 conjurações, gasta ~1 ponto de Mental. **Ele não tem limite diário na prática.** A frase "cada classe paga um custo; não há magias gratuitas" (pilar 3) descreve outra economia.

**Propostas:** (i) custo de 1 ponto **no sucesso** para efeitos acima de certo poder (com recarga no descanso); (ii) limitar "conjurações por cena" (ex.: Moral Base por combate); (iii) aceitar e mudar o pilar: "a magia cansa; o descanso devolve".

### 8.2 CDs: controle subprecificado, dano sobreprecificado

| Efeito | CD | Observação |
|---|---|---|
| 1d6 de dano | 10 | — |
| 4d6 de dano | 16 | ~14 de dano, com salvaguarda pela metade |
| **Paralisado 1d4 rodadas** | **16** | Alvo vira **acerto crítico automático** (6.13) |
| **Preso 1d4 rodadas** | 14 | Ataques contra ele com Vantagem |
| **Adormecido** | 14 | Fora de combate na prática |

Uma única magia de CD 16 que paralisa **vale mais que 4d6** — e as duas custam o mesmo. Contra um alvo com +2 de salvaguarda, CD 16 é ~65% de falha. Isso é um "save or die" em um jogo que se anuncia letal mas não tem esse contrato declarado.

**Propostas:** (i) **salvaguarda repetida no fim de cada turno** para condições de controle (e a CD cai 2 por repetição); (ii) Paralisado sobe para CD 18–20 e dura 1 rodada; (iii) separar a tabela: **dano** (CD 10 + 2/d6) e **condição** (CD 12 base + 3/nível de gravidade + 1/rodada de duração).

### 8.3 Dano mágico é pior que arma no começo

Nv 1: Combatente com Lança = 1d12+3 (9,5) a ~72% de acerto → **~6,8/rodada**. Arcanista com 1d6 (CD 10, +3, Vantagem) = 91% de sucesso, 3,5 de dano, salvaguarda pela metade → **~2,4/rodada** e −1 Mental nas falhas. **A magia de dano rende 1/3 da arma no nível 1** e só empata no Nv 8–10 (4d6 CD 16 ≈ 7,9/rodada). O arquétipo "conjurador de dano" é uma armadilha nos 5 primeiros níveis.

**Proposta:** somar o **atributo de conjuração ao dano de magia de alvo único** (como as armas fazem), mantendo área sem bônus. 1d6+3 no Nv 1 fica comparável e a mágica ganha identidade.

### 8.4 Desastre por margem: a melhor regra que o livro não sabe que tem

"Desastre = 1 natural **ou** margem ≥ 8" (7.2) é, na prática, uma regra de **"não conjure acima do seu nível"**: com bônus 10, margem 8 é impossível abaixo de CD 19. Funciona — mas (i) contradiz 1.7, que define Desastre como "1 natural" apenas; e (ii) nunca é explicada. **Proposta:** unificar a definição em 1.7 com um parágrafo "Desastre de conjuração" e dizer o que a regra quer dizer ("puxar além do seu alcance é o que machuca").

### 8.5 Registro de magias sem teto — o verdadeiro poder do conjurador

"Magia registrada = Vantagem" é ~+3,3. "Nova Magia" (Arcanista 3–6 = 20%, Druida 4–6 = 15%) adiciona 1 sem limite. O Arcanista ainda tem `Aprendizado` (compra magias com pergaminhos); o Druida **não tem** nenhuma outra via. Depois de ~6 magias registradas em 2 Formas, o conjurador tem Vantagem em quase tudo que faz.

**Propostas:** (i) **teto de registro** = 3 + ⌊nível/2⌋ (6 no Nv 6, 8 no Nv 10); (ii) **magia assinatura**: 1 por Forma, Vantagem; as demais registradas dão apenas "sem Desvantagem"; (iii) dar ao Druida uma via de crescimento equivalente (visões/ritual de iniciação).

### 8.6 A negociação de CD é boa, mas precisa de um cardápio

O motor livre ("descreva o efeito, o Mestre define a CD") é a identidade do jogo — mas (i) sobrecarrega o Mestre, (ii) transforma cada magia em negociação, (iii) faz o jogador "pescar" CDs. **Proposta:** transformar a tabela de 7.7 (28 magias) em **lista fechada** com CD fixa, e manter o improviso como opção com **+2 na CD**. O grimório passa a ser o cardápio, o registro vira escolha real e a mesa para de negociar.

### 8.7 Lacunas de magia

- **Foco do Arcanista:** não existe regra "sem grimório não conjura" (o Druida tem).
- **"Portal das Sombras" e "Comando dos Ossos"** invocam criaturas **sem estatísticas** e sem limite de duração/tarefas.
- **"Conjuração sob estresse"** é "a critério do Mestre", sem teste de concentração.
- **"Magia registrada" não define se pode ser uma magia *inventada*** — se sim, o CD é definido pelo Mestre para o efeito, e o jogador pode registrar algo de CD baixíssimo com efeito forte (ex.: "+3 Esquiva por 1 minuto"). Precisa de uma frase: "magias registradas são escolhidas da lista 7.7".

---

## 9. Combate

### 9.1 RD sem teto → invulnerabilidade (P0)

O dano é `dado + atributo − RD`. RD é **subtrativa e plana**, então cresce em valor relativo conforme o dano é fixo. Pior: `Contusão` **ignora** metade do FIS em RD, então o tanque com FIS alto também perfura. Com RD 8:

| Inimigo | Dano | Com RD 8 |
|---|---|---|
| Bandido | 1d6+2 (máx. 8) | **0 sempre** |
| Lobo | 1d6+3 (máx. 9) | 0–1 |
| Guarda | 1d8+4 (máx. 12) | 0–4 |
| Saqueador Bestial | 1d12+5 (máx. 17) | 0–9 (média 3,75) |

E o efeito colateral: **a durabilidade da armadura só cai com 6+ de dano final**, então a armadura do tanque com RD 8 **nunca se desgasta**. O tanque fica invulnerável *e* imune ao sistema de manutenção.

**Propostas:** (i) **"um golpe sempre causa ao menos 1 de dano"** (regra de uma linha, resolve 90% do problema); (ii) RD não acumula entre fontes: usa-se a maior + 1 por fonte extra (teto ~6); (iii) ou RD vira **redução percentual** (RD 1 = −1 por dado).

### 9.2 Esquiva sem retorno decrescente

8 + SEN + escudo + classe + talentos + item. O teto prático do Ladino é **~24**, contra +4/+5 de ataque dos monstros médios = **5–10% de acerto** (e ~20–25% para um Ladino sem os dois talentos de Esquiva). A defesa é a única estatística do jogo sem teto (o atributo tem 8, a Vitalidade tem teto implícito, mas a Esquiva não).

**Proposta:** teto de Esquiva (ex.: 8 + SEN + 4) ou converter cada ponto acima do teto em RD 1 (não soma, mas ao menos não trava o combate).

### 9.3 "Antecipar" é quase imunidade

6.8: com arma de haste, o **resultado do ataque** substitui a Esquiva. Um personagem com +10 rola d20+10 e fica com Esquiva **21–30** contra aquele oponente. Contra um inimigo com +4, é preciso tirar **17–26 no dado**. E a Lança — arma **Simples**, 1d12, 5 po — é de haste. Ou seja: **qualquer um** compra uma lança e ganha um botão de quase-imunidade em corredores.

**Proposta:** o ataque de Antecipar substitui a Esquiva **apenas contra aquele ataque** (não até o próximo turno), ou o valor é "10 + metade do ataque".

### 9.4 O catálogo de armas não tem progressão

| Arma | Dano | Categoria | Custo |
|---|---|---|---|
| **Lança** | **1d12** | **Simples** | **5 po** |
| Machado | 1d12 | Marcial | 15 po |
| Alabarda | 1d12 | Marcial | 20 po |
| Montante | 1d12 | Marcial | 30 po |

A melhor arma do jogo é a mais barata e a que **todo mundo sabe usar**. "Armas Marciais" não dá dano nenhum a mais; a proficiência de classe do Combatente vale quase só para Projéteis e para duas armas. Além disso, a coluna de atributo e a de mãos não são usadas para diferenciar nada (a Lança é 2 mãos e mesmo assim é a melhor).

**Proposta:** reescalonar — Simples 1d6/1d8, Leves 1d6/1d8 com propriedade, Marciais 1d10/1d12 (a Lança vira 1d8 ou 1d10), e usar **propriedades** (Alcance, Duas Mãos, Pesada, Precisão) para diferenciar dentro da categoria.

### 9.5 Distâncias: arco sem penalidade

"Longe: qualquer distância além de Próximo, até onde a visão alcança" (6.1). **Não há penalidade por distância.** Um arqueiro acerta a mesma Esquiva a 9 m e a 200 m. Com `Dano de Precisão` e `Flanqueamento à Distância`, o Ladino vira uma torre de tiro.

**Proposta:** uma linha — "ataques a Longe sofrem Desvantagem; arcos e bestas ignoram essa Desvantagem dentro do alcance efetivo (até ~50 m) e a sofrem além dele".

### 9.6 Vitalidade 0: lacunas

- O que acontece com um personagem a 0 que **não é atacado**? A salvaguarda só ocorre "ao final do combate" (6.11). Sem regra de sangramento/estabilização, o personagem pode ficar 10 rodadas a 0 sem risco nenhum.
- Não há regra de **morte de NPC/aliado** nem de **estabilizar** com teste (só "apoio médico" que dá Vantagem na salvaguarda).
- **Proposta:** "no início de cada turno a 0, salvaguarda de Físico CD 12; 3 falhas = morte" — ou declarar explicitamente que a morte só é decidida no fim do combate (é uma escolha válida, mas precisa estar escrita).

### 9.7 Condições que não existem

6.13 define 14 condições, mas **`Confuso`** e **`Adormecido`** (e "dorme", do veneno Sono) são usados em 7.6/7.7 e **não têm definição**. "Névoa Mental" impõe Confuso e ninguém sabe o que isso faz.

**Proposta:** definir as duas (`Confuso`: não pode conjurar nem atacar o alvo que escolheu; age aleatoriamente — ou o que for decidido) ou remover e usar "Atordoado".

### 9.8 Contusão e Perfuração fazem o FIS valer por três

- `Perfuração`: o atacante sofre **−RD no ataque** (então armaduras pesadas counteram precisão).
- `Contusão`: **ignora metade do FIS em RD** — então o tanque de FIS alto *também* perfura RD.
- `FIS` já dá Vitalidade (+3/ponto), ataque, dano e carga.

Resultado: **FIS é o melhor atributo do jogo**, e o Combatente tem o melhor dado de FIS. O Ladino (SEN) sofre a penalidade de perfuração inteira, o que o torna pior contra armadura — e ele não tem `Contusão` como opção nas armas de precisão.

**Propostas:** (i) Contusão ignora **metade do FIS, máximo 3**; (ii) Perfuração reduz a penalidade em vez de anulá-la; (iii) dar ao Ladino uma opção de contusão (clava curta, mangual leve).

---

## 10. Equipamento e economia

- **Couro batido (RD 1, 25 po)** é pior que **Brunea anelar (RD 2, 15 po)** em tudo que importa (a durabilidade 7 vs. 5 não compensa). Há várias dominâncias assim (Cota de malha 65 po vs. Brunea escamosa 40 po: mesma RD 3, só durabilidade 8 vs. 6).
- **Kit de reparos = 2 espaços, 8 po, 3 usos** — o único kit de 2 espaços. Em um sistema de carga de 5–13 espaços, 2 espaços é 20–40% da mochila. Padronizar (1 espaço, 5 usos, ou 1 espaço e 3 usos).
- **Alquimia é grátis em tempo.** "Preparo (Descanso Longo)" acontece no mesmo descanso que cura tudo. Com `Dose Dupla` (2 doses por descanso), o Especialista vira uma fábrica de veneno sem custo de oportunidade. Precisa de uma regra de **descanso de trabalho** (o dia de descanso não conta como descanso completo) ou de custo de insumo.
- **Economia de cura:** não há Clérigo, a poção é "Comum" mas itens mágicos são "raros", e um ferimento leva **1d8 semanas**. Uma party sem Druida (Forma Carne) fica semanas parada depois de um combate ruim. É uma escolha de tom — mas precisa de uma válvula (ervas, curandeiro de cidade, descanso longo de campanha).
- **"Apenas um armeiro profissional em cidade pode restaurar pontos de RD"** + **armadura do tanque nunca se desgasta** (§9.1) = o sistema de manutenção não funciona nas duas pontas.

---

## 11. Consistência editorial

| # | Problema | Onde |
|---|---|---|
| 1 | **"Desastre" tem duas definições.** 1.7: "1 natural". 7.2: "1 natural ou margem ≥ 8". 6.10: "1 natural". | 1.7, 6.10, 7.2 |
| 2 | **2.7 duplica 8.4** (subida de nível) e **1.3 duplica 8.2** (Moral). Duas fontes de verdade para a mesma regra divergem na primeira revisão. | 1.3/8.2, 2.7/8.4 |
| 3 | **A tabela de ameaças não casa com a fórmula de conversão.** "Vit = 10 + 3×FIS": Abominação (Vit 44) implicaria FIS 11, mas o ataque é +8 e a Esquiva 15 implicaria SEN 7. A fórmula não reproduz a tabela. | 8.5 |
| 4 | **"golpes a distância Perto"** (Paralisado) e "corpo a corpo a distância Perto" (Inconsciente) — distância e golpe na mesma frase. | 6.13 |
| 5 | **Moral Base é derivada, mas "Bênção" soma +1 permanente.** A ficha deixa de fechar com a fórmula. Padronizar `Moral Base = fórmula + bônus`. | 3.5 |
| 6 | **"Vantagem se aplica a qualquer rolagem, inclusive evolução e dano"** (1.1) abre a porta para "Vantagem no teste de evolução" — ninguém sabe se é permitido. | 1.1 |
| 7 | **A escada de CD (12/15/18/21) só tem 4 degraus para 10 níveis** e o degrau "Fácil" é o piso rolável. No Nv 10, CD 12/15 ficam quase automáticos (75–85%). Falta uma noção de CD *relativa*. | 1.5 |
| 8 | **O critério de aceite "nenhuma ocorrência de Miska…"** falha se o `grep` incluir o próprio `0 Documento de Design.md` (que usa os termos de propósito, como glossário). Restringir o grep a `1`–`8`. | Design §11.5 |
| 9 | **O status do documento de design está desatualizado**: "rascunho para aprovação, nenhum arquivo alterado", mas os 8 capítulos existem e o capítulo 9 não. | Design (cabeçalho) |
| 10 | **Capítulo 9 prometido e ausente** (`9 Guia de Cenários.md`). | Design §11.1 |

---

## 12. Lacunas de regra (checklist do que não existe)

1. **Dano mínimo** (RD pode zerar o dano).
2. **Teto de Esquiva / RD / pilha de bônus.**
3. **Definição de `Confuso`, `Adormecido`, `Sono`.**
4. **Sangramento/estabilização a 0 Vitalidade.**
5. **Penalidade de distância para projéteis.**
6. **Foco arcano** (grimório como item necessário).
7. **Teto de magias registradas.**
8. **Uso mecânico de idiomas.**
9. **Falha arcana por armadura.**
10. **Descanso de trabalho** (artesanato/alquimia vs. descanso completo).
11. **Regras de viagem** (velocidade, montaria, clima) — o Kit de Navegação e o de Montaria não têm uso definido.
12. **Regras de tempo de jogo / downtime** (pesquisa, fortaleza, seguidores).
13. **Orçamento de encontros** (não há "quanto é justo para 4 personagens de nível 3").
14. **Reputação/facções** — o endgame de "influência" (8.4) não tem mecânica.
15. **Regras de morte de NPCs/aliados** e de contratação de capangas.

---

## 13. Propostas que ainda não estão no radar

1. **Separar Moral de "Sorte/Fervor".** Hoje Moral é: atributo de resistência, moeda de Intervenção Narrativa, combustível de Teste de Sorte, custo de conjuração druídica e gatilho de Triunfo/Desastre. É o atributo mais taxado do jogo, e por isso o Druida é o personagem que não pode usar 1/3 do Capítulo 8. Uma piscina pequena e separada ("Sorte", 2–3 pontos, recarrega por sessão) para as intervenções narrativas resolve isso sem tirar o sabor.
2. **Vocação no nível 5.** O livro rejeita subclasses (bom para o tamanho), mas o nível 5–10 não tem direção de build. Uma "Vocação" com 2–3 opções por classe (ex.: Combatente → *Campeão* / *Capitão*; Arcanista → *Elementalista* / *Estudioso*) dá identidade sem novas tabelas, e ocupa exatamente o espaço onde hoje só há rolagem aleatória.
3. **Lista fechada de magias + improviso com +2.** (§8.6)
4. **Magia assinatura por Forma.** (§8.5)
5. **"Moeda de traços" para Origens.** RD 1 custa 2 pontos; visão custa 1; Vantagem situacional custa 1; proficiência custa 1. Com 3 pontos por Origem, o Fomoriano deixa de ser o único competitivo.
6. **Downtime/projetos** (alquimia, reparos, pesquisa de magia, fortaleza). Sem isso, o Especialista não tem onde brilhar e o "nível 10 = influência" não tem regra.
7. **Facções e reputação leves** (um relógio de 6 caixas por facção). É o que torna "influência" jogável.
8. **Orçamento de encontros:** uma tabela "Vitalidade total do grupo × multiplicador de ameaça" (ex.: encontro médio = 25% da Vitalidade total do grupo). O bestiário atual é só uma lista de referência.
9. **Teste de Moral de grupo** para capangas/aliados (o Combatente líder precisa disso).
10. **"Comando" para o Combatente** e **"Golpe Preciso" para o Ladino** — as duas fantasias que faltam.
11. **Cura com dono:** ou o Druida ganha um recurso de cura de classe, ou o livro assume que não há cura.
12. **Renomear Combatente/Especialista** (o próprio documento de design reconhece a estranheza em `0 Documento de Design.md` §12). "Guerreiro" e "Erudito" são cosméticos e gratuitos.
13. **Playtest com métricas**, não só "1 combate, 1 cena de magia". Medir: rodadas por combate, % de acerto, dano médio por classe por nível, quantas conjurações por dia, quantos ferimentos por sessão. O checklist do Design §11.3 não tem número nenhum.

---

## 14. Plano de correção priorizado

| P | Correção | Arquivo | Impacto | Esforço |
|---|---|---|---|---|
| **P0** | Dano mínimo de 1 por golpe + RD não acumula entre fontes | 5, 6 | Fecha a invulnerabilidade | 3 linhas |
| **P0** | Fervor para o Druida (ou recuperação de Moral no descanso) | 3.5, 7.2 | Conserta a classe | 1 parágrafo |
| **P0** | Revisar a tabela de CDs: condição vs. dano; salvaguarda repetida | 7.6, 7.7 | Fecha o "save or die" barato | 1 tabela |
| **P0** | Custo/limite de conjuração (sucesso também custa, ou limite por cena) | 7.2 | Cumpre o pilar "risco, não recurso" | 1 parágrafo |
| **P0** | Evolução: +1 fixo no primário + consolo de falha (opção C) | 2.4, 2.7, 8.4 | Acaba a convergência e a válvula | 4 linhas |
| **P1** | Teto de Esquiva e de pilha de bônus | 3.2, 6.9 | Contém o dodge-tank | 2 linhas |
| **P1** | Teto de magias registradas + magia assinatura | 3.4, 3.5, 7.5 | Contém o conjurador | 1 parágrafo |
| **P1** | Reescalonar armas (Lança 1d10, Marciais 1d12 reais) | 5.5 | Devolve sentido à proficiência | 1 tabela |
| **P1** | Orçamento de traços das Origens (moeda comum) | 2.2 | Fim da Origem dominante | 1 tabela |
| **P1** | "Role 2, escolha 1" + caps em Vigor | 3 + 2.7 | Conserta as tabelas | pequeno |
| **P1** | Escrever o Capítulo 9 (Guia de Cenários) | novo | Cumpre a promessa "genérico" | grande |
| **P1** | Unificar a definição de Desastre; remover duplicações 2.7/8.4 e 1.3/8.2 | 1, 2, 7, 8 | Coesão | pequeno |
| **P2** | Definir Confuso/Adormecido; sangramento a 0; distância de projétil | 5, 6, 7 | Lacunas | pequeno |
| **P2** | Padronizar kits (1 espaço), consertar dominâncias de armadura | 5 | Economia | pequeno |
| **P2** | Dar uso mecânico a idiomas | 1, 2, 4 | Tira subsistema morto | pequeno |
| **P2** | Golpe Preciso (Ladino), Comando (Combatente), Preparo (Especialista) | 3 | Identidade das classes | médio |
| **P2** | Downtime, facções, orçamento de encontros | 8 | Endgame e mesa | médio |

---

## Anexo A — Contas

**Método da evolução.** Para a regra "role D, suba se o resultado > valor atual", o número esperado de rolagens para ir de `v` até `v+1` é `D/(D−v)` (geométrica). Somando `D/(D−v)` para os incrementos sucessivos e comparando com as **9 rolagens** disponíveis (níveis 2–10), obtém-se o atributo esperado. É uma aproximação de tempo de alcance (não uma simulação de Monte Carlo); a ordem de grandeza se confirma em todos os casos extremos.

| Dado | Início | Esperado no Nv 10 |
|---|---|---|
| 1d10 | 2 | 7,05 |
| 1d10 | 3 | 7,42 |
| 1d8 | 1 | 6,06 |
| 1d8 | 3 | 6,68 |
| 1d8 Vantagem | 3 | 7,60 |
| 1d8 Desvantagem | 1 | 4,84 |
| 1d8 Desvantagem | 3 | 5,34 |
| 1d6 (teto 6) | 1 | 5,22 |

**Outros números citados.**
- E[máx. de 2d20] = 13,825; E[mín.] = 7,175 → Vantagem ≈ **+3,3**.
- Acerto com `d20 + bônus` vs Esquiva: precisa de `E − bônus`; probabilidade = `(21 − (E − bônus))/20`.
- Esquiva do Ladino no Nv 10: `8 + 7,6 + 3 + 1 + 2 + 2 = 23,6` (com Reflexos situacional); 21,6 sem.
- RD 8 vs. Bandido (`1d6+2`, máx. 8) = 0 de dano em 100% dos golpes.
- Druida Nv 10: `((6,7+6,1+6,1)÷3)+2 = 8,27 → 8` (teto).
- Orçamento de falhas em 5 dias: Arcanista ≈ 7×5 = 35; Druida ≈ 8 + 4×1 = 12.

---

## Anexo B — Mapa de alterações por arquivo

| Arquivo | O que muda |
|---|---|
| `1 Básico.md` | 1.1 (Vantagem em evolução/dano — restringir), 1.5 (escada de CD), 1.7 (definição única de Desastre + variante de conjuração), 1.3 (remeter a 8.2) |
| `2 Criando um Personagem.md` | 2.2 (orçamento de traços, idiomas), 2.4/2.7 (evolução — remeter a 8.4, consolo de falha), 2.5 (Ocupações com recurso próprio) |
| `3 Classes.md` | 3.1 (Ambidestria, Comando), 3.2 (Golpe Preciso, Esquiva), 3.3 (Olho Tático, Preparo), 3.4 (Preparo Arcano, 3 Formas), 3.5 (Fervor, Formas restritas), tabelas de talentos (caps, role 2 escolha 1) |
| `4 Proficiências.md` | 4.3 (proficiência **e** kit), 4.4 (Formas por classe) |
| `5 Equipamento.md` | 5.5 (re-escalonar armas, propriedades, alcance), 5.4 (armaduras dominadas, custo de armadura pesada), 5.7 (custo de insumo), 5.2 (kits) |
| `6 Combate.md` | 6.1 (distância/alcance), 6.8 (Antecipar), 6.9 (teto de Esquiva), 6.11 (0 Vitalidade), 6.13 (Confuso/Adormecido) |
| `7 Magia.md` | 7.2 (custo, recuperação), 7.5 (registro), 7.6 (tabela de condições), 7.7 (lista fechada), 7.9 (foco) |
| `8 O Ritmo da Aventura.md` | 8.4 (evolução — fonte única), 8.5 (conversão de ameaças, orçamento de encontros, downtime, facções) |
| `9 Guia de Cenários.md` | **criar** (reskin, dials, glossário) |
| `0 Documento de Design.md` | marcar as decisões fechadas que mudaram, atualizar o status, corrigir o critério de aceite do grep |

---

*Fim da avaliação.*
