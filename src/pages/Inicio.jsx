import { useState } from 'react'
import { useNavigate } from 'react-router'
import { fases, exercicios } from '../data/exercicios'
import { estimarMinutos } from '../utils/treino'
import Cabecalho from '../components/Cabecalho'
import CartaoTreinoHoje from '../components/CartaoTreinoHoje'
import SemanaBolinhas from '../components/SemanaBolinhas'
import SeletorFase from '../components/SeletorFase'
import CartaoExercicio from '../components/CartaoExercicio'
import styles from './Inicio.module.css'

export default function Inicio() {
  const navegar = useNavigate()
  const [faseAtual, setFaseAtual] = useState(1)
  const fase = fases.find((f) => f.id === faseAtual)
  const lista = exercicios.filter((e) => e.fase === faseAtual)

  const metaSemanal = 3
  const diasFeitos = [] // no Passo 6 isso vai vir do histórico salvo

  return (
    <div className={styles.pagina}>
      <Cabecalho />

      <CartaoTreinoHoje
        faseNome={fase.nome}
        quantidade={lista.length}
        minutos={estimarMinutos(lista)}
        feitosSemana={diasFeitos.length}
        metaSemanal={metaSemanal}
        aoComecar={() => navegar(`/exercicio/${lista[0].id}`)}
      />

      <SemanaBolinhas diasFeitos={diasFeitos} />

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
                aoAbrir={() => navegar(`/exercicio/${exercicio.id}`)}
              />
            </li>
          ))}
        </ul>
      </section>
    </div>
  )
}