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
})
