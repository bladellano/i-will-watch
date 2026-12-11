<script setup lang="ts">
import { computed } from 'vue'
import { RouterLink, useRoute } from 'vue-router'
import { signupEnabled } from '@/config/signup'

/**
 * Botão "Criar conta" para páginas públicas (SEO-408). Leva ao cadastro com a rota de origem
 * em ?origem=, para medição. Some quando o cadastro está fechado.
 */
const route = useRoute()
const to = computed(() => ({ name: 'register', query: { origem: route.path } }))
</script>

<template>
  <RouterLink
    v-if="signupEnabled"
    :to="to"
    class="rounded-lg bg-indigo-500 px-3 py-1.5 text-sm font-medium text-white hover:bg-indigo-400"
  >
    Criar conta
  </RouterLink>
</template>
