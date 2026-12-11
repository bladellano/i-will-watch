<script setup lang="ts">
import { useHead } from '@unhead/vue'
import { RouterLink } from 'vue-router'
import PublicPageLayout from '@/components/public/PublicPageLayout.vue'
import CtaRegistro from '@/components/public/CtaRegistro.vue'
import { publicHead } from '@/seo/public-meta'

useHead(publicHead('featureCapturaPrint'))
</script>

<template>
  <PublicPageLayout>
    <article class="space-y-8">
      <header class="space-y-3">
        <p class="text-sm text-slate-400">
          <RouterLink :to="{ name: 'landing' }" class="text-indigo-300 hover:text-indigo-200">Início</RouterLink>
          ·
          <RouterLink :to="{ name: 'features' }" class="text-indigo-300 hover:text-indigo-200">Funcionalidades</RouterLink>
          · Captura por print
        </p>
        <h1 class="text-3xl font-bold leading-tight">Captura por print: transforme uma indicação em registro em três passos</h1>
        <p class="text-slate-300">
          Recebeu uma indicação de filme ou série em uma conversa ou em uma rede social? Envie um print para o Watchltr. O app
          identifica os títulos possíveis e você escolhe o que salvar, sem digitar nada.
        </p>
        <CtaRegistro />
      </header>

      <section id="passos" class="space-y-3">
        <h2 class="text-2xl font-semibold">Como funciona em três passos</h2>
        <ol class="list-decimal space-y-2 pl-5 text-slate-300">
          <li>Envie a captura de tela pelo celular ou pelo computador. Também é possível informar um título ou um link, ou os dois.</li>
          <li>Toque em Identificar e confirme o aviso de uso da inteligência artificial. Os títulos encontrados aparecem com tipo e ano.</li>
          <li>Escolha o título certo e salve. A captura fica como registro até você concluí-la ou descartá-la.</li>
        </ol>
        <p class="text-slate-300">
          O envio da imagem salva a captura, mas não usa a identificação por IA. Ela só é usada quando você clica em Identificar.
        </p>
      </section>

      <section id="origem" class="space-y-3">
        <h2 class="text-2xl font-semibold">De onde vêm os prints</h2>
        <p class="text-slate-300">
          A captura funciona com qualquer print que mostre um título: uma mensagem de um amigo, uma publicação, uma notícia ou
          uma lista de recomendações. O app aceita imagens JPEG, PNG e WebP de até 5 MB.
        </p>
      </section>

      <section id="confirmacao" class="space-y-3">
        <h2 class="text-2xl font-semibold">Confirmação antes de salvar</h2>
        <p class="text-slate-300">
          A inteligência artificial sugere títulos, mas nunca salva nada sozinha. Cada resultado é conferido no catálogo do
          TMDB e precisa da sua confirmação. Quando a identificação não encontra nada, o app orienta a busca manual pelo
          nome, que não usa IA.
        </p>
      </section>

      <section id="privacidade" class="space-y-3">
        <h2 class="text-2xl font-semibold">Privacidade das imagens</h2>
        <p class="text-slate-300">
          Cada pessoa acessa apenas as próprias capturas. Ao concluir ou descartar uma captura, a imagem é apagada do
          armazenamento. Para saber quais serviços recebem dados e como exercer seus direitos, leia a
          <RouterLink :to="{ name: 'privacy' }" class="text-indigo-300 underline hover:text-indigo-200">política de privacidade</RouterLink>.
        </p>
      </section>

      <section id="limites" class="space-y-3">
        <h2 class="text-2xl font-semibold">Limites de uso</h2>
        <p class="text-slate-300">
          Cada pessoa pode fazer até dez identificações por IA a cada 24 horas. Esse limite pode ser ajustado pelo
          administrador do app.
        </p>
      </section>

      <section class="space-y-3">
        <h2 class="text-2xl font-semibold">Para saber mais</h2>
        <p class="text-slate-300">
          Veja o passo a passo com exemplos no guia
          <RouterLink :to="{ name: 'guide-registrar-print' }" class="text-indigo-300 underline hover:text-indigo-200">
            como registrar um filme ou série a partir de um print
          </RouterLink>
          . Se o nome não aparece no print, o guia
          <RouterLink :to="{ name: 'guide-descobrir-nome' }" class="text-indigo-300 underline hover:text-indigo-200">
            como descobrir o nome de um filme ou série pela cena
          </RouterLink>
          mostra alternativas. Para outras funções, veja as
          <RouterLink :to="{ name: 'features' }" class="text-indigo-300 underline hover:text-indigo-200">funcionalidades do Watchltr</RouterLink>.
        </p>
        <CtaRegistro />
      </section>
    </article>
  </PublicPageLayout>
</template>
