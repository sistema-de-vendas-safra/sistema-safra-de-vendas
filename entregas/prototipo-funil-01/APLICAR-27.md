---
id: prototipo-funil-01-aplicar-27
versao: 2
status: rascunho
aprovado_por:
  otavio: pendente
depende_de:
  - id: decisoes
    versao: 19
  - id: lead-score
    versao: 7
  - id: ficha-de-fatos
    versao: 11
  - id: banco-migracao-007
    versao: 2
  - id: banco-conferir
    versao: 8
  - id: planilha-sdr-funil-01
    versao: 7
  - id: quiz-01-pagina
    versao: 19
  - id: ensaio-prototipo-funil-01
    versao: 20
  - id: prototipo-funil-01
    versao: 26
desatualizado: true
---

# APLICAR-27 · todos os leads na planilha, a conversa para todo mundo e o critério novo, numa publicação só

Roteiro único para levar ao ar o pedido 26 e o pedido 27 juntos (prompts/26-criterio-de-lead-qualificado.md e prompts/27-todos-os-leads-na-planilha.md), com uma parte A só. **Substitui o APLICAR-26**, que nunca foi aplicado.

**Versão 2 (05/12/2026): as partes A e B feitas.** A parte A pelo Otávio, depois das 19h30: a 007 v2 e o conferir.sql v8, 23 de 23; o Codigo.gs v7 e o `atualizarPedido27` às 19h52, com a coluna U, "qualificado"; o A3 respondido pelo Claude (o Otávio não tem acesso ao Triad CRM: nenhum campo entra nem sai, só o valor de `qualificado` muda; a conferência das automações virou pendência, log.md). **Publicado em 05/12/2026, às 19h56min03s em Brasília (22h56min03s UTC): a f3410d86-dc05-4adb-9463-dc03351b6eaf**, conferida no ar como aparelho da equipe, sem envio de contato (B3, das 19h57 às 19h59). A versão de volta é a d7e6f3af. Falta a parte C, do Otávio. O que foi visto em cada passo está no log.md, entrada de 05/12/2026, publicação do APLICAR-27.

O que vai ao ar, pelas decisões do Otávio (base/decisoes.md, #132 de 04/12/2026 e #134 de 05/12/2026, as duas decididas por ele, sem pendência do Júnior nem do Euclides):

- **Critério de qualificado (#132):** é qualificado quem fatura a partir de R$ 50 mil por mês e tem pelo menos um vendedor. O lead score continua calculado e gravado, só não decide. Seguem a regra nova: o qualificado do pacote, o quiz_qualificado do dataLayer (e, pelo GTM, o LeadQualificado da Meta) e o que vai ao Triad CRM.
- **Todos os leads na planilha (#134):** todo lead que termina o quiz entra na planilha do SDR, qualificado ou não, de qualquer origem, com a coluna "qualificado" (sim ou não) na coluna U da fila. O aviso no WhatsApp sai para todo lead novo, com "Qualificado: sim" ou "Qualificado: não" na primeira linha. Os leads de teste continuam entrando, marcados com [TESTE] no aviso. Quem não aceitou o WhatsApp no quiz continua fora.
- **Os que ficaram de fora:** os leads reais gravados desde 03/12/2026, 12h40 UTC (9h40 em Brasília), que não estão na planilha, entram numa recuperação, com uma mensagem só no WhatsApp, com o total. Ficam fora os de teste e os anteriores a essa hora. Quem já está na planilha não duplica (a busca pula quem já tem o id_pessoa na aba).
- **A conversa para todo mundo (#134, opção b):** depois das respostas, todos veem a conversa gratuita. O qualificado vê o texto de hoje. Quem não se qualificou vê "Quer conversar com o meu time sobre o seu diagnóstico? É gratuito, e a gente olha com você por onde começar com o que você já tem." e, no "Sim", "Fechou, [nome]. Alguém do meu time chama você no WhatsApp." A conversa volta ao dataLayer como etapa 17.

**Leads antigos não são recalculados.** O critério e a conversa valem da publicação da página v19 em diante. A hora exata da publicação vai para o log.md (B2), porque o painel marca a quebra de série a partir dela.

**Nenhum lead de teste no quiz publicado:** o envio ao Triad CRM está ligado. A conferência no ar (B3) é como aparelho da equipe, com o envio do contato e dos cliques segurados no próprio navegador: nada chega ao garçom, ao banco nem ao CRM.

## O que já foi feito (o Claude, 04 e 05/12/2026)

- **A base:** decisoes v19 (#132 e #134 decididas pelo Otávio), ficha-de-fatos v11 (criterio-de-qualificacao), lacunas v11, lead-score v7 (a frase do "Sim" de quem não é qualificado, opção b).
- **O código**, no branch claude/sleepy-sagan-mgaosk: a migração 007 v2 (`dados/banco/migracoes/007-planilha-com-todos-os-leads.sql`) e o conferir.sql v8; o Codigo.gs v7, feito a partir da v6 que roda na planilha (a do aviso no WhatsApp); a página do quiz v19 (o critério da v18 e a conversa para todos).
- **O aviso continua lá:** no Codigo.gs v7, as funções do aviso (`enviarWhatsapp_`, `numerosDoAviso_`, `ticketDoAviso_`, `valorDoAviso_`), o endereço e a instância da Evolution (`AVISO_EVOLUTION_URL`, `AVISO_INSTANCIA`), as propriedades (`EVOLUTION_KEY`, `AVISO_NUMEROS`), o limite de 5 avisos por rodada e a pausa de 1,5 s são letra por letra os da v6. Muda só o texto (a primeira linha "Qualificado: ...") e a mensagem única dos recuperados.
- **Os testes:** migração 232 de 232; planilha 85 de 85; quiz v19 984 de 984; ensaio de ponta a ponta v20 385 de 385, com os dois leads de teste do pedido 27 (a TESTE Carla Ensaio, qualificada, e o TESTE Paulo Ensaio, não qualificado) passando pela conversa e entrando na planilha com o aviso ("Qualificado: sim" e "Qualificado: não" na primeira linha).
- **O que estava no ar** antes deste roteiro: a **d7e6f3af-99db-4f00-b7fa-1e89e39d96e0** (APLICAR-25, 04/12/2026, 20h12), com o quiz v17. **É a versão de volta** deste roteiro. No ar desde 05/12/2026, 19h56min03s (22h56min03s UTC): a **f3410d86-dc05-4adb-9463-dc03351b6eaf**, com o quiz v19 (B2).

## O que muda no ar e o que não muda

| Peça | Muda? |
|---|---|
| O banco (Supabase) | **Sim, antes de tudo:** a migração 007 v2 (A1). Só troca a função leads_para_planilha: desde 03/12/2026, 12h40 UTC, entra o primeiro fim de quiz de cada pessoa, de qualquer faixa, qualificado ou não; antes disso, só as faixas a e b, como hoje, mesmo com o cursor zerado. As respostas a confirmar passam a vir nas faixas b, c e eliminatorio. Nenhuma tabela, coluna, linha nem permissão muda. |
| A planilha do SDR | **Sim:** Codigo.gs v7 (A2). Sem o pulo de faixa; a coluna U, "qualificado"; o aviso com o qualificado na primeira linha; `atualizarPedido27()`, de uso único (o cabeçalho, o qualificado das linhas antigas e a recuperação). As 20 colunas de antes, a aba respostas, o gatilho e as propriedades ficam iguais. |
| A página do quiz (/analise/) | **Sim:** v19 (parte B). O critério novo e a conversa para todos. Perguntas, pontuação, cálculo, relatórios, aceite e versao_entrega (2) iguais. |
| O garçom (/api/) | Não (v8). |
| A landing (/) e a política | Não. A política v11 fica como está (#133). |
| O Google Tag Manager e o Google Analytics | Não. O quiz_qualificado é o mesmo evento, disparado pelo critério novo; o quiz_etapa ganha a etapa `conversa` (ordem 17), que antes não ia. |
| O Triad CRM | O envio não muda; o campo `qualificado` passa a vir verdadeiro também na faixa c e no eliminatório só pelo valor médio (A3). |

---

# Parte A · O que você faz (Supabase, planilha e Triad CRM)

**Quando:** depois das 19h30 de 05/12/2026 (sua regra), com a A1 e a A2 em seguida, uma depois da outra.

## A1 · A migração 007 v2 e a conferência (você, 5 min)

**Feita pelo Otávio (05/12/2026): 23 de 23.**

**Por quê.** Ensina o banco a mandar à planilha todo lead desde 03/12, 12h40 UTC, e não só as faixas a e b. Com o quiz de hoje (v17) no ar, nada muda para quem responde.

**Faça:**

1. No navegador, entre em supabase.com com sistemadevendassafra@gmail.com, abra o projeto **sistema-de-vendas-safra** e o **SQL Editor**.
2. **New query**. Cole o SQL inteiro da migração 007 v2 que o Claude mandou (o arquivo `dados/banco/migracoes/007-planilha-com-todos-os-leads.sql` do branch claude/sleepy-sagan-mgaosk) e clique em **Run**. Se aparecer o aviso de operação destrutiva ("Potential issue detected"), confirme com **Run this query**: é por causa do `revoke` do fim, que refaz as permissões da própria função; nenhuma tabela, coluna ou linha é apagada.
3. **New query** de novo. Cole o conferir.sql v8 inteiro que o Claude mandou (`dados/banco/conferir.sql` do mesmo branch) e clique em **Run**.

**Deu certo se:** a migração termina com "Success. No rows returned" e o conferir.sql mostra, na última linha, **true** e **23 de 23**. A linha 23 tem de sair assim:

| n | conferencia | encontrado | ok |
|---|---|---|---|
| 23 | quem entra na planilha (migração 007) | leads_para_planilha v6 com todos os leads desde 03/12/2026 12h40 UTC, respostas a confirmar nas faixas b, c e eliminatorio | true |
| 99 | tudo certo | 23 de 23 | true |

**Antes e depois.** Se rodar o conferir.sql v8 antes da 007, ele dá **22 de 23**, só com a linha 23 em false. Depois da 007 v2, 23 de 23.

**Se der errado:**
- A migração roda numa transação só: se der erro, nada mudou. Copie a mensagem em vermelho para o Claude. "migração 003 não encontrada" ou "migração 006 não encontrada" quer dizer que o banco não é o que o repositório registra: pare e avise.
- Se o conferir.sql der menos de 23, traga ao Claude o número das linhas com false e o encontrado delas.
- **Não rode de novo a 001, a 002 nem a 003:** cada uma refaz a função da planilha do jeito dela. A 007 v2 pode rodar de novo sem mal nenhum.

## A2 · O Codigo.gs v7 na planilha e a recuperação (você, 5 min)

**Feita pelo Otávio (05/12/2026, 19h52):** o `atualizarPedido27` executado, com o cabeçalho posto, o qualificado preenchido em 5 linhas antigas, a recuperação feita, a busca sem erro e o aviso com 2 envios e 0 falha; a coluna U com "qualificado" (o registro está no log.md).

**Por quê.** O Codigo.gs v6 que roda hoje pula quem não é faixa a ou b. O v7 aceita todos, põe a coluna "qualificado" e traz de volta os que ficaram de fora desde 03/12, 12h40 UTC.

**Faça:**

1. Abra a planilha do SDR no Drive do Safra, menu **Extensões, Apps Script**.
2. No arquivo Código.gs, confira que o código que está lá é a sua v6, a do aviso: com Ctrl+F, procure `avisarLeadsNovos_`. Se não achar, pare e avise o Claude.
3. Apague tudo do arquivo, cole o `entregas/planilha-sdr-funil-01/Codigo.gs` v7 inteiro que o Claude mandou (no GitHub, no branch claude/sleepy-sagan-mgaosk, o botão **Copy raw file**) e salve. O manifesto (appsscript.json) e as propriedades do script (CHAVE_PLANILHA, GARCOM_URL, EVOLUTION_KEY, AVISO_NUMEROS) não mudam.
4. **Não rode `instalar`.** Escolha `atualizarPedido27` na lista de funções e clique em **Executar**.

**Deu certo se:**
- "Execução concluída", e em **Execuções** as linhas `[planilha] pedido 27: cabecalho posto; qualificado preenchido em N linha(s) antiga(s); recuperacao feita, o cursor voltou a 03/12 12h40 UTC` e `[planilha] busca: ...`, sem erro.
- Na aba **fila**, a coluna **U** com o cabeçalho "qualificado" e "sim" ou "não" nas linhas antigas (as de antes de 18/11/2026 ficam vazias: o fim de quiz delas não tem a marca).
- Nenhum lead aparece duas vezes na fila.
- Se algum lead tinha ficado de fora, o WhatsApp da equipe recebe **uma mensagem só**, "N leads recuperados na planilha do SDR", com "Qualificado: sim em X, não em Y" na primeira linha. Se ninguém tinha ficado de fora, nenhuma mensagem.
- Daqui em diante, cada lead novo chega com o aviso de sempre, com "Qualificado: sim" ou "Qualificado: não" na primeira linha.

**Pode ignorar:** se o gatilho de 5 minutos rodar entre colar a v7 e executar `atualizarPedido27`, ele falha com "o cabeçalho ... não é o esperado" e o Google manda um e-mail de falha. Nada foi gravado e o cursor não mudou; o `atualizarPedido27` resolve.

**Rodar de novo** o `atualizarPedido27` não volta o cursor nem reescreve nada ("ja estava", "ja feita").

**Se der errado:**
- "a coluna U da aba "fila" (a 21ª) já tem ... célula(s) escrita(s)": nada foi mudado. Mova o que está na coluna U para uma coluna mais à direita e rode `atualizarPedido27` de novo.
- Qualquer outra mensagem: traga ao Claude só o texto do registro (ele não tem dado pessoal). A sua v6 pode voltar colada do mesmo jeito (está no repositório, no commit 27.4); a recuperação que já tiver entrado fica.

## A3 · As automações do Triad CRM (você, 5 min)

**Respondida (05/12/2026).** O Otávio não tem acesso ao Triad CRM e pediu o que muda no que vai a ele. Nenhum campo entra e nenhum sai: o banco manda consent (email, whatsapp, occurred_at), fields.pessoa (nome, email, telefone, empresa), fields.evento (respostas, score, faixa, qualificado) e attribution (as cinco utm, fbclid, fbp e fbc), como antes (migração 005). Só o valor de `qualificado` muda: true também na faixa c e no eliminatório só pelo valor médio; quem vinha true continua true. Pela palavra do Otávio, a publicação seguiu, e a conferência das automações com quem tiver acesso ficou como pendência (log.md).

**Por quê.** O banco manda ao Triad CRM, em cada fim de quiz, o `qualificado`, a `faixa` e o `score` (migração 005). Depois da v19, `qualificado` passa a vir verdadeiro também na faixa c e no eliminatório só pelo valor médio. As automações do CRM não estão no repositório (pergunta 5 do pedido 26).

**Faça:** no Triad CRM, confira se alguma automação (etapa do funil, etiqueta, distribuição, mensagem) usa o campo `qualificado`, `faixa` ou `score`.

**Deu certo se:** nenhuma usa a faixa ou o score para decidir o que o qualificado já decide; ou, se usar, você ajusta lá para seguir o `qualificado`.

**Depois:** diga no chat "A ok, 23 de 23", com o que o `atualizarPedido27` registrou (os números da linha do pedido 27 e da busca) e uma frase sobre o Triad CRM. A parte B só começa depois disso.

---

# Parte B · O que o Claude publica

## B1 · O que precisa existir antes (o Claude confere, 2 min)

**Feita (05/12/2026):** a parte A dita no chat; entre a main e o 6f0bb7d, nas pastas do site, só o previsto no item 2; a chave falsa recusada (1000) e a da variável aceita; no ar, a d7e6f3af com 100%.

1. A parte A dita por você no chat, com 23 de 23 e o registro do `atualizarPedido27`.
2. O que sobe é o commit do pull request deste pedido. Entre ele e o que está no ar (a main, ee49dfb), nas pastas do site (entregas/garcom, entregas/quizzes/quiz-01/pagina, entregas/prototipo-funil-01, entregas/documentos, entregas/landings, base/ficha-de-fatos.md), só a página do quiz, a ficha de fatos (o critério, que a página não lê), o medicao.json (registro) e os roteiros e READMEs.
3. A chave na variável **CLOUDFLARE_API_TOKEN** e nenhum segredo de rede de api.cloudflare.com. O Claude confere sem mostrar o valor: uma chave falsa é recusada pela Cloudflare e a da variável é aceita.
4. `wrangler deployments list --config entregas/prototipo-funil-01/wrangler.toml`: a versão no ar ainda é a **d7e6f3af-99db-4f00-b7fa-1e89e39d96e0**. Se for outra, o Claude **para e pergunta**.

## B2 · A publicação (o Claude, 5 min)

**Feita (05/12/2026): no ar às 19h56min03s em Brasília (22h56min03s UTC), a f3410d86-dc05-4adb-9463-dc03351b6eaf**, com 100% do tráfego. Montagem "Tudo certo"; só /analise/ enviado (334 arquivos já no ar); os três limitadores, SAFRA_CRM_ENABLED "true", o envio agendado e os dois endereços como antes. A hora é a que a Cloudflare registrou para a versão; o comando terminou às 19h56min05s.

**Por que o quiz não sai do ar.** O garçom e as páginas são um Worker só, e o `wrangler deploy` troca a versão de uma vez, sem janela fora do ar. Quem estiver no meio do quiz continua na v17 que carregou; quem abre depois recebe a v19.

**Faça (o Claude, na ordem):** `node entregas/prototipo-funil-01/montar-site.mjs` e depois `wrangler deploy --config entregas/prototipo-funil-01/wrangler.toml`, com `WRANGLER_SEND_METRICS=false` e o wrangler do repositório. Anota o **Version ID novo** e a **hora exata** em que o deploy terminou (Brasília e UTC, com os segundos): é a hora da quebra de série, que vai para o log.md.

**Deu certo se:** só /analise/ é enviado (o resto já está no ar), a saída mostra o Current Version ID novo, os três limitadores de sempre, SAFRA_CRM_ENABLED como antes e os dois endereços.

**Se der errado:** qualquer erro antes do fim não muda nada no ar. O Claude para e traz a mensagem.

## B3 · A conferência do Claude no ar (o Claude, 10 min)

**Feita (05/12/2026, das 19h57 às 19h59): tudo como abaixo, itens 1 a 6.** Na faixa c (375), a conversa de hoje, `qualificado: true` com `id_qualificado` e `quiz_qualificado`; no eliminatório (1440), a conversa de quem não se qualificou, a resposta sem prazo, o relatório de não qualificado só com o WhatsApp, `qualificado: false`, sem `id_qualificado` nem `quiz_qualificado`; nas duas, a conversa na ordem 17 do dataLayer, e nenhum envio de contato nem de clique saiu do navegador.

Sem mandar contato. No navegador sem tela, como aparelho da equipe (o cookie svs_equipe=1), sem escolher nada no aviso de cookies (nada do Google nem da Meta carrega), e com o envio do contato e dos cliques (/api/fim-quiz e /api/evento) **segurados no próprio navegador**, respondidos ali mesmo: nada sai para o garçom, o banco ou o Triad CRM. Só as etapas vão ao banco, marcadas como da equipe (e ficam fora da leitura do funil).

1. https://svsafra.gotriad.com.br/analise/ diz `versao: 19` no comentário do cabeçalho e tem `CRITERIO_DO_FIM = 'junior'`.
2. Em 375, com utm_content=aplicar-27, responde como **faixa c que passa no corte do Júnior** (faturamento de R$ 50 mil a R$ 150 mil, 1 vendedor) até o contato, preenche um contato de mentira e envia (segurado e respondido com 201). A página mostra **a conversa** com a pergunta de hoje; o pacote segurado tem `qualificado: true`, `id_qualificado` e `lead_score_faixa: "c"`; o dataLayer, `quiz_qualificado`.
3. Em 1440, o mesmo com **faturamento abaixo de R$ 50 mil**: a conversa com a pergunta de quem não se qualificou; "Sim, eu quero" responde "Fechou, [nome]. Alguém do meu time chama você no WhatsApp."; "Ver meu diagnóstico" abre o relatório de não qualificado, só com o convite do WhatsApp; o pacote com `qualificado: false`, sem `id_qualificado` e sem `quiz_qualificado`.
4. Nas duas, o dataLayer com `quiz_etapa` da `conversa`, ordem 17.
5. Nenhum pedido a /api/fim-quiz nem a /api/evento saiu do navegador.
6. Registra o Version ID novo, a hora e a versão de volta (README do protótipo, conexoes.md, log.md e index.md) e diz no chat: "B ok, pode conferir".

**Se algo der errado:** o Claude volta à d7e6f3af ("Como voltar atrás") e avisa você.

---

# Parte C · O que você confere

## C1 · Os primeiros fins de quiz depois da hora (você, só leitura, 2 min)

Quando chegarem os primeiros leads de verdade, no SQL Editor. A consulta já está com a hora de B2 (22h56min03s UTC):

```
select lead_score_faixa as faixa, qualificado, count(*) as fins_de_quiz
from public.eventos
where tipo = 'fim_quiz' and gravado_em >= timestamptz '2026-12-05 22:56:03+00'
group by 1, 2
order by 1, 2;
```

Só números, sem dado pessoal. Nos primeiros minutos depois da hora, um fim de quiz ainda pode vir de quem abriu a página v17 antes dela (o pacote não diz a versão da página). **Deu certo se:** a faixa c e o eliminatório podem aparecer com `qualificado` true; um eliminatório com `qualificado` true é sempre do valor médio.

## C2 · A planilha e o aviso (você, 2 min)

**Deu certo se:** cada lead novo que aceitou o WhatsApp entra na fila, qualificado ou não, com "sim" ou "não" na coluna U, e o aviso chega com "Qualificado: sim" ou "Qualificado: não" na primeira linha. Quem não se qualificou e respondeu "Sim, eu quero" na conversa ouviu que alguém do time chama no WhatsApp: na planilha, o clique dele aparece em clique_fim_quiz (quero-conversa). Poucos leads não dizem nada sobre a taxa de qualificação (CLAUDE.md, aprendizados/, amostra mínima).

---

## Como voltar atrás

**A página de antes (o Claude, 2 min).** `wrangler rollback d7e6f3af-99db-4f00-b7fa-1e89e39d96e0 --config entregas/prototipo-funil-01/wrangler.toml`, com a chave da variável CLOUDFLARE_API_TOKEN. Volta o quiz v17: o critério mais restritivo e a conversa só para o qualificado com etapa fraca; o garçom e o resto não mudam. **A 007 v2 e o Codigo.gs v7 podem ficar:** todo lead continua entrando na planilha, com o qualificado que a página de cada momento gravou. Os fins de quiz gravados com a v19 entre a publicação e a volta ficam como foram gravados (não se recalcula nada), e a hora da volta também vai para o log.md.

**Deu certo se:** /analise/ volta a dizer `versao: 17` e `wrangler deployments list` mostra a d7e6f3af com 100% do tráfego.

**A planilha de antes.** Só com pedido seu: colar de novo a sua v6 (commit 27.4). A coluna U fica, sem uso. **Desfazer a 007 no banco** não é preciso para voltar o site nem a planilha.

---

## Fontes

- prompts/27-todos-os-leads-na-planilha.md (o pedido), prompts/27-todos-os-leads-na-planilha-resposta.md (a parte 1 e a parte 2, com as perguntas) e prompts/27-todos-os-leads-na-planilha-respostas-do-otavio.md (as respostas e o Codigo.gs v6).
- prompts/26-criterio-de-lead-qualificado.md e a resposta dele; entregas/prototipo-funil-01/APLICAR-26.md (substituído por este).
- base/decisoes.md v19 (#132, #134); base/ficha-de-fatos.md v11 (criterio-de-qualificacao); base/lead-score.md v7; base/lacunas.md v11.
- dados/banco/migracoes/007-planilha-com-todos-os-leads.sql (v2); dados/banco/conferir.sql v8; dados/banco/README.md v10.
- entregas/planilha-sdr-funil-01/Codigo.gs e README.md v7; entregas/quizzes/quiz-01/pagina/index.html e README.md v19; nucleo/ferramentas/ensaio/ensaio.mjs v20.
- entregas/prototipo-funil-01/APLICAR-25.md v8 (o jeito de publicar e a volta, que este roteiro repete).
- Versão 1 (05/12/2026): o roteiro, antes da parte A.
