<script setup lang="ts">
import { useHead } from '@unhead/vue'
import { RouterLink } from 'vue-router'
import PublicPageLayout from '@/components/public/PublicPageLayout.vue'
import PublicBreadcrumb from '@/components/public/PublicBreadcrumb.vue'
import RelatedPages from '@/components/public/RelatedPages.vue'
import { guideHead } from '@/seo/structured-data'

useHead(guideHead('guideDescobrirNome'))
</script>

<template>
  <PublicPageLayout>
    <article class="space-y-8">
      <header class="space-y-3">
        <PublicBreadcrumb :items="[{ label: 'Início', name: 'landing' }, { label: 'Guias', name: 'guides' }, { label: 'Como descobrir o nome de um filme ou série pela cena' }]" />
        <p class="text-sm text-slate-400">Publicado em 11 de dezembro de 2026</p>
        <h1 class="text-3xl font-bold leading-tight">Como descobrir o nome de um filme ou série pela cena, com o Watchltr</h1>
        <p class="text-slate-300">
          Você viu uma cena que não sai da cabeça, ou recebeu um trecho de vídeo sem título, e quer saber de que filme ou série
          ela é. Este guia reúne os caminhos que costumam funcionar, do mais direto ao mais trabalhoso, e mostra como guardar o
          resultado no Watchltr para não precisar procurar de novo.
        </p>
      </header>

      <nav aria-label="Índice do guia" class="rounded-lg border border-slate-800 p-5">
        <p class="mb-2 font-semibold">Neste guia</p>
        <ul class="list-disc space-y-1 pl-5 text-slate-300">
          <li><a href="#comecar" class="text-indigo-300 hover:text-indigo-200">Reúna as pistas antes de pesquisar</a></li>
          <li><a href="#imagem" class="text-indigo-300 hover:text-indigo-200">Quando você tem a imagem</a></li>
          <li><a href="#descricao" class="text-indigo-300 hover:text-indigo-200">Quando você só lembra da história</a></li>
          <li><a href="#elenco" class="text-indigo-300 hover:text-indigo-200">Use o elenco como atalho</a></li>
          <li><a href="#no-watchltr" class="text-indigo-300 hover:text-indigo-200">Guarde o resultado no Watchltr</a></li>
          <li><a href="#limites" class="text-indigo-300 hover:text-indigo-200">Limites dos métodos</a></li>
          <li><a href="#erros" class="text-indigo-300 hover:text-indigo-200">Erros comuns</a></li>
          <li><a href="#fontes" class="text-indigo-300 hover:text-indigo-200">Fontes</a></li>
        </ul>
      </nav>

      <section id="comecar" class="space-y-3">
        <h2 class="text-2xl font-semibold">Reúna as pistas antes de pesquisar</h2>
        <p class="text-slate-300">
          Antes de pesquisar, junte o que você tem em mãos. Um guia de busca publicado pelo AndroidExperto recomenda gastar de
          dois a cinco minutos reunindo qualquer detalhe, porque pequenas pistas costumam render mais do que parecem. As mais úteis
          são: uma imagem, a época em que a obra foi lançada, o país de produção, o idioma, um ator que você reconhece e um
          trecho do enredo.
        </p>
        <p class="text-slate-300">
          Anote as pistas em uma frase curta, sem tentar lembrar o título. Por exemplo: homem acorda no mesmo dia repetidamente,
          filme dos anos 1990, dublado. Essa frase vira a base de todas as buscas seguintes.
        </p>
      </section>

      <section id="imagem" class="space-y-3">
        <h2 class="text-2xl font-semibold">Quando você tem a imagem</h2>
        <p class="text-slate-300">
          Se você tem um print ou uma foto da cena, a imagem é a pista mais forte. Ferramentas de busca visual, como o Google
          Lens, comparam a imagem com um grande conjunto de imagens da web. Segundo o Google, o Lens consegue identificar objetos,
          plantas e pontos de referência a partir de uma base de imagens indexadas, e, com recursos de IA, oferece uma visão geral
          para imagens menos comuns, com links para fontes úteis.
        </p>
        <p class="text-slate-300">
          Esse tipo de ferramenta funciona melhor com cenas famosas ou com elementos visuais únicos. Um guia do aplicativo The
          Limelight afirma que o Google funciona bem com cenas célebres, mas perde força em cenas obscuras ou visualmente genéricas.
          Por isso, se a busca visual não encontrar, passe para o método de descrição.
        </p>
        <p class="text-slate-300">
          Também existem aplicativos dedicados a identificar títulos a partir de screenshots, como o WMIT, o Fimo e o Snapeek,
          que aparecem nas lojas de apps como ferramentas de IA para reconhecer filmes e séries a partir de imagens. Vale testar
          um deles se a busca geral não resolver, lembrando de conferir a ficha do título antes de confiar no resultado.
        </p>
      </section>

      <section id="descricao" class="space-y-3">
        <h2 class="text-2xl font-semibold">Quando você só lembra da história</h2>
        <p class="text-slate-300">
          Sem imagem, a descrição do enredo é o caminho. O guia do AndroidExperto sugere buscar por palavras-chave do enredo,
          como a época, o local e o tipo de história, em vez de copiar frases inteiras. Uma busca como comédia negra, praia,
          assassinato e mistério costuma trazer resultados melhores do que um resumo longo.
        </p>
        <p class="text-slate-300">
          O mesmo vale para o sentimento. Descrever o que acontece na cena tende a funcionar melhor do que descrever a sensação
          que ela deixou. A pesquisa que funciona é a da ação, e não a da emoção. Um guia de identificação de filmes do
          aplicativo The Limelight resume essa ideia ao dizer que o segredo é descrever o momento do enredo, e não o clima.
        </p>
        <p class="text-slate-300">
          Quando você só lembra do enredo e não tem nenhuma imagem, a busca por palavras-chave dentro de uma base de títulos,
          como a do IMDb, costuma ser a melhor alternativa, segundo o mesmo guia do The Limelight.
        </p>
      </section>

      <section id="elenco" class="space-y-3">
        <h2 class="text-2xl font-semibold">Use o elenco como atalho</h2>
        <p class="text-slate-300">
          Se você se lembra de um ator ou de uma atriz, a ficha do elenco reduz o número de possibilidades. Procure pelo nome e
          cruze com a época e o gênero. Esse cruzamento elimina a maioria das opções erradas em poucos minutos, e é um dos
          métodos citados por guias de identificação de filmes.
        </p>
        <p class="text-slate-300">
          Ao cruzar o elenco com uma pista da história, vale checar se a obra é um filme ou uma série. Um ator pode ter participado
          de várias produções parecidas, e o tipo de obra muda a forma de registrar no app.
        </p>
      </section>

      <section id="no-watchltr" class="space-y-3">
        <h2 class="text-2xl font-semibold">Guarde o resultado no Watchltr</h2>
        <p class="text-slate-300">
          Depois de descobrir o título, registre-o no Watchltr para não precisar procurar de novo. Se você tem a captura da cena,
          envie-a para a tela de captura e, quando quiser, identifique com IA. Se tem só o nome, faça a busca manual e adicione o
          título à lista com o status Assistir.
        </p>
        <p class="text-slate-300">
          Crie, se quiser, uma lista chamada Para descobrir, que recebe os títulos que você ainda não sabe identificar. Quando
          um deles for identificado, mova-o para a lista definitiva. Assim, a descoberta fica registrada, e a lista principal
          continua limpa.
        </p>
      </section>

      <section id="limites" class="space-y-3">
        <h2 class="text-2xl font-semibold">Limites dos métodos</h2>
        <p class="text-slate-300">
          Nenhum método é infalível. A busca visual falha com cenas genéricas. As descrições podem casar com várias obras
          parecidas. Ferramentas desse tipo podem falhar com títulos pequenos, antigos ou de outros países, porque a cobertura das bases varia. Por isso, a melhor forma de conferir o resultado é verificar a ficha do título, com o ano, o elenco
          e a sinopse, antes de salvar.
        </p>
        <p class="text-slate-300">
          No Watchltr, a identificação por IA tem limite de dez usos a cada 24 horas, e a confirmação final é sempre sua. Isso
          protege contra resultados errados entrando na lista sem revisão.
        </p>
      </section>

      <section id="erros" class="space-y-3">
        <h2 class="text-2xl font-semibold">Um exemplo de busca completa</h2>
        <p class="text-slate-300">
          Imagine que você lembra de uma cena em que um personagem tenta escapar de uma cidade isolada no inverno, com um
          detalhe de neve e um farol ao fundo. Você não tem o print, mas tem três pistas: a neve, o farol e a sensação de
          isolamento. A primeira busca usa as palavras-chave juntas, como cidade isolada, inverno, farol. Se não aparecer nada
          relevante, a segunda busca troca uma palavra, por exemplo, por neve e suspense. A terceira busca inclui uma época
          aproximada, quando você se lembra de que a obra era antiga.
        </p>
        <p class="text-slate-300">
          Nessa sequência, cada busca altera uma única pista. Assim, fica claro qual detalhe está ajudando e qual está
          atrapalhando. Quando um resultado aparece, abra a ficha, confira o elenco e a sinopse e só depois decida se é a obra
          certa.
        </p>
        <p class="text-slate-300">
          Se nenhuma busca der resultado, o problema pode estar na pista e não na pesquisa. Uma cena muito genérica, como um
          corredor ou um carro na estrada, pode aparecer em milhares de obras. Nesse caso, procure outra pista mais específica,
          como um diálogo marcante, uma trilha, um cenário raro ou um elenco que você se lembre bem.
        </p>
        <h2 class="text-2xl font-semibold">Erros comuns</h2>
        <ul class="list-disc space-y-2 pl-5 text-slate-300">
          <li>
            <strong class="text-slate-100">Pesquisar com frases longas.</strong> Palavras-chave costumam funcionar melhor do que
            parágrafos inteiros.
          </li>
          <li>
            <strong class="text-slate-100">Confiar no primeiro resultado.</strong> Títulos com nomes parecidos existem. Confira o
            ano e o tipo.
          </li>
          <li>
            <strong class="text-slate-100">Desistir cedo.</strong> Às vezes, o título aparece na terceira ou quarta tentativa,
            quando a descrição é ajustada.
          </li>
        </ul>
      </section>

      <section class="space-y-3">
        <p class="text-slate-300">
          Se o problema é organizar as indicações que chegam, leia
          <RouterLink :to="{ name: 'guide-registrar-print' }" class="text-indigo-300 underline hover:text-indigo-200">
            Como registrar um filme ou série a partir de um print
          </RouterLink>
          . Para entender o conceito de watchlist, o guia
          <RouterLink :to="{ name: 'guide-watchlist' }" class="text-indigo-300 underline hover:text-indigo-200">
            O que é uma watchlist e como montar a sua
          </RouterLink>
          apresenta a base do método.
        </p>
      </section>

      <section id="fontes" class="space-y-3">
        <h2 class="text-2xl font-semibold">Fontes</h2>
        <ul class="list-disc space-y-2 pl-5 text-slate-300">
          <li>
            Google, Central de ajuda e blog sobre o Google Lens e a busca visual (em inglês):
            <a href="https://blog.google/products/google-lens/lens-on-ios-ai-overviews/" target="_blank" rel="noopener noreferrer" class="text-indigo-300 underline hover:text-indigo-200">blog.google</a>
          </li>
          <li>
            AndroidExperto, guia sobre como descobrir o nome de um filme a partir de detalhes vagos (em inglês):
            <a href="https://androidexperto.com/?p=336045" target="_blank" rel="noopener noreferrer" class="text-indigo-300 underline hover:text-indigo-200">androidexperto.com</a>
          </li>
          <li>
            The Limelight, guia sobre como identificar um filme a partir de uma cena (em inglês):
            <a href="https://thelimelight-app.pages.dev/blog/identify-movie-from-scene" target="_blank" rel="noopener noreferrer" class="text-indigo-300 underline hover:text-indigo-200">thelimelight-app.pages.dev</a>
          </li>
          <li>
            WMIT, aplicativo de identificação de filmes e séries por screenshot, na App Store (em inglês):
            <a href="https://apps.apple.com/us/app/id6756895144" target="_blank" rel="noopener noreferrer" class="text-indigo-300 underline hover:text-indigo-200">apps.apple.com</a>
          </li>
        </ul>
      </section>
      <RelatedPages />
    </article>
  </PublicPageLayout>
</template>
