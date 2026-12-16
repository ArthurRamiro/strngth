import { useState } from 'react'
import { useNavigate } from 'react-router'
import { fases, exercicios } from '../data/exercicios'
import { estimarMinutos } from '../utils/treino'
import { diasDaSemanaAtual, diasEntre, hojeISO } from '../utils/datas'
import { useDados } from '../context/dados'
import Cabecalho from '../components/Cabecalho'
import CartaoTreinoHoje from '../components/CartaoTreinoHoje'
import SemanaBolinhas from '../components/SemanaBolinhas'
import SeletorFase from '../components/SeletorFase'
import CartaoExercicio from '../components/CartaoExercicio'
import CartaoDorDiaSeguinte from '../components/CartaoDorDiaSeguinte'
import styles from './Inicio.module.css'

export default function Inicio() {
  const navegar = useNavigate()
  const [faseAtual, setFaseAtual] = useState(1)
  const fase = fases.find((f) => f.id === faseAtual)
  const lista = exercicios.filter((e) => e.fases.includes(faseAtual))

  const { dados, registrarDorDiaSeguinte } = useDados()
  const hoje = hojeISO()
  const concluidas = dados.sessoes.filter((s) => s.concluida)

  // Quais dias desta semana (0 = segunda) tiveram treino concluído
  const diasFeitos = diasDaSemanaAtual()
    .map((data, i) => (concluidas.some((s) => s.data === data) ? i : -1))
    .filter((i) => i >= 0)
  const metaSemanal = dados.preferencias.metaSemanal

  // Exercícios já feitos hoje (para mostrar o ✓ nos cartões)
  const feitosHoje = dados.sessoes.find((s) => s.data === hoje)?.exercicios ?? []

  // Pergunta da dor no dia seguinte: vale para o último treino concluído antes de hoje.
  // Depois de respondida, a resposta continua aparecendo só por 1 dia.
  const ultimoTreino = concluidas.filter((s) => s.data < hoje).at(-1)
  const mostrarCartaoDor =
    ultimoTreino &&
    (ultimoTreino.dorDiaSeguinte === null || diasEntre(ultimoTreino.data, hoje) <= 1)

  return (
    <div className={styles.pagina}>
      <Cabecalho />

      <CartaoTreinoHoje
        faseNome={fase.nome}
        quantidade={lista.length}
        minutos={estimarMinutos(lista)}
        feitosSemana={diasFeitos.length}
        metaSemanal={metaSemanal}
        aoComecar={() => navegar(`/exercicio/${lista[0].id}?fase=${faseAtual}`)}
      />

      <SemanaBolinhas diasFeitos={diasFeitos} />

      {mostrarCartaoDor && (
        <CartaoDorDiaSeguinte
          sessao={ultimoTreino}
          aoResponder={(dor) => registrarDorDiaSeguinte(ultimoTreino.data, dor)}
        />
      )}

      <section className={styles.secao}>
        <h2 className={styles.tituloSecao}>Exercícios</h2>
        <SeletorFase fases={fases} faseAtual={faseAtual} aoMudar={setFaseAtual} />
        <p className={styles.descricaoFase}>{fase.descricao}</p>

        <ul key={faseAtual} className={styles.lista}>
          {lista.map((exercicio, i) => (
            <li key={exercicio.id} style={{ animationDelay: `${i * 50}ms` }}>
              <CartaoExercicio
                exercicio={exercicio}
                numero={i + 1}
                feito={feitosHoje.includes(exercicio.id)}
                aoAbrir={() => navegar(`/exercicio/${exercicio.id}?fase=${faseAtual}`)}
              />
            </li>
          ))}
        </ul>
      </section>
    </div>
  )
}