<script setup lang="ts">
import { useHead } from '@unhead/vue'
import { RouterLink } from 'vue-router'
import PublicPageLayout from '@/components/public/PublicPageLayout.vue'
import PublicBreadcrumb from '@/components/public/PublicBreadcrumb.vue'
import RelatedPages from '@/components/public/RelatedPages.vue'
import { guideHead } from '@/seo/structured-data'

useHead(guideHead('guideAcompanharSeries'))
</script>

<template>
  <PublicPageLayout>
    <article class="space-y-8">
      <header class="space-y-3">
        <PublicBreadcrumb :items="[{ label: 'Início', name: 'landing' }, { label: 'Guias', name: 'guides' }, { label: 'Como acompanhar séries em andamento: temporadas, episódios e status' }]" />
        <p class="text-sm text-slate-400">Publicado em 11 de dezembro de 2026</p>
        <h1 class="text-3xl font-bold leading-tight">Como acompanhar séries em andamento no Watchltr: temporadas, episódios e status</h1>
        <p class="text-slate-300">
          Começar uma série é fácil. Difícil é saber, semanas depois, onde você parou, o que falta ver e se ainda vale a pena
          continuar. Este guia mostra como acompanhar séries em andamento de forma leve, com um status claro e uma observação
          curta, sem transformar o registro em uma tarefa diária.
        </p>
      </header>

      <nav aria-label="Índice do guia" class="rounded-lg border border-slate-800 p-5">
        <p class="mb-2 font-semibold">Neste guia</p>
        <ul class="list-disc space-y-1 pl-5 text-slate-300">
          <li><a href="#por-que-se-perde" class="text-indigo-300 hover:text-indigo-200">Por que a série em andamento se perde</a></li>
          <li><a href="#niveis" class="text-indigo-300 hover:text-indigo-200">Três níveis de acompanhamento</a></li>
          <li><a href="#progresso" class="text-indigo-300 hover:text-indigo-200">O que registrar sobre o progresso</a></li>
          <li><a href="#status" class="text-indigo-300 hover:text-indigo-200">Quando mudar o status</a></li>
          <li><a href="#no-watchltr" class="text-indigo-300 hover:text-indigo-200">Como acompanhar no Watchltr</a></li>
          <li><a href="#retomar" class="text-indigo-300 hover:text-indigo-200">Como retomar depois de uma pausa</a></li>
          <li><a href="#erros" class="text-indigo-300 hover:text-indigo-200">Erros comuns</a></li>
          <li><a href="#fontes" class="text-indigo-300 hover:text-indigo-200">Fontes</a></li>
        </ul>
      </nav>

      <section id="por-que-se-perde" class="space-y-3">
        <h2 class="text-2xl font-semibold">Por que a série em andamento se perde</h2>
        <p class="text-slate-300">
          Uma série em andamento tem uma vantagem e uma armadilha. A vantagem é que ela dá continuidade: cada episódio puxa o
          próximo. A armadilha é que a pausa, seja uma semana ou um mês, quebra o ritmo. Quando você volta, já não lembra
          dos nomes dos personagens, nem do que aconteceu no episódio anterior. A série fica parada, e a sensação de dívida
          cresce.
        </p>
        <p class="text-slate-300">
          Esse ciclo aparece em muitas listas: séries começadas, algumas assistidas pela metade, outras que já não se sabe se
          valem a pena. O acompanhamento não precisa ser perfeito. Ele só precisa dar uma resposta rápida para a pergunta
          onde eu parei?
        </p>
      </section>

      <section id="niveis" class="space-y-3">
        <h2 class="text-2xl font-semibold">Três níveis de acompanhamento</h2>
        <p class="text-slate-300">
          Há três níveis de detalhe possíveis, e cada pessoa escolhe o que cabe na própria rotina:
        </p>
        <ul class="list-disc space-y-2 pl-5 text-slate-300">
          <li>
            <strong class="text-slate-100">Nível básico.</strong> Apenas o status da série: Assistindo, Assistido ou Arquivado.
            Serve para quem assiste uma ou duas séries por vez.
          </li>
          <li>
            <strong class="text-slate-100">Nível intermediário.</strong> Status mais uma observação com a temporada e o episódio
            em que você parou. É o nível recomendado para a maioria das pessoas.
          </li>
          <li>
            <strong class="text-slate-100">Nível detalhado.</strong> Status, observação, nota por temporada e data de início.
            Inclui a data em que você terminou a obra, no campo Assistido em. Serve para quem gosta de registrar a evolução da série sem sentir obrigação.
          </li>
        </ul>
        <p class="text-slate-300">
          Vale notar que nem todo serviço de streaming registra o progresso da mesma forma. Ao migrar de uma ferramenta para
          outra, o nível intermediário costuma ser o mais fácil de manter, porque depende apenas de uma frase.
        </p>
        <p class="text-slate-300">
          Começar pelo nível intermediário costuma ser a melhor escolha. Ele responde à pergunta de retomada sem exigir registro
          diário.
        </p>
      </section>

      <section id="progresso" class="space-y-3">
        <h2 class="text-2xl font-semibold">O que registrar sobre o progresso</h2>
        <p class="text-slate-300">
          Serviços dedicados a séries costumam trazer um histórico detalhado. O Trakt, por exemplo, mostra o percentual assistido,
          a quantidade de episódios vistos e a quantidade que falta para cada série ou temporada. Esse tipo de informação é
          útil, mas não é obrigatório para um registro pessoal.
        </p>
        <p class="text-slate-300">
          Para uma lista própria, registre o essencial: a temporada e o episódio em que você parou, em uma frase curta, como
          "temporada 3, episódio 4". Se você terminou a temporada, anote isso também. Essa informação é suficiente para retomar
          sem reassistir.
        </p>
        <p class="text-slate-300">
          Um detalhe útil do Trakt, descrito em seu fórum de ajuda, é que é possível marcar todos os episódios até um ponto da série
          de uma vez. A lógica vale também para uma lista própria: em vez de marcar episódio por episódio, registre o último que
          você viu.
        </p>
      </section>

      <section id="status" class="space-y-3">
        <h2 class="text-2xl font-semibold">Quando mudar o status</h2>
        <p class="text-slate-300">
          O status deve refletir a situação real, e não a intenção. Use Assistir para séries que você ainda não começou. Use
          Assistindo apenas quando já assistiu ao menos um episódio e pretende continuar. Use Assistido quando terminou a série
          inteira ou quando considera a obra concluída para você. Use Arquivado para séries que pausou sem previsão de voltar.
        </p>
        <p class="text-slate-300">
          Uma regra útil é mudar o status no mesmo dia em que a situação mudar. Se você parou uma série, arquive-a naquele
          momento, em vez de esperar uma revisão futura. Assim, a lista continua verdadeira, e o status Assistindo mantém o seu
          sentido.
        </p>
      </section>

      <section id="no-watchltr" class="space-y-3">
        <h2 class="text-2xl font-semibold">Como acompanhar no Watchltr</h2>
        <p class="text-slate-300">
          No Watchltr, o status e a observação ficam no título da série. Como o status é por obra, a melhor prática é usar a
          observação para registrar a temporada e o episódio em que você parou, e revisar esse dado ao retomar.
        </p>
        <p class="text-slate-300">
          Para começar, adicione a série à lista pela busca manual, com o status Assistir. Quando começar a assistir, mude para
          Assistindo e escreva a observação inicial. A cada sessão de episódios, atualize a observação com o último episódio visto.
          Ao terminar a temporada, atualize a observação e siga para a próxima.
        </p>
        <p class="text-slate-300">
          Quando a série chegar ao fim, marque como Assistido e registre a nota geral. Se a série for abandonada, use Arquivado e
          uma observação curta sobre o motivo. Esse motivo ajuda, meses depois, a decidir se vale retomá-la.
        </p>
      </section>

      <section id="retomar" class="space-y-3">
        <h2 class="text-2xl font-semibold">Como retomar depois de uma pausa</h2>
        <p class="text-slate-300">
          Antes de retomar uma série, releia a observação com a temporada e o episódio. Se possível, assista ao último episódio
          registrado para recuperar o contexto. Essa revisão curta evita a sensação de estar perdido e torna o retorno mais
          agradável.
        </p>
        <p class="text-slate-300">
          Se a pausa foi longa, vale também consultar um resumo das temporadas anteriores antes de seguir. Não há nada errado em
          fazer isso. A ideia é reduzir a barreira de entrada para voltar, e não criar uma nova obrigação.
        </p>
      </section>

      <section id="erros" class="space-y-3">
        <h2 class="text-2xl font-semibold">Um exemplo de registro</h2>
        <p class="text-slate-300">
          Imagine uma série que você começou em setembro. Na primeira semana, mudou o status para Assistindo e escreveu a
          observação "temporada 1, episódio 3". Em outubro, a observação passou para "temporada 1, episódio 10", ao final da
          primeira temporada. Em novembro, você fez uma pausa e não voltou. Ao revisar a lista no fim do mês, a série aparece
          com a observação correta, e a decisão é simples: retomar no fim de semana ou arquivar.
        </p>
        <p class="text-slate-300">
          Esse registro leva poucos segundos por semana, e dá o contexto necessário para decidir sem depender de memória. A
          observação não precisa ser perfeita. Ela precisa apenas apontar o ponto de retomada.
        </p>
        <h2 class="text-2xl font-semibold">Quando a série deixa de compensar</h2>
        <p class="text-slate-300">
          Nem toda série merece ser terminada. Se a história perdeu o interesse, se o ritmo ficou arrastado ou se a vida mudou
          e você não tem mais vontade de acompanhar, arquivar é uma decisão legítima. O acompanhamento serve para tomar boas
          escolhas, e não para cobrar uma conclusão.
        </p>
        <p class="text-slate-300">
          Um critério simples ajuda: se você pensa na série com alívio quando ela é arquivada, o arquivamento estava certo. Se
          pensa com vontade de voltar, a série continua viva e merece uma data para retomada, anotada na observação.
        </p>
        <h2 class="text-2xl font-semibold">Erros comuns</h2>
        <ul class="list-disc space-y-2 pl-5 text-slate-300">
          <li>
            <strong class="text-slate-100">Deixar o status Assistindo para séries paradas.</strong> A lista passa a dizer que
            você está em dia com algo que não vê há meses.
          </li>
          <li>
            <strong class="text-slate-100">Tentar registrar todos os episódios.</strong> Quando o registro vira uma tarefa, ele
            deixa de ser feito. O último episódio visto basta.
          </li>
          <li>
            <strong class="text-slate-100">Não anotar o motivo do abandono.</strong> Sem a observação, a decisão de retomar ou não
            fica sem contexto.
          </li>
        </ul>
      </section>

      <section class="space-y-3">
        <p class="text-slate-300">
          Para montar a lista que recebe essas séries, leia
          <RouterLink :to="{ name: 'guide-lista-series' }" class="text-indigo-300 underline hover:text-indigo-200">
            Lista de séries para assistir: como acompanhar temporadas sem se perder
          </RouterLink>
          . Para escolher o que assistir depois de uma pausa, o guia
          <RouterLink :to="{ name: 'guide-o-que-assistir' }" class="text-indigo-300 underline hover:text-indigo-200">
            O que assistir hoje: como escolher um filme ou série sem perder tempo
          </RouterLink>
          ajuda a decidir.
        </p>
      </section>

      <section id="fontes" class="space-y-3">
        <h2 class="text-2xl font-semibold">Fontes</h2>
        <ul class="list-disc space-y-2 pl-5 text-slate-300">
          <li>
            Trakt, fórum de ajuda sobre o histórico assistido e o progresso por série, com percentual e episódios restantes (em inglês):
            <a href="https://forums.trakt.tv/t/how-to-build-your-watched-history/19078" target="_blank" rel="noopener noreferrer" class="text-indigo-300 underline hover:text-indigo-200">forums.trakt.tv</a>
          </li>
          <li>
            Trakt, fórum de ajuda sobre como marcar uma série ou um filme como assistido, incluindo os episódios anteriores (em inglês):
            <a href="https://forums.trakt.tv/t/how-do-i-mark-a-show-or-a-movie-as-watched/107354" target="_blank" rel="noopener noreferrer" class="text-indigo-300 underline hover:text-indigo-200">forums.trakt.tv</a>
          </li>
        </ul>
      </section>
      <RelatedPages />
    </article>
  </PublicPageLayout>
</template>
