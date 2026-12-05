---
id: prototipo-funil-01-aplicar-26
versao: 2
status: rascunho
aprovado_por:
  otavio: pendente
depende_de:
  - id: decisoes
    versao: 17
  - id: lead-score
    versao: 4
  - id: banco-migracao-007
    versao: 1
  - id: banco-conferir
    versao: 7
  - id: planilha-sdr-funil-01
    versao: 6
  - id: quiz-01-pagina
    versao: 18
  - id: ensaio-prototipo-funil-01
    versao: 19
  - id: prototipo-funil-01
    versao: 25
desatualizado: true
---

# APLICAR-26 · o novo critério de lead qualificado, sem tirar o quiz do ar

**Versão 2 (05/12/2026, pedido 27). Não use este roteiro.** O Otávio pediu para juntar os pedidos 26 e 27 numa publicação só, com um APLICAR único: entregas/prototipo-funil-01/APLICAR-27.md substitui este. Nada daqui foi aplicado; a migração 007 passou para a v2, o conferir.sql para a v8, o Codigo.gs para a v7 e a página do quiz para a v19. Este arquivo fica como registro do pedido 26, sem outra mudança.

Roteiro para levar ao ar o pedido 26 (prompts/26-criterio-de-lead-qualificado.md): lead qualificado passa a ser quem fatura a partir de R$ 50 mil por mês e tem pelo menos um vendedor (decisão do Otávio de 04/12/2026, base/decisoes.md, #132, pendente do Júnior e do Euclides). O lead score continua calculado e gravado, só não decide.

Três peças sobem, **nesta ordem**: **o banco** (migração 007) e **a planilha do SDR** (Codigo.gs v6), na parte A; depois **a página do quiz** (v18), na parte B. A ordem importa: o Codigo.gs v5 só aceita as faixas a e b e passaria o cursor por cima de uma faixa c qualificada, que ficaria fora da fila para sempre. Com a página de hoje (v17) no ar, a 007 e o Codigo.gs v6 não mudam nada: o qualificado dela é exatamente a faixa a ou b.

**Leads antigos não são recalculados.** A regra vale da publicação da v18 em diante. A hora exata da publicação vai para o log.md (B2), porque o painel marca a quebra de série a partir dela.

**Nenhum lead de teste no quiz publicado:** o envio ao Triad CRM está ligado. A conferência no ar (B3) é como aparelho da equipe, com o envio do contato segurado no próprio navegador: nada chega ao garçom, ao banco nem ao CRM.

## O que já foi feito (o Claude, 04/12/2026)

- **As decisões:** #132 (o critério novo, do Otávio; decidida, correção do Otávio de 05/12/2026: não fica pendente do Júnior nem do Euclides) e #133 (o Web Analytics da Cloudflare fica ligado; a política não muda). A base subiu: decisoes v17, ficha-de-fatos v10 (criterio-de-qualificacao), lacunas v10 (conflito-16 resolvido pelo lado 1; conflito-01 e lacuna-12 resolvidos em parte), lead-score v4.
- **O código**, no branch claude/jolly-bell-mgxgt8: a migração 007 e o conferir.sql v7; o Codigo.gs v6; a página do quiz v18 (`CRITERIO_DO_FIM = 'junior'` e a nota do "Tenho interesse" fixa na frase de antes).
- **Os testes:** migração 230 de 230; planilha 71 de 71; garçom 569 de 569 (não mudou); quiz 960 de 960; e o ensaio de ponta a ponta v19, com os dois leads de teste do pedido (números na resposta do pedido 26 e no log.md).
- **O que está no ar** hoje: a **d7e6f3af-99db-4f00-b7fa-1e89e39d96e0** (APLICAR-25, 04/12/2026, 20h12), com o quiz v17. **É a versão de volta** deste roteiro.

## O que muda no ar e o que não muda

| Peça | Muda? |
|---|---|
| O banco (Supabase) | **Sim, antes de tudo:** a migração 007 (A1). Só troca a função leads_para_planilha: entra na fila quem tem `qualificado` verdadeiro; os fins de quiz de antes de 18/11/2026, sem o campo, continuam pelas faixas a e b. As respostas a confirmar passam a vir nas faixas b, c e eliminatorio. Nenhuma tabela, coluna, linha nem permissão muda. |
| A planilha do SDR | **Sim:** Codigo.gs v6 (A2). Aceita o que o banco manda pelo qualificado. Abas, colunas, gatilho e propriedades iguais. |
| A página do quiz (/analise/) | **Sim:** v18 (parte B). Muda só quem é qualificado. Seguem sozinhos: o qualificado e o id_qualificado do pacote, o quiz_qualificado no dataLayer (e, pelo GTM, o LeadQualificado da Meta), a tela do fim (a conversa gratuita) e o que vai ao Triad CRM. Perguntas, pontuação, relatório e textos das telas iguais. |
| O garçom (/api/) | Não (v8). |
| A landing (/) e a política | Não. A política v11 fica como está (#133). |
| O Google Tag Manager e o Google Analytics | Não. O evento quiz_qualificado e o parâmetro dele são os mesmos; muda só quem o dispara. |
| O Triad CRM | O envio não muda; o campo `qualificado` passa a vir verdadeiro também na faixa c e no eliminatório só pelo valor médio (A3). |

---

# Parte A · O que você faz (Supabase, planilha e Triad CRM)

## A1 · A migração 007 e a conferência (você, 5 min)

**Por quê.** Ensina o banco a mandar à planilha quem é qualificado, e não só as faixas a e b. Pode rodar a qualquer hora antes da parte B: o que está no ar hoje continua igual.

**Faça:**

1. No navegador, entre em supabase.com com sistemadevendassafra@gmail.com, abra o projeto **sistema-de-vendas-safra** e o **SQL Editor**.
2. **New query**. Cole o SQL inteiro da migração 007 que o Claude mandou no chat (é o arquivo `dados/banco/migracoes/007-planilha-pelo-qualificado.sql` do branch claude/jolly-bell-mgxgt8) e clique em **Run**. Se aparecer o aviso de operação destrutiva ("Potential issue detected"), confirme com **Run this query**: é por causa do `revoke` do fim; nenhuma tabela, coluna ou linha é apagada.
3. **New query** de novo. Cole o conferir.sql v7 inteiro que o Claude mandou no chat (`dados/banco/conferir.sql` do mesmo branch) e clique em **Run**.

**Deu certo se:** a migração termina com "Success. No rows returned" e o conferir.sql mostra, na última linha, **true** e **23 de 23**. As duas linhas novas têm de sair assim:

| n | conferencia | encontrado | ok |
|---|---|---|---|
| 17 | valores novos nas listas | interesse_pos_relatorio nos tipos, interesse_pos_relatorio em quem grava, nutricao nos estados, iasv e essencial no produto | true |
| 23 | quem entra na planilha (migração 007) | leads_para_planilha pelo qualificado, respostas a confirmar nas faixas b, c e eliminatorio | true |
| 99 | tudo certo | 23 de 23 | true |

A linha 6 continua como no APLICAR-25: funcao leads_para_planilha, funcao safra_crm_claim, funcao safra_crm_finish.

**Antes e depois.** Se rodar o conferir.sql v7 antes da 007, ele dá **22 de 23**, só com a linha 23 em false (o encontrado diz "pelas faixas a e b (v5 ou antes)"). Depois da 007, 23 de 23.

**Se der errado:**
- A migração roda numa transação só: se der erro, nada mudou. Copie a mensagem em vermelho para o Claude. "migração 003 não encontrada" quer dizer que o banco não é o que o repositório registra: pare e avise.
- Se o conferir.sql der menos de 23, traga ao Claude o número das linhas com false e o encontrado delas.
- **Não rode de novo a 001, a 002 nem a 003:** cada uma refaz a função da planilha do jeito dela. A 007 pode rodar de novo sem mal nenhum.

## A2 · O Codigo.gs v6 na planilha (você, 3 min)

**Por quê.** O Codigo.gs v5 confere a faixa de novo e só aceita a e b. O v6 aceita o que o banco manda pelo qualificado.

**Faça:**

1. Abra a planilha do SDR no Drive do Safra, menu **Extensões, Apps Script**.
2. No arquivo de código, apague tudo, cole o `entregas/planilha-sdr-funil-01/Codigo.gs` inteiro (v6, do mesmo branch; no GitHub, abra o arquivo no branch e use **Copy raw file**) e salve.
3. **Não rode `instalar`.** Para conferir sem esperar o gatilho, escolha `buscarLeadsNovos` e clique em **Executar**.

**Deu certo se:** "Execução concluída", e em **Execuções** a linha `[planilha] busca: ...` sem erro. A fila não muda: com o quiz v17 no ar, ninguém novo passa a entrar.

**Se der errado:** traga ao Claude só a mensagem do registro (ela não tem dado pessoal). O Codigo.gs v5 pode voltar colado do mesmo jeito (main, entregas/planilha-sdr-funil-01/Codigo.gs).

## A3 · As automações do Triad CRM (você, 5 min)

**Por quê.** O banco manda ao Triad CRM, em cada fim de quiz, o `qualificado`, a `faixa` e o `score` (migração 005). Depois da v18, `qualificado` passa a vir verdadeiro também na faixa c e no eliminatório só pelo valor médio. As automações do CRM não estão no repositório (pergunta 5 do pedido 26).

**Faça:** no Triad CRM, confira se alguma automação (etapa do funil, etiqueta, distribuição, mensagem) usa o campo `qualificado`, `faixa` ou `score`.

**Deu certo se:** nenhuma usa a faixa ou o score para decidir o que o qualificado já decide; ou, se usar, você ajusta lá para seguir o `qualificado`.

**Depois:** diga no chat "A ok, 23 de 23", com uma frase sobre o Triad CRM. A parte B só começa depois disso.

---

# Parte B · O que o Claude publica

## B1 · O que precisa existir antes (o Claude confere, 2 min)

1. A parte A dita por você no chat, com 23 de 23.
2. O que sobe é o commit do pull request do pedido 26. Entre ele e o que está no ar (a main, ee49dfb), nas pastas do site (entregas/garcom, entregas/quizzes/quiz-01/pagina, entregas/prototipo-funil-01, entregas/documentos, entregas/landings, base/ficha-de-fatos.md), só a página do quiz, o medicao.json (registro, o código não lê a parte que mudou), a ficha de fatos (o critério, que a página não lê) e os roteiros e READMEs.
3. A chave na variável **CLOUDFLARE_API_TOKEN** e nenhum segredo de rede de api.cloudflare.com. O Claude confere sem mostrar o valor: uma chave falsa é recusada pela Cloudflare e a da variável é aceita.
4. `wrangler deployments list --config entregas/prototipo-funil-01/wrangler.toml`: a versão no ar ainda é a **d7e6f3af-99db-4f00-b7fa-1e89e39d96e0**. Se for outra, o Claude **para e pergunta**.

## B2 · A publicação (o Claude, 5 min)

**Por que o quiz não sai do ar.** O garçom e as páginas são um Worker só, e o `wrangler deploy` troca a versão de uma vez, sem janela fora do ar. Quem estiver no meio do quiz continua na v17 que carregou, com o critério de antes; quem abre depois recebe a v18.

**Faça (o Claude, na ordem):** `node entregas/prototipo-funil-01/montar-site.mjs` e depois `wrangler deploy --config entregas/prototipo-funil-01/wrangler.toml`, com `WRANGLER_SEND_METRICS=false` e o wrangler do repositório (4.171.0). Anota o **Version ID novo** e a **hora exata** em que o deploy terminou (Brasília e UTC, com os segundos): é a hora da quebra de série.

**Deu certo se:** só /analise/ é enviado (o resto já está no ar), a saída mostra o Current Version ID novo, os três limitadores de sempre, SAFRA_CRM_ENABLED como antes e os dois endereços.

**Se der errado:** qualquer erro antes do fim não muda nada no ar. O Claude para e traz a mensagem.

## B3 · A conferência do Claude no ar (o Claude, 10 min)

Sem mandar contato. No navegador sem tela, como aparelho da equipe (o cookie svs_equipe=1), sem escolher nada no aviso de cookies (nada do Google nem da Meta carrega), e com o envio do contato e do clique (/api/fim-quiz e /api/evento) **segurados no próprio navegador**, respondidos ali mesmo: nada sai para o garçom, o banco ou o Triad CRM. Só as etapas vão ao banco, marcadas como da equipe (e ficam fora da leitura do funil).

1. https://svsafra.gotriad.com.br/analise/ diz `versao: 18` no comentário do cabeçalho e tem `CRITERIO_DO_FIM = 'junior'`.
2. Em 375, com utm_content=aplicar-26, responde como **faixa c que passa no corte do Júnior** (faturamento de R$ 50 mil a R$ 150 mil, 1 vendedor) até o contato, preenche um contato de mentira e envia: o envio é segurado no navegador e respondido com 201. A página tem de mostrar **a conversa gratuita**, o pacote segurado tem de ter `qualificado: true`, `id_qualificado` e `lead_score_faixa: "c"`, e o dataLayer, `quiz_qualificado`.
3. Em 1440, o mesmo com **faturamento abaixo de R$ 50 mil**: o relatório de não qualificado, `qualificado: false`, sem `id_qualificado` e sem `quiz_qualificado`.
4. Nenhum pedido a /api/fim-quiz nem a /api/evento saiu do navegador.
5. Registra o Version ID novo, a hora e a versão de volta (README do protótipo, conexoes.md, log.md e index.md) e diz no chat: "B ok, pode conferir".

**Se algo der errado:** o Claude volta à d7e6f3af ("Como voltar atrás") e avisa você.

---

# Parte C · O que você confere

## C1 · Os primeiros fins de quiz depois da hora (você, só leitura, 2 min)

Quando chegarem os primeiros leads de verdade, no SQL Editor. O Claude manda a consulta no chat já com a hora de B2 (em UTC) no lugar da data abaixo:

```
select lead_score_faixa as faixa, qualificado, count(*) as fins_de_quiz
from public.eventos
where tipo = 'fim_quiz' and gravado_em >= timestamptz '2026-12-04 00:00:00+00'
group by 1, 2
order by 1, 2;
```

Só números, sem dado pessoal. **Deu certo se:** a faixa c e o eliminatório podem aparecer com `qualificado` true; um eliminatório com `qualificado` true é sempre do valor médio. Na planilha, a faixa c qualificada entra na fila com as respostas a confirmar preenchidas. Poucos leads não dizem nada sobre a taxa de qualificação (CLAUDE.md, aprendizados/, amostra mínima).

---

## Como voltar atrás

**A página de antes (o Claude, 2 min).** `wrangler rollback d7e6f3af-99db-4f00-b7fa-1e89e39d96e0 --config entregas/prototipo-funil-01/wrangler.toml`, com a chave da variável CLOUDFLARE_API_TOKEN. Volta o quiz v17, com o critério mais restritivo; o garçom e o resto não mudam. **A 007 e o Codigo.gs v6 podem ficar:** com a v17, o qualificado é exatamente a faixa a ou b. Os fins de quiz gravados com a v18 entre a publicação e a volta ficam como foram gravados (não se recalcula nada), e a hora da volta também vai para o log.md.

**Deu certo se:** /analise/ volta a dizer `versao: 17` e `wrangler deployments list` mostra a d7e6f3af com 100% do tráfego.

**Desfazer a 007 no banco** não é preciso para voltar o site. Se um dia for preciso, rodar de novo a migração 003 traz a função de antes (só com pedido seu; depois dela, o conferir.sql v7 avisa na linha 23).

---

## Fontes

- prompts/26-criterio-de-lead-qualificado.md (o pedido) e prompts/26-criterio-de-lead-qualificado-resposta.md (a lista, os itens 2 e 3, a parte 2 e as perguntas).
- base/decisoes.md v17 (#132, #133); base/ficha-de-fatos.md v10 (criterio-de-qualificacao); base/lead-score.md v4; base/lacunas.md v10.
- dados/banco/migracoes/007-planilha-pelo-qualificado.sql; dados/banco/conferir.sql v7; dados/banco/README.md v9.
- entregas/planilha-sdr-funil-01/Codigo.gs e README.md v6; entregas/quizzes/quiz-01/pagina/index.html e README.md v18; nucleo/ferramentas/ensaio/ensaio.mjs v19.
- entregas/prototipo-funil-01/APLICAR-25.md v8 (o jeito de publicar e a volta, que este roteiro repete).
- Versão 1 (04/12/2026): o roteiro, antes da parte A.
