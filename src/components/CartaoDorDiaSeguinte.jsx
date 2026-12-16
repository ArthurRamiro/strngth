import { Activity } from 'lucide-react'
import EscalaDor from './EscalaDor'
import styles from './CartaoDorDiaSeguinte.module.css'

export default function CartaoDorDiaSeguinte({ sessao, aoResponder }) {
  const respondeu = sessao.dorDiaSeguinte !== null
  const piorou =
    respondeu &&
    (sessao.dorDiaSeguinte >= 5 ||
      (sessao.dorDepois !== null && sessao.dorDiaSeguinte > sessao.dorDepois))

  return (
    <section className={`${styles.cartao} ${respondeu && piorou ? styles.alerta : ''}`}>
      <div className={styles.topo}>
        <span className={styles.icone}>
          <Activity size={18} />
        </span>
        <h2 className={styles.titulo}>
          {respondeu ? 'Resposta do seu joelho' : 'Como está o joelho hoje?'}
        </h2>
      </div>

      {!respondeu && (
        <>
          <p className={styles.texto}>
            Depois do último treino a dor era {sessao.dorDepois ?? '—'}/10. E agora?
          </p>
          <EscalaDor valor={null} aoEscolher={aoResponder} />
        </>
      )}

      {respondeu && !piorou && (
        <p className={styles.texto}>
          Tudo certo: o joelho aguentou bem o último treino ({sessao.dorDepois ?? '—'} → {sessao.dorDiaSeguinte}). Pode manter o plano.
        </p>
      )}

      {respondeu && piorou && (
        <p className={styles.texto}>
          A dor aumentou depois do último treino ({sessao.dorDepois ?? '—'} → {sessao.dorDiaSeguinte}). Na próxima sessão faça menos repetições. Se continuar assim, fale com seu médico.
        </p>
      )}
    </section>
  )
}