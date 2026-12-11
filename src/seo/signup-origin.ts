// Origem do cadastro (SEO-408). Aceita só caminhos de rota simples, no mesmo formato
// validado no banco (migração 20261118100000). Qualquer outro valor vira null.

const ORIGEM_PATTERN = /^\/[a-z0-9/-]{0,120}$/

export function sanitizeOrigem(value: unknown): string | null {
  return typeof value === 'string' && ORIGEM_PATTERN.test(value) ? value : null
}
