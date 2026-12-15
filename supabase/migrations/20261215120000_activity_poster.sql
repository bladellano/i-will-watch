-- O aviso de atividade passa a levar a capa da obra (media.poster_path) para o e-mail.
-- Mesma lógica de antes (compartilhamento, intervalo de 15 minutos, segredos do Vault); só acrescenta p_poster.

drop function if exists public.send_community_activity(text, uuid, text);

create function public.send_community_activity(p_kind text, p_actor uuid, p_title text, p_poster text default null)
returns void
language plpgsql
security definer
set search_path = ''
as $$
declare
  fn_url text;
  fn_secret text;
  actor_name text;
  shares boolean;
  claimed integer;
begin
  select decrypted_secret into fn_url from vault.decrypted_secrets where name = 'notify_activity_url' limit 1;
  select decrypted_secret into fn_secret from vault.decrypted_secrets where name = 'notify_activity_secret' limit 1;
  if fn_url is null or fn_secret is null then
    return;
  end if;

  select p.share_lists, nullif(split_part(btrim(coalesce(p.name, '')), ' ', 1), '')
    into shares, actor_name
  from public.profiles p where p.id = p_actor;
  if not coalesce(shares, false) then
    return;
  end if;

  insert into public.activity_notify_cooldown as c (user_id, kind)
  values (p_actor, p_kind)
  on conflict (user_id, kind) do update set last_sent_at = now()
    where c.last_sent_at < now() - interval '15 minutes'
  returning 1 into claimed;
  if claimed is null then
    return;
  end if;

  perform net.http_post(
    url := fn_url,
    body := jsonb_build_object(
      'kind', p_kind,
      'actor_id', p_actor,
      'actor_name', coalesce(actor_name, 'Um membro'),
      'title', p_title,
      'poster_path', p_poster
    ),
    headers := jsonb_build_object('Content-Type', 'application/json', 'x-webhook-secret', fn_secret)
  );
end;
$$;
revoke execute on function public.send_community_activity(text, uuid, text, text) from public, anon, authenticated;

create or replace function public.notify_item_added()
returns trigger
language plpgsql
security definer
set search_path = ''
as $$
declare
  owner uuid;
  item_title text;
  item_poster text;
begin
  select l.user_id into owner from public.lists l where l.id = new.list_id;
  select m.title, m.poster_path into item_title, item_poster from public.media m where m.id = new.media_id;
  if owner is not null and item_title is not null then
    perform public.send_community_activity('item', owner, item_title, item_poster);
  end if;
  return new;
exception when others then
  raise warning 'notify_item_added falhou: %', sqlerrm;
  return new;
end;
$$;
