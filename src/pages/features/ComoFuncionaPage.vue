<script setup lang="ts">
import { useHead } from '@unhead/vue'
import { RouterLink } from 'vue-router'
import PublicPageLayout from '@/components/public/PublicPageLayout.vue'
import PublicBreadcrumb from '@/components/public/PublicBreadcrumb.vue'
import RelatedPages from '@/components/public/RelatedPages.vue'
import CtaRegistro from '@/components/public/CtaRegistro.vue'
import { publicHead } from '@/seo/public-meta'

useHead(publicHead('howItWorks'))
</script>

<template>
  <PublicPageLayout>
    <article class="space-y-8">
      <header class="space-y-3">
        <PublicBreadcrumb :items="[{ label: 'Início', name: 'landing' }, { label: 'Como funciona' }]" />
        <h1 class="text-3xl font-bold leading-tight">Como funciona o Watchltr, em quatro passos</h1>
        <p class="text-slate-300">
          Do momento em que alguém indica um filme ou uma série até a hora de assistir, o Watchltr segue quatro passos.
          Você pode fazer tudo pelo celular, sem digitar o título quando não quiser.
        </p>
        <CtaRegistro />
      </header>

      <section id="passo-1" class="space-y-3">
        <h2 class="text-2xl font-semibold">1. Crie sua conta</h2>
        <p class="text-slate-300">
          Entre com e-mail e senha ou com uma conta Google. Ao entrar pela primeira vez, a sua lista padrão já está pronta
          para receber indicações.
        </p>
      </section>

      <section id="passo-2" class="space-y-3">
        <h2 class="text-2xl font-semibold">2. Crie as suas listas</h2>
        <p class="text-slate-300">
          Use a lista padrão ou crie outras, por tema, por pessoa ou por momento. Você escolhe em qual lista cada
          obra entra e pode mover ou copiar obras entre elas.
        </p>
      </section>

      <section id="passo-3" class="space-y-3">
        <h2 class="text-2xl font-semibold">3. Adicione pelo nome ou por print</h2>
        <p class="text-slate-300">
          Para registrar uma indicação, você pode digitar o título, colar um link ou enviar uma captura de tela. No caso de
          print, o app propõe os títulos possíveis e você confirma o que quer salvar. A identificação por IA é opcional e
          só começa quando você clica em "Identificar". Sem IA, a busca pelo nome também funciona.
        </p>
        <p class="text-slate-300">
          Antes de você confirmar, cada título é validado no catálogo do TMDB. Saiba mais na página
          <RouterLink :to="{ name: 'feature-captura-print' }" class="text-indigo-300 underline hover:text-indigo-200">
            Captura por print
          </RouterLink>.
        </p>
      </section>

      <section id="passo-4" class="space-y-3">
        <h2 class="text-2xl font-semibold">4. Marque como assistido</h2>
        <p class="text-slate-300">
          Cada obra tem um status: Assistir, Assistindo, Assistido ou Arquivado. Quando terminar, marque como Assistido. Se
          for uma série em andamento, use Assistindo para lembrar de onde parou.
        </p>
      </section>

      <section id="proximo-passo" class="space-y-3">
        <h2 class="text-2xl font-semibold">Quer entender melhor a ideia?</h2>
        <p class="text-slate-300">
          Leia o guia
          <RouterLink :to="{ name: 'guide-watchlist' }" class="text-indigo-300 underline hover:text-indigo-200">
            o que é uma watchlist
          </RouterLink>
          e a página
          <RouterLink :to="{ name: 'why-watchlist' }" class="text-indigo-300 underline hover:text-indigo-200">
            por que usar uma watchlist
          </RouterLink>
          para ver os benefícios de organizar o que você quer assistir.
        </p>
      </section>

      <RelatedPages />
    </article>
  </PublicPageLayout>
</template>
