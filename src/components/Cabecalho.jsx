import { useNavigate } from 'react-router'
import { NOME_APP, NOME_USUARIO } from '../config'
import { useSaudacao } from '../hooks/useSaudacao'
import styles from './Cabecalho.module.css'

export default function Cabecalho() {
  const navegar = useNavigate()
  const { texto, Icone, cor } = useSaudacao()

  return (
    <header className={styles.cabecalho}>
      <div className={styles.topo}>
        <span className={styles.logo}>
          {NOME_APP}
          <span className={styles.ponto}>.</span>
        </span>
        <button className={styles.avatar} onClick={() => navegar('/ajustes')} aria-label="Ajustes">
          {NOME_USUARIO[0]}
        </button>
      </div>

            <h1 className={styles.saudacao}>
        <Icone size={22} color={cor} />
        {texto}, {NOME_USUARIO}
      </h1>
    </header>
  )
}