import { createAdminClient } from '../_shared/auth.ts'
import { buildActivityEmail, parseActivityEvent } from '../_shared/activity-notify.ts'
import { MAX_RECIPIENTS_PER_RUN, selectRecipients, type AuthUserLike } from '../_shared/email-audience.ts'
import { corsHeaders, errorResponse, json, readJson } from '../_shared/http.ts'
import { sendMail, smtpConfigured } from '../_shared/mail.ts'
import { safeEqual } from '../_shared/notify.ts'

/**
 * Avisa os demais membros quando alguém cria uma lista ou adiciona uma obra.
 * Chamada pelo gatilho do banco (pg_net) com o cabeçalho x-webhook-secret.
 * Desligada por padrão: só é acionada quando os segredos do Vault existem (docs/publicacao.md, 3.5).
 */
Deno.serve(async (req) => {
  if (req.method === 'OPTIONS') return new Response('ok', { headers: corsHeaders })
  if (req.method !== 'POST') return errorResponse(405, 'Método não permitido.')

  const expected = Deno.env.get('NOTIFY_WEBHOOK_SECRET') ?? ''
  const received = req.headers.get('x-webhook-secret') ?? ''
  if (!expected || !safeEqual(received, expected)) return errorResponse(401, 'Não autorizado.')

  const event = parseActivityEvent(await readJson(req))
  if (!event) return errorResponse(400, 'Dados inválidos.')
  if (!smtpConfigured()) {
    console.error('notify-community-activity: secrets SMTP ausentes')
    return errorResponse(500, 'Notificação não configurada.')
  }

  try {
    const admin = createAdminClient()

    // Quem desligou o aviso no perfil não recebe.
    const { data: optedOut, error } = await admin.from('profiles').select('id').eq('notify_community_activity', false)
    if (error) throw error
    const blocked = new Set((optedOut ?? []).map((row) => row.id as string))

    const users: AuthUserLike[] = []
    for (let page = 1; ; page++) {
      const { data, error: listError } = await admin.auth.admin.listUsers({ page, perPage: 1000 })
      if (listError) throw listError
      users.push(...data.users)
      if (data.users.length < 1000) break
    }

    const recipients = selectRecipients(users, 'all').filter(
      (recipient) => recipient.id !== event.actor_id && !(recipient.id && blocked.has(recipient.id)),
    )
    if (recipients.length > MAX_RECIPIENTS_PER_RUN) return errorResponse(422, 'Muitos destinatários.')

    const appUrl = Deno.env.get('APP_URL') ?? null
    let sent = 0
    let failed = 0
    for (const recipient of recipients) {
      try {
        await sendMail({ to: recipient.email, ...buildActivityEmail(event, recipient.name, appUrl) })
        sent++
      } catch (sendError) {
        failed++
        console.error('notify-community-activity: envio falhou:', sendError instanceof Error ? sendError.message : 'erro')
      }
    }
    return json({ ok: true, sent, failed })
  } catch (error) {
    console.error('notify-community-activity falhou:', error instanceof Error ? error.message : 'erro desconhecido')
    return errorResponse(502, 'Não foi possível enviar a notificação.')
  }
})
