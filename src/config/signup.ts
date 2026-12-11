/**
 * Cadastro público: oculto por padrão (VITE_SIGNUP_ENABLED).
 * Fica fora do router e dos stores de propósito: as páginas públicas (SEO-802)
 * precisam ler esta flag sem carregar autenticação nem o Supabase.
 * A barreira real continua sendo o Supabase (Allow new users to sign up).
 */
export const signupEnabled = import.meta.env.VITE_SIGNUP_ENABLED === 'true'
