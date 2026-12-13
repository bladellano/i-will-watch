// Valida a pré-visualização de partilha das páginas públicas (SEO-504). Falha o build se:
// - public/og-image.png não existir ou não tiver 1200×630 px;
// - alguma página pública não declarar og:image, og:image:width/height, twitter:card summary_large_image
//   e twitter:image apontando para a imagem de partilha.
import { existsSync, readFileSync } from 'node:fs'
import { join } from 'node:path'
import { PUBLIC_ROUTES, SITE_ORIGIN } from './public-routes.mjs'

const DIST = process.argv[2] ?? 'dist'
const IMAGE_URL = `${SITE_ORIGIN}/og-image.png`
const failures = []

// Lê as dimensões do cabeçalho IHDR de um PNG (bytes 16 a 23).
function pngSize(file) {
  const buf = readFileSync(file)
  const signature = buf.subarray(0, 8).toString('hex')
  if (signature !== '89504e470d0a1a0a') return null
  return { width: buf.readUInt32BE(16), height: buf.readUInt32BE(20) }
}

const imageFile = join('public', 'og-image.png')
if (!existsSync(imageFile)) {
  failures.push(`${imageFile}: imagem de partilha ausente`)
} else {
  const size = pngSize(imageFile)
  if (!size) failures.push(`${imageFile}: não é um PNG válido`)
  else if (size.width !== 1200 || size.height !== 630) {
    failures.push(`${imageFile}: ${size.width}×${size.height} px (esperado 1200×630)`)
  }
}

const fileFor = (path) => (path === '/' ? join(DIST, 'index.html') : join(DIST, `${path.slice(1)}.html`))
const required = [
  ['og:image', IMAGE_URL],
  ['og:image:width', '1200'],
  ['og:image:height', '630'],
  ['twitter:card', 'summary_large_image'],
  ['twitter:image', IMAGE_URL],
]

for (const { path } of PUBLIC_ROUTES) {
  const file = fileFor(path)
  if (!existsSync(file)) {
    failures.push(`${path}: HTML pré-renderizado ausente`)
    continue
  }
  const html = readFileSync(file, 'utf8')
  for (const [key, value] of required) {
    const pattern = new RegExp(`(property|name)="${key}"[^>]*content="${value.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}"|content="${value.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}"[^>]*(property|name)="${key}"`)
    if (!pattern.test(html)) failures.push(`${path}: falta ${key}="${value}"`)
  }
}

if (failures.length > 0) {
  console.error('Pré-visualização de partilha fora do padrão:')
  for (const failure of failures) console.error(`  - ${failure}`)
  process.exit(1)
}

console.log(`Pré-visualização de partilha correta em ${PUBLIC_ROUTES.length} páginas públicas`)
