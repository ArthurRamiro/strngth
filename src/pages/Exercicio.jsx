import { useEffect, useState } from 'react'
import { useNavigate, useParams, useSearchParams } from 'react-router'
import { Check, ChevronLeft } from 'lucide-react'
import { exercicios } from '../data/exercicios'
import { useDados } from '../context/dados'
import { nomesEquipamentos, nomesMusculos, nomesPosicaoMiniband } from '../data/rotulos'
import { buscarIntensidade } from '../data/minibands'
import AnimacaoExercicio from '../animations/AnimacaoExercicio'
import Cronometro from '../components/Cronometro'
import { useTelaLigada } from '../hooks/useTelaLigada'
import { prepararSom } from '../utils/som'
import styles from './Exercicio.module.css'

// Monta a sequência do exercício: cada série, e em cada série cada perna (se for "por lado")
function montarEtapas(exercicio) {
  const lados = exercicio.porLado ? ['Perna direita', 'Perna esquerda'] : [null]
  const etapas = []
  for (let serie = 1; serie <= exercicio.series; serie++) {
    for (const lado of lados) etapas.push({ serie, lado })
  }
  return etapas
}

function TelaExercicio({ exercicio, fase }) {
  const navegar = useNavigate()
  const { dados, registrarExercicio } = useDados()
  const miniband = buscarIntensidade(dados.preferencias.intensidadeMiniband)
  const minibandDesligada = exercicio.minibandOpcional && !dados.preferencias.minibandNaAbducao
  const [feitas, setFeitas] = useState(0)
  const [descansando, setDescansando] = useState(false)

  const daFase = exercicios.filter((e) => e.fases.includes(fase))
  const posicao = daFase.findIndex((e) => e.id === exercicio.id)
  const proximo = daFase[posicao + 1]

  const etapas = montarEtapas(exercicio)
  const terminou = feitas === etapas.length
  const etapaAtual = etapas[Math.min(feitas, etapas.length - 1)]
  const temCronometroDeSegurar = exercicio.segurarSegundos >= 5

  useTelaLigada()
  useEffect(() => {
    window.scrollTo(0, 0)
  }, [])

  function concluirEtapa() {
    prepararSom()
    const novasFeitas = feitas + 1
    setFeitas(novasFeitas)
    
    // Terminou todas as séries: salva no histórico de hoje
    if (novasFeitas === etapas.length) registrarExercicio(exercicio.id)

    // Descansa só quando a próxima etapa é uma série nova (entre uma perna e outra não tem descanso)
    const proximaEtapa = etapas[novasFeitas]
    if (proximaEtapa && proximaEtapa.serie !== etapaAtual.serie) setDescansando(true)
  }

  function acaoPrincipal() {
    if (descansando) return setDescansando(false)
    if (!terminou) return concluirEtapa()
    if (proximo) return navegar(`/exercicio/${proximo.id}?fase=${fase}`)
    navegar(`/concluido/${fase}`)
  }

  let textoBotao = 'Concluir série'
  if (descansando) textoBotao = 'Pular descanso'
  else if (terminou) textoBotao = proximo ? 'Próximo exercício' : 'Finalizar treino'
  else if (etapaAtual.lado) textoBotao = `Concluir ${etapaAtual.lado.toLowerCase()}`

  const quantidade = exercicio.repeticoes ?? `${exercicio.segurarSegundos} s`

  return (
    <div className={styles.pagina}>
      <header className={styles.topo}>
        <button className={styles.voltar} onClick={() => navegar('/')} aria-label="Voltar">
          <ChevronLeft size={22} />
        </button>
        <div className={styles.progressoFase}>
          {daFase.map((e, i) => (
            <span
              key={e.id}
              className={`${styles.segmento} ${i < posicao ? styles.segmentoFeito : ''} ${i === posicao ? styles.segmentoAtual : ''}`}
            />
          ))}
        </div>
        <span className={styles.contador}>
          {posicao + 1}/{daFase.length}
        </span>
      </header>

      <h1 className={styles.nome}>{exercicio.nome}</h1>

      <div className={styles.palco}>
        <AnimacaoExercicio exercicio={exercicio} />
      </div>

            <div className={styles.equipamentos}>
        {exercicio.equipamentos.map((item) => {
          if (item !== 'miniband') {
            return (
              <span key={item} className={styles.etiqueta}>
                {nomesEquipamentos[item]}
              </span>
            )
          }

          const onde = nomesPosicaoMiniband[exercicio.posicaoMiniband] ?? ''
          if (minibandDesligada) {
            return (
              <span key={item} className={styles.etiqueta}>
                Miniband {onde} · quando ficar fácil
              </span>
            )
          }

          return (
            <span key={item} className={`${styles.etiqueta} ${styles.etiquetaMiniband}`}>
              <span className={styles.bolinhaCor} style={{ background: miniband.cor }} />
              Miniband {miniband.nome.toLowerCase()} {onde}
            </span>
          )
        })}
      </div>

      <section className={styles.numeros}>
        <div className={styles.numero}>
          <span className={styles.valor}>{exercicio.series}</span>
          <span className={styles.legenda}>séries</span>
        </div>
        <div className={styles.numero}>
          <span className={`${styles.valor} ${String(quantidade).length > 8 ? styles.valorPequeno : ''}`}>
            {quantidade}
          </span>
          <span className={styles.legenda}>{exercicio.repeticoes ? 'repetições' : 'segurando'}</span>
        </div>
        <div className={styles.numero}>
          <span className={styles.valor}>{exercicio.descansoSegundos} s</span>
          <span className={styles.legenda}>descanso</span>
        </div>
      </section>

      <section className={styles.painel}>
        <div className={styles.painelTopo}>
          <span className={styles.rotuloPainel}>
            {terminou ? 'Exercício concluído' : `Série ${etapaAtual.serie} de ${exercicio.series}`}
          </span>
          {!terminou && etapaAtual.lado && <span className={styles.lado}>{etapaAtual.lado}</span>}
        </div>

        {descansando && (
          <Cronometro
            key={`descanso-${feitas}`}
            segundos={exercicio.descansoSegundos}
            rotulo="descanso"
            tipo="descanso"
            comecarRodando
            aoTerminar={() => setDescansando(false)}
          />
        )}

        {!descansando && !terminou && temCronometroDeSegurar && (
          <Cronometro key={`segurar-${feitas}`} segundos={exercicio.segurarSegundos} rotulo="segure" />
        )}

        {feitas > 0 && (
          <ul className={styles.feitas}>
            {etapas.slice(0, feitas).map((etapa, i) => (
              <li key={i}>
                <Check size={18} className={styles.check} />
                <span>Série {etapa.serie}</span>
                {etapa.lado && <span className={styles.ladoFeito}>{etapa.lado}</span>}
              </li>
            ))}
          </ul>
        )}
      </section>

      <section className={styles.secao}>
        <h2 className={styles.tituloSecao}>Como fazer</h2>
        <ol className={styles.passos}>
          {exercicio.passos.map((passo, i) => (
            <li key={i}>
              <span className={styles.numeroPasso}>{i + 1}</span>
              <span>{passo}</span>
            </li>
          ))}
        </ol>
      </section>

      <section className={styles.secao}>
        <h2 className={styles.tituloSecao}>Músculos</h2>
        <div className={styles.musculos}>
          {exercicio.musculos.map((m) => (
            <span key={m} className={styles.chipMusculo}>{nomesMusculos[m]}</span>
          ))}
        </div>
      </section>

      <div className={styles.rodape}>
        <button
          className={`${styles.botaoPrincipal} ${descansando ? styles.botaoSecundario : ''}`}
          onClick={acaoPrincipal}
        >
          {textoBotao}
        </button>
      </div>
    </div>
  )
}

export default function Exercicio() {
  const { id } = useParams()
  const [parametros] = useSearchParams()
  const navegar = useNavigate()
  const exercicio = exercicios.find((e) => e.id === id)

  if (!exercicio) {
    return (
      <div className={styles.pagina}>
        <p>Exercício não encontrado.</p>
        <button className={styles.botaoPrincipal} onClick={() => navegar('/')}>Voltar ao início</button>
      </div>
    )
  }

  // A fase vem do endereço (?fase=2). Se não vier, usa a primeira fase do exercício.
  const fase = Number(parametros.get('fase')) || exercicio.fases[0]

  // key: ao trocar de exercício, a tela começa do zero (séries e cronômetro zerados)
  return <TelaExercicio key={`${id}-${fase}`} exercicio={exercicio} fase={fase} />
}