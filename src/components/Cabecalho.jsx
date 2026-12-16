import { NOME_APP, NOME_USUARIO } from '../config'
import { useSaudacao } from '../hooks/useSaudacao'
import styles from './Cabecalho.module.css'

export default function Cabecalho() {
  const { texto, Icone, cor } = useSaudacao()

  return (
    <header className={styles.cabecalho}>
      <div className={styles.topo}>
        <span className={styles.logo}>
          {NOME_APP}
          <span className={styles.ponto}>.</span>
        </span>
        <span className={styles.avatar}>{NOME_USUARIO[0]}</span>
      </div>

      <p className={styles.saudacao}>
        <Icone size={16} color={cor} />
        {texto}, {NOME_USUARIO}
      </p>

      <h1 className={styles.titulo}>
        <span className={styles.contorno}>Joelho</span>
        <span className={styles.destaque}>mais forte</span>
      </h1>
    </header>
  )
}