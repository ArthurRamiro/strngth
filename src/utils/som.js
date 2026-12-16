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

  // Três bipes curtos
  for (const atraso of [0, 0.22, 0.44]) {
    const oscilador = contexto.createOscillator()
    const volume = contexto.createGain()
    oscilador.type = 'sine'
    oscilador.frequency.value = 880
    volume.gain.setValueAtTime(0, inicio + atraso)
    volume.gain.linearRampToValueAtTime(0.35, inicio + atraso + 0.02)
    volume.gain.linearRampToValueAtTime(0, inicio + atraso + 0.16)
    oscilador.connect(volume).connect(contexto.destination)
    oscilador.start(inicio + atraso)
    oscilador.stop(inicio + atraso + 0.18)
  }
}