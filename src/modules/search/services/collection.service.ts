import { requestError } from '@/services/network'
import { supabase } from '@/services/supabase/client'
import { DISPLAY_REGION, STREAMING_ACCESS } from '@/modules/media/services/watch-providers.service'
import type { MediaType, WatchStatus } from '@/modules/media/types'

/** Uma obra da coleção do membro (primeira lista em que aparece). */
export interface CollectionItem {
  id: string
  listId: string
  listName: string
  status: WatchStatus
  tmdbId: number
  mediaType: MediaType
  title: string
  originalTitle: string | null
  releaseDate: string | null
  posterPath: string | null
}

interface RawRow {
  id: string
  list_id: string
  status: WatchStatus
  lists: { name: string } | null
  media: {
    tmdb_id: number
    media_type: MediaType
    title: string
    original_title: string | null
    release_date: string | null
    poster_path: string | null
  } | null
}

/** Todas as obras do membro, sem repetir a mesma obra que esteja em mais de uma lista. A RLS limita ao dono. */
export async function fetchCollection(): Promise<CollectionItem[]> {
  const { data, error } = await supabase
    .from('list_media')
    .select(
      'id, list_id, status, lists!inner(name), media:media_id(tmdb_id, media_type, title, original_title, release_date, poster_path)',
    )
    .order('added_at', { ascending: false })
    .limit(2000)
  if (error) throw requestError('Não foi possível carregar suas obras.')

  const seen = new Set<string>()
  const items: CollectionItem[] = []
  for (const row of (data ?? []) as unknown as RawRow[]) {
    if (!row.media || !row.lists) continue
    const key = `${row.media.media_type}:${row.media.tmdb_id}`
    if (seen.has(key)) continue
    seen.add(key)
    items.push({
      id: row.id,
      listId: row.list_id,
      listName: row.lists.name,
      status: row.status,
      tmdbId: row.media.tmdb_id,
      mediaType: row.media.media_type,
      title: row.media.title,
      originalTitle: row.media.original_title,
      releaseDate: row.media.release_date,
      posterPath: row.media.poster_path,
    })
  }
  return items
}

export interface ProviderCache {
  /** Chaves (tipo:tmdb) das obras que já foram consultadas na Watchmode (mesmo sem nenhum serviço). */
  looked: Set<string>
  /** Serviços de streaming (assinatura/gratuito, país exibido) por obra. */
  providers: Map<string, Set<string>>
}

/** Lê somente o cache do banco: não consome créditos da Watchmode. */
export async function fetchProviderCache(tmdbIds: number[]): Promise<ProviderCache> {
  const cache: ProviderCache = { looked: new Set(), providers: new Map() }
  if (tmdbIds.length === 0) return cache

  const [lookups, providers] = await Promise.all([
    supabase.from('media_watch_lookups').select('tmdb_id, media_type').in('tmdb_id', tmdbIds).limit(5000),
    supabase
      .from('media_watch_providers')
      .select('tmdb_id, media_type, provider_name')
      .in('tmdb_id', tmdbIds)
      .eq('region', DISPLAY_REGION)
      .in('access_type', STREAMING_ACCESS)
      .limit(10000),
  ])
  if (lookups.error || providers.error) throw requestError('Não foi possível carregar onde assistir.')

  for (const row of lookups.data ?? []) cache.looked.add(`${row.media_type}:${row.tmdb_id}`)
  for (const row of providers.data ?? []) {
    const key = `${row.media_type}:${row.tmdb_id}`
    const set = cache.providers.get(key) ?? new Set<string>()
    set.add(row.provider_name as string)
    cache.providers.set(key, set)
  }
  return cache
}
