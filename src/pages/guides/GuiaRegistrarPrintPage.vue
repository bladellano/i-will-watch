<script setup lang="ts">
import { useHead } from '@unhead/vue'
import { RouterLink } from 'vue-router'
import PublicPageLayout from '@/components/public/PublicPageLayout.vue'
import PublicBreadcrumb from '@/components/public/PublicBreadcrumb.vue'
import RelatedPages from '@/components/public/RelatedPages.vue'
import { guideHead } from '@/seo/structured-data'

useHead(guideHead('guideRegistrarPrint'))
</script>

<template>
  <PublicPageLayout>
    <article class="space-y-8">
      <header class="space-y-3">
        <PublicBreadcrumb :items="[{ label: 'Início', name: 'landing' }, { label: 'Guias', name: 'guides' }, { label: 'Como registrar um filme ou série a partir de um print' }]" />
        <p class="text-sm text-slate-400">Publicado em 11 de dezembro de 2026</p>
        <h1 class="text-3xl font-bold leading-tight">Como registrar um filme ou série a partir de um print no Watchltr</h1>
        <p class="text-slate-300">
          Um print de conversa, de um post ou de uma tela de streaming contém a indicação que você quer guardar. O problema é
          transformar essa imagem em um registro organizado sem perder tempo. Este guia mostra como fazer isso no Watchltr em
          poucos toques: enviar a captura, identificar os títulos, confirmar o que interessa e salvar na lista certa.
        </p>
      </header>

      <nav aria-label="Índice do guia" class="rounded-lg border border-slate-800 p-5">
        <p class="mb-2 font-semibold">Neste guia</p>
        <ul class="list-disc space-y-1 pl-5 text-slate-300">
          <li><a href="#por-que-print" class="text-indigo-300 hover:text-indigo-200">Por que o print é a forma mais rápida</a></li>
          <li><a href="#antes" class="text-indigo-300 hover:text-indigo-200">O que vale a pena capturar</a></li>
          <li><a href="#passo-a-passo" class="text-indigo-300 hover:text-indigo-200">Passo a passo no Watchltr</a></li>
          <li><a href="#varios-titulos" class="text-indigo-300 hover:text-indigo-200">Quando o print tem vários títulos</a></li>
          <li><a href="#nao-encontrou" class="text-indigo-300 hover:text-indigo-200">Quando a identificação não encontra o título</a></li>
          <li><a href="#limites" class="text-indigo-300 hover:text-indigo-200">Limites, custo e privacidade</a></li>
          <li><a href="#habito" class="text-indigo-300 hover:text-indigo-200">Um hábito de trinta segundos</a></li>
          <li><a href="#erros" class="text-indigo-300 hover:text-indigo-200">Erros comuns</a></li>
          <li><a href="#fontes" class="text-indigo-300 hover:text-indigo-200">Fontes</a></li>
        </ul>
      </nav>

      <section id="por-que-print" class="space-y-3">
        <h2 class="text-2xl font-semibold">Por que o print é a forma mais rápida</h2>
        <p class="text-slate-300">
          Digitar um título exige lembrar do nome exato, e muitas vezes o nome não está na tela. Um print guarda o que
          importa no momento em que a indicação chega: a imagem com o título, o pôster ou a cena. Ele é rápido de fazer e
          não exige atenção além de um toque. Por isso, o print funciona bem como registro inicial, mesmo quando você não tem
          tempo para pesquisar nada naquele momento.
        </p>
        <p class="text-slate-300">
          Além disso, guardar a imagem sem identificar permite decidir depois, com calma, se a indicação merece espaço na lista.
          O Watchltr foi pensado para esse fluxo. A experiência principal é justamente transformar uma captura de tela em
          registros organizados, com a confirmação do usuário antes de salvar. O resto deste guia mostra como usar esse fluxo
          sem atrito.
        </p>
      </section>

      <section id="antes" class="space-y-3">
        <h2 class="text-2xl font-semibold">O que vale a pena capturar</h2>
        <p class="text-slate-300">
          Alguns cuidados tornam a identificação mais precisa. O primeiro é o corte. Capture a parte da tela que contém o título
          ou o pôster, sem a conversa inteira ao redor, se isso for possível. Títulos grandes e legíveis são reconhecidos com mais
          facilidade do que letras pequenas em uma imagem muito comprimida.
        </p>
        <p class="text-slate-300">
          O segundo é o formato. O Watchltr aceita imagens JPEG, PNG e WebP, de até 5 MB. Se a captura for maior, reduza a
          resolução ou recorte a área antes de enviar. A mensagem de erro aparece na tela, mas o ajuste simples é cortar a
          imagem na própria galeria do celular.
        </p>
        <p class="text-slate-300">
          O terceiro é o contexto. Se o print mostra apenas uma cena sem título, vale anotar, junto da captura, qualquer pista
          que você tenha, como o nome de quem recomendou. Essa pista pode ser digitada depois, e ajuda na confirmação.
        </p>
      </section>

      <section id="passo-a-passo" class="space-y-3">
        <h2 class="text-2xl font-semibold">Passo a passo no Watchltr</h2>
        <ol class="list-decimal space-y-3 pl-5 text-slate-300">
          <li>
            <strong class="text-slate-100">Envie a captura.</strong> Abra a tela de captura no celular e escolha a imagem. Você
            também pode informar um título ou um link, ou os dois juntos. O envio salva a captura, sem usar inteligência
            artificial, e ela fica pendente até você decidir o próximo passo.
          </li>
          <li>
            <strong class="text-slate-100">Identifique com IA, quando quiser.</strong> Na captura pendente, toque em identificar
            com IA e confirme o aviso de custo. A IA propõe os títulos que aparecem na imagem, e cada um é validado no catálogo do
            TMDB antes de ser mostrado.
          </li>
          <li>
            <strong class="text-slate-100">Confirme o que quer salvar.</strong> Os resultados chegam para a sua decisão. Veja o
            tipo, o ano e a capa, e marque apenas os títulos que deseja registrar. A IA nunca salva nada sozinha.
          </li>
          <li>
            <strong class="text-slate-100">Escolha a lista e o status.</strong> Cada título confirmado vai para a lista que você
            escolher, com o status Assistir. Depois, você pode fixar, mover ou copiar a obra.
          </li>
          <li>
            <strong class="text-slate-100">Conclua a captura.</strong> Ao finalizar, a imagem é apagada do armazenamento. O que
            permanece é o registro organizado na sua lista.
          </li>
        </ol>
        <p class="text-slate-300">
          Se preferir não usar IA, digite o nome do título e faça a busca manual no catálogo. O resultado chega ao mesmo lugar: um
          título confirmado na lista, com o status Assistir.
        </p>
      </section>

      <section id="varios-titulos" class="space-y-3">
        <h2 class="text-2xl font-semibold">Quando o print tem vários títulos</h2>
        <p class="text-slate-300">
          Um print de conversa com três ou quatro indicações pode gerar uma única captura. A identificação propõe os candidatos
          que aparecem na imagem, e você escolhe quais salvar. Não é preciso separar a imagem em partes antes do envio.
        </p>
        <p class="text-slate-300">
          Ao confirmar, revise cada candidato. Um título com nome parecido pode ser outro filme ou uma série com o mesmo nome. O
          ano e o tipo ajudam a diferenciar. Se o resultado não corresponder ao que você viu, busque pelo nome original.
        </p>
      </section>

      <section id="nao-encontrou" class="space-y-3">
        <h2 class="text-2xl font-semibold">Quando a identificação não encontra o título</h2>
        <p class="text-slate-300">
          Nem toda imagem é identificada. Prints muito pequenos, cenas genéricas, legendas em outro idioma ou títulos pouco
          conhecidos podem render poucos resultados. Nesses casos, o caminho mais curto é a busca manual pelo nome, que não usa
          inteligência artificial e consulta diretamente o catálogo.
        </p>
        <p class="text-slate-300">
          Se o nome também não aparece na imagem, use o contexto da conversa: quem indicou, em que assunto, qual foi a frase.
          Com isso, a busca fica mais precisa. O guia
          <RouterLink :to="{ name: 'guide-descobrir-nome' }" class="text-indigo-300 underline hover:text-indigo-200">
            Como descobrir o nome de um filme ou série pela cena
          </RouterLink>
          aprofunda essa etapa.
        </p>
      </section>

      <section id="limites" class="space-y-3">
        <h2 class="text-2xl font-semibold">Limites, custo e privacidade</h2>
        <p class="text-slate-300">
          A identificação por IA tem um limite de dez usos a cada 24 horas por pessoa. Esse limite protege o uso da conta e
          controla o custo do serviço. Além disso, cada identificação exige um clique seu e a confirmação do aviso de custo.
          Capturas sem IA, como o próprio envio do print, não têm esse limite. Enquanto aguarda a identificação, a captura continua salva como pendente.
        </p>
        <p class="text-slate-300">
          As capturas ficam em armazenamento privado, acessíveis apenas à sua conta. A imagem é apagada quando a captura é
          concluída ou descartada. Para saber quais serviços externos recebem dados, como o TMDB e a OpenAI, leia a
          <RouterLink :to="{ name: 'privacy' }" class="text-indigo-300 underline hover:text-indigo-200">política de privacidade</RouterLink>.
        </p>
      </section>

      <section id="habito" class="space-y-3">
        <h2 class="text-2xl font-semibold">Um hábito de trinta segundos</h2>
        <p class="text-slate-300">
          O melhor resultado vem de um hábito curto. Quando chega uma indicação por print, envie a captura naquele momento, sem
          identificar. Uma vez por dia, ou por semana, abra as capturas pendentes, identifique as que interessam e confirme. Assim, o
          trabalho de organizar fica distribuído, e nenhuma indicação se acumula sem destino.
        </p>
        <p class="text-slate-300">
          Imagine uma pessoa que recebe, na semana, três prints de amigos com indicações. Na quarta-feira, ela envia os três
          prints pela captura, sem identificar nada. No sábado, abre as capturas pendentes, identifica as duas que ainda
          interessam e confirma os títulos corretos. Ao final, as obras estão na lista de fim de semana, com o status Assistir.
          Todo o processo leva alguns minutos e não depende de lembrar de nada.
        </p>
        <p class="text-slate-300">
          Esse ritmo é o que transforma um hábito de guardar prints em um registro organizado de verdade. A galeria deixa de ser o
          arquivo das indicações, e a lista passa a cumprir esse papel.
        </p>
      </section>

      <section id="erros" class="space-y-3">
        <h2 class="text-2xl font-semibold">Erros comuns</h2>
        <ul class="list-disc space-y-2 pl-5 text-slate-300">
          <li>
            <strong class="text-slate-100">Identificar todas as capturas de uma vez.</strong> Isso consome o limite diário com
            indicações que talvez você nem queira assistir. Identifique só as que interessam.
          </li>
          <li>
            <strong class="text-slate-100">Confirmar sem revisar.</strong> Um título com nome parecido pode entrar na lista errada.
            Confira o tipo e o ano antes de salvar.
          </li>
          <li>
            <strong class="text-slate-100">Enviar prints cheios de informação irrelevante.</strong> Um corte bem feito melhora a
            leitura do título e reduz o trabalho de confirmação depois.
          </li>
          <li>
            <strong class="text-slate-100">Deixar capturas pendentes para sempre.</strong> Uma captura antiga perde o contexto da
            indicação. Decida o destino dela em poucos dias.
          </li>
        </ul>
      </section>

      <section id="fontes" class="space-y-3">
        <h2 class="text-2xl font-semibold">Fontes</h2>
        <ul class="list-disc space-y-2 pl-5 text-slate-300">
          <li>
            TMDB, perguntas frequentes para desenvolvedores, com as regras de atribuição do catálogo usado para validar os títulos
            (em inglês):
            <a href="https://developer.themoviedb.org/docs/faq" target="_blank" rel="noopener noreferrer" class="text-indigo-300 underline hover:text-indigo-200">developer.themoviedb.org</a>
          </li>
          <li>
            Guia do próprio Watchltr sobre a organização de indicações:
            <RouterLink :to="{ name: 'guide-organizar-indicacoes' }" class="text-indigo-300 underline hover:text-indigo-200">Como organizar indicações de filmes e séries</RouterLink>
          </li>
        </ul>
      </section>
      <RelatedPages />
    </article>
  </PublicPageLayout>
</template>
