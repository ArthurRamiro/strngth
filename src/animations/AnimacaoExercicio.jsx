import { PersonStanding } from 'lucide-react'
import { useLoop } from '../hooks/useLoop'
import { roteiros } from './roteiros'
import CenaExercicio from './CenaExercicio'

function AnimacaoComRoteiro({ roteiro, exercicio }) {
  const progresso = useLoop(roteiro.duracao)
  return (
    <CenaExercicio
      roteiro={roteiro}
      musculos={exercicio.musculos}
      progresso={progresso}
      nome={exercicio.nome}
    />
  )
}

export default function AnimacaoExercicio({ exercicio }) {
  const roteiro = roteiros[exercicio.id]

  // Exercícios que ainda não têm animação mostram um ícone no lugar
  if (!roteiro) return <PersonStanding size={28} />

  return <AnimacaoComRoteiro roteiro={roteiro} exercicio={exercicio} />
}