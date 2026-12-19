import { createClient, type SupabaseClient } from 'npm:@supabase/supabase-js@2'
import { authenticate, createAdminClient } from '../_shared/auth.ts'
import { corsHeaders, errorResponse, json, readJson } from '../_shared/http.ts'

// Mesmo valor de DELETE_CONFIRMATION em src/modules/auth/utils/account.ts.
const CONFIRMATION = 'EXCLUIR'
const BUCKET = 'captures'
const PAGE_SIZE = 1000 // limite do Storage por chamada de list/remove
const MAX_ROUNDS = 50

type PasswordCheck = 'ok' | 'invalid' | 'rate_limited' | 'error'

/**
 * Confere a senha atual com um cliente descartável (sem sessão persistida), para não
 * alterar a sessão do navegador. A exclusão NÃO depende de e-mail: a prova de posse é a
 * sessão válida + a senha (quando a conta tem uma) + a frase digitada.
 */
async function checkPassword(email: string, password: string, expectedUserId: string): Promise<PasswordCheck> {
  const url = Deno.env.get('SUPABASE_URL')
  const anonKey = Deno.env.get('SUPABASE_ANON_KEY')
  if (!url || !anonKey) return 'error'

  const client = createClient(url, anonKey, { auth: { persistSession: false, autoRefreshToken: false } })
  const { data, error } = await client.auth.signInWithPassword({ email, password })
  if (error) {
    if (error.status === 429 || error.code === 'over_request_rate_limit') return 'rate_limited'
    if (error.code === 'invalid_credentials') return 'invalid'
    return 'error'
  }
  return data.user?.id === expectedUserId ? 'ok' : 'invalid'
}

/**
 * Apaga todas as imagens de captura do usuário. O Supabase recusa excluir um usuário que
 * ainda é dono de objetos no Storage, e o cascade do banco não alcança os arquivos.
 */
async function removeCaptureFiles(admin: SupabaseClient, userId: string): Promise<void> {
  for (let round = 0; round < MAX_ROUNDS; round++) {
    // Sempre a primeira página: o que foi removido sai da listagem.
    const { data, error } = await admin.storage.from(BUCKET).list(userId, { limit: PAGE_SIZE })
    if (error) throw error
    const files = (data ?? []).filter((entry) => entry.id !== null)
    if (files.length === 0) return

    const { error: removeError } = await admin.storage.from(BUCKET).remove(files.map((f) => `${userId}/${f.name}`))
    if (removeError) throw removeError
  }
  throw new Error('Limite de páginas ao apagar as imagens.')
}

Deno.serve(async (req) => {
  if (req.method === 'OPTIONS') return new Response('ok', { headers: corsHeaders })
  if (req.method !== 'POST') return errorResponse(405, 'Método não permitido.')

  // A identidade vem sempre do JWT; o corpo nunca informa qual conta excluir.
  const auth = await authenticate(req)
  if (!auth) return errorResponse(401, 'Não autenticado.')

  const body = await readJson(req)
  if (body?.confirm !== CONFIRMATION) return errorResponse(400, `Digite ${CONFIRMATION} para confirmar.`)

  // Conta com senha (provedor "email"): exige a senha. Conta só com Google não tem senha.
  const providers = auth.user.app_metadata?.providers
  const hasPassword = Array.isArray(providers) && providers.includes('email')
  if (hasPassword) {
    const password = body?.password
    if (typeof password !== 'string' || password === '' || password.length > 1024) {
      return errorResponse(400, 'Informe sua senha para confirmar.')
    }
    const email = auth.user.email
    if (!email) return errorResponse(400, 'Não foi possível confirmar a senha desta conta.')

    const check = await checkPassword(email, password, auth.user.id)
    if (check === 'rate_limited') return errorResponse(429, 'Muitas tentativas. Aguarde um instante e tente novamente.')
    if (check === 'invalid') return errorResponse(403, 'Senha incorreta.')
    if (check === 'error') return errorResponse(500, 'Não foi possível confirmar sua senha. Tente novamente.')
  }

  try {
    const admin = createAdminClient()
    await removeCaptureFiles(admin, auth.user.id)
    // Hard delete: o banco apaga perfil, listas, obras salvas, curtidas, comentários e capturas em
    // cascata, e o Auth encerra todas as sessões. O uso da IA permanece, sem identificação.
    const { error } = await admin.auth.admin.deleteUser(auth.user.id)
    if (error) throw error
  } catch (error) {
    console.error('exclusão de conta falhou:', error instanceof Error ? error.message : 'erro desconhecido')
    return errorResponse(500, 'Não foi possível excluir a conta agora. Tente novamente em instantes.')
  }

  return json({ deleted: true })
})
