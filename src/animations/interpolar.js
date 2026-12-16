// Mistura duas poses: com fracao 0 devolve "a", com 1 devolve "b", e no meio fica entre as duas.

const suavizar = (x) => x * x * (3 - 2 * x)

function misturar(a, b, fracao) {
  if (typeof a === 'number') return a + (b - a) * fracao
  if (Array.isArray(a)) return a.map((valor, i) => misturar(valor, b[i], fracao))
  if (a && typeof a === 'object') {
    const resultado = {}
    for (const chave in a) resultado[chave] = misturar(a[chave], b[chave], fracao)
    return resultado
  }
  return a
}

// progresso vai de 0 a 1 (o ciclo inteiro da animação)
export function quadroNoTempo(quadros, progresso) {
  let i = 0
  while (i < quadros.length - 2 && progresso > quadros[i + 1].t) i++

  const a = quadros[i]
  const b = quadros[i + 1]
  const local = (progresso - a.t) / (b.t - a.t || 1)
  const fracao = suavizar(Math.min(1, Math.max(0, local)))

  return {
    pose: misturar(a.pose, b.pose, fracao),
    esforco: misturar(a.esforco, b.esforco, fracao),
  }
}