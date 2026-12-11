<script setup lang="ts">
import { onMounted } from 'vue'
import { useHead } from '@unhead/vue'
import { RouterLink, useRouter } from 'vue-router'
import { signupEnabled } from '@/config/signup'
import { publicHead } from '@/seo/public-meta'
import { websiteJsonLd } from '@/seo/structured-data'
import PublicFooter from '@/components/public/PublicFooter.vue'

const router = useRouter()

useHead({
  ...publicHead('landing'),
  script: [{ type: 'application/ld+json', innerHTML: JSON.stringify(websiteJsonLd()) }],
})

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
        <RouterLink :to="{ name: 'login' }" class="inline-flex min-h-[24px] items-center text-slate-300 hover:text-white">Entrar</RouterLink>
        <RouterLink
          v-if="signupEnabled"
          :to="{ name: 'register', query: { origem: '/' } }"
          class="rounded-lg bg-indigo-600 px-3 py-1.5 font-medium text-white hover:bg-indigo-700"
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
          O Watchltr é um gerenciador pessoal de filmes e séries feito para quem recebe indicações o tempo todo: numa
          rede social, numa conversa com amigos, num site de notícias ou num vídeo curto. Em vez de anotar o título em
          um bloco de notas e esquecer onde ele estava, você registra a indicação na hora, com uma captura de tela, e
          ela vai para uma lista organizada.
        </p>
        <p class="mt-4 text-slate-300">
          A proposta é reduzir o tempo e o esforço para guardar um título. O restante do aplicativo existe para que
          essas indicações virem uma lista útil, que você consulta na hora de escolher o que assistir.
        </p>
        <div class="mt-8 flex flex-wrap gap-3">
          <RouterLink
            v-if="signupEnabled"
            :to="{ name: 'register', query: { origem: '/' } }"
            class="rounded-lg bg-indigo-600 px-5 py-3 font-semibold text-white hover:bg-indigo-700"
          >
            Criar conta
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
          O fluxo principal começa no celular. Você abre o Watchltr, envia uma captura de tela da indicação e, se quiser,
          acrescenta um título ou um link. O envio salva a captura, mas ainda não usa inteligência artificial: a
          identificação só começa quando você decide pedi-la.
        </p>
        <p class="text-slate-300">
          Ao pedir a identificação, a inteligência artificial sugere os títulos que aparecem na imagem, no texto ou no
          link. Cada sugestão é conferida no TMDB, a base pública de filmes e séries, para confirmar o título, o ano e a
          obra correta. O resultado chega numa tela de revisão, com no máximo seis opções.
        </p>
        <p class="text-slate-300">
          Você escolhe o que quer salvar. Nada entra na sua coleção sem a sua confirmação, e a imagem enviada é apagada
          quando a captura é concluída ou descartada.
        </p>
        <p class="text-slate-300">
          Se a identificação não encontrar nada, você pode buscar o título manualmente pelo nome. A busca manual não usa
          inteligência artificial.
        </p>
      </section>

      <section class="space-y-3 border-t border-slate-800 pt-10">
        <h2 class="text-2xl font-semibold">Listas para assistir depois</h2>
        <p class="text-slate-300">
          Cada conta começa com uma lista padrão, que não pode ser excluída. Você pode criar quantas listas quiser, por
          exemplo uma para filmes, outra para séries e outra para as indicações de um amigo. Dentro de cada lista, você
          organiza as obras:
        </p>
        <ul class="list-disc space-y-2 pl-6 text-slate-300">
          <li>Status: para assistir, assistindo, assistido ou arquivado.</li>
          <li>Nota pessoal de 1 a 10 e observações sobre o que você achou.</li>
          <li>Fixar obras no topo da lista.</li>
          <li>Mover ou copiar uma obra para outra lista.</li>
        </ul>
        <p class="text-slate-300">
          A busca encontra o título mesmo sem acentos, e você pode filtrar a lista pelo serviço de streaming em que a obra
          está disponível. Quando estiver com uma plataforma específica, consegue ver rapidamente o que assistir nela.
        </p>
      </section>

      <section class="space-y-3 border-t border-slate-800 pt-10">
        <h2 class="text-2xl font-semibold">Onde assistir</h2>
        <p class="text-slate-300">
          Quando a informação de disponibilidade está disponível, cada obra mostra os serviços de streaming em que está
          presente, separados por país. Hoje a consulta cobre Portugal, Brasil e Espanha.
        </p>
        <p class="text-slate-300">
          Se a informação não estiver disponível para uma obra, o Watchltr mostra isso, em vez de sugerir uma resposta.
          Como os catálogos das plataformas mudam com frequência, a lista de serviços serve como apoio para a decisão e
          pode não estar atualizada no momento em que você consultar.
        </p>
      </section>

      <section class="space-y-3 border-t border-slate-800 pt-10">
        <h2 class="text-2xl font-semibold">Comunidade</h2>
        <p class="text-slate-300">
          O Watchltr também tem uma camada de comunidade. Na timeline, você acompanha o que outros membros adicionaram,
          pode comentar as indicações, curtir as adições (uma curtida por membro) e ver quando alguém começou a assistir
          a um título.
        </p>
        <p class="text-slate-300">
          Você também pode ver listas compartilhadas por outros membros. Nessas listas aparecem apenas o nome, a
          descrição, a contagem e as obras. Notas, status, datas e observações nunca são exibidos para os outros.
        </p>
        <p class="text-slate-300">
          O compartilhamento de listas vem ativado por padrão, e você pode desligá-lo no seu perfil.
        </p>
      </section>

      <section class="space-y-3 border-t border-slate-800 pt-10">
        <h2 class="text-2xl font-semibold">Como começar</h2>
        <ul class="list-disc space-y-2 pl-6 text-slate-300">
          <li>Crie sua conta com e-mail e senha ou com uma conta Google.</li>
          <li>Use a lista padrão ou crie as listas que fizerem sentido para você.</li>
          <li>Envie a primeira captura de tela, ou digite um título, e confirme o que quer salvar.</li>
        </ul>
        <p class="text-slate-300">
          Em poucos minutos, a sua primeira indicação vira um registro organizado, pronto para ser consultado quando você
          quiser assistir.
        </p>
      </section>

      <section class="space-y-3 border-t border-slate-800 pt-10">
        <h2 class="text-2xl font-semibold">Funciona como aplicativo</h2>
        <p class="text-slate-300">
          O Watchltr é um aplicativo web instalável, um PWA. Você pode adicioná-lo à tela inicial do celular ou instalá-lo
          no computador, sem passar por uma loja de aplicativos. Depois de instalado, ele abre direto na sua área de
          listas.
        </p>
      </section>

      <section class="space-y-3 border-t border-slate-800 pt-10">
        <h2 class="text-2xl font-semibold">O que o Watchltr não é</h2>
        <ul class="list-disc space-y-2 pl-6 text-slate-300">
          <li>Não é uma plataforma de streaming: não transmite filmes nem séries.</li>
          <li>Não é um site de avaliações públicas: as notas são pessoais e ficam na sua conta.</li>
          <li>Não salva nada sem a sua confirmação, mesmo quando a inteligência artificial sugere um título.</li>
          <li>Não mostra os seus dados para outras pessoas, exceto as listas que você decidir compartilhar.</li>
        </ul>
      </section>

      <section class="space-y-3 border-t border-slate-800 pt-10">
        <h2 class="text-2xl font-semibold">Privacidade</h2>
        <p class="text-slate-300">
          Cada conta acessa apenas os próprios dados. Essa regra é aplicada no próprio banco de dados, e as chaves
          privadas dos serviços externos ficam no servidor, fora do navegador.
        </p>
      </section>

      <section class="mt-10 space-y-4 border-t border-slate-800 pt-10 text-center">
        <p class="text-slate-300">
          O Watchltr está em beta. Crie sua conta e registre a sua próxima indicação antes que ela se perca.
        </p>
        <div class="flex flex-wrap justify-center gap-3">
          <RouterLink
            v-if="signupEnabled"
            :to="{ name: 'register', query: { origem: '/' } }"
            class="rounded-lg bg-indigo-600 px-5 py-3 font-semibold text-white hover:bg-indigo-700"
          >
            Criar conta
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

    <PublicFooter />
  </div>
</template>
