<script setup lang="ts">
import { useHead } from '@unhead/vue'
import PublicPageLayout from '@/components/public/PublicPageLayout.vue'
import { publicHead } from '@/seo/public-meta'

useHead(publicHead('terms'))
</script>

<template>
  <PublicPageLayout>
    <h1 class="text-3xl font-bold leading-tight">Termos de uso do Watchltr</h1>
    <p class="text-sm text-slate-400">Última atualização: 11 de dezembro de 2026.</p>

    <section class="space-y-3">
      <h2 class="text-2xl font-semibold">O serviço</h2>
      <p class="text-slate-300">
        O Watchltr é um aplicativo para registrar e organizar filmes e séries que você quer assistir. Ele não transmite
        conteúdo e não é uma plataforma de streaming.
      </p>
    </section>

    <section class="space-y-3">
      <h2 class="text-2xl font-semibold">Sua conta</h2>
      <p class="text-slate-300">
        Você é responsável pelo acesso à sua conta e pelas informações que registra. Mantenha a sua senha em sigilo.
      </p>
    </section>

    <section class="space-y-3">
      <h2 class="text-2xl font-semibold">Uso aceitável</h2>
      <p class="text-slate-300">
        Não envie conteúdo ilegal, ofensivo ou que viole direitos de terceiros, e não tente acessar dados de outras contas.
        Em caso de uso que prejudique o serviço, a conta pode ser suspensa.
      </p>
    </section>

    <section class="space-y-3">
      <h2 class="text-2xl font-semibold">Identificação por IA</h2>
      <p class="text-slate-300">
        A identificação por inteligência artificial é uma sugestão. Ela pode errar, e nada é salvo sem a sua confirmação.
        Há limites de uso diários, que podem ser ajustados para manter o serviço disponível.
      </p>
    </section>

    <section class="space-y-3">
      <h2 class="text-2xl font-semibold">Beta e disponibilidade</h2>
      <p class="text-slate-300">
        O Watchltr está em beta. O serviço é oferecido como está, sem garantia de disponibilidade contínua ou de que não
        haverá perda de dados. Faça backup de informações importantes.
      </p>
    </section>

    <section class="space-y-3">
      <h2 class="text-2xl font-semibold">Dados de catálogo</h2>
      <p class="text-slate-300">
        Títulos, capas e informações de catálogo pertencem aos seus respectivos titulares e são obtidos do TMDB. Este
        produto não é endossado nem certificado pelo TMDB.
      </p>
    </section>

    <section class="space-y-3">
      <h2 class="text-2xl font-semibold">Alterações e contato</h2>
      <p class="text-slate-300">
        Estes termos podem ser alterados, e a data de atualização no topo desta página mostra a versão vigente. Dúvidas
        podem ser enviadas pelo perfil @_caiodellano_ no Instagram.
      </p>
    </section>
  </PublicPageLayout>
</template>
