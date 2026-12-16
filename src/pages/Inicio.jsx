import { useState } from 'react'
import { Flame, Play } from 'lucide-react'
import { fases, exercicios } from '../data/exercicios'
import SeletorFase from '../components/SeletorFase'
import CartaoExercicio from '../components/CartaoExercicio'
import styles from './Inicio.module.css'

function saudacao() {
  const hora = new Date().getHours()
  if (hora < 12) return 'Bom dia'
  if (hora < 18) return 'Boa tarde'
  return 'Boa noite'
}

export default function Inicio() {
  const [faseAtual, setFaseAtual] = useState(1)
  const fase = fases.find((f) => f.id === faseAtual)
  const lista = exercicios.filter((e) => e.fase === faseAtual)

  const metaSemanal = 3
  const treinosFeitos = 0 // no Passo 6 isso vai vir do histórico salvo

  return (
    <div className={styles.pagina}>
      <header>
        <p className={styles.saudacao}>{saudacao()}, Arthur</p>
        <h1 className={styles.titulo}>Treino de hoje</h1>
      </header>

      <section className={styles.resumo}>
        <div className={styles.resumoTopo}>
          <div className={styles.resumoIcone}>
            <Flame size={22} />
          </div>
          <div>
            <p className={styles.resumoValor}>
              {treinosFeitos} de {metaSemanal}
            </p>
            <p className={styles.resumoRotulo}>treinos nesta semana</p>
          </div>
        </div>

        <div className={styles.segmentos}>
          {Array.from({ length: metaSemanal }, (_, i) => (
            <span
              key={i}
              className={`${styles.segmento} ${i < treinosFeitos ? styles.segmentoFeito : ''}`}
            />
          ))}
        </div>
      </section>

      <SeletorFase fases={fases} faseAtual={faseAtual} aoMudar={setFaseAtual} />
      <p className={styles.descricaoFase}>{fase.descricao}</p>

      <ul key={faseAtual} className={styles.lista}>
        {lista.map((exercicio, i) => (
          <li key={exercicio.id} style={{ animationDelay: `${i * 50}ms` }}>
            <CartaoExercicio exercicio={exercicio} numero={i + 1} />
          </li>
        ))}
      </ul>

      <div className={styles.rodape}>
        <button className={styles.botaoPrincipal}>
          <Play size={20} fill="currentColor" />
          Começar treino
        </button>
      </div>
    </div>
  )
}