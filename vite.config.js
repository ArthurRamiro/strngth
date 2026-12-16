import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'
import { VitePWA } from 'vite-plugin-pwa'

// https://vite.dev/config/
export default defineConfig({
  // O site fica em https://arthurramiro.github.io/treino-joelho/
  base: '/treino-joelho/',
  plugins: [
    react(),
    VitePWA({
      // Quando você publicar uma versão nova, o app se atualiza sozinho na próxima abertura
      registerType: 'autoUpdate',
      includeAssets: ['favicon.ico', 'apple-touch-icon-180x180.png', 'icone.svg'],
      manifest: {
        name: 'STRNGTH — Treino de joelho',
        short_name: 'STRNGTH',
        description: 'Treino em casa para fortalecer quadril e coxa, com animações dos exercícios.',
        lang: 'pt-BR',
        theme_color: '#0b0b0c',
        background_color: '#0b0b0c',
        display: 'standalone',
        orientation: 'portrait',
        icons: [
          { src: 'pwa-64x64.png', sizes: '64x64', type: 'image/png' },
          { src: 'pwa-192x192.png', sizes: '192x192', type: 'image/png' },
          { src: 'pwa-512x512.png', sizes: '512x512', type: 'image/png' },
          { src: 'maskable-icon-512x512.png', sizes: '512x512', type: 'image/png', purpose: 'maskable' },
        ],
      },
      workbox: {
        // Guarda no celular tudo que o app precisa para abrir sem internet
        globPatterns: ['**/*.{js,css,html,svg,png,ico,woff2}'],
      },
    }),
  ],
})