---
id: prototipo-funil-01-aplicar-25
versao: 8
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
    versao: 11
  - id: ficha-de-fatos
    versao: 9
  - id: prototipo-funil-01
    versao: 24
desatualizado: true
---

# APLICAR-25 · as etapas do quiz no banco, sem tirar o quiz do ar

Roteiro para levar ao ar o pedido 25 (prompts/25-etapas-do-quiz.md): saber em que etapa do quiz as pessoas desistem, com a medição no nosso banco, os dois eventos novos no dataLayer (quiz_etapa e quiz_barreira) e a política de privacidade v11, que descreve essa medição.

**Versão 8 (04/12/2026): a parte C feita; o roteiro está concluído.** Respostas do Otávio: a C1 no celular do Otávio (com utm_content celular-otavio): as 15 etapas com equipe = true e as barreiras de nome, e-mail e telefone, vazio, duas rodadas (6 linhas), porque ele tocou duas vezes; a C2 com a conferência do Claude e a recusa medicao · formato; a C3 com a leitura desde 23:13 UTC, 168 aberturas de antes da medição fora da leitura, 2 sessões da equipe e a cota 0; a C4, a variável no ambiente e nenhum segredo de rede de api.cloudflare.com. Pergunta 12: o Otávio aceita a conferência no Chromium como suficiente ("as etapas não dependem do botão, e a barreira é um número secundário"); a barreira no Safari do iPhone fica sem conferência, por decisão dele. Fica aberta só a pergunta 28 (o script de estatística da Cloudflare nas páginas). O merge do pull request #10, pelo Claude, a pedido do Otávio.

**Versão 7 (04/12/2026, 20h35): a C1 sem iPhone.** O Otávio não tem iPhone: faz a C1 no celular dele, com o mesmo link (o utm_content=iphone fica só como a etiqueta da sessão). A conferência no WebKit do Playwright com o perfil de iPhone, que ele pediu no lugar, não rodou: o download do WebKit foi barrado pela rede do ambiente (403 em cdn.playwright.dev e playwright.download.prss.microsoft.com). **A barreira do contato no Safari do iPhone segue sem conferência** (pergunta 12; pendência no log.md). A C2 passa a ter a janela fixa desde 04/12/2026, 23h00 UTC (20h00 de Brasília, antes da publicação), no lugar de "os últimos 60 minutos", para a conferência do Claude não sair da lista; testada, com a C3, num banco com as migrações 001 a 006.

**Versão 6 (04/12/2026, 20h15): a parte B feita.** No ar desde 20h12 a **d7e6f3af-99db-4f00-b7fa-1e89e39d96e0** (o garçom v8, o quiz v17 e a política v11), publicada do commit 9856366 do pull request #10, numa sessão nova, com a chave da variável conferida antes (B1 item 3). Conferida no ar como aparelho da equipe, sem envio de contato (B3, "Feita"). Achado: o script de estatística da própria Cloudflare (static.cloudflareinsights.com), desligado pelo Otávio em 18/11/2026 (APLICAR-21, 4.5), vem de novo nas três páginas, antes de qualquer escolha no aviso de cookies; não é da publicação e voltar à c0d8e464 não o tira (pergunta 28 da resposta do pedido 25). Falta a parte C, do Otávio, e o merge do pull request #10 depois da C1.

**Versão 5 (04/12/2026, resposta do Otávio à pergunta 26: opção a).** A chave de publicação mora na variável CLOUDFLARE_API_TOKEN do ambiente, e não no segredo de rede, porque o segredo de rede troca a chave temporária do envio dos arquivos. O Otávio pôs a chave na variável; ela fica até 28/02/2027, quando a chave vence. Às 19h43, o segredo de rede de api.cloudflare.com ("Cloudflare API token (Workers)") ainda estava salvo no ambiente, e a rede ainda trocava a chave: a publicação espera ele sair (B1 item 3). B1 item 3, B2, a C4 e a volta seguem isso. **O A1 não foi feita:** o Otávio não rodou a 006 nem o conferir.sql (04/12/2026, "Não publique"); o Claude mandou os dois arquivos inteiros no chat, e a parte B só começa depois do "A1 ok, 22 de 22".

**Versão 4 (04/12/2026, 19h27): a parte B parou no envio dos arquivos.** A primeira tentativa, do commit 1ef680d, deu 401 no envio de /analise/ e /politica-de-privacidade/: com a chave num segredo de rede, a rede troca também a chave temporária que a Cloudflare dá ao wrangler para o envio (o mesmo de 18/11/2026). Nada mudou no ar: a c0d8e464 continua. B1, item 3, passa a pedir a chave num lugar de onde o envio funcione (abaixo); a C4 fica em espera, porque depende dessa escolha. Pergunta 26 da resposta do pedido 25.

**Versão 3 (04/12/2026, respostas do Otávio ao APLICAR-25 v2).** A0 respondida: "texto ok, com um ajuste, e prazo de 14 meses" (a frase do meio do parágrafo trocada pela dele; o prazo vira campo da ficha de fatos, ficha-de-fatos v9, e a política sobe para a v11). A1 dada como feita (22 de 22; corrigido na v5: não foi feita). A C4 muda: o segredo de rede novo **fica** (vale só para os Workers do Safra e vence em 28/02/2027); sai só a variável CLOUDFLARE_API_TOKEN, a da chave recusada. "Pode publicar (parte B)": a publicação sai do branch do pull request com a política v11 e a ficha v9, que só difere da main nesses dois documentos e nos registros; a main fica igual ao que está no ar com o merge do Otávio (CLAUDE.md, regra 7).

**Versão 2 (04/12/2026, depois das respostas do Otávio).** O roteiro fica em três partes, na ordem em que acontecem: **A**, o que você roda no SQL Editor; **B**, o que o Claude publica; **C**, o que você confere. O merge do pull request e os testes já foram feitos pelo Claude, a seu pedido (ver "O que já foi feito").

Três peças sobem, nesta ordem: **o banco** (migração 006, parte A), depois **o garçom** (v8) e **as páginas** (o quiz v17 e a política v11), que moram no mesmo Worker da Cloudflare e sobem juntos, num comando só (parte B). **A chave da Cloudflare nunca vem para a conversa:** ela fica num segredo de rede do ambiente do Claude Code, que a rede põe nos pedidos à Cloudflare; vale só para os Workers do Safra e vence em 28/02/2027, e fica para as próximas publicações (C4).

## O que já foi feito (o Claude, 04/12/2026)

- **As suas respostas** estão registradas no log.md (entrada "respostas do Otávio ao pedido 25") e na resposta do pedido.
- **O que está no ar** foi lido só para leitura (`wrangler deployments list`): a versão **c0d8e464-aec6-4248-8539-da9d86a58b87**, publicada em 04/12/2026 às 05h03 UTC (2h03 em Brasília), "Safra · convite para WhatsApp no diagnóstico final": a página do quiz v16, o envio agendado ao Triad CRM (SAFRA_CRM_ENABLED) e a flag fetch_redirect_error. **É a versão de volta** deste roteiro ("Como voltar atrás").
- **O wrangler do repositório** subiu de 4.158.0 para 4.171.0 (commit 25.8), e a flag fetch_redirect_error continua no wrangler.toml.
- **Os testes**, com o wrangler novo, na mesma versão do código que foi para a main: migração, garçom, quiz e o ensaio de ponta a ponta (números no log.md e na resposta).
- **O merge** do pull request #9 na main, feito pelo Claude a seu pedido.

## O que muda no ar e o que não muda

| Peça | Muda? |
|---|---|
| O banco (Supabase) | **Sim, antes de tudo:** a migração 006 (parte A). Só cria coisas novas: a lista das 19 etapas, três tabelas vazias (etapas_vistas, barreiras_contato, escolhas_cookies), a cota do dia, a porta registrar_medicao e as leituras sem dado pessoal. Nenhuma tabela, função ou permissão de antes muda. |
| O garçom (/api/) | **Sim:** v8. Uma porta nova, POST /api/medicao. As portas de antes e o envio agendado ao Triad CRM não mudam. |
| A página do quiz (/analise/) | **Sim:** v17. Manda as etapas, as barreiras e a escolha dos cookies, sem esperar resposta; põe quiz_etapa e quiz_barreira no dataLayer (numeros e chute como **valores**, ordem 11; a conversa não vai). Nada muda na tela. |
| A política (/politica-de-privacidade/) | **Sim:** v11, com o texto que você aprovou em A0. |
| A landing (/) | Não. |
| O Google Tag Manager e o Google Analytics | Não. Nenhuma tag nova, nenhuma mudança no contêiner. |
| A planilha do SDR e o Triad CRM | Não. |

---

# Parte A · O que você roda no SQL Editor

## A0 · Antes de tudo: o texto da política (você, 5 min)

**Por quê.** A política sobe na mesma publicação da medição (parte B), como o item 7 dela promete. Você pediu para conferir o antes e o depois antes de publicar. O Claude só publica depois da sua palavra no chat.

**Respondida em 04/12/2026:** "texto ok, com um ajuste, e prazo de 14 meses". O que segue já é o texto final, como a pessoa lê na página (entregas/documentos/politica-de-privacidade.md v11). Na v2 deste roteiro, a frase do meio do parágrafo novo era "A gente não junta esses registros com o seu nome, o seu e-mail nem o seu WhatsApp: eles ficam guardados à parte, só com o código da visita, e são lidos em números somados.", e o prazo, "[a definir: prazo de guarda das etapas do diagnóstico]".

**O que muda, como a pessoa lê na página:**

**Item 2, "Que dados a gente coleta", depois da lista do "como o seu time trabalha":**

- Antes: (nada)
- Depois:

> Enquanto você responde, a página registra também quais telas você viu e o tempo entre elas, os campos do contato que o formulário recusou, sem o que você escreveu, e a sua escolha no aviso de cookies (ver item 7).

**Item 7, "Cookies e medição", depois de "A medição que é nossa":**

- Antes (continua igual):

> **A medição que é nossa.** O link pelo qual você chegou leva uma etiqueta de origem e de campanha, e a página cria um código de visita que é esquecido quando você fecha a aba. Esse código só passa a ser ligado a você se você terminar o diagnóstico e enviar o contato. Essa medição não usa cookie, não guarda nada no seu navegador e não depende da sua escolha no aviso.

- Depois (o parágrafo novo, logo abaixo):

> **As etapas do diagnóstico.** Com esse mesmo código, a página registra quais telas do diagnóstico você viu e o tempo entre elas, contado da abertura da página; quando o formulário do contato recusa um campo, qual foi e por quê (por exemplo, o e-mail em branco), nunca o que você escreveu; e a sua escolha no aviso de cookies. Esses registros ficam guardados à parte, só com o código da visita, sem o seu nome, o seu e-mail nem o seu WhatsApp. Se você enviar o contato, esse código também fica no seu cadastro. Mesmo assim, a gente lê as etapas só em números somados e não as usa para olhar a visita de uma pessoa. Servem para ver em que ponto o diagnóstico perde gente e para melhorá-lo. Ficam guardados por 14 meses. Se você aceitar a medição no aviso de cookies, o Google Analytics recebe também essas etapas e os campos recusados, sem nada que mostre o que você respondeu, sem o que você escreveu e sem o código da visita.

**Item 8, "Por quanto tempo os dados ficam guardados", no fim do primeiro parágrafo:**

- Antes: "... Os dados que vão à Meta ficam guardados pelas regras da Meta, e os cookies do Pixel, por até 90 dias no seu navegador."
- Depois: o mesmo, mais:

> Os registros das etapas do diagnóstico (item 7) ficam guardados por 14 meses.

**Os seus cinco pontos, um a um:** o que é medido (telas, tempo entre elas, campo recusado sem o que foi digitado, escolha no aviso): sim. Nada ligado a nome, e-mail ou telefone: dito como de fato acontece, com o código no cadastro de quem envia o contato e a leitura só em números somados (pergunta 21, resolvida pela sua frase). Para quê: sim. Por quanto tempo: 14 meses, pela ficha de fatos (ficha-de-fatos#prazo-de-guarda-etapas; pergunta 22). O Google Analytics para quem aceita: sim. Os dados da empresa continuam fora da política, como você pediu.

**Feito:** a ficha de fatos v9 com o campo prazo-de-guarda-etapas; a política v11, que o cita nos itens 7 e 8; a montagem conferida (a página mostra a frase nova e "14 meses" nos dois lugares, sem nenhum "[a definir]" das etapas).

## A1 · A migração 006 e a conferência (você, 5 min)

**Por quê.** Cria onde a medição grava. Vem antes do garçom: o garçom v8 grava pela função registrar_medicao, que só existe depois dela. Ela pode rodar a qualquer hora antes da parte B: o que está no ar hoje não usa nada dela e continua igual.

**Faça:**

1. No navegador, entre em supabase.com com sistemadevendassafra@gmail.com, abra o projeto **sistema-de-vendas-safra** e o **SQL Editor**.
2. **New query**. Cole o arquivo inteiro `dados/banco/migracoes/006-etapas-do-quiz.sql`, da main no GitHub (**Copy raw file**), e clique em **Run**.
3. **New query** de novo. Cole o arquivo inteiro `dados/banco/conferir.sql` (v6) e clique em **Run**.

**Deu certo se:** a migração termina sem erro e o conferir.sql mostra, na última linha, **true** e **22 de 22**. A linha 6 tem de sair assim:

| n | conferencia | encontrado | ok |
|---|---|---|---|
| 6 | service_role pode só isto | funcao leads_para_planilha, funcao safra_crm_claim, funcao safra_crm_finish | true |
| 99 | tudo certo | 22 de 22 | true |

**A linha 6, antes e depois.** Com a migração 005 no banco (aplicada no ar até 04/12/2026), a conferência v5 dá **20 de 21** (foi o que um ensaio local da sessão do painel deu, numa cópia do banco): só a linha 6 dá false, porque a 005 deu à chave secreta (service_role) as duas funções da fila do CRM, e a v5 esperava só a função da planilha. A v6 espera as três; a 006 não dá nada à chave secreta, então a lista da linha 6 já sai completa. Reproduzido na máquina, num banco com as migrações 001 a 005, como o do ar:

| Banco | Conferência | Resultado | Linhas com false | Linha 6 |
|---|---|---|---|---|
| 001 a 005 (o de hoje) | v5 | 20 de 21 | 6 | false |
| 001 a 005, antes da 006 | v6 | 19 de 22 | 4, 8 e 22 (as da 006) | true |
| 001 a 006 | v6 | **22 de 22** | nenhuma | true |

Se quiser ver a linha 6 passar antes de rodar a 006, rode o conferir.sql v6 antes do item 2: tem de dar 19 de 22, só com as linhas 4, 8 e 22 em false.

**Se der errado:**
- A migração roda numa transação só: se der erro, nada mudou no banco. Copie a mensagem em vermelho para o Claude. Se a mensagem for "migração 004 não encontrada", o banco não é o que o repositório registra: pare e avise.
- Se o conferir.sql der menos de 22, traga ao Claude o número das linhas com false e o encontrado delas. A parte B não começa antes de 22 de 22.
- **Não rode de novo a 004 nem a 005.** A 006 pode rodar de novo sem mal nenhum (ela foi testada duas vezes seguidas); as outras duas, não.

**Depois:** diga no chat "A1 ok, 22 de 22". **Feita em 04/12/2026, 19h51:** 22 de 22, com a linha 6 mostrando leads_para_planilha, safra_crm_claim e safra_crm_finish, e a linha 22 confirmando a 006 (antes, o "22 de 22" da resposta ao v2 não valia: a 006 não tinha rodado).

---

# Parte B · O que o Claude publica

## B1 · O que precisa existir antes (o Claude confere, 2 min)

1. A0 respondida e A1 com 22 de 22, ditas por você no chat.
2. O que sobe é a main (com o código testado do pedido 25) mais a política v11 e a ficha v9: `git diff` entre a main e o commit publicado, nas pastas de código (entregas/garcom, entregas/quizzes/quiz-01/pagina, entregas/prototipo-funil-01, entregas/documentos/politica-de-privacidade.md, base/ficha-de-fatos.md, dados/banco, nucleo/ferramentas), não mostra nada além da política e da ficha. O commit publicado fica num pull request para o seu merge.
3. A chave na variável **CLOUDFLARE_API_TOKEN** do ambiente e **nenhum segredo de rede de api.cloudflare.com** em Network secrets (resposta à pergunta 26, opção a). **O segredo de rede não serve para publicar arquivos:** ele troca também a chave temporária do envio (401 no envio, 04/12/2026 e 18/11/2026). O Claude confere, sem mostrar o valor: (a) que a rede não troca mais a chave: uma chave falsa mandada a api.cloudflare.com é recusada pela Cloudflare; (b) que a chave da variável é aceita. Variável nova só chega a uma sessão nova: se (b) falhar, a publicação continua numa sessão nova, por este roteiro.
4. `wrangler whoami`: a conta do Safra (o e-mail e o ID da conta não vão para arquivo, log nem resposta).
5. `wrangler deployments list --config entregas/prototipo-funil-01/wrangler.toml`: a versão no ar ainda é a **c0d8e464-aec6-4248-8539-da9d86a58b87**. Se for outra, o Claude **para e pergunta**: alguém publicou depois de 04/12/2026, 05h03 UTC.

## B2 · A publicação (o Claude, 5 min)

**Por que o quiz não sai do ar.** O garçom e as páginas são um Worker só. O `wrangler deploy` envia a versão nova inteira e só então a Cloudflare troca a que atende, de uma vez, sem janela fora do ar (foi assim em todas as publicações desde 09/11/2026). Na troca:
- quem já está no meio do quiz continua na página que carregou (a v16), e ela funciona igual com o garçom v8, porque as portas que ela usa não mudaram;
- quem abre depois recebe a v17, que já encontra a porta nova e o banco pronto;
- se a medição falhar por qualquer motivo, a página não espera nem avisa: o quiz segue, e só a medição daquela tela se perde.

**Faça (o Claude, na ordem):** `node entregas/prototipo-funil-01/montar-site.mjs` e depois `wrangler deploy --config entregas/prototipo-funil-01/wrangler.toml`, com `WRANGLER_SEND_METRICS=false` e o wrangler do repositório (4.171.0). Anota o **Version ID novo**.

**Deu certo se:** a saída mostra o Current Version ID novo, os três limitadores de sempre (LIMITE_FIM_QUIZ, LIMITE_EVENTO, LIMITE_REGISTRO), SAFRA_CRM_ENABLED como antes e os dois endereços.

**Se der errado:** qualquer erro antes do fim: nada mudou no ar, porque a troca só acontece quando o deploy termina. O Claude para e traz a mensagem. Um 401 ou "Authentication" é a chave: conferir a variável CLOUDFLARE_API_TOKEN e que não voltou segredo de rede de api.cloudflare.com.

## B3 · A conferência do Claude no ar (o Claude, 10 min)

Sem mandar contato: com o Triad CRM ligado, um envio de teste com a caixa marcada iria ao CRM. A conferência é feita como aparelho da equipe (o cookie svs_equipe=1, posto pelo Claude no navegador sem tela), para as linhas dela ficarem marcadas e fora da leitura do funil.

1. https://svsafra.gotriad.com.br/analise/ diz `versao: 17` no comentário do cabeçalho, e /politica-de-privacidade/ mostra o parágrafo "As etapas do diagnóstico".
2. No navegador sem tela, em 375, com o cookie svs_equipe=1 e sem escolher nada no aviso (nada do Google carrega), abre https://svsafra.gotriad.com.br/analise/?utm_source=meta-ads&utm_campaign=funil-01&utm_medium=conferencia&utm_content=aplicar-25&utm_term=conferencia, responde até a tela do contato lembrando dos números, apaga o nome que veio da primeira pergunta, toca uma vez no "Ver meu diagnóstico" com os três campos vazios e fecha. Nenhum contato é mandado.
3. Mostra no chat os pushes do dataLayer, com os valores: **15 quiz_etapa** (nome a contato, com **valores** na ordem 11) e **3 quiz_barreira** (nome, email e telefone, vazio), nenhum com sessão, resposta ou dado pessoal; e confere que as respostas da porta /api/medicao foram 201.
4. Manda um pedido fora do formato (`{}`) a /api/medicao, com a origem do site: tem de voltar **422**.
5. Registra o Version ID novo e a versão de volta (README do protótipo, conexoes.md, log.md e index.md) e diz no chat: "B ok, pode conferir".

**Se algo der errado:** o Claude volta à c0d8e464 ("Como voltar atrás") e avisa você.

**Feita em 04/12/2026, 20h10 a 20h15 (Brasília), numa sessão nova:**

- **B1.** A0 e A1 feitas (22 de 22, 19h51). Entre a main e o commit 9856366, nas pastas de código, só a política, a ficha e este roteiro (que não vai ao site). Nenhum segredo de rede: uma chave falsa mandada a api.cloudflare.com foi recusada pela Cloudflare (1000, "Invalid API Token"); a chave da variável foi aceita (ativa, vence em 28/02/2027, 23h59 de Brasília); nenhum valor mostrado. whoami: "User API Token", lido da variável, na conta do Safra (e-mail e ID não registrados). No ar, a c0d8e464 com 100%.
- **B2.** Montagem "Tudo certo" (depois de instalar as fontes e o wrangler 4.171.0 pelos package-lock, que não vêm numa sessão nova); nenhum "[a definir]" das etapas na política montada (os que sobram são os mesmos da política no ar). `wrangler deploy` às 20h12: 2 arquivos enviados (/analise/ e /politica-de-privacidade/), 333 já no ar; os três limitadores, SAFRA_CRM_ENABLED "true", o envio agendado e os dois endereços; **Current Version ID d7e6f3af-99db-4f00-b7fa-1e89e39d96e0**, com 100% do tráfego. O wrangler avisou de novo que a versão no ar tinha vindo pela API.
- **B3, item 1.** /analise/ diz `versao: 17`; a política no ar mostra "As etapas do diagnóstico" e "14 meses" nos itens 7 e 8.
- **B3, itens 2 e 3** (20h13, Chromium sem tela em 375, cookie svs_equipe=1, sem escolha no aviso, só o endereço do Safra liberado): da abertura ao contato lembrando dos números, o nome apagado, um toque no "Ver meu diagnóstico" desligado; a tela ficou no contato e **nenhum fim de quiz saiu** (o envio do contato estava também barrado no navegador). No dataLayer, **15 quiz_etapa** (nome 1 a contato 15, com **valores** na ordem 11) e **3 quiz_barreira** (nome, email e telefone, vazio), só com event, etapa_id, etapa_ordem e segundos_desde_inicio, ou event, campo e motivo; mais o quiz_iniciado de antes. **18 respostas 201** da /api/medicao (as 15 etapas e as 3 barreiras), e o inicio_quiz de sempre (201). A página no ar põe equipe: true em cada envio quando o cookie svs_equipe=1 está no navegador (lido no código no ar); a marca no banco se confere na C2.
- **B3, item 4** (20h14): `{}` à /api/medicao com a origem do site: **422**, "pacote recusado".
- **Achado:** o navegador pediu static.cloudflareinsights.com (barrado pela conferência). A Cloudflare injeta o script dela nas três páginas (/, /analise/ e /politica-de-privacidade/) quando o pedido vem de navegador (com Accept: text/html); sem esse cabeçalho, não injeta. Não está em nenhum arquivo montado, e a landing nem foi reenviada: é configuração do domínio, e a volta à c0d8e464 não muda nada. Pergunta 28 da resposta do pedido 25.

---

# Parte C · O que você confere

**Feita em 04/12/2026 (respostas do Otávio):** a C1 no celular do Otávio (com utm_content celular-otavio): as 15 etapas com equipe = true e as barreiras de nome, e-mail e telefone, vazio, duas rodadas (6 linhas), porque ele tocou duas vezes; a C2 com a conferência do Claude e a recusa medicao · formato; a C3 com a leitura desde 23:13 UTC, 168 aberturas de antes da medição fora da leitura, 2 sessões da equipe e a cota 0; a C4, a variável no ambiente e nenhum segredo de rede de api.cloudflare.com. A primeira sessão de gente de verdade já entrou na leitura (uma só: nada a concluir).

## C1 · No seu celular, como aparelho da equipe (você, 5 min)

**Por quê.** O toque no botão desligado foi conferido no Chromium; no Safari do iPhone, só num iPhone (pergunta 12). **Mudou na v7:** o Otávio não tem iPhone; a C1 é no celular dele, com o mesmo link, e o `utm_content=iphone` fica só como a etiqueta da sessão. A barreira no Safari do iPhone segue sem conferência: a conferência no WebKit do Playwright, com o perfil de iPhone, não rodou (o download do WebKit foi barrado pela rede do ambiente (403 em cdn.playwright.dev e playwright.download.prss.microsoft.com)).

**Faça:**

1. No seu celular, abra **https://svsafra.gotriad.com.br/analise/?equipe=1&utm_source=meta-ads&utm_campaign=funil-01&utm_medium=conferencia&utm_content=iphone&utm_term=conferencia**. O `utm_content=iphone` serve só para achar a sua sessão no banco.
2. No aviso de cookies, toque **Aceitar**: a marca da equipe (o cookie svs_equipe=1) é gravada pelo Tag Manager, que só carrega depois do Aceitar. Faça isso antes de começar o quiz.
3. Responda até a tela do contato. Apague o nome, deixe o e-mail e o WhatsApp vazios e toque **uma vez** no "Ver meu diagnóstico" apagado.
4. **Não preencha nem envie o contato.** Feche a aba.

**Onde você olha o resultado:** no SQL Editor, com a consulta da C2, logo depois. Têm de aparecer:
- as linhas **etapa** com `utm_content` **iphone** (ordem 1 a 15, de nome a contato; a 11 é numeros ou chute, conforme a sua resposta), todas com **equipe = true**;
- três linhas **barreira** com **iphone** e equipe = true: nome · vazio, email · vazio e telefone · vazio, na hora do toque.

**Se der errado:** sem nenhuma linha iphone, o envio não chegou: diga ao Claude a hora. Com as etapas e sem a barreira, o toque no seu celular não foi contado: diga ao Claude qual celular e qual navegador. Com equipe = false, a marca não foi gravada (o Aceitar veio depois do começo, ou o Tag Manager não grava a marca com ?equipe=1): a sessão entra na leitura do funil como uma pessoa qualquer, e é só uma.

## C2 · As linhas no banco (você, só leitura, 2 min)

**Faça:** no SQL Editor, **New query**, cole e **Run**:

```
select 'etapa' as tipo, v.ordem::text as ordem, v.etapa as item, v.segundos::text as segundos,
       v.utm_medium || ' · ' || v.utm_content || ' · ' || v.utm_term as utm, v.equipe, v.gravado_em
  from public.etapas_vistas v where v.gravado_em > timestamptz '2026-12-04 23:00:00+00'
union all
select 'barreira', '', b.campo || ' · ' || b.motivo, '',
       coalesce((select x.utm_content from public.etapas_vistas x where x.id_sessao = b.id_sessao limit 1), ''), b.equipe, b.gravado_em
  from public.barreiras_contato b where b.gravado_em > timestamptz '2026-12-04 23:00:00+00'
union all
select 'recusa', '', r.porta || ' · ' || r.motivo, r.quantas::text, '', null, r.ultima_em
  from public.recusas r where r.porta = 'medicao'
order by gravado_em;
```

**Deu certo se:**
- as 15 etapas da conferência do Claude (B3), com conferencia · aplicar-25 · conferencia e **equipe = true** (a 11 é numeros: no banco, numeros e chute continuam separadas; só o dataLayer manda valores);
- as três barreiras da conferência do Claude, com aplicar-25 e equipe = true;
- as linhas do seu celular (C1, com iphone);
- a recusa medicao · formato com 1 na coluna segundos (nessa linha, ela mostra quantas recusas houve no dia), a do pedido fora do formato da B3.

Se pessoas de verdade estiverem no quiz, aparecem também linhas delas, com equipe = false: é a medição funcionando.

## C3 · A consulta pronta (você, só leitura, 2 min)

**Faça:** **New query**, cole o arquivo inteiro `dados/banco/ler-funil-do-quiz.sql` e **Run**.

**Deu certo se:** sai a tabela com as quatro partes (0 · periodo, 1 · funil, 2 · cookies, 3 · barreiras). Na parte 0, "leitura desde" mostra a hora da primeira etapa gravada (o que veio antes fica de fora, contado em "aberturas do quiz de antes da medição por etapa") e "sessões de aparelhos da equipe" conta pelo menos 2, a do Claude e a do seu celular. Logo depois da publicação, o funil tem poucas sessões: os números de verdade aparecem com as horas.

## C4 · A chave de publicação (você, 2 min)

**Mudou na v5, pela sua resposta à pergunta 26.** A chave de publicação mora na variável **CLOUDFLARE_API_TOKEN** do ambiente, e não no segredo de rede, porque o segredo de rede troca a chave temporária do envio dos arquivos. Você pôs a chave na variável; o segredo de rede de api.cloudflare.com sai antes da publicação (B1 item 3). A variável fica até 28/02/2027, quando a chave vence (só vale para os Workers do Safra).

**Faça:**

1. Nas configurações do ambiente, a variável fica. Em Network secrets, nenhum segredo de api.cloudflare.com (o "Cloudflare API token (Workers)" sai na B1, item 3): com os dois, a publicação dá 401 no envio dos arquivos.
2. Se quiser, no painel da Cloudflare (**My Profile → API Tokens**), confira se a chave antiga, a recusada em 04/12/2026 ("Invalid access token"), ainda aparece; se aparecer, **Delete**. A chave nova (a que vence em 28/02/2027) fica.
3. Antes de 28/02/2027, uma chave nova com o mesmo alcance, no lugar da que vence (pendência no log.md).

**Deu certo se:** a variável continua nas configurações e não há segredo de rede de api.cloudflare.com.

---

## Como ler o funil depois

Rode `dados/banco/ler-funil-do-quiz.sql` no SQL Editor quando quiser: só lê, não tem dado pessoal e pode rodar quantas vezes for preciso. A data de começo está numa linha só, logo no começo (desde); vem com 2026-12-03 12:40 UTC (o começo dos anúncios, 9h40 de Brasília), e a leitura de fato começa na primeira etapa gravada. Como ler cada parte está no começo do arquivo.

Duas leituras com cuidado, nos primeiros dias: (a) quem estava com a página v16 aberta na hora da publicação aparece como quem parou na abertura, se a abertura dele entrou depois da primeira etapa gravada (são poucos minutos); leia a partir do dia seguinte à publicação, ou troque a linha desde; (b) nada é conclusão abaixo de uma amostra mínima (CLAUDE.md, aprendizados/): o que sair daqui vira ficha de aprendizado com status hipótese até ter número.

---

## Como voltar atrás

**O freio de mão, sem publicar nada (você, 1 min).** Se a medição gravar o que não devia, ou crescer demais, ela para sozinha no banco, sem mexer no site:

```
revoke execute on function public.registrar_medicao(jsonb) from anon;
```

O garçom passa a responder 502 à página, que não espera nem avisa: o quiz segue igual, e nada mais é gravado nas tabelas da medição (as recusas aparecem como medicao · banco-falhou na tabela recusas). Para religar: `grant execute on function public.registrar_medicao(jsonb) to anon;`.

**A versão anterior inteira (o Claude, 2 min).** `wrangler rollback c0d8e464-aec6-4248-8539-da9d86a58b87 --config entregas/prototipo-funil-01/wrangler.toml`, com a chave da variável CLOUDFLARE_API_TOKEN (que fica no ambiente até 28/02/2027). O site e o garçom voltam juntos: a página v16, o garçom de antes, a política v9 (sem a medição das etapas) e o envio agendado ao Triad CRM como estava. **O banco fica com a 006:** nada de antes a usa, e ela fica parada. Não rode a 004 nem a 005 de novo.

**Deu certo se:** /analise/ volta a dizer `versao: 16` e `wrangler deployments list` mostra a c0d8e464 com 100% do tráfego.

**Se der errado:** um 401 é a chave: conferir a variável CLOUDFLARE_API_TOKEN nas configurações do ambiente. Se falhar por outro motivo, o Claude não tenta outro caminho e avisa você com a mensagem.

**Desfazer a 006 no banco** não é preciso para voltar o site, e apagaria a medição já gravada: só com pedido seu, e o Claude escreve o arquivo à parte.

---

## Fontes

- prompts/25-etapas-do-quiz.md (o pedido, o adendo e o ponto da linha 6) e prompts/25-etapas-do-quiz-resposta.md (a lista das etapas, o abuso e como ele é segurado, a política, as perguntas e as suas respostas).
- dados/banco/migracoes/006-etapas-do-quiz.sql; dados/banco/conferir.sql v6; dados/banco/ler-funil-do-quiz.sql v1; dados/banco/README.md v8, "As etapas do quiz".
- entregas/garcom/garcom.mjs v8 e README.md v8; entregas/quizzes/quiz-01/pagina/index.html v17 e README.md v17; entregas/documentos/politica-de-privacidade.md v11; base/ficha-de-fatos.md v9 (prazo-de-guarda-etapas); nucleo/ferramentas/ensaio/ensaio.mjs v18 (seção 12d); nucleo/ferramentas/prototipo/package.json (wrangler 4.171.0).
- entregas/prototipo-funil-01/APLICAR-24.md v3 (o jeito de publicar e a volta, que este roteiro repete); log.md, entradas de 04/12/2026 (o pedido 25 e as respostas do Otávio, com a versão no ar).
- Versão 8 (04/12/2026): a parte C feita; a pergunta 12 respondida (o Chromium basta); o roteiro concluído.
- Versão 7 (04/12/2026, 20h35): a C1 no celular do Otávio, sem iPhone; o WebKit barrado pela rede; a C2 com a janela fixa.
- Versão 6 (04/12/2026, 20h15): a parte B feita (d7e6f3af), com o achado do Web Analytics da Cloudflare.
- Versão 5 (04/12/2026): a chave de publicação na variável, sem segredo de rede (pergunta 26), e o A1 feito às 19h51.
- Versão 4 (04/12/2026, 19h27): a parte B parada no envio dos arquivos, com a chave no segredo de rede; a C4 em espera.
- Versão 3 (04/12/2026): as respostas ao v2 (A0, A1, perguntas 21 a 24), com a C4 mantendo o segredo de rede.
- Versão 2 (04/12/2026): as três partes, antes das respostas a A0, A1 e às perguntas 21 a 24; com o texto proposto da política (v10) e a C4 tirando também o segredo de rede.
- Versão 1 (04/12/2026): o mesmo roteiro em sete passos, com o merge e os testes pelo Otávio, a chave lida no Terminal do Mac e duas respostas pendentes; substituída por esta depois das respostas.
