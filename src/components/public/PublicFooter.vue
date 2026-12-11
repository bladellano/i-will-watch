<script setup lang="ts">
import { RouterLink } from 'vue-router'
</script>

<template>
  <footer class="mx-auto max-w-3xl border-t border-slate-800 px-5 py-6 text-sm text-slate-400">
    <nav aria-label="Rodapé" class="flex flex-wrap gap-x-5 gap-y-2">
      <RouterLink :to="{ name: 'about' }" class="inline-flex min-h-[24px] items-center hover:text-white">Sobre</RouterLink>
      <RouterLink :to="{ name: 'faq' }" class="inline-flex min-h-[24px] items-center hover:text-white">Perguntas frequentes</RouterLink>
      <RouterLink :to="{ name: 'contact' }" class="inline-flex min-h-[24px] items-center hover:text-white">Contato</RouterLink>
      <RouterLink :to="{ name: 'privacy' }" class="inline-flex min-h-[24px] items-center hover:text-white">Privacidade</RouterLink>
      <RouterLink :to="{ name: 'terms' }" class="inline-flex min-h-[24px] items-center hover:text-white">Termos</RouterLink>
      <a
        href="https://www.instagram.com/_caiodellano_/"
        target="_blank"
        rel="noopener noreferrer"
        class="inline-flex min-h-[24px] items-center hover:text-white"
      >
        Instagram
      </a>
    </nav>
  </footer>
</template>
