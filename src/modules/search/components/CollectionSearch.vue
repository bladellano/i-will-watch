<script setup lang="ts">
import { computed, onMounted, ref } from 'vue'
import { RouterLink } from 'vue-router'
import { Film, Loader2, Search, Tv, X } from 'lucide-vue-next'
import { fetchCollection, fetchProviderCache, type CollectionItem } from '../services/collection.service'
import { filterCollection, mediaKey } from '../utils/filter'
import {
  DISPLAY_REGION,
  fetchWatchProviders,
  STREAMING_ACCESS,
} from '@/modules/media/services/watch-providers.service'
import { posterUrl, releaseYear } from '@/modules/media/services/media.service'
import { MEDIA_TYPE_LABELS, WATCH_STATUS_LABELS } from '@/modules/media/types'
import { statusBadgeClass } from '@/modules/media/utils/status-style'

/** Créditos médios da Watchmode por obra nova (busca do ID + fontes). */
const CREDITS_PER_TITLE = 2
const MAX_RESULTS = 30

const items = ref<CollectionItem[]>([])
const looked = ref(new Set<string>())
const providersByKey = ref(new Map<string, Set<string>>())
const loading = ref(true)
const loadError = ref('')

const query = ref('')
const provider = ref('')

const confirming = ref(false)
const syncing = ref(false)
const syncDone = ref(0)
const syncFailed = ref(false)
let cancelSync = false

const keyOf = (item: CollectionItem) => mediaKey(item.mediaType, item.tmdbId)
const searchable = computed(() =>
  items.value.map((item) => ({ item, title: item.title, originalTitle: item.originalTitle, key: keyOf(item) })),
)
const pending = computed(() => items.value.filter((item) => !looked.value.has(keyOf(item))))

/** Serviços disponíveis para filtrar, do que tem mais obras para o que tem menos. */
const providerOptions = computed(() => {
  const counts = new Map<string, number>()
  for (const names of providersByKey.value.values()) for (const name of names) counts.set(name, (counts.get(name) ?? 0) + 1)
  return [...counts.entries()].sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0])).map(([name, count]) => ({ name, count }))
})

const active = computed(() => query.value.trim() !== '' || provider.value !== '')
const results = computed(() =>
  active.value
    ? filterCollection(searchable.value, { query: query.value, provider: provider.value }, providersByKey.value)
    : [],
)
const visible = computed(() => results.value.slice(0, MAX_RESULTS))

function clearFilters() {
  query.value = ''
  provider.value = ''
}

async function load() {
  loading.value = true
  loadError.value = ''
  try {
    items.value = await fetchCollection()
    const cache = await fetchProviderCache([...new Set(items.value.map((i) => i.tmdbId))])
    looked.value = cache.looked
    providersByKey.value = cache.providers
  } catch (e) {
    loadError.value = e instanceof Error ? e.message : 'Erro inesperado.'
  } finally {
    loading.value = false
  }
}

/** Consulta a Watchmode (via função, com cache de 30 dias) só das obras ainda sem dados, uma por vez. */
async function syncPending() {
  confirming.value = false
  syncing.value = true
  syncFailed.value = false
  syncDone.value = 0
  cancelSync = false
  for (const item of [...pending.value]) {
    if (cancelSync) break
    try {
      const response = await fetchWatchProviders(item.tmdbId, item.mediaType)
      const key = keyOf(item)
      const names = new Set(
        response.providers
          .filter((p) => p.region === DISPLAY_REGION && STREAMING_ACCESS.includes(p.access_type))
          .map((p) => p.provider_name),
      )
      looked.value = new Set(looked.value).add(key)
      if (names.size > 0) providersByKey.value = new Map(providersByKey.value).set(key, names)
      syncDone.value += 1
    } catch {
      syncFailed.value = true
      break
    }
  }
  syncing.value = false
}

onMounted(load)
</script>

<template>
  <section aria-labelledby="search-title" class="mb-6 rounded-2xl border border-slate-800 bg-slate-900/50 p-4 sm:p-5">
    <h2 id="search-title" class="sr-only">Buscar nas suas obras</h2>

    <div class="flex flex-col gap-2 sm:flex-row">
      <div class="relative flex-1">
        <Search class="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-500" aria-hidden="true" />
        <input
          v-model="query"
          type="search"
          autocomplete="off"
          maxlength="100"
          placeholder="Buscar nas suas obras…"
          aria-label="Buscar nas suas obras"
          :disabled="loading"
          class="w-full rounded-lg border border-slate-700 bg-slate-950 py-2 pl-9 pr-3 text-sm placeholder:text-slate-500 focus:border-indigo-400 focus:outline-none"
        />
      </div>
      <select
        v-model="provider"
        aria-label="Filtrar por streaming"
        :disabled="loading || providerOptions.length === 0"
        class="rounded-lg border border-slate-700 bg-slate-950 px-3 py-2 text-sm focus:border-indigo-400 focus:outline-none disabled:opacity-50 sm:w-56"
      >
        <option value="">Todos os streamings</option>
        <option v-for="option in providerOptions" :key="option.name" :value="option.name">
          {{ option.name }} ({{ option.count }})
        </option>
      </select>
      <button
        v-if="active"
        type="button"
        class="inline-flex items-center justify-center gap-1 rounded-lg border border-slate-700 px-3 py-2 text-sm hover:bg-slate-800"
        @click="clearFilters"
      >
        <X class="h-4 w-4" aria-hidden="true" /> Limpar
      </button>
    </div>

    <p v-if="loadError" role="alert" class="mt-3 text-sm text-red-400">
      {{ loadError }} <button type="button" class="underline" @click="load">Tentar de novo</button>
    </p>

    <div v-if="!loading && pending.length > 0" class="mt-3 text-xs text-slate-400">
      <template v-if="syncing">
        <p role="status" class="flex flex-wrap items-center gap-2">
          <Loader2 class="h-3.5 w-3.5 animate-spin" aria-hidden="true" />
          Consultando streaming: {{ syncDone }} de {{ syncDone + pending.length }}…
          <button type="button" class="underline" @click="cancelSync = true">Parar</button>
        </p>
      </template>
      <template v-else-if="confirming">
        <p class="flex flex-wrap items-center gap-2">
          Isto consulta {{ pending.length }} {{ pending.length === 1 ? 'obra' : 'obras' }} na Watchmode e gasta cerca de
          {{ pending.length * CREDITS_PER_TITLE }} créditos do plano.
          <button type="button" class="rounded-md bg-indigo-500 px-2 py-1 font-medium text-white hover:bg-indigo-400" @click="syncPending">
            Confirmar
          </button>
          <button type="button" class="underline" @click="confirming = false">Cancelar</button>
        </p>
      </template>
      <template v-else>
        <p class="flex flex-wrap items-center gap-2">
          {{ pending.length }} {{ pending.length === 1 ? 'obra ainda não tem' : 'obras ainda não têm' }} dados de streaming.
          <button type="button" class="underline hover:text-slate-200" @click="confirming = true">Carregar agora</button>
        </p>
      </template>
      <p v-if="syncFailed" role="alert" class="mt-1 text-red-400">A consulta foi interrompida. Tente novamente mais tarde.</p>
    </div>

    <div v-if="active" class="mt-4">
      <p role="status" aria-live="polite" class="text-sm text-slate-400">
        {{ results.length }} {{ results.length === 1 ? 'obra encontrada' : 'obras encontradas' }}
        <template v-if="results.length > MAX_RESULTS"> · mostrando as {{ MAX_RESULTS }} primeiras</template>
        <template v-if="provider && pending.length > 0"> · obras sem dados de streaming não entram neste filtro</template>
      </p>
      <ul v-if="visible.length > 0" class="mt-2 grid gap-2 sm:grid-cols-2">
        <li v-for="result in visible" :key="result.key">
          <RouterLink
            :to="{ name: 'list-item', params: { listaId: result.item.listId, vinculoId: result.item.id } }"
            class="flex h-full gap-3 rounded-xl border border-slate-800 bg-slate-900/60 p-2 hover:bg-slate-800/60"
          >
            <img
              v-if="posterUrl(result.item.posterPath, 'w185')"
              :src="posterUrl(result.item.posterPath, 'w185') ?? undefined"
              alt=""
              loading="lazy"
              class="h-20 w-14 shrink-0 rounded-md object-cover"
            />
            <div v-else class="flex h-20 w-14 shrink-0 items-center justify-center rounded-md bg-slate-800 text-slate-500">
              <Film class="h-5 w-5" aria-hidden="true" />
            </div>
            <div class="min-w-0">
              <p class="truncate font-medium">{{ result.item.title }}</p>
              <p class="mt-0.5 flex items-center gap-1 text-xs text-slate-400">
                <Tv v-if="result.item.mediaType === 'tv'" class="h-3.5 w-3.5" aria-hidden="true" />
                <Film v-else class="h-3.5 w-3.5" aria-hidden="true" />
                {{ MEDIA_TYPE_LABELS[result.item.mediaType] }} · {{ releaseYear(result.item.releaseDate) }}
              </p>
              <p class="mt-1 text-xs">
                <span :class="['rounded-full px-2 py-0.5 font-medium ring-1', statusBadgeClass(result.item.status)]">
                  {{ WATCH_STATUS_LABELS[result.item.status] }}
                </span>
                <span class="ml-1 text-slate-500">· {{ result.item.listName }}</span>
              </p>
            </div>
          </RouterLink>
        </li>
      </ul>
    </div>
  </section>
</template>
