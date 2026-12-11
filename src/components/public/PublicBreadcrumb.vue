<script setup lang="ts">
import { useHead } from '@unhead/vue'
import { RouterLink, useRoute, useRouter } from 'vue-router'
import { breadcrumbJsonLd } from '@/seo/structured-data'

/**
 * Migalhas visíveis das páginas públicas (SEO-407). O último item é a página atual, sem link.
 * O BreadcrumbList (SEO-702) é gerado dos mesmos itens, então o marcado e o visível não divergem.
 */
export interface Crumb {
  label: string
  name?: string
}

const props = defineProps<{ items: Crumb[] }>()

const route = useRoute()
const router = useRouter()

const entries = props.items.map((item) => ({
  name: item.label,
  path: item.name ? router.resolve({ name: item.name }).path : route.path,
}))

useHead({
  script: [{ type: 'application/ld+json', innerHTML: JSON.stringify(breadcrumbJsonLd(entries)) }],
})
</script>

<template>
  <nav aria-label="Migalhas de pão" class="text-sm text-slate-400">
    <ol class="flex flex-wrap items-center gap-x-2 gap-y-1">
      <li v-for="(item, index) in props.items" :key="index" class="flex items-center gap-2">
        <span v-if="index > 0" aria-hidden="true">›</span>
        <RouterLink
          v-if="item.name"
          :to="{ name: item.name }"
          class="inline-flex min-h-[24px] items-center text-indigo-300 hover:text-indigo-200"
        >
          {{ item.label }}
        </RouterLink>
        <span v-else aria-current="page" class="text-slate-300">{{ item.label }}</span>
      </li>
    </ol>
  </nav>
</template>
