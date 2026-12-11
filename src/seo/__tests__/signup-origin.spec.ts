import { describe, expect, it } from 'vitest'
import { sanitizeOrigem } from '@/seo/signup-origin'

describe('sanitizeOrigem', () => {
  it('aceita caminhos de rota no formato do banco', () => {
    expect(sanitizeOrigem('/')).toBe('/')
    expect(sanitizeOrigem('/guias/como-criar-lista')).toBe('/guias/como-criar-lista')
  })

  it('recusa valores fora do formato', () => {
    expect(sanitizeOrigem('https://evil.example')).toBeNull()
    expect(sanitizeOrigem('/Guias')).toBeNull()
    expect(sanitizeOrigem('/a?b=1')).toBeNull()
    expect(sanitizeOrigem('/ação')).toBeNull()
    expect(sanitizeOrigem('')).toBeNull()
    expect(sanitizeOrigem(undefined)).toBeNull()
    expect(sanitizeOrigem(['/sobre'])).toBeNull()
  })
})
