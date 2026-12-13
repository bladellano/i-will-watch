<script setup lang="ts">
import { useHead } from '@unhead/vue'
import { RouterLink } from 'vue-router'
import PublicPageLayout from '@/components/public/PublicPageLayout.vue'
import PublicBreadcrumb from '@/components/public/PublicBreadcrumb.vue'
import RelatedPages from '@/components/public/RelatedPages.vue'
import { guideHead } from '@/seo/structured-data'

useHead(guideHead('guideOrganizarIndicacoes'))
</script>

<template>
  <PublicPageLayout>
    <article class="space-y-8">
      <header class="space-y-3">
        <PublicBreadcrumb :items="[{ label: 'Início', name: 'landing' }, { label: 'Guias', name: 'guides' }, { label: 'Como organizar indicações de filmes e séries' }]" />
        <p class="text-sm text-slate-400">Publicado em 11 de dezembro de 2026</p>
        <h1 class="text-3xl font-bold leading-tight">Como organizar indicações de filmes e séries no Watchltr</h1>
        <p class="text-slate-300">
          Indicações chegam de todo lado: uma mensagem no grupo da família, um print de um amigo, um trecho de podcast, uma
          recomendação de crítico. Sem um método, cada uma vira um pequeno problema. Este guia mostra um fluxo de quatro
          etapas para transformar qualquer indicação em um registro organizado, e explica como o Watchltr ajuda em cada uma
          delas.
        </p>
      </header>

      <nav aria-label="Índice do guia" class="rounded-lg border border-slate-800 p-5">
        <p class="mb-2 font-semibold">Neste guia</p>
        <ul class="list-disc space-y-1 pl-5 text-slate-300">
          <li><a href="#problema" class="text-indigo-300 hover:text-indigo-200">Por que as indicações se acumulam</a></li>
          <li><a href="#tipos" class="text-indigo-300 hover:text-indigo-200">Os tipos de indicação mais comuns</a></li>
          <li><a href="#metodo" class="text-indigo-300 hover:text-indigo-200">O método em quatro etapas</a></li>
          <li><a href="#confirmar" class="text-indigo-300 hover:text-indigo-200">Confirme o título certo</a></li>
          <li><a href="#capturas-com-varios" class="text-indigo-300 hover:text-indigo-200">Prints com vários títulos</a></li>
          <li><a href="#rotina" class="text-indigo-300 hover:text-indigo-200">Uma rotina semanal de dez minutos</a></li>
          <li><a href="#privacidade" class="text-indigo-300 hover:text-indigo-200">Privacidade das capturas e dos dados</a></li>
          <li><a href="#fontes" class="text-indigo-300 hover:text-indigo-200">Fontes</a></li>
        </ul>
      </nav>

      <section id="problema" class="space-y-3">
        <h2 class="text-2xl font-semibold">Por que as indicações se acumulam</h2>
        <p class="text-slate-300">
          O problema não é a quantidade de indicações. Cada uma, sozinha, parece pequena. O acúmulo acontece porque cada
          indicação chega em um formato diferente e em um momento inconveniente. Você está no trânsito, na fila do mercado ou
          no meio de uma conversa, e a única coisa que dá tempo de fazer é guardar uma imagem, ou esquecer.
        </p>
        <p class="text-slate-300">
          Com o tempo, as imagens se misturam com fotos pessoais, e o registro do que foi recomendado deixa de ser encontrado.
          Organizar as indicações é, portanto, uma questão de reduzir o esforço do momento em que elas chegam.
        </p>
      </section>

      <section id="tipos" class="space-y-3">
        <h2 class="text-2xl font-semibold">Os tipos de indicação mais comuns</h2>
        <p class="text-slate-300">
          Antes de definir um método, vale reconhecer os formatos mais frequentes. Cada um pede uma forma diferente de registro:
        </p>
        <ul class="list-disc space-y-2 pl-5 text-slate-300">
          <li>
            <strong class="text-slate-100">Print de conversa.</strong> Uma imagem com um ou mais títulos, geralmente com o
            nome escrito de forma informal, com erros de digitação ou sem o ano.
          </li>
          <li>
            <strong class="text-slate-100">Nome falado ou escrito.</strong> Um título citado em uma conversa, que pode ter
            versões diferentes em português e em inglês.
          </li>
          <li>
            <strong class="text-slate-100">Link.</strong> Uma página de crítica, uma publicação ou um vídeo que menciona a obra.
          </li>
          <li>
            <strong class="text-slate-100">Lista pronta.</strong> Um conjunto de títulos de um ranking ou de um perfil, que pode
            ser registrado de uma vez.
          </li>
        </ul>
        <p class="text-slate-300">
          Links de críticas e artigos costumam citar vários títulos de uma vez. Nesse caso, registre apenas os títulos que
          chamaram a sua atenção, e não a página inteira. Um print da página com os nomes, ou os nomes digitados, bastam para
          uma captura útil.
        </p>
        <p class="text-slate-300">
          Um bom método aceita todos esses formatos sem exigir que você converta a indicação antes de guardá-la.
        </p>
      </section>

      <section id="triagem" class="space-y-3">
        <h2 class="text-2xl font-semibold">Separe o urgente do que pode esperar</h2>
        <p class="text-slate-300">
          Vale também separar o que é urgente do que pode esperar. Uma indicação para ver hoje merece atenção imediata, como uma
          obra fixada na lista. Uma indicação para algum dia não precisa de nada agora, além de estar registrada. Essa triagem
          reduz a sensação de atraso e evita a culpa de uma lista que só cresce.
        </p>
      </section>

      <section id="metodo" class="space-y-3">
        <h2 class="text-2xl font-semibold">O método em quatro etapas</h2>
        <ol class="list-decimal space-y-3 pl-5 text-slate-300">
          <li>
            <strong class="text-slate-100">Capturar.</strong> Registre a indicação no momento em que ela chega, pelo print, pelo
            nome ou pelo link. O Watchltr aceita uma imagem, um título, um link ou os dois juntos. Nessa etapa, o objetivo é não
            perder nada, e não escolher a lista definitiva.
          </li>
          <li>
            <strong class="text-slate-100">Identificar.</strong> Depois, quando tiver alguns minutos, peça a identificação. No
            Watchltr, a captura com imagem é salva sem IA, e a identificação só acontece quando você toca em identificar com IA e
            confirma o aviso de custo. Ao mesmo tempo, a busca manual no catálogo do TMDB encontra o título pelo nome.
          </li>
          <li>
            <strong class="text-slate-100">Classificar.</strong> Confirme o título correto e escolha a lista. Se a lista tiver um
            critério claro, a escolha leva segundos. Se não tiver, a indicação fica no lugar mais próximo e você a reorganiza na
            revisão semanal.
          </li>
          <li>
            <strong class="text-slate-100">Decidir.</strong> Com a obra na lista, o status Assistir indica que ela está pronta para
            ser vista. Quando for o momento, mude para Assistindo e, depois, para Assistido, com nota e observação.
          </li>
        </ol>
        <p class="text-slate-300">
          A separação entre capturar e classificar é o ponto central. Quem tenta classificar no mesmo instante em que recebe a
          indicação costuma desistir e deixar tudo para depois. Capturar primeiro reduz o atrito, e a organização acontece com
          calma.
        </p>
      </section>

      <section id="repetidas" class="space-y-3">
        <h2 class="text-2xl font-semibold">Indicações repetidas de pessoas diferentes</h2>
        <p class="text-slate-300">
          Quando três amigos recomendam a mesma obra, a indicação aparece três vezes na conversa, mas precisa existir uma única
          vez na sua lista. Antes de salvar uma nova captura, veja se o título já está em alguma das suas listas. Se estiver, a
          recomendação ganhou força: basta fixar a obra ou ajustar o status, sem criar um registro novo.
        </p>
        <p class="text-slate-300">
          Essa prática evita listas com títulos repetidos, que parecem maiores do que são e dificultam a escolha. Também ajuda a
          perceber quais indicações aparecem com frequência, o que costuma ser um bom sinal para assistir logo.
        </p>
      </section>

      <section id="confirmar" class="space-y-3">
        <h2 class="text-2xl font-semibold">Confirme o título certo</h2>
        <p class="text-slate-300">
          Títulos com nomes parecidos são uma fonte comum de erro. Um filme antigo e uma refilmagem podem ter o mesmo nome, e
          uma série pode ter um nome em português diferente do original. Por isso, antes de salvar, confira três dados nos
          resultados: o tipo (filme ou série), o ano e a capa.
        </p>
        <p class="text-slate-300">
          A busca do Watchltr tenta primeiro o título em português do Brasil e depois o título original, primeiro com o ano e,
          se não houver resultado, sem o ano. São mostrados no máximo seis resultados por captura. Se nenhum for o certo, faça a
          busca manual com o título original, que costuma ser o nome mais reconhecível no catálogo.
        </p>
        <p class="text-slate-300">
          Os dados de título, ano e capa vêm do catálogo do TMDB. Como o TMDB exige que aplicações que usam os seus dados
          identifiquem a origem, o Watchltr informa essa relação na página Sobre, com a frase exigida pelo TMDB.
        </p>
      </section>

      <section id="capturas-com-varios" class="space-y-3">
        <h2 class="text-2xl font-semibold">Prints com vários títulos</h2>
        <p class="text-slate-300">
          Um print com cinco títulos pode gerar uma única captura. A identificação propõe os candidatos que aparecem na imagem, e
          você confirma apenas os que quer salvar. Assim, um print com uma lista inteira não precisa ser desmembrado antes.
        </p>
        <p class="text-slate-300">
          Se a identificação não encontrar algum título, a busca manual pelo nome resolve o caso. Isso não é uma falha:
          a IA ajuda a acelerar a leitura, mas o catálogo e a sua confirmação são o que garantem o registro correto.
        </p>
      </section>

      <section id="rotina" class="space-y-3">
        <h2 class="text-2xl font-semibold">Uma rotina semanal de dez minutos</h2>
        <p class="text-slate-300">
          Organizar indicações funciona melhor como uma rotina curta do que como um mutirão ocasional. Uma sugestão de rotina:
        </p>
        <ul class="list-disc space-y-2 pl-5 text-slate-300">
          <li>Abra as capturas pendentes e confirme ou descarte cada uma. Descartar também conta como organização.</li>
          <li>Confira se as obras de cada lista ainda têm o status certo, e arquive o que perdeu o interesse.</li>
          <li>Fixe, no máximo, três obras que você pretende ver na semana.</li>
          <li>Registre a nota e a observação das obras que terminou na semana.</li>
        </ul>
        <p class="text-slate-300">
          Em dez minutos, a lista volta a refletir o que você realmente quer assistir, e a próxima escolha fica simples.
        </p>
      </section>

      <section id="privacidade" class="space-y-3">
        <h2 class="text-2xl font-semibold">Privacidade das capturas e dos dados</h2>
        <p class="text-slate-300">
          As capturas são enviadas para armazenamento privado e só você tem acesso a elas. Ao concluir ou descartar uma captura, a
          imagem é apagada do armazenamento. O uso da IA é opcional e depende de um clique seu, com aviso de custo antes de cada
          identificação.
        </p>
        <p class="text-slate-300">
          Para saber quais serviços externos recebem dados, como o TMDB, a OpenAI e o Supabase, e quais direitos você tem, leia a
          <RouterLink :to="{ name: 'privacy' }" class="text-indigo-300 underline hover:text-indigo-200">política de privacidade</RouterLink>.
        </p>
      </section>

      <section class="space-y-3">
        <p class="text-slate-300">
          Para começar a montar as suas listas, leia também
          <RouterLink :to="{ name: 'guide-watchlist' }" class="text-indigo-300 underline hover:text-indigo-200">
            O que é uma watchlist e como montar a sua
          </RouterLink>
          e
          <RouterLink :to="{ name: 'guide-criar-lista' }" class="text-indigo-300 underline hover:text-indigo-200">
            Como criar uma lista de filmes para assistir
          </RouterLink>
          . A
          <RouterLink :to="{ name: 'landing' }" class="text-indigo-300 underline hover:text-indigo-200">página inicial</RouterLink>
          mostra o fluxo completo, da captura à lista.
        </p>
      </section>

      <section id="fontes" class="space-y-3">
        <h2 class="text-2xl font-semibold">Fontes</h2>
        <ul class="list-disc space-y-2 pl-5 text-slate-300">
          <li>
            TMDB, perguntas frequentes para desenvolvedores, com as regras de atribuição (em inglês):
            <a href="https://developer.themoviedb.org/docs/faq" target="_blank" rel="noopener noreferrer" class="text-indigo-300 underline hover:text-indigo-200">developer.themoviedb.org</a>
          </li>
          <li>
            IMDb, Central de ajuda, sugere as listas de melhores filmes e séries para começar uma Watchlist (em inglês):
            <a href="https://help.imdb.com/article/imdb/track-movies-tv/watchlist-faq/G9PA556494DM8YBA" target="_blank" rel="noopener noreferrer" class="text-indigo-300 underline hover:text-indigo-200">help.imdb.com</a>
          </li>
          <li>
            Moviebase, guia sobre como organizar watchlists (em inglês):
            <a href="https://moviebase.app/resources/how-to-organize-watchlists-by-genre-mood-actor-or-franchise" target="_blank" rel="noopener noreferrer" class="text-indigo-300 underline hover:text-indigo-200">moviebase.app</a>
          </li>
        </ul>
      </section>
      <RelatedPages />
    </article>
  </PublicPageLayout>
</template>
