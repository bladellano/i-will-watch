<script setup lang="ts">
import { RouterLink } from 'vue-router'
import CtaRegistro from '@/components/public/CtaRegistro.vue'

/**
 * Cabeçalho das páginas públicas (SEO-406). Todos os itens são links reais (`<a href>`),
 * para que o Google os siga. O botão "Criar conta" some quando o cadastro está fechado.
 */
const linkClass = 'inline-flex min-h-[24px] items-center text-slate-300 hover:text-white'

withDefaults(defineProps<{ maxWidth?: string }>(), { maxWidth: 'max-w-5xl' })
</script>

<template>
  <header :class="['mx-auto flex flex-wrap items-center justify-between gap-x-6 gap-y-3 px-5 py-4', maxWidth]">
    <RouterLink :to="{ name: 'landing' }" class="inline-flex min-h-[24px] items-center text-lg font-semibold tracking-tight">
      Watchltr
    </RouterLink>
    <nav aria-label="Principal" class="flex flex-wrap items-center gap-x-4 gap-y-2 text-sm">
      <RouterLink :to="{ name: 'features' }" :class="linkClass">Funcionalidades</RouterLink>
      <RouterLink :to="{ name: 'how-it-works' }" :class="linkClass">Como funciona</RouterLink>
      <RouterLink :to="{ name: 'guides' }" :class="linkClass">Guias</RouterLink>
      <RouterLink :to="{ name: 'login' }" :class="linkClass">Entrar</RouterLink>
      <CtaRegistro />
    </nav>
  </header>
</template>
