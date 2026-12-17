import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'

// O ambiente de teste é node (sem DOM): o window e o document são simulados.
function fakeBrowser() {
  const store = new Map<string, string>()
  const win = {
    localStorage: {
      getItem: (key: string) => store.get(key) ?? null,
      setItem: (key: string, value: string) => {
        store.set(key, value)
      },
      removeItem: (key: string) => {
        store.delete(key)
      },
    },
    dataLayer: [] as unknown[],
    addEventListener: () => {},
  }
  vi.stubGlobal('window', win)
  vi.stubGlobal('document', { createElement: () => ({}), head: { appendChild: () => {} } })
  return win
}

describe('analytics.service', () => {
  let win: ReturnType<typeof fakeBrowser>

  beforeEach(() => {
    vi.resetModules()
    win = fakeBrowser()
  })

  afterEach(() => {
    vi.unstubAllEnvs()
    vi.unstubAllGlobals()
  })

  it('sem VITE_GA_MEASUREMENT_ID não mostra banner e não envia eventos', async () => {
    vi.stubEnv('VITE_GA_MEASUREMENT_ID', '')
    const mod = await import('@/modules/analytics/analytics.service')
    expect(mod.analyticsEnabled()).toBe(false)
    expect(mod.needsConsentBanner()).toBe(false)
    mod.track('sign_up')
    expect(win.dataLayer).toEqual([])
  })

  it('com ID e sem escolha, pede consentimento', async () => {
    vi.stubEnv('VITE_GA_MEASUREMENT_ID', 'G-TESTE123')
    const mod = await import('@/modules/analytics/analytics.service')
    expect(mod.needsConsentBanner()).toBe(true)
  })

  it('recusar grava a escolha e não envia eventos', async () => {
    vi.stubEnv('VITE_GA_MEASUREMENT_ID', 'G-TESTE123')
    const mod = await import('@/modules/analytics/analytics.service')
    mod.setConsent('denied')
    expect(mod.needsConsentBanner()).toBe(false)
    const before = win.dataLayer.length
    mod.track('list_create')
    expect(win.dataLayer.length).toBe(before)
  })

  it('aceitar libera o envio de eventos', async () => {
    vi.stubEnv('VITE_GA_MEASUREMENT_ID', 'G-TESTE123')
    const mod = await import('@/modules/analytics/analytics.service')
    mod.setConsent('granted')
    const before = win.dataLayer.length
    mod.track('title_add')
    expect(win.dataLayer.length).toBeGreaterThan(before)
  })

  it('o Consent Mode começa com tudo negado', async () => {
    vi.stubEnv('VITE_GA_MEASUREMENT_ID', 'G-TESTE123')
    const mod = await import('@/modules/analytics/analytics.service')
    mod.initAnalytics()
    const first = Array.from(win.dataLayer[0] as ArrayLike<unknown>)
    expect(first[0]).toBe('consent')
    expect(first[1]).toBe('default')
    expect(first[2]).toMatchObject({ analytics_storage: 'denied', ad_storage: 'denied' })
  })
})
