-- Migração 007 · todos os leads na planilha do SDR, desde 03/12/2026, 12h40 UTC (Postgres, no Supabase)
-- id: banco-migracao-007 · versao 2 · rascunho · otavio: pendente
-- depende_de: banco-migracao-003 v1, banco-migracao-006 v1, decisoes v18 (#132, #134), lead-score v4
-- desatualizado: true (banco-migracao-003 e banco-migracao-006 continuam marcadas; regra 11.1)
--
-- RASCUNHO. Sem dado pessoal. Ver dados/banco/README.md, "Versão 10".
--
-- PARA QUE SERVE: a decisão do Otávio de 05/12/2026 (base/decisoes.md, #134; prompts/27-todos-os-leads-na-planilha.md):
-- todo lead que terminar o quiz entra na planilha do SDR, qualificado ou não, de qualquer origem. A função
-- leads_para_planilha escolhia só as faixas a e b; esta migração faz uma versão nova dela (v6):
--   · desde o corte, 03/12/2026 às 12h40 UTC (09h40 em Brasília), entra o primeiro fim de quiz de cada pessoa, de
--     qualquer faixa, qualificado ou não, com ou sem utm;
--   · antes do corte, só as faixas a e b, como até a v5. Assim, nenhum lead anterior ao corte que ficou fora entra
--     agora, mesmo que o cursor da planilha seja zerado (pedido 27, item 2);
--   · o qualificado e a faixa de cada lead continuam nas colunas de sempre (lead_score_faixa e qualificado), para a
--     planilha mostrar e o SDR ordenar;
--   · o "respostas a confirmar" (valor da venda, vendedores, leads por mês e CRM) vai também para as faixas c e
--     eliminatorio, além da b (pedido 26, pergunta 3): o SDR confirma por telefone antes de marcar.
-- As colunas, a ordem, o cursor, a margem de 1 minuto, o teto de 200 e o aceite de WhatsApp continuam iguais. Quem
-- não aceitou o WhatsApp no quiz continua fora da planilha (o SDR não pode chamar sem o aceite; seguranca.md).
-- A versão 1 desta migração (pedido 26, 04/12/2026: entrava só o qualificado) nunca rodou no banco; esta a substitui.
-- O que NÃO muda: nenhuma linha que já existe; nenhuma outra função, tabela ou permissão (esta migração não revoga
-- nada em massa: só refaz as permissões da própria função, iguais às de antes); o envio ao Triad CRM (005), que já
-- leva o qualificado de cada fim de quiz; a medição das etapas (006).
--
-- QUANDO RODAR: depois da 006, como primeiro passo do roteiro entregas/prototipo-funil-01/APLICAR-27.md, e logo
-- depois colar o Codigo.gs novo na planilha. Entre os dois passos, o Codigo.gs de antes pula quem não é faixa a ou b;
-- a recuperação do roteiro (o cursor volta a 03/12, 12h40 UTC) traz esses leads de volta, sem duplicar.
-- Depois desta, rodar dados/banco/conferir.sql (v8): todas as linhas true ("23 de 23").
-- NÃO rode a 001, a 002 nem a 003 de novo depois desta: elas recriam a função da planilha numa versão antiga. Se
-- uma delas rodar, rode esta de novo logo depois.
--
-- COMO RODAR: colar este arquivo inteiro no editor SQL do Supabase (papel postgres, o padrão do editor) e clicar em
-- Run. Roda tudo numa transação só (begin ... commit): se qualquer passo falhar, nada muda. Pode rodar de novo sem
-- erro e dá o mesmo resultado.
--
-- SEGURO COM OS DADOS QUE JÁ EXISTEM: só refaz uma função (create or replace, com as mesmas colunas). Não tem
-- DELETE, UPDATE, TRUNCATE nem DROP. A trava dos eventos não é tocada.

begin;


-- ··························································································
-- 0. A migração 003 precisa estar no banco (a função da planilha v5, com qualificado na última coluna)
-- ··························································································
do $$
begin
  if pg_catalog.to_regprocedure('public.leads_para_planilha(timestamptz, uuid, integer)') is null
     or pg_catalog.pg_get_function_result('public.leads_para_planilha(timestamptz, uuid, integer)'::regprocedure)
        not like '%, qualificado boolean)' then
    raise exception 'migração 003 não encontrada: rode antes dados/banco/migracoes/003-origem-e-ids.sql';
  end if;
end;
$$;


-- ··························································································
-- 1. Leads para a planilha do SDR · porta privada do garçom (#100), versão 6
-- Igual à versão 5, da migração 003, com duas mudanças: quem entra (desde 03/12/2026, 12h40 UTC, todo fim de quiz;
-- antes, as faixas a e b) e o "respostas a confirmar" também nas faixas c e eliminatorio. As colunas não mudam, por
-- isso a função é refeita no lugar (create or replace), sem tirar.
-- ··························································································
create or replace function public.leads_para_planilha(
  apos_gravado_em  timestamptz default null,
  apos_id_pessoa   uuid        default null,
  quantos          integer     default 200
)
returns table (
  id_pessoa               uuid,
  nome                    text,
  telefone                text,
  email                   text,
  empresa                 text,
  consentimento_whatsapp  text,
  consentimento_email     text,
  lead_score_faixa        text,
  lead_score_nota         integer,
  respostas_a_confirmar   jsonb,
  entrou_em               timestamptz,
  tentativas_feitas       integer,
  clique_fim_quiz         text,
  estagio                 text,
  estado                  text,
  data_volta              date,
  cursor_gravado_em       timestamptz,
  respostas               jsonb,
  utm_source              text,
  utm_medium              text,
  utm_campaign            text,
  utm_content             text,
  utm_term                text,
  fbclid                  text,
  fbp                     text,
  fbc                     text,
  id_lead                 text,
  id_qualificado          text,
  qualificado             boolean
)
language plpgsql
stable
security definer
set search_path = ''
as $$
#variable_conflict use_column
declare
  v_limite integer := least(greatest(coalesce(quantos, 200), 1), 200);
begin
  -- o cursor vem inteiro ou não vem
  if (apos_gravado_em is null) <> (apos_id_pessoa is null) then
    raise exception 'cursor incompleto: mande gravado_em e id_pessoa juntos, ou nenhum dos dois'
      using errcode = '22023';
  end if;

  return query
  with entrada as (
    -- v6 (#134; pedido 27): o primeiro fim de quiz de cada pessoa. Desde o corte (03/12/2026, 12h40 UTC), qualquer
    -- fim de quiz, qualificado ou não, de qualquer faixa e origem. Antes do corte, só as faixas a e b, como até a v5:
    -- nenhum lead de antes do corte que ficou fora entra agora, nem com o cursor zerado
    select distinct on (ev.id_pessoa)
           ev.id_pessoa, ev.gravado_em,
           ev.lead_score_faixa, ev.lead_score_nota, ev.respostas,
           ev.utm_source, ev.utm_medium, ev.utm_campaign, ev.utm_content, ev.utm_term,
           ev.fbclid, ev.fbp, ev.fbc, ev.id_lead, ev.id_qualificado, ev.qualificado
      from public.eventos ev
     where ev.tipo = 'fim_quiz'
       and (ev.gravado_em >= timestamptz '2026-12-03 12:40:00+00'
            or ev.lead_score_faixa in ('a', 'b'))
     order by ev.id_pessoa, ev.gravado_em, ev.id_evento
  )
  select
    pe.id_pessoa,
    pe.nome,
    pe.telefone,
    pe.email,
    pe.empresa,
    pe.consentimento_whatsapp,
    pe.consentimento_email,
    en.lead_score_faixa,
    en.lead_score_nota,
    -- na faixa b e, desde a v6 (pedido 26, pergunta 3; #134), também na c e no eliminatorio, que o SDR confirma
    -- por telefone antes de marcar; só o que tem pergunta no quiz: valor da venda, vendedores (time) e o
    -- histórico, leads por mês e CRM (15.4)
    case when en.lead_score_faixa in ('b', 'c', 'eliminatorio') then
      pg_catalog.jsonb_strip_nulls(pg_catalog.jsonb_build_object(
        'valor-medio',   en.respostas -> 'valor-medio',
        'vendedores',    en.respostas -> 'vendedores',
        'leads-por-mes', (select n -> 'valor'
                            from pg_catalog.jsonb_array_elements(
                                   case when pg_catalog.jsonb_typeof(en.respostas -> 'numeros') = 'array'
                                        then en.respostas -> 'numeros' else '[]'::jsonb end) n
                           where n ->> 'linha' = 'Leads por mês'
                           limit 1),
        'crm',           en.respostas -> 'crm'))
    end,
    en.gravado_em,                                       -- entrou_em: relógio do servidor (15.3; 21.7; 21.16)
    (select pg_catalog.count(*)::integer
       from public.eventos c
      where c.id_pessoa = pe.id_pessoa and c.tipo = 'contato_sdr'),   -- tentativas_feitas (15.3; 21.7)
    -- o último clique da pessoa no fim do quiz (18.4)
    (select k.clique_fim_quiz from public.eventos k
      where k.id_pessoa = pe.id_pessoa and k.tipo = 'interesse_pos_relatorio'
      order by k.ocorrido_em desc, k.gravado_em desc, k.id_evento desc limit 1),
    -- estágio, estado e data_volta atuais: o último valor preenchido nos eventos da pessoa (21.9)
    (select s.estagio from public.eventos s
      where s.id_pessoa = pe.id_pessoa and s.estagio is not null
      order by s.ocorrido_em desc, s.gravado_em desc, s.id_evento desc limit 1),
    (select s.estado from public.eventos s
      where s.id_pessoa = pe.id_pessoa and s.estado is not null
      order by s.ocorrido_em desc, s.gravado_em desc, s.id_evento desc limit 1),
    (select s.data_volta from public.eventos s
      where s.id_pessoa = pe.id_pessoa and s.estado is not null
      order by s.ocorrido_em desc, s.gravado_em desc, s.id_evento desc limit 1),
    en.gravado_em,                                       -- cursor_gravado_em
    en.respostas,                                        -- respostas: as completas, do mesmo fim de quiz (v4)
    -- v5 (#121): a origem e os ids, do mesmo fim de quiz
    en.utm_source, en.utm_medium, en.utm_campaign, en.utm_content, en.utm_term,
    en.fbclid, en.fbp, en.fbc, en.id_lead, en.id_qualificado, en.qualificado
  from entrada en
  join public.pessoas pe on pe.id_pessoa = en.id_pessoa
  where pe.consentimento_retirado_em is null
    and pe.consentimento_whatsapp = 'sim'
    and en.gravado_em < pg_catalog.now() - interval '1 minute'
    and (apos_gravado_em is null
         or (en.gravado_em, en.id_pessoa) > (apos_gravado_em, apos_id_pessoa))
  order by en.gravado_em, en.id_pessoa
  limit v_limite;
end;
$$;
comment on function public.leads_para_planilha(timestamptz, uuid, integer) is
  'Porta privada do garçom (#100), v6 (migração 007 v2; #134). Até 200 leads para a planilha do SDR, depois do cursor: o primeiro fim de quiz de cada pessoa, de qualquer faixa, qualificado ou não, desde 03/12/2026 às 12h40 UTC (antes disso, só as faixas a e b), com o que o SDR confirma nas faixas b, c e eliminatorio, o clique no fim do quiz, as respostas completas do quiz e, no fim, a origem e os ids do lead (#121). Só o papel service_role executa.';


-- ··························································································
-- 2. Fechadura, só nesta função (#99, #100; nucleo/regras/seguranca.md, regra 2)
-- A mesma de sempre: só a chave secreta (service_role) executa. O create or replace já mantém as permissões; refeitas
-- aqui para a migração dar o mesmo resultado em qualquer banco.
-- ··························································································
revoke all on function public.leads_para_planilha(timestamptz, uuid, integer) from public, anon, authenticated, service_role;
grant execute on function public.leads_para_planilha(timestamptz, uuid, integer) to service_role;

commit;
