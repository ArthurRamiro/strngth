// Bipe de aviso quando o cronômetro termina.
// O iPhone não tem vibração para sites, então o som é o aviso principal lá.
// O iPhone só libera o som depois de um toque na tela: por isso prepararSom()
// é chamado nos botões (iniciar cronômetro, concluir série).

let contexto = null

export function prepararSom() {
  try {
    const Audio = window.AudioContext || window.webkitAudioContext
    if (!Audio) return
    contexto ??= new Audio()
    if (contexto.state === 'suspended') contexto.resume()
  } catch {
    // sem suporte a som
  }
}

export function tocarAlerta() {
  if (!contexto) return
  const inicio = contexto.currentTime

  // Compressor: deixa o som alto sem distorcer no alto-falante do celular
  const compressor = contexto.createDynamicsCompressor()
  compressor.threshold.value = -10
  compressor.ratio.value = 12
  compressor.connect(contexto.destination)

  // Três bipes curtos e um longo no final:
  const bipes = [
    { atraso: 0, duracao: 0.15 },
    { atraso: 0.3, duracao: 0.15 },
    { atraso: 0.6, duracao: 0.15 },
    { atraso: 0.9, duracao: 0.5 },
  ]

  for (const { atraso, duracao } of bipes) {
    const oscilador = contexto.createOscillator()
    const volume = contexto.createGain()
    const comeco = inicio + atraso
    const fim = comeco + duracao

    oscilador.type = 'square'
    oscilador.frequency.value = 1800
    volume.gain.setValueAtTime(0, comeco)
    volume.gain.linearRampToValueAtTime(0.8, comeco + 0.01)
    volume.gain.setValueAtTime(0.8, fim - 0.02)
    volume.gain.linearRampToValueAtTime(0, fim)

    oscilador.connect(volume).connect(compressor)
    oscilador.start(comeco)
    oscilador.stop(fim + 0.01)
  }
}