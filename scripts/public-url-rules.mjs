// Regras de formato das URLs públicas (SEO-307).
// Minúsculas, sem barra final, palavras separadas por hífen, sem acentos.
// Exemplo válido: /guias/como-criar-lista-de-filmes-para-assistir

const SEGMENT = /^[a-z0-9]+(?:-[a-z0-9]+)*$/

/** Converte um texto em slug: remove acentos, minúsculas, hífens no lugar de espaços e símbolos. */
export function toSlug(text) {
  return text
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
}

/** Lista de problemas de uma URL pública. Lista vazia significa que a URL segue o padrão. */
export function urlProblems(path) {
  if (path === '/') return []
  const problems = []
  if (!path.startsWith('/')) problems.push('deve começar com /')
  if (path.endsWith('/')) problems.push('não pode terminar com /')
  if (path !== path.toLowerCase()) problems.push('deve estar em minúsculas')
  if (/[^\x00-\x7F]/.test(path)) problems.push('não pode ter acentos')
  if (path.includes('?') || path.includes('#')) problems.push('não pode ter query ou fragmento')
  const segments = path.split('/').slice(1)
  for (const segment of segments) {
    if (!SEGMENT.test(segment)) problems.push(`segmento inválido: "${segment}"`)
  }
  return problems
}
