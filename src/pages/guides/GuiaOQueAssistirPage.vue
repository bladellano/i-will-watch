<script setup lang="ts">
import { useHead } from '@unhead/vue'
import { RouterLink } from 'vue-router'
import PublicPageLayout from '@/components/public/PublicPageLayout.vue'
import PublicBreadcrumb from '@/components/public/PublicBreadcrumb.vue'
import RelatedPages from '@/components/public/RelatedPages.vue'
import { guideHead } from '@/seo/structured-data'

useHead(guideHead('guideOQueAssistir'))
</script>

<template>
  <PublicPageLayout>
    <article class="space-y-8">
      <header class="space-y-3">
        <PublicBreadcrumb :items="[{ label: 'Início', name: 'landing' }, { label: 'Guias', name: 'guides' }, { label: 'O que assistir hoje: como escolher um filme ou série sem perder tempo' }]" />
        <p class="text-sm text-slate-400">Publicado em 11 de dezembro de 2026</p>
        <h1 class="text-3xl font-bold leading-tight">O que assistir hoje no Watchltr: como escolher um filme ou série sem perder tempo</h1>
        <p class="text-slate-300">
          Quem nunca passou vinte minutos rolando o catálogo sem escolher nada? A sensação é conhecida, e a pesquisa sobre
          escolhas ajuda a explicá-la. Este guia mostra por que decidir o que assistir cansa, o que os estudos dizem sobre isso
          e como usar uma lista já registrada para escolher em menos de um minuto.
        </p>
      </header>

      <nav aria-label="Índice do guia" class="rounded-lg border border-slate-800 p-5">
        <p class="mb-2 font-semibold">Neste guia</p>
        <ul class="list-disc space-y-1 pl-5 text-slate-300">
          <li><a href="#por-que-cansa" class="text-indigo-300 hover:text-indigo-200">Por que escolher cansa</a></li>
          <li><a href="#o-que-os-estudos-dizem" class="text-indigo-300 hover:text-indigo-200">O que os estudos dizem</a></li>
          <li><a href="#escolha-antecipada" class="text-indigo-300 hover:text-indigo-200">Decida antes, escolha depois</a></li>
          <li><a href="#regra" class="text-indigo-300 hover:text-indigo-200">Uma regra simples de escolha</a></li>
          <li><a href="#no-watchltr" class="text-indigo-300 hover:text-indigo-200">Passo a passo no Watchltr</a></li>
          <li><a href="#quando-nao-basta" class="text-indigo-300 hover:text-indigo-200">Quando a lista não basta</a></li>
          <li><a href="#erros" class="text-indigo-300 hover:text-indigo-200">Erros comuns</a></li>
          <li><a href="#fontes" class="text-indigo-300 hover:text-indigo-200">Fontes</a></li>
        </ul>
      </nav>

      <section id="por-que-cansa" class="space-y-3">
        <h2 class="text-2xl font-semibold">Por que escolher cansa</h2>
        <p class="text-slate-300">
          Quando há muitas opções disponíveis, a decisão exige comparar cada uma com todas as outras. Esse esforço cresce depressa.
          Um catálogo com milhares de títulos transforma uma escolha simples em uma tarefa longa, e o cansaço costuma aparecer
          antes da decisão. Muitas pessoas acabam trocando de aplicativo, abrindo outra série ou desistindo de assistir naquela
          noite.
        </p>
        <p class="text-slate-300">
          O problema não é a falta de títulos bons. É a dificuldade de comparar tantos ao mesmo tempo, com pouca informação
          sobre cada um e pouca energia depois de um dia de trabalho.
        </p>
      </section>

      <section id="o-que-os-estudos-dizem" class="space-y-3">
        <h2 class="text-2xl font-semibold">O que os estudos dizem</h2>
        <p class="text-slate-300">
          O estudo mais citado sobre o tema foi publicado por Sheena Iyengar e Mark Lepper, no ano 2000. Os pesquisadores
          montaram uma degustação de geleias em um mercado. Em um dos grupos, havia seis sabores. No outro, vinte e quatro. Os
          clientes que viram a mesa menor compraram mais. Segundo o resumo publicado pela Sociedade Britânica de Psicologia, 30%
          das pessoas que receberam seis opções compraram um pote, contra 3% das que receberam vinte e quatro.
        </p>
        <p class="text-slate-300">
          Há um detalhe importante. Um resumo publicado pela UCLA Anderson Review descreve um experimento de campo com
          compradores online, no qual a mesa com vinte e quatro opções atraiu mais pessoas para olhar, mas a mesa com seis gerou
          mais compras. Essa diferença entre atrair e converter é justamente o que interessa a quem precisa escolher algo para
          assistir: ver muitas opções não significa decidir melhor.
        </p>
        <p class="text-slate-300">
          Nem todos os estudos confirmam o efeito com a mesma força. Uma meta-análise de Benjamin Scheibehenne e colegas, de 2010,
          concluiu que o efeito de excesso de escolha é menos robusto do que se pensava e aparece apenas em certas condições. Por
          isso, este guia não promete que uma lista curta resolve tudo. Ele propõe uma forma prática de reduzir o esforço, que
          funciona mesmo quando o efeito é pequeno.
        </p>
        <p class="text-slate-300">
          Esse mesmo resumo indica que o efeito negativo do excesso de opções foi maior quando a mensagem chegou durante a
          semana de trabalho, e que o fim de semana pode favorecer o prazer da busca. Para quem assiste no fim do expediente, a
          lição é simples: vale preparar a escolha antes do momento de cansaço.
        </p>
      </section>

      <section id="escolha-antecipada" class="space-y-3">
        <h2 class="text-2xl font-semibold">Decida antes, escolha depois</h2>
        <p class="text-slate-300">
          A estratégia mais útil é separar duas tarefas: decidir o conjunto de títulos em um momento calmo e escolher um deles
          quando chegar a hora. Ao preparar uma lista para o fim de semana, por exemplo, você já filtra os títulos que combinam
          com a ocasião. Na sexta à noite, a escolha passa a ser entre três ou quatro obras, e não entre centenas.
        </p>
        <p class="text-slate-300">
          Essa separação reduz a carga mental do momento da escolha. Você não precisa lembrar do que queria ver, nem avaliar cada
          título do catálogo. Basta olhar a lista e escolher o que parece mais adequado ao humor do dia. Cada título da lista já passou por um critério antes de chegar ali, e isso torna a escolha final mais leve.
        </p>
      </section>

      <section id="regra" class="space-y-3">
        <h2 class="text-2xl font-semibold">Uma regra simples de escolha</h2>
        <p class="text-slate-300">
          Uma regra que funciona para muita gente tem três partes. O número três é um ponto de partida, e não uma regra
          científica. Os estudos citados não definem um número ideal para o uso em streaming. O limite serve para reduzir a
          comparação, e pode ser ajustado para cinco ou seis opções se essa faixa funcionar melhor para você.
        </p>
        <ol class="list-decimal space-y-3 pl-5 text-slate-300">
          <li>
            <strong class="text-slate-100">Limite a escolha a três opções.</strong> Se a lista tiver mais de três títulos
            disponíveis para a ocasião, escolha os três que mais chamam a atenção e deixe o resto para outra noite.
          </li>
          <li>
            <strong class="text-slate-100">Use a prioridade para destacar uma ou duas obras.</strong> Títulos fixados ajudam a
            decidir sem reabrir a lista inteira.
          </li>
          <li>
            <strong class="text-slate-100">Escolha em até dez minutos.</strong> Se nenhuma opção convencer nesse prazo, escolha a
            primeira da lista. Uma escolha razoável feita rapidamente costuma dar mais satisfação do que uma escolha perfeita
            que nunca acontece.
          </li>
        </ol>
      </section>

      <section id="no-watchltr" class="space-y-3">
        <h2 class="text-2xl font-semibold">Passo a passo no Watchltr</h2>
        <p class="text-slate-300">
          No Watchltr, o fluxo acontece em poucos toques. Abra a lista da ocasião, por exemplo Filmes para o fim de semana. Veja
          apenas as obras com status Assistir, que é o que ainda está pendente. Confira as obras fixadas no topo, que são as suas
          prioridades. Escolha uma, e mude o status para Assistindo antes de começar.
        </p>
        <p class="text-slate-300">
          Quando terminar, marque o título como Assistido e registre uma nota de 1 a 10 com uma observação curta. Assim, da próxima
          vez que for escolher, você terá um histórico do que gostou, sem precisar lembrar de cabeça.
        </p>
        <p class="text-slate-300">
          Se a lista da ocasião estiver vazia, o caminho é adicionar novos títulos antes da noite de escolha, e não no momento
          da escolha. A busca manual pelo nome encontra a obra sem usar inteligência artificial, e a captura por print serve para
          guardar indicações que chegam durante a semana.
        </p>
      </section>

      <section id="quando-nao-basta" class="space-y-3">
        <h2 class="text-2xl font-semibold">Quando a lista não basta</h2>
        <p class="text-slate-300">
          Às vezes, a vontade é de algo novo, fora da lista. Nesse caso, a lista ainda ajuda: basta escolher um título novo, adicioná-lo
          à lista com o status Assistir e, em seguida, decidir se ele entra no conjunto da semana. Isso evita a mistura de
          descoberta e escolha no mesmo momento.
        </p>
        <p class="text-slate-300">
          Vale também separar uma lista para descobertas. Ela recebe títulos que você ainda não decidiu se quer ver, e é revisada
          uma vez por semana. Quando a lista de descobertas cresce demais, arquive o que não interessa mais, em vez de deixar tudo
          parado.
        </p>
        <p class="text-slate-300">
          Se você percebe que o hábito de rolar o catálogo voltou, a lista de descobertas funciona como válvula de escape. Você
          continua explorando sem levar essa busca para a hora da escolha, que já está resolvida pela lista da ocasião.
        </p>
      </section>

      <section id="erros" class="space-y-3">
        <h2 class="text-2xl font-semibold">Erros comuns</h2>
        <ul class="list-disc space-y-2 pl-5 text-slate-300">
          <li>
            <strong class="text-slate-100">Ler a sinopse de todas as opções.</strong> Isso repete o problema do catálogo em
            miniatura. Escolha pelo título, pelo gênero e pela ocasião, e leia a sinopse só da escolhida.
          </li>
          <li>
            <strong class="text-slate-100">Trocar de lista para fugir da escolha.</strong> Mudar de lista várias vezes consome o
            mesmo tempo que a escolha exige.
          </li>
          <li>
            <strong class="text-slate-100">Esperar vontade.</strong> Quase nunca a vontade chega sozinha. Ela costuma aparecer
            depois que a escolha começou.
          </li>
        </ul>
      </section>

      <section class="space-y-3">
        <p class="text-slate-300">
          Para montar as listas que alimentam essa escolha, leia
          <RouterLink :to="{ name: 'guide-criar-lista' }" class="text-indigo-300 underline hover:text-indigo-200">
            Como criar uma lista de filmes para assistir
          </RouterLink>
          . Para entender o conceito de watchlist, leia
          <RouterLink :to="{ name: 'guide-watchlist' }" class="text-indigo-300 underline hover:text-indigo-200">
            O que é uma watchlist e como montar a sua
          </RouterLink>
          . Se tiver dúvidas sobre o funcionamento do app, as
          <RouterLink :to="{ name: 'faq' }" class="text-indigo-300 underline hover:text-indigo-200">perguntas frequentes</RouterLink>
          respondem às mais comuns.
        </p>
      </section>

      <section id="fontes" class="space-y-3">
        <h2 class="text-2xl font-semibold">Fontes</h2>
        <ul class="list-disc space-y-2 pl-5 text-slate-300">
          <li>
            Iyengar e Lepper, "When Choice is Demotivating" (2000), artigo original (em inglês):
            <a href="https://faculty.washington.edu/jdb/345/345%20Articles/Iyengar%20&%20Lepper%20(2000).pdf" target="_blank" rel="noopener noreferrer" class="text-indigo-300 underline hover:text-indigo-200">faculty.washington.edu</a>
          </li>
          <li>
            British Psychological Society, resumo de pesquisa sobre o limite de escolhas (em inglês):
            <a href="https://www.bps.org.uk/research-digest/less-always-more-testing-limits-choice-paradox" target="_blank" rel="noopener noreferrer" class="text-indigo-300 underline hover:text-indigo-200">bps.org.uk</a>
          </li>
          <li>
            UCLA Anderson Review, pesquisa de campo sobre opções em lojas online (em inglês):
            <a href="https://anderson-review.ucla.edu/as-few-as-three-options-can-be-too-many-for-online-shoppers" target="_blank" rel="noopener noreferrer" class="text-indigo-300 underline hover:text-indigo-200">anderson-review.ucla.edu</a>
          </li>
          <li>
            Benjamin Scheibehenne e colegas, meta-análise sobre excesso de escolha (2010, em inglês):
            <a href="https://abcwest.cogs.indiana.edu/pmwiki/pdf/scheibehenne.options.2010.pdf" target="_blank" rel="noopener noreferrer" class="text-indigo-300 underline hover:text-indigo-200">abcwest.cogs.indiana.edu</a>
          </li>
        </ul>
      </section>
      <RelatedPages />
    </article>
  </PublicPageLayout>
</template>
