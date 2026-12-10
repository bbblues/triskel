#!/usr/bin/env node
'use strict';

/**
 * _sim_classes_v2.js — números da "Avaliação das Classes v2" (Triskel).
 *
 * Uso:  node _sim_classes_v2.js
 *
 * NÃO é o capítulo 9. O capítulo 9 continua sendo a autoridade numérica; este
 * script só calcula o que a avaliação das classes precisa e que o cap. 9 não
 * mede: o build invertido do Combatente, o custo/ganho da inversão por nível e
 * as opções de Esquiva do Especialista.
 *
 * Mesmo método do _sim_evolucao.js: "role o dado; se o resultado for maior que
 * o valor atual, +1", 9 rolagens (Níveis 2 a 10), cadeia de Markov exata para os
 * atributos. A única parte nova é a decisão por nível (programação dinâmica
 * sobre o par COR/INS).
 *
 * Premissas do combate (as mesmas do cap. 9 §5 e do _sim_evolucao.js):
 *   - chefe de referência: ataque +8, dano 2d8+6 (média 15);
 *   - alvo do modelo ofensivo: Esquiva 15, RD 4;
 *   - Nv 10, sem talentos de Vitalidade/Esquiva, escudo pesado no Combatente;
 *   - acerto exige igualar ou superar.
 *
 * ATUALIZAÇÃO (2026-12-09): o +1 do Combatente passou a ser fixo em Corpo.
 * A linha "Invertido puro (+1 INS)" e a política partindo de (1,3) ficam como
 * registro histórico; o build invertido legal é (+1 COR, dados trocados):
 * COR 6,50 / INS 7,82. O build de Instinto não supera o Ladino (7,97).
 */

// ---------------------------------------------------------------------------
// 0. Motor
// ---------------------------------------------------------------------------

const TETO = 8;

/** Pesos de um dN com Vantagem (mode +1), Desvantagem (-1) ou normal (0). */
function pesos(faces, mode) {
  const p = new Map();
  if (mode === 0) {
    for (let r = 1; r <= faces; r++) p.set(r, 1);
    return { p, den: faces };
  }
  for (let r = 1; r <= faces; r++) p.set(r, mode > 0 ? 2 * r - 1 : 2 * (faces - r) + 1);
  return { p, den: faces * faces };
}

const D12V = { faces: 12, mode: 1, nome: '1d12 Vant.' };
const D8 = { faces: 8, mode: 0, nome: '1d8' };

/** Distribuição de um atributo após `passos` rolagens, partindo de `inicio`. */
function dist(spec, inicio, passos) {
  const { p, den } = pesos(spec.faces, spec.mode);
  let d = new Array(TETO + 1).fill(0);
  d[inicio] = 1;
  for (let s = 0; s < passos; s++) {
    const nd = new Array(TETO + 1).fill(0);
    for (let v = 0; v <= TETO; v++) {
      if (!d[v]) continue;
      for (const [r, w] of p) {
        const nv = Math.min(TETO, r > v ? v + 1 : v);
        nd[nv] += (d[v] * w) / den;
      }
    }
    d = nd;
  }
  return d;
}
const esperado = (d) => d.reduce((s, x, v) => s + v * x, 0);
const esperadoNv = (spec, inicio, nivel) => esperado(dist(spec, inicio, nivel - 1));

/** d20 + ataque >= esquiva (igualar ou superar acerta). */
function acerto(ataque, esquiva) {
  const precisa = Math.max(1, Math.min(20, Math.ceil(esquiva - ataque)));
  return (21 - precisa) / 20;
}

/** Escada de exigência de Corpo das armaduras (cap. 5 §5.4). */
const ESCADA = [[1, 1], [3, 2], [5, 3], [7, 4], [8, 5]];
function rdDeArmadura(corEfetivo) {
  let rd = 0;
  for (const [req, r] of ESCADA) if (corEfetivo >= req) rd = r;
  return rd;
}

const CHEFE = { ataque: 8, dano: 15 };
const ALVO = { esquiva: 15, rd: 4 };

/**
 * Derivados de combate para um par (COR, INS).
 * `base` = base de Esquiva da classe; `escudo` = bônus; `familiar` = Armadura Familiar.
 */
function perfil(cor, ins, { base, escudo, familiar = false, rdFixa = null } = {}) {
  const vit = Math.round(10 + 3 * cor);
  const esq = base + ins + escudo;
  const rd = rdFixa !== null
    ? rdFixa
    : rdDeArmadura(cor + (familiar ? 1 : 0)) + (familiar ? 1 : 0);
  const p = acerto(CHEFE.ataque, esq);
  const danoRodada = p * (CHEFE.dano - rd);
  return { cor, ins, vit, esq, rd, danoRodada, ehp: vit / danoRodada };
}

/** DPS de duas armas de uma mão 1d8 com Ambidestria (o build dominante). */
function dpsDuasArmas(atributo, rd = ALVO.rd) {
  const p = acerto(atributo, ALVO.esquiva);
  return 2 * p * (4.5 + atributo - rd);
}

/** DPS de um ataque 1d8 com Mente (Especialista). */
function dpsUmaArma(faces, atributo, rd = ALVO.rd) {
  const p = acerto(atributo, ALVO.esquiva);
  return p * ((faces + 1) / 2 + atributo - rd);
}

// ---------------------------------------------------------------------------
// 1. Combatente — estilos fixos e inversão por nível
// ---------------------------------------------------------------------------

console.log('TRISKEL — Avaliação das Classes v2 (auxiliar do cap. 9)');
console.log('Cadeia de Markov exata para atributos; DP para a inversão por nível.');
console.log('');

const n2 = (x) => x.toFixed(2).replace('.', ',');
const n3 = (x) => x.toFixed(3).replace('.', ',');
const pct = (x) => `${(x * 100).toFixed(0)}%`;

function tabela(cabecalho, linhas) {
  const todas = [cabecalho, ...linhas];
  const larguras = cabecalho.map((_, i) =>
    Math.max(...todas.map((l) => String(l[i]).length)),
  );
  const monte = (l) => l.map((c, i) => String(c).padEnd(larguras[i])).join('  ').trimEnd();
  console.log(monte(cabecalho));
  console.log(larguras.map((l) => '─'.repeat(l)).join('  '));
  for (const l of linhas) console.log(monte(l));
  console.log('');
}

console.log('§1 — Combatente: os estilos no Nv 10 (valor esperado)');
console.log('');

const normalCor = esperadoNv(D12V, 3, 10);
const normalIns = esperadoNv(D8, 1, 10);
const invIns = esperadoNv(D12V, 3, 10);
const invCor = esperadoNv(D8, 1, 10);
const hibCor = esperadoNv(D8, 3, 10);
const hibIns = esperadoNv(D12V, 1, 10);

tabela(
  ['Estilo', 'COR', 'INS', 'Soma COR+INS', 'Leitura'],
  [
    ['Normal (Peso)', n2(normalCor), n2(normalIns), n2(normalCor + normalIns), 'o build de hoje'],
    ['Invertido puro (+1 INS)', n2(invCor), n2(invIns), n2(invCor + invIns), 'espelho do normal'],
    ['Híbrido (+1 COR, dados invertidos)', n2(hibCor), n2(hibIns), n2(hibCor + hibIns), 'o otimizador'],
  ],
);
console.log('O híbrido existe porque o +1 de criação fica onde foi posto e só os dados se invertem.');
console.log('');

// --- DP: escolher, a cada nível, qual dado vai em qual atributo ------------
function transicoes(specC, specI) {
  const pc = pesos(specC.faces, specC.mode);
  const pi = pesos(specI.faces, specI.mode);
  const out = [];
  for (const [rc, wc] of pc.p) {
    for (const [ri, wi] of pi.p) {
      out.push({ rc, ri, w: (wc * wi) / (pc.den * pi.den) });
    }
  }
  return out;
}
const TCI = transicoes(D12V, D8);
const TIC = transicoes(D8, D12V);
const prox = (v, r) => Math.min(TETO, r > v ? v + 1 : v);

const V = Array.from({ length: 10 }, () =>
  Array.from({ length: 9 }, () => new Array(9).fill(0)),
);
for (let c = 0; c <= 8; c++) for (let i = 0; i <= 8; i++) V[0][c][i] = c + i;

for (let t = 1; t <= 9; t++) {
  for (let c = 0; c <= 8; c++) {
    for (let i = 0; i <= 8; i++) {
      let a = 0;
      for (const tr of TCI) a += tr.w * V[t - 1][prox(c, tr.rc)][prox(i, tr.ri)];
      let b = 0;
      for (const tr of TIC) b += tr.w * V[t - 1][prox(c, tr.rc)][prox(i, tr.ri)];
      V[t][c][i] = Math.max(a, b);
    }
  }
}

/** Distribuição final sob uma política `regra(c, i) -> 'CI' | 'IC'`. */
function distribuir(inicioC, inicioI, regra) {
  let d = Array.from({ length: 9 }, () => new Array(9).fill(0));
  d[inicioC][inicioI] = 1;
  for (let t = 0; t < 9; t++) {
    const nd = Array.from({ length: 9 }, () => new Array(9).fill(0));
    for (let c = 0; c <= 8; c++) {
      for (let i = 0; i <= 8; i++) {
        if (!d[c][i]) continue;
        for (const tr of regra(c, i) === 'CI' ? TCI : TIC) {
          nd[prox(c, tr.rc)][prox(i, tr.ri)] += d[c][i] * tr.w;
        }
      }
    }
    d = nd;
  }
  let ec = 0, ei = 0, ambos7 = 0;
  for (let c = 0; c <= 8; c++) {
    for (let i = 0; i <= 8; i++) {
      ec += c * d[c][i];
      ei += i * d[c][i];
      if (c >= 7 && i >= 7) ambos7 += d[c][i];
    }
  }
  return { ec, ei, total: ec + ei, ambos7 };
}

const guloso = distribuir(3, 1, (c, i) => (c < i ? 'CI' : 'IC'));
const gulosoInv = distribuir(1, 3, (c, i) => (c < i ? 'CI' : 'IC'));

console.log('§2 — Combatente: o que a inversão por nível acrescenta');
console.log('');
tabela(
  ['Política', 'COR', 'INS', 'Total', 'Ganho vs fixo'],
  [
    ['Fixo normal', n2(normalCor), n2(normalIns), n2(normalCor + normalIns), '—'],
    ['Fixo invertido', n2(invCor), n2(invIns), n2(invCor + invIns), '—'],
    ['Por nível, equilibrando', n2(guloso.ec), n2(guloso.ei), n2(guloso.total), `+${n2(guloso.total - normalCor - normalIns)}`],
  ],
);
// A DP dá o valor total, não uma distribuição; imprime o teto e a política equilibrada.
console.log(`Teto do total COR+INS com a DP: ${n2(V[9][3][1])} (contra ${n2(normalCor + normalIns)} do fixo).`);
console.log(`Distribuição equilibrando: COR ${n2(guloso.ec)} / INS ${n2(guloso.ei)}; P(ambos ≥ 7) = ${pct(guloso.ambos7)}.`);
console.log(`Partindo invertido (+1 INS), a mesma política leva a COR ${n2(gulosoInv.ec)} / INS ${n2(gulosoInv.ei)}.`);
console.log('O ganho não vem de "mais dado": vem de dar o 1d12 Vant. ao atributo que ainda pode subir.');
console.log('');

// --- Builds inteiros (a ficha de mesa, não a média) ------------------------
console.log('§3 — Combatente: builds no Nv 10 (inteiros) contra o chefe +8 / 15');
console.log('');
const builds = [
  { nome: 'Peso (COR 8 / INS 6)', ...perfil(8, 6, { base: 9, escudo: 2, familiar: true }) },
  { nome: 'Agilidade pura (COR 6 / INS 8)', ...perfil(6, 8, { base: 9, escudo: 2, familiar: true }) },
  { nome: 'Espadachim (COR 7 / INS 8)', ...perfil(7, 8, { base: 9, escudo: 2, familiar: true }) },
  { nome: 'Adaptativo (COR 8 / INS 7)', ...perfil(8, 7, { base: 9, escudo: 2, familiar: true }) },
];
tabela(
  ['Build', 'Vit', 'Esq', 'RD', 'Dano/rodada', 'eHP', 'DPS (2 armas)'],
  builds.map((b) => [
    b.nome, b.vit, n2(b.esq), b.rd, n2(b.danoRodada), n2(b.ehp),
    n2(dpsDuasArmas(Math.max(b.cor, b.ins))),
  ]),
);
console.log('Sem talentos de Vitalidade/Esquiva. O DPS usa o melhor dos dois atributos (8 em todos os builds).');
console.log('Limiares que importam: com COR 6 + Armadura Familiar, a armadura RD 4 passa a caber (RD 5 no total);');
console.log('com COR 7, cabe a RD 5 (RD 6 no total). Por isso o híbrido com +1 em COR rende mais que o invertido puro.');
console.log('');

console.log('§3b — Os mesmos builds pelo valor esperado do cap. 9 (para comparar com a tabela publicada)');
console.log('');
const evBuilds = [
  ['Peso', normalCor, normalIns],
  ['Invertido puro', invCor, invIns],
  ['Híbrido', hibCor, hibIns],
  ['Adaptativo (equilíbrio)', guloso.ec, guloso.ei],
];
tabela(
  ['Build', 'COR', 'INS', 'Vit', 'Esq', 'RD', 'eHP'],
  evBuilds.map(([nome, cor, ins]) => {
    const p = perfil(cor, ins, { base: 9, escudo: 2, familiar: true });
    return [nome, n2(cor), n2(ins), p.vit, n2(p.esq), p.rd, n2(p.ehp)];
  }),
);
console.log('O RD do valor esperado fica preso no limiar (COR 5,90 < 6, o requisito da RD 4 com a Familiar);');
console.log('o personagem inteiro com COR 6 já veste RD 5. É a diferença entre a planilha e a ficha.');
const distCorInv = dist(D8, 1, 9);
const pCor6 = distCorInv[6] + distCorInv[7] + distCorInv[8];
console.log(`No build invertido, P(COR ≥ 6) = ${pct(pCor6)} (logo, P(COR < 6) = ${pct(1 - pCor6)}).`);
console.log('');

// ---------------------------------------------------------------------------
// 2. Especialista — opções de Esquiva e dano
// ---------------------------------------------------------------------------

console.log('§4 — Especialista: o que a Mente pode comprar (Nv 10, inteiros)');
console.log('');

// Cada opção é um par (esquiva, dano por rodada). O contra-ataque usa a taxa de erro do chefe.
const opcoesEsp = [
  ['Hoje: 8 + INS + escudo', 8 + 6 + 1],
  ['Mente no lugar de INS (A)', 8 + 8 + 1],
  ['8 + INS + 1 de Leitura (B)', 8 + 6 + 1 + 1],
];
const danoBase = dpsUmaArma(8, 8);

tabela(
  ['Regra de Esquiva', 'Esq', 'Acerto do chefe', 'Dano/rodada', 'eHP', 'DPS (ataque + contra-ataque)'],
  opcoesEsp.map(([nome, esq]) => {
    const p = acerto(8, esq);
    return [
      nome, n2(esq), pct(p), n2(p * 12), n2(28 / (p * 12)),
      n2(danoBase + (1 - p) * danoBase),
    ];
  }),
);
console.log('DPS: um ataque de 1d8 com Mente 8 (5,95) mais o contra-ataque de Golpe de Estudo quando o');
console.log('inimigo erra (a taxa de erro é a coluna "acerto do chefe" invertida). Sem Provocar, o');
console.log('contra-ataque só acontece quando o inimigo escolhe o Especialista — por isso o Provocar entra.');
console.log('');
console.log(`Com a cota 19 do v1 (COR mid-low, 5,03 → Vitalidade 25), a Esquiva 17 dá eHP ${n2(25 / (acerto(8, 17) * 12))}.`);
console.log('');

// ---------------------------------------------------------------------------
// 3. Conferência com o cap. 9
// ---------------------------------------------------------------------------

console.log('§5 — Conferência (os valores que o cap. 9 publica)');
console.log('');
const conf = [
  ['Combatente COR Nv 10', normalCor, 7.97],
  ['Combatente INS Nv 10', normalIns, 5.90],
  ['Combatente eHP (peso)', perfil(normalCor, normalIns, { base: 9, escudo: 2, familiar: true }).ehp, 6.3],
  ['Especialista COR Nv 10', esperadoNv(D8, 1, 10), 5.90],
  ['Especialista MEN Nv 10', esperadoNv(D12V, 3, 10), 7.97],
  ['Ladino INS Nv 10', esperadoNv(D12V, 3, 10), 7.97],
];
let falhas = 0;
for (const [rotulo, obtido, publicado] of conf) {
  const ok = Math.abs(obtido - publicado) <= 0.011;
  if (!ok) falhas++;
  console.log(`  ${ok ? 'ok ' : 'ERRO'} ${rotulo}: ${n3(obtido)} (publicado ${n3(publicado)})`);
}
console.log('');
console.log(falhas === 0 ? 'CONFERÊNCIA: todos os valores batem com o cap. 9.' : `CONFERÊNCIA: ${falhas} divergência(s).`);
console.log('');
console.log('Notas:');
console.log('  · Este script é auxiliar da avaliação; não substitui o cap. 9.');
console.log('  · O eHP é "quantas rodadas de exposição ao chefe"; ignora burst, magia e controle.');
console.log('  · A inversão por nível foi medida com a decisão ANTES de rolar. Rolar primeiro e');
console.log('    escolher depois vale mais e não é a regra proposta (cap. 3 §3.1).');
console.log('');
