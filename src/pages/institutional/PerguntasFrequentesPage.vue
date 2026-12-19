<script setup lang="ts">
import { useHead } from '@unhead/vue'
import PublicPageLayout from '@/components/public/PublicPageLayout.vue'
import { publicHead } from '@/seo/public-meta'

useHead(publicHead('faq'))

// Respostas conferidas no código: limites de IA (identify-media), uma curtida por membro
// (chave primária de item_likes), compartilhamento ligado por padrão (share_lists) e
// remoção da imagem ao concluir ou descartar a captura.
const questions = [
  {
    question: 'O Watchltr é um site de streaming?',
    answer:
      'Não. O Watchltr não transmite filmes nem séries. Ele serve para registrar as indicações que você recebe e organizá-las em listas para assistir depois.',
  },
  {
    question: 'Preciso instalar alguma coisa?',
    answer:
      'Não é preciso passar por uma loja de aplicativos. O Watchltr é um aplicativo web instalável: você pode adicioná-lo à tela inicial do celular ou instalá-lo no computador.',
  },
  {
    question: 'Como funciona a captura?',
    answer:
      'Você envia uma captura de tela da indicação, um título ou um link. O envio salva a captura sem usar inteligência artificial. A identificação só começa quando você pede e confirma o aviso de custo. Depois, você escolhe o que quer salvar.',
  },
  {
    question: 'A inteligência artificial salva títulos sozinha?',
    answer:
      'Não. Ela só sugere títulos, que são conferidos no catálogo do TMDB. Nada entra na sua coleção sem a sua confirmação.',
  },
  {
    question: 'Posso registrar um título sem usar inteligência artificial?',
    answer:
      'Sim. Se a identificação não encontrar o título, você pode buscá-lo pelo nome. A busca manual não usa inteligência artificial.',
  },
  {
    question: 'Quantas identificações por IA posso fazer?',
    answer:
      'Cada conta pode fazer até 10 identificações a cada 24 horas. Há também um limite diário e mensal para o aplicativo como um todo, definido pelo administrador. Quando ele é atingido, a busca manual continua disponível.',
  },
  {
    question: 'As minhas listas são públicas?',
    answer:
      'Não. Suas listas, notas, status e observações são visíveis só para você, a menos que você decida compartilhar uma lista.',
  },
  {
    question: 'Posso compartilhar as minhas listas?',
    answer:
      'Sim. O compartilhamento vem ligado por padrão, e outros membros veem apenas o nome da lista, a descrição, a contagem e as obras, em modo somente leitura. Você pode desligar o compartilhamento no seu perfil.',
  },
  {
    question: 'De onde vêm as capas e as informações dos títulos?',
    answer:
      'Do TMDB, a base pública de filmes e séries. Este produto usa a API do TMDB, mas não é endossado nem certificado pelo TMDB.',
  },
  {
    question: 'Onde posso assistir a um título?',
    answer:
      'Quando a informação está disponível, cada obra mostra os serviços de streaming em que está presente, por país. Hoje a consulta cobre Portugal, Brasil e Espanha. Se não houver dados, o Watchltr não sugere uma resposta.',
  },
  {
    question: 'Como apago a minha conta?',
    answer:
      'Entre na sua conta, abra Meu perfil e use Excluir conta. A exclusão é permanente e não pede confirmação por e-mail, então funciona mesmo que você já não tenha acesso ao e-mail cadastrado; quem entra com senha precisa informá-la. Se não conseguir entrar na conta, envie o pedido pelo perfil @_caiodellano_ no Instagram, informando o e-mail da conta. Veja também a política de privacidade.',
  },
]
</script>

<template>
  <PublicPageLayout>
    <h1 class="text-3xl font-bold leading-tight">Perguntas frequentes sobre o Watchltr</h1>
    <p class="text-slate-300">Respostas curtas sobre o funcionamento do Watchltr. Para outras dúvidas, use a página de contato.</p>

    <section class="space-y-6 pt-2">
      <div v-for="item in questions" :key="item.question" class="space-y-2 border-t border-slate-800 pt-5">
        <h2 class="text-lg font-semibold">{{ item.question }}</h2>
        <p class="text-slate-300">{{ item.answer }}</p>
      </div>
    </section>
  </PublicPageLayout>
</template>
