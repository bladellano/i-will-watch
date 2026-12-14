// Indica se vale a pena carregar o Supabase numa página pública.
// Sem sessão salva e sem retorno de login na URL, o visitante é anônimo e a
// página não precisa baixar o cliente de autenticação (SEO-802).
const SESSION_KEY = /^sb-.+-auth-token$/
const AUTH_RETURN = /(?:^|[#?&])(access_token|refresh_token|code|error|error_description)=/

export function mayHaveSession(
  getStorage: () => Pick<Storage, 'length' | 'key'> | undefined,
  location: Pick<Location, 'hash' | 'search'> | undefined,
): boolean {
  if (location && (AUTH_RETURN.test(location.hash) || AUTH_RETURN.test(location.search))) {
    return true
  }
  try {
    const storage = getStorage()
    if (!storage) return false
    for (let i = 0; i < storage.length; i++) {
      const key = storage.key(i)
      if (key && SESSION_KEY.test(key)) return true
    }
  } catch {
    // Armazenamento bloqueado: na dúvida, verifica a sessão.
    return true
  }
  return false
}
