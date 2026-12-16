import styles from './EscalaDor.module.css'

function faixa(valor) {
  if (valor <= 3) return { classe: styles.leve, texto: 'Tranquilo — até 3 é aceitável' }
  if (valor <= 6) return { classe: styles.media, texto: 'Moderada — reduza na próxima vez' }
  return { classe: styles.forte, texto: 'Forte — pare e fale com seu médico' }
}

export default function EscalaDor({ valor, aoEscolher }) {
  return (
    <div className={styles.escala}>
      <div className={styles.numeros}>
        {Array.from({ length: 11 }, (_, n) => (
          <button
            key={n}
            className={`${styles.numero} ${faixa(n).classe} ${valor === n ? styles.escolhido : ''}`}
            onClick={() => aoEscolher(n)}
            aria-pressed={valor === n}
          >
            {n}
          </button>
        ))}
      </div>
      <div className={styles.extremos}>
        <span>Sem dor</span>
        <span>Pior dor</span>
      </div>
      {valor !== null && <p className={`${styles.aviso} ${faixa(valor).classe}`}>{faixa(valor).texto}</p>}
    </div>
  )
}