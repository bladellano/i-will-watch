<script setup lang="ts">
import { useHead } from '@unhead/vue'
import { RouterLink } from 'vue-router'
import PublicPageLayout from '@/components/public/PublicPageLayout.vue'
import PublicBreadcrumb from '@/components/public/PublicBreadcrumb.vue'
import RelatedPages from '@/components/public/RelatedPages.vue'
import { guideHead } from '@/seo/structured-data'

useHead(guideHead('guideListasCompartilhadas'))
</script>

<template>
  <PublicPageLayout>
    <article class="space-y-8">
      <header class="space-y-3">
        <PublicBreadcrumb :items="[{ label: 'Início', name: 'landing' }, { label: 'Guias', name: 'guides' }, { label: 'Como organizar filmes e séries com amigos: listas compartilhadas e privacidade' }]" />
        <p class="text-sm text-slate-400">Publicado em 11 de dezembro de 2026</p>
        <h1 class="text-3xl font-bold leading-tight">Como organizar filmes e séries com amigos no Watchltr: listas compartilhadas e privacidade</h1>
        <p class="text-slate-300">
          Muitas indicações de filmes e séries nascem em grupo: um amigo recomenda, a família sugere algo para o fim de semana,
          o casal decide o próximo filme. Organizar essas escolhas em conjunto exige cuidado com o que é mostrado a cada pessoa.
          Este guia explica como usar listas compartilhadas no Watchltr, o que os outros membros veem e o que permanece privado.
        </p>
      </header>

      <nav aria-label="Índice do guia" class="rounded-lg border border-slate-800 p-5">
        <p class="mb-2 font-semibold">Neste guia</p>
        <ul class="list-disc space-y-1 pl-5 text-slate-300">
          <li><a href="#por-que" class="text-indigo-300 hover:text-indigo-200">Por que compartilhar listas</a></li>
          <li><a href="#o-que-ve" class="text-indigo-300 hover:text-indigo-200">O que os outros membros veem</a></li>
          <li><a href="#o-que-fica-privado" class="text-indigo-300 hover:text-indigo-200">O que continua privado</a></li>
          <li><a href="#configurar" class="text-indigo-300 hover:text-indigo-200">Como configurar o compartilhamento</a></li>
          <li><a href="#listas-em-grupo" class="text-indigo-300 hover:text-indigo-200">Listas para grupos e casais</a></li>
          <li><a href="#interacoes" class="text-indigo-300 hover:text-indigo-200">Curtidas e comentários</a></li>
          <li><a href="#erros" class="text-indigo-300 hover:text-indigo-200">Erros comuns</a></li>
          <li><a href="#fontes" class="text-indigo-300 hover:text-indigo-200">Fontes e limites</a></li>
        </ul>
      </nav>

      <section id="por-que" class="space-y-3">
        <h2 class="text-2xl font-semibold">Por que compartilhar listas</h2>
        <p class="text-slate-300">
          Uma lista compartilhada evita um problema comum: a mesma indicação chega a três pessoas diferentes e cada uma guarda
          de um jeito. Quando a lista é do grupo, ela deixa claro o que já foi sugerido e o que ainda está em aberto. Também
          ajuda a escolher o que ver junto, porque todos enxergam as mesmas opções.
        </p>
        <p class="text-slate-300">
          O compartilhamento é útil, mas não deve ser automático. Parte do que você registra é pessoal: notas, datas,
          observações e o status de cada obra. O cuidado está em separar o que faz parte da lista pública do que fica apenas
          com você.
        </p>
      </section>

      <section id="o-que-ve" class="space-y-3">
        <h2 class="text-2xl font-semibold">O que os outros membros veem</h2>
        <p class="text-slate-300">
          No Watchltr, uma lista compartilhada aparece para outros membros em modo somente leitura. Quem a visualiza enxerga o
          nome da lista, a descrição, a contagem de obras e as próprias obras. Ninguém consegue editar a lista de outra pessoa.
        </p>
        <p class="text-slate-300">
          Esse modelo permite mostrar o que está em uma lista sem entregar o controle dela. Se um amigo quer sugerir um título,
          ele registra na própria lista, ou comenta na atividade do app. A decisão sobre o que entra na sua lista continua com
          você.
        </p>
      </section>

      <section id="o-que-fica-privado" class="space-y-3">
        <h2 class="text-2xl font-semibold">O que continua privado</h2>
        <p class="text-slate-300">
          Notas, status, datas e observações nunca são exibidos para outros membros, mesmo quando a lista está compartilhada.
          Isso significa que uma pessoa que vê a sua lista de filmes não sabe quais você já assistiu, quais você arquivou e
          quais notas deu. Ela vê apenas as obras que estão na lista.
        </p>
        <p class="text-slate-300">
          Essa separação tem uma consequência prática. Uma observação como "não gostei do final" é para o seu registro, e não
          precisa ser lida pelo grupo. Use a observação à vontade, sabendo que ela fica restrita à sua conta.
        </p>
      </section>

      <section id="configurar" class="space-y-3">
        <h2 class="text-2xl font-semibold">Como configurar o compartilhamento</h2>
        <p class="text-slate-300">
          O compartilhamento de listas vem ligado por padrão. Para mudar essa configuração, acesse o seu perfil e desligue a
          opção de compartilhar listas. Quando ela estiver desligada, suas listas deixam de aparecer para outros membros, e o
          restante do uso do app continua igual.
        </p>
        <p class="text-slate-300">
          Antes de criar a primeira lista de grupo, confira essa configuração. É melhor decidir logo no começo do que descobrir
          depois que uma lista estava aberta sem que você percebesse.
        </p>
      </section>

      <section id="listas-em-grupo" class="space-y-3">
        <h2 class="text-2xl font-semibold">Listas para grupos e casais</h2>
        <p class="text-slate-300">
          Uma boa prática é criar uma lista específica para o grupo, com um nome que deixe claro o propósito. Por exemplo, Filmes
          para o fim de semana com a família, ou Séries para ver juntos. A lista do grupo deve conter só o que é compartilhável,
          e as escolhas pessoais podem ficar em outra lista privada.
        </p>
        <p class="text-slate-300">
          Para casais, a lista compartilhada pode funcionar como um acordo. Cada um adiciona as indicações que quer ver, e a
          escolha da noite sai da lista. Fixar as obras no topo ajuda a mostrar a prioridade combinada. Revise a lista uma vez
          por mês, para retirar o que já foi visto e o que ninguém quer mais assistir.
        </p>
        <p class="text-slate-300">
          Com amigos, a lista funciona melhor quando tem um critério claro, como filmes de terror para o próximo encontro, ou
          documentários para quem gosta de temas específicos. Sem critério, a lista cresce e ninguém sabe por onde começar.
        </p>
      </section>

      <section id="interacoes" class="space-y-3">
        <h2 class="text-2xl font-semibold">Curtidas e comentários</h2>
        <p class="text-slate-300">
          Além das listas, o Watchltr tem uma linha do tempo da comunidade, com comentários e curtidas. Cada membro pode curtir a
          adição de uma obra, e a curtida é única por pessoa e obra. Também é possível registrar que começou a assistir a um
          título, e essa informação aparece na atividade.
        </p>
        <p class="text-slate-300">
          Essas interações são um bom complemento para a lista do grupo, porque permitem comentar sem editar o que foi
          registrado. Mesmo assim, vale lembrar que a linha do tempo mostra atividades, e não substitui a configuração de
          compartilhamento da sua conta.
        </p>
      </section>

      <section id="erros" class="space-y-3">
        <h2 class="text-2xl font-semibold">Erros comuns</h2>
        <ul class="list-disc space-y-2 pl-5 text-slate-300">
          <li>
            <strong class="text-slate-100">Compartilhar tudo sem pensar.</strong> Uma lista pessoal com temas delicados não
            precisa ser vista pelo grupo. Separe as listas conforme o uso.
          </li>
          <li>
            <strong class="text-slate-100">Usar a lista compartilhada como caixa de entrada.</strong> Quando todas as indicações
            caem no mesmo lugar, a lista perde o critério. Filtre antes de adicionar.
          </li>
          <li>
            <strong class="text-slate-100">Supor que as observações são públicas.</strong> Elas não são exibidas para outros
            membros, mas vale conferir a configuração do seu perfil para ter certeza do que está ativo.
          </li>
        </ul>
      </section>

      <section id="fontes" class="space-y-3">
        <h2 class="text-2xl font-semibold">Fontes e limites</h2>
        <p class="text-slate-300">
          As regras de compartilhamento descritas aqui são as da versão atual do Watchltr, conforme a página de perguntas
          frequentes e a política de privacidade. Para excluir a conta, a própria página de perguntas frequentes indica que o
          pedido é feito pelo canal oficial no Instagram, porque ainda não há uma opção de exclusão dentro do app.
        </p>
        <ul class="list-disc space-y-2 pl-5 text-slate-300">
          <li>
            Perguntas frequentes do Watchltr, com as regras de compartilhamento e de exclusão de conta:
            <RouterLink :to="{ name: 'faq' }" class="text-indigo-300 underline hover:text-indigo-200">página de perguntas frequentes</RouterLink>
          </li>
          <li>
            Política de privacidade do Watchltr, com os dados tratados e os serviços externos:
            <RouterLink :to="{ name: 'privacy' }" class="text-indigo-300 underline hover:text-indigo-200">política de privacidade</RouterLink>
          </li>
        </ul>
      </section>

      <section class="space-y-3">
        <p class="text-slate-300">
          Para comparar o Watchltr com outro serviço de listas de cinema, leia
          <RouterLink :to="{ name: 'guide-comparacao-letterboxd' }" class="text-indigo-300 underline hover:text-indigo-200">
            Watchltr e Letterboxd: qual usar para organizar filmes e séries
          </RouterLink>
          . Para montar a lista do grupo, o guia
          <RouterLink :to="{ name: 'guide-criar-lista' }" class="text-indigo-300 underline hover:text-indigo-200">
            Como criar uma lista de filmes para assistir
          </RouterLink>
          mostra o passo a passo.
        </p>
      </section>
      <RelatedPages />
    </article>
  </PublicPageLayout>
</template>
