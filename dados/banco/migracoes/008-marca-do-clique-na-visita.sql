-- Migração 008 · a marca do clique da Meta na visita (Postgres, no Supabase)
-- id: banco-migracao-008 · versao 1 · rascunho · otavio: pendente
-- depende_de: banco-migracao-003 v1, banco-migracao-004 v1, decisoes v25 (#140), planta-do-banco v8
-- desatualizado: true (banco-migracao-003 e banco-migracao-004 continuam marcadas; regra 11.1)
--
-- RASCUNHO. Sem dado pessoal. Ver dados/banco/README.md, "Versão 12".
--
-- PARA QUE SERVE: a decisão do Otávio de 07/12/2026 (base/decisoes.md, #140; prompts/30-marca-do-clique-na-visita.md):
-- a visita grava, na coluna fbclid do próprio evento de visita, uma marca do código do clique da Meta, para o painel
-- contar as visualizações de página pelas marcas diferentes. Quem faz a marca é o garçom (v9), com uma chave secreta
-- que só ele tem (HMAC-SHA256 do código, os 32 primeiros caracteres em hexadecimal). O código inteiro nunca chega a
-- esta função na visita: só a marca. Esta migração faz a versão 3 de registrar_evento:
--   · a visita aceita o campo fbclid, opcional. Só uma marca no formato (32 caracteres de 0 a 9 e de a a f) é
--     gravada; qualquer outra coisa (um código inteiro que escapasse, maiúsculas, outro tamanho) é gravada vazia, sem
--     recusar a visita. Assim, mesmo um erro no garçom não guarda o código inteiro na visita;
--   · o início do quiz e o clique no fim do quiz continuam sem fbclid: se vier, o evento é recusado (22023), como
--     antes;
--   · o resto é igual à v2 (migração 004): os tipos, as etiquetas, a sessão, as três utm de texto livre e a pessoa do
--     fim do quiz da mesma sessão.
-- A restrição eventos_fbclid_formato (migração 003) já aceita a marca: não muda. O fim do quiz continua gravando o
-- código inteiro, como veio, por registrar_fim_quiz (#121), e só ele vai ao Triad CRM (005) e à planilha (007).
-- O que NÃO muda: nenhuma linha que já existe; nenhuma outra função, tabela, restrição ou permissão (esta migração
-- não revoga nada em massa: só refaz as permissões da própria função, iguais às de antes); registrar_fim_quiz;
-- leads_para_planilha; o envio ao Triad CRM; a medição das etapas.
--
-- QUANDO RODAR: depois da 004 (e da 005 a 007, que já estão no banco), ANTES de publicar o garçom v9, a landing v11 e
-- o quiz v21 (roteiro entregas/prototipo-funil-01/APLICAR-30.md). O garçom e as páginas de hoje continuam funcionando
-- com o banco já migrado: eles não mandam fbclid na visita. Depois desta, rodar dados/banco/conferir.sql (v9): todas
-- as linhas true ("24 de 24").
-- NÃO rode a 001 nem a 004 de novo depois desta: elas recriam registrar_evento numa versão antiga. Se uma delas rodar,
-- rode esta de novo logo depois.
--
-- COMO RODAR: colar este arquivo inteiro no editor SQL do Supabase (papel postgres, o padrão do editor) e clicar em
-- Run. Roda tudo numa transação só (begin ... commit): se qualquer passo falhar, nada muda. Pode rodar de novo sem
-- erro e dá o mesmo resultado.
--
-- SEGURO COM OS DADOS QUE JÁ EXISTEM: só refaz uma função (create or replace, com a mesma assinatura). Não tem
-- DELETE, UPDATE, TRUNCATE nem DROP. A trava dos eventos não é tocada.

begin;


-- ··························································································
-- 0. A migração 004 precisa estar no banco (registrar_evento v2, com as três utm de texto livre) e a 003 também
--    (a coluna fbclid na gaveta eventos)
-- ··························································································
do $$
begin
  if pg_catalog.to_regprocedure('public.registrar_evento(jsonb)') is null
     or not exists (select 1 from pg_catalog.pg_proc p
                     where p.pronamespace = 'public'::regnamespace and p.proname = 'registrar_evento'
                       and p.prosrc like '%''utm_content''%') then
    raise exception 'migração 004 não encontrada: rode antes dados/banco/migracoes/004-utm-na-abertura-e-recusas.sql';
  end if;
  if not exists (select 1 from pg_catalog.pg_attribute a
                  where a.attrelid = 'public.eventos'::regclass and a.attname = 'fbclid' and not a.attisdropped) then
    raise exception 'migração 003 não encontrada: rode antes dados/banco/migracoes/003-origem-e-ids.sql';
  end if;
end;
$$;


-- ··························································································
-- 1. registrar_evento · porta pública do garçom (#100), versão 3
-- Igual à versão 2, da migração 004, com uma mudança: a visita aceita a marca do clique no campo fbclid.
-- ··························································································
create or replace function public.registrar_evento(pacote jsonb) returns void
language plpgsql
security definer
set search_path = ''
as $$
declare
  e         jsonb := pacote -> 'evento';
  v_tipo    text;
  v_pessoas integer;
  v_pessoa  uuid;
  v_medium  text;
  v_content text;
  v_term    text;
  v_marca   text;
begin
  if pacote is null or pg_catalog.jsonb_typeof(pacote) <> 'object'
     or e is null or pg_catalog.jsonb_typeof(e) <> 'object'
     or pacote ? 'pessoa'
     or exists (select 1 from pg_catalog.jsonb_object_keys(pacote) k where k <> 'evento') then
    raise exception 'pacote fora do formato' using errcode = '22023';
  end if;

  v_tipo := e ->> 'tipo';
  if v_tipo is null or v_tipo not in ('visita', 'inicio_quiz', 'interesse_pos_relatorio') then
    raise exception 'tipo fora desta porta' using errcode = '22023';
  end if;

  if exists (select 1 from pg_catalog.jsonb_object_keys(e) k
              where k not in ('tipo', 'funil', 'entrega', 'versao_entrega', 'utm_source', 'utm_campaign',
                              'id_sessao', 'ocorrido_em', 'clique_fim_quiz',
                              'utm_medium', 'utm_content', 'utm_term', 'fbclid')) then
    raise exception 'campo fora do formato' using errcode = '22023';
  end if;

  -- v3 (#140): a marca do clique só na visita; no início do quiz e no clique, o fbclid continua fora desta porta
  if e ? 'fbclid' and v_tipo <> 'visita' then
    raise exception 'campo fora do formato' using errcode = '22023';
  end if;

  if e ->> 'id_sessao' is null then
    raise exception 'evento sem sessao' using errcode = '22023';
  end if;

  -- as três utm de texto livre: no formato, como vieram; fora dele ou ausentes, vazias
  v_medium  := coalesce(e ->> 'utm_medium', '');
  v_content := coalesce(e ->> 'utm_content', '');
  v_term    := coalesce(e ->> 'utm_term', '');
  if v_medium  !~ '^[a-z0-9_-]{0,100}$' then v_medium  := ''; end if;
  if v_content !~ '^[a-z0-9_-]{0,100}$' then v_content := ''; end if;
  if v_term    !~ '^[a-z0-9_-]{0,100}$' then v_term    := ''; end if;

  -- v3 (#140): a marca do clique, feita pelo garçom com a chave secreta: só 32 caracteres de 0 a 9 e de a a f, em
  -- texto. Qualquer outra coisa vai vazia, sem recusar a visita: o código inteiro nunca fica guardado na visita.
  v_marca := case when pg_catalog.jsonb_typeof(e -> 'fbclid') = 'string' then e ->> 'fbclid' else '' end;
  if v_marca !~ '^[0-9a-f]{32}$' then v_marca := ''; end if;

  -- a pessoa do fim do quiz desta sessão, se houver uma só
  select pg_catalog.count(distinct ev.id_pessoa), pg_catalog.min(ev.id_pessoa::text)::uuid
    into v_pessoas, v_pessoa
    from public.eventos ev
   where ev.id_sessao = e ->> 'id_sessao' and ev.tipo = 'fim_quiz';
  if v_pessoas <> 1 then
    v_pessoa := null;
  end if;

  if v_tipo = 'interesse_pos_relatorio' and v_pessoa is null then
    raise exception 'clique sem fim do quiz de uma pessoa nesta sessao' using errcode = '22023';
  end if;

  insert into public.eventos (
    tipo, id_pessoa, id_sessao,
    funil, entrega, versao_entrega, utm_source, utm_campaign,
    utm_medium, utm_content, utm_term, fbclid,
    ocorrido_em, gravado_em, gravado_por,
    clique_fim_quiz
  ) values (
    v_tipo, v_pessoa, e ->> 'id_sessao',
    e ->> 'funil', e ->> 'entrega', (e ->> 'versao_entrega')::integer,
    coalesce(e ->> 'utm_source', ''), coalesce(e ->> 'utm_campaign', ''),
    v_medium, v_content, v_term, v_marca,
    (e ->> 'ocorrido_em')::timestamptz, pg_catalog.clock_timestamp(), 'garcom',
    e ->> 'clique_fim_quiz'
  );
end;
$$;
comment on function public.registrar_evento(jsonb) is
  'Porta pública do garçom (#100; planta v4), v3 (#140, pedido 30). Grava visita, início do quiz e clique no fim do quiz, sem dado de pessoa, com as utm de texto livre (utm_medium, utm_content, utm_term) quando vierem; na visita, a marca do clique (fbclid: 32 caracteres hexadecimais, feita pelo garçom com a chave secreta; fora do formato, vazia). Só o papel anon executa.';


-- ··························································································
-- 2. As permissões da própria função, iguais às de antes: só a chave publicável (anon) executa
-- ··························································································
revoke all on function public.registrar_evento(jsonb) from public, anon, authenticated, service_role;
grant execute on function public.registrar_evento(jsonb) to anon;

commit;
