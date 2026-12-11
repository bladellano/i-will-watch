<script setup lang="ts">
import { useHead } from '@unhead/vue'
import PublicPageLayout from '@/components/public/PublicPageLayout.vue'
import { publicHead } from '@/seo/public-meta'
import { personJsonLd } from '@/seo/structured-data'

useHead({
  ...publicHead('about'),
  script: [{ type: 'application/ld+json', innerHTML: JSON.stringify(personJsonLd()) }],
})
</script>

<template>
  <PublicPageLayout>
    <h1 class="text-3xl font-bold leading-tight">Sobre o Watchltr</h1>

    <section class="space-y-3">
      <p class="text-slate-300">
        O Watchltr é um aplicativo web criado por Caio Silva para organizar filmes e séries que você quer assistir. A ideia
        surgiu de uma rotina comum: recebemos indicações o tempo todo, e elas se perdem entre prints, conversas e abas
        abertas.
      </p>
      <p class="text-slate-300">
        Por isso o foco do produto é o registro. Você envia uma captura de tela, um título ou um link, confirma o que quer
        salvar e a indicação vira um item em uma lista organizada.
      </p>
    </section>

    <section class="space-y-3">
      <h2 class="text-2xl font-semibold">Estado do projeto</h2>
      <p class="text-slate-300">
        O Watchltr está em beta. Isso quer dizer que funcionalidades podem mudar, e que o cadastro está aberto para quem
        quiser testar. Erros e sugestões são bem-vindos pela página de contato.
      </p>
    </section>

    <section class="space-y-3">
      <h2 class="text-2xl font-semibold">Dados de catálogo</h2>
      <p class="text-slate-300">
        As informações de filmes e séries, como títulos, anos e capas, vêm do TMDB. Este produto usa a API do TMDB, mas não
        é endossado nem certificado pelo TMDB.
      </p>
    </section>

    <section class="space-y-3">
      <h2 class="text-2xl font-semibold">Quem está por trás</h2>
      <p class="text-slate-300">
        O projeto é desenvolvido e mantido por Caio Silva, a partir de Portugal. Você pode acompanhar novidades no Instagram,
        no perfil @_caiodellano_.
      </p>
    </section>
  </PublicPageLayout>
</template>
