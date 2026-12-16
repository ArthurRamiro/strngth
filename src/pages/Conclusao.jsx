import { useState } from 'react'
import { useNavigate, useParams } from 'react-router'
import { Trophy } from 'lucide-react'
import { useDados } from '../context/dados'
import { hojeISO } from '../utils/datas'
import EscalaDor from '../components/EscalaDor'
import styles from './Conclusao.module.css'

export default function Conclusao() {
  const navegar = useNavigate()
  const { fase } = useParams()
  const { dados, concluirTreino } = useDados()
  const [dor, setDor] = useState(null)
  const [erro, setErro] = useState(false)

  const sessaoHoje = dados.sessoes.find((s) => s.data === hojeISO())
  const quantidade = sessaoHoje?.exercicios.length ?? 0

  function salvar() {
    if (dor === null) {
      setErro(true)
      return
    }
    concluirTreino(Number(fase), dor)
    navegar('/')
  }

  return (
    <div className={styles.pagina}>
      <div className={styles.trofeu}>
        <Trophy size={40} />
      </div>
      <h1 className={styles.titulo}>Treino concluído</h1>
      <p className={styles.resumo}>
        Fase {fase} · {quantidade} {quantidade === 1 ? 'exercício feito' : 'exercícios feitos'} hoje
      </p>

      <section className={styles.cartao}>
        <h2 className={styles.pergunta}>Como está a dor no joelho agora?</h2>
        <EscalaDor
          valor={dor}
          aoEscolher={(valor) => {
            setDor(valor)
            setErro(false)
          }}
        />
        {erro && <p className={styles.erro}>Escolha um número de 0 a 10 antes de salvar.</p>}
      </section>

      <p className={styles.dica}>Amanhã o app vai perguntar de novo, pra comparar.</p>

      <div className={styles.rodape}>
        <button className={styles.botao} onClick={salvar}>
          Salvar treino
        </button>
      </div>
    </div>
  )
}