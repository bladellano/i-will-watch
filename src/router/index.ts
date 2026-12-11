import { createRouter, createWebHistory, type RouteLocationGeneric } from 'vue-router'
import { useAuthStore } from '@/modules/auth/stores/auth.store'
import { signupEnabled } from '@/config/signup'

/** Redireciona um caminho antigo para o mesmo caminho dentro de /app, preservando parâmetros e query. */
const toApp = (to: RouteLocationGeneric) => ({ path: `/app${to.path}`, query: to.query })

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    // Camada pública (indexável): home com proposta de valor.
    { path: '/', name: 'landing', component: () => import('@/pages/PublicHomePage.vue') },

    // Camada privada, sob /app.
    { path: '/app', name: 'home', component: () => import('@/pages/HomePage.vue'), meta: { requiresAuth: true } },
    { path: '/app/adicionar', name: 'add-media', component: () => import('@/pages/AddMediaPage.vue'), meta: { requiresAuth: true } },
    { path: '/app/listas/:listaId', name: 'list', component: () => import('@/pages/ListPage.vue'), meta: { requiresAuth: true } },
    {
      path: '/app/listas/:listaId/obras/:vinculoId',
      name: 'list-item',
      component: () => import('@/pages/MediaDetailPage.vue'),
      meta: { requiresAuth: true },
    },
    { path: '/app/perfil', name: 'profile', component: () => import('@/pages/ProfilePage.vue'), meta: { requiresAuth: true } },
    { path: '/app/capturar', name: 'capture-new', component: () => import('@/pages/CapturePage.vue'), meta: { requiresAuth: true } },
    { path: '/app/capturas/:id', name: 'capture', component: () => import('@/pages/CaptureDetailPage.vue'), meta: { requiresAuth: true } },

    // Entrada e cadastro.
    { path: '/entrar', name: 'login', component: () => import('@/pages/LoginPage.vue'), meta: { guestOnly: true } },
    {
      path: '/criar-conta',
      name: 'register',
      component: () => import('@/pages/RegisterPage.vue'),
      meta: { guestOnly: true },
      beforeEnter: () => (signupEnabled ? true : { name: 'login' }),
    },

    // Compatibilidade com links antigos (favoritos e PWA já instalado).
    { path: '/login', redirect: (to) => ({ path: '/entrar', query: to.query }) },
    { path: '/cadastro', redirect: (to) => ({ path: '/criar-conta', query: to.query }) },
    { path: '/adicionar', redirect: toApp },
    { path: '/perfil', redirect: toApp },
    { path: '/capturar', redirect: toApp },
    { path: '/capturas/:id', redirect: toApp },
    { path: '/listas/:listaId', redirect: toApp },
    { path: '/listas/:listaId/obras/:vinculoId', redirect: toApp },

    // Caminho inexistente: página 404 (não redireciona para a home).
    { path: '/:pathMatch(.*)*', name: 'not-found', component: () => import('@/pages/NotFoundPage.vue') },
  ],
})

router.beforeEach(async (to) => {
  // Rotas públicas (home e 404) não inicializam a autenticação: assim o build
  // de pré-renderização não carrega o Supabase (SEO-206). A home verifica a
  // sessão depois de montar no navegador.
  if (!to.meta.requiresAuth && !to.meta.guestOnly) return

  const auth = useAuthStore()
  await auth.init()

  if (to.meta.requiresAuth && !auth.isAuthenticated) {
    return { name: 'login', query: { redirect: to.fullPath } }
  }
  if (to.meta.guestOnly && auth.isAuthenticated) {
    return { name: 'home' }
  }
})

const titles: Record<string, string> = {
  landing: 'Organize filmes e séries',
  home: 'Suas listas',
  'add-media': 'Adicionar filme ou série',
  list: 'Lista',
  'list-item': 'Detalhes da obra',
  'capture-new': 'Nova captura',
  capture: 'Captura',
  profile: 'Meu perfil',
  login: 'Entrar',
  register: 'Criar conta',
  'not-found': 'Página não encontrada',
}

router.afterEach((to) => {
  const page = titles[String(to.name)]
  document.title = page ? `${page} · Minha lista de filmes e séries` : 'Minha lista de filmes e séries'
})

export default router
