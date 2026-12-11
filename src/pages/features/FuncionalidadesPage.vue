<script setup lang="ts">
import { useHead } from '@unhead/vue'
import { RouterLink } from 'vue-router'
import PublicPageLayout from '@/components/public/PublicPageLayout.vue'
import PublicBreadcrumb from '@/components/public/PublicBreadcrumb.vue'
import RelatedPages from '@/components/public/RelatedPages.vue'
import CtaRegistro from '@/components/public/CtaRegistro.vue'
import { publicHead } from '@/seo/public-meta'

useHead(publicHead('features'))
</script>

<template>
  <PublicPageLayout>
    <article class="space-y-8">
      <header class="space-y-3">
        <PublicBreadcrumb :items="[{ label: 'Início', name: 'landing' }, { label: 'Funcionalidades' }]" />
        <h1 class="text-3xl font-bold leading-tight">Funcionalidades do Watchltr para organizar filmes e séries</h1>
        <p class="text-slate-300">
          O Watchltr junta em um só lugar as indicações que chegam por prints, nomes e links, e as transforma em uma lista
          organizada para assistir depois. Estas são as principais funcionalidades do app, hoje em beta.
        </p>
        <CtaRegistro />
      </header>

      <section id="listas-personalizadas" class="space-y-3">
        <h2 class="text-2xl font-semibold">Listas personalizadas</h2>
        <p class="text-slate-300">
          Toda conta começa com uma lista padrão, que não pode ser excluída. Você pode criar quantas listas quiser, por
          tema, por pessoa ou por momento, e mover ou copiar obras entre elas.
        </p>
        <p class="text-slate-300">
          Dentro de cada lista, cada obra tem um status (Assistir, Assistindo, Assistido ou Arquivado), uma nota de 1 a 10 e
          uma observação pessoal. Também é possível fixar obras no topo e buscar na coleção, ignorando acentos.
        </p>
      </section>

      <section id="filmes-e-series" class="space-y-3">
        <h2 class="text-2xl font-semibold">Filmes e séries na mesma lista</h2>
        <p class="text-slate-300">
          Filmes e séries entram na mesma coleção. Ao confirmar um resultado, o app mostra o tipo da obra e o ano de
          lançamento, para você ter certeza de que salvou o título certo.
        </p>
        <p class="text-slate-300">
          Os dados das obras vêm do catálogo do TMDB, que ajuda a conferir nomes e anos.
        </p>
      </section>

      <section id="captura-por-print" class="space-y-3">
        <h2 class="text-2xl font-semibold">Captura por print</h2>
        <p class="text-slate-300">
          É o diferencial do Watchltr. Você envia uma captura de tela com uma indicação, o app identifica os títulos possíveis
          e você confirma o que quer salvar. A página
          <RouterLink :to="{ name: 'feature-captura-print' }" class="text-indigo-300 underline hover:text-indigo-200">
            Captura por print
          </RouterLink>
          explica o fluxo em detalhes.
        </p>
      </section>

      <section id="catalogo" class="space-y-3">
        <h2 class="text-2xl font-semibold">Catálogo validado</h2>
        <p class="text-slate-300">
          Antes de salvar, cada título é validado no catálogo do TMDB. Se a identificação por IA não achar nada, você pode
          buscar pelo nome, sem usar IA.
        </p>
      </section>

      <section id="celular" class="space-y-3">
        <h2 class="text-2xl font-semibold">Instalação no celular</h2>
        <p class="text-slate-300">
          O Watchltr é um aplicativo web instalável (PWA). Você o adiciona à tela inicial do celular ou ao computador e usa
          como um aplicativo, sem passar pela loja de apps. O fluxo de envio de prints foi pensado primeiro para o celular.
        </p>
      </section>

      <section class="space-y-3">
        <h2 class="text-2xl font-semibold">Para saber mais</h2>
        <p class="text-slate-300">
          Se você ainda não sabe como montar a sua lista, leia
          <RouterLink :to="{ name: 'guide-watchlist' }" class="text-indigo-300 underline hover:text-indigo-200">
            o que é uma watchlist e como montar a sua
          </RouterLink>
          , ou o guia
          <RouterLink :to="{ name: 'guide-organizar-indicacoes' }" class="text-indigo-300 underline hover:text-indigo-200">
            como organizar indicações de filmes e séries
          </RouterLink>
          . Quem quer saber mais sobre o projeto pode ler a página
          <RouterLink :to="{ name: 'about' }" class="text-indigo-300 underline hover:text-indigo-200">sobre o Watchltr</RouterLink>.
        </p>
        <CtaRegistro />
      </section>
      <RelatedPages />
    </article>
  </PublicPageLayout>
</template>
