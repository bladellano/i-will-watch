import { describe, expect, it } from 'vitest'
import { DELETE_CONFIRMATION, hasPasswordLogin, isDeleteConfirmed } from '../account'

describe('isDeleteConfirmed', () => {
  it('aceita a frase com espaços e qualquer caixa', () => {
    expect(isDeleteConfirmed(DELETE_CONFIRMATION)).toBe(true)
    expect(isDeleteConfirmed('  excluir ')).toBe(true)
  })

  it.each(['', 'excluir conta', 'EXCLUI', 'DELETE'])('rejeita "%s"', (typed) => {
    expect(isDeleteConfirmed(typed)).toBe(false)
  })
})

describe('hasPasswordLogin', () => {
  it('é verdadeiro quando o provedor email está presente', () => {
    expect(hasPasswordLogin({ app_metadata: { provider: 'email', providers: ['email'] } })).toBe(true)
    expect(hasPasswordLogin({ app_metadata: { providers: ['google', 'email'] } })).toBe(true)
  })

  it('é falso para conta só com Google ou sem usuário', () => {
    expect(hasPasswordLogin({ app_metadata: { provider: 'google', providers: ['google'] } })).toBe(false)
    expect(hasPasswordLogin({ app_metadata: {} })).toBe(false)
    expect(hasPasswordLogin(null)).toBe(false)
  })
})
