import { ChevronRight } from 'lucide-react'
import { nomesMusculos, nomesEquipamentos } from '../data/rotulos'
import styles from './CartaoExercicio.module.css'

function textoVolume(exercicio) {
  const quantidade = exercicio.repeticoes
    ? exercicio.repeticoes
    : `${exercicio.segurarSegundos} s`
  const lado = exercicio.porLado ? ' · cada lado' : ''
  return `${exercicio.series} × ${quantidade}${lado}`
}

export default function CartaoExercicio({ exercicio, numero, aoAbrir }) {
  return (
    <button className={styles.cartao} onClick={aoAbrir}>
      <span className={styles.numero}>{String(numero).padStart(2, '0')}</span>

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

        <span className={styles.equipamentos}>
          {exercicio.equipamentos.map((item) => nomesEquipamentos[item]).join(' · ')}
        </span>
      </span>

      <ChevronRight className={styles.seta} size={20} />
    </button>
  )
}