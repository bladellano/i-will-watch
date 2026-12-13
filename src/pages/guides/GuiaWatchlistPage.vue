<script setup lang="ts">
import { useHead } from '@unhead/vue'
import { RouterLink } from 'vue-router'
import PublicPageLayout from '@/components/public/PublicPageLayout.vue'
import PublicBreadcrumb from '@/components/public/PublicBreadcrumb.vue'
import RelatedPages from '@/components/public/RelatedPages.vue'
import { guideHead } from '@/seo/structured-data'

useHead(guideHead('guideWatchlist'))
</script>

<template>
  <PublicPageLayout>
    <article class="space-y-8">
      <header class="space-y-3">
        <PublicBreadcrumb :items="[{ label: 'Início', name: 'landing' }, { label: 'Guias', name: 'guides' }, { label: 'O que é uma watchlist e como montar a sua' }]" />
        <p class="text-sm text-slate-400">Publicado em 11 de dezembro de 2026</p>
        <h1 class="text-3xl font-bold leading-tight">O que é uma watchlist e como montar a sua no Watchltr</h1>
        <p class="text-slate-300">
          Uma watchlist é a lista de filmes e séries que você quer assistir mais tarde. Parece simples, mas faz diferença:
          ela transforma uma indicação solta em uma decisão que você pode tomar quando tiver tempo. Este guia explica o
          conceito, mostra onde as indicações costumam se perder e ensina um jeito prático de montar a sua, com um exemplo
          no Watchltr.
        </p>
      </header>

      <nav aria-label="Índice do guia" class="rounded-lg border border-slate-800 p-5">
        <p class="mb-2 font-semibold">Neste guia</p>
        <ul class="list-disc space-y-1 pl-5 text-slate-300">
          <li><a href="#o-que-e" class="text-indigo-300 hover:text-indigo-200">O que é uma watchlist</a></li>
          <li><a href="#para-que-serve" class="text-indigo-300 hover:text-indigo-200">Para que ela serve</a></li>
          <li><a href="#onde-se-perdem" class="text-indigo-300 hover:text-indigo-200">Onde as indicações se perdem</a></li>
          <li><a href="#como-montar" class="text-indigo-300 hover:text-indigo-200">Como montar a sua em cinco passos</a></li>
          <li><a href="#exemplo" class="text-indigo-300 hover:text-indigo-200">Exemplo prático no Watchltr</a></li>
          <li><a href="#erros-comuns" class="text-indigo-300 hover:text-indigo-200">Erros comuns</a></li>
          <li><a href="#fontes" class="text-indigo-300 hover:text-indigo-200">Fontes</a></li>
        </ul>
      </nav>

      <section id="o-que-e" class="space-y-3">
        <h2 class="text-2xl font-semibold">O que é uma watchlist</h2>
        <p class="text-slate-300">
          Watchlist é o nome, em inglês, para uma lista de observação: um lugar para guardar os títulos que você pretende
          assistir. A central de ajuda da IMDb descreve a sua Watchlist como um espaço para acompanhar os filmes e séries que
          você quer ver, separado do histórico do que já foi visto.
        </p>
        <p class="text-slate-300">
          Os serviços de streaming têm recursos parecidos, com nomes diferentes. A Netflix chama o seu como Minha Lista, e a
          Disney+ usa o nome Watchlist. A ideia é a mesma em todos: guardar para depois o que despertou o seu interesse, sem
          depender da memória.
        </p>
        <p class="text-slate-300">
          Vale separar a watchlist dos favoritos. Os favoritos reúnem o que você já ama e costuma rever. A watchlist reúne o que
          ainda não foi visto. Um título pode estar nas duas listas, em momentos diferentes da sua vida.
        </p>
      </section>

      <section id="para-que-serve" class="space-y-3">
        <h2 class="text-2xl font-semibold">Para que ela serve</h2>
        <p class="text-slate-300">
          O problema mais comum não é falta de opção. É excesso. Quando chega uma indicação e não há um lugar para guardá-la,
          ela some no meio de conversas, prints e abas abertas. Uma watchlist resolve três coisas ao mesmo tempo.
        </p>
        <ul class="list-disc space-y-2 pl-5 text-slate-300">
          <li>Ela impede que a indicação se perca, porque cada título vira um item com nome.</li>
          <li>Ela acelera a escolha, porque, na hora de assistir, você consulta uma lista curta em vez de vasculhar o catálogo.</li>
          <li>Ela preserva o histórico, porque, ao marcar um título como assistido, você sabe o que já viu e o que ainda falta.</li>
        </ul>
        <p class="text-slate-300">
          Há ainda um efeito menos óbvio. Quem tem uma lista organizada costuma assistir ao que realmente quer, e não ao que
          apareceu primeiro na tela. A escolha deixa de ser um esforço toda vez que o fim de semana começa.
        </p>
      </section>

      <section id="onde-se-perdem" class="space-y-3">
        <h2 class="text-2xl font-semibold">Onde as indicações se perdem</h2>
        <p class="text-slate-300">
          Antes de montar uma lista, convém mapear por onde as indicações chegam. Para a maioria das pessoas, elas aparecem em
          pelo menos um destes lugares:
        </p>
        <ul class="list-disc space-y-2 pl-5 text-slate-300">
          <li>Prints de conversas no celular, que se acumulam na galeria e raramente voltam a ser abertos.</li>
          <li>Mensagens de amigos e familiares, que ficam enterradas em grupos com muitas outras mensagens.</li>
          <li>Recomendações de críticos, podcasts e vídeos, lembradas no momento e esquecidas no dia seguinte.</li>
          <li>Abas do navegador, que são fechadas sem que a indicação tenha sido guardada em lugar nenhum.</li>
          <li>A própria memória, que falha justamente quando você abre o streaming e não lembra o nome do título.</li>
        </ul>
        <p class="text-slate-300">
          Quanto mais fontes, maior a chance de perder alguma indicação. O primeiro passo é ter um único destino para tudo, e
          a lista cumpre esse papel.
        </p>
        <p class="text-slate-300">
          Um teste simples ajuda a reconhecer o problema. Pense na última indicação que recebeu. Você lembra do título, de quem
          recomendou e se já a procurou? Se a resposta for não para as três perguntas, a indicação se perdeu, e vale ajustar o
          método antes que a próxima chegue.
        </p>
      </section>

      <section id="como-montar" class="space-y-3">
        <h2 class="text-2xl font-semibold">Como montar a sua em cinco passos</h2>
        <p class="text-slate-300">
          O método abaixo não depende de ferramenta. Ele funciona em um caderno, em uma planilha ou em um aplicativo.
        </p>
        <ol class="list-decimal space-y-3 pl-5 text-slate-300">
          <li>
            <strong class="text-slate-100">Escolha um lugar só.</strong> Defina onde a sua lista vai morar. Quanto menos lugares
            existirem, menor a chance de uma indicação ficar para trás.
          </li>
          <li>
            <strong class="text-slate-100">Registre na hora.</strong> Anote o título assim que receber a indicação, mesmo sem
            ter tempo de ver. Um nome basta para começar. Se houver um print, guarde o print junto ao registro.
          </li>
          <li>
            <strong class="text-slate-100">Separe só o necessário.</strong> Algumas pessoas criam uma lista para filmes e outra
            para séries. Outras separam por contexto, como o que assistir sozinho e o que assistir em casal ou com amigos. Comece
            com uma lista e divida quando sentir falta.
          </li>
          <li>
            <strong class="text-slate-100">Atualize o status.</strong> Quando começar um título, marque-o como em andamento.
            Quando terminar, marque-o como assistido. Se desistir dele, use o status arquivado, em vez de deixá-lo parado.
          </li>
          <li>
            <strong class="text-slate-100">Revise uma vez por mês.</strong> Retire o que perdeu o interesse e reordene o que
            tem prioridade. Uma lista longa demais deixa de ajudar, porque ninguém tem coragem de percorrê-la.
          </li>
        </ol>
        <p class="text-slate-300">
          Não é preciso aplicar os cinco passos de uma vez. Comece registrando as próximas indicações por uma semana e, depois,
          ajuste o que não funcionou. Se faltou tempo para classificar, simplifique as listas. Se sobrou muita coisa parada,
          faça a revisão com mais frequência. O método serve à sua rotina, e não o contrário.
        </p>
      </section>

      <section id="exemplo" class="space-y-3">
        <h2 class="text-2xl font-semibold">Exemplo prático no Watchltr</h2>
        <p class="text-slate-300">
          No Watchltr, o registro começa pela captura. Imagine que um amigo enviou um print de uma conversa com três títulos
          recomendados. Você abre o app no celular e envia a imagem. A captura é salva primeiro, sem usar inteligência
          artificial, e fica pendente até você decidir o próximo passo.
        </p>
        <p class="text-slate-300">
          Quando quiser, toque em identificar com IA e confirme o aviso de custo. A IA propõe os títulos que aparecem na imagem,
          e cada um é validado no catálogo do TMDB antes de ser mostrado. Você vê os resultados e escolhe o que quer salvar. A
          IA nunca adiciona nada à sua lista sozinha.
        </p>
        <p class="text-slate-300">
          Se preferir, pode digitar o nome do título e fazer a busca manual, que não usa IA. Os dois caminhos chegam ao mesmo
          resultado: um título confirmado na lista escolhida, com o status Assistir.
        </p>
        <p class="text-slate-300">
          Ao final, a imagem da captura é apagada do armazenamento, porque ela já cumpriu o seu papel. O que fica é o registro
          organizado.
        </p>
        <p class="text-slate-300">
          Compare esse caminho com o hábito mais comum. A imagem fica na galeria, a conversa segue, e a indicação só volta à
          mente semanas depois, quando alguém pergunta se você já viu o título. Com uma lista, a mesma indicação fica no mesmo
          lugar, com o status que você definiu, pronta para a próxima escolha de fim de semana.
        </p>
      </section>

      <section id="erros-comuns" class="space-y-3">
        <h2 class="text-2xl font-semibold">Erros comuns</h2>
        <ul class="list-disc space-y-2 pl-5 text-slate-300">
          <li>
            <strong class="text-slate-100">Guardar tudo e nunca revisar.</strong> A lista cresce, e o que está no fim dela
            nunca é escolhido. A revisão mensal evita esse acúmulo.
          </li>
          <li>
            <strong class="text-slate-100">Criar muitas listas no primeiro dia.</strong> Dez listas vazias ou quase vazias não
            ajudam. Comece com uma e aumente conforme a necessidade real.
          </li>
          <li>
            <strong class="text-slate-100">Confundir favoritos com watchlist.</strong> Misturar as duas coisas faz a lista de
            assistir parecer maior do que é, ou esconde o que você ainda não viu.
          </li>
          <li>
            <strong class="text-slate-100">Não registrar o que foi visto.</strong> Sem o status assistido, você perde a memória
            do que já assistiu e pode repetir um título sem perceber.
          </li>
          <li>
            <strong class="text-slate-100">Esperar a lista ficar perfeita.</strong> Uma lista imperfeita, usada toda semana, ajuda
            mais do que uma estrutura ideal que nunca sai do papel. Os ajustes vêm com o uso.
          </li>
        </ul>
      </section>

      <section class="space-y-3">
        <p class="text-slate-300">
          Para ver como organizar listas com filmes e séries em outras situações, leia o guia
          <RouterLink :to="{ name: 'guide-criar-lista' }" class="text-indigo-300 underline hover:text-indigo-200">
            Como criar uma lista de filmes para assistir
          </RouterLink>
          . Para entender a forma de registrar indicações no app, veja a
          <RouterLink :to="{ name: 'landing' }" class="text-indigo-300 underline hover:text-indigo-200">página inicial</RouterLink>.
          Se tiver dúvidas sobre o funcionamento, as
          <RouterLink :to="{ name: 'faq' }" class="text-indigo-300 underline hover:text-indigo-200">perguntas frequentes</RouterLink>
          respondem às mais comuns.
        </p>
      </section>

      <section id="fontes" class="space-y-3">
        <h2 class="text-2xl font-semibold">Fontes</h2>
        <ul class="list-disc space-y-2 pl-5 text-slate-300">
          <li>
            IMDb, Central de ajuda, perguntas frequentes sobre a Watchlist (em inglês):
            <a href="https://help.imdb.com/article/imdb/track-movies-tv/watchlist-faq/G9PA556494DM8YBA" target="_blank" rel="noopener noreferrer" class="text-indigo-300 underline hover:text-indigo-200">help.imdb.com</a>
          </li>
          <li>
            Netflix, Central de ajuda, como usar Minha Lista (em inglês):
            <a href="https://help.netflix.com/node/10523" target="_blank" rel="noopener noreferrer" class="text-indigo-300 underline hover:text-indigo-200">help.netflix.com</a>
          </li>
          <li>
            Disney+, Central de ajuda, gerenciar a Watchlist (em inglês):
            <a href="https://help.disneyplus.com/article/disneyplus-managing-watchlist" target="_blank" rel="noopener noreferrer" class="text-indigo-300 underline hover:text-indigo-200">help.disneyplus.com</a>
          </li>
        </ul>
      </section>
      <RelatedPages />
    </article>
  </PublicPageLayout>
</template>
