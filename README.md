# Minha Lista de Filmes e Séries

Aplicação web (PWA) para centralizar, organizar e acompanhar suas recomendações de filmes e séries. O foco é **reduzir o esforço para registrar uma indicação**: envie uma captura de tela, um título ou um link, confirme o resultado e salve na sua lista. Também há uma camada de comunidade, para ver o que os outros membros estão assistindo e comentando.

> **Status:** versão beta. O cadastro de novos usuários é fechado (só por convite). Veja [Autenticação e Segurança](#-autenticação-e-segurança).

## 📋 Funcionalidades Principais

**Registro de obras**
- **Cadastro manual** — Busque por título no TMDB e adicione sem usar IA
- **Captura de imagem** — Envie uma captura de tela, título ou link e identifique a obra com IA opcional (OpenAI). A IA só roda por clique explícito, com aviso de custo
- **Confirmação dos candidatos** — Os títulos sugeridos pela IA são validados no TMDB e confirmados por você antes de salvar

**Organização**
- **Listas personalizadas** — Quantas listas quiser; mova ou copie obras entre listas e destaque (fixe) obras
- **Status** — `ASSISTIR`, `ASSISTINDO`, `ASSISTIDO` e `ARQUIVADO`
- **Nota pessoal e observações** — Nota de 1 a 10 e anotações por obra. A "Nota TMDB" é exibida separada, como referência
- **Busca na coleção** — Por título (sem diferenciar acentos) e filtro por serviço de streaming
- **Onde assistir** — Serviços de streaming por obra e país (Watchmode; padrão: PT, BR e ES)

**Comunidade**
- **Timeline** — Comentários (campo Observações), curtidas em adições de obras e "começou a assistir"
- **Últimas obras adicionadas** e **novos membros** na página inicial
- **Listas compartilhadas** — Outros membros veem nome, descrição, contagem e obras das suas listas, em somente leitura. O compartilhamento é ligado por padrão e pode ser desligado no perfil. Notas, status, datas e observações nunca são expostos por esse recurso
- **Curtidas** — Um membro curte a adição de uma obra de outro membro, no máximo uma vez

**Avisos por e-mail (opcionais, desligados até configurar)**
- Aviso ao administrador quando um novo usuário conclui o cadastro
- Aviso ao dono da obra quando outro membro a curte
- Aviso a todos quando alguém cria uma lista ou adiciona uma obra
- E-mails aos membros (lembretes, obras da comunidade, sazonais) enviados pelo administrador via `npm run email`

**Plataforma**
- **PWA** — Instalável no celular e no desktop, com aviso de atualização e banner offline
- **Autenticação** — E-mail e senha, ou Google
- **Segurança** — Row-Level Security (RLS) em todas as tabelas; chaves privadas só nas Edge Functions
- **Mobile first** — Interface pensada primeiro para o celular

## 📦 Pré-requisitos

- **Node.js** — v22.18.0 ou >= v24.12.0
- **npm** — incluído com o Node.js
- **Conta Supabase** — com projeto criado (plano gratuito basta para começar)
- **Token da API do TMDB** — gratuito (obrigatório para buscar obras)
- **Chave da OpenAI** — opcional, só para identificação por imagem
- **Chave da Watchmode** — opcional, só para "onde assistir"
- **Conta SMTP** — opcional, só para os e-mails

## 🚀 Instalação

### 1. Clone o repositório

```bash
git clone https://github.com/seu-usuario/i-will-watch.git
cd i-will-watch
```

### 2. Instale as dependências

```bash
npm install
```

### 3. Configure as variáveis de ambiente

Copie o arquivo de exemplo e preencha com suas credenciais:

```bash
cp .env.example .env.local
```

Edite `.env.local`:

```
VITE_SUPABASE_URL=https://seu-projeto.supabase.co
VITE_SUPABASE_PUBLISHABLE_KEY=sb_publishable_sua-chave-aqui
```

> **Nota:** Nunca coloque a `service_role` key, tokens de API ou chaves privadas em variáveis com prefixo `VITE_`: elas vão para o navegador. Mantenha `.env*.local` e `credentials.txt` fora do git (já estão no `.gitignore`).

### 4. Aplique as migrations e publique as Edge Functions

Com o projeto hospedado no Supabase:

```bash
npx supabase login
npx supabase link --project-ref SEU_PROJECT_REF
npx supabase db push
npx supabase functions deploy
```

Isso inclui `delete-account` (exclusão de conta pelo perfil). Depois, defina os secrets das funções (veja a seção Configuração).

### 5. Supabase local (opcional)

```bash
npx supabase start
```

Inicia um Supabase local. Para usar o projeto em nuvem, pule este passo. O login com Google local exige `SUPABASE_AUTH_EXTERNAL_GOOGLE_CLIENT_ID` e `SUPABASE_AUTH_EXTERNAL_GOOGLE_SECRET` no ambiente.

## 💻 Como Usar

### Desenvolvimento

```bash
npm run dev
```

Acesse [http://localhost:5173](http://localhost:5173)

### Build para Produção

```bash
npm run build
```

Executa a checagem de tipos e gera a pasta `dist/`, pronta para deploy.

### Preview do Build

```bash
npm run preview
```

Testa o build localmente antes de publicar.

### E-mails para membros

```bash
# Simulação (padrão, não envia nada)
npm run email -- --tipo lembrete --para todos

# Envio real (pede confirmação)
npm run email -- --tipo lembrete --para todos --enviar
```

Exige `MAIL_ADMIN_SECRET` e `VITE_SUPABASE_URL` no terminal. Há limite de destinatários por execução. Detalhes em `docs/publicacao.md` (seção 3.4).

## 🧪 Testes

### Testes Unitários

```bash
npm run test
```

Executa os testes de unidade (Vitest), sem acesso à rede.

### Modo Watch

```bash
npm run test:watch
```

### Testes de Segurança (RLS)

```bash
npm run test:rls
```

Valida as políticas de Row-Level Security contra o Supabase real, com dois usuários de teste. Cada teste tenta acessar dados do outro usuário e espera negação.

### Testes E2E

```bash
npm run test:e2e
```

Executa os testes end-to-end (Playwright) contra o build local, com checagem de acessibilidade (axe-core). A IA é sempre simulada, sem custo na OpenAI.

> **Nota:** os testes de RLS e E2E exigem usuários de teste já cadastrados e com e-mail confirmado, configurados em `.env.test.local` (veja `.env.test.example`). Nunca use a conta principal. Como o cadastro é fechado, crie esses usuários pelo painel do Supabase.

## ⚙️ Configuração

### Variáveis de Ambiente (Frontend)

| Variável | Obrigatória | Descrição |
|---|---|---|
| `VITE_SUPABASE_URL` | Sim | URL do projeto Supabase |
| `VITE_SUPABASE_PUBLISHABLE_KEY` | Sim | Chave pública (publishable) do Supabase |
| `VITE_SIGNUP_ENABLED` | Não | `true` exibe o cadastro público na interface. Ausente ou outro valor: oculto. A barreira real é a configuração do Supabase |

### Secrets das Edge Functions

Defina com `npx supabase secrets set NOME=valor` e confira com `npx supabase secrets list`. `SUPABASE_URL`, `SUPABASE_ANON_KEY` e `SUPABASE_SERVICE_ROLE_KEY` são fornecidos pelo próprio Supabase.

| Secret | Obrigatório | Uso |
|---|---|---|
| `TMDB_API_TOKEN` | Sim | Busca e dados de obras no TMDB |
| `OPENAI_API_KEY` | Para IA | Identificação por imagem |
| `OPENAI_MODEL` | Não | Modelo da OpenAI (padrão: `gpt-5-mini`) |
| `AI_GLOBAL_DAILY_LIMIT` | Não | Teto global de identificações por IA a cada 24 h (padrão: 50) |
| `AI_GLOBAL_MONTHLY_LIMIT` | Não | Teto global de identificações por IA no mês civil, em UTC (padrão: 500) |
| `WATCHMODE_API_KEY` | Para "onde assistir" | Serviços de streaming por obra |
| `WATCHMODE_REGIONS` | Não | Países consultados (padrão: `PT,BR,ES`; o plano gratuito permite até 3) |
| `SMTP_HOST`, `SMTP_USER`, `SMTP_PASS` | Para e-mails | Conta SMTP usada pelas funções |
| `SMTP_PORT`, `SMTP_FROM` | Não | Porta (padrão: 465) e remetente (padrão: `SMTP_USER`) |
| `ADMIN_NOTIFY_EMAIL` | Para aviso de novo usuário | Destinatário do aviso ao administrador |
| `APP_URL` | Não | Endereço do app, usado nos links dos e-mails. Sem ele, os e-mails não trazem link |
| `NOTIFY_WEBHOOK_SECRET` | Para avisos por gatilho | Segredo compartilhado entre o banco e as funções `notify-*` |
| `MAIL_ADMIN_SECRET` | Para `npm run email` | Autoriza o envio de e-mails aos membros |

Os avisos por gatilho do banco também dependem de segredos no Vault. O passo a passo está em `docs/publicacao.md` (seções 3.2, 3.3 e 3.5). Sem eles, os avisos ficam desligados.

### Configurar PWA

Edite `vite.config.ts`, na seção `VitePWA`:

- Nome do app: `manifest.name` e `manifest.short_name`
- Cores: `theme_color` e `background_color`
- Ícones: `manifest.icons`; para regenerar, use `npm run generate-pwa-assets`

## 📁 Estrutura de Pastas

```
src/
├── assets/                # CSS e imagens
├── components/ui/         # Componentes reutilizáveis (dialogs, banners, rodapé...)
├── composables/           # Composables Vue
├── layouts/               # AppLayout e AuthLayout
├── modules/               # Funcionalidades por domínio (stores, serviços, componentes, tipos)
│   ├── activity/         # Últimas obras adicionadas
│   ├── auth/             # Login (e-mail/senha e Google) e cadastro
│   ├── capture/          # Captura de imagem e identificação por IA
│   ├── likes/            # Curtidas
│   ├── lists/            # Listas e obras das listas
│   ├── media/            # Dados de filmes/séries e onde assistir
│   ├── members/          # Membros e listas compartilhadas
│   ├── profile/          # Perfil do usuário
│   ├── search/           # Busca na coleção
│   └── timeline/         # Timeline da comunidade
├── pages/                 # Páginas roteadas
├── router/                # Vue Router
└── services/              # Cliente Supabase, rede, etc.

supabase/
├── migrations/            # Migrations do banco (inclui RLS e funções SQL)
├── functions/             # Edge Functions (Deno)
│   ├── add-media/  search-tmdb/  identify-media/  watch-providers/
│   ├── notify-new-user/  notify-like/  notify-community-activity/
│   ├── send-member-email/
│   └── _shared/          # Código compartilhado entre as funções
└── config.toml            # Configuração do Supabase (CLI e ambiente local)

tests/
├── e2e/                   # Playwright
└── rls/                   # Segurança (RLS)

docs/                      # Documentação (custos, publicação, timeline)
scripts/                   # Utilitários (envio de e-mails aos membros)
public/                    # Ícones e assets do PWA
dist/                      # Build final (gerado, não versionado)
```

## 🔒 Autenticação e Segurança

- **Métodos:** e-mail e senha, ou Google (Supabase Auth)
- **Cadastro fechado:** novas contas só entram por convite. A trava real fica no Supabase (Authentication → Sign In / Providers → "Allow new users to sign up" desligado) e vale também para o Google. O `VITE_SIGNUP_ENABLED` só esconde as telas. Veja `docs/publicacao.md`, seção 2.1
- **RLS:** todas as tabelas usam Row-Level Security; cada usuário só acessa os próprios dados. Dados de outros membros só são lidos por funções SQL específicas, sem expor notas, status, datas nem e-mail
- **JWT:** as Edge Functions validam o usuário pelo JWT do Supabase. As funções de aviso usam um segredo compartilhado
- **Limites de IA:** 10 identificações por usuário a cada 24 h, mais um teto global configurável (padrão: 50 por dia e 500 por mês). As vagas são reservadas de forma atômica no banco antes de chamar a OpenAI
- **Imagens:** limitadas a 5 MB (JPEG, PNG ou WebP) e apagadas ao concluir ou descartar a captura

Veja `docs/custos.md` para detalhes de controle de custos.

## 🌐 Publicação

O frontend é estático e pode ser hospedado em qualquer serviço com HTTPS (requisito para instalar o PWA).

### Vercel (Recomendado)

1. Envie para o GitHub (confirme que `.env*.local`, `credentials.txt` e `Watchmode.txt` não estão versionados)
2. Em [vercel.com](https://vercel.com), clique em **Add New Project** e importe o repositório
3. Build: `npm run build` | Output: `dist`
4. Variáveis de ambiente: `VITE_SUPABASE_URL` e `VITE_SUPABASE_PUBLISHABLE_KEY`, com exatamente esses nomes. Depois de criar ou alterar, faça **Redeploy sem cache de build**
5. Deploy

O `vercel.json` já configura o fallback de SPA e evita cache do `sw.js` e do manifest, para as atualizações do PWA chegarem.

### Alternativas

- **Netlify** — mesmas configurações, com `public/_redirects` para o fallback de SPA
- **Firebase Hosting**, **GitHub Pages**, **AWS S3** — qualquer host de arquivos estáticos com HTTPS

**Após publicar**, em Supabase → **Authentication → URL Configuration**:

- **Site URL** — sua URL de produção
- **Redirect URLs** — `https://seu-dominio/**` e `http://localhost:5173/**`

Para o login com Google, confirme também a URL de retorno no console do Google. O passo a passo completo, incluindo SMTP próprio e cadastro fechado, está em `docs/publicacao.md`.

## 📊 Custo

### Supabase (Plano Gratuito)

- 500 MB de banco de dados e 1 GB de storage
- Limite de invocações de Edge Functions
- O Supabase [pausa projetos do plano gratuito com pouca atividade](https://supabase.com/docs/guides/platform/free-project-pausing) em um período de 7 dias. Para uso esporádico, vale conferir o painel antes de apresentar o app
- O serviço de e-mail embutido do Auth tem limite muito baixo de envios por hora. Configure um SMTP próprio antes de convidar pessoas

Acompanhe em **Project Settings → Usage**.

### OpenAI (Opcional)

- Usada **apenas** quando o usuário clica em "Identificar" e confirma o aviso de custo
- Tetos: 10 por usuário a cada 24 h e teto global configurável (padrão: 50 por dia e 500 por mês)
- Configure também um limite de gasto mensal no painel da OpenAI, como segunda barreira independente do código

### TMDB e Watchmode

- **TMDB** — gratuito, com atribuição obrigatória conforme os termos de uso da API
- **Watchmode** — plano gratuito com até 3 países; os dados em cache precisam ser atualizados ou apagados em até 30 dias (a função `watch-providers` já cuida disso)

Para consultas SQL que monitoram custos, veja `docs/custos.md`.

## 📚 Documentação

- [`docs/publicacao.md`](docs/publicacao.md) — publicação, cadastro fechado, SMTP, avisos por e-mail e verificação pós-deploy
- [`docs/custos.md`](docs/custos.md) — chamadas externas, controles de custo da IA e consultas SQL
- [`docs/timeline-comunidade.md`](docs/timeline-comunidade.md) — escopo, decisões e backlog da timeline da comunidade
- [`planejamento-app-filmes-series.md`](planejamento-app-filmes-series.md) — planejamento original, decisões e etapas do projeto

## 🤝 Como Contribuir

1. Faça um fork do repositório
2. Crie uma branch para sua feature: `git checkout -b feature/minha-feature`
3. Commit suas mudanças: `git commit -m "feat: descrição da mudança"`
4. Push para a branch: `git push origin feature/minha-feature`
5. Abra um Pull Request

**Diretrizes:**

- Escreva testes para novas funcionalidades
- Execute `npm run type-check` para validar o TypeScript
- Certifique-se de que `npm test`, `npm run test:rls` e `npm run test:e2e` passam
- Siga o estilo de código existente (Vue 3 Composition API + TypeScript)
- Toda decisão deve contribuir para tornar o registro de filmes e séries mais rápido, simples e intuitivo

## 📝 Scripts Úteis

| Comando | Descrição |
|---------|-----------|
| `npm run dev` | Inicia o servidor de desenvolvimento |
| `npm run build` | Checa os tipos e gera o build de produção |
| `npm run build-only` | Gera o build sem checar os tipos |
| `npm run preview` | Visualiza o build localmente |
| `npm run type-check` | Valida os tipos TypeScript |
| `npm run test` | Testes unitários |
| `npm run test:watch` | Testes em modo watch |
| `npm run test:rls` | Testes de segurança RLS |
| `npm run test:e2e` | Testes end-to-end |
| `npm run email` | Envia e-mails aos membros (simulação por padrão) |
| `npm run generate-pwa-assets` | Gera os ícones do PWA |

## 📖 Referências

- **[Vue 3](https://vuejs.org/)** — Framework frontend
- **[Vite](https://vitejs.dev/)** — Build tool
- **[Supabase](https://supabase.com/)** — Backend, autenticação e Edge Functions
- **[TMDB API](https://www.themoviedb.org/settings/api)** — Dados de filmes e séries
- **[Watchmode API](https://api.watchmode.com/)** — Serviços de streaming por obra
- **[Tailwind CSS](https://tailwindcss.com/)** — Estilos
- **[Pinia](https://pinia.vuejs.org/)** — Gerenciamento de estado
- **[Playwright](https://playwright.dev/)** — Testes E2E

## 📄 Licença

Este projeto é privado. Todos os direitos reservados.

---

**Desenvolvido com ❤️ usando Vue 3, TypeScript e Supabase**
