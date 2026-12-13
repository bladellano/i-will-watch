<script setup lang="ts">
import { useHead } from '@unhead/vue'
import PublicPageLayout from '@/components/public/PublicPageLayout.vue'
import { publicHead } from '@/seo/public-meta'

useHead(publicHead('contact'))
</script>

<template>
  <PublicPageLayout>
    <h1 class="text-3xl font-bold leading-tight">Contato do Watchltr</h1>

    <section class="space-y-3">
      <p class="text-slate-300">
        Para dúvidas, sugestões, relatos de erro ou pedidos relacionados aos seus dados, use o perfil oficial no Instagram:
        <a
          href="https://www.instagram.com/_caiodellano_/"
          target="_blank"
          rel="noopener noreferrer"
          class="font-medium text-indigo-300 underline hover:text-indigo-200"
        >
          @_caiodellano_
        </a>
        .
      </p>
      <p class="text-slate-300">
        Ao escrever, informe o e-mail da conta, para que possamos localizá-la. Não envie senhas nem códigos de
        verificação.
      </p>
    </section>

    <section class="space-y-3">
      <h2 class="text-2xl font-semibold">Quando esperar resposta</h2>
      <p class="text-slate-300">
        O projeto é mantido por uma pessoa, e as respostas não são em tempo real. Mensagens sobre privacidade e exclusão de
        conta têm prioridade.
      </p>
    </section>
  </PublicPageLayout>
</template>
