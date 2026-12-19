# Publicação

O frontend é um site estático (Vue + Vite). O backend (Supabase e Edge Functions) já roda na nuvem; publicar significa hospedar a pasta `dist/` com **HTTPS**, requisito para instalar o PWA no celular.

## 1. Pré-requisitos

- [ ] `npm test` e `npm run test:rls` passando; `npm run test:e2e` passando.
- [ ] Migrações aplicadas: `npx supabase db push`.
- [ ] Edge Functions publicadas: `npx supabase functions deploy search-tmdb add-media identify-media delete-account`.
- [ ] Secrets das funções configurados: `TMDB_API_TOKEN`, `OPENAI_API_KEY` (e opcionalmente `OPENAI_MODEL`). Confira com `npx supabase secrets list`.

## 2. Hospedagem recomendada: Vercel (plano gratuito)

1. Envie o repositório para o GitHub (confirme que `credentials.txt` e `.env*.local` não estão versionados).
2. Em vercel.com → **Add New Project** → importe o repositório. O Vercel detecta Vite.
3. Configuração do build: **Build Command** `npm run build`; **Output Directory** `dist`.
4. **Environment Variables** (Production e Preview):
   - `VITE_SUPABASE_URL`
   - `VITE_SUPABASE_PUBLISHABLE_KEY`
   Somente essas duas, com **exatamente** esses nomes: sem o prefixo `VITE_` (ex.: `SUPABASE_URL`) o Vite não as embute no site e o app abre em branco com o erro "Variáveis VITE_SUPABASE_URL e VITE_SUPABASE_PUBLISHABLE_KEY não configuradas". Variáveis só entram no build: depois de criar ou alterar, faça **Redeploy sem cache de build**. A chave *publishable* é pública por desenho (a proteção está no RLS). **Nunca** crie variáveis `VITE_` com a chave da OpenAI, o token do TMDB ou a `service_role`: tudo com prefixo `VITE_` vai para o navegador.
5. O arquivo `vercel.json` já faz o *SPA fallback* (rotas como `/listas/123` abrem o app em vez de 404) e evita cache do `sw.js` e do manifest, para as atualizações do PWA chegarem.
6. Deploy. Anote a URL de produção (ex.: `https://i-will-watch.vercel.app`).

### Alternativa: Netlify

Mesmos passos (build `npm run build`, publish `dist`, mesmas variáveis). Para o SPA fallback, crie `public/_redirects` com `/*  /index.html  200`. Para o `sw.js`, adicione o cabeçalho `Cache-Control: no-cache` em `netlify.toml`.

## 2.1 Cadastro fechado e teto global de IA (antes de divulgar a URL)

1. **Fechar o cadastro no servidor** (é a barreira real; o código da interface só esconde a tela): Supabase → **Authentication → Sign In / Providers** → desligue **Allow new users to sign up**. Isso vale também para o login com Google: quem ainda não tem conta não consegue criar uma por ele. Contas existentes continuam entrando normalmente.
2. **Convidar alguém**: Supabase → **Authentication → Users → Invite user** (envia e-mail com link). Alternativa: ligue o cadastro, peça que a pessoa se cadastre e desligue de novo.
3. Aplique a migration e publique a função: `npx supabase db push` e `npx supabase functions deploy identify-media`.
4. Defina os tetos globais (opcional; padrão 50/dia e 500/mês): `npx supabase secrets set AI_GLOBAL_DAILY_LIMIT=50 AI_GLOBAL_MONTHLY_LIMIT=500`.
5. No painel da OpenAI, configure também um **limite de gasto mensal** (segunda barreira, independente do código).
6. Não defina `VITE_SIGNUP_ENABLED` no Vercel (ou deixe diferente de `true`) para manter o link "Cadastre-se" oculto.

## 3. Supabase Auth (obrigatório após publicar)

Em Supabase → **Authentication → URL Configuration**:

- **Site URL**: a URL de produção. É ela que vai nos e-mails de confirmação.
- **Redirect URLs**: adicione `https://SEU-DOMINIO/**` e mantenha `http://localhost:5173/**` para desenvolvimento.

Sem isso, o link do e-mail de confirmação aponta para o endereço errado.

### 3.1 E-mail de confirmação (SMTP próprio)

O serviço de e-mail embutido do Supabase envia só **2 e-mails por hora no projeto inteiro** e só para membros da equipe. Com ele, o cadastro de outras pessoas falha com "Muitas tentativas" (código `over_email_send_rate_limit`). Antes de convidar usuários:

1. Em **Authentication → Emails → SMTP Settings**, ative o SMTP personalizado (Gmail com **senha de app**, Resend, Brevo etc.). Nunca compartilhe essa senha em chats ou no repositório.
2. Em **Authentication → Rate Limits**, ajuste o limite de e-mails por hora (padrão com SMTP próprio: 30).
3. Confira a **Site URL**: se ficar `http://localhost:3000`, o link do e-mail de confirmação aponta para o endereço errado.
4. Teste com um e-mail novo e veja também a pasta de spam.

Alternativa para grupos pequenos e de confiança: desligar **Confirm email** em Authentication → Sign In / Providers → Email.

- **Efeito:** o cadastro autentica o usuário na hora. O app já trata os dois casos (`signUp` devolve a sessão; sem sessão, mostra o aviso de confirmação), então não há mudança de código. O aviso de novo usuário (3.2) continua funcionando.
- **Risco:** o e-mail informado não é verificado, e qualquer pessoa com o link pode criar conta. Para controlar, use **Allow new users to sign up** (Authentication → Sign In / Providers) e deixe o cadastro ligado só enquanto convida alguém.
- O ajuste vale só para o projeto na nuvem; o `enable_confirmations` do `supabase/config.toml` afeta apenas o ambiente local.

### 3.2 Aviso por e-mail quando um novo usuário se cadastra

Quando alguém **conclui** o cadastro (confirma o e-mail, ou entra direto se "Confirm email" estiver desligado), o banco chama a Edge Function `notify-new-user`, que envia um e-mail ao administrador com nome, e-mail e horário.

Importante: o SMTP configurado em Authentication só serve aos e-mails do próprio Auth. A função usa **a mesma conta Gmail**, mas com credenciais guardadas como *secrets* da função. Falhas na notificação nunca impedem um cadastro.

Configuração, uma única vez (rode no terminal do projeto; **nunca cole senhas ou segredos em chats**):

1. Gere um segredo compartilhado: `openssl rand -hex 32`
2. Defina os secrets da função (use a **senha de app** do Gmail):
   ```
   npx supabase secrets set SMTP_HOST=smtp.gmail.com SMTP_PORT=465 \
     SMTP_USER=seu-gmail@gmail.com SMTP_PASS=senha-de-app-sem-espacos \
     ADMIN_NOTIFY_EMAIL=email-que-recebe@exemplo.com \
     NOTIFY_WEBHOOK_SECRET=o-segredo-gerado
   ```
   Opcional: `SMTP_FROM` (padrão: o próprio `SMTP_USER`).
3. Publique a função e a migração:
   ```
   npx supabase functions deploy notify-new-user
   npx supabase db push
   ```
4. No **SQL Editor** do Supabase, guarde no Vault a URL da função e o mesmo segredo:
   ```sql
   select vault.create_secret('https://SEU_PROJETO.supabase.co/functions/v1/notify-new-user', 'notify_new_user_url');
   select vault.create_secret('o-segredo-gerado', 'notify_new_user_secret');
   ```
5. Teste a função direto (deve chegar um e-mail e responder `{"ok":true}`):
   ```
   curl -X POST https://SEU_PROJETO.supabase.co/functions/v1/notify-new-user \
     -H "Content-Type: application/json" -H "x-webhook-secret: o-segredo-gerado" \
     -d '{"email":"teste@exemplo.com","name":"Teste"}'
   ```
6. Teste o fluxo real com um cadastro novo e confirme o e-mail.

Diagnóstico: `select * from net._http_response order by created desc limit 5;` mostra a resposta da função às chamadas do banco; **Edge Functions → notify-new-user → Logs** mostra erros de SMTP. Sem os segredos do Vault, o gatilho não faz nada. Para desligar: apague os dois segredos do Vault.

### 3.3 Aviso por e-mail ao dono quando curtem a obra (opcional, desligado)

Reaproveita o SMTP e o `NOTIFY_WEBHOOK_SECRET` da seção 3.2. Sem os passos abaixo, as curtidas funcionam normalmente e nenhum e-mail é enviado.

1. Publique a função e a migração (se ainda não fez):
   ```
   npx supabase functions deploy notify-like
   npx supabase db push
   ```
2. No **SQL Editor**, crie os segredos (use o mesmo valor de `NOTIFY_WEBHOOK_SECRET`):
   ```sql
   select vault.create_secret('https://SEU_PROJETO.supabase.co/functions/v1/notify-like', 'notify_like_url');
   select vault.create_secret('o-mesmo-segredo-da-secao-3-2', 'notify_like_secret');
   ```
Diagnóstico: `select * from net._http_response order by created desc limit 5;` e **Edge Functions → notify-like → Logs**. Para desligar: apague os dois segredos do Vault.

### 3.4 E-mails para membros (lembretes)

Envia e-mails aos membros confirmados, pelo comando `npm run email`. Tipos disponíveis: `lembrete` (relembra o membro do app e dos três objetivos principais) `ultimas_adicoes` (lista os cinco últimos títulos que o próprio membro adicionou; quem não adicionou nada não recebe), `obras_comunidade` (as 15 obras mais recentes dos membros que compartilham as listas) e `sazonal` (chamada da época do ano mais 5 sugestões recentes; exige `--ocasiao`, com as opções em `supabase/functions/_shared/seasonal.ts`). Novos tipos entram em `supabase/functions/_shared/email-templates.ts`. Os textos dos objetivos ficam em `APP_GOALS`, no mesmo arquivo.

Configuração, uma única vez (depois da seção 3.2, que já configura o SMTP):

1. Gere um segredo: `openssl rand -hex 32`
2. Defina os secrets (o `APP_URL` entra como link no e-mail):
   ```
   npx supabase secrets set MAIL_ADMIN_SECRET=o-segredo-gerado APP_URL=https://seu-dominio
   ```
3. Publique a função: `npx supabase functions deploy send-member-email`

Uso, no terminal local:

- Simulação (padrão, não envia; mostra quantos membros receberiam):
  ```
  MAIL_ADMIN_SECRET=o-segredo-gerado VITE_SUPABASE_URL=https://SEU_PROJETO.supabase.co npm run email -- --tipo lembrete --para todos
  ```
- Envio real para todos os membros confirmados (pede que você digite `ENVIAR`):
  ```
  MAIL_ADMIN_SECRET=o-segredo-gerado VITE_SUPABASE_URL=https://SEU_PROJETO.supabase.co npm run email -- --tipo lembrete --para todos --enviar
  ```
- Envio para um só membro: troque `--para todos` por `--para pessoa@exemplo.com` (só envia a endereços de membros confirmados).

Regras e limites:

- Cada execução atende no máximo 200 destinatários. Contas gratuitas do Gmail têm limite diário de envio (cerca de 500 mensagens por dia), então acompanhe o volume.
- A resposta mostra apenas contagens; os e-mails dos membros não aparecem no terminal nem nos logs.
- Nunca coloque `MAIL_ADMIN_SECRET` em variáveis `VITE_` nem no código.
- Antes de enviar tipos novos a todos, use a simulação e envie primeiro a um e-mail de teste.

### 3.5 Aviso a todos quando alguém cria uma lista ou adiciona uma obra (opcional, desligado)

Reaproveita o SMTP, o `APP_URL` e o `NOTIFY_WEBHOOK_SECRET` já configurados. Só avisa se quem registrou compartilha as listas, no máximo um aviso a cada 15 minutos por membro, e quem desligou `notify_community_activity` no perfil não recebe.

1. `npx supabase functions deploy notify-community-activity` e `npx supabase db push`
2. No **SQL Editor** (use o mesmo valor de `NOTIFY_WEBHOOK_SECRET`):
   ```sql
   select vault.create_secret('https://SEU_PROJETO.supabase.co/functions/v1/notify-community-activity', 'notify_activity_url');
   select vault.create_secret('o-mesmo-segredo-da-secao-3-2', 'notify_activity_secret');
   ```
Para desligar: apague os dois segredos do Vault. Diagnóstico: `select * from net._http_response order by created desc limit 5;`.

### 3.6 Exclusão de conta pelo próprio membro

Em **Meu perfil → Excluir conta** o membro apaga a conta sem e-mail de confirmação (útil quando o e-mail deixou de existir). A função `delete-account` valida o JWT, exige a frase `EXCLUIR` e, em contas com senha, a senha; depois apaga as imagens do bucket `captures` e faz o hard delete do usuário (o banco apaga o resto em cascata). Usa só a `SUPABASE_SERVICE_ROLE_KEY` que o Supabase já fornece, sem secrets novos.

1. `npx supabase db push` (a migration `20261219090000` mantém o histórico de uso da IA, sem identificação, para o teto de custo não ser burlado) e `npx supabase functions deploy delete-account`.
2. Teste com uma conta descartável: crie, exclua em Meu perfil e confirme que o login deixa de funcionar e que a pasta do usuário sumiu de Storage → `captures`.
3. Limite conhecido: quem não consegue mais entrar (esqueceu a senha e não tem o e-mail, ou perdeu a conta Google) não chega à tela de perfil. Esses casos seguem pelo pedido no Instagram, ou por exclusão manual em Authentication → Users (apague antes os arquivos de `captures/<id-do-usuario>/`; o Supabase recusa excluir usuário dono de arquivos).

## 4. Verificação pós-publicação

1. Abra a URL em HTTPS, cadastre-se (ou entre) e confirme o e-mail.
2. Acesse uma rota interna direto pela barra de endereço (ex.: `/capturar`): deve abrir, não dar 404.
3. DevTools → Application: Manifest sem erros e Service Worker ativo.
4. No celular: abra a URL no Chrome/Safari e use **Instalar app** / **Adicionar à tela inicial**.
5. Faça uma busca no `/adicionar` (valida TMDB) e uma captura sem IA. Teste a IA uma vez, de propósito.
6. Publique uma alteração pequena e confirme que o aviso "Nova versão disponível" aparece.

## 5. Segurança e custos em produção

- A anon/publishable key e a URL do Supabase aparecem no navegador; isso é esperado. O RLS valida o acesso (veja `npm run test:rls`).
- Mantenha um **limite de gasto** (*usage limit*) no painel da OpenAI como segunda barreira, além do teto de 10 identificações por usuário a cada 24 horas.
- Gire as chaves (OpenAI, TMDB) se algum dia vazarem, e atualize com `npx supabase secrets set`.
- As Edge Functions usam CORS aberto (`*`) e validam o usuário pelo JWT dentro da função. Se quiser restringir ao seu domínio, altere `corsHeaders` em `supabase/functions/_shared/http.ts` e faça novo deploy.
