// Gera dist/sitemap.xml a partir de PUBLIC_ROUTES (SEO-304). Roda após o vite build.
import { writeFileSync, existsSync } from 'node:fs'
import { resolve } from 'node:path'
import { PUBLIC_ROUTES, SITE_ORIGIN } from './public-routes.mjs'

const escapeXml = (value) =>
  value.replace(/[<>&'"]/g, (c) => ({ '<': '&lt;', '>': '&gt;', '&': '&amp;', "'": '&apos;', '"': '&quot;' })[c])

const urls = PUBLIC_ROUTES.map(({ path, lastmod }) => {
  const loc = escapeXml(new URL(path, SITE_ORIGIN).href)
  return `  <url>\n    <loc>${loc}</loc>\n    <lastmod>${lastmod}</lastmod>\n  </url>`
})

const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.join('\n')}\n</urlset>\n`

const outDir = resolve('dist')
if (!existsSync(outDir)) {
  throw new Error('dist/ não existe: rode o vite build antes de gerar o sitemap.')
}
writeFileSync(resolve(outDir, 'sitemap.xml'), xml, 'utf8')
console.log(`sitemap.xml gerado com ${PUBLIC_ROUTES.length} URL(s).`)
