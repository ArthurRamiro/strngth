import { useEffect, useState } from 'react'

// Devolve um número que vai de 0 a 1 e recomeça, a cada "duracao" milissegundos.
export function useLoop(duracao) {
  const [reduzirMovimento] = useState(
    () => window.matchMedia('(prefers-reduced-motion: reduce)').matches,
  )
  const [progresso, setProgresso] = useState(reduzirMovimento ? 0.5 : 0)

  useEffect(() => {
    if (reduzirMovimento) return

    let idQuadro
    const inicio = performance.now()

    function proximoQuadro(agora) {
      setProgresso(((agora - inicio) % duracao) / duracao)
      idQuadro = requestAnimationFrame(proximoQuadro)
    }

    idQuadro = requestAnimationFrame(proximoQuadro)
    return () => cancelAnimationFrame(idQuadro)
  }, [duracao, reduzirMovimento])

  return progresso
}