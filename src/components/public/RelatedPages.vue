<script setup lang="ts">
import { computed } from 'vue'
import { RouterLink, useRoute } from 'vue-router'

/**
 * Bloco "Veja também" das páginas de guias e funcionalidades (SEO-407). Liga cada página a
 * funcionalidades e a uma página institucional, sem repetir a página atual.
 */
const route = useRoute()

const links = [
  { name: 'features', label: 'Funcionalidades do Watchltr', description: 'Listas, coleção e captura por print.' },
  { name: 'feature-captura-print', label: 'Captura por print', description: 'Como enviar uma indicação e salvar em três passos.' },
  { name: 'faq', label: 'Perguntas frequentes', description: 'Dúvidas sobre o beta, a privacidade e o uso.' },
]

const visible = computed(() => links.filter((link) => link.name !== route.name))
</script>

<template>
  <section aria-labelledby="veja-tambem" class="space-y-3 border-t border-slate-800 pt-6">
    <h2 id="veja-tambem" class="text-2xl font-semibold">Veja também</h2>
    <ul class="list-disc space-y-2 pl-5 text-slate-300">
      <li v-for="link in visible" :key="link.name">
        <RouterLink :to="{ name: link.name }" class="text-indigo-300 underline hover:text-indigo-200">{{ link.label }}</RouterLink>
        · {{ link.description }}
      </li>
    </ul>
  </section>
</template>
