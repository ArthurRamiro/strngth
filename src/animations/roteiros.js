// Roteiro de cada animação: as poses-chave (quadros), o cenário e o enquadramento.
// t = momento do ciclo (0 a 1) | esforco = quanto o músculo está trabalhando (0 a 1)

const CHAO = 178

// ---------- Isometria na parede ----------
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

// ---------- Contração de quadríceps ----------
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

// ---------- Ostra ----------
const ostraBase = {
  quadril: [110, 162],
  larguraTronco: 20,
  tronco: 180,
  cabeca: 185,
  bracoT: 175,
  antebracoT: 185,
  bracoF: 15,
  antebracoF: -10,
  escala: { coxa: 0.75, canela: 0.72, pe: 0.4 },
  offsetT: [0, 6],
  offsetF: [0, -6],
  coxaT: 0,
  canelaT: 172,
  peT: 90,
  peF: 90,
}
const ostraFechada = { ...ostraBase, coxaF: 0, canelaF: 172 }
const ostraAberta = { ...ostraBase, coxaF: -38, canelaF: 133 }

export const roteiros = {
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
}