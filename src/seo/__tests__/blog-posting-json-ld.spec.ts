import { describe, expect, it } from 'vitest'
import { blogPostingJsonLd } from '@/seo/structured-data'

describe('blogPostingJsonLd (SEO-704)', () => {
  it('declara título, datas, autoria e editora do guia', () => {
    const json = blogPostingJsonLd('guideWatchlist') as Record<string, unknown>
    expect(json['@type']).toBe('BlogPosting')
    expect(json.headline).toBe('O que é uma watchlist e como montar a sua')
    expect(json.url).toBe('https://watchltr.top/guias/o-que-e-watchlist')
    expect(json.datePublished).toBe('2026-12-11')
    expect(json.dateModified).toBe('2026-12-11')
    expect(json.author).toEqual({ '@type': 'Person', name: 'Caio Silva', url: 'https://watchltr.top/sobre' })
  })
})
