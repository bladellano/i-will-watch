// Fonte única das URLs públicas indexáveis (SEO-304).
// Usada pelo sitemap.xml. Inclua aqui só rotas públicas canónicas.
// Fora da lista: /app/*, /entrar, /criar-conta (noindex) e a página 404.
//
// lastmod deve ser a data da última alteração real do conteúdo da página,
// nunca a data do build. Atualize manualmente quando o conteúdo mudar.

export const SITE_ORIGIN = 'https://watchltr.top'

export const PUBLIC_ROUTES = [
  { path: '/', lastmod: '2026-12-11' },
  { path: '/sobre', lastmod: '2026-12-11' },
  { path: '/contato', lastmod: '2026-12-11' },
  { path: '/privacidade', lastmod: '2026-12-11' },
  { path: '/termos', lastmod: '2026-12-11' },
  { path: '/perguntas-frequentes', lastmod: '2026-12-11' },
  { path: '/guias', lastmod: '2026-12-11' },
  { path: '/guias/o-que-e-watchlist', lastmod: '2026-12-11' },
  { path: '/guias/como-criar-lista-de-filmes-para-assistir', lastmod: '2026-12-11' },
  { path: '/guias/como-organizar-indicacoes-de-filmes-e-series', lastmod: '2026-12-11' },
]
