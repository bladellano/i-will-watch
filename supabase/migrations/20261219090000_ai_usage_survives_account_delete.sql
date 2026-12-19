-- Exclusão de conta pelo próprio membro: o histórico de uso da IA precisa sobreviver.
--
-- ai_usage_log é a base dos tetos de custo (por usuário, global diário e global mensal, ver
-- reserve_ai_usage). Com `on delete cascade`, excluir uma conta apagaria os registros dela e
-- "devolveria" as vagas ao teto: criar conta, usar a IA, excluir e repetir burlaria o limite.
-- Agora o registro é mantido sem identificação (user_id nulo): fica só modelo, tokens e data.
-- A contagem por usuário (where user_id = ...) não é afetada por linhas com user_id nulo.

alter table public.ai_usage_log alter column user_id drop not null;

alter table public.ai_usage_log drop constraint if exists ai_usage_log_user_id_fkey;
alter table public.ai_usage_log
  add constraint ai_usage_log_user_id_fkey
  foreign key (user_id) references auth.users (id) on delete set null;
