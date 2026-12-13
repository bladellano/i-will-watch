<script setup lang="ts">
import { useHead } from '@unhead/vue'
import { RouterLink } from 'vue-router'
import PublicPageLayout from '@/components/public/PublicPageLayout.vue'
import PublicBreadcrumb from '@/components/public/PublicBreadcrumb.vue'
import RelatedPages from '@/components/public/RelatedPages.vue'
import CtaRegistro from '@/components/public/CtaRegistro.vue'
import { publicHead } from '@/seo/public-meta'

useHead(publicHead('whyWatchlist'))
</script>

<template>
  <PublicPageLayout>
    <article class="space-y-8">
      <header class="space-y-3">
        <PublicBreadcrumb :items="[{ label: 'Início', name: 'landing' }, { label: 'Por que usar uma watchlist' }]" />
        <h1 class="text-3xl font-bold leading-tight">Por que usar uma watchlist para filmes e séries no Watchltr</h1>
        <p class="text-slate-300">
          Uma watchlist é uma lista do que você quer assistir depois. Ela existe para que as boas indicações não se percam
          e para que a escolha do próximo título seja mais rápida. Veja os motivos mais comuns para usar uma.
        </p>
        <CtaRegistro />
      </header>

      <section id="indicacoes-espalhadas" class="space-y-3">
        <h2 class="text-2xl font-semibold">As indicações estão espalhadas</h2>
        <p class="text-slate-300">
          Uma sugestão chega por mensagem, uma recomendação aparece em uma rede social e um amigo cita uma série em uma
          conversa. Sem um lugar para guardar, a maioria dessas indicações some. Uma lista única reúne tudo no mesmo
          lugar.
        </p>
      </section>

      <section id="escolha-mais-rapida" class="space-y-3">
        <h2 class="text-2xl font-semibold">A escolha do fim de semana fica mais rápida</h2>
        <p class="text-slate-300">
          Quando você já tem uma lista com o que quer assistir, deixa de procurar do zero toda vez que chega a noite.
          Basta abrir a lista, escolher um título com status Assistir e começar.
        </p>
      </section>

      <section id="memoria" class="space-y-3">
        <h2 class="text-2xl font-semibold">Você lembra do que já assistiu</h2>
        <p class="text-slate-300">
          Com os status Assistido e Assistindo, a lista mostra o que você já terminou e onde parou em cada série. Você
          evita repetir um título sem querer e retoma as séries em andamento sem precisar procurar de novo.
        </p>
      </section>

      <section id="listas-por-contexto" class="space-y-3">
        <h2 class="text-2xl font-semibold">Listas separadas por contexto</h2>
        <p class="text-slate-300">
          Você pode separar listas por tema, por pessoa ou por momento. Assim, uma lista de animações para ver com as
          crianças não se mistura com a lista de filmes para ver sozinho.
        </p>
      </section>

      <section id="proximo-passo" class="space-y-3">
        <h2 class="text-2xl font-semibold">Para começar</h2>
        <p class="text-slate-300">
          Se ainda não sabe o que é uma watchlist, leia o guia
          <RouterLink :to="{ name: 'guide-watchlist' }" class="text-indigo-300 underline hover:text-indigo-200">
            o que é watchlist
          </RouterLink>.
          Para ver como o app registra uma indicação, veja a página
          <RouterLink :to="{ name: 'how-it-works' }" class="text-indigo-300 underline hover:text-indigo-200">
            como funciona
          </RouterLink>.
        </p>
      </section>

      <RelatedPages />
    </article>
  </PublicPageLayout>
</template>
