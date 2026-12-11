// Dados estruturados do site (SEO-701). Só declara o que existe de verdade:
// não há SearchAction (busca pública) nem avaliações.

import { SITE_NAME, SITE_ORIGIN } from '@/seo/public-meta'

export function websiteJsonLd(): Record<string, unknown> {
  return {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    name: SITE_NAME,
    url: `${SITE_ORIGIN}/`,
    inLanguage: 'pt-BR',
  }
}
