# Triskel v4 — Documento de Design

**Status:** rascunho para aprovação. Nenhum arquivo de regra foi alterado.
**Base:** `v3/` (8 capítulos) e o arquivo `v2` na raiz.
**Objetivo:** transformar o Triskel em um RPG genérico de fantasia medieval, OSR, mantendo o máximo do motor atual.

---

## 1. Posicionamento

Triskel é um RPG de fantasia medieval genérica, de mesa, com motor **d20 + Atributo**, três atributos, Moral, RD/Esquiva e magia livre com custo. A ambição não é emular este ou aquele cenário: é oferecer o mesmo motor "pé no chão" para qualquer mundo de fantasia medieval — do mais baixo ao mais alto — sem virar um jogo de super-heróis. O alvo não é compatibilidade mecânica com Forgotten Realms ou Dark Sun; é capturar os **tropos do RPG clássico** — masmorras, dragões, elfos, anões, orcs, magos, druidas, reinos e guildas — com o mesmo motor.

**Pilares**

1. **Mesma mesa, qualquer mundo.** Classe = arquétipo; Origem = povo; Ocupação = passado. A matemática não muda quando o cenário muda.
2. **Pé no chão.** Combate letal, Vitalidade baixa, cura e ressurreição raras, itens mágicos raros, sobrevivência importa.
3. **Magia é risco, não recurso.** Cada classe paga um custo; não há magias gratuitas; falhar tem consequência.
4. **Ficha pequena.** Sem perícias; Proficiência/Desvantagem; três atributos; uma tabela d20 por classe.
5. **Progressão por marcos, nível 10.** Crescimento horizontal; no topo, influência.
6. **Nenhuma cosmologia embutida.** Nomes, deuses e magia são reskin; o motor não depende de Tir na Nog.

**Não objetivos:** psionismo, defiling, listas de magias por círculo, perícias, alinhamento, niches de super-herói, linha de aventuras.

---

## 2. Diagnóstico do v3

### 2.1 O que já funciona e fica

| Área | O que fica | Por quê |
| --- | --- | --- |
| Resolução | `d20 + Atributo` vs CD; Vantagem/Desvantagem; margem | É o coração do jogo e cabe em qualquer cenário. |
| Atributos | FIS, MEN, SEN em escala 0–8; evolução por dado de classe | Simples, legível e assimétrico. |
| Moral | 0–8, Moral Base, descanso, testes de sorte, Intervenção Narrativa | Dá personalidade ao jogo e não depende de cenário. |
| Perícias | Nenhuma; Proficiência/Desvantagem; Ocupação | Mantém a ficha pequena e o tom OSR. |
| Combate | RD, Esquiva, ferimentos, morte, descanso, condições | Letal e tático sem grade. |
| Magia | Motor livre (descrever efeito + CD), custo por classe, rituais | É a identidade do jogo; não precisa de listas. |
| Progressão | Marcos, nível 10, tabela d20 por classe | Horizontal e OSR. |
| Equipamento | Categorias de armas, RD, durabilidade, carga | Genérico o bastante. |

### 2.2 O que impede o uso genérico

| Problema | Evidência no v3 | Correção proposta |
| --- | --- | --- |
| Classe = povo | Fomoriano e Shide são classes; não existe "elfo mago" ou "orc ladino" | Separar Origem (povo) de Classe (arquétipo). |
| Cosmologia embutida | Miska, Tir na Nog, Caladmor, Tuatha, Triskelion, Zona de Exclusão | Trocar por termos genéricos; lore sai do núcleo. |
| Magia presa ao cenário | "Formas do Miska"; magia rúnica como classe | "Formas" genéricas; rúnico fica arquivado. |
| Antecedente só de ocupação | Não há camada de povo | Criar Origem + manter Ocupação. |
| Referências cruzadas | Fomoriano em Combate/Equipamento/Proficiências; Shide em Magia/Proficiências | Varredura de terminologia e regras. |
| Bestiário e itens de cenário | Saqueador Fomoriano, Construto Tuatha, Abominação do Miska, relíquias Tuatha | Renomear mantendo as estatísticas. |

### 2.3 O que sai do núcleo

- **Classes Fomoriano e Shide.** Viram Origens; as mecânicas de classe ficam arquivadas (Apêndice B).
- **Cosmologia do Miska.** Nome, origem única da magia e "vontade" do Miska.
- **Cenário de Tir na Nog.** Caladmor, Tuatha, Triskelion, Zona de Exclusão, A Ruptura, Observadores, Senhor das Sombras.
- **Referências cruzadas** a Fomoriano/Shide em Combate, Equipamento, Proficiências e Magia.
- **Bestiário e itens** com nomes de cenário.

### 2.4 Invariantes (não mexer)

- `d20 + Atributo` vs CD; CD 12/15/18/21; sucesso automático abaixo de 12; falha automática acima de 21.
- Três atributos (FIS, MEN, SEN) em 0–8; teto 8; teto 6 para dado `1d6`.
- Vantagem/Desvantagem; margem; Triunfo/Desastre.
- Moral 0–8; Moral Base `(FIS+MEN+SEN)÷3`, mínimo 2, teto 8; Druida +2.
- Salvaguardas de FIS/MEN/SEN/Moral; percepção passiva.
- Percepção: os sentidos revelam **indícios**, não conclusões; não existe teste para "achar armadilha" ou "achar passagem secreta".
- Sem perícias; Proficiência/Desvantagem; Ocupação.
- Vitalidade `10 + 3×FIS`; Esquiva `8 + SEN`; RD; ferimentos; morte; descanso.
- Magia livre com custo por classe; magias registradas; rituais; itens raros.
- Progressão por 10 marcos; nível máximo 10; tabela d20 por classe; dados de evolução.
- Equipamento, carga, durabilidade e condições como estão.

---

## 3. Decisões fechadas

| Decisão | Origem |
| --- | --- |
| Triskel é o nome do RPG genérico, não de um cenário. | Resposta do usuário |
| Cinco classes: Combatente, Ladino, Especialista, Arcanista, Druida. | Resposta do usuário |
| Seis Origens: Humano, Elfo, Anão, Halfling, Fomoriano (orc-like), Shide (feérico). | Resposta do usuário |
| Duas camadas: Origem (povo) + Ocupação (antigo Antecedente). | Resposta do usuário |
| Origem leve: 1–2 traços + proficiência/idioma, sem bônus de atributo. | Resposta do usuário |
| Magia: motor livre + 7 Formas genéricas; "Miska" aposentado. | Resposta do usuário |
| Custo de magia por classe: Arcanista paga Mental; Druida paga Moral. | Resposta do usuário |
| Dials OSR: cura/ressurreição raras, itens raros, combate letal, sobrevivência, mortais. | Resposta do usuário |
| Sem módulos de cenário; só reskin/tom. | Resposta do usuário |
| Shide: variante leve (Visão na Penumbra + Resistência Feérica); magia rúnica fora do núcleo. | Resposta do usuário |
| Fomoriano: apenas Pele Densa (RD 1, `–1` Esquiva); sem visão no escuro/aquático. | Resposta do usuário |
| Sem proficiência de arma por Origem/Ocupação; armas são da Classe. | Resposta do usuário |
| Manter Ladino e Especialista; Especialista = classe não mágica focada em Mental/Inteligência. | Resposta do usuário |
| Percepção: sentidos revelam indícios, não conclusões; testes sociais usam receptividade (narrativa ou 3d6) e o argumento ajusta a CD. | Resposta do usuário |
| Documento de design antes de reescrever os arquivos. | Resposta do usuário |

---

## 4. Arquitetura da ficha

### 4.1 Três camadas

| Camada | O que define | O que concede | O que não concede |
| --- | --- | --- | --- |
| **Origem** | O povo, a cultura, o corpo | 1 idioma, 1 proficiência (ferramenta ou idioma extra), 1–2 traços (um pode ser maior, se tiver custo) | Bônus de atributo, proficiência de arma, ataque extra, conjuração plena, +1 geral |
| **Classe** | O arquétipo, o papel no grupo | +1 atributo, Vitalidade, dados de evolução, proficiências, talentos iniciais, equipamento, tabela d20 | Povo, idioma, cultura |
| **Ocupação** | O ofício, o passado | 1 proficiência (ferramenta ou idioma extra), Vantagem situacional fora de combate | Bônus de ataque, proficiência de arma, conjuração, +1 geral |

**Terminologia:** "Antecedentes" passa a ser o termo guarda-chuva para **Origem + Ocupação**. Na ficha: `Origem: ___` e `Ocupação: ___`.

### 4.2 Criação (passo a passo)

1. **Origem:** escolha o povo; anote idioma, proficiência e traços.
2. **Classe:** escolha o arquétipo; anote bônus, dados de evolução, proficiências, talentos e equipamento.
3. **Atributos:** distribua `2, 1, 1`; aplique o `+1` da classe; nenhum bônus de Origem.
4. **Ocupação:** escolha o antigo ofício; anote proficiência e Vantagem situacional.
5. **Derivados:** Vitalidade, Esquiva, Moral Base, carga.
6. **Fechamento:** proficiências, talentos, equipamento, idiomas.

### 4.3 Atributos, Moral e derivados

Sem mudança: escala 0–8; `2/1/1 + 1` da classe; Moral Base `(FIS+MEN+SEN)÷3`, mínimo 2, teto 8; Druida +2; Vitalidade `10+3×FIS`; Esquiva `8+SEN`; carga `2+FIS` (`5+FIS` com mochila).

### 4.4 Exemplo

**Anão Druida, Ocupação Curandeiro.** Atributos: `2` FIS, `1` MEN, `1` SEN; bônus de classe `+1 FIS` → **FIS 3, MEN 1, SEN 1**. Vitalidade `10+9=19`; Esquiva `8+1=9`; Moral Base `((3+1+1)÷3)+2 = 3`. Proficiências: armas simples/leves, duas Formas, Kit de Reparos (Origem), Kit de Medicina (Ocupação). Traços: Visão no Escuro, Resistência a Veneno. Idiomas: Comum, Anão.

---

## 5. Origens

### 5.1 Orçamento de poder

- **1 idioma** (além do Comum) + **1 proficiência** (ferramenta ou idioma extra).
- **1–2 traços**; um deles pode ser **maior** se tiver custo/limitação embutido (ex.: Pele Densa com `–1` Esquiva).
- **Traço estreito:** uma situação clara; Vantagem, permissão ou pequeno recurso. Ex.: Visão na Penumbra, Resistência a Veneno, Sentidos Élficos.
- **Traço maior:** impacto amplo, mas com custo/limitação. Ex.: RD 1 natural.
- **Como antecedente:** a Origem pode remover uma Desvantagem natural em tarefas claramente culturais do povo (ex.: anão avaliando pedra, elfo lendo inscrições élficas), a critério do Mestre. Não concede bônus numérico.
- **Proibido:** `+1` de atributo, `+1` geral de ataque/Esquiva/RD, ataque extra, conjuração plena, imunidade ampla.
- **Sem armas:** Origem e Ocupação não concedem proficiência de arma; armas são território da Classe.
- **Regra de duplicidade:** se a Origem conceder uma proficiência que a classe já dá, escolha outra do mesmo tipo.

### 5.2 Tabela das seis Origens

| Origem | Conceito | Traços centrais | Proficiência | Idioma | Alternativas |
| --- | --- | --- | --- | --- | --- |
| **Humano** | Adaptável, ambicioso, proliferante | **Adaptável:** 1 proficiência extra (ferramenta ou idioma). **Vontade:** 1 vez por descanso completo, rerrola um teste de Moral. | Qualquer ferramenta ou idioma extra | Comum + 1 à escolha | Trocar Vontade por `+1` Moral Base (opcional, mais forte). |
| **Elfo** | Longevo, sensorial, ligado ao natural | **Visão na Penumbra.** **Sentidos Élficos:** Vantagem em salvaguardas de Sensorial contra surpresa. | Kit de ofício (caça) | Élfico | Trocar Sentidos por **Passo Leve** (ignora terreno difícil natural). |
| **Anão** | Resistente, engenheiro, teimoso | **Visão no Escuro.** **Resistência a Veneno:** Vantagem em salvaguardas de Físico contra veneno. | Kit de Reparos | Anão | Adicionar **Conhecimento de Pedra** (Vantagem em testes de pedra/construção) como terceiro traço estreito. |
| **Halfling** | Pequeno, sortudo, corajoso | **Pequeno:** +1 Esquiva contra ataques à distância; não usa armas de duas mãos nem armaduras pesadas. **Sortudo:** 1 vez por sessão, rerrola um teste. | Kit de Ladinagem | Halfling | Trocar Sortudo por **Corajoso** (Vantagem em salvaguardas de Moral contra medo). |
| **Fomoriano** | Linhagem orc, mas não monstruosa; forte, denso, marginalizado | **Pele Densa:** RD 1 natural (acumula com armadura); `–1` Esquiva (custo do RD). *(Único traço.)* | Kit de ofício (forja) | Fomoriano | Sem variações no núcleo; variações de pele ficam para suplemento. |
| **Shide** | Feérico, rúnico, estranho; entre o encanto e o arrepio | **Visão na Penumbra.** **Resistência Feérica:** Vantagem em salvaguardas contra encantamento e ilusão. | Kit de ofício (runas) | Shide | Magia Rúnica fica arquivada para suplemento. |

### 5.3 Descrições curtas

- **Humano:** o povo que se espalha, se adapta e aprende. Não tem um dom, tem pressa.
- **Elfo:** longevo, de sentidos afiados; costuma ser o olho e o arco do grupo.
- **Anão:** corpo denso, mão de artesão, memória de pedra; resiste onde outros quebram.
- **Halfling:** pequeno o bastante para passar despercebido, sortudo o bastante para sobreviver.
- **Fomoriano:** linhagem orc sem a caricatura monstruosa; força, pele dura e desconfiança alheia.
- **Shide:** toque feérico; runas, encantamento e uma beleza que incomoda.

### 5.4 Idiomas e visão

**Idiomas:** Comum (comércio), Élfico, Anão, Halfling, Fomoriano, Shide e Antigo (ruínas e inscrições). Um personagem fala Comum + o idioma da Origem; a Ocupação pode conceder outro.

**Traços de visão:** *Visão na Penumbra* = enxerga na penumbra como luz plena. *Visão no Escuro* = enxerga no escuro total como penumbra (até 9 m).

### 5.5 Interações

- **Origem + Classe:** a Origem dá o corpo e a cultura; a Classe dá o treino. Um Fomoriano Combatente é um guerreiro de pele dura; um Fomoriano Arcanista é raro e desconfiado.
- **Origem + Ocupação:** se as duas cobrem a mesma tarefa, aplique **apenas uma Vantagem** (a mais específica).
- **Evolução:** a Origem não altera dados de evolução nem tetos.
- **Magia:** a Origem não concede conjuração; magia é território da Classe.

### 5.6 Decisões fechadas

- **Shide:** variante leve (Visão na Penumbra + Resistência Feérica); magia rúnica fica arquivada.
- **Fomoriano:** apenas **Pele Densa** (RD 1, `–1` Esquiva); sem visão no escuro, respiração aquática ou outros traços.
- **Armas:** Origem e Ocupação não concedem proficiência de arma; armas são da Classe.

---

## 6. Ocupações

### 6.1 O que concede

- **1 proficiência** (ferramenta ou idioma extra).
- **Vantagem situacional** fora de combate, ligada ao ofício; o Mestre pode remover uma Desvantagem natural.
- **Kit/ferramenta:** a Ocupação concede o kit ou a ferramenta correspondente à sua proficiência, se houver (sem custo; 1 espaço).
- **Não concede** bônus em ataque, proficiência de arma nem conjuração.

### 6.2 Tabela de Ocupações

| Ocupação | Proficiência | Vantagem situacional |
| --- | --- | --- |
| Ferreiro | Kit de Reparos | forjar/reparar metal, avaliar armas e armaduras |
| Batedor | Kit de ofício (caça) | rastrear, orientar-se, evitar surpresa |
| Escriba | Idioma extra | decifrar, registrar, burocracia |
| Curandeiro | Kit de Medicina | primeiros socorros, diagnosticar |
| Marinheiro | Kit de ofício (navegação) | cordas, barcos, clima |
| Lenhador | Kit de ofício (lenhador) | derrubar, construir, orientar-se na floresta |
| Contrabandista | Kit de Ladinagem | esconderijos, mercado negro, subornos |
| Caçador | Kit de ofício (caça) | rastrear, abater, acampar |
| Cozinheiro | Kit de ofício (cozinha) | preparar comida, identificar ervas |
| Coveiro | Pá | cemitérios, costumes fúnebres, mortos-vivos |
| Mensageiro | Kit de ofício (montaria) | estradas, entregas, notícias |
| Mercador | Idioma extra | barganha, avaliar bens, contatos |

*A lista não é exaustiva; o jogador pode inventar uma Ocupação com aprovação do Mestre.*

**Kits de ofício:** caça, lenhador, forja, navegação, cozinha, montaria e runas são ferramentas genéricas (1 espaço, 5 po); não têm regras próprias e servem para evitar a Desvantagem natural da atividade.

### 6.3 Duplicidade e invenção

- Se a Ocupação conceder uma proficiência que a Classe ou a Origem já dá, escolha outra ferramenta/idioma.
- Ocupações inventadas devem ter 1 proficiência e 1 Vantagem situacional; nada de bônus numérico geral.

---

## 7. Classes (5)

### 7.1 O que muda

- O capítulo passa de **sete** para **cinco** classes.
- Fomoriano e Shide saem da lista de classes; viram Origens.
- "Formas do Miska" → "Formas"; "Miska" → "magia/a Arte"; "Triskelion" → "ordens druídicas".
- O chassi de cada classe (bônus, Vitalidade, dados, proficiências, talentos, tabela d20, equipamento) **não muda**.

### 7.2 Resumo das cinco

| Classe | Papel | Bônus | Dados de Evolução | Proficiências | Custo de magia |
| --- | --- | --- | --- | --- | --- |
| **Combatente** | Linha de frente, armas e armaduras | +1 FIS ou SEN | FIS 1d10; MEN 1d8 Desv.; SEN 1d8 | Todas as categorias de armas | — |
| **Ladino** | Infiltração, precisão, mecanismos (SEN) | +1 SEN | FIS 1d8; MEN 1d8; SEN 1d8 Vant. | Simples, Leves/Precisão, Projéteis Avançados; Ladinagem/Armadilhas | — |
| **Especialista** | Inteligência não mágica: conhecimento, alquimia, medicina, reparos (MEN) | +1 MEN | FIS 1d8 Desv.; MEN 1d8 Vant.; SEN 1d8 | Simples, Leves/Precisão; Alquimia, Medicina, Reparos | — |
| **Arcanista** | Magia por estudo e disciplina | +1 MEN | FIS 1d6; MEN 1d10; SEN 1d8 | Simples; 2 Formas | **Mental** |
| **Druida** | Magia por fé, devoção e natureza | +1 FIS ou SEN | FIS 1d8; MEN 1d8; SEN 1d8 | Simples, Leves/Precisão; 2 Formas | **Moral** |

### 7.3 Fronteira entre Ladino e Especialista

| Frente | Ladino | Especialista |
| --- | --- | --- |
| Atributo | Sensorial | Mental |
| Fantasia | Infiltrador, batedor, assassino | Erudito, técnico, médico, rosto do grupo |
| Combate | Precisão, flanco, Esquiva, mobilidade | Golpe de Estudo, Olho Tático, apoio, cura |
| Ferramentas | Ladinagem/Armadilhas | Alquimia/Medicina/Reparos |
| Fora de combate | Furtividade, escalada, fechaduras, armadilhas, percepção | Conhecimento, investigação, persuasão, enganação, medicina, alquimia, reparos |
| Não é o nicho | Alquimia, medicina, reparos, apoio técnico | Furtividade, armadilhas, assassinato, flanco |

**Regra de fronteira:** quando uma tarefa puder ser resolvida pelos dois, o jogador escolhe o atributo; apenas um Domínio se aplica. O Ladino não pega ferramentas técnicas na progressão; o Especialista não pega Ladinagem/Armadilhas.

**Bardo sem magia:** o Especialista cobre essa fantasia pelo Domínio Mental (persuasão, enganação, conhecimento) e pelos talentos de apoio; ele não conjura.

**Nota (opcional):** se um dia quisermos mais flexibilidade de build, o Domínio Mental pode ser trocado por 3 Especialidades escolhidas (Furtividade, Persuasão, Alquimia...). Não faz parte do v4; o padrão é o Domínio Mental + ferramentas.

### 7.4 Custo de magia por classe

- **Arcanista:** `d20 + Mental`; falha custa 1 Mental; Desastre custa 1 Mental + 1 Moral; Mental 0 = inconsciente.
- **Druida:** `d20 + Moral`; falha custa 1 Moral; Desastre custa 2 Moral no total; Moral 0 = não conjura.
- **Demais classes:** não conjuram.
- **Sem dial de cenário:** o custo é da classe, não do mundo.

### 7.5 O que fica arquivado

- **Fomoriano (classe):** chassi de bárbaro (1d10 FIS, RD natural, Fúria Ancestral, Brutamontes). Pode voltar como classe opcional "Bárbaro" em suplemento.
- **Shide (classe):** chassi de gish rúnico (1d10 SEN, runas, custo em Vitalidade). Pode voltar como classe opcional "Feiticeiro Rúnico" em suplemento.

### 7.6 Ajustes de texto no Capítulo 3

- Remover as seções 3.6 e 3.7.
- Trocar "sete classes" por "cinco classes".
- Trocar "Formas do Miska" por "Formas".
- Trocar "Miska" por "magia" / "a Arte".
- Remover "Triskelion" e "Aos Sí" do texto do Druida/Shide.
- **Ladino:** "Nova Proficiência" só Armas Marciais (as ferramentas de infiltração já são da classe).
- **Especialista:** "Nova Proficiência" só Armas Marciais ou Projéteis Avançados (as ferramentas técnicas já são da classe).
- Adicionar a regra de fronteira (7.3) ao texto das duas classes.
- O Especialista não conjura; o "bardo sem magia" é Domínio Mental + talentos de apoio.
- Manter as tabelas e talentos das cinco classes, ajustando apenas os cruzamentos.

---

## 8. Magia genérica

### 8.1 Nome

Sem nome próprio. No texto de regra: **magia**; na ficção: **a Arte**. As sete **Formas** continuam sendo as escolas.

### 8.2 As sete Formas

| Forma | Domínio | Ajuste |
| --- | --- | --- |
| **Elemental** | Fogo, água, terra, ar, raio | Mantém. |
| **Vital** | Vida selvagem, plantas, veneno, animais | Mantém. |
| **Humana** | Fisiologia humana, cura, diagnóstico | Renomear para **Carne** (corpo, cura, diagnóstico). |
| **Mística** | Planos, proteção, detecção, transporte | Manter **Mística** ou renomear para **Arcana**. |
| **Mental** | Mente, telepatia, controle, sono | Mantém. |
| **Ilusória** | Sentidos, invisibilidade, imagens, sons | Mantém. |
| **Profana** | Trevas, maldições, pactos, necromancia | Mantém. |

### 8.3 Conjuração

Sem mudança: o jogador descreve o efeito; o Mestre define a CD (8–21); `d20 + Atributo` (+ Primor); magia registrada = Vantagem; sem proficiência = Desvantagem; falha normal custa 1 ponto do atributo; Desastre custa o mesmo + 1 Moral + rolagem de gravidade; Triunfo = sucesso + 1 Moral + benefício negociado.

### 8.4 Magia registrada e rituais

- **Arcanista:** grimório, 3 magias iniciais; Vantagem ao conjurar registradas.
- **Druida:** amuleto, 3 magias iniciais; Vantagem ao conjurar registradas.
- **Rituais:** sem mudança; Arcanista conjura Forma não dominada sem Desvantagem; Druida ganha Vantagem.

### 8.5 Magia Rúnica (arquivada)

A variante rúnica do Shide **não faz parte do núcleo**; o Shide aprovado é leve (Visão na Penumbra + Resistência Feérica). As regras abaixo ficam como referência para um suplemento futuro:

- O Shide conhece **1 runa** (uma magia simples de uma Forma à escolha) gravada no corpo.
- Conjura com `d20 + Sensorial`; falha custa **Vitalidade igual à margem** (ignora RD); Desastre apaga a runa até descanso completo com Vitalidade máxima.
- Se tiver uma classe conjuradora, pode gravar magias que conhece como runas, usando o custo da classe.
- **Limite:** 1 runa no Nível 1; runas adicionais exigem talento/Progressão (a definir em suplemento).

### 8.6 Itens mágicos

Renomear e genericizar:

| v3 | v4 |
| --- | --- |
| Relíquias dos Tuatha | Relíquias dos Antigos |
| Adaga Rúnica Shide | Adaga Rúnica |
| Elmo Tuatha | Elmo Antigo |
| Fragmento do Triskel | Fragmento Arcano |
| Aparatos Tuatha | Aparatos Antigos |
| masmorras Tuatha | ruínas antigas |
| Cais em Caladmor | mercado negro |
| Senhor das Sombras | senhor do crime |
| Observadores | autoridades |

### 8.7 Zonas de Magia Instável

- Título: **Zonas de Magia Instável** (sem "Miska Caótico").
- "Zona de Exclusão" vira **Zona Morta** (exemplo de zona instável), sem vínculo com o Triskel.
- Regras de exposição, conjuração e fenômenos aleatórios: sem mudança.

### 8.8 Decisões de nome

- **Formas** vs **Escolas:** proposta = manter **Formas**.
- **Humana** vs **Carne:** proposta = **Carne**.
- **Mística** vs **Arcana:** proposta = manter **Mística** (ou **Arcana**, se preferir mais claro).

---

## 9. Equipamento, Combate e Ritmo

### 9.1 Equipamento

- Remover a menção a "Fomorianos com Duplo" na regra de duas armas.
- Trocar "Relíquias dos Tuatha... Tir na Nog" por "Relíquias antigas...".
- Trocar "Bodhran" por "Tambor".
- Adicionar **Kit de Medicina** (8 po, 1 espaço), **Pá** (2 pp, 1) e os kits de ofício (caça, forja, runas, lenhador, navegação, cozinha, montaria; 5 po, 1 espaço).
- Nenhum preço, RD, durabilidade ou espaço dos itens existentes muda.

### 9.2 Combate

- Remover a exceção de Esquiva do Fomoriano.
- Adicionar nota: "Origens aplicam seus modificadores: Pele Densa (Fomoriano) `–1`; Pequeno (Halfling) `+1` contra ataques à distância."
- Nenhuma regra de rodada, reação, engajar, flanquear, ferimento ou descanso muda.

### 9.3 Bestiário

| v3 | v4 |
| --- | --- |
| Saqueador Fomoriano | Saqueador Bestial |
| Construto Tuatha | Construto Antigo |
| Abominação do Miska | Abominação Mágica |

Estatísticas, Vitalidade, Esquiva, RD, ataque, dano e Hostilidade não mudam.

### 9.4 Ritmo

- "Tir na Nog" → "o mundo" / "a região".
- "ruína Tuatha" → "ruína antiga".
- "relíquias Tuatha" → "relíquias antigas".
- "moldar os rumos de Tir na Nog" → "moldar os rumos da região".
- **Reação de Criaturas:** Hostilidade 0–20 → **Receptividade 3d6** (alinhada ao Capítulo 1).
- **Bestiário:** Saqueador Fomoriano → Saqueador Bestial; Construto Tuatha → Construto Antigo; Abominação do Miska → Abominação Mágica; Guarda Imperial → Guarda.
- Tabelas de marcos, Moral, Sorte, progressão e recompensas: sem mudança.

---

## 10. Guia de Cenários (novo)

### 10.1 Princípio

**Reskin, não novo motor.** O Guia não cria classes, magias ou subsistemas; ele mostra como mudar nomes, frequência e tom sem tocar na matemática.

### 10.2 Forgotten Realms (alta fantasia)

- Muitos conjuradores e itens mágicos; o mundo é mágico, mas o custo da magia continua.
- Ordens, deuses e reinos são sabor; use as Formas como escolas.
- Aumente a frequência de itens e a tolerância a magia; não aumente Vitalidade nem reduza custos.

### 10.3 Dark Sun (deserto, escassez, tirania)

- Metal escasso: armas de metal são caras/raras; use armaduras de couro/osso.
- Sobrevivência em primeiro plano: Fome, Sede, Fadiga.
- Defiling: narrativo; conjurar em excesso corrompe o solo e atrai consequências, sem nova regra.
- Psionismo: reskin de Formas (Mental) ou talentos; sem classe nova no núcleo.
- Deuses ausentes: Druida devoto a elementos/ancestrais.

### 10.4 Cenários autorais

- Use o Glossário (Apêndice A) para trocar nomes.
- 6 Origens cobrem os arquétipos clássicos; povos novos podem ser criados com o orçamento de 5.1.
- Mantenha os invariantes; mude só o sabor.

### 10.5 Dials

| Dial | Padrão OSR | Como mexer | O que não mexer |
| --- | --- | --- | --- |
| Magia | Rara, custosa, arriscada | Mais conjuradores/itens; mesmas regras de custo | Custo por classe, CD, falha |
| Cura | Lenta, cara | Mais poções/rituais; mesma recuperação | Ferimentos/morte |
| Itens | Raros | Mais relíquias; mesma raridade | RD/Esquiva |
| Combate | Letal | Menos ou mais inimigos | Vitalidade, dano, ferimentos |
| Sobrevivência | Importa | Mais ou menos viagem | Fome/Sede/Fadiga |
| Nível | 10 | Marcos mais rápidos | Tabelas e tetos |

### 10.6 O que não fazer

- Não criar classes novas no núcleo (Bárbaro, Clérigo, Feiticeiro ficam para suplementos).
- Não trocar o custo de magia por slots.
- Não introduzir perícias.
- Não prometer compatibilidade mecânica com cenários publicados; o Guia é de tom e reskin.

---

## 11. Plano de reescrita

### 11.1 Arquivos

```
v4/
  0 Documento de Design.md
  1 Básico.md
  2 Criando um Personagem.md
  3 Classes.md
  4 Proficiências.md
  5 Equipamento.md
  6 Combate.md
  7 Magia.md
  8 O Ritmo da Aventura.md
  9 Guia de Cenários.md
```

- `v3/` fica intacto como arquivo.
- Nenhum arquivo de `v3/` é apagado ou movido sem aprovação.

### 11.2 Ordem e tarefas

| Fase | Arquivo | Tarefas |
| --- | --- | --- |
| 1 | `1 Básico.md` | Trocar Miska por magia; atualizar 1.4 para Origem + Ocupação; reescrever 1.6 (percepção) e 1.5 (lábia); atualizar o exemplo de Triunfo; manter o resto. |
| 2 | `2 Criando um Personagem.md` | Reordenar criação; adicionar 2.2 Origens (tabela + traços) e 2.5 Ocupações; atualizar exemplo. |
| 3 | `3 Classes.md` | Remover 3.6/3.7; trocar "sete" por "cinco"; genericizar Miska/Triskelion; separar Ladino/Especialista (ferramentas e Domínio); manter tabelas. |
| 4 | `4 Proficiências.md` | Trocar "Formas do Miska" por "Formas"; remover Shide/Fomoriano; manter armas só na Classe. |
| 5 | `5 Equipamento.md` | Remover Fomorianos da regra de duas armas; genericizar Tuatha/Tir na Nog. |
| 6 | `6 Combate.md` | Remover exceção Fomoriano; adicionar nota de couraça natural. |
| 7 | `7 Magia.md` | Genericizar 7.1–7.4; renomear 7.8–7.9; magia rúnica fora do núcleo. |
| 8 | `8 O Ritmo da Aventura.md` | Genericizar Tir na Nog/Tuatha; renomear bestiário; alinhar Reação de Criaturas à receptividade (3d6) do Capítulo 1; manter tabelas. |
| 9 | `9 Guia de Cenários.md` | Escrever o guia de reskin/tom e o glossário. |

### 11.3 Critérios de aceite

- [ ] Nenhuma ocorrência de "Miska", "Tuatha", "Caladmor", "Tir na Nog", "Triskelion", "Zona de Exclusão" no núcleo.
- [ ] "Fomoriano" e "Shide" aparecem apenas como Origens, nunca como classes.
- [ ] Nenhuma proficiência de arma é concedida por Origem ou Ocupação.
- [ ] Ladino e Especialista têm nichos disjuntos (ferramentas, Domínio e combate).
- [ ] Cinco classes; seis Origens; duas camadas de antecedente.
- [ ] Todas as tabelas, custos, dados e fórmulas do v3 preservados.
- [ ] Referências cruzadas de capítulo/seção corretas.
- [ ] Exemplo de personagem funcional.
- [ ] Glossário de substituição completo.
- [ ] Playtest: 1 combate, 1 cena de magia, 1 descanso, 1 subida de nível.

### 11.4 O que não será tocado

- Matemática de atributos, Vitalidade, Esquiva, RD, Moral, carga.
- Tabelas d20 das cinco classes, talentos e dados de evolução.
- Regras de combate, ferimentos, morte, descanso, condições.
- Regras de conjuração, custos, rituais, CDs e itens.
- Preços, durabilidade e espaços de equipamento.
- Estatísticas do bestiário.

### 11.5 Verificação

- `grep` de termos proibidos em `v4/`.
- Leitura cruzada de referências ("Capítulo 3", "Seção 7.4").
- Playtest de mesa com as seis Origens.

---

## 12. Riscos

| Risco | Impacto | Mitigação |
| --- | --- | --- |
| Perder as sensações de bárbaro/gish | Fãs de Fomoriano/Shide | Origens preservam o sabor; classes opcionais em suplemento. |
| Fomoriano de um traço só | Origem parecer rala | RD 1 é forte; proficiência, idioma e Ocupação preenchem; variações em suplemento. |
| Shide sem runas | Perder a identidade rúnica | Visão + Resistência Feérica + kit de runas; magia rúnica em suplemento. |
| Ladino e Especialista ainda se sobrepõem | Duas classes parecidas | Nichos disjuntos (7.3) + crossover removido + regra de um Domínio. |
| Origens "sem graça" | Todas parecerem iguais | Orçamento claro + traços distintos + combinações com Ocupação. |
| Poder demais nas Origens | Desbalancear a escala 0–8 | Sem bônus de atributo; traços estreitos; playtest. |
| Falta de Clérigo | Mesas de FR sentirem falta | Druida cobre o divino; Clérigo vira suplemento. |
| Magia livre sem guidance | Mesas travarem na CD | Manter as tabelas de CD do Capítulo 7. |
| Nomes "Combatente/Especialista" | Estranheza | Manter por enquanto; renomear é cosmético. |
| Perda do lore de Tir na Nog | Identidade antiga | `v3/` arquivado; cenário de exemplo opcional depois. |
| Referências cruzadas esquecidas | Regras quebradas | Checklist + grep + leitura cruzada. |

---

## 13. Decisões pendentes

1. **Nomes:** manter "Formas" e renomear "Humana" → "Carne"? "Mística" fica ou vira "Arcana"? — **não bloqueia; sigo a proposta.**
2. **Estrutura:** 8 capítulos com Origens em 2.2, ou 9 com um capítulo "Origens"? — **recomendo 8.**
3. **Ocupação:** 1 proficiência + Vantagem situacional, ou só narrativa? — **recomendo mecânica.**
4. **Lore antiga:** arquivar `v3/` e seguir, ou manter Tir na Nog como cenário de exemplo no Guia? — **recomendo arquivar.**

---

## Apêndice A — Glossário de substituição

| v3 | v4 | Observação |
| --- | --- | --- |
| Miska | magia / a Arte | sem nome próprio |
| Formas do Miska | Formas | mantém as sete |
| Humana (Forma) | Carne | corpo, cura, diagnóstico |
| Mística (Forma) | Mística / Arcana | escolha de naming |
| Tir na Nog | o mundo / a região | sem cenário fixo |
| Caladmor | a cidade / o porto | exemplo |
| Tuatha | os Antigos | civilização precursora |
| Triskelion | ordens druídicas | sem ordem fixa |
| Zona de Exclusão | Zona Morta | exemplo de zona instável |
| A Ruptura | a Queda | evento de fundo opcional |
| Observadores | autoridades | guarda/confisco |
| Senhor das Sombras | senhor do crime | facção genérica |
| Fomoriano (classe) | Fomoriano (Origem) | classe arquivada |
| Shide (classe) | Shide (Origem) | magia rúnica arquivada |
| Saqueador Fomoriano | Saqueador Bestial | bestiário |
| Construto Tuatha | Construto Antigo | bestiário |
| Abominação do Miska | Abominação Mágica | bestiário |
| Adaga Rúnica Shide | Adaga Rúnica | item |
| Elmo Tuatha | Elmo Antigo | item |
| Fragmento do Triskel | Fragmento Arcano | evita confusão com a marca |
| Aparatos Tuatha | Aparatos Antigos | itens |
| Relíquias Tuatha | Relíquias Antigas | itens |

## Apêndice B — Nota sobre Fomoriano e Shide

As classes Fomoriano e Shide do v3 ficam **arquivadas** em `v3/3 Classes.md` (seções 3.6 e 3.7). No v4:

- **Fomoriano** é uma Origem (linhagem orc, não monstruosa). O chassi de bárbaro (Fúria Ancestral, Brutamontes, RD natural, 1d10 FIS) pode voltar como classe opcional **Bárbaro** em um suplemento.
- **Shide** é uma Origem (feérico, rúnico). O chassi de gish (runas, custo em Vitalidade, 1d10 SEN) pode voltar como classe opcional **Feiticeiro Rúnico** em um suplemento.
- Nada é apagado: o material antigo continua em `v3/` e pode ser promovido a suplemento sem reescrever o núcleo.

---

*Fim do documento. Nenhum arquivo de regra foi alterado até aqui.*
