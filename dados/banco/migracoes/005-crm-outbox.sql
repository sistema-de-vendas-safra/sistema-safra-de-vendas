-- Apply only to the Safra database, after migrations 001–004.
begin;

create table public.safra_crm_outbox (
  event_id uuid primary key references public.eventos(id_evento) on delete cascade,
  state text not null default 'pending' check (state in ('pending', 'sending', 'sent', 'review')),
  payload jsonb,
  attempt integer not null default 0,
  next_at timestamptz not null default now(),
  lease_id uuid,
  receipt text check (length(receipt) <= 128),
  last_http integer
);
create index safra_crm_outbox_ready on public.safra_crm_outbox (next_at, event_id)
  where state in ('pending', 'sending');
alter table public.safra_crm_outbox enable row level security;
revoke all on public.safra_crm_outbox from public, anon, authenticated, service_role;

-- The original procedure still owns person/event validation and deduplication.
-- Only its wrapper feeds the outbox trigger the consent from this submission.
alter function public.registrar_fim_quiz(jsonb) rename to safra_registrar_fim_quiz_original;
revoke all on function public.safra_registrar_fim_quiz_original(jsonb) from public, anon, authenticated, service_role;

create function public.registrar_fim_quiz(pacote jsonb) returns void
language plpgsql security definer set search_path = ''
as $$
declare
  previous text := pg_catalog.current_setting('safra.crm_quiz_person', true);
begin
  perform pg_catalog.set_config('safra.crm_quiz_person', coalesce((pacote -> 'pessoa')::text, ''), true);
  perform public.safra_registrar_fim_quiz_original(pacote);
  perform pg_catalog.set_config('safra.crm_quiz_person', coalesce(previous, ''), true);
end
$$;
revoke all on function public.registrar_fim_quiz(jsonb) from public, authenticated, service_role;
grant execute on function public.registrar_fim_quiz(jsonb) to anon;

create function public.safra_crm_enqueue() returns trigger
language plpgsql security definer set search_path = ''
as $$
declare
  person jsonb := nullif(pg_catalog.current_setting('safra.crm_quiz_person', true), '')::jsonb;
  allow_email boolean := person ->> 'consentimento_email' is not distinct from 'sim';
  allow_whatsapp boolean := person ->> 'consentimento_whatsapp' is not distinct from 'sim';
begin
  if person is null or (not allow_email and not allow_whatsapp) then return new; end if;
  insert into public.safra_crm_outbox(event_id, payload)
  values (new.id_evento, jsonb_build_object(
    'event_id', new.id_evento,
    'consent', jsonb_strip_nulls(jsonb_build_object(
      'email', allow_email, 'whatsapp', allow_whatsapp,
      'occurred_at', nullif(person ->> 'consentimento_em', '')
    )),
    'fields', jsonb_strip_nulls(jsonb_build_object(
      'pessoa', jsonb_build_object(
        'nome', btrim(person ->> 'nome'),
        'email', case when allow_email then nullif(btrim(person ->> 'email'), '') end,
        'telefone', case when allow_whatsapp then nullif(btrim(person ->> 'telefone'), '') end,
        'empresa', nullif(person ->> 'empresa', '')
      ),
      'evento', jsonb_build_object(
        'respostas', new.respostas, 'score', new.lead_score_nota,
        'faixa', new.lead_score_faixa, 'qualificado', new.qualificado
      )
    )),
    'attribution', jsonb_strip_nulls(jsonb_build_object(
      'utm_source', nullif(new.utm_source, ''), 'utm_campaign', nullif(new.utm_campaign, ''),
      'utm_medium', nullif(new.utm_medium, ''), 'utm_content', nullif(new.utm_content, ''),
      'utm_term', nullif(new.utm_term, ''), 'fbclid', nullif(new.fbclid, ''), 'fbp', new.fbp, 'fbc', new.fbc
    ))
  )) on conflict (event_id) do nothing;
  return new;
end
$$;
revoke all on function public.safra_crm_enqueue() from public, anon, authenticated, service_role;

create trigger safra_crm_finish_quiz
after insert on public.eventos for each row
when (new.tipo = 'fim_quiz' and new.funil = 'funil-01' and new.id_pessoa is not null)
execute function public.safra_crm_enqueue();

create function public.safra_crm_claim() returns table (
  event_id uuid, lease_id uuid, attempt integer, receipt text, payload jsonb
)
language sql security definer set search_path = ''
as $$
  with available as (
    select q.event_id, p.consentimento_retirado_em
    from public.safra_crm_outbox q
    join public.eventos e on e.id_evento = q.event_id
    join public.pessoas p on p.id_pessoa = e.id_pessoa
    where q.state in ('pending', 'sending') and q.next_at <= now()
    order by q.next_at, q.event_id
    limit 1
    for update of q skip locked
  )
  update public.safra_crm_outbox q
  set state = 'sending', attempt = q.attempt + 1,
      next_at = now() + interval '3 minutes', lease_id = gen_random_uuid(),
      payload = case when a.consentimento_retirado_em is null then q.payload end
  from available a where q.event_id = a.event_id
  returning q.event_id, q.lease_id, q.attempt, q.receipt, q.payload
$$;

create function public.safra_crm_finish(
  p_event uuid, p_lease uuid, p_state text, p_delay integer, p_receipt text, p_http integer
) returns boolean
language sql security definer set search_path = ''
as $$
  with changed as (
    update public.safra_crm_outbox q
    set state = p_state, next_at = now() + make_interval(secs => p_delay),
        lease_id = null, receipt = p_receipt, last_http = p_http,
        payload = case when p_state <> 'sent' then q.payload end
    where q.event_id = p_event and q.lease_id = p_lease and q.state = 'sending'
      and p_state in ('pending', 'sent', 'review') and p_delay between 0 and 86400
    returning 1
  )
  select exists (select 1 from changed)
$$;

revoke all on function public.safra_crm_claim() from public, anon, authenticated;
revoke all on function public.safra_crm_finish(uuid, uuid, text, integer, text, integer) from public, anon, authenticated;
grant execute on function public.safra_crm_claim() to service_role;
grant execute on function public.safra_crm_finish(uuid, uuid, text, integer, text, integer) to service_role;

commit;
