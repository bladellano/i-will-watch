import type { Router } from 'vue-router'

const titles: Record<string, string> = {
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

/**
 * Guards de navegação e título. O store de autenticação é importado sob demanda,
 * só para rotas privadas ou de visitante: a pré-renderização das páginas públicas
 * não carrega o Supabase (SEO-206).
 */
export function installRouterGuards(router: Router): void {
  router.beforeEach(async (to) => {
    if (!to.meta.requiresAuth && !to.meta.guestOnly) return

    const { useAuthStore } = await import('@/modules/auth/stores/auth.store')
    const auth = useAuthStore()
    await auth.init()

    if (to.meta.requiresAuth && !auth.isAuthenticated) {
      return { name: 'login', query: { redirect: to.fullPath } }
    }
    if (to.meta.guestOnly && auth.isAuthenticated) {
      return { name: 'home' }
    }
  })

  router.afterEach((to) => {
    // Páginas públicas definem o título pelo head pré-renderizado (SEO-501).
    if (to.meta.seoManaged) return
    // No build de pré-renderização não há document; o título é gravado no HTML gerado.
    if (typeof document === 'undefined') return
    const page = titles[String(to.name)]
    document.title = page ? `${page} · Minha lista de filmes e séries` : 'Minha lista de filmes e séries'
  })
}
