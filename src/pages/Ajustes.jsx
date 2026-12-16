import { useState } from 'react'
import { useNavigate } from 'react-router'
import { Check, ChevronLeft, Minus, Plus, Trash2 } from 'lucide-react'
import { useDados } from '../context/dados'
import { intensidadesMiniband } from '../data/minibands'
import styles from './Ajustes.module.css'

export default function Ajustes() {
  const navegar = useNavigate()
  const { dados, mudarPreferencias, apagarHistorico } = useDados()
  const { intensidadeMiniband, minibandNaAbducao, metaSemanal } = dados.preferencias
  const [confirmandoApagar, setConfirmandoApagar] = useState(false)

  const totalTreinos = dados.sessoes.filter((s) => s.concluida).length

  return (
    <div className={styles.pagina}>
      <header className={styles.topo}>
        <button className={styles.voltar} onClick={() => navegar('/')} aria-label="Voltar">
          <ChevronLeft size={22} />
        </button>
        <h1 className={styles.titulo}>Ajustes</h1>
      </header>

      <section className={styles.secao}>
        <h2 className={styles.tituloSecao}>Miniband que você está usando</h2>
        <p className={styles.ajuda}>Comece pela extra leve. Troque só quando fizer todas as repetições sem dor.</p>

        <div className={styles.lista} role="radiogroup">
          {intensidadesMiniband.map((intensidade) => {
            const escolhida = intensidade.id === intensidadeMiniband
            return (
              <button
                key={intensidade.id}
                role="radio"
                aria-checked={escolhida}
                className={`${styles.opcao} ${escolhida ? styles.opcaoEscolhida : ''}`}
                onClick={() => mudarPreferencias({ intensidadeMiniband: intensidade.id })}
              >
                <span className={styles.amostra} style={{ background: intensidade.cor }} />
                <span className={styles.textoOpcao}>
                  <span className={styles.nomeOpcao}>{intensidade.nome}</span>
                  <span className={styles.detalheOpcao}>faixa {intensidade.corNome}</span>
                </span>
                {escolhida && <Check size={20} className={styles.check} />}
              </button>
            )
          })}
        </div>
      </section>

      <section className={styles.secao}>
        <h2 className={styles.tituloSecao}>Exercícios</h2>
        <div className={styles.linha}>
          <span className={styles.textoOpcao}>
            <span className={styles.nomeOpcao}>Miniband na abdução</span>
            <span className={styles.detalheOpcao}>Ligue quando a abdução sem faixa ficar fácil</span>
          </span>
          <button
            role="switch"
            aria-checked={minibandNaAbducao}
            aria-label="Miniband na abdução"
            className={`${styles.chave} ${minibandNaAbducao ? styles.chaveLigada : ''}`}
            onClick={() => mudarPreferencias({ minibandNaAbducao: !minibandNaAbducao })}
          >
            <span className={styles.bolinhaChave} />
          </button>
        </div>

        <div className={styles.linha}>
          <span className={styles.textoOpcao}>
            <span className={styles.nomeOpcao}>Meta semanal</span>
            <span className={styles.detalheOpcao}>Treinos por semana</span>
          </span>
          <div className={styles.contador}>
            <button
              className={styles.botaoContador}
              onClick={() => mudarPreferencias({ metaSemanal: Math.max(1, metaSemanal - 1) })}
              aria-label="Diminuir meta"
            >
              <Minus size={18} />
            </button>
            <span className={styles.valorContador}>{metaSemanal}</span>
            <button
              className={styles.botaoContador}
              onClick={() => mudarPreferencias({ metaSemanal: Math.min(7, metaSemanal + 1) })}
              aria-label="Aumentar meta"
            >
              <Plus size={18} />
            </button>
          </div>
        </div>
      </section>

      <section className={styles.secao}>
        <h2 className={styles.tituloSecao}>Histórico</h2>
        <p className={styles.ajuda}>
          {totalTreinos} {totalTreinos === 1 ? 'treino salvo' : 'treinos salvos'} neste celular.
        </p>

        {!confirmandoApagar ? (
          <button className={styles.botaoPerigo} onClick={() => setConfirmandoApagar(true)}>
            <Trash2 size={18} />
            Apagar histórico
          </button>
        ) : (
          <div className={styles.confirmacao}>
            <p>Apagar todos os treinos e notas de dor? Isso não pode ser desfeito.</p>
            <div className={styles.botoesConfirmacao}>
              <button className={styles.botaoNeutro} onClick={() => setConfirmandoApagar(false)}>
                Cancelar
              </button>
              <button
                className={styles.botaoPerigoCheio}
                onClick={() => {
                  apagarHistorico()
                  setConfirmandoApagar(false)
                }}
              >
                Apagar tudo
              </button>
            </div>
          </div>
        )}
      </section>
    </div>
  )
}