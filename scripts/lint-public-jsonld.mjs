// Valida os blocos application/ld+json das páginas públicas pré-renderizadas (SEO-705).
// Falha o build se a sintaxe estiver errada, se faltarem campos obrigatórios ou se houver
// declarações proibidas pela política do projeto (avaliações e busca sem existir de fato).
import { existsSync, readFileSync } from 'node:fs'
import { join } from 'node:path'
import { PUBLIC_ROUTES } from './public-routes.mjs'

const DIST = process.argv[2] ?? 'dist'

// Campos obrigatórios por tipo usado no site.
const REQUIRED = {
  WebSite: ['name', 'url', 'inLanguage'],
  Person: ['name', 'url'],
  Organization: ['name', 'url', 'logo'],
  BreadcrumbList: ['itemListElement'],
  WebApplication: ['name', 'url', 'applicationCategory', 'operatingSystem'],
  BlogPosting: ['headline', 'datePublished', 'dateModified', 'author', 'publisher', 'url'],
}
// Declarações proibidas enquanto não houver avaliações reais nem busca pública (SEO-703, SEO-701).
const FORBIDDEN = ['aggregateRating', 'review', 'potentialAction', 'SearchAction']

const fileFor = (path) => (path === '/' ? join(DIST, 'index.html') : join(DIST, `${path.slice(1)}.html`))

const failures = []

function checkNode(node, where, fail) {
  if (Array.isArray(node)) return node.forEach((item) => checkNode(item, where, fail))
  if (!node || typeof node !== 'object') return
  if (node['@type']) {
    const type = node['@type']
    for (const field of REQUIRED[type] ?? []) {
      if (node[field] === undefined || node[field] === '') fail(`${type} sem campo obrigatório "${field}"`)
    }
    if (type === 'BreadcrumbList') {
      node.itemListElement?.forEach((item, index) => {
        if (item.position !== index + 1) fail(`BreadcrumbList com posição ${item.position} no item ${index + 1}`)
        if (!item.name || !item.item) fail(`BreadcrumbList com item sem name ou item no item ${index + 1}`)
      })
    }
  }
  for (const key of FORBIDDEN) {
    if (key in node) fail(`declaração proibida "${key}" em ${node['@type'] ?? where}`)
  }
  for (const value of Object.values(node)) checkNode(value, where, fail)
}

for (const { path } of PUBLIC_ROUTES) {
  const file = fileFor(path)
  if (!existsSync(file)) {
    failures.push(`${path}: página não gerada em ${file}`)
    continue
  }
  const html = readFileSync(file, 'utf8')
  const fail = (message) => failures.push(`${path}: ${message}`)
  const blocks = [...html.matchAll(/<script type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/g)]

  for (const [, body] of blocks) {
    let data
    try {
      data = JSON.parse(body)
    } catch (error) {
      fail(`JSON-LD inválido: ${error.message}`)
      continue
    }
    if (!data['@context']) fail('bloco JSON-LD sem @context')
    checkNode(data, path, fail)
  }
}

if (failures.length > 0) {
  console.error('JSON-LD com falhas:')
  for (const failure of failures) console.error(`  - ${failure}`)
  process.exit(1)
}

console.log(`JSON-LD válido em ${PUBLIC_ROUTES.length} páginas públicas`)
