// Checklist on-page das páginas públicas pré-renderizadas (SEO-606).
// Roda sobre o dist gerado pelo vite-ssg. Falha o build se alguma página estiver fora do checklist.
import { existsSync, readdirSync, readFileSync } from 'node:fs'
import { join } from 'node:path'
import { PUBLIC_ROUTES } from './public-routes.mjs'

const DIST = process.argv[2] ?? 'dist'
const GENERIC_ANCHORS = new Set(['clique aqui', 'aqui', 'saiba mais', 'leia mais', 'clique'])

const fileFor = (path) => (path === '/' ? join(DIST, 'index.html') : join(DIST, `${path.slice(1)}.html`))
const strip = (html) => html.replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim()
const attr = (tag, name) => {
  const m = tag.match(new RegExp(`\\s${name}="([^"]*)"`))
  return m ? m[1] : null
}

const failures = []

// Chunks com código do Supabase: páginas públicas não podem pré-carregá-los (SEO-802).
const assetsDir = join(DIST, 'assets')
const supabaseChunks = new Set(
  existsSync(assetsDir)
    ? readdirSync(assetsDir).filter((file) => file.endsWith('.js') && readFileSync(join(assetsDir, file), 'utf8').includes('supabase'))
    : [],
)
const titles = new Map()
const descriptions = new Map()

for (const { path } of PUBLIC_ROUTES) {
  const file = fileFor(path)
  if (!existsSync(file)) {
    failures.push(`${path}: página não gerada em ${file}`)
    continue
  }
  const html = readFileSync(file, 'utf8')
  const fail = (message) => failures.push(`${path}: ${message}`)

  // Título e descrição (SEO-503): tamanho e unicidade.
  const title = strip(html.match(/<title>([\s\S]*?)<\/title>/)?.[1] ?? '')
  const description = attr(html.match(/<meta[^>]*name="description"[^>]*>/)?.[0] ?? '', 'content')
  if (!title) fail('sem <title>')
  if (title.length > 60) fail(`title com ${title.length} caracteres (máximo 60)`)
  if (!description) fail('sem meta description')
  else if (description.length < 120 || description.length > 160)
    fail(`description com ${description.length} caracteres (120 a 160)`)
  if (title) titles.set(title, [...(titles.get(title) ?? []), path])
  if (description) descriptions.set(description, [...(descriptions.get(description) ?? []), path])

  if (!html.includes('rel="canonical"')) fail('sem canonical')

  for (const [, href] of html.matchAll(/<link rel="modulepreload"[^>]*href="\/assets\/([^"]+)"/g)) {
    if (supabaseChunks.has(href)) fail(`pré-carrega código do Supabase: ${href}`)
  }

  // H1 único e hierarquia de títulos sem saltos.
  const headings = [...html.matchAll(/<h([1-6])[\s>]/g)].map((m) => Number(m[1]))
  const h1Count = headings.filter((level) => level === 1).length
  if (h1Count !== 1) fail(`${h1Count} H1 (deve haver exatamente um)`)
  headings.forEach((level, i) => {
    if (i > 0 && level > headings[i - 1] + 1) fail(`salto de H${headings[i - 1]} para H${level}`)
  })

  // Imagens: alt, largura e altura.
  for (const tag of html.match(/<img[^>]*>/g) ?? []) {
    if (attr(tag, 'alt') === null) fail(`imagem sem alt: ${tag.slice(0, 80)}`)
    if (attr(tag, 'width') === null || attr(tag, 'height') === null)
      fail(`imagem sem width ou height: ${tag.slice(0, 80)}`)
  }

  // Links: ao menos um interno e nenhum texto de âncora genérico.
  const anchors = [...html.matchAll(/<a\s[^>]*href="([^"]*)"[^>]*>([\s\S]*?)<\/a>/g)]
  if (!anchors.some(([, href]) => href.startsWith('/'))) fail('nenhum link interno')
  for (const [, , inner] of anchors) {
    const text = strip(inner).toLowerCase()
    if (GENERIC_ANCHORS.has(text)) fail(`texto de âncora genérico: "${text}"`)
  }
}

for (const [title, paths] of titles) if (paths.length > 1) failures.push(`title repetido em ${paths.join(', ')}`)
for (const [description, paths] of descriptions)
  if (paths.length > 1) failures.push(`description repetida em ${paths.join(', ')}`)

if (failures.length > 0) {
  console.error('Checklist on-page com falhas:')
  for (const failure of failures) console.error(`  - ${failure}`)
  process.exit(1)
}

console.log(`Checklist on-page: ${PUBLIC_ROUTES.length} páginas sem falhas`)
