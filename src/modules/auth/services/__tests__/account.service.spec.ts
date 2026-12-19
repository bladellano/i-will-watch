import { beforeEach, describe, expect, it, vi } from 'vitest'

const signOut = vi.fn()
const invokeFunction = vi.fn()
vi.mock('@/services/supabase/client', () => ({ supabase: { auth: { signOut } } }))
vi.mock('@/services/supabase/functions', () => ({ invokeFunction }))

const { deleteAccount } = await import('../account.service')

beforeEach(() => {
  signOut.mockReset().mockResolvedValue({ error: null })
  invokeFunction.mockReset()
})

describe('deleteAccount', () => {
  it('chama a função com a frase de confirmação e a senha, e encerra a sessão local', async () => {
    invokeFunction.mockResolvedValue({ deleted: true })
    await deleteAccount({ password: 'segredo' })

    expect(invokeFunction).toHaveBeenCalledWith(
      'delete-account',
      { confirm: 'EXCLUIR', password: 'segredo' },
      expect.any(String),
    )
    expect(signOut).toHaveBeenCalledWith({ scope: 'local' })
  })

  it('funciona sem senha (conta só com Google)', async () => {
    invokeFunction.mockResolvedValue({ deleted: true })
    await expect(deleteAccount({})).resolves.toBeUndefined()
    expect(invokeFunction.mock.calls[0]?.[1]).toEqual({ confirm: 'EXCLUIR', password: undefined })
  })

  it('propaga o erro da função e não encerra a sessão', async () => {
    invokeFunction.mockRejectedValue(new Error('Senha incorreta.'))
    await expect(deleteAccount({ password: 'x' })).rejects.toThrow('Senha incorreta.')
    expect(signOut).not.toHaveBeenCalled()
  })

  it('não falha se a limpeza da sessão local der erro (a conta já foi excluída)', async () => {
    invokeFunction.mockResolvedValue({ deleted: true })
    signOut.mockRejectedValue(new Error('falha local'))
    await expect(deleteAccount({ password: 'x' })).resolves.toBeUndefined()
  })
})
