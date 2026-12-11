// Verifica o noindex das áreas privadas e de entrada (SEO-205).
// Uso: node scripts/check-noindex.mjs https://watchltr.top
const base = process.argv[2]
if (!base) {
  console.error('Informe a URL base. Ex.: node scripts/check-noindex.mjs https://watchltr.top')
  process.exit(2)
}

const paths = ['/app', '/app/perfil', '/entrar', '/criar-conta']
let failed = 0

for (const path of paths) {
  const res = await fetch(new URL(path, base), { redirect: 'manual' })
  const header = res.headers.get('x-robots-tag') ?? ''
  const ok = /noindex/i.test(header)
  if (!ok) failed++
  console.log(`${ok ? 'OK  ' : 'FALHA'} ${path} -> X-Robots-Tag: ${header || '(ausente)'}`)
}

process.exit(failed ? 1 : 0)
