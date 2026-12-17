// Dados estruturados do site (SEO-701). Só declara o que existe de verdade:
// não há SearchAction (busca pública) nem avaliações.

import type { ReactiveHead } from '@unhead/vue'
import { publicHead, publicPages, SITE_NAME, SITE_ORIGIN, type PublicPageKey } from '@/seo/public-meta'

export function websiteJsonLd(): Record<string, unknown> {
  return {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    name: SITE_NAME,
    url: `${SITE_ORIGIN}/`,
    inLanguage: 'pt-BR',
  }
}

/**
 * Aplicação web (SEO-703). Só declara o que existe: plano gratuito (price 0) e sistemas em que o app
 * roda como PWA. Sem aggregateRating nem review, porque não há avaliações reais verificáveis.
 */
export function webApplicationJsonLd(): Record<string, unknown> {
  return {
    '@context': 'https://schema.org',
    '@type': 'WebApplication',
    name: SITE_NAME,
    url: `${SITE_ORIGIN}/`,
    description: 'Registre filmes e séries por captura de tela e organize suas listas para assistir depois.',
    applicationCategory: 'EntertainmentApplication',
    operatingSystem: 'Web, Android, iOS',
    inLanguage: 'pt-BR',
    offers: { '@type': 'Offer', price: '0', priceCurrency: 'BRL' },
  }
}

/** Pessoa responsável pelo projeto, para a página Sobre (SEO-701). sameAs só com o perfil pessoal verificado. */
export function personJsonLd(): Record<string, unknown> {
  return {
    '@context': 'https://schema.org',
    '@type': 'Person',
    name: 'Caio Silva',
    url: `${SITE_ORIGIN}/sobre`,
    sameAs: ['https://www.instagram.com/_caiodellano_/', 'https://cdnssystems.com.br/'],
  }
}

/**
 * Organização do Watchltr (SEO-701). Sem sameAs: a marca ainda não tem perfil próprio; os perfis
 * do autor ficam no bloco Person.
 */
export function organizationJsonLd(): Record<string, unknown> {
  return {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: SITE_NAME,
    url: `${SITE_ORIGIN}/`,
    logo: `${SITE_ORIGIN}/pwa-512x512.png`,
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

/**
 * Datas e autoria dos guias (SEO-704). dateModified é a data da última revisão real do texto:
 * alterar esse valor só quando o conteúdo mudar de fato.
 */
const GUIDE_DATES = { datePublished: '2026-12-11', dateModified: '2026-12-11' } as const

export function blogPostingJsonLd(key: Extract<PublicPageKey, `guide${string}`>): Record<string, unknown> {
  const page = publicPages[key]
  const url = new URL(page.path, SITE_ORIGIN).href
  return {
    '@context': 'https://schema.org',
    '@type': 'BlogPosting',
    headline: page.title.replace(/ · Watchltr$/, ''),
    description: page.description,
    url,
    mainEntityOfPage: url,
    inLanguage: 'pt-BR',
    ...GUIDE_DATES,
    author: { '@type': 'Person', name: 'Caio Silva', url: `${SITE_ORIGIN}/sobre` },
    publisher: { '@type': 'Organization', name: SITE_NAME, url: `${SITE_ORIGIN}/`, logo: `${SITE_ORIGIN}/pwa-512x512.png` },
  }
}

/** Cabeçalho de um guia: metadados da página mais o BlogPosting (SEO-704). */
export function guideHead(key: Extract<PublicPageKey, `guide${string}`>): ReactiveHead {
  return {
    ...publicHead(key),
    script: [{ type: 'application/ld+json' as const, innerHTML: JSON.stringify(blogPostingJsonLd(key)) }],
  }
}
