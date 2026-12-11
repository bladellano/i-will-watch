<script setup lang="ts">
import { onMounted } from 'vue'
import { useHead } from '@unhead/vue'
import { RouterLink, useRouter } from 'vue-router'
import { signupEnabled } from '@/config/signup'
import { publicHead } from '@/seo/public-meta'

const router = useRouter()

useHead(publicHead('landing'))

// Visitante autenticado vai para a área logada. A verificação acontece só no
// navegador e por import dinâmico, para a página pública não carregar o
// Supabase na pré-renderização (SEO-802 e SEO-206).
onMounted(async () => {
  const { useAuthStore } = await import('@/modules/auth/stores/auth.store')
  const auth = useAuthStore()
  await auth.init()
  if (auth.isAuthenticated) {
    router.replace({ name: 'home' })
  }
})
</script>

<template>
  <div class="min-h-screen bg-slate-950 text-slate-100">
    <header class="mx-auto flex max-w-5xl items-center justify-between px-5 py-4">
      <span class="text-lg font-semibold tracking-tight">Watchltr</span>
      <nav class="flex items-center gap-4 text-sm">
        <RouterLink :to="{ name: 'login' }" class="text-slate-300 hover:text-white">Entrar</RouterLink>
        <RouterLink
          v-if="signupEnabled"
          :to="{ name: 'register' }"
          class="rounded-lg bg-indigo-500 px-3 py-1.5 font-medium text-white hover:bg-indigo-400"
        >
          Criar conta
        </RouterLink>
      </nav>
    </header>

    <main class="mx-auto max-w-3xl px-5 pb-16">
      <section class="pt-10 pb-12">
        <h1 class="text-3xl font-bold leading-tight sm:text-4xl">
          Watchltr: registre filmes e séries em segundos, a partir de uma captura de tela
        </h1>
        <p class="mt-5 text-lg text-slate-300">
          O Watchltr é um gerenciador pessoal de filmes e séries. Você encontra uma indicação em uma rede social,
          numa conversa ou num site e a transforma em um registro organizado, sem digitar o título.
        </p>
        <div class="mt-8 flex flex-wrap gap-3">
          <RouterLink
            v-if="signupEnabled"
            :to="{ name: 'register' }"
            class="rounded-lg bg-indigo-500 px-5 py-3 font-semibold text-white hover:bg-indigo-400"
          >
            Criar conta grátis
          </RouterLink>
          <RouterLink
            :to="{ name: 'login' }"
            class="rounded-lg border border-slate-700 px-5 py-3 font-semibold text-slate-200 hover:bg-slate-900"
          >
            Já tenho conta
          </RouterLink>
        </div>
      </section>

      <section class="space-y-3 border-t border-slate-800 pt-10">
        <h2 class="text-2xl font-semibold">Do print à lista</h2>
        <p class="text-slate-300">
          O fluxo principal começa no celular. Você envia uma captura de tela com a indicação, um título ou um link. A
          inteligência artificial sugere os títulos que aparecem na imagem, e cada sugestão é conferida no catálogo do
          TMDB, a base pública de filmes e séries. Você vê os resultados e escolhe o que salvar. A IA nunca salva nada
          sem a sua confirmação.
        </p>
        <p class="text-slate-300">
          Se a identificação não encontrar nada, você pode buscar o título manualmente. A busca não usa IA.
        </p>
      </section>

      <section class="space-y-3 border-t border-slate-800 pt-10">
        <h2 class="text-2xl font-semibold">Listas para assistir depois</h2>
        <p class="text-slate-300">
          Cada conta começa com uma lista padrão, que não pode ser excluída. Você pode criar quantas listas quiser e,
          dentro delas, organizar cada obra:
        </p>
        <ul class="list-disc space-y-2 pl-6 text-slate-300">
          <li>Status: para assistir, assistindo, assistido ou arquivado.</li>
          <li>Nota pessoal de 1 a 10 e observações sobre o que achou.</li>
          <li>Fixar obras no topo, e mover ou copiar obras entre listas.</li>
          <li>Busca que ignora acentos e filtra por serviço de streaming.</li>
        </ul>
      </section>

      <section class="space-y-3 border-t border-slate-800 pt-10">
        <h2 class="text-2xl font-semibold">Onde assistir</h2>
        <p class="text-slate-300">
          Cada obra pode mostrar os serviços de streaming onde está disponível, por país. Hoje a lista inclui Portugal,
          Brasil e Espanha. Quando essa informação não estiver disponível, o Watchltr não inventa uma resposta.
        </p>
      </section>

      <section class="space-y-3 border-t border-slate-800 pt-10">
        <h2 class="text-2xl font-semibold">Comunidade</h2>
        <p class="text-slate-300">
          Você pode acompanhar o que outros membros estão assistindo, comentar, curtir as adições e ver listas
          compartilhadas. Nas listas compartilhadas, os outros membros veem apenas o nome, a descrição, a contagem e as
          obras. Notas, status, datas e observações nunca são mostrados. O compartilhamento fica ativo por padrão e pode
          ser desligado no perfil.
        </p>
      </section>

      <section class="space-y-3 border-t border-slate-800 pt-10">
        <h2 class="text-2xl font-semibold">Funciona como aplicativo</h2>
        <p class="text-slate-300">
          O Watchltr é um aplicativo web instalável. Você pode adicioná-lo à tela inicial do celular ou instalá-lo no
          computador, sem passar por uma loja de aplicativos.
        </p>
      </section>

      <section class="space-y-3 border-t border-slate-800 pt-10">
        <h2 class="text-2xl font-semibold">O que o Watchltr não é</h2>
        <ul class="list-disc space-y-2 pl-6 text-slate-300">
          <li>Não é uma plataforma de streaming: não transmite filmes nem séries.</li>
          <li>Não salva nada sem a sua confirmação, mesmo quando a inteligência artificial sugere um título.</li>
          <li>Não mostra os seus dados para outras pessoas, exceto as listas que você decidir compartilhar.</li>
        </ul>
      </section>

      <section class="space-y-3 border-t border-slate-800 pt-10">
        <h2 class="text-2xl font-semibold">Privacidade</h2>
        <p class="text-slate-300">
          Cada conta acessa apenas os próprios dados. O acesso é controlado no banco de dados, e as chaves privadas
          ficam no servidor, fora do navegador.
        </p>
      </section>

      <section class="mt-10 space-y-4 border-t border-slate-800 pt-10 text-center">
        <p class="text-slate-300">O Watchltr está em beta. Crie sua conta e comece pela sua próxima indicação.</p>
        <div class="flex flex-wrap justify-center gap-3">
          <RouterLink
            v-if="signupEnabled"
            :to="{ name: 'register' }"
            class="rounded-lg bg-indigo-500 px-5 py-3 font-semibold text-white hover:bg-indigo-400"
          >
            Criar conta grátis
          </RouterLink>
          <RouterLink
            :to="{ name: 'login' }"
            class="rounded-lg border border-slate-700 px-5 py-3 font-semibold text-slate-200 hover:bg-slate-900"
          >
            Entrar
          </RouterLink>
        </div>
      </section>
    </main>
  </div>
</template>
