<script setup lang="ts">
import { RouterView } from 'vue-router'
import { useHead } from '@unhead/vue'
import OfflineBanner from '@/components/ui/OfflineBanner.vue'
import UpdatePrompt from '@/components/ui/UpdatePrompt.vue'

// Idioma do documento em todas as rotas: o build pré-renderizado usava "en" por padrão (SEO-805).
useHead({ htmlAttrs: { lang: 'pt-BR' } })
</script>

<template>
  <OfflineBanner />
  <RouterView />
  <UpdatePrompt />
</template>
