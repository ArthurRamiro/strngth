import { exercicios } from './data/exercicios'

function App() {
  return (
    <main>
      <h1>Treino Joelho</h1>
      <p>Total de exercícios: {exercicios.length}</p>
      <ul>
        {exercicios.map((exercicio) => (
          <li key={exercicio.id}>
            Fase {exercicio.fase} — {exercicio.nome}
          </li>
        ))}
      </ul>
    </main>
  )
}

export default App