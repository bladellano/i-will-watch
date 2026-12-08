-- Teto global de uso da IA (protege a fatura da OpenAI) e reserva atômica de cada chamada.
--
-- Antes, a função identify-media contava o uso e só gravava o registro depois da resposta da OpenAI
-- (até 90 s). Várias requisições simultâneas passavam pela contagem juntas e estouravam o teto.
-- Agora a vaga é reservada no banco, sob um lock, ANTES de chamar a IA; os tokens são preenchidos depois.
-- Somente a service role executa a função (as Edge Functions); o cliente não tem acesso.

-- Contagens globais por período filtram só por data.
create index if not exists ai_usage_log_created_idx on public.ai_usage_log (created_at desc);

create or replace function public.reserve_ai_usage(
  p_user_id uuid,
  p_capture_id uuid,
  p_model text,
  p_user_limit integer,
  p_global_daily_limit integer,
  p_global_monthly_limit integer
)
returns table (outcome text, usage_id uuid)
language plpgsql
security definer
set search_path = ''
as $$
declare
  v_id uuid;
begin
  -- Serializa as reservas: contagem e inserção passam a ser uma operação só.
  perform pg_advisory_xact_lock(hashtext('ai_usage_reserve'));

  if (select count(*) from public.ai_usage_log
      where user_id = p_user_id and created_at > now() - interval '24 hours') >= p_user_limit then
    return query select 'user_limit'::text, null::uuid;
    return;
  end if;

  if (select count(*) from public.ai_usage_log
      where created_at > now() - interval '24 hours') >= p_global_daily_limit then
    return query select 'global_daily'::text, null::uuid;
    return;
  end if;

  -- Mês civil em UTC, alinhado ao ciclo de cobrança da OpenAI.
  if (select count(*) from public.ai_usage_log
      where created_at >= date_trunc('month', now() at time zone 'utc') at time zone 'utc') >= p_global_monthly_limit then
    return query select 'global_monthly'::text, null::uuid;
    return;
  end if;

  insert into public.ai_usage_log (user_id, capture_id, model)
  values (p_user_id, p_capture_id, p_model)
  returning id into v_id;

  return query select 'ok'::text, v_id;
end;
$$;

revoke execute on function public.reserve_ai_usage(uuid, uuid, text, integer, integer, integer) from public, anon, authenticated;
grant execute on function public.reserve_ai_usage(uuid, uuid, text, integer, integer, integer) to service_role;
