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

/** Pessoa responsável pelo projeto, para a página Sobre (SEO-701). sameAs só com o perfil pessoal verificado. */
export function personJsonLd(): Record<string, unknown> {
  return {
    '@context': 'https://schema.org',
    '@type': 'Person',
    name: 'Caio Silva',
    url: `${SITE_ORIGIN}/sobre`,
    sameAs: ['https://www.instagram.com/_caiodellano_/'],
  }
}
