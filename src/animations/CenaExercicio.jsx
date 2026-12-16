import { useId } from 'react'
import { calcularPose, pontoEntre } from './esqueleto'
import { quadroNoTempo } from './interpolar'
import Boneco from './Boneco'
import { Chao, Colchonete, ContatoParede, Degrau, Miniband, Parede, Toalha } from './Acessorios'

const COR_MINIBAND_PADRAO = '#ffd23f'

export default function CenaExercicio({ roteiro, musculos, progresso, nome, corMiniband = COR_MINIBAND_PADRAO }) {
  const idBrilho = `brilho-${useId().replace(/[^a-zA-Z0-9]/g, '')}`
  const { pose, esforco } = quadroNoTempo(roteiro.quadros, progresso)
  const esqueleto = calcularPose(pose)
  const { cenario } = roteiro
  const { pernaF, pernaT } = esqueleto

  return (
    <svg viewBox={roteiro.enquadramento} width="100%" height="100%" role="img" aria-label={`Demonstração: ${nome}`}>
      <defs>
        <filter id={idBrilho} x="-50%" y="-50%" width="200%" height="200%">
          <feGaussianBlur stdDeviation="2.5" result="desfoque" />
          <feMerge>
            <feMergeNode in="desfoque" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
      </defs>

      {cenario.parede && <Parede x={cenario.parede.x} topo={cenario.parede.topo} chao={cenario.chao} />}
      <Chao y={cenario.chao} />
      {cenario.colchonete && <Colchonete {...cenario.colchonete} chao={cenario.chao} />}
            {cenario.degrau && <Degrau {...cenario.degrau} chao={cenario.chao} />}

      <Boneco
        esqueleto={esqueleto}
        ativos={musculos}
        ladoAtivo={roteiro.ladoAtivo}
        esforco={esforco}
        posMusculos={roteiro.posMusculos}
        filtro={`url(#${idBrilho})`}
      />

      {cenario.toalha && (
        <Toalha cx={pernaF.joelho[0]} base={cenario.chao - 5} r={5} compressao={esforco} />
      )}
      {cenario.parede && (
        <ContatoParede
          x={cenario.parede.x}
          de={esqueleto.ombro[1]}
          ate={esqueleto.quadril[1]}
          intensidade={esforco}
        />
      )}
      {cenario.miniband === true && (
        <Miniband
          a={pontoEntre(pernaT.quadril, pernaT.joelho, 0.8)}
          b={pontoEntre(pernaF.quadril, pernaF.joelho, 0.8)}
          anguloA={pernaT.coxa}
          anguloB={pernaF.coxa}
          cor={corMiniband}
          tensao={esforco}
        />
      )}
      {cenario.miniband === 'tornozelos' && (
        <Miniband
          a={pontoEntre(pernaT.joelho, pernaT.tornozelo, 0.85)}
          b={pontoEntre(pernaF.joelho, pernaF.tornozelo, 0.85)}
          anguloA={pernaT.canela}
          anguloB={pernaF.canela}
          cor={corMiniband}
          tensao={esforco}
        />
      )}
    </svg>
  )
}