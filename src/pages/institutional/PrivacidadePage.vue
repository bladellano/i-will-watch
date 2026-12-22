<script setup lang="ts">
import { useHead } from '@unhead/vue'
import PublicPageLayout from '@/components/public/PublicPageLayout.vue'
import { publicHead } from '@/seo/public-meta'

useHead(publicHead('privacy'))
</script>

<template>
  <PublicPageLayout>
    <h1 class="text-3xl font-bold leading-tight">Política de privacidade do Watchltr</h1>
    <p class="text-sm text-slate-400">Última atualização: 19 de dezembro de 2026.</p>

    <section class="space-y-3">
      <h2 class="text-2xl font-semibold">Quem trata os seus dados</h2>
      <p class="text-slate-300">
        Os dados do Watchltr são tratados pelo responsável pelo projeto, Caio Silva, que pode ser contactado pelo perfil
        @_caiodellano_ no Instagram.
      </p>
    </section>

    <section class="space-y-3">
      <h2 class="text-2xl font-semibold">Quais dados coletamos</h2>
      <ul class="list-disc space-y-2 pl-6 text-slate-300">
        <li>Dados da conta: endereço de e-mail e senha protegida, ou os dados da sua conta Google, quando você entra por ela.</li>
        <li>Dados de uso: as listas, obras, status, notas e observações que você registra.</li>
        <li>Capturas de tela que você envia para identificação, junto com o título ou link informados.</li>
        <li>Dados de comunidade: comentários, curtidas e o que você decide compartilhar nas listas públicas.</li>
      </ul>
    </section>

    <section class="space-y-3">
      <h2 class="text-2xl font-semibold">Para que usamos os dados</h2>
      <p class="text-slate-300">
        Usamos os dados para manter a sua conta, salvar as suas listas, identificar as obras que você envia e mostrar a
        comunidade que você escolheu acompanhar. Não vendemos dados pessoais.
      </p>
    </section>

    <section class="space-y-3">
      <h2 class="text-2xl font-semibold">Com quem os dados são compartilhados</h2>
      <p class="text-slate-300">
        Alguns serviços externos tratam dados para que o produto funcione:
      </p>
      <ul class="list-disc space-y-2 pl-6 text-slate-300">
        <li>Supabase: banco de dados, autenticação e armazenamento das capturas.</li>
        <li>OpenAI: recebe a imagem e o texto enviados quando você pede a identificação por IA. Isso só acontece com a sua confirmação.</li>
        <li>Google Analytics (GA4): mede o uso do site e do aplicativo. Só é ativado se você aceitar no aviso de cookies.</li>
        <li>TMDB: consultado para validar títulos e obter capas e informações de catálogo. Nenhum dado da sua conta é enviado ao TMDB.</li>
        <li>Watchmode: usado para mostrar onde assistir, quando essa consulta está disponível. Nenhum dado da sua conta é enviado.</li>
      </ul>
    </section>

    <section class="space-y-3">
      <h2 class="text-2xl font-semibold">Por quanto tempo guardamos</h2>
      <p class="text-slate-300">
        A imagem de uma captura é apagada quando a captura é concluída ou descartada. Os demais dados ficam guardados
        enquanto a conta existir, ou até você excluí-la. Em Meu perfil, a opção Excluir conta apaga de forma permanente a
        sua conta, as suas listas, observações, curtidas e capturas. Só permanece o registro, sem identificação, de que
        a IA foi usada (data, modelo e quantidade de tokens), necessário para controlar o custo do serviço.
      </p>
    </section>

    <section class="space-y-3">
      <h2 class="text-2xl font-semibold">Seus direitos</h2>
      <p class="text-slate-300">
        Você pode pedir acesso ou correção dos seus dados, excluir a sua conta diretamente em Meu perfil e revogar o
        compartilhamento das suas listas no perfil. Para pedidos que não sejam feitos pelo próprio aplicativo, use o
        contato indicado nesta página.
      </p>
      <p class="text-slate-300">
        Esta política foi escrita para atender à LGPD e ao RGPD.
      </p>
    </section>

    <section class="space-y-3">
      <h2 class="text-2xl font-semibold">Cookies e medição</h2>
      <p class="text-slate-300">
        O Watchltr usa armazenamento local do navegador para manter a sessão e permitir o funcionamento como aplicativo
        instalado.
      </p>
      <p class="text-slate-300">
        Usamos o Google Analytics 4, serviço de medição de audiência do Google, para entender como o Watchltr é usado e
        melhorar o produto. A medição só é ativada se você aceitar no aviso de cookies exibido na primeira visita.
      </p>
      <ul class="list-disc space-y-2 pl-6 text-slate-300">
        <li>Se você aceitar, o Google Analytics grava cookies e envia dados de navegação, como páginas visitadas, tipo de dispositivo e país aproximado, além de eventos de uso do app, como criação de lista e envio de captura.</li>
        <li>Se você recusar, nenhum cookie de medição é gravado e nenhum evento é enviado.</li>
        <li>Sua escolha fica salva no seu navegador, na chave watchltr:analytics-consent, e pode ser alterada limpando os dados do site.</li>
        <li>O Google trata os dados conforme a sua própria política de privacidade.</li>
        <li>Não enviamos ao Google o conteúdo das suas listas, obras, notas ou observações.</li>
      </ul>
    </section>
  </PublicPageLayout>
</template>
