// Datas no formato "2026-12-16" usando o fuso do celular (e não o UTC)

export function paraISO(data) {
  const ano = data.getFullYear()
  const mes = String(data.getMonth() + 1).padStart(2, '0')
  const dia = String(data.getDate()).padStart(2, '0')
  return `${ano}-${mes}-${dia}`
}

export function hojeISO() {
  return paraISO(new Date())
}

function deISO(iso) {
  const [ano, mes, dia] = iso.split('-').map(Number)
  return new Date(ano, mes - 1, dia)
}

// Segunda = 0 ... domingo = 6
export function indiceDiaSemana(data) {
  return (data.getDay() + 6) % 7
}

// As 7 datas da semana atual, de segunda a domingo
export function diasDaSemanaAtual() {
  const hoje = new Date()
  const segunda = new Date(hoje.getFullYear(), hoje.getMonth(), hoje.getDate() - indiceDiaSemana(hoje))
  return Array.from({ length: 7 }, (_, i) =>
    paraISO(new Date(segunda.getFullYear(), segunda.getMonth(), segunda.getDate() + i)),
  )
}

export function diasEntre(isoInicio, isoFim) {
  return Math.round((deISO(isoFim) - deISO(isoInicio)) / 86_400_000)
}