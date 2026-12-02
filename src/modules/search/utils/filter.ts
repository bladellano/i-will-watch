/** Remove acentos e caixa para comparar textos ("Ação" casa com "acao"). */
export function normalizeText(text: string): string {
  return text.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase().trim()
}

export const mediaKey = (mediaType: string, tmdbId: number) => `${mediaType}:${tmdbId}`

export interface SearchableItem {
  title: string
  originalTitle: string | null
  key: string
}

export interface CollectionFilters {
  query: string
  /** Nome do serviço de streaming; vazio = qualquer. */
  provider: string
}

/**
 * Aplica os filtros da coleção. Novos filtros entram aqui (uma condição a mais), sem mexer na tela.
 * `providersByKey` mapeia a chave da obra aos nomes dos serviços onde ela está.
 */
export function filterCollection<T extends SearchableItem>(
  items: T[],
  filters: CollectionFilters,
  providersByKey: Map<string, Set<string>>,
): T[] {
  const query = normalizeText(filters.query)
  return items.filter((item) => {
    if (filters.provider && !providersByKey.get(item.key)?.has(filters.provider)) return false
    if (query) {
      const haystack = normalizeText(`${item.title} ${item.originalTitle ?? ''}`)
      if (!haystack.includes(query)) return false
    }
    return true
  })
}
