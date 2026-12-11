<script setup lang="ts">
import { useHead } from '@unhead/vue'
import { RouterLink } from 'vue-router'
import PublicPageLayout from '@/components/public/PublicPageLayout.vue'
import PublicBreadcrumb from '@/components/public/PublicBreadcrumb.vue'
import RelatedPages from '@/components/public/RelatedPages.vue'
import { guideHead } from '@/seo/structured-data'

useHead(guideHead('guideComparacaoLetterboxd'))
</script>

<template>
  <PublicPageLayout>
    <article class="space-y-8">
      <header class="space-y-3">
        <PublicBreadcrumb :items="[{ label: 'Início', name: 'landing' }, { label: 'Guias', name: 'guides' }, { label: 'Watchltr e Letterboxd: qual usar para organizar filmes e séries' }]" />
        <p class="text-sm text-slate-400">Publicado em 11 de dezembro de 2026</p>
        <h1 class="text-3xl font-bold leading-tight">Watchltr e Letterboxd: qual usar para organizar filmes e séries</h1>
        <p class="text-slate-300">
          Quem gosta de cinema costuma ter uma dúvida: vale usar o Letterboxd, que é muito conhecido, ou um app como o Watchltr,
          que foca no registro rápido de indicações? Este guia compara os dois com base no que está publicado nas páginas
          oficiais, e ajuda você a decidir sem exagero para nenhum lado. As informações sobre o Letterboxd foram verificadas em
          11 de dezembro de 2026, e podem mudar depois dessa data.
        </p>
      </header>

      <nav aria-label="Índice do guia" class="rounded-lg border border-slate-800 p-5">
        <p class="mb-2 font-semibold">Neste guia</p>
        <ul class="list-disc space-y-1 pl-5 text-slate-300">
          <li><a href="#proposta" class="text-indigo-300 hover:text-indigo-200">Proposta de cada serviço</a></li>
          <li><a href="#registro" class="text-indigo-300 hover:text-indigo-200">Registro e diário</a></li>
          <li><a href="#listas" class="text-indigo-300 hover:text-indigo-200">Watchlist e listas</a></li>
          <li><a href="#series" class="text-indigo-300 hover:text-indigo-200">Filmes e séries</a></li>
          <li><a href="#privacidade" class="text-indigo-300 hover:text-indigo-200">Privacidade e compartilhamento</a></li>
          <li><a href="#custo" class="text-indigo-300 hover:text-indigo-200">Custo</a></li>
          <li><a href="#quando-escolher" class="text-indigo-300 hover:text-indigo-200">Quando escolher cada um</a></li>
          <li><a href="#fontes" class="text-indigo-300 hover:text-indigo-200">Fontes e verificação</a></li>
        </ul>
      </nav>

      <section id="proposta" class="space-y-3">
        <h2 class="text-2xl font-semibold">Proposta de cada serviço</h2>
        <p class="text-slate-300">
          O Letterboxd se apresenta como uma rede social global de discussão e descoberta de cinema. Segundo a sua página
          Sobre, é possível acompanhar amigos, manter uma watchlist de filmes que você quer ver e criar listas sobre qualquer
          tema. O centro da experiência é o cinema, com avaliações, críticas e um diário de filmes assistidos.
        </p>
        <p class="text-slate-300">
          O Watchltr tem outro foco. Ele existe para reduzir o esforço de registrar uma indicação, seja ela um print de conversa,
          um título digitado ou um link. A captura vem antes da organização, e a identificação por IA é opcional, com aviso de
          custo e confirmação do usuário. O Watchltr trata filmes e séries no mesmo lugar, e não é uma rede social de críticas.
        </p>
        <p class="text-slate-300">
          Em resumo, o Letterboxd é mais forte na discussão e no diário de cinema. O Watchltr é mais forte na captura rápida e na
          organização de indicações de filmes e séries.
        </p>
      </section>

      <section id="registro" class="space-y-3">
        <h2 class="text-2xl font-semibold">Registro e diário</h2>
        <p class="text-slate-300">
          No Letterboxd, registrar um filme é chamado de log. Ao usar o botão de log, você informa que assistiu ao filme em
          determinada data. Isso monta o diário, que é um histórico de quando cada filme foi visto. O log também pode incluir
          nota, avaliação escrita e tags. A FAQ do Letterboxd explica que registrar o filme com a data é o que monta o diário.
        </p>
        <p class="text-slate-300">
          No Watchltr, o registro é mais simples. Cada obra tem um status: Assistir, Assistindo, Assistido ou Arquivado. Também
          é possível dar uma nota de 1 a 10 e escrever uma observação curta. O objetivo não é o diário detalhado, mas saber o
          que está pendente e o que já foi visto, com o mínimo de passos.
        </p>
        <p class="text-slate-300">
          Se você quer escrever críticas longas e acompanhar o histórico de cada sessão, o diário do Letterboxd é a ferramenta
          mais adequada. Se quer guardar indicações rapidamente e decidir o que ver, o Watchltr cumpre melhor esse papel.
        </p>
      </section>

      <section id="listas" class="space-y-3">
        <h2 class="text-2xl font-semibold">Watchlist e listas</h2>
        <p class="text-slate-300">
          Os dois serviços têm uma watchlist. No Letterboxd, ela guarda os filmes que você quer ver, e a página de boas-vindas
          explica que, ao registrar ou marcar um filme como assistido, ele sai da watchlist e passa para os filmes assistidos.
          Também é possível criar listas, públicas ou privadas, para agrupar filmes por tema.
        </p>
        <p class="text-slate-300">
          No Watchltr, cada conta tem uma lista padrão, que não pode ser excluída, e é possível criar quantas listas quiser. Cada
          obra tem status, nota e observação, e pode ser fixada no topo, movida ou copiada entre listas. A organização acontece
          dentro de uma lista de filmes e séries, com o mesmo critério para os dois tipos de obra.
        </p>
        <p class="text-slate-300">
          A diferença prática é o ponto de partida. O Letterboxd começa pelo catálogo de cinema e pela comunidade. O Watchltr
          começa pela indicação que chegou, seja ela qual for.
        </p>
      </section>

      <section id="series" class="space-y-3">
        <h2 class="text-2xl font-semibold">Filmes e séries</h2>
        <p class="text-slate-300">
          O Letterboxd se apresenta como uma rede de cinema. A própria descrição do serviço, em sua página Sobre, foca em filmes,
          e a discussão da comunidade gira em torno deles. Quem acompanha séries com frequência pode achar o recorte limitado.
          Essa é uma leitura do foco declarado, e não uma afirmação de que o serviço não aceita séries em nenhum caso.
        </p>
        <p class="text-slate-300">
          O Watchltr trata filmes e séries como obras do mesmo catálogo, validadas pelo TMDB. Ao identificar uma indicação, o app
          mostra o tipo de cada resultado, para que você confirme se é filme ou série antes de salvar. Assim, uma lista pode
          misturar os dois tipos sem confusão.
        </p>
      </section>

      <section id="privacidade" class="space-y-3">
        <h2 class="text-2xl font-semibold">Privacidade e compartilhamento</h2>
        <p class="text-slate-300">
          O Letterboxd permite listas públicas ou privadas, e a sua política de privacidade cobre o site, o aplicativo e a API.
          Essas opções são relevantes para quem quer manter parte do histórico restrita.
        </p>
        <p class="text-slate-300">
          No Watchltr, as listas podem ser compartilhadas com outros membros em modo somente leitura. Quem vê a lista enxerga o
          nome, a descrição, a contagem e as obras. Notas, status, datas e observações nunca são exibidos. O compartilhamento
          vem ligado por padrão e pode ser desligado no perfil. Essa escolha vale a pena conferir logo no começo.
        </p>
        <p class="text-slate-300">
          Para saber como cada serviço trata os dados pessoais, leia a política de privacidade do Letterboxd e a do Watchltr. A
          do Watchltr lista os serviços externos que recebem dados, como o TMDB e a OpenAI, quando a identificação por IA é usada.
        </p>
      </section>

      <section id="custo" class="space-y-3">
        <h2 class="text-2xl font-semibold">Custo</h2>
        <p class="text-slate-300">
          O Letterboxd informa, em sua página Sobre, que o uso é gratuito e que algumas funções estão disponíveis em contas
          Pro ou Patron. Os recursos de cada plano podem mudar, então confira a página atual antes de decidir.
        </p>
        <p class="text-slate-300">
          As páginas públicas do Watchltr, nesta data, não descrevem planos pagos. O app usa uma identificação por IA com limite
          diário de dez usos por pessoa, precedida de um aviso de custo e de confirmação antes de cada uso. Essa informação também pode mudar, por
          isso confira a página de perguntas frequentes para a versão atual.
        </p>
      </section>

      <section id="quando-escolher" class="space-y-3">
        <h2 class="text-2xl font-semibold">Quando escolher cada um</h2>
        <ul class="list-disc space-y-2 pl-5 text-slate-300">
          <li>
            <strong class="text-slate-100">Escolha o Letterboxd</strong> se você quer escrever críticas, acompanhar um diário de
            filmes e participar de uma comunidade de cinema.
          </li>
          <li>
            <strong class="text-slate-100">Escolha o Watchltr</strong> se você recebe muitas indicações por prints e conversas,
            assiste a filmes e séries e quer decidir o que ver com pouco esforço.
          </li>
          <li>
            <strong class="text-slate-100">Use os dois</strong> se quer a comunidade e a discussão do Letterboxd e, ao mesmo tempo,
            uma lista prática de indicações no Watchltr. Eles não competem no mesmo ponto.
          </li>
        </ul>
        <p class="text-slate-300">
          Antes de decidir, teste cada um por uma semana com as indicações que você realmente recebe. A ferramenta certa é a que
          você continua usando depois da primeira semana.
        </p>
      </section>

      <section id="fontes" class="space-y-3">
        <h2 class="text-2xl font-semibold">Fontes e verificação</h2>
        <p class="text-slate-300">
          As informações sobre o Letterboxd foram conferidas nas páginas públicas do próprio site em 11 de dezembro de 2026.
          Recursos do Watchltr foram conferidos no código do projeto e nas páginas do próprio site.
        </p>
        <ul class="list-disc space-y-2 pl-5 text-slate-300">
          <li>
            Letterboxd, página Sobre, com a descrição do serviço e as informações de custo (em inglês):
            <a href="https://letterboxd.com/about/" target="_blank" rel="noopener noreferrer" class="text-indigo-300 underline hover:text-indigo-200">letterboxd.com/about</a>
          <li>
            Letterboxd, página de boas-vindas, sobre a watchlist e a passagem para os filmes assistidos (em inglês):
            <a href="https://letterboxd.com/welcome/" target="_blank" rel="noopener noreferrer" class="text-indigo-300 underline hover:text-indigo-200">letterboxd.com/welcome</a>
          </li>
          </li>
        </ul>
      </section>

      <section class="space-y-3">
        <p class="text-slate-300">
          Para organizar a sua lista de indicações no Watchltr, leia
          <RouterLink :to="{ name: 'guide-watchlist' }" class="text-indigo-300 underline hover:text-indigo-200">
            O que é uma watchlist e como montar a sua
          </RouterLink>
          . Para compartilhar listas com cuidado, veja o guia
          <RouterLink :to="{ name: 'guide-listas-compartilhadas' }" class="text-indigo-300 underline hover:text-indigo-200">
            Como organizar filmes e séries com amigos
          </RouterLink>
          .
        </p>
      </section>
      <RelatedPages />
    </article>
  </PublicPageLayout>
</template>
