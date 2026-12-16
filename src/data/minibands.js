// cor = cor real da faixa | corDesenho = cor usada na animação (a preta precisa ficar visível no fundo escuro)
export const intensidadesMiniband = [
  { id: 'extra-leve', nome: 'Extra leve', corNome: 'amarela', cor: '#ffd23f', corDesenho: '#ffd23f' },
  { id: 'leve', nome: 'Leve', corNome: 'verde', cor: '#3ecf6e', corDesenho: '#3ecf6e' },
  { id: 'media', nome: 'Média', corNome: 'roxa', cor: '#9b6bff', corDesenho: '#a77dff' },
  { id: 'forte', nome: 'Forte', corNome: 'cinza', cor: '#9a9aa3', corDesenho: '#b4b4bc' },
  { id: 'extra-forte', nome: 'Extra forte', corNome: 'preta', cor: '#111113', corDesenho: '#6a6a74' },
]

export function buscarIntensidade(id) {
  return intensidadesMiniband.find((i) => i.id === id) ?? intensidadesMiniband[0]
}