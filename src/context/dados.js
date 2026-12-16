import { createContext, useContext } from 'react'

export const DadosContext = createContext(null)

// Qualquer tela pode chamar useDados() para ler e salvar o histórico e as preferências
export function useDados() {
  return useContext(DadosContext)
}