import type { RouteLocationGeneric, RouteRecordRaw } from 'vue-router'
import { signupEnabled } from '@/config/signup'

/** Redireciona um caminho antigo para o mesmo caminho dentro de /app, preservando parâmetros e query. */
const toApp = (to: RouteLocationGeneric) => ({ path: `/app${to.path}`, query: to.query })

/**
 * Fonte única das rotas da aplicação. Não importa autenticação nem Supabase,
 * para poder ser usada também na pré-renderização das páginas públicas (SEO-206).
 */
export const routes: RouteRecordRaw[] = [
  // Camada pública (indexável): home com proposta de valor.
  { path: '/', name: 'landing', component: () => import('@/pages/PublicHomePage.vue'), meta: { seoManaged: true } },

  // Páginas institucionais (SEO-602), públicas e indexáveis.
  { path: '/sobre', name: 'about', component: () => import('@/pages/institutional/SobrePage.vue'), meta: { seoManaged: true } },
  { path: '/contato', name: 'contact', component: () => import('@/pages/institutional/ContatoPage.vue'), meta: { seoManaged: true } },
  { path: '/privacidade', name: 'privacy', component: () => import('@/pages/institutional/PrivacidadePage.vue'), meta: { seoManaged: true } },
  { path: '/termos', name: 'terms', component: () => import('@/pages/institutional/TermosPage.vue'), meta: { seoManaged: true } },

  { path: '/perguntas-frequentes', name: 'faq', component: () => import('@/pages/institutional/PerguntasFrequentesPage.vue'), meta: { seoManaged: true } },
  { path: '/funcionalidades', name: 'features', component: () => import('@/pages/features/FuncionalidadesPage.vue'), meta: { seoManaged: true } },
  { path: '/funcionalidades/captura-por-print', name: 'feature-captura-print', component: () => import('@/pages/features/CapturaPorPrintPage.vue'), meta: { seoManaged: true } },
  { path: '/como-funciona', name: 'how-it-works', component: () => import('@/pages/features/ComoFuncionaPage.vue'), meta: { seoManaged: true } },
  { path: '/por-que-usar-uma-watchlist', name: 'why-watchlist', component: () => import('@/pages/features/PorQueUsarWatchlistPage.vue'), meta: { seoManaged: true } },
  { path: '/guias', name: 'guides', component: () => import('@/pages/institutional/GuiasPage.vue'), meta: { seoManaged: true } },
  { path: '/guias/o-que-e-watchlist', name: 'guide-watchlist', component: () => import('@/pages/guides/GuiaWatchlistPage.vue'), meta: { seoManaged: true } },
  { path: '/guias/como-criar-lista-de-filmes-para-assistir', name: 'guide-criar-lista', component: () => import('@/pages/guides/GuiaCriarListaPage.vue'), meta: { seoManaged: true } },
  { path: '/guias/como-organizar-indicacoes-de-filmes-e-series', name: 'guide-organizar-indicacoes', component: () => import('@/pages/guides/GuiaOrganizarIndicacoesPage.vue'), meta: { seoManaged: true } },
  { path: '/guias/o-que-assistir-hoje-como-escolher', name: 'guide-o-que-assistir', component: () => import('@/pages/guides/GuiaOQueAssistirPage.vue'), meta: { seoManaged: true } },
  { path: '/guias/lista-de-series-para-assistir-como-acompanhar-temporadas', name: 'guide-lista-series', component: () => import('@/pages/guides/GuiaListaSeriesPage.vue'), meta: { seoManaged: true } },
  { path: '/guias/como-registrar-filme-ou-serie-a-partir-de-print', name: 'guide-registrar-print', component: () => import('@/pages/guides/GuiaRegistrarPrintPage.vue'), meta: { seoManaged: true } },
  { path: '/guias/como-descobrir-nome-de-filme-ou-serie-pela-cena', name: 'guide-descobrir-nome', component: () => import('@/pages/guides/GuiaDescobrirNomePage.vue'), meta: { seoManaged: true } },
  { path: '/guias/como-acompanhar-series-em-andamento', name: 'guide-acompanhar-series', component: () => import('@/pages/guides/GuiaAcompanharSeriesPage.vue'), meta: { seoManaged: true } },
  { path: '/guias/watchltr-e-letterboxd-qual-usar-para-organizar-filmes-e-series', name: 'guide-comparacao-letterboxd', component: () => import('@/pages/guides/GuiaComparacaoLetterboxdPage.vue'), meta: { seoManaged: true } },
  { path: '/guias/como-organizar-filmes-e-series-com-amigos', name: 'guide-listas-compartilhadas', component: () => import('@/pages/guides/GuiaListasCompartilhadasPage.vue'), meta: { seoManaged: true } },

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
]
