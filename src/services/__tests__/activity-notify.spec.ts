import { describe, expect, it } from 'vitest'
import { buildActivityEmail, parseActivityEvent } from '../../../supabase/functions/_shared/activity-notify'

const ID = '123e4567-e89b-12d3-a456-426614174000'

describe('aviso de atividade da comunidade', () => {
  it('rejeita eventos inválidos', () => {
    for (const body of [null, {}, { kind: 'x', actor_id: ID, title: 'a' }, { kind: 'list', actor_id: 'no', title: 'a' }, { kind: 'item', actor_id: ID, title: ' ' }]) {
      expect(parseActivityEvent(body)).toBeNull()
    }
  })

  it('monta o e-mail de lista e de obra, escapando HTML e sem quebras no assunto', () => {
    const list = parseActivityEvent({ kind: 'list', actor_id: ID, actor_name: 'Ana', title: 'Natal\r\nBcc: x@y.com <b>' })!
    const email = buildActivityEmail(list, 'Bia Souza', 'https://app')
    expect(email.subject).not.toMatch(/[\r\n]/)
    expect(email.subject).toContain('criou a lista')
    expect(email.html).not.toContain('<b>')
    expect(email.text).toContain('Olá, Bia!')
    expect(email.text).toContain('Acesse: https://app')

    const item = parseActivityEvent({ kind: 'item', actor_id: ID, actor_name: '', title: 'Dark' })!
    expect(buildActivityEmail(item, null, null).subject).toBe('Um membro adicionou "Dark" ao app')
  })

  it('mostra a capa clicável no aviso de obra, no lugar do botão', () => {
    const item = parseActivityEvent({ kind: 'item', actor_id: ID, actor_name: 'Caio', title: 'Mr Inbetween', poster_path: '/abc.jpg' })!
    const html = buildActivityEmail(item, null, 'https://app').html
    expect(html).toContain('<a href="https://app"><img src="https://image.tmdb.org/t/p/w185/abc.jpg"')
    expect(html).not.toContain('Abrir o app')
  })

  it('sem capa válida mantém o botão; lista nunca mostra capa', () => {
    const bad = parseActivityEvent({ kind: 'item', actor_id: ID, title: 'X', poster_path: '/a/b.jpg' })!
    expect(bad.poster_path).toBeNull()
    expect(buildActivityEmail(bad, null, 'https://app').html).toContain('Abrir o app')
    const list = parseActivityEvent({ kind: 'list', actor_id: ID, title: 'Natal', poster_path: '/abc.jpg' })!
    expect(buildActivityEmail(list, null, 'https://app').html).not.toContain('<img')
  })
})
