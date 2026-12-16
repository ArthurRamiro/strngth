export function textoVolume(exercicio) {
  const quantidade = exercicio.repeticoes
    ? exercicio.repeticoes
    : `${exercicio.segurarSegundos} s`
  const lado = exercicio.porLado ? ' · cada lado' : ''
  return `${exercicio.series} × ${quantidade}${lado}`
}

export function estimarMinutos(lista) {
  const segundos = lista.reduce((total, exercicio) => {
    const execucao = exercicio.repeticoes ? 45 : exercicio.segurarSegundos
    const lados = exercicio.porLado ? 2 : 1
    const trabalho = exercicio.series * execucao * lados
    const descanso = (exercicio.series - 1) * exercicio.descansoSegundos
    const troca = 30
    return total + trabalho + descanso + troca
  }, 0)

  return Math.round(segundos / 60)
}