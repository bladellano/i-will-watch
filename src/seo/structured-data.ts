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

/** Item da trilha de migalhas: nome visível e caminho absoluto da página (SEO-702). */
export interface BreadcrumbEntry {
  name: string
  path: string
}

/**
 * BreadcrumbList gerado do mesmo dado das migalhas visíveis (SEO-702). Cada item tem a URL
 * da página, na ordem da trilha, para que o marcado nunca diga mais do que aparece na tela.
 */
export function breadcrumbJsonLd(entries: BreadcrumbEntry[]): Record<string, unknown> {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: entries.map((entry, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: entry.name,
      item: new URL(entry.path, SITE_ORIGIN).href,
    })),
  }
}
