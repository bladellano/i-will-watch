<script setup lang="ts">
import { useHead } from '@unhead/vue'
import { RouterLink } from 'vue-router'
import PublicPageLayout from '@/components/public/PublicPageLayout.vue'
import PublicBreadcrumb from '@/components/public/PublicBreadcrumb.vue'
import RelatedPages from '@/components/public/RelatedPages.vue'
import { guideHead } from '@/seo/structured-data'

useHead(guideHead('guideListaSeries'))
</script>

<template>
  <PublicPageLayout>
    <article class="space-y-8">
      <header class="space-y-3">
        <PublicBreadcrumb :items="[{ label: 'Início', name: 'landing' }, { label: 'Guias', name: 'guides' }, { label: 'Lista de séries para assistir: como acompanhar temporadas sem se perder' }]" />
        <p class="text-sm text-slate-400">Publicado em 11 de dezembro de 2026</p>
        <h1 class="text-3xl font-bold leading-tight">Lista de séries para assistir no Watchltr: como acompanhar temporadas sem se perder</h1>
        <p class="text-slate-300">
          Uma série pede mais do que um filme. São temporadas, episódios e, às vezes, anos de espera entre uma e outra. Uma
          lista de séries bem feita diz o que está para começar, o que está em andamento e o que já foi concluído. Este guia
          mostra como estruturar essa lista, como registrar o progresso e como evitar que séries abandonadas se acumulem.
        </p>
      </header>

      <nav aria-label="Índice do guia" class="rounded-lg border border-slate-800 p-5">
        <p class="mb-2 font-semibold">Neste guia</p>
        <ul class="list-disc space-y-1 pl-5 text-slate-300">
          <li><a href="#diferenca" class="text-indigo-300 hover:text-indigo-200">Por que séries pedem outra organização</a></li>
          <li><a href="#estrutura" class="text-indigo-300 hover:text-indigo-200">Estrutura de uma lista de séries</a></li>
          <li><a href="#progresso" class="text-indigo-300 hover:text-indigo-200">Como registrar o progresso</a></li>
          <li><a href="#no-watchltr" class="text-indigo-300 hover:text-indigo-200">Como fazer no Watchltr</a></li>
          <li><a href="#abandonadas" class="text-indigo-300 hover:text-indigo-200">Séries abandonadas e revisão</a></li>
          <li><a href="#erros" class="text-indigo-300 hover:text-indigo-200">Erros comuns</a></li>
          <li><a href="#fontes" class="text-indigo-300 hover:text-indigo-200">Fontes</a></li>
        </ul>
      </nav>

      <section id="diferenca" class="space-y-3">
        <h2 class="text-2xl font-semibold">Por que séries pedem outra organização</h2>
        <p class="text-slate-300">
          Um filme é um item só: você assiste e pronto. Uma série é um conjunto de episódios que se espalha pelo tempo. Isso
          muda a forma de organizar. Uma série pode estar em andamento por meses, pode ter pausas entre temporadas e pode ser
          retomada depois de anos. Além disso, o ritmo de uma série depende da semana, e não de uma noite só. Uma lista que trata série como filme perde essas informações, e a série some ou fica parada
          sem que você perceba.
        </p>
        <p class="text-slate-300">
          Esse é um dos motivos pelos quais muitas pessoas têm uma lista de séries cheia de títulos começados e nunca
          concluídos. O problema não é de disciplina. É falta de estrutura para ver o que está em andamento.
        </p>
      </section>

      <section id="estrutura" class="space-y-3">
        <h2 class="text-2xl font-semibold">Estrutura de uma lista de séries</h2>
        <p class="text-slate-300">
          Uma boa lista de séries separa o que você vai começar do que já está em curso. Três grupos costumam bastar:
        </p>
        <ul class="list-disc space-y-2 pl-5 text-slate-300">
          <li>
            <strong class="text-slate-100">Para começar.</strong> Séries que você quer ver, mas ainda não começou. Entram com o
            status Assistir.
          </li>
          <li>
            <strong class="text-slate-100">Em andamento.</strong> Séries que você está vendo agora, com um ou mais episódios
            assistidos. Usam o status Assistindo.
          </li>
          <li>
            <strong class="text-slate-100">Concluídas ou arquivadas.</strong> Séries terminadas, com nota, ou que você decidiu
            deixar de lado por enquanto. Usam os status Assistido ou Arquivado.
          </li>
        </ul>
        <p class="text-slate-300">
          Com esses três grupos, a escolha fica direta. Se há uma série em andamento que você quer retomar, ela vem antes de
          começar uma nova. Se não há nenhuma, a lista para começar mostra as próximas opções.
        </p>
        <h3 class="text-xl font-semibold">Exemplo de lista de séries</h3>
        <p class="text-slate-300">
          Imagine uma lista chamada Séries para acompanhar, com seis títulos. Duas estão em Assistindo: uma está na segunda
          temporada, no episódio cinco, e a outra na primeira temporada, no episódio dois. Três estão em Assistir, e a série
          mais importante, fixada no topo, é uma que você decidiu começar no próximo fim de semana. A última está Arquivada,
          porque você decidiu pausá-la até o ano que vem. Ao abrir a lista, você sabe o que retomar e o que começar sem precisar
          procurar nada.
        </p>
      </section>

      <section id="progresso" class="space-y-3">
        <h2 class="text-2xl font-semibold">Como registrar o progresso</h2>
        <p class="text-slate-300">
          Registrar progresso não precisa ser detalhado a ponto de anotar cada episódio. Serviços dedicados a séries costumam
          mostrar o progresso em forma de percentual, de episódios assistidos e de episódios restantes. O Trakt, por exemplo,
          exibe para cada série ou temporada a porcentagem assistida, a quantidade de episódios vistos e a quantidade que
          falta. Essa informação ajuda a decidir se vale retomar uma série e mostra, de relance, quantas séries realmente estão em curso.
        </p>
        <p class="text-slate-300">
          Em uma lista pessoal, o registro pode ser mais simples: o status da série e uma observação curta sobre onde você parou.
          Por exemplo, "temporada 2, episódio 5". Essa anotação é suficiente para retomar sem reassistir o que já foi visto.
        </p>
        <p class="text-slate-300">
          Outra forma de manter o controle é marcar a série como Assistindo apenas quando você começou de fato. Séries apenas
          planejadas ficam em Assistir. Assim, o status Assistindo continua significando algo.
        </p>
      </section>

      <section id="no-watchltr" class="space-y-3">
        <h2 class="text-2xl font-semibold">Como fazer no Watchltr</h2>
        <p class="text-slate-300">
          No Watchltr, o status fica no título, e não no episódio. Isso significa que a série inteira recebe um dos quatro
          status: Assistir, Assistindo, Assistido ou Arquivado. Para controlar o progresso dentro da série, use as observações
          da obra, como a temporada e o episódio em que você parou.
        </p>
        <p class="text-slate-300">
          Para montar a lista, crie uma lista de séries, por exemplo Séries para acompanhar, e adicione cada título pela busca
          manual, que encontra a série no catálogo do TMDB. Ao começar uma série, troque o status para Assistindo. Quando
          terminar, marque como Assistido e registre a nota. Se parar no meio sem pretensão de voltar tão cedo, use Arquivado.
        </p>
        <p class="text-slate-300">
          Antes de retomar uma série em andamento, releia a observação com a temporada e o episódio em que você parou. Assistir
          ao último episódio registrado costuma dar o contexto necessário. Essa rotina curta evita a confusão de voltar meses
          depois sem lembrar do rumo da história.
        </p>
        <p class="text-slate-300">
          Se quiser separar séries de filmes, crie uma lista para cada tipo. Cada lista é independente, e a lista padrão de
          cada conta pode ser usada como ponto de partida. A separação ajuda a não misturar um filme que dura duas horas com uma
          temporada que dura semanas.
        </p>
      </section>

      <section id="abandonadas" class="space-y-3">
        <h2 class="text-2xl font-semibold">Séries abandonadas e revisão</h2>
        <p class="text-slate-300">
          Séries em andamento costumam ficar paradas sem que você tome uma decisão. A revisão ajuda a corrigir isso. Uma vez
          por mês, abra a lista Assistindo e pergunte, para cada série: eu ainda quero continuar? Se a resposta for sim, deixe
          como está e anote onde parou. Se for não, arquive a série, em vez de deixá-la como pendência.
        </p>
        <p class="text-slate-300">
          Arquivar não é apagar. A série continua na lista e pode voltar a Assistindo quando você quiser. O que muda é que ela
          deixa de pressionar a sua rotina. Esse gesto pequeno reduz a sensação de dívida com as séries que você não termina.
        </p>
        <p class="text-slate-300">
          Quando uma série ganha uma nova temporada, vale revisar o status. Uma obra marcada como Assistido pode voltar a
          Assistindo se você quiser continuar, e uma série arquivada pode voltar a Assistir quando fizer sentido retomá-la.
          Essa revisão evita que a lista reflita uma situação antiga.
        </p>
        <p class="text-slate-300">
          Vale ainda acompanhar as séries da lista Assistir. Se uma delas está há muito tempo sem começar, é possível que ela
          já não seja uma prioridade. Mantenha no máximo três séries fixadas por vez, para que a fixação continue destacando o
          que importa.
        </p>
      </section>

      <section id="erros" class="space-y-3">
        <h2 class="text-2xl font-semibold">Erros comuns</h2>
        <ul class="list-disc space-y-2 pl-5 text-slate-300">
          <li>
            <strong class="text-slate-100">Ter séries em Assistindo que você não vê há meses.</strong> O status deixa de ser
            verdadeiro. Revise e arquive o que parou.
          </li>
          <li>
            <strong class="text-slate-100">Tentar anotar cada episódio.</strong> O registro se torna uma tarefa, e a lista
            perde a utilidade. Uma observação com a temporada e o episódio costuma bastar.
          </li>
          <li>
            <strong class="text-slate-100">Começar muitas séries ao mesmo tempo.</strong> Quando há quatro ou cinco séries em
            Assistindo, nenhuma recebe atenção suficiente. Mantenha poucas em andamento e deixe as outras em Assistir.
          </li>
          <li>
            <strong class="text-slate-100">Misturar séries e filmes na mesma lista sem critério.</strong> Quando os dois tipos
            ficam juntos, o planejamento das séries se perde entre as duas durações.
          </li>
        </ul>
      </section>

      <section class="space-y-3">
        <p class="text-slate-300">
          Para uma visão geral de como organizar listas, leia
          <RouterLink :to="{ name: 'guide-criar-lista' }" class="text-indigo-300 underline hover:text-indigo-200">
            Como criar uma lista de filmes para assistir
          </RouterLink>
          . Para acompanhar séries em andamento com mais detalhes, veja o guia
          <RouterLink :to="{ name: 'guide-acompanhar-series' }" class="text-indigo-300 underline hover:text-indigo-200">
            Como acompanhar séries em andamento
          </RouterLink>
          . Se quiser entender o que o Watchltr registra, a
          <RouterLink :to="{ name: 'faq' }" class="text-indigo-300 underline hover:text-indigo-200">página de perguntas frequentes</RouterLink>
          responde às dúvidas mais comuns.
        </p>
      </section>

      <section id="fontes" class="space-y-3">
        <h2 class="text-2xl font-semibold">Fontes</h2>
        <ul class="list-disc space-y-2 pl-5 text-slate-300">
          <li>
            Trakt, página de listas e watchlist, que remove o item quando você assiste a um episódio dele (em inglês):
            <a href="https://trakt.tv/b/lists" target="_blank" rel="noopener noreferrer" class="text-indigo-300 underline hover:text-indigo-200">trakt.tv</a>
          </li>
          <li>
            Trakt, fórum de ajuda sobre o histórico assistido e o progresso por série (em inglês):
            <a href="https://forums.trakt.tv/t/how-to-build-your-watched-history/19078" target="_blank" rel="noopener noreferrer" class="text-indigo-300 underline hover:text-indigo-200">forums.trakt.tv</a>
          </li>
          <li>
            TMDB, perguntas frequentes para desenvolvedores, sobre o uso do catálogo (em inglês):
            <a href="https://developer.themoviedb.org/docs/faq" target="_blank" rel="noopener noreferrer" class="text-indigo-300 underline hover:text-indigo-200">developer.themoviedb.org</a>
          </li>
        </ul>
      </section>
      <RelatedPages />
    </article>
  </PublicPageLayout>
</template>
