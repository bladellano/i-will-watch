import { supabase } from '@/services/supabase/client'
import { invokeFunction } from '@/services/supabase/functions'
import { DELETE_CONFIRMATION } from '../utils/account'

/**
 * Exclui a conta de forma permanente, sem e-mail de confirmação: quem perdeu o acesso à caixa
 * de entrada (por exemplo, e-mail institucional desativado) continua podendo excluir a própria conta.
 * A senha só é necessária para contas com senha. A função valida tudo no servidor.
 */
export async function deleteAccount(input: { password?: string }): Promise<void> {
  await invokeFunction<{ deleted: boolean }>(
    'delete-account',
    { confirm: DELETE_CONFIRMATION, password: input.password },
    'Não foi possível excluir a conta. Tente novamente.',
  )

  // A conta já não existe. Limpa a sessão guardada no navegador sem chamar o servidor
  // (o token foi revogado); uma falha aqui não desfaz a exclusão.
  try {
    await supabase.auth.signOut({ scope: 'local' })
  } catch {
    /* sessão local expira sozinha */
  }
}
