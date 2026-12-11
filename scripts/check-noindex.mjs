// Verifica o noindex das áreas privadas e de entrada (SEO-205).
// Lê vercel.json e garante que as rotas listadas recebem X-Robots-Tag noindex, e que nenhuma
// página pública indexável recebe esse cabeçalho por engano. Também confere a meta robots da 404.
import { readFileSync } from 'node:fs'
import { PUBLIC_ROUTES } from './public-routes.mjs'

const NOINDEX_SOURCES = ['/app', '/app/(.*)', '/entrar', '/criar-conta']

const config = JSON.parse(readFileSync('vercel.json', 'utf8'))
const headerRules = (config.headers ?? []).filter((rule) =>
  rule.headers?.some((h) => h.key === 'X-Robots-Tag' && /noindex/.test(h.value)),
)
const noindexSources = new Set(headerRules.map((rule) => rule.source))

// Converte o padrão do vercel.json (literal ou com (.*)) para uma expressão regular.
const escapeRegex = (text) => text.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')
const matches = (source, path) => {
  const pattern = source.split('(.*)').map(escapeRegex).join('.*')
  return new RegExp(`^${pattern}$`).test(path)
}

const failures = []

for (const source of NOINDEX_SOURCES) {
  if (!noindexSources.has(source)) failures.push(`vercel.json sem X-Robots-Tag noindex para ${source}`)
}

for (const { path } of PUBLIC_ROUTES) {
  for (const source of noindexSources) {
    if (matches(source, path)) failures.push(`página pública ${path} coberta por noindex em ${source}`)
  }
}

// O robots.txt não pode bloquear essas áreas: o Google precisa ler o noindex (SEO-205).
const robots = readFileSync('public/robots.txt', 'utf8')
const blocked = [...robots.matchAll(/^Disallow:\s*(\S*)/gm)].map((m) => m[1])
for (const source of NOINDEX_SOURCES) {
  const path = source.replace('(.*)', '')
  if (blocked.some((rule) => rule && (path.startsWith(rule) || rule.startsWith(path)))) {
    failures.push(`robots.txt bloqueia ${path}; o noindex de ${source} deixa de ser lido`)
  }
}

const notFound = readFileSync('public/404.html', 'utf8')
if (!/<meta name="robots" content="noindex"/.test(notFound)) failures.push('public/404.html sem meta robots noindex')

if (failures.length > 0) {
  console.error('Noindex com falhas:')
  for (const failure of failures) console.error(`  - ${failure}`)
  process.exit(1)
}

console.log(`Noindex correto: ${NOINDEX_SOURCES.length} áreas privadas e de entrada, ${PUBLIC_ROUTES.length} páginas públicas sem noindex`)
