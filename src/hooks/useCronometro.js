import { useEffect, useRef, useState } from 'react'
import { prepararSom, tocarAlerta } from '../utils/som'

// Contagem regressiva em segundos.
// Guarda a hora em que vai terminar (e não só "quantos segundos faltam"),
// assim o tempo continua certo mesmo se o celular travar por um instante.
export function useCronometro(totalSegundos, { comecarRodando = false, aoTerminar } = {}) {
  const [restante, setRestante] = useState(totalSegundos)
  const [rodando, setRodando] = useState(comecarRodando)
  const fimRef = useRef(null)
  const restanteRef = useRef(totalSegundos)
  const aoTerminarRef = useRef(aoTerminar)

  useEffect(() => {
    aoTerminarRef.current = aoTerminar
    restanteRef.current = restante
  })

  useEffect(() => {
    if (!rodando) return

    fimRef.current = Date.now() + restanteRef.current * 1000

    const intervalo = setInterval(() => {
      const faltam = Math.max(0, Math.ceil((fimRef.current - Date.now()) / 1000))
      setRestante(faltam)

      if (faltam === 0) {
        setRodando(false)
        navigator.vibrate?.([200, 100, 200])
        tocarAlerta()
        aoTerminarRef.current?.()
      }
    }, 200)

    return () => clearInterval(intervalo)
  }, [rodando])

  function iniciar() {
    prepararSom()
    if (restante === 0) {
      setRestante(totalSegundos)
      restanteRef.current = totalSegundos
    }
    setRodando(true)
  }

  function pausar() {
    setRodando(false)
  }

  function reiniciar() {
    setRodando(false)
    setRestante(totalSegundos)
  }

  return { restante, rodando, iniciar, pausar, reiniciar }
}