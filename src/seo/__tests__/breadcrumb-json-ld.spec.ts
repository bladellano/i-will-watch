import { describe, expect, it } from 'vitest'
import { breadcrumbJsonLd } from '@/seo/structured-data'

describe('breadcrumbJsonLd (SEO-702)', () => {
  it('gera BreadcrumbList com posição e URL absoluta na ordem da trilha', () => {
    const json = breadcrumbJsonLd([
      { name: 'Início', path: '/' },
      { name: 'Guias', path: '/guias' },
      { name: 'Como criar uma lista', path: '/guias/como-criar-lista-de-filmes-para-assistir' },
    ]) as { '@type': string; itemListElement: { position: number; name: string; item: string }[] }

    expect(json['@type']).toBe('BreadcrumbList')
    expect(json.itemListElement.map((i) => i.position)).toEqual([1, 2, 3])
    expect(json.itemListElement.map((i) => i.name)).toEqual(['Início', 'Guias', 'Como criar uma lista'])
    expect(json.itemListElement[0].item).toBe('https://watchltr.top/')
    expect(json.itemListElement[2].item).toBe('https://watchltr.top/guias/como-criar-lista-de-filmes-para-assistir')
  })
})
