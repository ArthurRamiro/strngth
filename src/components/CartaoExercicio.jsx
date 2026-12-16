import { Check, ChevronRight } from 'lucide-react'
import { nomesMusculos } from '../data/rotulos'
import { textoVolume } from '../utils/treino'
import AnimacaoExercicio from '../animations/AnimacaoExercicio'
import styles from './CartaoExercicio.module.css'

export default function CartaoExercicio({ exercicio, numero, feito, aoAbrir }) {
  return (
    <button className={styles.cartao} onClick={aoAbrir}>
      {/* No Passo 4 este quadrado vai mostrar a miniatura do boneco animado */}
      <span className={styles.miniatura}>
        <AnimacaoExercicio exercicio={exercicio} />
        <span className={styles.numero}>{String(numero).padStart(2, '0')}</span>
                {feito && (
          <span className={styles.feito} aria-label="Feito hoje">
            <Check size={14} strokeWidth={3} />
          </span>
        )}
      </span>

      <span className={styles.conteudo}>
        <span className={styles.nome}>{exercicio.nome}</span>
        <span className={styles.volume}>{textoVolume(exercicio)}</span>
        <span className={styles.musculos}>
          {exercicio.musculos.map((musculo) => (
            <span key={musculo} className={styles.chip}>
              {nomesMusculos[musculo]}
            </span>
          ))}
        </span>
      </span>

      <ChevronRight className={styles.seta} size={20} />
    </button>
  )
}