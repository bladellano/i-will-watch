<script setup lang="ts">
import PublicHeader from '@/components/public/PublicHeader.vue'
import PublicFooter from '@/components/public/PublicFooter.vue'
import CtaRegistro from '@/components/public/CtaRegistro.vue'
</script>

<template>
  <div class="min-h-screen bg-slate-950 text-slate-100">
    <PublicHeader max-width="max-w-3xl" />

    <main class="mx-auto max-w-3xl space-y-6 px-5 pb-16 pt-6">
      <slot />
      <div class="flex justify-center border-t border-slate-800 pt-8">
        <CtaRegistro />
      </div>
    </main>

    <PublicFooter />
  </div>
</template>
