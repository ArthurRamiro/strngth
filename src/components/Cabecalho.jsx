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

            <h1 className={styles.saudacao}>
        <Icone size={22} color={cor} />
        {texto}, {NOME_USUARIO}
      </h1>
    </header>
  )
}