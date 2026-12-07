-- Avisa por e-mail os demais membros quando alguém cria uma lista ou adiciona uma obra
-- (Edge Function notify-community-activity, chamada via pg_net, mesmo padrão de notify_like).
--
-- Regras:
--  - só avisa se quem registrou compartilha as listas (profiles.share_lists), pois o e-mail mostra o nome da lista/obra;
--  - a lista "default" criada no cadastro não gera aviso;
--  - no máximo um aviso a cada 15 minutos por membro e por tipo (adicionar várias obras seguidas gera um só e-mail);
--  - cada membro pode desligar o recebimento (profiles.notify_community_activity).
-- Sem os segredos notify_activity_url e notify_activity_secret no Vault, nada acontece. Nenhuma falha impede o registro.

alter table public.profiles
  add column notify_community_activity boolean not null default true;

grant update (notify_community_activity) on public.profiles to authenticated;

-- Controle do intervalo entre avisos. Só o banco acessa (sem policies e sem permissões para o cliente).
create table public.activity_notify_cooldown (
  user_id      uuid not null references auth.users (id) on delete cascade,
  kind         text not null check (kind in ('list', 'item')),
  last_sent_at timestamptz not null default now(),
  primary key (user_id, kind)
);
alter table public.activity_notify_cooldown enable row level security;
revoke all on public.activity_notify_cooldown from public, anon, authenticated;

create function public.send_community_activity(p_kind text, p_actor uuid, p_title text)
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

  -- Reserva o aviso de forma atômica: só segue quem passou do intervalo de 15 minutos.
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
      'title', p_title
    ),
    headers := jsonb_build_object('Content-Type', 'application/json', 'x-webhook-secret', fn_secret)
  );
end;
$$;
revoke execute on function public.send_community_activity(text, uuid, text) from public, anon, authenticated;

create function public.notify_list_created()
returns trigger
language plpgsql
security definer
set search_path = ''
as $$
begin
  if not new.is_default then
    perform public.send_community_activity('list', new.user_id, new.name);
  end if;
  return new;
exception when others then
  raise warning 'notify_list_created falhou: %', sqlerrm;
  return new;
end;
$$;
revoke execute on function public.notify_list_created() from public, anon, authenticated;

create trigger lists_notify_after_insert
  after insert on public.lists
  for each row execute function public.notify_list_created();

create function public.notify_item_added()
returns trigger
language plpgsql
security definer
set search_path = ''
as $$
declare
  owner uuid;
  item_title text;
begin
  select l.user_id into owner from public.lists l where l.id = new.list_id;
  select m.title into item_title from public.media m where m.id = new.media_id;
  if owner is not null and item_title is not null then
    perform public.send_community_activity('item', owner, item_title);
  end if;
  return new;
exception when others then
  raise warning 'notify_item_added falhou: %', sqlerrm;
  return new;
end;
$$;
revoke execute on function public.notify_item_added() from public, anon, authenticated;

create trigger list_media_notify_after_insert
  after insert on public.list_media
  for each row execute function public.notify_item_added();
