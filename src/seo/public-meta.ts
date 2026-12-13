// Metadados das páginas públicas (SEO-501). Usados pela pré-renderização:
// ficam no HTML gerado no build, sem depender de JavaScript.
// Textos iniciais (SEO-503); a revisão final vem depois da fase de conteúdo.

import type { ReactiveHead } from '@unhead/vue'

export const SITE_ORIGIN = 'https://watchltr.top'
export const SITE_NAME = 'Watchltr'

/** Imagem de partilha (1200×630) usada no WhatsApp, Instagram e Facebook (SEO-504). */
export const SHARE_IMAGE_URL = `${SITE_ORIGIN}/og-image.png`
export const SHARE_IMAGE_ALT = 'Watchltr: registre filmes e séries por captura de tela'

export const publicPages = {
  landing: {
    path: '/',
    title: 'Watchltr: registre filmes e séries por captura de tela',
    description:
      'Transforme um print de filme ou série em registro organizado em segundos. Crie listas para assistir depois, com notas e onde assistir.',
  },
  about: {
    path: '/sobre',
    title: 'Sobre o Watchltr · projeto em beta',
    description: 'Conheça o Watchltr, o projeto por trás do app para registrar filmes e séries por captura de tela, o estado do beta e quem está por trás dele.',
  },
  contact: {
    path: '/contato',
    title: 'Contato · Watchltr',
    description: 'Fale com o Watchltr para tirar dúvidas, enviar sugestões ou relatar erros pelo canal oficial, que é o perfil do projeto no Instagram.',
  },
  privacy: {
    path: '/privacidade',
    title: 'Política de privacidade · Watchltr',
    description: 'Quais dados o Watchltr trata, para que servem, quais serviços externos recebem dados, incluindo OpenAI e TMDB, e como exercer seus direitos.',
  },
  terms: {
    path: '/termos',
    title: 'Termos de uso · Watchltr',
    description: 'Regras de uso do Watchltr: conta, identificação por IA, estado beta, dados de catálogo do TMDB, alterações e limites do serviço.',
  },
  faq: {
    path: '/perguntas-frequentes',
    title: 'Perguntas frequentes · Watchltr',
    description: 'Respostas sobre captura de tela, identificação por IA, listas, compartilhamento, capas do TMDB e exclusão de conta no Watchltr.',
  },
  guides: {
    path: '/guias',
    title: 'Guias para organizar filmes e séries · Watchltr',
    description: 'Guias do Watchltr para transformar indicações de filmes e séries em listas organizadas, com data de publicação em cada texto e fontes citadas.',
  },
  guideWatchlist: {
    path: '/guias/o-que-e-watchlist',
    title: 'O que é uma watchlist e como montar a sua · Watchltr',
    description: 'Entenda o que é uma watchlist, onde as indicações se perdem e como montar uma lista de filmes e séries em cinco passos, com exemplo.',
  },
  guideCriarLista: {
    path: '/guias/como-criar-lista-de-filmes-para-assistir',
    title: 'Como criar uma lista de filmes para assistir · Watchltr',
    description: 'Crie uma lista de filmes para assistir com nomes claros, critérios simples e status, sem excesso de listas ou títulos parados.',
  },
  guideOQueAssistir: {
    path: '/guias/o-que-assistir-hoje-como-escolher',
    title: 'O que assistir hoje: como escolher · Watchltr',
    description: 'Por que escolher o que assistir cansa, o que dizem os estudos sobre excesso de opções e uma regra simples para decidir hoje.',
  },
  guideListaSeries: {
    path: '/guias/lista-de-series-para-assistir-como-acompanhar-temporadas',
    title: 'Lista de séries para assistir · Watchltr',
    description: 'Estruture uma lista de séries com status, observações de progresso e revisão periódica, sem precisar anotar cada episódio do começo ao fim.',
  },
  guideRegistrarPrint: {
    path: '/guias/como-registrar-filme-ou-serie-a-partir-de-print',
    title: 'Registrar filme ou série a partir de um print · Watchltr',
    description: 'Passo a passo para transformar um print de indicação em registro na lista, com confirmação do título certo antes de salvar, sem digitar o nome.',
  },
  guideDescobrirNome: {
    path: '/guias/como-descobrir-nome-de-filme-ou-serie-pela-cena',
    title: 'Descobrir o nome de um filme ou série pela cena · Watchltr',
    description: 'Métodos para identificar um filme ou série a partir de uma imagem, de uma cena ou de um trecho do enredo, com pesquisa reversa e busca por palavras.',
  },
  features: {
    path: '/funcionalidades',
    title: 'Funcionalidades do Watchltr · listas e captura por print',
    description: 'Listas personalizadas, filmes e séries na mesma coleção, captura de indicações por print e instalação no celular como aplicativo.',
  },
  featureCapturaPrint: {
    path: '/funcionalidades/captura-por-print',
    title: 'Captura por print · registre filmes e séries em três passos',
    description: 'Envie um print de indicação, confirme o título certo e salve na sua lista em três passos, com privacidade e limites de uso explicados.',
  },
  howItWorks: {
    path: '/como-funciona',
    title: 'Como funciona o Watchltr · quatro passos para registrar',
    description: 'Veja como o Watchltr registra um filme ou série em quatro passos: criar listas, adicionar pelo nome ou por print e marcar como assistido.',
  },
  whyWatchlist: {
    path: '/por-que-usar-uma-watchlist',
    title: 'Por que usar uma watchlist para filmes e séries · Watchltr',
    description: 'Motivos para usar uma watchlist: reunir indicações espalhadas, escolher mais rápido e lembrar o que já foi assistido ou está em andamento.',
  },
  guideComparacaoLetterboxd: {
    path: '/guias/watchltr-e-letterboxd-qual-usar-para-organizar-filmes-e-series',
    title: 'Watchltr e Letterboxd: qual usar · Watchltr',
    description: 'Comparação entre Watchltr e Letterboxd: registro, listas, privacidade e custo, com fontes verificadas em dezembro de 2026.',
  },
  guideListasCompartilhadas: {
    path: '/guias/como-organizar-filmes-e-series-com-amigos',
    title: 'Como organizar filmes e séries com amigos · Watchltr',
    description: 'Listas compartilhadas no Watchltr: o que os outros membros veem, o que continua privado, como configurar e como montar uma lista de grupo.',
  },
  guideAcompanharSeries: {
    path: '/guias/como-acompanhar-series-em-andamento',
    title: 'Como acompanhar séries em andamento · Watchltr',
    description: 'Como registrar temporadas, episódios e status de séries em andamento, retomar depois de uma pausa e arquivar com critério.',
  },
  guideOrganizarIndicacoes: {
    path: '/guias/como-organizar-indicacoes-de-filmes-e-series',
    title: 'Como organizar indicações de filmes e séries · Watchltr',
    description: 'Método em quatro etapas para transformar prints, nomes e links de indicações em registros organizados, com o título certo.',
  },
} as const

export type PublicPageKey = keyof typeof publicPages

/** Objeto de head (unhead) com title, description, canonical e Open Graph de uma página pública. */
export function publicHead(key: PublicPageKey): ReactiveHead {
  const page = publicPages[key]
  const url = new URL(page.path, SITE_ORIGIN).href

  return {
    title: page.title,
    link: [{ rel: 'canonical', href: url }],
    meta: [
      { name: 'description', content: page.description },
      { property: 'og:type', content: 'website' },
      { property: 'og:site_name', content: SITE_NAME },
      { property: 'og:locale', content: 'pt_BR' },
      { property: 'og:title', content: page.title },
      { property: 'og:description', content: page.description },
      { property: 'og:url', content: url },
      { property: 'og:image', content: SHARE_IMAGE_URL },
      { property: 'og:image:width', content: '1200' },
      { property: 'og:image:height', content: '630' },
      { property: 'og:image:alt', content: SHARE_IMAGE_ALT },
      { name: 'twitter:card', content: 'summary_large_image' },
      { name: 'twitter:image', content: SHARE_IMAGE_URL },
    ],
  }
}
