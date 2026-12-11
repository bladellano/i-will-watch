-- Origem do cadastro (SEO-408): a rota pública de onde o visitante clicou em "Criar conta".
-- Serve só para medição (SEO-902). Guarda apenas um caminho de rota, validado no cliente e no banco.

alter table public.profiles add column if not exists signup_origin text;

alter table public.profiles
  add constraint profiles_signup_origin_format
  check (signup_origin is null or signup_origin ~ '^/[a-z0-9/-]{0,120}$');

create or replace function public.handle_new_user()
returns trigger
language plpgsql
security definer
set search_path = ''
as $$
begin
  insert into public.profiles (id, name, avatar_url, signup_origin)
  values (
    new.id,
    nullif(left(btrim(coalesce(new.raw_user_meta_data ->> 'name', new.raw_user_meta_data ->> 'full_name', '')), 80), ''),
    nullif(left(coalesce(new.raw_user_meta_data ->> 'avatar_url', new.raw_user_meta_data ->> 'picture', ''), 2048), ''),
    case
      when new.raw_user_meta_data ->> 'origem' ~ '^/[a-z0-9/-]{0,120}$' then new.raw_user_meta_data ->> 'origem'
      else null
    end
  );

  insert into public.lists (user_id, name, is_default)
  values (new.id, 'default', true);

  return new;
end;
$$;
