/// <reference types="vite-plugin-pwa/vue" />
/// <reference types="vite/client" />

interface ImportMetaEnv {
  readonly VITE_SUPABASE_URL: string
  readonly VITE_SUPABASE_PUBLISHABLE_KEY: string
  /** "true" exibe o cadastro público na interface. Ausente ou outro valor: oculto. */
  readonly VITE_SIGNUP_ENABLED?: string
}

interface ImportMeta {
  readonly env: ImportMetaEnv
}
