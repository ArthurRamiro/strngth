import { HashRouter, Route, Routes } from 'react-router'
import DadosProvider from './context/DadosProvider'
import Inicio from './pages/Inicio'
import Exercicio from './pages/Exercicio'
import Conclusao from './pages/Conclusao'
import Ajustes from './pages/Ajustes'

function App() {
  return (
    <DadosProvider>
      <HashRouter>
        <Routes>
          <Route path="/" element={<Inicio />} />
          <Route path="/exercicio/:id" element={<Exercicio />} />
          <Route path="/concluido/:fase" element={<Conclusao />} />
          <Route path="/ajustes" element={<Ajustes />} />
        </Routes>
      </HashRouter>
    </DadosProvider>
  )
}

export default App