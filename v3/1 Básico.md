# 1. Básico

O jogo utiliza um sistema **d20 + Atributo** contra uma **Classe de Dificuldade (CD)**.

---

### 1.1 Dados e Convenções

Os dados usados são d4, d6, d8, d10, d12 e d20.

**Vantagem e Desvantagem** aplicam-se a qualquer rolagem de dados (testes, ataques, dano, evolução de atributos, etc.). Circunstâncias favoráveis concedem **Vantagem** (role dois dados e use o maior resultado); circunstâncias desfavoráveis impõem **Desvantagem** (role dois dados e use o menor). Múltiplas fontes não se acumulam, e Vantagem e Desvantagem se anulam mutuamente.

**Margem:** a margem é a diferença entre o valor obtido no teste e o valor que se precisava para passar. Uma margem positiva indica quantos pontos foram obtidos além do necessário; uma margem negativa indica quantos pontos faltaram para se alcançar o sucesso.

---

### 1.2 Atributos (Capacidades)

Os atributos são medidos em uma escala de **0 a 8**. O valor do atributo é somado diretamente ao d20 em testes relevantes.

- **Físico (FIS):** força, resistência, vigor, atletismo e capacidade de carga.
- **Mental (MEN):** astúcia, conhecimento, lógica, persuasão, medicina e disciplina arcana.
- **Sensorial (SEN):** destreza, coordenação motora, reflexos, furtividade e percepção.

Os atributos evoluem conforme o personagem sobe de nível, utilizando o **Dado de Evolução** definido por sua classe (veja os Capítulos 2 e 3). Nenhum atributo pode ultrapassar **8** (ou **6**, caso evolua com `1d6`).

---

### 1.3 Moral

A **Moral (MOR)** representa força interior, convicção e resiliência espiritual. Segue a escala de **0 a 8** e flutua conforme as ações do personagem durante o jogo (Capítulo 8), sendo usada para resistir ao medo, influências mentais opressoras, testes de sorte, Intervenção Narrativa e conjuração druídica.

**Moral Base:** é o ponto de equilíbrio natural do personagem, calculado a partir dos valores **permanentes** dos seus três atributos:

> **`Moral Base = (FIS + MEN + SEN) ÷ 3`** *(arredondado para baixo, mínimo **2** e máximo **8**)*

- **Druidas** somam **`+2`** diretamente à fórmula — `((FIS + MEN + SEN) ÷ 3) + 2` (arredondado para baixo, mínimo **2** e teto **8**) — refletindo sua conexão com o Miska.
- Reduções temporárias de atributos (Fome, Sede, Fadiga ou desgaste mental arcano) **não** alteram a Moral Base.
- Todo personagem inicia a aventura com sua Moral atual igual à sua Moral Base (**2** para a maioria das classes no Nível 1; **3** para Druidas).

**Equilíbrio no Descanso:** ao completar um **descanso completo (8 horas)**, a Moral atual do personagem caminha **1 ponto na direção da sua Moral Base** — sobe `+1` se estiver abaixo dela (recuperando-se de traumas ou gastos), ou desce `–1` se estiver acima dela (o ímpeto de euforia assenta). Ações narrativas marcantes e testes de sorte podem elevar a Moral acima da Base (até o teto `8`) ou derrubá-la até `0`.

Quando a Moral atinge **0**, todos os testes de Moral são feitos com **Desvantagem**. **Druidas** com Moral 0 não podem conjurar magias normalmente (Capítulo 7).

**Testes de sorte:** `d20 + Moral` contra uma CD definida pelo Mestre (normalmente 12 a 15). Representam a força do destino ou da convicção sobre eventos fortuitos.

---

### 1.4 Proficiência e Antecedente

Em Triskel não existem listas de perícias. A competência de um personagem em tarefas específicas é definida por duas ferramentas simples: **Proficiência** e **Antecedente**.

- **Ações Comuns:** qualquer personagem tenta normalmente (`d20 + Atributo`).
- **Ações Especializadas (sem Proficiência):** certas atividades técnicas ou marciais — como empunhar armas complexas, conjurar uma Forma do Miska fora do seu domínio, operar kits especializados (Alquimia, Ladinagem, Armadilhas, Reparos) ou realizar procedimentos avançados — são naturalmente feitas com **Desvantagem** por quem não possui treinamento.
- **Proficiência:** concedida pela classe (e detalhada no Capítulo 4). Ter proficiência em uma arma, ferramenta ou escola de magia **elimina a Desvantagem natural**, permitindo rolar normalmente. Quando uma classe possui **Domínio** sobre uma área específica, ela concede **Vantagem** na rolagem.
- **Antecedente:** uma ocupação ou origem breve escolhida na criação do personagem (ex.: *Ferreiro, Batedor, Escriba, Marinheiro*). Sempre que o personagem realizar uma tarefa fora de combate diretamente ligada ao seu Antecedente, o Mestre pode remover uma Desvantagem natural ou conceder **Vantagem**.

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

---

### 1.6 Salvaguardas

Uma salvaguarda é um teste especial para resistir a efeitos nocivos ou perceber perigos. A CD é definida pelo Mestre ou pelo efeito que a desencadeou.

- **Salvaguarda de Físico (`d20 + Físico`):** venenos, doenças, fadiga, sangramento, sobrevivência a ferimentos.
- **Salvaguarda de Mental (`d20 + Mental`):** confusão, controle mental, ilusões, sobrecarga psíquica.
- **Salvaguarda de Sensorial (`d20 + Sensorial`):** surpresas, armadilhas, esquiva de magias de área, ofuscamento, desequilíbrio, percepção.
- **Salvaguarda de Moral (`d20 + Moral`):** medo, desespero, intimidação, efeitos de terror. Com Moral 0, rola-se com Desvantagem.

#### Percepção Passiva e Armadilhas

O Mestre conduz as salvaguardas de Sensorial de forma **passiva e secreta** em nome dos jogadores. Jogadores **nunca** pedem um teste de percepção. Se a situação estiver ligada a uma especialidade da classe ou ao Antecedente, o Mestre concede **Vantagem** na salvaguarda. Em caso de sucesso, o Mestre descreve pistas sensoriais (um odor, uma corrente de ar, marcas no chão), não a conclusão. A interpretação cabe aos jogadores.

Não existe teste ativo para "procurar armadilhas". Perceber indícios de uma armadilha é uma salvaguarda de Sensorial comum. Desarmar uma armadilha já detectada exige um teste de **Sensorial** (ou **Mental**, a critério do Mestre) com CD baseada na complexidade; sem um **Kit de Ladinagem** ou proficiência adequada, o teste sofre **Desvantagem**.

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

*Exemplo:* um personagem rola `20` em um teste de Mental para decifrar inscrições antigas. Primeiro sobe `+1` na Moral (indo de `2` para `3`) e propõe descobrir uma passagem secreta escondida nas runas. O Mestre avalia como improvável e define `CD 18`. O jogador acha arriscado e faz uma revisão: propõe encontrar uma pista clara sobre a armadilha da sala seguinte. O Mestre define `CD 14`. O jogador aceita, rola `d20 + 3`, tira `15` e descobre o mecanismo oculto.

#### Desastre (1 natural)

1. **Falha automática e –1 Moral:** a ação falha automaticamente e o personagem perde imediatamente **`1 ponto de Moral`** (mínimo `0`).
2. **Gravidade do Desastre (`1d20` do Mestre):** o Mestre rola **`1d20`** para medir o quão severa será a complicação narrativa imediata — **quanto maior o resultado, pior o desastre**:

| **1d20** | **Gravidade** | **Referência para o Mestre** |
| :---: | --- | --- |
| **1–5** | **Leve** | Contratempo menor (perde o passo, faz barulho leve, fica mal posicionado). |
| **6–12** | **Moderado** | Complicação concreta (arma escapa, ferramenta quebra, atrai atenção de guardas). |
| **13–17** | **Grave** | Revés pesado (cai no chão, abre ataque de oportunidade, atinge objeto ou aliado próximo). |
| **18–20** | **Catastrófico** | Pior cenário plausível na cena (ferimento direto, equipamento vital danificado, agrava a situação do grupo inteiro). |
