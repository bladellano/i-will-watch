// Medição com Google Analytics 4 e Consent Mode v2 (SEO-901).
// Sem VITE_GA_MEASUREMENT_ID, nada é carregado e nenhum banner aparece.
// O script só entra depois que o visitante aceita; a escolha fica no navegador.

const CONSENT_KEY = 'watchltr:analytics-consent'

export type ConsentChoice = 'granted' | 'denied'

declare global {
  interface Window {
    dataLayer: unknown[]
  }
}

export function measurementId(): string {
  const id = import.meta.env.VITE_GA_MEASUREMENT_ID as string | undefined
  return id?.trim() ?? ''
}

export function analyticsEnabled(): boolean {
  return measurementId() !== ''
}

function readConsent(): ConsentChoice | null {
  try {
    const value = window.localStorage.getItem(CONSENT_KEY)
    return value === 'granted' || value === 'denied' ? value : null
  } catch {
    return null
  }
}

function writeConsent(choice: ConsentChoice): void {
  try {
    window.localStorage.setItem(CONSENT_KEY, choice)
  } catch {
    // Sem armazenamento, a escolha vale só para esta visita.
  }
}

function gtag(..._args: unknown[]): void {
  // O gtag.js precisa do objeto `arguments`, não de um array.
  // eslint-disable-next-line prefer-rest-params
  window.dataLayer.push(arguments)
}

let scriptLoaded = false

function loadScript(id: string): void {
  if (scriptLoaded) return
  scriptLoaded = true
  const script = document.createElement('script')
  script.async = true
  script.src = `https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(id)}`
  document.head.appendChild(script)
  gtag('js', new Date())
  gtag('config', id, { send_page_view: false })
}

/** Define o estado padrão do Consent Mode (tudo negado) e carrega o script se já houve aceite. */
export function initAnalytics(): void {
  const id = measurementId()
  if (!id || typeof window === 'undefined') return
  window.dataLayer = window.dataLayer ?? []
  gtag('consent', 'default', {
    analytics_storage: 'denied',
    ad_storage: 'denied',
    ad_user_data: 'denied',
    ad_personalization: 'denied',
  })
  window.addEventListener('appinstalled', () => track('pwa_install'))
  if (readConsent() === 'granted') {
    gtag('consent', 'update', { analytics_storage: 'granted' })
    loadScript(id)
  }
}

/** O banner aparece só quando há GA configurado e o visitante ainda não escolheu. */
export function needsConsentBanner(): boolean {
  return analyticsEnabled() && readConsent() === null
}

export function setConsent(choice: ConsentChoice): void {
  const id = measurementId()
  writeConsent(choice)
  if (!id || typeof window === 'undefined') return
  window.dataLayer = window.dataLayer ?? []
  gtag('consent', 'update', { analytics_storage: choice })
  if (choice === 'granted') loadScript(id)
}

/** Envia um evento só com consentimento. Os parâmetros não devem conter dados pessoais. */
export function track(name: string, params?: Record<string, string | number | boolean>): void {
  if (!analyticsEnabled() || readConsent() !== 'granted' || !window.dataLayer) return
  if (params) gtag('event', name, params)
  else gtag('event', name)
}

/** Visualização de página nas rotas da aplicação (o SPA não recarrega a página). Só o caminho, sem query. */
export function trackPageView(path: string): void {
  track('page_view', { page_path: path })
}
