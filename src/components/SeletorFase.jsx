import styles from './SeletorFase.module.css'

export default function SeletorFase({ fases, faseAtual, aoMudar }) {
  const indice = fases.findIndex((fase) => fase.id === faseAtual)

  return (
    <div className={styles.seletor} role="tablist">
      <span
        className={styles.indicador}
        style={{
          width: `calc((100% - 8px) / ${fases.length})`,
          transform: `translateX(${indice * 100}%)`,
        }}
      />
      {fases.map((fase) => (
        <button
          key={fase.id}
          role="tab"
          aria-selected={fase.id === faseAtual}
          className={`${styles.opcao} ${fase.id === faseAtual ? styles.ativa : ''}`}
          onClick={() => aoMudar(fase.id)}
        >
          {fase.nome}
        </button>
      ))}
    </div>
  )
}