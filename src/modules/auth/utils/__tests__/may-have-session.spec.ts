import { describe, expect, it } from 'vitest'
import { mayHaveSession } from '../may-have-session'

function storageWith(keys: string[]) {
  return { length: keys.length, key: (i: number) => keys[i] ?? null }
}
const noUrl = { hash: '', search: '' }

describe('mayHaveSession', () => {
  it('é falso para visitante anônimo', () => {
    expect(mayHaveSession(() => storageWith(['tema', 'outra']), noUrl)).toBe(false)
  })

  it('é verdadeiro com sessão do Supabase salva', () => {
    expect(mayHaveSession(() => storageWith(['sb-abcdef-auth-token']), noUrl)).toBe(true)
  })

  it('é verdadeiro no retorno do login com token no hash', () => {
    expect(mayHaveSession(() => storageWith([]), { hash: '#access_token=x&type=bearer', search: '' })).toBe(true)
  })

  it('é verdadeiro no retorno do login com code ou erro na query', () => {
    expect(mayHaveSession(() => storageWith([]), { hash: '', search: '?code=abc' })).toBe(true)
    expect(mayHaveSession(() => storageWith([]), { hash: '', search: '?error=access_denied' })).toBe(true)
  })

  it('ignora parâmetros que apenas contêm as palavras', () => {
    expect(mayHaveSession(() => storageWith([]), { hash: '', search: '?origem=/funcionalidades&barcode=1' })).toBe(false)
  })

  it('é verdadeiro quando o armazenamento está bloqueado', () => {
    const blocked = {
      get length(): number {
        throw new Error('bloqueado')
      },
      key: () => null,
    }
    expect(mayHaveSession(() => blocked, noUrl)).toBe(true)
  })

  it('é verdadeiro quando ler o armazenamento gera erro', () => {
    const throwing = () => {
      throw new Error('SecurityError')
    }
    expect(mayHaveSession(throwing, noUrl)).toBe(true)
  })

  it('é falso sem armazenamento e sem URL', () => {
    expect(mayHaveSession(() => undefined, undefined)).toBe(false)
  })
})
