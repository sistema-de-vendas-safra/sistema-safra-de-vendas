-- Leitura do funil do quiz-01: as etapas, o aceite dos cookies e as barreiras do contato (Postgres, no Supabase)
-- id: banco-ler-funil-do-quiz · versao 1 · rascunho · otavio: pendente
-- depende_de: banco-migracao-006 v1
-- desatualizado: false
--
-- A consulta pronta do pedido 25 (prompts/25-etapas-do-quiz.md, item 4). SÓ LEITURA: nada aqui grava, muda ou apaga.
-- Sem dado pessoal: só contagens, etapas, campos, motivos e as utm dos anúncios. Pode rodar quantas vezes quiser.
--
-- COMO USAR: colar este arquivo inteiro no editor SQL do Supabase (papel postgres, o padrão do editor) e clicar em Run.
-- É uma consulta só, porque o editor mostra só o resultado da última. A data de começo está numa linha só, logo abaixo
-- (desde): para outro período, troque só ela. As três tabelas saem juntas, uma depois da outra, pela coluna tabela:
--   0 · periodo    de quando a leitura vale de fato, quantas aberturas ficaram de fora por serem de antes da medição por
--                  etapa, quantas sessões da equipe ficaram de fora e quantas chamadas a cota do dia descartou
--   1 · funil      por etapa (ordem e item), quantas sessões chegaram (sessoes) e quantas pararam nela (pararam_aqui), e
--                  quanto isso é das aberturas da mesma quebra (pct). quebra = total, utm_term ou utm_content
--   2 · cookies    das sessões, quantas aceitaram, recusaram ou não têm escolha registrada, e a taxa de aceite de quem
--                  escolheu
--   3 · barreiras  por campo e motivo, quantas tentativas de envio o formulário barrou, em quantas sessões, quantas dessas
--                  pararam no contato, e quanto isso é de quem chegou ao contato
-- Ler o funil: a abertura (ordem 0) é o inicio_quiz; da ordem 1 em diante, as telas vistas (lista em
-- dados/banco/README.md, "As etapas do quiz"). numeros e chute têm a mesma ordem (11): cada pessoa vê uma das duas.
-- A conversa (17) só aparece para quem se qualifica com alguma etapa abaixo da meta: os outros vão do montando (16)
-- direto ao relatório (18). pararam_aqui no relatório são os que chegaram ao fim.
--
-- O COMEÇO DA MEDIÇÃO: as etapas só existem desde a página do quiz v17 no ar. A leitura começa na data pedida ou na
-- primeira etapa gravada, a que for mais tarde: antes disso, toda abertura pareceria uma desistência na abertura.
-- Ficam de fora as sessões de aparelhos da equipe (a marca equipe, do cookie svs_equipe=1, em qualquer linha).

with
desde as (select timestamptz '2026-12-03 12:40:00+00' as em),

-- a partir daqui, nada a trocar
medicao as (select pg_catalog.min(v.gravado_em) as inicio from public.etapas_vistas v),
corte as (select d.em as pedido, m.inicio, greatest(d.em, coalesce(m.inicio, 'infinity'::timestamptz)) as em from desde d, medicao m),
funil as (select f.* from public.funil_do_quiz_desde((select d.em from desde d)) f),
aberturas as (select f.quebra, f.utm_term, f.utm_content, f.chegaram as n from funil f where f.ordem = 0),
contato as (select coalesce(pg_catalog.sum(f.chegaram), 0) as n from funil f where f.quebra = 'total' and f.etapa = 'contato'),
cookies as (select a.* from public.aceite_dos_cookies_desde((select d.em from desde d)) a),
barreiras as (select b.*, pg_catalog.row_number() over () as posicao from public.barreiras_do_contato_desde((select d.em from desde d)) b),
fora as (
  select pg_catalog.count(distinct e.id_sessao) as n
    from public.eventos e, corte c
   where e.tipo = 'inicio_quiz' and e.funil = 'funil-01' and e.gravado_em >= c.pedido and e.gravado_em < c.em
     and not exists (select 1 from public.etapas_vistas v where v.id_sessao = e.id_sessao and v.gravado_em >= c.em)
),
equipe as (
  select pg_catalog.count(distinct x.id_sessao) as n
    from (select v.id_sessao from public.etapas_vistas v, corte c where v.equipe and v.gravado_em >= c.em
          union select b.id_sessao from public.barreiras_contato b, corte c where b.equipe and b.gravado_em >= c.em
          union select k.id_sessao from public.escolhas_cookies k, corte c where k.equipe and k.gravado_em >= c.em) x
),
cota as (
  select coalesce(pg_catalog.sum(greatest(q.chamadas - q.limite, 0)), 0) as n
    from public.medicao_cota q, desde d
   where q.dia >= (d.em at time zone 'America/Sao_Paulo')::date
)

select '0 · periodo' as tabela, 'total' as quebra, '(todos)' as utm_term, '(todos)' as utm_content, 1 as ordem,
       'leitura desde ' || case when c.em = 'infinity'::timestamptz then 'nunca: ainda não há etapa gravada'
                                else pg_catalog.to_char(c.em at time zone 'UTC', 'YYYY-MM-DD HH24:MI') || ' UTC' end
         || ' (pedido: ' || pg_catalog.to_char(c.pedido at time zone 'UTC', 'YYYY-MM-DD HH24:MI') || ' UTC; primeira etapa gravada: '
         || coalesce(pg_catalog.to_char(c.inicio at time zone 'UTC', 'YYYY-MM-DD HH24:MI') || ' UTC', 'nenhuma') || ')' as item,
       null::bigint as sessoes, null::bigint as pararam_aqui, null::bigint as tentativas, null::numeric as pct, null::text as pct_de
  from corte c
union all
select '0 · periodo', 'total', '(todos)', '(todos)', 2, 'aberturas do quiz de antes da medição por etapa (fora da leitura)',
       f.n, null, null, null, null from fora f
union all
select '0 · periodo', 'total', '(todos)', '(todos)', 3, 'sessões de aparelhos da equipe (fora da leitura)',
       e.n, null, null, null, null from equipe e
union all
select '0 · periodo', 'total', '(todos)', '(todos)', 4, 'chamadas da medição descartadas pela cota do dia',
       null, null, q.n, null, null from cota q

union all
select '1 · funil', f.quebra, f.utm_term, f.utm_content, f.ordem, f.etapa,
       f.chegaram, f.pararam, null,
       case when a.n > 0 then pg_catalog.round(100.0 * f.chegaram / a.n, 1) end, 'das aberturas'
  from funil f join aberturas a on a.quebra = f.quebra and a.utm_term = f.utm_term and a.utm_content = f.utm_content

union all
select '2 · cookies', 'total', '(todos)', '(todos)',
       case k.escolha when 'aceitou' then 1 when 'recusou' then 2 else 3 end, k.escolha,
       k.sessoes, null, null, k.pct_das_sessoes, 'das aberturas'
  from cookies k
union all
select '2 · cookies', 'total', '(todos)', '(todos)', 4, 'taxa de aceite',
       k.sessoes, null, null, k.pct_de_quem_escolheu, 'de quem escolheu'
  from cookies k where k.escolha = 'aceitou'

union all
select '3 · barreiras', 'total', '(todos)', '(todos)', b.posicao::integer, b.campo || ' · ' || b.motivo,
       b.sessoes, b.pararam_no_contato, b.tentativas,
       case when n.n > 0 then pg_catalog.round(100.0 * b.sessoes / n.n, 1) end, 'de quem chegou ao contato'
  from barreiras b, contato n

order by tabela, quebra, utm_term, utm_content, ordem, item;
