# 1. Básico

O jogo utiliza um sistema **d20 + Atributo** contra uma **Classe de Dificuldade (CD)**. O motor é o mesmo para qualquer cenário de fantasia medieval: o que muda é o sabor do mundo, não a matemática.

---

### 1.1 Dados e Convenções

Os dados usados são d4, d6, d8, d10, d12 e d20.

**Vantagem e Desvantagem** aplicam-se a qualquer rolagem de dados (testes, ataques, dano, evolução de atributos, etc.). Circunstâncias favoráveis concedem **Vantagem** (role dois dados e use o maior resultado); circunstâncias desfavoráveis impõem **Desvantagem** (role dois dados e use o menor). Múltiplas fontes não se acumulam, e Vantagem e Desvantagem se anulam mutuamente.

**Notação:** `1d12++` é **1d12 com Vantagem** — role dois d12 e use o maior; `1d6--` é **1d6 com Desvantagem** — role dois d6 e use o menor. O sinal duplo lembra que são **dois dados**, não um bônus: `1d8+1` continua sendo "um d8 mais 1". Vale para qualquer dado, de `d4` a `d20`.

**Margem:** a margem é a diferença entre o valor obtido no teste e o valor que se precisava para passar. Uma margem positiva indica quantos pontos foram obtidos além do necessário; uma margem negativa indica quantos pontos faltaram para se alcançar o sucesso.

---

### 1.2 Atributos (Capacidades)

Os atributos são medidos em uma escala de **0 a 8**. O valor do atributo é somado diretamente ao d20 em testes relevantes.

- **Corpo (COR):** força, resistência, vigor, atletismo e capacidade de carga.
- **Mente (MEN):** astúcia, conhecimento, lógica, persuasão, medicina e disciplina arcana.
- **Instinto (INS):** destreza, coordenação motora, reflexos, furtividade e percepção.

Os atributos evoluem conforme o personagem sobe de nível, utilizando o **Dado de Evolução** definido por sua classe (veja os Capítulos 2 e 3). Nenhum atributo pode ultrapassar **8**. O **teto natural** de um atributo é o valor máximo do seu Dado de Evolução: um atributo que evolui com `1d6` para em **6**; com `1d8`, `1d10` ou `1d12`, para em **8**.

---

### 1.3 Moral

A **Moral (MOR)** representa força interior, convicção e resiliência espiritual. Segue a escala de **0 a 8** e flutua conforme as ações do personagem durante o jogo (Capítulo 8), sendo usada para resistir ao medo, influências mentais opressoras, testes de sorte, Intervenção Narrativa e conjuração do Arauto.

**Moral Base:** é o ponto de equilíbrio natural do personagem, calculado a partir dos valores **permanentes** dos seus três atributos:

> **`Moral Base = (COR + MEN + INS) ÷ 3`** *(arredondado para baixo, mínimo **2** e máximo **8**)*

- **Arautos** somam **`+2`** diretamente à fórmula — `((COR + MEN + INS) ÷ 3) + 2` (arredondado para baixo, mínimo **2** e teto **8**) — refletindo sua conexão com o sagrado, a natureza ou uma causa.
- Reduções temporárias de atributos (Fome, Sede, Fadiga ou desgaste mental arcano) **não** alteram a Moral Base.
- Todo personagem inicia a aventura com sua Moral atual igual à sua Moral Base (**2** para a maioria das classes no Nível 1; **3** para Arautos).

**Equilíbrio no Descanso:** ao completar um **descanso completo (8 horas)**, a Moral atual do personagem caminha **1 ponto na direção da sua Moral Base** — sobe `+1` se estiver abaixo dela (recuperando-se de traumas ou gastos), ou desce `–1` se estiver acima dela (o ímpeto de euforia assenta). Ações narrativas marcantes e testes de sorte podem elevar a Moral acima da Base (até o teto `8`) ou derrubá-la até `0`.

Quando a Moral atinge **0**, todos os testes de Moral são feitos com **Desvantagem**. **Arautos** com Moral 0 não podem conjurar magias normalmente (Capítulo 7).

**Testes de sorte:** `d20 + Moral` contra uma CD definida pelo Mestre (normalmente 12 a 15). Representam a força do destino ou da convicção sobre eventos fortuitos.

---

### 1.4 Proficiência e Antecedentes

Em Triskel não existem listas de perícias nem bônus numéricos por tarefa. Competência é **Vantagem**, não `+2`. O que define o que um personagem sabe fazer é o **treino** — e as três camadas que o concedem: a **Classe**, a **Origem** e a **Ocupação**. A Origem e a Ocupação formam os **Antecedentes**.

- **Testes comuns — normal para todos:** escalar, nadar, saltar, andar furtivamente, rastrear, montar acampamento, cozinhar, perceber o ambiente ou convencer alguém é `d20 + Atributo`, sem penalidade.
- **Treinado — Vantagem:** se o personagem tem proficiência naquela atividade, ferramenta ou ofício, rola com **Vantagem**. O treino não libera a ação; ele melhora o resultado. Fora da magia, **não existe "sem proficiência = Desvantagem"**.
- **Ferramentas e tarefas técnicas:** algumas tarefas exigem um kit (Alquimia, Ladinagem, Armadilhas, Medicina, Reparos). Sem o kit, a tarefa não pode ser tentada; com o kit e sem treino, rola-se normal; com o kit e treino, com **Vantagem** (Seção 4.3).
- **Armas — todas, para todos:** não há proficiência de arma nem categoria que libere ou restrinja o uso. Qualquer personagem empunha qualquer arma do Capítulo 5. Cada arma tem um ou mais **atributos regentes** — a adaga, por exemplo, pode ser usada com **Mente** ou **Instinto**. O jogador escolhe, a cada ataque, qual atributo regente usar; o dano soma o atributo escolhido. Cabe ao jogador decidir o que funciona melhor com o personagem, não à classe.
- **Magia — exclusiva de Arcanista e Arauto:** as magias pertencem a **Formas**. Se o conjurador é **fluente** na Forma, conjura sem penalidade; se **não é fluente**, conjura com **Desvantagem** (e não soma Primor). Magia registrada no grimório/amuleto continua dando **Vantagem** (Capítulo 7). Nenhuma outra classe conjura.
- **Origem — escolhida:** o povo do personagem. O jogador escolhe e recebe o que aquela Origem traz — hoje **1 idioma**, **1 proficiência de ferramenta ou idioma** e **1–2 traços** (Capítulo 2). A Origem não concede bônus de atributo, treino de arma nem conjuração.
- **Ocupação — sorteada:** o ofício exercido antes da aventura. O jogador **rola `1d12`** na tabela do Capítulo 2 e recebe o que aquela Ocupação trouxer. **Os bônus de Ocupação ainda não foram desenvolvidos** e ficam em branco por enquanto; a tabela do Capítulo 2 é provisória.
- **Um bônus por vez:** se Classe, Origem e Ocupação cobrirem a mesma tarefa, aplique apenas uma **Vantagem** (a mais específica). Vantagens não se acumulam (Seção 1.1).

---

### 1.5 Testes

Sempre que o resultado de uma ação é incerto, o Mestre pede um **teste**: `d20 + Atributo relevante` contra uma **Classe de Dificuldade (CD)** — o número que o jogador precisa igualar ou superar para obter sucesso.

A tabela abaixo serve como referência para testes mundanos, mas o Mestre pode escolher qualquer valor conforme a situação:

| Dificuldade | CD |
| --- | --- |
| Fácil | 12 |
| Normal | 15 |
| Difícil | 18 |
| Extremo | 21 |

Para tarefas mundanas triviais (CD inferior a 12), o personagem obtém **sucesso automático**, sem necessidade de rolagem. Tarefas impossíveis naquelas circunstâncias (CD acima de 21) falham automaticamente, a menos que o personagem mude a abordagem. *(Nota: efeitos mágicos simples podem usar CDs a partir de 8, conforme o Capítulo 7, pois toda conjuração envolve risco de desgaste.)*

**Testes opostos:** ambos os lados rolam `d20 + Atributo`; o maior resultado vence. Empate favorece o personagem ativo.

#### Testes Sociais (Lábia)

Convencer, blefar ou negociar é um teste de **Mente** (`d20 + Mente`) contra a **receptividade** do NPC. (Intimidação usa a mesma estrutura, mas o Mestre pode pedir **Corpo** ou **Moral** em vez de Mente.) A receptividade é a CD base da conversa: o Mestre define pela narrativa (um guarda hostil pode ser 18; um aliado, 9) ou, quando estiver em dúvida, rola **3d6** (3–18). Como referência: 3–6 prestativo, 7–9 amigável, 10–12 neutro, 13–15 desconfiado, 16–18 hostil.

**O argumento define o ajuste.** O jogador descreve o que diz; o Mestre avalia o argumento e ajusta a CD:

| Argumento | Ajuste na CD |
| --- | --- |
| Excelente (toca o que o NPC valoriza, oferece algo concreto, explora uma contradição) | –5 |
| Bom (relevante, específico, respeita o NPC) | –4 |
| Razoável (genérico, mas plausível) | 0 |
| Fraco (vago, repetido, sem relação com o NPC) | +2 |
| Ofensivo ou absurdo | +4 ou falha automática |

*Exemplo:* um NPC hostil com receptividade 18 ouve um argumento bom (–4): a CD cai para 14. Um argumento excelente (–5) cai para 13. O jogador rola `d20 + Mente`; se igualar ou superar, o NPC cede — total ou parcialmente, conforme a proposta.

**Sem rolagem quando não há incerteza:** um argumento irrefutável não exige teste; um argumento absurdo falha automaticamente. A rolagem só existe quando o resultado é incerto.

**Uma rolagem por proposta:** cada argumento concreto permite um teste. Repetir a mesma ideia não melhora a CD; o Mestre pode aumentá-la ou negar.

---

### 1.6 Salvaguardas

Uma salvaguarda é um teste especial para resistir a efeitos nocivos ou perceber perigos. A CD é definida pelo Mestre ou pelo efeito que a desencadeou.

- **Salvaguarda de Corpo (`d20 + Corpo`):** venenos, doenças, fadiga, sangramento, sobrevivência a ferimentos.
- **Salvaguarda de Mente (`d20 + Mente`):** confusão, controle mental, ilusões, sobrecarga psíquica.
- **Salvaguarda de Instinto (`d20 + Instinto`):** surpresas, armadilhas, esquiva de magias de área, ofuscamento, desequilíbrio, percepção.
- **Salvaguarda de Moral (`d20 + Moral`):** medo, desespero, intimidação, efeitos de terror. Com Moral 0, rola-se com Desvantagem.

#### Percepção: indícios, não conclusões

Perceber é um teste dos **sentidos**, não um teste de "detectar armadilha" ou "detectar passagem secreta". O teste de Instinto (ou a salvaguarda passiva) revela **algo fora do lugar** — um arranhão no chão, uma corda que não deveria estar ali, um odor de óleo, uma corrente de ar, uma pedra gasta. O que esse indício significa é conclusão do **jogador**, não do dado.

- **Percepção passiva:** o Mestre conduz as salvaguardas de Instinto de forma **passiva e secreta**. Jogadores **nunca** pedem um teste de percepção. Se a situação estiver ligada a uma especialidade da classe, da Origem ou da Ocupação, o Mestre concede **Vantagem**. Em caso de sucesso, o Mestre descreve **pistas sensoriais**, não a conclusão.
- **Armadilhas:** perceber o indício é uma salvaguarda de Instinto. Desarmar uma armadilha já identificada exige um teste de **Instinto** (ou **Mente**, a critério do Mestre) com CD pela complexidade; sem **Kit de Ladinagem**, a tarefa não pode ser tentada; com o kit, rola-se normal; com treino em Ladinagem, **Vantagem**.
- **Passagens secretas:** o teste pode revelar a corrente de ar, a fresta ou o desgaste na parede; não revela "há uma passagem atrás desta parede". Investigar o indício (empurrar a parede, puxar a alavanca, seguir a corrente) é uma ação declarada pelo jogador; o Mestre decide se exige teste e qual.
- **Não existe teste ativo para "procurar armadilhas" ou "procurar passagens secretas".** O jogador descreve o que faz com o indício; o Mestre arbitra a consequência.

*Exemplo:* o Mestre descreve um arranhão no chão; o jogador decide segui-lo até a parede; o Mestre pede um teste de Mente para encontrar o mecanismo.

---

### 1.7 Triunfo e Desastre

Quando um **20 natural** (o dado mostra 20) é rolado em qualquer teste, ocorre um **Triunfo**; quando um **1 natural** é rolado, ocorre um **Desastre**. Em ambos os casos, o resultado transcende o sucesso ou a falha normais e impacta diretamente a **Moral** do personagem.

#### Triunfo (20 natural)

1. **Sucesso automático e +1 Moral:** a ação é bem-sucedida automaticamente e o personagem recebe imediatamente **`+1 ponto de Moral`** (até o teto `8`, podendo ultrapassar sua Moral Base).
2. **Proposta de benefício extra:** o jogador pode propor um benefício adicional favorável na cena. O Mestre avalia a proposta:
   - Se julgar **impossível**, rejeita a proposta.
   - Se julgar **simples/óbvia**, concede o efeito automaticamente, sem rolagem.
   - Nos demais casos, define uma **CD** compatível com a ousadia da proposta.
3. **Renegociação (até 1 revisão):** se o jogador achar a CD alta demais, pode abrir mão da primeira ideia e apresentar **uma segunda proposta** mais modesta para receber uma nova CD (máximo de 2 propostas por Triunfo, para manter o ritmo do jogo).
4. **Teste de Moral:** aceitando a CD, o jogador realiza um **teste de Moral (`d20 + Moral`)** já utilizando o ponto de Moral recém-ganho.
   - **Sucesso:** o benefício adicional se concretiza.
   - **Falha:** o benefício adicional não acontece, mas o sucesso automático da ação original e o **`+1 ponto de Moral`** permanecem garantidos (sem nenhuma penalidade).

*Exemplo:* um personagem rola `20` em um teste de Mente para decifrar inscrições antigas. Primeiro sobe `+1` na Moral (indo de `2` para `3`) e propõe descobrir uma passagem secreta escondida nas runas. O Mestre avalia como improvável e define `CD 18`. O jogador acha arriscado e faz uma revisão: propõe encontrar uma pista sobre um item de valor escondido naquele local. O Mestre define `CD 14`. O jogador aceita, rola `d20 + 3`, tira `15` e encontra a pista — uma marca discreta que indica onde o item foi guardado.

#### Desastre (1 natural)

1. **Falha automática e –1 Moral:** a ação falha automaticamente e o personagem perde imediatamente **`1 ponto de Moral`** (mínimo `0`).
2. **Gravidade do Desastre (`1d20` do Mestre):** o Mestre rola **`1d20`** para medir o quão severa será a complicação narrativa imediata — **quanto maior o resultado, pior o desastre**:

| **1d20** | **Gravidade** | **Referência para o Mestre** |
| :---: | --- | --- |
| **1–5** | **Leve** | Contratempo menor (perde o passo, faz barulho leve, fica mal posicionado). |
| **6–12** | **Moderado** | Complicação concreta (arma escapa, ferramenta quebra, atrai atenção de guardas). |
| **13–17** | **Grave** | Revés pesado (cai no chão, abre ataque de oportunidade, atinge objeto ou aliado próximo). |
| **18–20** | **Catastrófico** | Pior cenário plausível na cena (ferimento direto, equipamento vital danificado, agrava a situação do grupo inteiro). |

*Exemplo:* um personagem rola `1` ao tentar atravessar uma ponte de corda. A ação falha, ele perde `1` ponto de Moral e o Mestre rola `1d20`, obtendo `15` (Grave): a corda se rompe parcialmente e ele fica pendurado na borda, derrubando a mochila no rio — a situação do grupo piora.
