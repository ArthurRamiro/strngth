import { useEffect, useState } from 'react'
import { hojeISO } from '../utils/datas'
import { DadosContext } from './dados'

const CHAVE = 'strngth:v1'

const DADOS_INICIAIS = {
  sessoes: [],
  preferencias: {
    metaSemanal: 3,
    intensidadeMiniband: 'extra-leve',
    minibandNaAbducao: false,
  },
}

// Lê o que estava salvo no celular. Se não tiver nada (ou estiver corrompido), começa do zero.
function carregar() {
  try {
    const salvo = JSON.parse(localStorage.getItem(CHAVE))
    if (!salvo) return DADOS_INICIAIS
    return {
      ...DADOS_INICIAIS,
      ...salvo,
      preferencias: { ...DADOS_INICIAIS.preferencias, ...salvo.preferencias },
    }
  } catch {
    return DADOS_INICIAIS
  }
}

function novaSessao(data) {
  return { data, fase: null, exercicios: [], concluida: false, dorDepois: null, dorDiaSeguinte: null }
}

export default function DadosProvider({ children }) {
  const [dados, setDados] = useState(carregar)

  // Toda vez que os dados mudam, salva no celular
  useEffect(() => {
    try {
      localStorage.setItem(CHAVE, JSON.stringify(dados))
    } catch {
      // modo anônimo ou sem espaço: o app continua funcionando, só não salva
    }
  }, [dados])

  function mudarSessaoDeHoje(mudar) {
    setDados((atual) => {
      const hoje = hojeISO()
      const existente = atual.sessoes.find((s) => s.data === hoje)
      const atualizada = mudar(existente ?? novaSessao(hoje))
      const sessoes = existente
        ? atual.sessoes.map((s) => (s.data === hoje ? atualizada : s))
        : [...atual.sessoes, atualizada]
      return { ...atual, sessoes }
    })
  }

  const valor = {
    dados,

    registrarExercicio(id) {
      mudarSessaoDeHoje((s) => (s.exercicios.includes(id) ? s : { ...s, exercicios: [...s.exercicios, id] }))
    },

    concluirTreino(fase, dor) {
      mudarSessaoDeHoje((s) => ({ ...s, fase, concluida: true, dorDepois: dor }))
    },

    registrarDorDiaSeguinte(data, dor) {
      setDados((atual) => ({
        ...atual,
        sessoes: atual.sessoes.map((s) => (s.data === data ? { ...s, dorDiaSeguinte: dor } : s)),
      }))
    },

    mudarPreferencias(mudancas) {
      setDados((atual) => ({ ...atual, preferencias: { ...atual.preferencias, ...mudancas } }))
    },

    apagarHistorico() {
      setDados((atual) => ({ ...atual, sessoes: [] }))
    },
  }

  return <DadosContext.Provider value={valor}>{children}</DadosContext.Provider>
}