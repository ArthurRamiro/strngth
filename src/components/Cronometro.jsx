import { Pause, Play, RotateCcw } from 'lucide-react'
import { useCronometro } from '../hooks/useCronometro'
import styles from './Cronometro.module.css'

const RAIO = 52
const CIRCUNFERENCIA = 2 * Math.PI * RAIO

function formatar(segundos) {
  const m = Math.floor(segundos / 60)
  const s = segundos % 60
  return `${m}:${String(s).padStart(2, '0')}`
}

export default function Cronometro({ segundos, rotulo, tipo = 'segurar', comecarRodando, aoTerminar }) {
  const { restante, rodando, iniciar, pausar, reiniciar } = useCronometro(segundos, {
    comecarRodando,
    aoTerminar,
  })
  const fracao = restante / segundos

  return (
    <div className={`${styles.cronometro} ${styles[tipo]}`}>
      <div className={styles.anel}>
        <svg viewBox="0 0 120 120" className={styles.svg}>
          <circle cx="60" cy="60" r={RAIO} className={styles.trilho} />
          <circle
            cx="60" cy="60" r={RAIO}
            className={styles.progresso}
            strokeDasharray={CIRCUNFERENCIA}
            strokeDashoffset={CIRCUNFERENCIA * (1 - fracao)}
          />
        </svg>
        <div className={styles.centro}>
          <span className={styles.tempo}>{formatar(restante)}</span>
          <span className={styles.rotulo}>{rotulo}</span>
        </div>
      </div>

      <div className={styles.botoes}>
        <button className={styles.botao} onClick={reiniciar} aria-label="Reiniciar">
          <RotateCcw size={18} />
        </button>
        <button
          className={`${styles.botao} ${styles.principal}`}
          onClick={rodando ? pausar : iniciar}
          aria-label={rodando ? 'Pausar' : 'Iniciar'}
        >
          {rodando ? <Pause size={22} fill="currentColor" /> : <Play size={22} fill="currentColor" />}
        </button>
      </div>
    </div>
  )
}