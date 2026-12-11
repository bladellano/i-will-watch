// Metadados das páginas públicas (SEO-501). Usados pela pré-renderização:
// ficam no HTML gerado no build, sem depender de JavaScript.
// Textos iniciais (SEO-503); a revisão final vem depois da fase de conteúdo.

import type { ReactiveHead } from '@unhead/vue'

export const SITE_ORIGIN = 'https://watchltr.top'
export const SITE_NAME = 'Watchltr'

export const publicPages = {
  landing: {
    path: '/',
    title: 'Watchltr: registre filmes e séries por captura de tela',
    description:
      'Transforme um print de filme ou série em registro organizado em segundos. Crie listas para assistir depois, com notas e onde assistir.',
  },
} as const

export type PublicPageKey = keyof typeof publicPages

/** Objeto de head (unhead) com title, description, canonical e Open Graph de uma página pública. */
export function publicHead(key: PublicPageKey): ReactiveHead {
  const page = publicPages[key]
  const url = new URL(page.path, SITE_ORIGIN).href

  return {
    title: page.title,
    link: [{ rel: 'canonical', href: url }],
    meta: [
      { name: 'description', content: page.description },
      { property: 'og:type', content: 'website' },
      { property: 'og:site_name', content: SITE_NAME },
      { property: 'og:locale', content: 'pt_BR' },
      { property: 'og:title', content: page.title },
      { property: 'og:description', content: page.description },
      { property: 'og:url', content: url },
      { name: 'twitter:card', content: 'summary' },
    ],
  }
}
