import { Play } from 'lucide-react'
import styles from './CartaoTreinoHoje.module.css'

export default function CartaoTreinoHoje({
  faseNome,
  quantidade,
  minutos,
  feitosSemana,
  metaSemanal,
  aoComecar,
}) {
  return (
    <section className={styles.cartao}>
      <div>
        <p className={styles.rotulo}>{faseNome}</p>
        <h2 className={styles.titulo}>Treino de hoje</h2>

        <div className={styles.numeros}>
          <div>
            <p className={styles.valor}>{quantidade}</p>
            <p className={styles.legenda}>exercícios</p>
          </div>
          <div>
            <p className={styles.valor}>{minutos}</p>
            <p className={styles.legenda}>minutos</p>
          </div>
          <div>
            <p className={styles.valor}>
              {feitosSemana}/{metaSemanal}
            </p>
            <p className={styles.legenda}>semana</p>
          </div>
        </div>
      </div>

      <button className={styles.play} onClick={aoComecar} aria-label="Começar treino">
        <span className={styles.playMiolo}>
          <Play size={24} fill="currentColor" />
        </span>
      </button>
    </section>
  )
}