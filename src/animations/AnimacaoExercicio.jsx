import { PersonStanding } from 'lucide-react'
import { useLoop } from '../hooks/useLoop'
import { useDados } from '../context/dados'
import { buscarIntensidade } from '../data/minibands'
import { roteiros } from './roteiros'
import CenaExercicio from './CenaExercicio'

function AnimacaoComRoteiro({ roteiro, exercicio, corMiniband }) {
  const progresso = useLoop(roteiro.duracao)
  return (
    <CenaExercicio
      roteiro={roteiro}
      musculos={exercicio.musculos}
      progresso={progresso}
      nome={exercicio.nome}
      corMiniband={corMiniband}
    />
  )
}

export default function AnimacaoExercicio({ exercicio }) {
  const { dados } = useDados()
  const { minibandNaAbducao, intensidadeMiniband } = dados.preferencias

  // Se o exercício tem uma versão "com miniband" e a opção está ligada, usa essa versão
  const versaoComMiniband = exercicio.minibandOpcional && minibandNaAbducao
    ? roteiros[`${exercicio.id}-com-miniband`]
    : null
  const roteiro = versaoComMiniband ?? roteiros[exercicio.id]

  // Exercícios que ainda não têm animação mostram um ícone no lugar
  if (!roteiro) return <PersonStanding size={28} />

  return (
    <AnimacaoComRoteiro
      key={roteiro === versaoComMiniband ? 'com' : 'sem'}
      roteiro={roteiro}
      exercicio={exercicio}
      corMiniband={buscarIntensidade(intensidadeMiniband).corDesenho}
    />
  )
}