import { Check } from 'lucide-react'
import styles from './SemanaBolinhas.module.css'

const DIAS = ['S', 'T', 'Q', 'Q', 'S', 'S', 'D']

export default function SemanaBolinhas({ diasFeitos = [] }) {
  // getDay() conta domingo = 0; aqui convertemos para segunda = 0
  const hoje = (new Date().getDay() + 6) % 7

  return (
    <div className={styles.semana}>
      {DIAS.map((letra, i) => {
        const feito = diasFeitos.includes(i)
        const ehHoje = i === hoje

        return (
          <div key={i} className={`${styles.dia} ${ehHoje ? styles.hoje : ''}`}>
            <span className={styles.letra}>{letra}</span>
            <span
              className={`${styles.bolinha} ${feito ? styles.feito : ''} ${
                ehHoje && !feito ? styles.bolinhaHoje : ''
              }`}
            >
              {feito && <Check size={16} strokeWidth={3} />}
            </span>
          </div>
        )
      })}
    </div>
  )
}