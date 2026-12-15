// Funções puras (sem imports) do aviso de atividade da comunidade: testáveis fora do Deno.
import { posterSrc } from './email-templates.ts'
import { clip, escapeHtml, oneLine } from './notify.ts'

export interface ActivityEvent {
  kind: 'list' | 'item'
  actor_id: string
  actor_name: string
  title: string
  /** Caminho da capa no TMDB; só em avisos de obra. */
  poster_path: string | null
}

const UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i

export function parseActivityEvent(body: unknown): ActivityEvent | null {
  if (!body || typeof body !== 'object') return null
  const raw = body as Record<string, unknown>
  if (raw.kind !== 'list' && raw.kind !== 'item') return null
  if (typeof raw.actor_id !== 'string' || !UUID.test(raw.actor_id)) return null
  if (typeof raw.title !== 'string' || raw.title.trim() === '') return null
  const name = typeof raw.actor_name === 'string' && raw.actor_name.trim() !== '' ? raw.actor_name : 'Um membro'
  return {
    kind: raw.kind,
    actor_id: raw.actor_id,
    actor_name: clip(oneLine(name), 80),
    title: clip(oneLine(raw.title), 200),
    poster_path: typeof raw.poster_path === 'string' && posterSrc(raw.poster_path) ? raw.poster_path : null,
  }
}

export function buildActivityEmail(
  event: ActivityEvent,
  recipientName: string | null,
  appUrl: string | null,
): { subject: string; text: string; html: string } {
  const hello = recipientName ? `Olá, ${oneLine(recipientName).split(' ')[0]}!` : 'Olá!'
  const action =
    event.kind === 'list'
      ? `${event.actor_name} criou a lista "${event.title}"`
      : `${event.actor_name} adicionou "${event.title}" ao app`
  const closing =
    event.kind === 'list'
      ? 'Que tal criar uma lista sua para assistir em casa?'
      : 'Aproveite para atualizar suas listas e registrar a sua próxima indicação.'
  const footer =
    'Você recebe este aviso porque tem uma conta no app Minha lista de filmes e séries. Você pode desligar esses avisos no seu perfil.'

  const text = [hello, '', `${action}.`, closing, ...(appUrl ? ['', `Acesse: ${appUrl}`] : []), '', footer].join('\n')
  // Com capa, ela é o link para o app (no lugar do botão); sem capa, o botão continua.
  const cover = event.kind === 'item' ? posterSrc(event.poster_path) : null
  const coverHtml = cover
    ? `<img src="${escapeHtml(cover)}" alt="${escapeHtml(`Capa de ${event.title}`)}" width="140" style="display:block;border:0;border-radius:8px">`
    : ''
  const html = [
    `<p>${escapeHtml(hello)}</p>`,
    `<p><strong>${escapeHtml(action)}</strong>.</p>`,
    ...(coverHtml ? [`<p>${appUrl ? `<a href="${escapeHtml(appUrl)}">${coverHtml}</a>` : coverHtml}</p>`] : []),
    `<p>${escapeHtml(closing)}</p>`,
    ...(appUrl && !coverHtml ? [`<p><a href="${escapeHtml(appUrl)}">Abrir o app</a></p>`] : []),
    `<p style="color:#666;font-size:12px">${escapeHtml(footer)}</p>`,
  ].join('\n')

  return { subject: oneLine(action), text, html }
}
