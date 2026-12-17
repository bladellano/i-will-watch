<script setup lang="ts">
import { onMounted, ref } from 'vue'
import { RouterLink } from 'vue-router'
import { needsConsentBanner, setConsent } from '@/modules/analytics/analytics.service'

const visible = ref(false)

onMounted(() => {
  visible.value = needsConsentBanner()
})

function choose(choice: 'granted' | 'denied') {
  setConsent(choice)
  visible.value = false
}
</script>

<template>
  <section
    v-if="visible"
    aria-label="Preferências de medição"
    class="fixed inset-x-3 bottom-3 z-50 mx-auto max-w-xl rounded-xl border border-slate-700 bg-slate-900 p-4 text-sm text-slate-200 shadow-lg"
  >
    <p>
      Usamos o Google Analytics para entender como o Watchltr é usado. Você decide: a escolha vale para este navegador.
      Detalhes em
      <RouterLink to="/privacidade" class="underline hover:text-white">política de privacidade</RouterLink>.
    </p>
    <div class="mt-3 flex gap-3">
      <button
        type="button"
        class="flex-1 rounded-lg border border-slate-600 px-4 py-2 font-medium text-slate-100 hover:bg-slate-800"
        @click="choose('denied')"
      >
        Recusar
      </button>
      <button
        type="button"
        class="flex-1 rounded-lg border border-slate-600 px-4 py-2 font-medium text-slate-100 hover:bg-slate-800"
        @click="choose('granted')"
      >
        Aceitar
      </button>
    </div>
  </section>
</template>
