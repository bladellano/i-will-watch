import { describe, expect, it } from 'vitest'
import { organizationJsonLd, personJsonLd, webApplicationJsonLd, websiteJsonLd } from '@/seo/structured-data'

describe('websiteJsonLd', () => {
  const serialized = JSON.stringify(websiteJsonLd())

  it('gera JSON válido com o tipo WebSite e o idioma pt-BR', () => {
    const data = JSON.parse(serialized)
    expect(data['@type']).toBe('WebSite')
    expect(data.name).toBe('Watchltr')
    expect(data.url).toBe('https://watchltr.top/')
    expect(data.inLanguage).toBe('pt-BR')
  })

  it('não declara busca pública nem avaliações', () => {
    expect(serialized).not.toContain('SearchAction')
    expect(serialized).not.toContain('aggregateRating')
    expect(serialized).not.toContain('Review')
  })
})

describe('personJsonLd', () => {
  it('declara a pessoa responsável com perfil real em sameAs', () => {
    const data = JSON.parse(JSON.stringify(personJsonLd()))
    expect(data['@type']).toBe('Person')
    expect(data.name).toBe('Caio Silva')
    expect(data.sameAs).toEqual(['https://www.instagram.com/_caiodellano_/', 'https://cdnssystems.com.br/'])
  })
})

describe('organizationJsonLd', () => {
  it('declara a organização com nome, URL e logo, sem sameAs', () => {
    const data = JSON.parse(JSON.stringify(organizationJsonLd()))
    expect(data['@type']).toBe('Organization')
    expect(data.name).toBe('Watchltr')
    expect(data.url).toBe('https://watchltr.top/')
    expect(data.logo).toBe('https://watchltr.top/pwa-512x512.png')
    expect(data).not.toHaveProperty('sameAs')
  })
})

describe('webApplicationJsonLd', () => {
  const serialized = JSON.stringify(webApplicationJsonLd())

  it('declara a aplicação gratuita com os campos obrigatórios', () => {
    const data = JSON.parse(serialized)
    expect(data['@type']).toBe('WebApplication')
    expect(data.name).toBe('Watchltr')
    expect(data.applicationCategory).toBe('EntertainmentApplication')
    expect(data.operatingSystem).toBe('Web, Android, iOS')
    expect(data.offers).toEqual({ '@type': 'Offer', price: '0', priceCurrency: 'BRL' })
  })

  it('não declara avaliações nem busca pública', () => {
    expect(serialized).not.toContain('aggregateRating')
    expect(serialized).not.toContain('review')
    expect(serialized).not.toContain('SearchAction')
  })
})
