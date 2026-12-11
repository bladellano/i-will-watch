<script setup lang="ts">
import { RouterLink } from 'vue-router'

/**
 * Migalhas visíveis das páginas públicas (SEO-407). O último item é a página atual, sem link.
 * A marcação estruturada (BreadcrumbList) vem depois, em SEO-702.
 */
export interface Crumb {
  label: string
  name?: string
}

defineProps<{ items: Crumb[] }>()
</script>

<template>
  <nav aria-label="Migalhas de pão" class="text-sm text-slate-400">
    <ol class="flex flex-wrap items-center gap-x-2 gap-y-1">
      <li v-for="(item, index) in items" :key="index" class="flex items-center gap-2">
        <span v-if="index > 0" aria-hidden="true">›</span>
        <RouterLink
          v-if="item.name"
          :to="{ name: item.name }"
          class="text-indigo-300 hover:text-indigo-200"
        >
          {{ item.label }}
        </RouterLink>
        <span v-else aria-current="page" class="text-slate-300">{{ item.label }}</span>
      </li>
    </ol>
  </nav>
</template>
