<script setup lang="ts">
import { RouterLink } from 'vue-router'
import PublicFooter from '@/components/public/PublicFooter.vue'
import CtaRegistro from '@/components/public/CtaRegistro.vue'
</script>

<template>
  <div class="min-h-screen bg-slate-950 text-slate-100">
    <header class="mx-auto flex max-w-3xl items-center justify-between px-5 py-4">
      <RouterLink :to="{ name: 'landing' }" class="text-lg font-semibold tracking-tight">Watchltr</RouterLink>
      <nav class="flex items-center gap-4 text-sm">
        <RouterLink :to="{ name: 'login' }" class="text-slate-300 hover:text-white">Entrar</RouterLink>
        <CtaRegistro />
      </nav>
    </header>

    <main class="mx-auto max-w-3xl space-y-6 px-5 pb-16 pt-6">
      <slot />
      <div class="flex justify-center border-t border-slate-800 pt-8">
        <CtaRegistro />
      </div>
    </main>

    <PublicFooter />
  </div>
</template>
