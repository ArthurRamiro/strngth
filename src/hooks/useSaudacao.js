import { useEffect, useState } from 'react'
import { Sun, Sunset, Moon } from 'lucide-react'

function calcularSaudacao(hora) {
  if (hora >= 5 && hora < 12) return { texto: 'Bom dia', Icone: Sun, cor: '#f5c451' }
  if (hora >= 12 && hora < 18) return { texto: 'Boa tarde', Icone: Sunset, cor: '#ff9f5a' }
  return { texto: 'Boa noite', Icone: Moon, cor: '#9db4ff' }
}

export function useSaudacao() {
  const [hora, setHora] = useState(() => new Date().getHours())

  useEffect(() => {
    const intervalo = setInterval(() => setHora(new Date().getHours()), 60_000)
    return () => clearInterval(intervalo)
  }, [])

  return calcularSaudacao(hora)
}