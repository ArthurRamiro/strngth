import { useId } from 'react'

const VERDE = '#c6f94a'

export function Chao({ y }) {
  return <line x1={-100} y1={y} x2={300} y2={y} stroke="#2e2e33" strokeWidth={1.5} />
}

export function Colchonete({ x1, x2, chao }) {
  return (
    <rect x={x1} y={chao - 5} width={x2 - x1} height={5} rx={2.5} fill="#1f2a20" stroke="#36503a" strokeWidth={1} />
  )
}

export function Parede({ x, topo, chao }) {
  const id = `listras-${useId().replace(/[^a-zA-Z0-9]/g, '')}`
  return (
    <g>
      <defs>
        <pattern id={id} width={7} height={7} patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
          <line x1={0} y1={0} x2={0} y2={7} stroke="#2f2f35" strokeWidth={2} />
        </pattern>
      </defs>
      <rect x={x - 80} y={topo} width={80} height={chao - topo} fill="#17171a" />
      <rect x={x - 80} y={topo} width={80} height={chao - topo} fill={`url(#${id})`} />
      <line x1={x} y1={topo} x2={x} y2={chao} stroke="#6a6a74" strokeWidth={1.5} />
    </g>
  )
}

// Faixa verde mostrando onde o corpo encosta na parede
export function ContatoParede({ x, de, ate, intensidade }) {
  return (
    <line
      x1={x + 0.5} y1={de} x2={x + 0.5} y2={ate}
      stroke={VERDE} strokeWidth={3} strokeLinecap="round"
      strokeOpacity={0.35 + 0.65 * intensidade}
    />
  )
}

// Toalha enrolada vista de lado: um rolo listrado de azul
export function Toalha({ cx, base, r, compressao = 0 }) {
  const achatamento = 1 - compressao * 0.2
  return (
    <g transform={`translate(${cx} ${base}) scale(1 ${achatamento}) translate(0 ${-r})`}>
      <circle r={r} fill="#f3efe6" stroke="#4da3ff" strokeWidth={1.4} />
      <circle r={r * 0.62} fill="none" stroke="#4da3ff" strokeWidth={1.1} />
      <circle r={r * 0.25} fill="#4da3ff" />
    </g>
  )
}

// Miniband: um anel em volta de cada perna e a faixa esticada entre eles
export function Miniband({ a, b, anguloA, anguloB, cor, tensao }) {
  const raio = 9
  const pontas = (centro, angulo) => {
    const r = (angulo * Math.PI) / 180
    const px = -Math.sin(r) * raio
    const py = Math.cos(r) * raio
    return [
      [centro[0] + px, centro[1] + py],
      [centro[0] - px, centro[1] - py],
    ]
  }
  const [a1, a2] = pontas(a, anguloA)
  const [b1, b2] = pontas(b, anguloB)
  const opacidade = 0.8 + 0.2 * tensao

  return (
    <g stroke={cor} strokeLinecap="round" strokeOpacity={opacidade}>
      <line x1={a1[0]} y1={a1[1]} x2={a2[0]} y2={a2[1]} strokeWidth={4} />
      <line x1={a1[0]} y1={a1[1]} x2={b1[0]} y2={b1[1]} strokeWidth={3} />
      <line x1={a2[0]} y1={a2[1]} x2={b2[0]} y2={b2[1]} strokeWidth={3} />
      <line x1={b1[0]} y1={b1[1]} x2={b2[0]} y2={b2[1]} strokeWidth={4} />
    </g>
  )
}