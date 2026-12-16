import { defineConfig, minimal2023Preset } from '@vite-pwa/assets-generator/config'

// Gera os ícones do app a partir de public/icone.svg, com fundo escuro (sem borda branca no iPhone)
export default defineConfig({
  preset: {
    ...minimal2023Preset,
    maskable: { ...minimal2023Preset.maskable, resizeOptions: { background: '#0b0b0c' } },
    apple: { ...minimal2023Preset.apple, resizeOptions: { background: '#0b0b0c' } },
  },
  images: ['public/icone.svg'],
})