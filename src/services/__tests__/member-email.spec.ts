import { describe, expect, it } from 'vitest'
import { MAX_RECIPIENTS_PER_RUN, parseSendRequest, selectRecipients } from '../../../supabase/functions/_shared/email-audience'
import { APP_GOALS, buildEmail, isEmailType, posterSrc } from '../../../supabase/functions/_shared/email-templates'
import { OCCASIONS } from '../../../supabase/functions/_shared/seasonal'

const NOW = Date.parse('2026-11-15T00:00:00Z')

describe('e-mails para membros: pedido de envio', () => {
  it('não envia por padrão: dry_run implícito é true', () => {
    expect(parseSendRequest({ type: 'lembrete', to: 'all' })).toEqual({
      ok: true,
      request: { type: 'lembrete', to: 'all', dryRun: true, occasion: null },
    })
  })

  it('só envia com "dry_run": false explícito', () => {
    const result = parseSendRequest({ type: 'lembrete', to: 'all', dry_run: false })
    expect(result).toEqual({ ok: true, request: { type: 'lembrete', to: 'all', dryRun: false, occasion: null } })
  })

  it('rejeita tipo desconhecido, destinatário inválido e dry_run não booleano', () => {
    expect(parseSendRequest({ type: 'spam', to: 'all' }).ok).toBe(false)
    expect(parseSendRequest({ type: 'lembrete', to: 'todos-menos-eu' }).ok).toBe(false)
    expect(parseSendRequest({ type: 'lembrete', to: 'all', dry_run: 'nao' }).ok).toBe(false)
    expect(parseSendRequest(null).ok).toBe(false)
    expect(parseSendRequest([]).ok).toBe(false)
  })

  it('reconhece apenas tipos cadastrados', () => {
    expect(isEmailType('lembrete')).toBe(true)
    expect(isEmailType('promocao')).toBe(false)
  })
})

describe('selectRecipients: quem recebe', () => {
  const users = [
    { email: 'Ana@x.com', email_confirmed_at: '2026-11-01T00:00:00Z', raw_user_meta_data: { name: ' Ana ' } },
    { email: 'pendente@x.com', email_confirmed_at: null },
    { email: 'banido@x.com', email_confirmed_at: '2026-11-01T00:00:00Z', banned_until: '2099-01-01T00:00:00Z' },
    { email: 'ban-expirado@x.com', email_confirmed_at: '2026-11-01T00:00:00Z', banned_until: '2020-01-01T00:00:00Z' },
    { email: 'ana@x.com', email_confirmed_at: '2026-11-02T00:00:00Z' },
    { email: 'invalido', email_confirmed_at: '2026-11-01T00:00:00Z' },
  ]

  it('inclui só membros confirmados, não banidos e sem duplicar', () => {
    const recipients = selectRecipients(users, 'all', NOW)
    expect(recipients).toEqual([
      { id: null, email: 'Ana@x.com', name: 'Ana' },
      { id: null, email: 'ban-expirado@x.com', name: null },
    ])
  })

  it('filtra por um e-mail específico, sem diferenciar maiúsculas', () => {
    expect(selectRecipients(users, 'ANA@x.com', NOW)).toHaveLength(1)
    expect(selectRecipients(users, 'fora@x.com', NOW)).toHaveLength(0)
  })

  it('respeita o limite por execução', () => {
    expect(MAX_RECIPIENTS_PER_RUN).toBeGreaterThan(0)
  })
})

describe('buildEmail: lembrete', () => {
  it('cita os três objetivos e escapa o nome no HTML', () => {
    const email = buildEmail('lembrete', { email: 'b@x.com', name: '<script>Bia</script>' }, { appUrl: 'https://app.exemplo.com' })
    expect(APP_GOALS).toHaveLength(3)
    for (const goal of APP_GOALS) {
      expect(email.text).toContain(goal.title)
      expect(email.html).toContain(goal.title)
    }
    expect(email.html).not.toContain('<script>')
    expect(email.html).toContain('&lt;script&gt;')
    expect(email.text).toContain('https://app.exemplo.com')
  })

  it('usa saudação genérica sem nome e omite o link sem APP_URL', () => {
    const email = buildEmail('lembrete', { email: 'b@x.com', name: null }, { appUrl: null })
    expect(email.text.startsWith('Olá!')).toBe(true)
    expect(email.text).not.toContain('Acesse:')
    expect(email.html).not.toContain('href=')
  })

  it('mantém o assunto em uma linha', () => {
    const email = buildEmail('lembrete', { email: 'b@x.com', name: 'Bia\r\nBcc: x@y.com' }, { appUrl: null })
    expect(email.subject).not.toMatch(/[\r\n]/)
    expect(email.text).not.toMatch(/Bcc: x@y\.com/)
  })
})

describe('e-mail sazonal', () => {
  const items = [1, 2, 3, 4, 5].map((n) => ({ title: `Obra ${n}`, mediaType: n % 2 ? 'movie' : 'tv' }))

  it('exige uma ocasião conhecida', () => {
    expect(parseSendRequest({ type: 'sazonal', to: 'all' }).ok).toBe(false)
    expect(parseSendRequest({ type: 'sazonal', to: 'all', occasion: 'halloween' }).ok).toBe(false)
    expect(parseSendRequest({ type: 'sazonal', to: 'all', occasion: 'natal' })).toEqual({
      ok: true,
      request: { type: 'sazonal', to: 'all', dryRun: true, occasion: 'natal' },
    })
  })

  it('combina a chamada da ocasião com as sugestões', () => {
    const email = buildEmail('sazonal', { email: 'a@x.com', name: 'Ana', recentItems: items }, { appUrl: null, occasion: 'natal' })
    expect(email.subject).toBe(OCCASIONS.natal.subject)
    expect(email.text).toContain(OCCASIONS.natal.headline)
    expect(email.text).toContain('5. Filme: Obra 5')
    expect(email.html).toContain(`<p>${OCCASIONS.natal.headline}</p>`)
  })

  it('falha sem ocasião', () => {
    expect(() => buildEmail('sazonal', { email: 'a@x.com', name: null, recentItems: items }, { appUrl: null })).toThrow()
  })
})

describe('capa da obra no e-mail', () => {
  const items = [
    { title: 'Dark', mediaType: 'tv', posterPath: '/abc123.jpg' },
    { title: 'Sem capa', mediaType: 'movie', posterPath: null },
  ]
  const email = buildEmail('ultimas_adicoes', { email: 'a@x.com', name: 'Ana', recentItems: items }, { appUrl: 'https://app.exemplo.com' })

  it('mostra a capa do TMDB, clicável para o app, no lugar do botão', () => {
    expect(email.html).toContain('<a href="https://app.exemplo.com"><img src="https://image.tmdb.org/t/p/w185/abc123.jpg"')
    expect(email.html).toContain('alt="Capa de Dark"')
    expect(email.html).not.toContain('Abrir o app')
  })

  it('obra sem capa aparece só com texto', () => {
    expect(email.html).toContain('2. Filme: Sem capa')
    expect(email.html.match(/<img /g)).toHaveLength(1)
  })

  it('mantém o botão quando nenhuma obra tem capa e a versão em texto continua com o link', () => {
    const noCover = buildEmail('ultimas_adicoes', { email: 'a@x.com', name: null, recentItems: [items[1]] }, { appUrl: 'https://app.exemplo.com' })
    expect(noCover.html).toContain('Abrir o app')
    expect(email.text).toContain('Acesse: https://app.exemplo.com')
  })

  it('só aceita caminhos simples de capa', () => {
    expect(posterSrc('/abc.jpg')).toBe('https://image.tmdb.org/t/p/w185/abc.jpg')
    for (const bad of [null, undefined, '', 'abc.jpg', '/a/b.jpg', '/x.jpg"onerror="1', 'https://evil.com/x.jpg']) expect(posterSrc(bad)).toBeNull()
  })

  it('sem APP_URL a capa aparece sem link', () => {
    const noLink = buildEmail('ultimas_adicoes', { email: 'a@x.com', name: null, recentItems: [items[0]] }, { appUrl: null })
    expect(noLink.html).toContain('<img ')
    expect(noLink.html).not.toContain('href=')
  })
})
