-- Migração 006 · as etapas do quiz, a barreira do contato e a escolha dos cookies (Postgres, no Supabase)
-- id: banco-migracao-006 · versao 1 · rascunho · otavio: pendente
-- depende_de: banco-migracao-004 v1, banco-rascunho v8, quiz-01-pagina v17, garcom v8, regra-seguranca v3
-- desatualizado: true (banco-migracao-004 e banco-rascunho continuam marcadas; regra 11.1)
--
-- RASCUNHO. Sem dado pessoal. Ver dados/banco/README.md, "As etapas do quiz".
--
-- PARA QUE SERVE: o pedido 25 do Otávio (04/12/2026; prompts/25-etapas-do-quiz.md). Saber em que tela do quiz
-- (/analise/) as pessoas desistem, com a medição no nosso banco, sem depender do aceite dos cookies:
--   · etapas_do_quiz: a lista fechada das etapas, com a ordem (a abertura, ordem 0, não entra: ela é o
--     inicio_quiz que a gaveta eventos já grava);
--   · etapas_vistas: uma linha por sessão e etapa vista, com a ordem, os segundos desde a abertura do quiz, as
--     cinco utm que o inicio_quiz já grava e a marca equipe (aparelho da equipe, cookie svs_equipe=1). Voltar uma
--     tela não grava de novo: a chave é (id_sessao, etapa);
--   · barreiras_contato: uma linha por campo barrado a cada tentativa de envio que o próprio formulário de contato
--     barra (nome, email ou telefone), com o motivo (vazio, curto, formato ou incompleto). Nunca o valor digitado.
--     As recusas do garçom continuam só na tabela recusas (004);
--   · escolhas_cookies: uma linha por sessão com a escolha no aviso de cookies (aceitou ou recusou);
--   · medicao_cota: o teto de gravações por dia (horário de Brasília). O limite por IP do garçom ainda não funciona
--     (P1-9): o teto é o que segura uma enxurrada de pedidos falsos. Passou do teto, o pedido é aceito e descartado,
--     e a conta fica nesta tabela;
--   · registrar_medicao: a porta pública nova do garçom (v8, POST /api/medicao). Só o papel anon executa;
--   · a leitura, sem dado pessoal: as funções funil_do_quiz_desde, aceite_dos_cookies_desde e
--     barreiras_do_contato_desde, e as visões funil_do_quiz, aceite_dos_cookies e barreiras_do_contato, que as chamam
--     desde o começo da medição. Deixam de fora as sessões da equipe. Só o Otávio lê, no SQL Editor (papel postgres):
--     ninguém de fora lê nem executa. A consulta pronta é dados/banco/ler-funil-do-quiz.sql;
--   · a lista de portas da tabela recusas ganha 'medicao', para as recusas da porta nova serem contadas como as outras.
-- O que NÃO muda: nenhuma linha que já existe; a gaveta eventos (o inicio_quiz, o fim_quiz e o clique continuam
-- iguais); registrar_fim_quiz, registrar_evento, registrar_recusa e leads_para_planilha; e o que a migração 005
-- (o envio ao Triad CRM) criou: esta migração não revoga nada em massa, só mexe nos objetos que ela mesma cria.
--
-- QUANDO RODAR: depois da 004 (e da 005, se ela já estiver no banco; a 006 não depende dela), ANTES de publicar o
-- garçom v8 e a página do quiz v17 (roteiro entregas/prototipo-funil-01/APLICAR-25.md). O garçom e a página de antes
-- continuam funcionando com o banco já migrado. Depois desta, rodar dados/banco/conferir.sql (v6): todas as linhas
-- true. NÃO rode a 004 de novo depois da 005: o passo 4 da 004 revoga tudo e tira as permissões do envio ao CRM.
--
-- COMO RODAR: colar este arquivo inteiro no editor SQL do Supabase (papel postgres, o padrão do editor) e clicar em
-- Run. Roda tudo numa transação só (begin ... commit): se qualquer passo falhar, nada muda. Pode rodar de novo sem
-- erro e dá o mesmo resultado.
--
-- SEGURO COM OS DADOS QUE JÁ EXISTEM: cria tabelas vazias (só a lista das etapas nasce com as 19 linhas), funções e
-- visões, e troca uma restrição da tabela recusas por outra que aceita uma porta a mais. Não tem DELETE, UPDATE de
-- dado, TRUNCATE nem DROP de tabela ou coluna. A trava dos eventos não é tocada.

begin;


-- ··························································································
-- 0. A migração 004 precisa estar no banco (a tabela recusas e registrar_recusa)
-- ··························································································
do $$
begin
  if pg_catalog.to_regclass('public.eventos') is null
     or pg_catalog.to_regclass('public.recusas') is null
     or pg_catalog.to_regprocedure('public.registrar_recusa(text, text)') is null then
    raise exception 'migração 004 não encontrada: rode antes dados/banco/migracoes/004-utm-na-abertura-e-recusas.sql';
  end if;
end;
$$;


-- ··························································································
-- 1. A lista fechada das etapas (a mesma da página do quiz v17 e do garçom v8)
-- O identificador vai igual ao banco e ao Google Analytics (quiz_etapa): minúsculas, sem acento, com sublinhado.
-- numeros e chute têm a mesma ordem: são as duas telas da pergunta 11 (quem lembra dos números e quem não lembra).
-- Os cinco relatórios da página contam como uma etapa só, relatorio.
-- ··························································································
create table if not exists public.etapas_do_quiz (
  etapa     text     not null,
  ordem     smallint not null,
  descricao text     not null,
  constraint etapas_do_quiz_chave primary key (etapa),
  constraint etapas_do_quiz_etapa_formato check (etapa ~ '^[a-z0-9_]{1,40}$'),
  constraint etapas_do_quiz_ordem_faixa check (ordem between 1 and 99)
);
comment on table public.etapas_do_quiz is
  'Lista fechada das etapas do quiz-01 (pedido 25). A abertura (ordem 0) não entra: é o inicio_quiz da gaveta eventos. Sem dado pessoal.';

insert into public.etapas_do_quiz (etapa, ordem, descricao) values
  ('nome',         1, 'Nome'),
  ('ramo',         2, 'Ramo'),
  ('faturamento',  3, 'Faturamento'),
  ('vendedores',   4, 'Vendedores'),
  ('quem_marca',   5, 'Quem marca a conversa'),
  ('valor_medio',  6, 'Valor médio da venda'),
  ('origem',       7, 'Origem dos leads'),
  ('crm',          8, 'CRM'),
  ('cargo',        9, 'Cargo'),
  ('lembra',      10, 'Lembra dos números?'),
  ('numeros',     11, 'Os cinco números (quem lembra)'),
  ('chute',       11, 'O chute (quem não lembra)'),
  ('causa',       12, 'Causa · primeiro contato'),
  ('causa2',      13, 'Causa · tentativas'),
  ('causa3',      14, 'Causa · lead sem contato'),
  ('contato',     15, 'Contato'),
  ('montando',    16, 'Montando o diagnóstico'),
  ('conversa',    17, 'Conversa gratuita (só quem se qualifica com alguma etapa abaixo da meta)'),
  ('relatorio',   18, 'Relatório (qualquer um dos cinco)')
on conflict on constraint etapas_do_quiz_chave
do update set ordem = excluded.ordem, descricao = excluded.descricao;


-- ··························································································
-- 2. As tabelas da medição (todas sem dado pessoal: o id_sessao é um código sorteado pela página)
-- ··························································································
create table if not exists public.etapas_vistas (
  id_sessao    text        not null,
  etapa        text        not null,
  ordem        smallint    not null,
  segundos     integer     not null,
  utm_source   text        not null default '',
  utm_campaign text        not null default '',
  utm_medium   text        not null default '',
  utm_content  text        not null default '',
  utm_term     text        not null default '',
  equipe       boolean     not null default false,
  gravado_em   timestamptz not null default pg_catalog.clock_timestamp(),
  constraint etapas_vistas_chave primary key (id_sessao, etapa),
  constraint etapas_vistas_etapa_lista foreign key (etapa) references public.etapas_do_quiz (etapa),
  constraint etapas_vistas_sessao_formato check (id_sessao ~ '^sessao-[a-z0-9-]{1,60}$'),
  constraint etapas_vistas_segundos_faixa check (segundos between 0 and 604800),
  constraint etapas_vistas_utm_formato check (
    utm_source ~ '^[a-z0-9_-]{0,100}$' and utm_campaign ~ '^[a-z0-9_-]{0,100}$' and utm_medium ~ '^[a-z0-9_-]{0,100}$'
    and utm_content ~ '^[a-z0-9_-]{0,100}$' and utm_term ~ '^[a-z0-9_-]{0,100}$')
);
create index if not exists etapas_vistas_por_data on public.etapas_vistas (gravado_em);
comment on table public.etapas_vistas is
  'Etapas do quiz vistas (pedido 25): uma linha por sessão e etapa, com a ordem, os segundos desde a abertura, as utm do inicio_quiz e a marca da equipe. Sem dado pessoal. Só registrar_medicao grava.';

create table if not exists public.barreiras_contato (
  id_barreira bigint      generated always as identity,
  id_sessao   text        not null,
  campo       text        not null,
  motivo      text        not null,
  equipe      boolean     not null default false,
  gravado_em  timestamptz not null default pg_catalog.clock_timestamp(),
  constraint barreiras_contato_chave primary key (id_barreira),
  constraint barreiras_contato_sessao_formato check (id_sessao ~ '^sessao-[a-z0-9-]{1,60}$'),
  constraint barreiras_contato_campo_lista check (campo in ('nome', 'email', 'telefone')),
  constraint barreiras_contato_motivo_lista check (motivo in ('vazio', 'curto', 'formato', 'incompleto'))
);
create index if not exists barreiras_contato_por_sessao on public.barreiras_contato (id_sessao);
comment on table public.barreiras_contato is
  'Barreiras do formulário de contato (pedido 25): um campo barrado numa tentativa de envio, com o motivo, nunca o valor. Até 30 por sessão. Sem dado pessoal. Só registrar_medicao grava.';

create table if not exists public.escolhas_cookies (
  id_sessao  text        not null,
  escolha    text        not null,
  equipe     boolean     not null default false,
  gravado_em timestamptz not null default pg_catalog.clock_timestamp(),
  constraint escolhas_cookies_chave primary key (id_sessao),
  constraint escolhas_cookies_sessao_formato check (id_sessao ~ '^sessao-[a-z0-9-]{1,60}$'),
  constraint escolhas_cookies_escolha_lista check (escolha in ('aceitou', 'recusou'))
);
comment on table public.escolhas_cookies is
  'Escolha no aviso de cookies (pedido 25): a primeira da sessão, aceitou ou recusou. Sem dado pessoal. Só registrar_medicao grava.';

create table if not exists public.medicao_cota (
  dia      date    not null,
  chamadas integer not null default 0,
  limite   integer not null,
  constraint medicao_cota_chave primary key (dia),
  constraint medicao_cota_numeros check (chamadas >= 0 and limite > 0)
);
comment on table public.medicao_cota is
  'Teto de gravações da medição por dia, no horário de Brasília (pedido 25). Passou do limite, o pedido é aceito e descartado; descartadas = chamadas menos limite. Só números.';


-- ··························································································
-- 3. A porta pública: registrar_medicao
-- O pacote é {"medicao": {...}}, com tipo etapa, barreira ou cookies. Fora do formato, recusa (22023), e o garçom
-- conta a recusa na tabela recusas. Dentro do formato, soma 1 na cota do dia; passou do teto, não grava (sem erro).
-- ··························································································
create or replace function public.registrar_medicao(pacote jsonb) returns void
language plpgsql
security definer
set search_path = ''
as $$
declare
  -- o teto do dia: umas 30 vezes o movimento de 03 e 04/12/2026 (145 aberturas em 30 horas, umas 6 chamadas por sessão)
  c_limite_do_dia      constant integer := 20000;
  -- barreiras por sessão: 10 tentativas com os três campos barrados
  c_barreiras_por_sessao constant integer := 30;
  m          jsonb := pacote -> 'medicao';
  v_tipo     text;
  v_sessao   text;
  v_equipe   boolean;
  v_ordem    smallint;
  v_segundos integer;
  v_utm      text[];
  v_chave    text;
  v_dia      date := (pg_catalog.now() at time zone 'America/Sao_Paulo')::date;
  v_chamadas integer;
  v_limite   integer;
begin
  if pacote is null or pg_catalog.jsonb_typeof(pacote) <> 'object'
     or m is null or pg_catalog.jsonb_typeof(m) <> 'object'
     or exists (select 1 from pg_catalog.jsonb_object_keys(pacote) k where k <> 'medicao') then
    raise exception 'pacote fora do formato' using errcode = '22023';
  end if;

  v_tipo := m ->> 'tipo';
  if v_tipo is null or v_tipo not in ('etapa', 'barreira', 'cookies') then
    raise exception 'tipo fora desta porta' using errcode = '22023';
  end if;

  if pg_catalog.jsonb_typeof(m -> 'id_sessao') is distinct from 'string'
     or (m ->> 'id_sessao') !~ '^sessao-[a-z0-9-]{1,60}$' then
    raise exception 'sessao fora do formato' using errcode = '22023';
  end if;
  v_sessao := m ->> 'id_sessao';

  if m ? 'equipe' and pg_catalog.jsonb_typeof(m -> 'equipe') <> 'boolean' then
    raise exception 'equipe fora do formato' using errcode = '22023';
  end if;
  v_equipe := coalesce((m ->> 'equipe')::boolean, false);

  if v_tipo = 'etapa' then
    if exists (select 1 from pg_catalog.jsonb_object_keys(m) k
                where k not in ('tipo', 'id_sessao', 'etapa', 'ordem', 'segundos', 'equipe',
                                'utm_source', 'utm_campaign', 'utm_medium', 'utm_content', 'utm_term')) then
      raise exception 'campo fora do formato' using errcode = '22023';
    end if;
    select e.ordem into v_ordem from public.etapas_do_quiz e where e.etapa = m ->> 'etapa';
    if v_ordem is null or pg_catalog.jsonb_typeof(m -> 'etapa') <> 'string' then
      raise exception 'etapa fora da lista' using errcode = '22023';
    end if;
    if pg_catalog.jsonb_typeof(m -> 'ordem') is distinct from 'number' or (m ->> 'ordem') !~ '^[0-9]{1,2}$'
       or (m ->> 'ordem')::smallint <> v_ordem then
      raise exception 'ordem diferente da lista' using errcode = '22023';
    end if;
    if pg_catalog.jsonb_typeof(m -> 'segundos') is distinct from 'number' or (m ->> 'segundos') !~ '^[0-9]{1,6}$'
       or (m ->> 'segundos')::integer > 604800 then
      raise exception 'segundos fora do formato' using errcode = '22023';
    end if;
    v_segundos := (m ->> 'segundos')::integer;
    -- as cinco utm: texto no formato, como vieram; fora dele, ausentes ou de outro tipo, vazias (nunca recusam)
    v_utm := array[]::text[];
    foreach v_chave in array array['utm_source', 'utm_campaign', 'utm_medium', 'utm_content', 'utm_term'] loop
      v_utm := v_utm || case when pg_catalog.jsonb_typeof(m -> v_chave) = 'string' and (m ->> v_chave) ~ '^[a-z0-9_-]{0,100}$'
                             then m ->> v_chave else '' end;
    end loop;
  elsif v_tipo = 'barreira' then
    if exists (select 1 from pg_catalog.jsonb_object_keys(m) k where k not in ('tipo', 'id_sessao', 'campo', 'motivo', 'equipe')) then
      raise exception 'campo fora do formato' using errcode = '22023';
    end if;
    if pg_catalog.jsonb_typeof(m -> 'campo') is distinct from 'string' or (m ->> 'campo') not in ('nome', 'email', 'telefone')
       or pg_catalog.jsonb_typeof(m -> 'motivo') is distinct from 'string' or (m ->> 'motivo') not in ('vazio', 'curto', 'formato', 'incompleto') then
      raise exception 'barreira fora da lista' using errcode = '22023';
    end if;
  else
    if exists (select 1 from pg_catalog.jsonb_object_keys(m) k where k not in ('tipo', 'id_sessao', 'escolha', 'equipe')) then
      raise exception 'campo fora do formato' using errcode = '22023';
    end if;
    if pg_catalog.jsonb_typeof(m -> 'escolha') is distinct from 'string' or (m ->> 'escolha') not in ('aceitou', 'recusou') then
      raise exception 'escolha fora da lista' using errcode = '22023';
    end if;
  end if;

  -- a cota do dia: o pedido no formato soma 1; passou do teto, é aceito e não grava
  insert into public.medicao_cota as c (dia, chamadas, limite) values (v_dia, 1, c_limite_do_dia)
  on conflict on constraint medicao_cota_chave do update set chamadas = c.chamadas + 1
  returning c.chamadas, c.limite into v_chamadas, v_limite;
  if v_chamadas > v_limite then
    return;
  end if;

  if v_tipo = 'etapa' then
    insert into public.etapas_vistas (id_sessao, etapa, ordem, segundos,
                                      utm_source, utm_campaign, utm_medium, utm_content, utm_term, equipe)
    values (v_sessao, m ->> 'etapa', v_ordem, v_segundos, v_utm[1], v_utm[2], v_utm[3], v_utm[4], v_utm[5], v_equipe)
    on conflict on constraint etapas_vistas_chave do nothing;
  elsif v_tipo = 'barreira' then
    if (select pg_catalog.count(*) from public.barreiras_contato b where b.id_sessao = v_sessao) < c_barreiras_por_sessao then
      insert into public.barreiras_contato (id_sessao, campo, motivo, equipe)
      values (v_sessao, m ->> 'campo', m ->> 'motivo', v_equipe);
    end if;
  else
    insert into public.escolhas_cookies (id_sessao, escolha, equipe)
    values (v_sessao, m ->> 'escolha', v_equipe)
    on conflict on constraint escolhas_cookies_chave do nothing;
  end if;
end;
$$;
comment on function public.registrar_medicao(jsonb) is
  'Porta pública do garçom v8 (pedido 25): grava a etapa vista, a barreira do contato ou a escolha dos cookies, sem dado pessoal, uma vez por sessão e etapa, com o teto do dia. Só o papel anon executa.';


-- ··························································································
-- 4. A recusa da porta nova também é contada (004, tabela recusas)
-- ··························································································
alter table public.recusas drop constraint if exists recusas_porta_lista;
alter table public.recusas add constraint recusas_porta_lista check (porta in ('fim-quiz', 'evento', 'medicao'));


-- ··························································································
-- 5. A leitura, sem dado pessoal (só o papel postgres, no SQL Editor)
-- O começo da medição é a primeira etapa gravada: antes dela, nenhuma sessão entra (senão as aberturas de antes da
-- página v17 pareceriam desistências na abertura). Ficam de fora as sessões com a marca equipe em qualquer linha.
-- ··························································································

-- 5.1 As sessões do quiz, uma linha cada: a origem (as utm do inicio_quiz; sem ele, as da primeira etapa) e a etapa
-- mais adiante a que a sessão chegou (a abertura, se nenhuma). Base das três leituras.
create or replace function public.sessoes_do_quiz_desde(desde timestamptz)
returns table (id_sessao text, utm_term text, utm_content text, ultima_ordem smallint, ultima_etapa text)
language sql
stable
set search_path = ''
as $$
  with
  corte as (
    select greatest(desde, coalesce((select pg_catalog.min(v.gravado_em) from public.etapas_vistas v),
                                               'infinity'::timestamptz)) as em
  ),
  equipe as (
    select v.id_sessao from public.etapas_vistas v where v.equipe
    union select b.id_sessao from public.barreiras_contato b where b.equipe
    union select k.id_sessao from public.escolhas_cookies k where k.equipe
  ),
  todas as (
    select e.id_sessao, e.utm_term, e.utm_content, e.gravado_em, 0 as fonte
      from public.eventos e, corte
     where e.tipo = 'inicio_quiz' and e.funil = 'funil-01' and e.id_sessao is not null and e.gravado_em >= corte.em
    union all
    select v.id_sessao, v.utm_term, v.utm_content, v.gravado_em, 1
      from public.etapas_vistas v, corte where v.gravado_em >= corte.em
    union all
    select k.id_sessao, '', '', k.gravado_em, 2
      from public.escolhas_cookies k, corte where k.gravado_em >= corte.em
    union all
    select b.id_sessao, '', '', b.gravado_em, 2
      from public.barreiras_contato b, corte where b.gravado_em >= corte.em
  ),
  origem as (
    select distinct on (t.id_sessao) t.id_sessao, t.utm_term, t.utm_content
      from todas t
     where not exists (select 1 from equipe q where q.id_sessao = t.id_sessao)
     order by t.id_sessao, t.fonte, t.gravado_em
  ),
  ultima as (
    select distinct on (v.id_sessao) v.id_sessao, v.ordem, v.etapa
      from public.etapas_vistas v
     order by v.id_sessao, v.ordem desc, v.gravado_em desc
  )
  select o.id_sessao, o.utm_term, o.utm_content, coalesce(u.ordem, 0::smallint), coalesce(u.etapa, 'abertura')
    from origem o left join ultima u on u.id_sessao = o.id_sessao
$$;

-- 5.2 O funil: por etapa, quantas sessões chegaram e quantas pararam nela (a etapa mais adiante da sessão), no total,
-- por utm_term e por utm_content. A abertura (ordem 0) conta todas as sessões.
create or replace function public.funil_do_quiz_desde(desde timestamptz)
returns table (quebra text, utm_term text, utm_content text, ordem smallint, etapa text, chegaram bigint, pararam bigint)
language sql
stable
set search_path = ''
as $$
  with
  s as (select * from public.sessoes_do_quiz_desde(desde)),
  vistas as (
    select s.id_sessao, 0::smallint as ordem, 'abertura'::text as etapa from s
    union all
    select v.id_sessao, v.ordem, v.etapa from public.etapas_vistas v join s on s.id_sessao = v.id_sessao
  )
  select case grouping(s.utm_term, s.utm_content) when 3 then 'total' when 1 then 'utm_term' else 'utm_content' end,
         case when grouping(s.utm_term) = 1 then '(todos)' when s.utm_term = '' then '(sem utm_term)' else s.utm_term end,
         case when grouping(s.utm_content) = 1 then '(todos)' when s.utm_content = '' then '(sem utm_content)' else s.utm_content end,
         x.ordem, x.etapa,
         pg_catalog.count(*),
         pg_catalog.count(*) filter (where s.ultima_etapa = x.etapa)
    from vistas x join s on s.id_sessao = x.id_sessao
   group by grouping sets ((x.ordem, x.etapa), (x.ordem, x.etapa, s.utm_term), (x.ordem, x.etapa, s.utm_content))
   order by 1, 2, 3, 4, 5
$$;

-- 5.3 O aceite dos cookies: das sessões, quantas aceitaram, recusaram ou não têm escolha registrada (quem já tinha
-- escolhido antes não vê o aviso; quem fecha a página sem escolher também não), e a taxa de aceite de quem escolheu.
create or replace function public.aceite_dos_cookies_desde(desde timestamptz)
returns table (escolha text, sessoes bigint, pct_de_quem_escolheu numeric, pct_das_sessoes numeric)
language sql
stable
set search_path = ''
as $$
  with
  s as (select * from public.sessoes_do_quiz_desde(desde)),
  c as (
    select coalesce(k.escolha, 'sem escolha registrada') as escolha
      from s left join public.escolhas_cookies k on k.id_sessao = s.id_sessao
  ),
  n as (
    select pg_catalog.count(*) as total, pg_catalog.count(*) filter (where c.escolha <> 'sem escolha registrada') as escolheram from c
  ),
  itens(escolha, posicao) as (values ('aceitou', 1), ('recusou', 2), ('sem escolha registrada', 3))
  select i.escolha,
         (select pg_catalog.count(*) from c where c.escolha = i.escolha),
         case when i.posicao < 3 and n.escolheram > 0
              then pg_catalog.round(100.0 * (select pg_catalog.count(*) from c where c.escolha = i.escolha) / n.escolheram, 1) end,
         case when n.total > 0
              then pg_catalog.round(100.0 * (select pg_catalog.count(*) from c where c.escolha = i.escolha) / n.total, 1) end
    from itens i, n
   order by i.posicao
$$;

-- 5.4 As barreiras do contato: por campo e motivo, quantas tentativas foram barradas, em quantas sessões, e quantas
-- dessas sessões pararam no contato (não chegaram ao montando). Com o total por campo e o total geral.
create or replace function public.barreiras_do_contato_desde(desde timestamptz)
returns table (campo text, motivo text, tentativas bigint, sessoes bigint, pararam_no_contato bigint)
language sql
stable
set search_path = ''
as $$
  with s as (select * from public.sessoes_do_quiz_desde(desde))
  select case when grouping(b.campo) = 1 then '(todos)' else b.campo end,
         case when grouping(b.motivo) = 1 then '(todos)' else b.motivo end,
         pg_catalog.count(*),
         pg_catalog.count(distinct b.id_sessao),
         pg_catalog.count(distinct b.id_sessao) filter (where s.ultima_etapa = 'contato')
    from public.barreiras_contato b join s on s.id_sessao = b.id_sessao
   group by grouping sets ((b.campo, b.motivo), (b.campo), ())
   order by grouping(b.campo), b.campo, grouping(b.motivo), b.motivo
$$;

-- 5.5 As visões: as mesmas leituras, desde o começo da medição. Com security_invoker: quem lê precisa poder ler as
-- tabelas (o papel postgres, dono delas); ninguém de fora tem SELECT (passo 6).
create or replace view public.funil_do_quiz with (security_invoker = true) as
  select f.quebra, f.utm_term, f.utm_content, f.ordem, f.etapa, f.chegaram, f.pararam
    from public.funil_do_quiz_desde('-infinity'::timestamptz) f
   order by f.quebra, f.utm_term, f.utm_content, f.ordem, f.etapa;
create or replace view public.aceite_dos_cookies with (security_invoker = true) as
  select a.escolha, a.sessoes, a.pct_de_quem_escolheu, a.pct_das_sessoes
    from public.aceite_dos_cookies_desde('-infinity'::timestamptz) a;
create or replace view public.barreiras_do_contato with (security_invoker = true) as
  select b.campo, b.motivo, b.tentativas, b.sessoes, b.pararam_no_contato
    from public.barreiras_do_contato_desde('-infinity'::timestamptz) b
   order by b.campo = '(todos)', b.campo, b.motivo = '(todos)', b.motivo;
comment on view public.funil_do_quiz is 'Funil do quiz por etapa (pedido 25), desde o começo da medição, sem a equipe. Sem dado pessoal.';
comment on view public.aceite_dos_cookies is 'Escolha no aviso de cookies por sessão do quiz (pedido 25), desde o começo da medição, sem a equipe. Sem dado pessoal.';
comment on view public.barreiras_do_contato is 'Barreiras do formulário de contato por campo e motivo (pedido 25), desde o começo da medição, sem a equipe. Sem dado pessoal.';


-- ··························································································
-- 6. Fechaduras, só nos objetos desta migração (#99, #100; nucleo/regras/seguranca.md, regra 2)
-- RLS ligada nas tabelas novas, sem política. Nada é revogado em massa: o que a 005 abriu para o envio ao CRM fica.
-- A única porta nova: a chave publicável (anon) executa registrar_medicao. Ninguém de fora lê tabela, visão ou função
-- de leitura desta migração.
-- ··························································································
alter table public.etapas_do_quiz    enable row level security;
alter table public.etapas_vistas     enable row level security;
alter table public.barreiras_contato enable row level security;
alter table public.escolhas_cookies  enable row level security;
alter table public.medicao_cota      enable row level security;

revoke all on table public.etapas_do_quiz, public.etapas_vistas, public.barreiras_contato,
                    public.escolhas_cookies, public.medicao_cota,
                    public.funil_do_quiz, public.aceite_dos_cookies, public.barreiras_do_contato
  from public, anon, authenticated, service_role;
revoke all on sequence public.barreiras_contato_id_barreira_seq from public, anon, authenticated, service_role;
revoke all on function public.registrar_medicao(jsonb),
                       public.sessoes_do_quiz_desde(timestamptz),
                       public.funil_do_quiz_desde(timestamptz),
                       public.aceite_dos_cookies_desde(timestamptz),
                       public.barreiras_do_contato_desde(timestamptz)
  from public, anon, authenticated, service_role;

grant execute on function public.registrar_medicao(jsonb) to anon;

commit;
