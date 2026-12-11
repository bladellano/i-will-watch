<script setup lang="ts">
import { onMounted, onUnmounted } from 'vue'
import { RouterLink } from 'vue-router'

// Página de caminhos que não existem (SEO-204). Não deve ser indexada.
let robotsMeta: HTMLMetaElement | null = null

onMounted(() => {
  robotsMeta = document.createElement('meta')
  robotsMeta.name = 'robots'
  robotsMeta.content = 'noindex'
  document.head.appendChild(robotsMeta)
})

onUnmounted(() => {
  robotsMeta?.remove()
  robotsMeta = null
})
</script>

<template>
  <main class="flex min-h-screen flex-col items-center justify-center bg-slate-950 px-6 text-center text-slate-200">
    <p class="text-sm font-semibold uppercase tracking-wide text-slate-400">Erro 404</p>
    <h1 class="mt-2 text-3xl font-bold text-white">Página não encontrada</h1>
    <p class="mt-3 max-w-md text-slate-400">O endereço que você abriu não existe ou foi movido.</p>
    <RouterLink
      :to="{ name: 'landing' }"
      class="mt-8 rounded-lg bg-indigo-500 px-5 py-3 font-semibold text-white hover:bg-indigo-400"
    >
      Voltar para o início
    </RouterLink>
  </main>
</template>
