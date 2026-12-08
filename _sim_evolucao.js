#!/usr/bin/env node
'use strict';

/**
 * _sim_evolucao.js — gerador/conferidor dos números do Capítulo 9 (Triskel).
 *
 * Uso:  node _sim_evolucao.js
 *
 * Seções:
 *   §2  todos os dados testados ................. esperado no Nv 10 e P(teto)
 *   §3  escada de grades ........................ Nv 1 / 3 / 7 / 10, alvo, desvio
 *   §4  as cinco classes ........................ matriz COR/INS/MEN + cota de atributos
 *   §5  derivados no Nv 10 ...................... Vitalidade, Esquiva, RD, dano, golpes
 *   §6  modelo ofensivo ......................... DPS por build (o cap. 9 não tem)
 *   §7  conferência ............................. compara tudo com o publicado
 *
 * Método (§1 do cap. 9): "role o dado; se o resultado for maior que o valor atual,
 * +1", uma vez por atributo por nível, 9 rolagens (Níveis 2 a 10).
 *
 * A distribuição é calculada por CARGA DE MARKOV EXATA sobre os estados 0..8, com
 * aritmética de BigInt (nenhum arredondamento no meio do caminho) e nenhuma
 * simulação de Monte Carlo. É por isso que os valores batem com o capítulo.
 *
 * Sem dependências e sem import/require: roda em CommonJS e em ESM.
 */

// ---------------------------------------------------------------------------
// 0. Constantes do sistema
// ---------------------------------------------------------------------------

const TETO_GLOBAL = 8;

/** Escada de exigência de Corpo das armaduras (cap. 5 §5.4; cap. 9 §7). */
const ESCADA_ARMADURA = [
  { rd: 1, reqFis: 1 }, // couro
  { rd: 2, reqFis: 3 }, // brunea anelar
  { rd: 3, reqFis: 5 }, // brunea escamosa
  { rd: 4, reqFis: 7 }, // couraça com malha
  { rd: 5, reqFis: 8 }, // armadura completa
];

/** Chefe de referência do cap. 9 §5: +8 / 2d8+6 (média 15). */
const CHEFE = { ataque: 8, danoMedio: 15 };

/** Alvo de referência do modelo ofensivo (a Abominação do cap. 8 §8.5). */
const ALVO = { esquiva: 15, rd: 4 };

/**
 * Ataque de referência no Nv 10. O atributo esperado é 7,97 (§4), mas o
 * personagem real tem um inteiro, e o cap. 9 §5 usa +8 como referência — então +8.
 */
const ATAQUE_NV10 = 8;

// ---------------------------------------------------------------------------
// 1. Motor: dado, distribuição e cadeia de Markov exata
// ---------------------------------------------------------------------------

/**
 * Pesos de um dN com Vantagem (mode +1), Desvantagem (mode -1) ou normal (0).
 *   Vantagem    (maior de dois): P(r) = (2r - 1) / N²
 *   Desvantagem (menor de dois): P(r) = (2(N - r) + 1) / N²
 * Devolve contagens inteiras (BigInt) e o denominador.
 */
function pesosDoDado(faces, mode) {
  const pesos = new Map();
  if (mode === 0) {
    for (let r = 1; r <= faces; r++) pesos.set(r, 1n);
    return { pesos, den: BigInt(faces) };
  }
  for (let r = 1; r <= faces; r++) {
    const contagem = mode > 0 ? 2 * r - 1 : 2 * (faces - r) + 1;
    pesos.set(r, BigInt(contagem));
  }
  return { pesos, den: BigInt(faces) * BigInt(faces) };
}

/** Teto natural = maior rolagem possível do dado, limitado ao teto global. */
function tetoNatural(spec) {
  return Math.min(spec.faces + (spec.mod || 0), TETO_GLOBAL);
}

/**
 * Evolui a distribuição ao longo de `passos` rolagens a partir de `inicio`.
 * Devolve { dist: BigInt[0..8], den: BigInt } exatos.
 */
function evoluir(spec, inicio, passos) {
  const teto = tetoNatural(spec);
  const { pesos, den: denDado } = pesosDoDado(spec.faces, spec.mode || 0);

  let dist = new Array(TETO_GLOBAL + 1).fill(0n);
  dist[inicio] = 1n;
  let den = 1n;

  for (let passo = 0; passo < passos; passo++) {
    const proxima = new Array(TETO_GLOBAL + 1).fill(0n);
    for (let v = 0; v <= TETO_GLOBAL; v++) {
      if (dist[v] === 0n) continue;
      for (const [face, peso] of pesos) {
        const rolado = face + (spec.mod || 0);
        let novo = rolado > v ? v + 1 : v;
        if (novo > teto) novo = teto;
        proxima[novo] += dist[v] * peso;
      }
    }
    dist = proxima;
    den *= denDado;
  }
  return { dist, den };
}

/** Razão BigInt -> Number (BigInts de ~1e19 erram só ~1e-16 relativo). */
function razao(n, d) {
  return Number(n) / Number(d);
}

/** Valor esperado do atributo no Nível `nivel` (Nível 1 = valor inicial). */
function esperadoNoNivel(spec, inicio, nivel) {
  const { dist, den } = evoluir(spec, inicio, nivel - 1);
  let soma = 0n;
  for (let v = 0; v <= TETO_GLOBAL; v++) soma += BigInt(v) * dist[v];
  return razao(soma, den);
}

/** Probabilidade de estar no teto (8) depois de `passos` rolagens. */
function probTeto(spec, inicio, passos) {
  const { dist, den } = evoluir(spec, inicio, passos);
  return razao(dist[TETO_GLOBAL], den);
}

/** Média de um dado de dano (mode 1 = com Vantagem, p/ "dano com Vantagem"). */
function mediaDoDado(faces, mode = 0) {
  const { pesos, den } = pesosDoDado(faces, mode);
  let soma = 0n;
  for (const [face, peso] of pesos) soma += BigInt(face) * peso;
  return razao(soma, den);
}

/** d20 + ataque >= esquiva (igualar ou superar acerta). */
function chanceDeAcerto(ataque, esquiva, vantagem = false) {
  let precisa = Math.ceil(esquiva - ataque);
  if (precisa < 1) precisa = 1;
  if (precisa > 20) precisa = 20;
  const p1 = (21 - precisa) / 20;
  return vantagem ? 1 - (1 - p1) * (1 - p1) : p1;
}

/** Melhor RD de armadura que um Corpo permite, pela escada de exigência. */
function melhorRDdeArmadura(fis) {
  let rd = 0;
  for (const faixa of ESCADA_ARMADURA) if (fis >= faixa.reqFis) rd = faixa.rd;
  return rd;
}

// ---------------------------------------------------------------------------
// 2. Catálogo de dados do §2
// ---------------------------------------------------------------------------

const DADOS = [
  { nome: '1d4', faces: 4, mode: 0, mod: 0 },
  { nome: '1d6 Desvantagem', faces: 6, mode: -1, mod: 0 },
  { nome: '1d8 Desvantagem', faces: 8, mode: -1, mod: 0 },
  { nome: '1d6', faces: 6, mode: 0, mod: 0 },
  { nome: '1d8−1', faces: 8, mode: 0, mod: -1 },
  { nome: '1d8', faces: 8, mode: 0, mod: 0 },
  { nome: '1d8+1', faces: 8, mode: 0, mod: 1 },
  { nome: '1d10', faces: 10, mode: 0, mod: 0 },
  { nome: '1d10−1', faces: 10, mode: 0, mod: -1 },
  { nome: '1d8 Vantagem', faces: 8, mode: 1, mod: 0 },
  { nome: '1d10+1', faces: 10, mode: 0, mod: 1 },
  { nome: '1d12', faces: 12, mode: 0, mod: 0 },
  { nome: '1d12−1', faces: 12, mode: 0, mod: -1 },
  { nome: '1d12+1', faces: 12, mode: 0, mod: 1 },
  { nome: '1d10 Vantagem', faces: 10, mode: 1, mod: 0 },
  { nome: '1d12 Vantagem', faces: 12, mode: 1, mod: 0 },
];

/** Escada de grades (cap. 9 §3) com os alvos declarados. */
const GRADES = [
  { nome: 'low', dado: { faces: 6, mode: -1, mod: 0 }, alvo: 4, inicio: 1 },
  { nome: 'mid-low', dado: { faces: 6, mode: 0, mod: 0 }, alvo: 5, inicio: 1 },
  { nome: 'mid', dado: { faces: 8, mode: 0, mod: 0 }, alvo: 6, inicio: 1 },
  { nome: 'mid-hig', dado: { faces: 8, mode: 1, mod: 0 }, alvo: 7, inicio: 1 },
  { nome: 'hig', dado: { faces: 12, mode: 1, mod: 0 }, alvo: 8, inicio: 3 },
];

/**
 * As cinco classes (cap. 9 §4). O atributo que recebe o `+1` da classe começa em 3
 * (o `2` da criação + o `+1`); os outros começam em 1 (cap. 2 §2.4).
 */
const CLASSES = [
  { nome: 'Combatente', fis: 'hig', sen: 'mid', men: 'low', bonus: 'fis' },
  { nome: 'Ladino', fis: 'mid-low', sen: 'hig', men: 'mid-hig', bonus: 'sen' },
  { nome: 'Especialista', fis: 'mid', sen: 'mid', men: 'hig', bonus: 'men' },
  { nome: 'Arcanista', fis: 'low', sen: 'mid', men: 'hig', bonus: 'men' },
  { nome: 'Arauto', fis: 'mid', sen: 'mid', men: 'mid', bonus: 'fis' },
];

const gradePorNome = (nome) => GRADES.find((g) => g.nome === nome);

function atributoDaClasse(classe, chave, nivel) {
  const grade = gradePorNome(classe[chave]);
  const inicio = classe.bonus === chave ? 3 : 1;
  return esperadoNoNivel(grade.dado, inicio, nivel);
}

// ---------------------------------------------------------------------------
// 3. Premissas do §5 (defesa no Nv 10)
// ---------------------------------------------------------------------------

/**
 * `escudo` = bônus de Esquiva (leve +1 para todos; pesado +2 só no Combatente).
 * `rd` = RD declarada pelo cap. 9 §5.
 * `armaduraFamiliar` = talento do Combatente (+1 RD, ignora 1 de exigência).
 */
const DEFESA = [
  { nome: 'Combatente', base: 9, escudo: 2, rd: 6, armaduraFamiliar: true },
  { nome: 'Ladino', base: 9, escudo: 1, rd: 1, armaduraFamiliar: false },
  { nome: 'Arauto', base: 8, escudo: 1, rd: 3, armaduraFamiliar: false },
  { nome: 'Especialista', base: 8, escudo: 1, rd: 3, armaduraFamiliar: false },
  { nome: 'Arcanista', base: 8, escudo: 1, rd: 2, armaduraFamiliar: false },
];

// ---------------------------------------------------------------------------
// 4. Modelo ofensivo — Nv 10, contra ALVO
// ---------------------------------------------------------------------------

/**
 * tipoRD:
 *   'normal'                -> a RD do alvo reduz o dano
 *   'contusao'              -> ignora min(max(0, COR - 2), teto) de RD (cap. 5 §5.5)
 *   'perfuracao'            -> sofre a RD como penalidade NA JOGADA DE ATAQUE
 *                              (e a RD ainda reduz o dano) — a tributação dupla
 *   'perfuracaoConsertada'  -> variante da proposta: sem penalidade, ignora 1 de RD
 */
const BUILDS = [
  {
    classe: 'Combatente',
    rotulo: 'duas machadinhas (COR)',
    nota: 'Ambidestria: 2 ataques a pleno',
    tipoRD: 'normal', ataques: 2, dados: [8, 1], danoComVantagem: false,
  },
  {
    classe: 'Combatente',
    rotulo: 'malho (COR, contusão)',
    nota: 'ignora até 5 de RD',
    tipoRD: 'contusao', ataques: 1, dados: [10, 1], danoComVantagem: false,
    tetoContusao: 5,
  },
  {
    classe: 'Combatente',
    rotulo: 'alabarda (COR)',
    nota: '—',
    tipoRD: 'normal', ataques: 1, dados: [12, 1], danoComVantagem: false,
  },
  {
    classe: 'Ladino',
    rotulo: 'espada curta, flanqueando',
    nota: 'Vantagem no ataque + Oportunista',
    tipoRD: 'normal', ataques: 1, dados: [8, 1], danoComVantagem: true,
    vantagemAtaque: true,
  },
  {
    classe: 'Ladino',
    rotulo: 'espada curta, sem flanco',
    nota: '—',
    tipoRD: 'normal', ataques: 1, dados: [8, 1], danoComVantagem: false,
  },
  {
    classe: 'Especialista',
    rotulo: 'cajado (MEN, contusão)',
    nota: 'contusão cap 1',
    tipoRD: 'contusao', ataques: 1, dados: [6, 1], danoComVantagem: false,
    tetoContusao: 1, fisParaContusao: 5.9,
  },
  {
    classe: 'Arcanista',
    rotulo: 'adaga (MEN, perfuração)',
    nota: 'sofre a RD no ataque — tributação dupla',
    tipoRD: 'perfuracao', ataques: 1, dados: [6, 1], danoComVantagem: false,
    bonusDano: 1,
  },
  {
    classe: 'Arcanista',
    rotulo: 'adaga (MEN) com a perfuração consertada',
    nota: 'variante da proposta',
    tipoRD: 'perfuracaoConsertada', ataques: 1, dados: [6, 1],
    danoComVantagem: false, bonusDano: 1,
  },
];

function dpsDoBuild(build) {
  const media =
    mediaDoDado(build.dados[0], build.danoComVantagem ? 1 : 0) * build.dados[1];

  let ataque = ATAQUE_NV10;
  let rdEfetiva = ALVO.rd;

  if (build.tipoRD === 'perfuracao') {
    ataque -= ALVO.rd; // penalidade na jogada de ataque
  } else if (build.tipoRD === 'perfuracaoConsertada') {
    rdEfetiva = Math.max(0, ALVO.rd - 1);
  } else if (build.tipoRD === 'contusao') {
    const fis = build.fisParaContusao ?? ATAQUE_NV10;
    const ignora = Math.min(Math.max(0, fis - 2), build.tetoContusao);
    rdEfetiva = Math.max(0, ALVO.rd - ignora);
  }

  const p = chanceDeAcerto(ataque, ALVO.esquiva, build.vantagemAtaque === true);
  const danoPorGolpe = Math.max(
    1,
    media + ATAQUE_NV10 + (build.bonusDano || 0) - rdEfetiva,
  );

  return { p, danoPorGolpe, dps: build.ataques * p * danoPorGolpe };
}

/**
 * Magia de dano: 1d6 = CD 10, +2 de CD por 1d6 adicional (cap. 7 §7.6).
 * Conjurador no Nv 10: +8 de conjuração, Vantagem (magia registrada).
 * Salvaguarda de Instinto com `taxaSalvaguarda` de sucesso reduz o dano à metade.
 */
function dpsDaMagia(quantidadeDados, taxaSalvaguarda = 0.6) {
  const cd = 10 + 2 * (quantidadeDados - 1);
  const pCast = chanceDeAcerto(ATAQUE_NV10, cd, true);
  const media = 3.5 * quantidadeDados;
  const aposSalvaguarda = media * (1 - 0.5 * taxaSalvaguarda);
  return { cd, pCast, media, aposSalvaguarda, porRodada: pCast * aposSalvaguarda };
}

// ---------------------------------------------------------------------------
// 5. Formatação
// ---------------------------------------------------------------------------

const n2 = (x) => x.toFixed(2).replace('.', ',');
const n3 = (x) => x.toFixed(3).replace('.', ',');
const pct = (x) => `${(x * 100).toFixed(0)}%`;
const sinal = (x) => (x >= 0 ? '+' : '−') + Math.abs(x).toFixed(2).replace('.', ',');

/**
 * O cap. 9 publica o atributo com 2 decimais e deriva Vitalidade/Esquiva a partir
 * DESSE valor (é o que a premissa do §5 diz: "COR 7,97"). Arredondar aqui reproduz
 * o capítulo exatamente; sem isso a Vitalidade do Arauto sai 29 em vez de 30.
 */
const arred2 = (x) => Math.round(x * 100) / 100;

function imprimirTabela(cabecalho, linhas) {
  const todas = [cabecalho, ...linhas];
  const larguras = cabecalho.map((_, i) =>
    Math.max(...todas.map((linha) => String(linha[i]).length)),
  );
  const montar = (linha) =>
    linha.map((celula, i) => String(celula).padEnd(larguras[i])).join('  ').trimEnd();

  console.log(montar(cabecalho));
  console.log(larguras.map((l) => '─'.repeat(l)).join('  '));
  for (const linha of linhas) console.log(montar(linha));
  console.log('');
}

// ---------------------------------------------------------------------------
// 6. Conferência contra o capítulo 9
// ---------------------------------------------------------------------------

const conferencias = [];

function conferir(rotulo, obtido, publicado, tolerancia = 0.011) {
  conferencias.push({
    rotulo,
    obtido,
    publicado,
    ok: Math.abs(obtido - publicado) <= tolerancia,
  });
}

// ---------------------------------------------------------------------------
// 7. Relatório
// ---------------------------------------------------------------------------

console.log('');
console.log('TRISKEL — Capítulo 9: Tabelas de Evolução e Balanceamento');
console.log('Cadeia de Markov exata (BigInt), 9 rolagens, teto global 8.');
console.log('');

// --- §2 -------------------------------------------------------------------
console.log('§2 — Todos os dados testados');
console.log('');

imprimirTabela(
  ['Dado', 'Nv 10 (de 1)', 'Nv 10 (de 3)', 'P(8) de 3', 'Teto natural'],
  DADOS.map((spec) => [
    spec.nome,
    n2(esperadoNoNivel(spec, 1, 10)),
    n2(esperadoNoNivel(spec, 3, 10)),
    pct(probTeto(spec, 3, 9)),
    tetoNatural(spec),
  ]),
);

// --- §3 -------------------------------------------------------------------
console.log('§3 — A escada de grades');
console.log('');

const valoresGrade = [];

imprimirTabela(
  ['Grade', 'Dado', 'Nv 1', 'Nv 3', 'Nv 7', 'Nv 10', 'Alvo', 'Desvio', 'Teto'],
  GRADES.map((grade) => {
    const nv1 = esperadoNoNivel(grade.dado, grade.inicio, 1);
    const nv3 = esperadoNoNivel(grade.dado, grade.inicio, 3);
    const nv7 = esperadoNoNivel(grade.dado, grade.inicio, 7);
    const nv10 = esperadoNoNivel(grade.dado, grade.inicio, 10);
    valoresGrade.push(arred2(nv10));

    const etiqueta =
      grade.dado.mode > 0 ? ' Vant.' : grade.dado.mode < 0 ? ' Desv.' : '';
    return [
      grade.nome, `1d${grade.dado.faces}${etiqueta}`,
      n2(nv1), n2(nv3), n2(nv7), n2(nv10),
      grade.alvo, sinal(nv10 - grade.alvo), tetoNatural(grade.dado),
    ];
  }),
);

const espacamentos = valoresGrade.slice(1).map((v, i) => v - valoresGrade[i]);
console.log(`Espaçamento entre grades no Nv 10: ${espacamentos.map(n2).join(' · ')}`);
console.log('');

// --- §4 -------------------------------------------------------------------
console.log('§4 — As cinco classes (valor esperado por nível)');
console.log('');

const esperadoClasse = {};
for (const classe of CLASSES) {
  esperadoClasse[classe.nome] = {
    fis: arred2(atributoDaClasse(classe, 'fis', 10)),
    sen: arred2(atributoDaClasse(classe, 'sen', 10)),
    men: arred2(atributoDaClasse(classe, 'men', 10)),
  };
}

imprimirTabela(
  ['Classe', 'Atributo', 'Nv 1', 'Nv 3', 'Nv 7', 'Nv 10'],
  CLASSES.flatMap((classe) =>
    [
      ['fis', 'COR'],
      ['sen', 'INS'],
      ['men', 'MEN'],
    ].map(([chave, rotulo]) => {
      const grade = gradePorNome(classe[chave]);
      const inicio = classe.bonus === chave ? 3 : 1;
      return [
        classe.nome,
        `${rotulo} ${grade.nome}${inicio === 3 ? ' (+1)' : ''}`,
        n2(esperadoNoNivel(grade.dado, inicio, 1)),
        n2(esperadoNoNivel(grade.dado, inicio, 3)),
        n2(esperadoNoNivel(grade.dado, inicio, 7)),
        n2(esperadoNoNivel(grade.dado, inicio, 10)),
      ];
    }),
  ),
);

console.log('Soma dos três atributos no Nv 10 — a "cota" que o cap. 9 §3 nunca declarou:');
console.log('');
imprimirTabela(
  ['Classe', 'COR', 'INS', 'MEN', 'Total', 'Moral Base'],
  CLASSES.map((classe) => {
    const e = esperadoClasse[classe.nome];
    const total = e.fis + e.sen + e.men;
    const moralBase =
      classe.nome === 'Arauto'
        ? `${Math.min(8, Math.floor(total / 3) + 2)} (+2 Devoção)`
        : String(Math.max(2, Math.min(8, Math.floor(total / 3))));
    return [classe.nome, n2(e.fis), n2(e.sen), n2(e.men), n2(total), moralBase];
  }),
);

// --- §5 -------------------------------------------------------------------
console.log('§5 — Derivados no Nv 10 (defesa, com as premissas do cap. 9)');
console.log('');

const derivados = DEFESA.map((linha) => {
  const e = esperadoClasse[linha.nome];
  const vitalidade = Math.round(10 + 3 * e.fis);
  const esquiva = linha.base + e.sen + linha.escudo;
  const p = chanceDeAcerto(CHEFE.ataque, esquiva);
  const danoPorRodada = p * (CHEFE.danoMedio - linha.rd);
  return {
    ...linha,
    fis: e.fis,
    vitalidade,
    esquiva,
    danoPorRodada,
    golpes: vitalidade / danoPorRodada,
  };
});

imprimirTabela(
  ['Classe', 'COR', 'Vitalidade', 'Esquiva', 'RD', 'Dano/rodada', 'Golpes até cair'],
  derivados.map((d) => [
    d.nome, n2(d.fis), d.vitalidade, n2(d.esquiva), d.rd,
    n2(d.danoPorRodada), n2(d.golpes),
  ]),
);

console.log('Confronto com a escada de exigência de Corpo (cap. 5 §5.4):');
console.log('');
imprimirTabela(
  ['Classe', 'COR', 'RD declarada', 'RD que o Corpo permite', 'Diferença'],
  derivados.map((d) => {
    const fisEfetivo = d.armaduraFamiliar ? d.fis + 1 : d.fis;
    const permitida = melhorRDdeArmadura(fisEfetivo) + (d.armaduraFamiliar ? 1 : 0);
    const diff = permitida - d.rd;
    return [
      d.nome, n2(d.fis), d.rd, permitida,
      diff === 0 ? '—' : `${diff > 0 ? '+' : ''}${diff}  <-- revisar`,
    ];
  }),
);
console.log('Armadura não exige proficiência, só Corpo: COR ≥ 5 veste RD 3.');
console.log('O Ladino (COR 5,03) está subestimado em 2 de RD no §5.');
console.log('');

// --- §6 -------------------------------------------------------------------
console.log('§6 — Modelo ofensivo (NÃO existe no cap. 9)');
console.log(`Nv 10 · alvo Esquiva ${ALVO.esquiva} · alvo RD ${ALVO.rd} · ataque +${ATAQUE_NV10}`);
console.log('');

imprimirTabela(
  ['Classe', 'Build', 'Acerto', 'Dano/golpe', 'DPS', 'Nota'],
  BUILDS.map((build) => {
    const r = dpsDoBuild(build);
    return [
      build.classe, build.rotulo, pct(r.p), n2(r.danoPorGolpe), n2(r.dps), build.nota,
    ];
  }),
);

console.log('Conjuradores — magia de dano (Vantagem por magia registrada, +8):');
console.log('');
imprimirTabela(
  ['Magia', 'CD', 'Conjura', 'Dano médio', 'DPS'],
  [4, 5, 6].map((dados) => {
    const m = dpsDaMagia(dados);
    return [`${dados}d6`, m.cd, pct(m.pCast), n2(m.aposSalvaguarda), n2(m.porRodada)];
  }),
);
console.log('Dano médio já considera salvaguarda de Instinto com 60% de sucesso (metade).');
console.log('');

// --- §7 -------------------------------------------------------------------
console.log('§7 — Conferência contra os valores publicados');
console.log('');

// §2, coluna "Nv 10 (de 1)".
const PUBLICADO_DE1 = {
  '1d4': 3.77,
  '1d6 Desvantagem': 3.96,
  '1d8 Desvantagem': 4.66,
  '1d6': 5.03,
  '1d8−1': 5.2,
  '1d8': 5.9,
  '1d8+1': 6.58,
  '1d10': 6.5,
  '1d10−1': 5.9,
  '1d8 Vantagem': 6.94,
  '1d10+1': 7.05,
  '1d12': 6.91,
  '1d12−1': 6.41,
  '1d12+1': 7.35,
  '1d10 Vantagem': 7.58,
  '1d12 Vantagem': 7.82,
};

for (const spec of DADOS) {
  conferir(`§2 ${spec.nome} de 1`, esperadoNoNivel(spec, 1, 10), PUBLICADO_DE1[spec.nome]);
}

// §2, colunas "de 3" e "P(8) de 3".
const D6 = { faces: 6, mode: 0, mod: 0 };
const D8 = { faces: 8, mode: 0, mod: 0 };
const D12V = { faces: 12, mode: 1, mod: 0 };
const D8V = { faces: 8, mode: 1, mod: 0 };
const D6DESV = { faces: 6, mode: -1, mod: 0 };

conferir('§2 1d8 de 3', esperadoNoNivel(D8, 3, 10), 6.5);
conferir('§2 1d12 Vant. de 3', esperadoNoNivel(D12V, 3, 10), 7.97);
conferir('§2 1d12 Vant. P(8) de 3', probTeto(D12V, 3, 9), 0.98);
conferir('§2 1d8 P(8) de 3', probTeto(D8, 3, 9), 0.11);

// §3, Nv 3 e Nv 7.
conferir('§3 1d6 Desv. Nv 3', esperadoNoNivel(D6DESV, 1, 3), 2.22);
conferir('§3 1d6 Nv 3', esperadoNoNivel(D6, 1, 3), 2.53);
conferir('§3 1d8 Nv 3', esperadoNoNivel(D8, 1, 3), 2.64);
conferir('§3 1d8 Vant. Nv 3', esperadoNoNivel(D8V, 1, 3), 2.92);
conferir('§3 hig Nv 3', esperadoNoNivel(D12V, 3, 3), 4.83);
conferir('§3 1d6 Nv 7', esperadoNoNivel(D6, 1, 7), 4.33, 0.02);
conferir('§3 hig Nv 7', esperadoNoNivel(D12V, 3, 7), 7.6, 0.02);

// §4, amostra da matriz das classes.
conferir('§4 Combatente COR Nv 7', atributoDaClasse(CLASSES[0], 'fis', 7), 7.6);
conferir('§4 Combatente MEN Nv 7', atributoDaClasse(CLASSES[0], 'men', 7), 3.45);
conferir('§4 Ladino MEN Nv 7', atributoDaClasse(CLASSES[1], 'men', 7), 5.8);
conferir('§4 Arauto COR Nv 3', atributoDaClasse(CLASSES[4], 'fis', 3), 4.17);

// §5, golpes até cair (publicados com 1 decimal, por isso a tolerância maior).
conferir('§5 Combatente golpes', derivados[0].golpes, 6.3, 0.05);
conferir('§5 Ladino golpes', derivados[1].golpes, 3.2, 0.05);
conferir('§5 Arauto golpes', derivados[2].golpes, 3.6, 0.05);
conferir('§5 Especialista golpes', derivados[3].golpes, 3.3, 0.05);
conferir('§5 Arcanista golpes', derivados[4].golpes, 2.4, 0.05);

const falhas = conferencias.filter((c) => !c.ok);

if (falhas.length === 0) {
  console.log(
    `CONFERÊNCIA: ${conferencias.length}/${conferencias.length} valores batem com o capítulo 9.`,
  );
} else {
  console.log(`CONFERÊNCIA: ${falhas.length} de ${conferencias.length} DIVERGEM:`);
  for (const falha of falhas) {
    console.log(
      `  - ${falha.rotulo}: calculado ${n3(falha.obtido)}, publicado ${n3(falha.publicado)}`,
    );
  }
  process.exitCode = 1;
}

console.log('');
console.log('Notas de leitura:');
console.log('  · A "cota" de atributos: Ladino 19,94 e Especialista 19,77 contra');
console.log('    Combatente 17,83 e Arcanista 17,83 — o orçamento que ninguém declarou.');
console.log('  · "Golpes até cair" usa a Vitalidade já arredondada, como o capítulo.');
console.log('  · O §6 é o modelo que faltava: o cap. 9 §5 mede só dano recebido.');
console.log('');
