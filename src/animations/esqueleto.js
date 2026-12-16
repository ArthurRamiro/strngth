// Geometria do boneco: tamanhos das partes do corpo e cálculo das articulações.
// Ângulos em graus: 0 = direita, 90 = para baixo, 180 = esquerda, -90 = para cima.

export const MEDIDAS = {
  tronco: 46,
  pescoco: 6,
  cabeca: 10,
  coxa: 40,
  canela: 38,
  pe: 12,
  braco: 26,
  antebraco: 24,
}

export const rad = (graus) => (graus * Math.PI) / 180
const graus = (radianos) => (radianos * 180) / Math.PI

export function mover([x, y], angulo, distancia) {
  const a = rad(angulo)
  return [x + Math.cos(a) * distancia, y + Math.sin(a) * distancia]
}

export function somar([x1, y1], [x2, y2]) {
  return [x1 + x2, y1 + y2]
}

export function pontoEntre([x1, y1], [x2, y2], fracao) {
  return [x1 + (x2 - x1) * fracao, y1 + (y2 - y1) * fracao]
}

function anguloEntre([x1, y1], [x2, y2]) {
  return graus(Math.atan2(y2 - y1, x2 - x1))
}

// Cinemática inversa: dado o quadril e onde o tornozelo tem que ficar,
// descobre os ângulos da coxa e da canela (assim o pé fica "grudado" no chão).
function resolverPerna(quadril, tornozelo, l1, l2, lado) {
  const distancia = Math.min(
    Math.hypot(tornozelo[0] - quadril[0], tornozelo[1] - quadril[1]),
    l1 + l2 - 0.01,
  )
  const base = anguloEntre(quadril, tornozelo)
  const cosseno = (l1 * l1 + distancia * distancia - l2 * l2) / (2 * l1 * distancia)
  const alfa = graus(Math.acos(Math.max(-1, Math.min(1, cosseno))))
  const coxa = base - lado * alfa
  const joelho = mover(quadril, coxa, l1)
  return { coxa, canela: anguloEntre(joelho, tornozelo) }
}

// Recebe uma pose (ângulos e posições) e devolve onde fica cada articulação.
export function calcularPose(pose) {
  const ombro = mover(pose.quadril, pose.tronco, MEDIDAS.tronco)
  const pescoco = mover(ombro, pose.cabeca ?? pose.tronco, MEDIDAS.pescoco)
  const cabeca = mover(ombro, pose.cabeca ?? pose.tronco, MEDIDAS.pescoco + MEDIDAS.cabeca)

  function perna(lado) {
    // escala: encurta a perna quando ela aponta para quem está olhando (efeito de perspectiva)
    const escala = { coxa: 1, canela: 1, pe: 1, ...pose.escala, ...pose[`escala${lado}`] }
    const l1 = MEDIDAS.coxa * escala.coxa
    const l2 = MEDIDAS.canela * escala.canela

    const origem = somar(pose.quadril, pose[`offset${lado}`] ?? [0, 0])
    let coxa = pose[`coxa${lado}`]
    let canela = pose[`canela${lado}`]
    const alvo = pose[`tornozelo${lado}`]

    if (alvo) {
      const resolvido = resolverPerna(origem, alvo, l1, l2, pose[`joelho${lado}`] ?? 1)
      coxa = resolvido.coxa
      canela = resolvido.canela
    }

    const joelho = mover(origem, coxa, l1)
    const tornozelo = mover(joelho, canela, l2)
    const ponta = mover(tornozelo, pose[`pe${lado}`] ?? 0, MEDIDAS.pe * escala.pe)
    return { quadril: origem, joelho, tornozelo, ponta, coxa, canela }
  }

  function braco(lado) {
    const origem = somar(ombro, pose[`offsetOmbro${lado}`] ?? [0, 0])
    const cotovelo = mover(origem, pose[`braco${lado}`], MEDIDAS.braco)
    const mao = mover(cotovelo, pose[`antebraco${lado}`], MEDIDAS.antebraco)
    return { ombro: origem, cotovelo, mao }
  }

  return {
    quadril: pose.quadril,
    tronco: pose.tronco,
    larguraTronco: pose.larguraTronco ?? 18,
    ombro,
    pescoco,
    cabeca,
    pernaF: perna('F'),
    pernaT: perna('T'),
    bracoF: braco('F'),
    bracoT: braco('T'),
  }
}