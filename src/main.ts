import './assets/main.css'

import { ViteSSG } from 'vite-ssg'
import { createPinia } from 'pinia'

import App from './App.vue'
import { routes } from './router/routes'
import { installRouterGuards } from './router/guards'

// Pré-renderiza as páginas públicas no build (SEO-206). Em produção e no navegador
// o comportamento é o mesmo de antes: o app é hidratado sobre o HTML gerado.
export const createApp = ViteSSG(App, { routes }, ({ app, router }) => {
  app.use(createPinia())
  installRouterGuards(router)
})
