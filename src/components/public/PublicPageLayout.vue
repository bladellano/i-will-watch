<script setup lang="ts">
import { RouterLink } from 'vue-router'
</script>

<template>
  <div class="min-h-screen bg-slate-950 text-slate-100">
    <header class="mx-auto flex max-w-3xl items-center justify-between px-5 py-4">
      <RouterLink :to="{ name: 'landing' }" class="text-lg font-semibold tracking-tight">Watchltr</RouterLink>
      <nav class="flex items-center gap-4 text-sm">
        <RouterLink :to="{ name: 'login' }" class="text-slate-300 hover:text-white">Entrar</RouterLink>
      </nav>
    </header>

    <main class="mx-auto max-w-3xl space-y-6 px-5 pb-16 pt-6">
      <slot />
    </main>

    <footer class="mx-auto max-w-3xl border-t border-slate-800 px-5 py-6 text-sm text-slate-400">
      <nav class="flex flex-wrap gap-4">
        <RouterLink :to="{ name: 'about' }" class="hover:text-white">Sobre</RouterLink>
        <RouterLink :to="{ name: 'contact' }" class="hover:text-white">Contato</RouterLink>
        <RouterLink :to="{ name: 'privacy' }" class="hover:text-white">Privacidade</RouterLink>
        <RouterLink :to="{ name: 'terms' }" class="hover:text-white">Termos</RouterLink>
      </nav>
    </footer>
  </div>
</template>
