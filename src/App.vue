<script setup lang="ts">
import { onMounted, watch } from 'vue'
import { RouterView, useRoute } from 'vue-router'
import { useHead } from '@unhead/vue'
import OfflineBanner from '@/components/ui/OfflineBanner.vue'
import UpdatePrompt from '@/components/ui/UpdatePrompt.vue'
import ConsentBanner from '@/modules/analytics/components/ConsentBanner.vue'
import { initAnalytics, trackPageView } from '@/modules/analytics/analytics.service'

// Idioma do documento em todas as rotas: o build pré-renderizado usava "en" por padrão (SEO-805).
useHead({ htmlAttrs: { lang: 'pt-BR' } })

// A medição só começa no navegador, depois da montagem (nunca durante o pré-render).
const route = useRoute()
onMounted(() => {
  initAnalytics()
  trackPageView(route.path)
})
watch(
  () => route.path,
  (path) => trackPageView(path),
)
</script>

<template>
  <OfflineBanner />
  <RouterView />
  <UpdatePrompt />
  <ConsentBanner />
</template>
