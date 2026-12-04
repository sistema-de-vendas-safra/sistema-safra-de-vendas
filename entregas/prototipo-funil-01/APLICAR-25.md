---
id: prototipo-funil-01-aplicar-25
versao: 1
status: rascunho
aprovado_por:
  otavio: pendente
depende_de:
  - id: banco-migracao-006
    versao: 1
  - id: banco-conferir
    versao: 6
  - id: banco-ler-funil-do-quiz
    versao: 1
  - id: garcom
    versao: 8
  - id: quiz-01-pagina
    versao: 17
  - id: ensaio-prototipo-funil-01
    versao: 18
  - id: politica-de-privacidade
    versao: 9
  - id: prototipo-funil-01
    versao: 24
desatualizado: true
---

# APLICAR-25 · as etapas do quiz no banco, sem tirar o quiz do ar

Roteiro do Otávio para levar ao ar o pedido 25 (prompts/25-etapas-do-quiz.md): saber em que etapa do quiz as pessoas desistem, com a medição no nosso banco, e os dois eventos novos no dataLayer (quiz_etapa e quiz_barreira, o adendo do Google Analytics).

Três peças, nesta ordem: **o banco** (migração 006), **o garçom** (v8, a porta /api/medicao) e **a página do quiz** (v17). O garçom e a página moram no mesmo Worker da Cloudflare: sobem juntos, num comando só, e a troca é de uma vez (passo 5, "Por que o quiz não sai do ar").

Um passo por ação, com o porquê, "Faça", "Deu certo se" e "Se der errado". **A chave da Cloudflare nunca vem para a conversa:** ela é lida em silêncio no Terminal (passo 4) e apagada no fim (passo 7).

**Status.** Rascunho. Nenhum texto que a pessoa lê muda: as telas, as perguntas, a pontuação, o relatório, o aceite e os eventos de antes ficam iguais.

## Antes de publicar, duas respostas suas

1. **A política de privacidade (pergunta 1 de prompts/25-etapas-do-quiz-resposta.md).** O item 7 da política diz, no fim: "Se a medição mudar, esta política muda antes." Esta publicação muda a medição que é nossa (as telas vistas, as tentativas barradas e a escolha no aviso, ligadas ao código da visita). A frase proposta está na resposta; o texto da política não foi mexido, como você pediu. O Claude só faz o passo 5 depois de você dizer no chat uma destas: "aprovo a frase e publico a política junto" (aí entra um passo a mais, com a política v10 e a página dela, e o Júnior e o Euclides continuam pendentes como hoje), ou "publique a medição antes e a política depois", ou outra coisa.
2. **O que está no ar hoje (passo 5.3).** Os seus commits de 04/12/2026 (o convite de WhatsApp, página v16; o envio ao Triad CRM, com a migração 005, o envio agendado de minuto em minuto e SAFRA_CRM_ENABLED = "true") não registram publicação no repositório. Esta publicação sai da main e leva tudo o que está nela. Se o que está no ar não for a v16, publicar ligaria junto o envio ao Triad CRM: o Claude para e pergunta.

## O que muda no ar e o que não muda

| Peça | Muda? |
|---|---|
| O banco (Supabase) | **Sim, antes de tudo:** a migração 006 (passo 3). Só cria coisas novas: a lista das 19 etapas, três tabelas vazias (etapas_vistas, barreiras_contato, escolhas_cookies), a cota do dia, a porta registrar_medicao e as leituras sem dado pessoal. Nenhuma tabela, função ou permissão de antes muda; nenhuma linha que já existe muda. |
| O garçom (/api/) | **Sim:** v8. Uma porta nova, POST /api/medicao. As portas de antes (/api/fim-quiz, /api/evento e a da planilha) não mudam. |
| A página do quiz (/analise/) | **Sim:** v17. Manda as etapas, as barreiras e a escolha dos cookies, sem esperar resposta; põe quiz_etapa e quiz_barreira no dataLayer. Nada muda na tela. |
| A landing (/) e a política | Não (a política só se a sua resposta 1 pedir). |
| O Google Tag Manager e o Google Analytics | Não. Nenhuma tag nova, nenhuma mudança no contêiner. Os dois eventos novos só chegam ao Google se você criar a tag no Tag Manager, quando quiser. |
| O painel da Cloudflare | Nada além da chave (passo 4) e da revogação dela (passo 7). A medição usa o limitador LIMITE_EVENTO que já existe, com uma contagem à parte. |
| A planilha do SDR e o Triad CRM | Não. |

---

## Passo 1 · O merge do pull request (você, 2 min)

**Por quê.** A publicação sai sempre da main, e a main só muda com o seu merge (CLAUDE.md, regra 7). O trabalho do pedido 25 está no branch claude/sleepy-sagan-mgaosk, commits 25.1 a 25.7.

**Faça:** no GitHub, abra o pull request do pedido 25, confira a lista de arquivos e clique em **Merge pull request**. No Mac, no GitHub Desktop, **Fetch origin** e **Pull** na main.

**Deu certo se:** a main do GitHub mostra o último commit do pedido 25 ("25.7 · ...") e o GitHub Desktop não mostra nada a puxar.

**Se der errado:** se o GitHub disser que há conflito, não resolva no site: avise o Claude.

---

## Passo 2 · Os testes na máquina, na main (o Claude, 15 min)

**Por quê.** Ver de novo, na main que vai ao ar, o que o pedido 25 provou.

**Faça:** peça ao Claude: **"pode publicar pelo APLICAR-25"** (depois das duas respostas do começo). Antes de publicar, ele roda, da main, um de cada vez:

1. `node dados/banco/testar-migracao.mjs` (a migração 006 duas vezes, o conferir.sql v6 com 22 de 22, a linha 6 com a 005 no banco, a porta e as leituras);
2. `node entregas/garcom/teste/testar-garcom.mjs` (a porta /api/medicao, com as 42 recusas e o limite à parte);
3. `node nucleo/ferramentas/prints/testar-quiz-01.js` (a seção v17: as etapas, as barreiras, os cookies, a equipe, o dataLayer, o envio que falha sem travar a tela);
4. `node nucleo/ferramentas/ensaio/ensaio.mjs`, sozinho (a seção 12d, de ponta a ponta, com o lead TESTE Etapas Ensaio, as linhas do banco e a consulta pronta);
5. `git checkout -- entregas/quizzes/quiz-01/prints entregas/prototipo-funil-01/prints entregas/landings/landing-page-02/prints`, porque os testes gravam os prints de novo, e depois `git status`.

**Deu certo se:** tudo passa ("Tudo certo") e a main fica limpa. Os números de referência estão no log.md, entrada de 04/12/2026.

**Se der errado:** o Claude não publica e diz o que falhou.

---

## Passo 3 · A migração 006 no banco (você, 5 min)

**Por quê.** Cria onde a medição grava. Vem antes do garçom: o garçom v8 grava pela função registrar_medicao, que só existe depois dela. Ela pode rodar com calma, a qualquer hora antes do passo 5: o que está no ar hoje não usa nada dela e continua igual.

**Faça:**

1. No navegador, entre em supabase.com com sistemadevendassafra@gmail.com, abra o projeto **sistema-de-vendas-safra** e o **SQL Editor**.
2. **New query**. Cole o arquivo inteiro `dados/banco/migracoes/006-etapas-do-quiz.sql` (no GitHub, **Copy raw file**) e clique em **Run**.
3. **New query** de novo. Cole o arquivo inteiro `dados/banco/conferir.sql` (v6) e clique em **Run**.

**Deu certo se:** a migração termina sem erro e o conferir.sql mostra, na última linha, **true** e **22 de 22**. A linha 6 tem de sair assim:

| n | conferencia | encontrado | ok |
|---|---|---|---|
| 6 | service_role pode só isto | funcao leads_para_planilha, funcao safra_crm_claim, funcao safra_crm_finish | true |
| 99 | tudo certo | 22 de 22 | true |

**A linha 6, antes e depois.** Desde a migração 005, a conferência que está hoje no banco (v5) dá **20 de 21**: só a linha 6 dá false, porque a 005 deu à chave secreta (service_role) as duas funções da fila do CRM, e a v5 esperava só a função da planilha. A v6 espera as três; a 006 não dá nada à chave secreta, então a lista da linha 6 já sai completa. Reproduzido na máquina, num banco com as migrações 001 a 005, como o seu:

| Banco | Conferência | Resultado | Linhas com false | Linha 6 |
|---|---|---|---|---|
| 001 a 005 (o de hoje) | v5 | 20 de 21 | 6 | false |
| 001 a 005, antes da 006 | v6 | 19 de 22 | 4, 8 e 22 (as da 006) | true |
| 001 a 006 | v6 | **22 de 22** | nenhuma | true |

Se quiser ver a linha 6 passar antes de rodar a 006, rode o conferir.sql v6 antes do item 2: tem de dar 19 de 22, só com as linhas 4, 8 e 22 em false.

**Se der errado:**
- A migração roda numa transação só: se der erro, nada mudou no banco. Copie a mensagem em vermelho para o Claude. Se a mensagem for "migração 004 não encontrada", o banco não é o que o repositório registra: pare e avise.
- Se o conferir.sql der menos de 22, traga ao Claude o número das linhas com false e o encontrado delas. Não publique (passo 5) antes de 22 de 22.
- **Não rode de novo a 004 nem a 005.** A 006 pode rodar de novo sem mal nenhum (ela foi testada duas vezes seguidas); as outras duas, não.

---

## Passo 4 · A chave da Cloudflare, lida em silêncio (você, 5 min)

**Por quê.** O wrangler só publica com uma chave da Cloudflare, e ela não passa pelo chat nem por arquivo do repositório (CLAUDE.md, regra 8). O procedimento é o de sempre (APLICAR-24, passo 4).

**Faça:**

1. No painel da Cloudflare, **My Profile → API Tokens → Create Token**, modelo **Edit Cloudflare Workers**, só a conta do Safra e a zona gotriad.com.br, com prazo para acabar (2 dias basta). Copie o valor.
2. No Terminal, na janela de onde o Claude Code vai rodar: `read -s CLOUDFLARE_API_TOKEN` e Enter, cole o valor (nada aparece na tela) e Enter; depois `export CLOUDFLARE_API_TOKEN`. Abra o Claude Code nessa janela.
3. Não cole o valor no chat, em arquivo, em e-mail nem nos segredos de rede.

**Deu certo se:** no mesmo Terminal, `test -n "$CLOUDFLARE_API_TOKEN" && echo tem chave` mostra **tem chave**.

**Se der errado:** se não aparecer "tem chave", repita o item 2 na mesma janela. Se a Cloudflare não deixar criar a chave, pare aqui: nada foi publicado.

---

## Passo 5 · A publicação do garçom e da página (o Claude, 5 min)

**Por que o quiz não sai do ar.** O garçom e a página são um Worker só. O `wrangler deploy` envia a versão nova inteira e só então a Cloudflare troca a que atende, de uma vez, sem janela fora do ar (foi assim em todas as publicações desde 09/11/2026). Na troca:
- quem já está no meio do quiz continua na página que carregou (a v16), e ela funciona igual com o garçom v8, porque as portas que ela usa não mudaram;
- quem abre depois recebe a v17, que já encontra a porta nova e o banco pronto;
- se a medição falhar por qualquer motivo, a página não espera nem avisa: o quiz segue, e só a medição daquela tela se perde.

**O que precisa existir:** as duas respostas do começo, o passo 3 com 22 de 22, a chave no ambiente (passo 4) e o wrangler do repositório (`nucleo/ferramentas/prototipo/node_modules/.bin/wrangler`). O Claude nunca mostra o valor da chave.

**Faça (o Claude, na ordem):**

1. Confere que a main está limpa (`git status`) e é a do passo 1.
2. `wrangler whoami`, para conferir que é a conta do Safra (o e-mail e o ID da conta não vão para arquivo, log nem resposta).
3. `wrangler deployments list --config entregas/prototipo-funil-01/wrangler.toml` e anota o **Version ID que está no ar**, para voltar a ele se precisar. O último registrado no repositório é **72dc8101-2431-445a-9ce5-417a54a7c8a0** (25/11/2026, 18h29, quiz v15). Se o do ar for outro, o Claude confere que https://svsafra.gotriad.com.br/analise/ diz `versao: 16` no comentário do cabeçalho: se disser, anota e segue; se não disser, **para e pergunta** (resposta 2 do começo).
4. `node entregas/prototipo-funil-01/montar-site.mjs` e depois `wrangler deploy --config entregas/prototipo-funil-01/wrangler.toml`, com `WRANGLER_SEND_METRICS=false`.
5. Registra o Version ID novo (README do protótipo, conexoes.md, log.md e index.md).

**Deu certo se:** a saída mostra o **Current Version ID** novo, os três limitadores de sempre (LIMITE_FIM_QUIZ, LIMITE_EVENTO, LIMITE_REGISTRO) e os dois endereços.

**Se der errado:** um 401 ou "Authentication" é a chave: volte ao passo 4. Qualquer outro erro antes do fim: nada mudou no ar, porque a troca só acontece quando o deploy termina; traga a mensagem ao Claude. Um caso conhecido: o wrangler.toml liga, desde o seu commit de 04/12/2026 (a059b24), a flag de compatibilidade `fetch_redirect_error`, que o workerd do wrangler do repositório (4.158.0) não conhece; o da Cloudflare de agora conhece (workerd 1.20261202.1). Se a publicação parar com "No such compatibility flag", nada mudou no ar: o Claude para e pergunta (pergunta 3 da resposta), sem trocar a flag nem o wrangler por conta própria.

---

## Passo 6 · A conferência no ar (o Claude, com você, 15 min)

**Por quê.** Ver no endereço de verdade o que os testes provaram na máquina, **sem mandar contato**: com o Triad CRM ligado, um envio de teste com a caixa marcada iria ao CRM, e a limpeza dos leads de teste ainda está pendente (APLICAR-24, passo 7). A conferência é feita como aparelho da equipe (o cookie svs_equipe=1, posto pelo Claude no navegador sem tela), para as linhas dela ficarem marcadas e fora da leitura do funil.

### 6.1 · A página e o dataLayer (o Claude)

1. https://svsafra.gotriad.com.br/analise/ diz `versao: 17` no comentário do cabeçalho.
2. No navegador sem tela, em 375, com o cookie svs_equipe=1 e sem escolher nada no aviso (nada do Google carrega), abre https://svsafra.gotriad.com.br/analise/?utm_source=meta-ads&utm_campaign=funil-01&utm_medium=conferencia&utm_content=aplicar-25&utm_term=conferencia, responde até a tela do contato, toca uma vez no "Ver meu diagnóstico" com os campos vazios e fecha. Nenhum contato é mandado.
3. Mostra no chat os pushes do dataLayer, com os valores: 15 quiz_etapa (nome a contato) e 3 quiz_barreira (nome, email e telefone, vazio), nenhum com sessão, resposta ou dado pessoal; e confere que as respostas da porta /api/medicao foram 201.
4. Manda um pedido fora do formato (`{}`) a /api/medicao, com a origem do site: tem de voltar **422**.

### 6.2 · As linhas no banco (você, só leitura)

**Faça:** no SQL Editor, **New query**, cole e **Run**:

```
select 'etapa' as tipo, v.ordem::text as ordem, v.etapa as item, v.segundos::text as segundos,
       v.utm_medium || ' · ' || v.utm_content || ' · ' || v.utm_term as utm, v.equipe, v.gravado_em
  from public.etapas_vistas v where v.gravado_em > now() - interval '30 minutes'
union all
select 'barreira', '', b.campo || ' · ' || b.motivo, '', '', b.equipe, b.gravado_em
  from public.barreiras_contato b where b.gravado_em > now() - interval '30 minutes'
union all
select 'recusa', '', r.porta || ' · ' || r.motivo, r.quantas::text, '', null, r.ultima_em
  from public.recusas r where r.porta = 'medicao'
order by gravado_em;
```

**Deu certo se:** aparecem as 15 etapas da conferência (ordem 1 a 15, de nome a contato), com conferencia · aplicar-25 · conferencia e **equipe = true**; as três barreiras (nome, email e telefone · vazio), com equipe = true; e a recusa medicao · formato com 1. Se pessoas de verdade estiverem no quiz, aparecem também linhas delas, com equipe = false: é a medição funcionando.

### 6.3 · A consulta pronta (você, só leitura)

**Faça:** **New query**, cole o arquivo inteiro `dados/banco/ler-funil-do-quiz.sql` e **Run**.

**Deu certo se:** sai a tabela com as quatro partes (0 · periodo, 1 · funil, 2 · cookies, 3 · barreiras). Na parte 0, "leitura desde" mostra a hora da primeira etapa gravada (a medição começa no passo 5; o que veio antes fica de fora, contado em "aberturas do quiz de antes da medição por etapa") e "sessões de aparelhos da equipe" conta pelo menos 1, a da conferência. Logo depois da publicação, o funil tem poucas sessões: os números de verdade aparecem com as horas.

**Se algo der errado:** o Claude volta à versão anotada no passo 5 (ver "Como voltar atrás") e avisa você.

---

## Passo 7 · Tirar a chave (você, 2 min)

**Faça:** no Terminal do passo 4, `unset CLOUDFLARE_API_TOKEN` (ou feche a janela). No painel da Cloudflare, **My Profile → API Tokens**, ache a chave criada no passo 4 e clique em **Delete**.

**Deu certo se:** `test -n "$CLOUDFLARE_API_TOKEN" && echo tem chave` não mostra nada, e a chave some da lista no painel.

---

## Como ler o funil depois

Rode `dados/banco/ler-funil-do-quiz.sql` no SQL Editor quando quiser: só lê, não tem dado pessoal e pode rodar quantas vezes for preciso. A data de começo está numa linha só, logo no começo (desde); vem com 2026-12-03 12:40 UTC (o começo dos anúncios, 9h40 de Brasília), e a leitura de fato começa na primeira etapa gravada. Como ler cada parte está no começo do arquivo.

Duas leituras com cuidado, nos primeiros dias: (a) quem estava com a página v16 aberta na hora da publicação aparece como quem parou na abertura, se a abertura dele entrou depois da primeira etapa gravada (são poucos minutos); (b) nada é conclusão abaixo de uma amostra mínima (CLAUDE.md, aprendizados/): o que sair daqui vira ficha de aprendizado com status hipótese até ter número.

---

## Como voltar atrás

**O freio de mão, sem publicar nada (você, 1 min).** Se a medição gravar o que não devia, ou crescer demais, ela para sozinha no banco, sem mexer no site:

```
revoke execute on function public.registrar_medicao(jsonb) from anon;
```

O garçom passa a responder 502 à página, que não espera nem avisa: o quiz segue igual, e nada mais é gravado nas tabelas da medição (as recusas aparecem como medicao · banco-falhou na tabela recusas). Para religar: `grant execute on function public.registrar_medicao(jsonb) to anon;`.

**A versão anterior inteira (o Claude, 2 min).** `wrangler rollback <Version ID anotado no passo 5.3> --config entregas/prototipo-funil-01/wrangler.toml`, com a chave no ambiente (passo 4). O site e o garçom voltam juntos, à página v16 e ao garçom de antes. **O banco fica com a 006:** nada de antes a usa, e ela fica parada. Não rode a 004 nem a 005 de novo.

**Deu certo se:** /analise/ volta a dizer `versao: 16` e `wrangler deployments list` mostra a versão anotada com 100% do tráfego.

**Se der errado:** um 401 é a chave: refaça o passo 4 e rode de novo. Se falhar por outro motivo, o Claude não tenta outro caminho e avisa você com a mensagem.

**Desfazer a 006 no banco** não é preciso para voltar o site, e apagaria a medição já gravada: só com pedido seu, e o Claude escreve o arquivo à parte.

---

## Fontes

- prompts/25-etapas-do-quiz.md (o pedido e o adendo) e prompts/25-etapas-do-quiz-resposta.md (a lista das etapas, o abuso e como ele é segurado, a política, as perguntas).
- dados/banco/migracoes/006-etapas-do-quiz.sql; dados/banco/conferir.sql v6; dados/banco/ler-funil-do-quiz.sql v1; dados/banco/README.md v8, "As etapas do quiz".
- entregas/garcom/garcom.mjs v8 e README.md v8; entregas/quizzes/quiz-01/pagina/index.html v17 e README.md v17; nucleo/ferramentas/ensaio/ensaio.mjs v18 (seção 12d).
- entregas/prototipo-funil-01/APLICAR-24.md v3 (o jeito de publicar, a chave e a volta, que este roteiro repete); log.md, entrada de 27/11/2026 (o que está no ar) e de 04/12/2026.
