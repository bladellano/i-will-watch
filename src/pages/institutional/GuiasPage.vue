<script setup lang="ts">
import { useHead } from '@unhead/vue'
import { RouterLink } from 'vue-router'
import PublicPageLayout from '@/components/public/PublicPageLayout.vue'
import { publicHead } from '@/seo/public-meta'

useHead(publicHead('guides'))

/**
 * Guias publicados. Cada guia novo entra aqui, com o caminho, o título, a descrição e a data
 * de publicação (AAAA-MM-DD). A lista é ordenada pela data mais recente.
 */
interface Guide {
  path: string
  title: string
  description: string
  publishedAt: string
}

const guides: Guide[] = [
  {
    path: '/guias/o-que-e-watchlist',
    title: 'O que é uma watchlist e como montar a sua',
    description: 'Entenda o que é uma watchlist, onde as indicações se perdem e como montar uma lista em cinco passos.',
    publishedAt: '2026-12-11',
  },
  {
    path: '/guias/como-criar-lista-de-filmes-para-assistir',
    title: 'Como criar uma lista de filmes para assistir',
    description: 'Nomes claros, critérios simples e status: como montar uma lista que ajuda a escolher.',
    publishedAt: '2026-12-11',
  },
  {
    path: '/guias/como-organizar-indicacoes-de-filmes-e-series',
    title: 'Como organizar indicações de filmes e séries',
    description: 'Um método em quatro etapas para transformar prints, nomes e links em registros organizados.',
    publishedAt: '2026-12-11',
  },
  {
    path: '/guias/o-que-assistir-hoje-como-escolher',
    title: 'O que assistir hoje: como escolher sem perder tempo',
    description: 'Por que escolher cansa, o que dizem os estudos sobre excesso de opções e uma regra simples para decidir.',
    publishedAt: '2026-12-11',
  },
  {
    path: '/guias/lista-de-series-para-assistir-como-acompanhar-temporadas',
    title: 'Lista de séries para assistir: como acompanhar temporadas',
    description: 'Estrutura de uma lista de séries, registro de progresso e revisão, sem anotar cada episódio.',
    publishedAt: '2026-12-11',
  },
  {
    path: '/guias/como-registrar-filme-ou-serie-a-partir-de-print',
    title: 'Como registrar um filme ou série a partir de um print',
    description: 'Passo a passo para transformar um print de indicação em registro na lista, com confirmação do título certo.',
    publishedAt: '2026-12-11',
  },
  {
    path: '/guias/como-descobrir-nome-de-filme-ou-serie-pela-cena',
    title: 'Como descobrir o nome de um filme ou série pela cena',
    description: 'Métodos para identificar uma obra a partir de uma imagem, de uma cena ou de um trecho do enredo.',
    publishedAt: '2026-12-11',
  },
  {
    path: '/guias/como-acompanhar-series-em-andamento',
    title: 'Como acompanhar séries em andamento',
    description: 'Registro de temporadas, status e retomada de séries em andamento, com critério para arquivar.',
    publishedAt: '2026-12-11',
  },
  {
    path: '/guias/watchltr-e-letterboxd-qual-usar-para-organizar-filmes-e-series',
    title: 'Watchltr e Letterboxd: qual usar para organizar filmes e séries',
    description: 'Comparação de registro, listas, privacidade e custo, com fontes verificadas em dezembro de 2026.',
    publishedAt: '2026-12-11',
  },
  {
    path: '/guias/como-organizar-filmes-e-series-com-amigos',
    title: 'Como organizar filmes e séries com amigos',
    description: 'Listas compartilhadas: o que os outros membros veem, o que continua privado e como configurar.',
    publishedAt: '2026-12-11',
  },
]

const sorted = [...guides].sort((a, b) => b.publishedAt.localeCompare(a.publishedAt))

function formatDate(iso: string): string {
  return new Date(`${iso}T00:00:00`).toLocaleDateString('pt-BR', { day: '2-digit', month: 'long', year: 'numeric' })
}
</script>

<template>
  <PublicPageLayout>
    <h1 class="text-3xl font-bold leading-tight">Guias do Watchltr para organizar filmes e séries</h1>
    <p class="text-slate-300">
      Os guias explicam como transformar indicações em listas úteis, com exemplos do dia a dia. Cada guia tem data de
      publicação para você saber se o conteúdo está atualizado.
    </p>

    <p v-if="sorted.length === 0" class="rounded-lg border border-slate-800 p-5 text-slate-300">
      Ainda não há guias publicados. Enquanto isso, veja as
      <RouterLink :to="{ name: 'faq' }" class="font-medium text-indigo-300 underline hover:text-indigo-200">
        perguntas frequentes
      </RouterLink>
      sobre como o Watchltr funciona.
    </p>

    <ul v-else class="space-y-5">
      <li v-for="guide in sorted" :key="guide.path" class="space-y-1 border-t border-slate-800 pt-5">
        <RouterLink :to="guide.path" class="text-xl font-semibold text-indigo-300 hover:text-indigo-200">
          {{ guide.title }}
        </RouterLink>
        <p class="text-slate-300">{{ guide.description }}</p>
        <p class="text-sm text-slate-400">Publicado em {{ formatDate(guide.publishedAt) }}</p>
      </li>
    </ul>
  </PublicPageLayout>
</template>
