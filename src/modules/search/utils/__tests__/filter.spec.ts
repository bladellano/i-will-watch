import { describe, expect, it } from 'vitest'
import { filterCollection, normalizeText } from '../filter'

const items = [
  { key: 'movie:1', title: 'Ação Máxima', originalTitle: 'Max Action' },
  { key: 'tv:2', title: 'Dark', originalTitle: null },
  { key: 'movie:3', title: 'O Irlandês', originalTitle: 'The Irishman' },
]
const providers = new Map([
  ['movie:1', new Set(['Netflix'])],
  ['tv:2', new Set(['Netflix', 'Max'])],
  ['movie:3', new Set(['Prime Video'])],
])

describe('filterCollection', () => {
  it('ignora acentos e caixa e busca também no título original', () => {
    expect(normalizeText('Ação')).toBe('acao')
    expect(filterCollection(items, { query: 'acao', provider: '' }, providers).map((i) => i.key)).toEqual(['movie:1'])
    expect(filterCollection(items, { query: 'irishman', provider: '' }, providers).map((i) => i.key)).toEqual(['movie:3'])
  })

  it('filtra por streaming e combina com a busca', () => {
    expect(filterCollection(items, { query: '', provider: 'Netflix' }, providers).map((i) => i.key)).toEqual(['movie:1', 'tv:2'])
    expect(filterCollection(items, { query: 'dark', provider: 'Netflix' }, providers).map((i) => i.key)).toEqual(['tv:2'])
    expect(filterCollection(items, { query: 'dark', provider: 'Prime Video' }, providers)).toEqual([])
  })
})
