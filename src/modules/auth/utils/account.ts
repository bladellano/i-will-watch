import type { User } from '@supabase/supabase-js'

/** Frase que o membro digita para confirmar a exclusão. Mesmo valor da Edge Function delete-account. */
export const DELETE_CONFIRMATION = 'EXCLUIR'

/** A frase digitada vale sem diferença de maiúsculas/minúsculas nem espaços nas pontas. */
export function isDeleteConfirmed(typed: string): boolean {
  return typed.trim().toUpperCase() === DELETE_CONFIRMATION
}

/**
 * Contas criadas com e-mail e senha têm o provedor "email" e precisam informar a senha ao excluir.
 * Contas que só entram pelo Google não têm senha.
 */
export function hasPasswordLogin(user: Pick<User, 'app_metadata'> | null | undefined): boolean {
  const providers = user?.app_metadata?.providers
  return Array.isArray(providers) && providers.includes('email')
}
