import { fileURLToPath, URL } from 'node:url'

import { defineConfig } from 'vite'
// Tipos do ssgOptions (augmentação de UserConfig do vite-ssg).
import type {} from 'vite-ssg/node'
import vue from '@vitejs/plugin-vue'
import vueDevTools from 'vite-plugin-vue-devtools'
import tailwindcss from '@tailwindcss/vite'
import { VitePWA } from 'vite-plugin-pwa'

// https://vite.dev/config/
export default defineConfig({
  // SEO-206: só a home é pré-renderizada por enquanto. /entrar e /criar-conta
  // e as rotas /app/* dependem de autenticação e ficam como SPA.
  ssgOptions: {
    includedRoutes: () => ['/', '/funcionalidades', '/funcionalidades/captura-por-print', '/como-funciona', '/por-que-usar-uma-watchlist', '/sobre', '/contato', '/privacidade', '/termos', '/perguntas-frequentes', '/guias', '/guias/o-que-e-watchlist', '/guias/como-criar-lista-de-filmes-para-assistir', '/guias/como-organizar-indicacoes-de-filmes-e-series', '/guias/o-que-assistir-hoje-como-escolher', '/guias/lista-de-series-para-assistir-como-acompanhar-temporadas', '/guias/como-registrar-filme-ou-serie-a-partir-de-print', '/guias/como-descobrir-nome-de-filme-ou-serie-pela-cena', '/guias/como-acompanhar-series-em-andamento', '/guias/watchltr-e-letterboxd-qual-usar-para-organizar-filmes-e-series', '/guias/como-organizar-filmes-e-series-com-amigos'],
  },
  plugins: [
    vue(),
    vueDevTools(),
    tailwindcss(),
    VitePWA({
      registerType: 'prompt',
      includeAssets: ['favicon.ico', 'favicon.svg', 'apple-touch-icon-180x180.png'],
      manifest: {
        name: 'Watchltr',
        short_name: 'Watchltr',
        description: 'Transforme um print de filme ou série em registro organizado em segundos e organize suas listas para assistir depois.',
        lang: 'pt-BR',
        start_url: '/app',
        scope: '/',
        display: 'standalone',
        theme_color: '#020617',
        background_color: '#020617',
        icons: [
          { src: 'pwa-64x64.png', sizes: '64x64', type: 'image/png' },
          { src: 'pwa-192x192.png', sizes: '192x192', type: 'image/png' },
          { src: 'pwa-512x512.png', sizes: '512x512', type: 'image/png' },
          { src: 'maskable-icon-512x512.png', sizes: '512x512', type: 'image/png', purpose: 'maskable' },
        ],
      },
      workbox: {
        globPatterns: ['**/*.{js,css,html,svg,png,ico,webmanifest}'],
        cleanupOutdatedCaches: true,
        navigateFallback: 'index.html',
      },
      devOptions: { enabled: false },
    }),
  ],
  resolve: {
    alias: {
      '@': fileURLToPath(new URL('./src', import.meta.url)),
    },
  },
  server: {
    port: 5173,
  },
})
