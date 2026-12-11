// Falha o build se alguma URL pública fugir ao padrão (SEO-307).
import { PUBLIC_ROUTES } from './public-routes.mjs'
import { urlProblems } from './public-url-rules.mjs'

const failures = PUBLIC_ROUTES.flatMap(({ path }) =>
  urlProblems(path).map((problem) => `${path}: ${problem}`),
)

if (failures.length > 0) {
  console.error('URLs públicas fora do padrão:')
  for (const failure of failures) console.error(`  - ${failure}`)
  process.exit(1)
}

console.log(`URLs públicas dentro do padrão: ${PUBLIC_ROUTES.length}`)
