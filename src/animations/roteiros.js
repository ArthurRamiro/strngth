// Roteiro de cada animação: as poses-chave (quadros), o cenário e o enquadramento.
// t = momento do ciclo (0 a 1) | esforco = quanto o músculo está trabalhando (0 a 1)
// F = lado da frente (perto de quem olha) | T = lado de trás

const CHAO = 178

// ======================= FASE 1 =======================

// ---------- Contração de quadríceps (sentado, toalha no joelho) ----------
const quadricepsBase = {
  quadril: [60, 163],
  tronco: -105,
  cabeca: -95,
  bracoF: 115,
  antebracoF: 100,
  bracoT: 112,
  antebracoT: 98,
  offsetT: [-2, 0],
  coxaT: 4,
  canelaT: 2,
  peT: -80,
}
const quadricepsRelaxado = { ...quadricepsBase, coxaF: -10, canelaF: 17.6, peF: -80 }
const quadricepsContraido = { ...quadricepsBase, coxaF: -7.2, canelaF: 5, peF: -85 }

// ---------- Elevação de perna estendida (deitado de barriga para cima) ----------
const elevacaoBase = {
  quadril: [100, 164],
  tronco: 180,
  cabeca: 182,
  bracoF: 5,
  antebracoF: 0,
  bracoT: 3,
  antebracoT: 0,
  tornozeloT: [140, 167.5],
  peT: 0,
}
const elevacaoEmbaixo = { ...elevacaoBase, coxaF: 2, canelaF: 2, peF: -83 }
const elevacaoEmCima = { ...elevacaoBase, coxaF: -28, canelaF: -28, peF: -113 }

// ---------- Ostra (deitado de lado, visto de frente) ----------
const deitadoDeLado = {
  quadril: [110, 162],
  larguraTronco: 20,
  tronco: 180,
  cabeca: 185,
  bracoT: 175,
  antebracoT: 185,
  bracoF: 15,
  antebracoF: -10,
  offsetT: [0, 6],
  offsetF: [0, -6],
}
const ostraBase = {
  ...deitadoDeLado,
  escala: { coxa: 0.75, canela: 0.72, pe: 0.4 },
  coxaT: 0,
  canelaT: 172,
  peT: 90,
  peF: 90,
}
const ostraFechada = { ...ostraBase, coxaF: 0, canelaF: 172 }
const ostraAberta = { ...ostraBase, coxaF: -38, canelaF: 133 }

// ---------- Abdução de quadril deitado de lado ----------
const abducaoBase = {
  ...deitadoDeLado,
  quadril: [95, 162],
  coxaT: 0,
  canelaT: 175,
  peT: 90,
  escalaT: { pe: 0.4 },
  escalaF: { pe: 0.4 },
  peF: 90,
}
const abducaoEmbaixo = { ...abducaoBase, coxaF: 4, canelaF: 4 }
const abducaoEmCima = { ...abducaoBase, coxaF: -24, canelaF: -24 }

// Com miniband nos tornozelos: a perna de baixo fica esticada também
const abducaoMinibandEmbaixo = { ...abducaoEmbaixo, coxaT: 0, canelaT: 0, peT: 90 }
const abducaoMinibandEmCima = { ...abducaoEmCima, coxaT: 0, canelaT: 0, peT: 90 }

// ---------- Ponte de glúteo (ombros no chão, quadril sobe) ----------
// O ombro fica parado em (50, 164); o quadril é calculado pelo ângulo do tronco.
const ponteBase = {
  cabeca: 180,
  bracoF: 3,
  antebracoF: 0,
  bracoT: 2,
  antebracoT: 0,
  tornozeloF: [128, 167.5],
  peF: 0,
}
const ponteEmbaixo = { ...ponteBase, quadril: [96, 164], tronco: 180 }
const ponteEmCima = { ...ponteBase, quadril: [89.2, 140], tronco: 148.5 }

// ---------- Isometria na parede (cadeirinha alta) ----------
const paredeBase = {
  tronco: -90,
  cabeca: -90,
  tornozeloF: [74, 172.5],
  tornozeloT: [70, 172.5],
  peF: 0,
  peT: 0,
  bracoF: 80,
  antebracoF: 60,
  bracoT: 85,
  antebracoT: 65,
}
const paredeEmPe = { ...paredeBase, quadril: [50, 100] }
const paredeSentado = { ...paredeBase, quadril: [50, 109] }

// ---------- Caminhada lateral (vista de frente) ----------
const lateralBase = {
  tronco: -90,
  cabeca: -90,
  larguraTronco: 24,
  offsetF: [7, 0],
  offsetT: [-7, 0],
  escalaF: { coxa: 0.9, canela: 0.9, pe: 0.35 },
  escalaT: { coxa: 0.9, canela: 0.9, pe: 0.35 },
  joelhoF: 1,
  joelhoT: -1,
  peF: 20,
  peT: 160,
  offsetOmbroF: [10, 4],
  offsetOmbroT: [-10, 4],
  bracoF: 80,
  antebracoF: 95,
  bracoT: 100,
  antebracoT: 85,
}
const lateralJunto = { ...lateralBase, quadril: [100, 106.5], tornozeloT: [88, 172.5], tornozeloF: [112, 172.5] }
const lateralAbreDireita = { ...lateralBase, quadril: [107, 106.5], tornozeloT: [88, 172.5], tornozeloF: [126, 172.5] }
const lateralJuntoDireita = { ...lateralBase, quadril: [114, 106.5], tornozeloT: [102, 172.5], tornozeloF: [126, 172.5] }

// ======================= FASE 2 =======================

// ---------- Ponte unilateral (perna de trás esticada no ar) ----------
const ponteUnilateralEmbaixo = { ...ponteEmbaixo, coxaT: -40, canelaT: -40, peT: -125 }
const ponteUnilateralEmCima = { ...ponteEmCima, coxaT: -15, canelaT: -15, peT: -100 }

// ---------- Mini agachamento (de lado) ----------
const agachamentoBase = {
  tornozeloF: [96, 172.5],
  tornozeloT: [93, 172.5],
  peF: 0,
  peT: 0,
}
const agachamentoEmPe = {
  ...agachamentoBase,
  quadril: [94, 95],
  tronco: -88,
  cabeca: -86,
  bracoF: 88,
  antebracoF: 92,
  bracoT: 92,
  antebracoT: 95,
}
const agachamentoEmbaixo = {
  ...agachamentoBase,
  quadril: [87, 102],
  tronco: -72,
  cabeca: -70,
  bracoF: 5,
  antebracoF: -5,
  bracoT: 10,
  antebracoT: 0,
}

// ---------- Subida no degrau ----------
const degrauBaixo = {
  quadril: [88, 104],
  tronco: -84,
  cabeca: -86,
  tornozeloF: [112, 158.5],
  tornozeloT: [78, 172.5],
  peF: 0,
  peT: 0,
  bracoF: 95,
  antebracoF: 70,
  bracoT: 80,
  antebracoT: 95,
}
const degrauAlto = {
  ...degrauBaixo,
  quadril: [110, 84],
  tronco: -88,
  cabeca: -88,
  tornozeloT: [104, 150],
  peT: 20,
  bracoF: 80,
  antebracoF: 60,
  bracoT: 95,
  antebracoT: 100,
}

export const roteiros = {
  'contracao-quadriceps': {
    duracao: 4000,
    ladoAtivo: 'F',
    enquadramento: '10 88 160 98',
    cenario: { chao: CHAO, colchonete: { x1: 10, x2: 175 }, toalha: true },
    quadros: [
      { t: 0, pose: quadricepsRelaxado, esforco: 0 },
      { t: 0.2, pose: quadricepsContraido, esforco: 1 },
      { t: 0.7, pose: quadricepsContraido, esforco: 1 },
      { t: 0.85, pose: quadricepsRelaxado, esforco: 0 },
      { t: 1, pose: quadricepsRelaxado, esforco: 0 },
    ],
  },

  'elevacao-perna-estendida': {
    duracao: 3800,
    ladoAtivo: 'F',
    enquadramento: '20 95 175 90',
    cenario: { chao: CHAO, colchonete: { x1: 15, x2: 195 } },
    quadros: [
      { t: 0, pose: elevacaoEmbaixo, esforco: 0.2 },
      { t: 0.3, pose: elevacaoEmCima, esforco: 1 },
      { t: 0.4, pose: elevacaoEmCima, esforco: 1 },
      { t: 0.85, pose: elevacaoEmbaixo, esforco: 0.2 },
      { t: 1, pose: elevacaoEmbaixo, esforco: 0.2 },
    ],
  },

  ostra: {
    duracao: 3200,
    ladoAtivo: 'F',
    enquadramento: '-5 110 175 75',
    posMusculos: { 'gluteo-medio': [-8, -4] },
    cenario: { chao: CHAO, colchonete: { x1: -5, x2: 165 }, miniband: true },
    quadros: [
      { t: 0, pose: ostraFechada, esforco: 0 },
      { t: 0.35, pose: ostraAberta, esforco: 1 },
      { t: 0.55, pose: ostraAberta, esforco: 1 },
      { t: 0.9, pose: ostraFechada, esforco: 0 },
      { t: 1, pose: ostraFechada, esforco: 0 },
    ],
  },

  'abducao-lateral': {
    duracao: 3400,
    ladoAtivo: 'F',
    enquadramento: '-10 100 200 85',
    posMusculos: { 'gluteo-medio': [-8, -4] },
    cenario: { chao: CHAO, colchonete: { x1: -10, x2: 190 } },
    quadros: [
      { t: 0, pose: abducaoEmbaixo, esforco: 0 },
      { t: 0.35, pose: abducaoEmCima, esforco: 1 },
      { t: 0.45, pose: abducaoEmCima, esforco: 1 },
      { t: 0.9, pose: abducaoEmbaixo, esforco: 0 },
      { t: 1, pose: abducaoEmbaixo, esforco: 0 },
    ],
  },

  'abducao-lateral-com-miniband': {
    duracao: 3600,
    ladoAtivo: 'F',
    enquadramento: '-10 100 200 85',
    posMusculos: { 'gluteo-medio': [-8, -4] },
    cenario: { chao: CHAO, colchonete: { x1: -10, x2: 190 }, miniband: 'tornozelos' },
    quadros: [
      { t: 0, pose: abducaoMinibandEmbaixo, esforco: 0 },
      { t: 0.38, pose: abducaoMinibandEmCima, esforco: 1 },
      { t: 0.48, pose: abducaoMinibandEmCima, esforco: 1 },
      { t: 0.9, pose: abducaoMinibandEmbaixo, esforco: 0 },
      { t: 1, pose: abducaoMinibandEmbaixo, esforco: 0 },
    ],
  },

  ponte: {
    duracao: 4000,
    ladoAtivo: 'ambos',
    enquadramento: '15 95 160 90',
    cenario: { chao: CHAO, colchonete: { x1: 15, x2: 170 }, miniband: true },
    quadros: [
      { t: 0, pose: { ...ponteEmbaixo, tornozeloT: [125, 167.5], peT: 0 }, esforco: 0 },
      { t: 0.3, pose: { ...ponteEmCima, tornozeloT: [125, 167.5], peT: 0 }, esforco: 1 },
      { t: 0.5, pose: { ...ponteEmCima, tornozeloT: [125, 167.5], peT: 0 }, esforco: 1 },
      { t: 0.85, pose: { ...ponteEmbaixo, tornozeloT: [125, 167.5], peT: 0 }, esforco: 0 },
      { t: 1, pose: { ...ponteEmbaixo, tornozeloT: [125, 167.5], peT: 0 }, esforco: 0 },
    ],
  },

  'isometria-parede': {
    duracao: 5000,
    ladoAtivo: 'ambos',
    enquadramento: '-10 18 150 165',
    cenario: { chao: CHAO, parede: { x: 40, topo: 20 } },
    quadros: [
      { t: 0, pose: paredeEmPe, esforco: 0 },
      { t: 0.22, pose: paredeSentado, esforco: 1 },
      { t: 0.78, pose: paredeSentado, esforco: 1 },
      { t: 1, pose: paredeEmPe, esforco: 0 },
    ],
  },

  'caminhada-lateral': {
    duracao: 3600,
    ladoAtivo: 'ambos',
    enquadramento: '35 22 140 162',
    posMusculos: {
      F: { 'gluteo-medio': [5, -2] },
      T: { 'gluteo-medio': [-5, -2] },
    },
    cenario: { chao: CHAO, miniband: true },
    quadros: [
      { t: 0, pose: lateralJunto, esforco: 0.6 },
      { t: 0.25, pose: lateralAbreDireita, esforco: 1 },
      { t: 0.5, pose: lateralJuntoDireita, esforco: 0.6 },
      { t: 0.75, pose: lateralAbreDireita, esforco: 1 },
      { t: 1, pose: lateralJunto, esforco: 0.6 },
    ],
  },

  'ponte-unilateral': {
    duracao: 4000,
    ladoAtivo: 'F',
    enquadramento: '15 75 175 110',
    cenario: { chao: CHAO, colchonete: { x1: 15, x2: 190 } },
    quadros: [
      { t: 0, pose: ponteUnilateralEmbaixo, esforco: 0.1 },
      { t: 0.3, pose: ponteUnilateralEmCima, esforco: 1 },
      { t: 0.5, pose: ponteUnilateralEmCima, esforco: 1 },
      { t: 0.85, pose: ponteUnilateralEmbaixo, esforco: 0.1 },
      { t: 1, pose: ponteUnilateralEmbaixo, esforco: 0.1 },
    ],
  },

  'mini-agachamento': {
    duracao: 3600,
    ladoAtivo: 'ambos',
    enquadramento: '30 20 140 163',
    cenario: { chao: CHAO, miniband: true },
    quadros: [
      { t: 0, pose: agachamentoEmPe, esforco: 0.1 },
      { t: 0.4, pose: agachamentoEmbaixo, esforco: 1 },
      { t: 0.5, pose: agachamentoEmbaixo, esforco: 1 },
      { t: 0.9, pose: agachamentoEmPe, esforco: 0.1 },
      { t: 1, pose: agachamentoEmPe, esforco: 0.1 },
    ],
  },

  'subida-degrau': {
    duracao: 4200,
    ladoAtivo: 'F',
    enquadramento: '35 0 140 183',
    cenario: { chao: CHAO, degrau: { x: 100, largura: 55, altura: 14 } },
    quadros: [
      { t: 0, pose: degrauBaixo, esforco: 0.2 },
      { t: 0.35, pose: degrauAlto, esforco: 1 },
      { t: 0.45, pose: degrauAlto, esforco: 1 },
      { t: 0.9, pose: degrauBaixo, esforco: 0.2 },
      { t: 1, pose: degrauBaixo, esforco: 0.2 },
    ],
  },
}