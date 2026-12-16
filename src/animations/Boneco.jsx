import { pontoEntre, rad, somar } from './esqueleto'

const COR_MUSCULO = '#ff5a4e'

const CORES = {
  perto: { corpo: '#2c2c32', borda: '#55555f' },
  longe: { corpo: '#1c1c20', borda: '#38383f' },
}

function Membro({ a, b, largura, cores }) {
  return (
    <>
      <line x1={a[0]} y1={a[1]} x2={b[0]} y2={b[1]} stroke={cores.borda} strokeWidth={largura + 2} strokeLinecap="round" />
      <line x1={a[0]} y1={a[1]} x2={b[0]} y2={b[1]} stroke={cores.corpo} strokeWidth={largura} strokeLinecap="round" />
    </>
  )
}

// Empurra um ponto para o lado do segmento (positivo = parte da frente do membro)
function deslocar(ponto, a, b, distancia) {
  const dx = b[0] - a[0]
  const dy = b[1] - a[1]
  const comprimento = Math.hypot(dx, dy) || 1
  return [ponto[0] + (dy / comprimento) * distancia, ponto[1] - (dx / comprimento) * distancia]
}

function opacidade(ativo, esforco, longe) {
  const base = ativo ? 0.3 + 0.7 * esforco : 0.14
  return longe ? base * 0.55 : base
}

function Capsula({ a, b, deslocamento, largura, opacidade, filtro }) {
  const p1 = deslocar(pontoEntre(a, b, 0.18), a, b, deslocamento)
  const p2 = deslocar(pontoEntre(a, b, 0.85), a, b, deslocamento)
  return (
    <line
      x1={p1[0]} y1={p1[1]} x2={p2[0]} y2={p2[1]}
      stroke={COR_MUSCULO} strokeOpacity={opacidade} strokeWidth={largura} strokeLinecap="round"
      filter={filtro}
    />
  )
}

function Oval({ centro, rx, ry, angulo, opacidade, filtro }) {
  return (
    <ellipse
      cx={centro[0]} cy={centro[1]} rx={rx} ry={ry}
      transform={`rotate(${angulo} ${centro[0]} ${centro[1]})`}
      fill={COR_MUSCULO} fillOpacity={opacidade} filter={filtro}
    />
  )
}

function MusculosPerna({ perna, tronco, lado, ativos, ladoAtivo, esforco, posMusculos, filtro }) {
  const longe = lado === 'T'
  const ligado = (musculo) =>
    ativos.includes(musculo) && (ladoAtivo === 'ambos' || ladoAtivo === lado)
  const estilo = (musculo) => ({
    opacidade: opacidade(ligado(musculo), esforco, longe),
    filtro: ligado(musculo) ? filtro : undefined,
  })

  const { quadril, joelho } = perna
  const posicoes = posMusculos?.[lado] ?? posMusculos
  const direcaoTronco = [Math.cos(rad(tronco)), Math.sin(rad(tronco))]
  const frenteTronco = [-direcaoTronco[1], direcaoTronco[0]]
  const comprimentoCoxa = Math.hypot(joelho[0] - quadril[0], joelho[1] - quadril[1]) || 1
  const direcaoCoxa = [(joelho[0] - quadril[0]) / comprimentoCoxa, (joelho[1] - quadril[1]) / comprimentoCoxa]

  const gluteoMaximo = posicoes?.['gluteo-maximo']
    ? somar(quadril, posicoes['gluteo-maximo'])
    : [
        quadril[0] - frenteTronco[0] * 6 + direcaoCoxa[0] * 3,
        quadril[1] - frenteTronco[1] * 6 + direcaoCoxa[1] * 3,
      ]

  const gluteoMedio = posicoes?.['gluteo-medio']
    ? somar(quadril, posicoes['gluteo-medio'])
    : [
        quadril[0] + direcaoTronco[0] * 8 - frenteTronco[0] * 3,
        quadril[1] + direcaoTronco[1] * 8 - frenteTronco[1] * 3,
      ]

  return (
    <g>
      <Oval centro={gluteoMaximo} rx={9} ry={7} angulo={tronco} {...estilo('gluteo-maximo')} />
      <Oval centro={gluteoMedio} rx={7} ry={5} angulo={tronco} {...estilo('gluteo-medio')} />
      <Capsula a={quadril} b={joelho} deslocamento={3.5} largura={7} {...estilo('quadriceps')} />
      <Capsula a={quadril} b={joelho} deslocamento={-3.5} largura={6} {...estilo('isquiotibiais')} />
    </g>
  )
}

function Perna({ perna, cores }) {
  return (
    <>
      <Membro a={perna.tornozelo} b={perna.ponta} largura={7} cores={cores} />
      <Membro a={perna.joelho} b={perna.tornozelo} largura={11} cores={cores} />
      <Membro a={perna.quadril} b={perna.joelho} largura={14} cores={cores} />
    </>
  )
}

function Braco({ braco, cores }) {
  return (
    <>
      <Membro a={braco.cotovelo} b={braco.mao} largura={7} cores={cores} />
      <Membro a={braco.ombro} b={braco.cotovelo} largura={8} cores={cores} />
    </>
  )
}

export default function Boneco({ esqueleto, ativos, ladoAtivo = 'ambos', esforco, posMusculos, filtro }) {
  const { ombro, cabeca, pescoco, quadril, tronco, larguraTronco } = esqueleto
  const comum = { tronco, ativos, ladoAtivo, esforco, posMusculos, filtro }

  return (
    <g>
      {/* lado de trás (mais escuro) */}
      <Braco braco={esqueleto.bracoT} cores={CORES.longe} />
      <Perna perna={esqueleto.pernaT} cores={CORES.longe} />
      <MusculosPerna perna={esqueleto.pernaT} lado="T" {...comum} />

      {/* tronco e cabeça */}
      <Membro a={quadril} b={ombro} largura={larguraTronco} cores={CORES.perto} />
      <Membro a={ombro} b={pescoco} largura={7} cores={CORES.perto} />
      <circle cx={cabeca[0]} cy={cabeca[1]} r={10} fill={CORES.perto.corpo} stroke={CORES.perto.borda} strokeWidth={1} />

      {/* lado da frente */}
      <Perna perna={esqueleto.pernaF} cores={CORES.perto} />
      <MusculosPerna perna={esqueleto.pernaF} lado="F" {...comum} />
      <Braco braco={esqueleto.bracoF} cores={CORES.perto} />
    </g>
  )
}