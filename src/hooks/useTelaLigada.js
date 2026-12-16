import { useEffect } from 'react'

// Impede a tela do celular de apagar enquanto você treina.
// Se o celular não tiver suporte, simplesmente não faz nada.
export function useTelaLigada() {
  useEffect(() => {
    let trava = null
    let ativo = true

    async function pedir() {
      try {
        if (!('wakeLock' in navigator) || document.visibilityState !== 'visible') return
        const nova = await navigator.wakeLock.request('screen')
        if (ativo) trava = nova
        else nova.release()
      } catch {
        // sem suporte, bateria fraca ou economia de energia ligada
      }
    }

    // Ao sair do app e voltar, o celular solta a trava: pedimos de novo
    function aoVoltar() {
      if (document.visibilityState === 'visible') pedir()
    }

    pedir()
    document.addEventListener('visibilitychange', aoVoltar)

    return () => {
      ativo = false
      document.removeEventListener('visibilitychange', aoVoltar)
      trava?.release()
    }
  }, [])
}