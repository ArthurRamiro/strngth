import { HashRouter, Route, Routes } from 'react-router'
import Inicio from './pages/Inicio'
import Exercicio from './pages/Exercicio'

function App() {
  return (
    <HashRouter>
      <Routes>
        <Route path="/" element={<Inicio />} />
        <Route path="/exercicio/:id" element={<Exercicio />} />
      </Routes>
    </HashRouter>
  )
}

export default App