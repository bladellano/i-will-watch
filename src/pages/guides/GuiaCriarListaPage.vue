<script setup lang="ts">
import { useHead } from '@unhead/vue'
import { RouterLink } from 'vue-router'
import PublicPageLayout from '@/components/public/PublicPageLayout.vue'
import PublicBreadcrumb from '@/components/public/PublicBreadcrumb.vue'
import RelatedPages from '@/components/public/RelatedPages.vue'
import { guideHead } from '@/seo/structured-data'

useHead(guideHead('guideCriarLista'))
</script>

<template>
  <PublicPageLayout>
    <article class="space-y-8">
      <header class="space-y-3">
        <PublicBreadcrumb :items="[{ label: 'Início', name: 'landing' }, { label: 'Guias', name: 'guides' }, { label: 'Como criar uma lista de filmes para assistir' }]" />
        <p class="text-sm text-slate-400">Publicado em 11 de dezembro de 2026</p>
        <h1 class="text-3xl font-bold leading-tight">Como criar uma lista de filmes para assistir no Watchltr</h1>
        <p class="text-slate-300">
          Uma lista de filmes para assistir só funciona quando é fácil de ler e de usar. Se ela mistura tudo, com títulos sem
          nome, sem critério e sem status, você passa mais tempo procurando do que assistindo. Este guia mostra como criar uma
          lista útil desde o início, com nomes claros, separação simples e um fluxo de adição que leva poucos segundos.
        </p>
      </header>

      <nav aria-label="Índice do guia" class="rounded-lg border border-slate-800 p-5">
        <p class="mb-2 font-semibold">Neste guia</p>
        <ul class="list-disc space-y-1 pl-5 text-slate-300">
          <li><a href="#antes" class="text-indigo-300 hover:text-indigo-200">Antes de começar: defina o objetivo</a></li>
          <li><a href="#nomes" class="text-indigo-300 hover:text-indigo-200">Dê nomes que você entende daqui a um ano</a></li>
          <li><a href="#separar" class="text-indigo-300 hover:text-indigo-200">Separe filmes e séries, se fizer sentido</a></li>
          <li><a href="#criterios" class="text-indigo-300 hover:text-indigo-200">Use critérios: gênero, humor ou ocasião</a></li>
          <li><a href="#adicionar" class="text-indigo-300 hover:text-indigo-200">Adicione com o mínimo de esforço</a></li>
          <li><a href="#status" class="text-indigo-300 hover:text-indigo-200">Status, nota e observações</a></li>
          <li><a href="#prioridades" class="text-indigo-300 hover:text-indigo-200">Prioridades: fixar, mover e copiar</a></li>
          <li><a href="#compartilhar" class="text-indigo-300 hover:text-indigo-200">Compartilhar ou manter a lista privada</a></li>
          <li><a href="#erros" class="text-indigo-300 hover:text-indigo-200">Erros comuns</a></li>
          <li><a href="#fontes" class="text-indigo-300 hover:text-indigo-200">Fontes</a></li>
        </ul>
      </nav>

      <section id="antes" class="space-y-3">
        <h2 class="text-2xl font-semibold">Antes de começar: defina o objetivo</h2>
        <p class="text-slate-300">
          Antes de criar qualquer lista, responda a uma pergunta simples: para que ela serve? Uma lista para ver sozinho no fim
          do dia pede títulos mais leves e curtos. Uma lista para ver em casal pede acordo entre dois gostos. Uma lista para
          maratonar no fim de semana pede séries com temporadas já lançadas. O objetivo define o nome, o tamanho e o critério
          de cada lista.
        </p>
        <p class="text-slate-300">
          Não precisa de uma resposta perfeita. Basta uma frase. Quanto mais clara ela for, menos você vai precisar pensar na
          hora de adicionar um título.
        </p>
      </section>

      <section id="nomes" class="space-y-3">
        <h2 class="text-2xl font-semibold">Dê nomes que você entende daqui a um ano</h2>
        <p class="text-slate-300">
          Nomes genéricos, como lista 2 ou coisas para ver, são esquecidos em poucas semanas. Um bom nome descreve a ocasião ou
          o tipo de obra. Exemplos que funcionam bem:
        </p>
        <ul class="list-disc space-y-2 pl-5 text-slate-300">
          <li>Filmes para o fim de semana.</li>
          <li>Séries para maratonar nas férias.</li>
          <li>Ficção científica para assistir com amigos.</li>
          <li>Documentários curtos para o almoço.</li>
        </ul>
        <p class="text-slate-300">
          Dê preferência a nomes com até quatro ou cinco palavras. Eles aparecem em uma lista de relance, e títulos longos
          atrapalham a leitura no celular, que é a forma principal de uso pensada para o Watchltr.
        </p>
      </section>

      <section id="separar" class="space-y-3">
        <h2 class="text-2xl font-semibold">Separe filmes e séries, se fizer sentido</h2>
        <p class="text-slate-300">
          Filmes e séries têm ritmos diferentes. Um filme se resolve em uma noite. Uma série pede semanas, e cada temporada
          muda a conta. Por isso muitas pessoas separam os dois tipos. Usuários de fóruns do Plex, por exemplo, pedem listas
          separadas para filmes, séries e animações, justamente para não misturar o que já viram com o que ainda querem ver.
        </p>
        <p class="text-slate-300">
          No Watchltr, cada lista é independente. Você pode criar quantas quiser, uma para filmes e outra para séries, ou uma
          única lista com os dois tipos e o status como controle. Toda conta nova já recebe uma lista padrão, chamada
          default, que não pode ser excluída. Você pode usá-la como ponto de partida e criar as outras quando precisar.
        </p>
      </section>

      <section id="criterios" class="space-y-3">
        <h2 class="text-2xl font-semibold">Use critérios: gênero, humor ou ocasião</h2>
        <p class="text-slate-300">
          Um critério organiza a lista sem exigir manutenção constante. O guia de organização do Moviebase, um aplicativo
          concorrente, sugere agrupar as obras por gênero, humor, ator ou franquia, e a lógica vale para qualquer ferramenta.
          Para a maioria das pessoas, três critérios bastam:
        </p>
        <ul class="list-disc space-y-2 pl-5 text-slate-300">
          <li>Gênero, quando você sabe o que quer ver, como terror, comédia ou ficção científica.</li>
          <li>Humor, quando você sabe como quer se sentir, como leve, tenso ou para chorar.</li>
          <li>Ocasião, quando o contexto manda, como ver com as crianças, com amigos ou sozinho.</li>
        </ul>
        <p class="text-slate-300">
          Escolha um critério por lista. Misturar gênero com humor e ocasião na mesma lista cria um conjunto difícil de usar na
          hora da escolha.
        </p>
      </section>

      <section id="adicionar" class="space-y-3">
        <h2 class="text-2xl font-semibold">Adicione com o mínimo de esforço</h2>
        <p class="text-slate-300">
          O melhor método é o que você consegue repetir sem pensar. No Watchltr, há três formas de adicionar uma obra à lista:
        </p>
        <ul class="list-disc space-y-2 pl-5 text-slate-300">
          <li>Enviando uma captura de tela, com a identificação por IA feita depois, quando você quiser.</li>
          <li>Digitando o título, ou um título e um link, para que o catálogo do TMDB encontre a obra.</li>
          <li>Usando a busca manual no catálogo, que não usa inteligência artificial.</li>
        </ul>
        <p class="text-slate-300">
          A identificação por IA tem um limite de dez usos a cada 24 horas por pessoa, e cada resultado é confirmado por você
          antes de ser salvo. Para a maior parte das indicações, a busca manual é mais rápida, porque basta digitar o nome.
        </p>
      </section>

      <section id="status" class="space-y-3">
        <h2 class="text-2xl font-semibold">Status, nota e observações</h2>
        <p class="text-slate-300">
          Cada obra da lista tem um status que acompanha o seu progresso. As opções são Assistir, Assistindo, Assistido e
          Arquivado. O status arquivado serve para títulos que você decidiu não ver por enquanto, sem apagá-los da lista. Assim,
          a lista continua mostrando o que realmente está pendente.
        </p>
        <p class="text-slate-300">
          Depois de assistir, vale registrar uma nota pessoal, de 1 a 10, e uma observação curta. Uma frase como "ótima
          atuação, final fraco" basta para lembrar por que você gostou ou não. Esse registro é o que transforma uma lista de
          tarefas em um histórico útil.
        </p>
      </section>

      <section id="prioridades" class="space-y-3">
        <h2 class="text-2xl font-semibold">Prioridades: fixar, mover e copiar</h2>
        <p class="text-slate-300">
          Nem todos os títulos têm a mesma urgência. Obras fixadas ficam no topo da lista, e são a forma mais simples de indicar
          o que deve ser assistido primeiro. Fixe poucas obras por vez, para que o destaque continue significando alguma coisa.
        </p>
        <p class="text-slate-300">
          Também é possível mover ou copiar uma obra entre listas. Um filme que começou na lista para o fim de semana pode ir
          para a lista de ver em casal, por exemplo. Copiar é útil quando o mesmo título serve a dois contextos, como uma série
          que você quer ver sozinho e com um amigo.
        </p>
        <p class="text-slate-300">
          Para ver onde assistir, cada obra pode mostrar os serviços de streaming disponíveis, com padrão para Portugal, Brasil e
          Espanha, quando há dados para o título. Quando a informação não existe, a obra simplesmente não exibe a linha de
          serviços.
        </p>
      </section>

      <section id="compartilhar" class="space-y-3">
        <h2 class="text-2xl font-semibold">Compartilhar ou manter a lista privada</h2>
        <p class="text-slate-300">
          Listas compartilhadas aparecem para outros membros do Watchltr em modo somente leitura, com nome, descrição, contagem
          e obras. Notas, status, datas e observações nunca são exibidos. O compartilhamento vem ligado por padrão, e você pode
          desligá-lo no seu perfil, se preferir manter tudo privado.
        </p>
        <p class="text-slate-300">
          Antes de decidir, pense no uso. Uma lista de filmes para ver com amigos se beneficia do compartilhamento. Uma lista de
          títulos mais pessoais, como documentários sobre temas delicados, pode ficar privada.
        </p>
      </section>

      <section id="exemplo" class="space-y-3">
        <h2 class="text-2xl font-semibold">Exemplo de lista pronta</h2>
        <p class="text-slate-300">
          Imagine uma lista chamada Filmes para o fim de semana, com oito títulos. Três estão marcados como Assistir, um como
          Assistindo, dois como Assistido e um como Arquivado. Dois dos títulos assistidos ganharam nota e uma observação. Os
          dois primeiros da lista estão fixados, porque você decidiu vê-los no próximo sábado.
        </p>
        <p class="text-slate-300">
          Em menos de um minuto, você sabe o que assistir, o que já viu e o que descartou. Esse é o resultado que um bom critério
          e um bom nome produzem.
        </p>
      </section>

      <section id="qualidade" class="space-y-3">
        <h2 class="text-2xl font-semibold">Como saber se a lista está boa</h2>
        <p class="text-slate-300">
          Uma lista boa responde a três perguntas sem esforço: o que assistir agora, o que já foi visto e o que pode sair. Se
          você precisa rolar muito para encontrar uma escolha, o critério ou o tamanho estão errados. Teste a lista por uma
          semana. Se você escolhe um título sem abrir o catálogo e sem consultar outra lista, ela cumpriu a função.
        </p>
        <p class="text-slate-300">
          Outro sinal é o acúmulo de itens parados. Títulos marcados como Assistir há meses, sem nenhum movimento, costumam
          indicar que o critério não reflete mais o seu interesse. Nesse caso, mude o critério, arquive o que não serve e crie
          uma lista nova, em vez de manter uma pilha crescente.
        </p>
      </section>

      <section id="erros" class="space-y-3">
        <h2 class="text-2xl font-semibold">Erros comuns</h2>
        <ul class="list-disc space-y-2 pl-5 text-slate-300">
          <li>
            <strong class="text-slate-100">Listas grandes demais.</strong> Com cem títulos, ninguém escolhe. Divida por critério
            ou arquive o que perdeu o interesse.
          </li>
          <li>
            <strong class="text-slate-100">Nomes que ninguém entende depois.</strong> Prefira a ocasião ou o tipo da obra ao
            código que só faz sentido no momento da criação.
          </li>
          <li>
            <strong class="text-slate-100">Critérios misturados.</strong> Uma lista que mistura gênero, ocasião e humor perde a
            função de facilitar a escolha.
          </li>
          <li>
            <strong class="text-slate-100">Compartilhar sem pensar.</strong> O compartilhamento é útil, mas vale decidir de
            propósito para cada lista.
          </li>
        </ul>
      </section>

      <section class="space-y-3">
        <p class="text-slate-300">
          Para uma visão mais ampla do método de registro, leia o guia
          <RouterLink :to="{ name: 'guide-watchlist' }" class="text-indigo-300 underline hover:text-indigo-200">
            O que é uma watchlist e como montar a sua
          </RouterLink>
          . Para entender como as indicações entram no app, veja a
          <RouterLink :to="{ name: 'landing' }" class="text-indigo-300 underline hover:text-indigo-200">página inicial</RouterLink>.
        </p>
      </section>

      <section id="fontes" class="space-y-3">
        <h2 class="text-2xl font-semibold">Fontes</h2>
        <ul class="list-disc space-y-2 pl-5 text-slate-300">
          <li>
            Moviebase, guia sobre como organizar watchlists por gênero, humor, ator ou franquia (em inglês):
            <a href="https://moviebase.app/resources/how-to-organize-watchlists-by-genre-mood-actor-or-franchise" target="_blank" rel="noopener noreferrer" class="text-indigo-300 underline hover:text-indigo-200">moviebase.app</a>
          </li>
          <li>
            Fórum do Plex, pedido de usuários para listas separadas de filmes e séries (em inglês):
            <a href="https://forums.plex.tv/t/request-custom-watchlists-mod-multiple-watchlists/786273" target="_blank" rel="noopener noreferrer" class="text-indigo-300 underline hover:text-indigo-200">forums.plex.tv</a>
          </li>
          <li>
            Netflix, Central de ajuda, como usar Minha Lista (em inglês):
            <a href="https://help.netflix.com/node/10523" target="_blank" rel="noopener noreferrer" class="text-indigo-300 underline hover:text-indigo-200">help.netflix.com</a>
          </li>
        </ul>
      </section>
      <RelatedPages />
    </article>
  </PublicPageLayout>
</template>
