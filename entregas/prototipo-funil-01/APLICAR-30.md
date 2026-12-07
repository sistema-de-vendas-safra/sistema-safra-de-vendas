---
id: prototipo-funil-01-aplicar-30
versao: 2
status: rascunho
aprovado_por:
  otavio: pendente
depende_de:
  - id: decisoes
    versao: 26
  - id: planta-do-banco
    versao: 8
  - id: banco-migracao-008
    versao: 1
  - id: banco-conferir
    versao: 9
  - id: garcom
    versao: 9
  - id: quiz-01-pagina
    versao: 21
  - id: landing-page-02
    versao: 11
  - id: politica-de-privacidade
    versao: 13
  - id: registro-de-versoes
    versao: 5
  - id: ensaio-prototipo-funil-01
    versao: 23
  - id: prototipo-funil-01
    versao: 30
desatualizado: true
---

# APLICAR-30 · a marca do clique na visita

Roteiro para levar ao ar o pedido 30 (prompts/30-marca-do-clique-na-visita.md; decisão do Otávio #140, em base/decisoes.md): a visita grava, na coluna fbclid do próprio evento de visita, uma marca do código do clique da Meta, feita pelo garçom com uma chave secreta, na landing e no quiz; e a landing grava na visita a origem completa (as cinco utm).

**Versão 1 (07/12/2026): nada feito no ar.** O Claude parou antes de publicar, como o pedido manda. Falta: a chave (A1), a migração 008 (A2), a aprovação da política v13 (A3) e o merge com o "pode publicar" (A4). **Em 07/12/2026, com as respostas do Otávio** (prompts/30-marca-do-clique-na-visita-respostas-do-otavio.md; #141): a A1 e a A2 feitas pelo Otávio ("A1 feita. A2 feita, 24 de 24."); a A3 aprovada ("P1, P2 e P3 aprovados como estão."; o jurídico aprovou o P3) e aplicada pelo Claude na política v13; a A4 pelo Claude, numa exceção à regra 7 que o Otávio autorizou só para esta publicação, com o "Pode publicar." na mesma mensagem.

**Versão 2 (07/12/2026): as partes A e B feitas.** O merge do #15 na main pelo Claude, no commit 8499d11f9772b26965b00498f383b634aba5fc3d. **No ar desde 07/12/2026, 12h41min25s em Brasília (15h41min25s UTC): a versão b35d875a-20ee-44ba-aa4e-2f85dcfedc4c da Cloudflare**, com o garçom v9, o quiz v21, a landing v11 e a política v13. A versão de volta é a 714deb48-fd1c-4b64-9758-5c6fc60afe4d (a 00524a0a com a chave da A1, criada pelo painel às 12h10min39s). Conferida no ar, 66 de 66. As consultas da C1 e da C2 já com a hora. Correção da B1, passo 4: o cofre tem cinco segredos, e não quatro; o quinto é SAFRA_CRM_WEBHOOK_URL, o endereço do envio ao Triad CRM, que já estava na 00524a0a (entregas/garcom/crm-outbox.mjs). Falta a parte C, sua.

O que vai ao ar:

- **A marca do clique (#140).** Quando o endereço traz o fbclid (o código que a Meta põe no link do anúncio), a landing e o quiz mandam o código na visita. O garçom v9 troca o código por uma marca antes de gravar: os 32 primeiros caracteres, de 0 a 9 e de a a f, de um HMAC-SHA256 do código com a chave CHAVE_MARCA_DO_CLIQUE, que só o garçom tem. A marca é diferente para cada clique e não volta a ser o código. No banco, a visita guarda só a marca; a migração 008 grava vazio qualquer outra coisa, mesmo um código inteiro que escapasse. O painel conta as visualizações de página pelas marcas diferentes.
- **O quiz passa a mandar a visita** quando abre, antes do início do quiz, com as mesmas etiquetas (quiz-01, versão 3), a mesma sessão e as cinco utm. Até a v20, mandava só o início.
- **A landing manda a origem completa** na visita: além de utm_source e utm_campaign, utm_medium, utm_content e utm_term, saneadas como no quiz.
- **O que não muda:** o início do quiz e o clique continuam sem fbclid; o fim do quiz continua com o código inteiro, só para o envio do servidor à Meta (#121), e só ele vai ao Triad CRM e à planilha. Nada muda na tela, no dataLayer, no Google Tag Manager, no Google Analytics nem no Pixel.

**Nenhum lead de teste no quiz publicado:** o envio ao Triad CRM está ligado. A conferência no ar (B3) é como aparelho da equipe, com o envio do contato e dos eventos e o pedido ao Google segurados no próprio navegador.

## O que muda no ar e o que não muda

| Peça | Muda? |
|---|---|
| O banco (Supabase) | **Sim, antes de tudo:** a migração 008 refaz uma função, registrar_evento (v3): a visita aceita a marca no campo fbclid. Nenhuma tabela, restrição, permissão nem linha muda (A2). |
| O cofre do Worker | **Sim, antes de publicar:** um segredo novo, CHAVE_MARCA_DO_CLIQUE (A1). Os três de antes não mudam. |
| O garçom (/api/) | **Sim:** v9. Faz a marca na visita; sem a chave, grava a visita com o fbclid vazio e registra "fbclid: sem-chave" no log. O resto, como a v8. |
| A página do quiz (/analise/) | **Sim:** v21, ainda a versão b (no banco, versão 3). A visita ao abrir, com o fbclid. Nada muda na tela. |
| A landing (/) | **Sim:** v11. A visita com as cinco utm e o fbclid. Nada muda na tela. No banco, continua a versão 1. |
| A política (/politica-de-privacidade/) | **Sim, se você aprovar (A3):** a v13, com os trechos P1 a P3 de prompts/30-marca-do-clique-na-visita-resposta.md. Sem a aprovação, a publicação espera. |
| O Google Tag Manager, o Google Analytics e o Pixel | Não. A marca fica só no nosso banco. |
| A planilha do SDR e o Triad CRM | Não. Eles leem só o fim do quiz (migrações 005 e 007), que continua como está. |

---

# Parte A · O que você faz

## A1 · A chave da marca (você, 5 min)

**Feita pelo Otávio (07/12/2026):** "A1 feita."

**Por quê.** O garçom v9 precisa da chave para fazer a marca. Sem ela, nada quebra: a visita é gravada com o fbclid vazio, e o painel não conta essas visitas pela marca. Pôr a chave antes de publicar não muda nada no ar: o garçom de hoje (v8) não lê esse segredo.

**A regra:** o valor nasce no seu computador, vai direto para o cofre da Cloudflare e não passa pelo chat, por arquivo, pelo repositório, pelo Drive, por e-mail nem por bloco de notas. Ninguém precisa ver o valor, nem você.

**Antes de começar, no Windows:** em Configurações, Sistema, Área de transferência, deixe **desligado** o "Compartilhar entre dispositivos" (ou "Sincronizar entre dispositivos"), para a chave não ir à sua conta da Microsoft. O "Histórico da área de transferência" pode ficar como está: o passo 4 limpa.

**Faça:**

1. **Gerar a chave, sem ela aparecer na tela.**
   - **No Windows:** abra o **Windows PowerShell** (menu Iniciar, digite PowerShell). Cole esta linha inteira e aperte Enter:

     ```powershell
     $b = New-Object byte[] 32; [Security.Cryptography.RandomNumberGenerator]::Create().GetBytes($b); (($b | ForEach-Object { $_.ToString('x2') }) -join '') | Set-Clipboard; Remove-Variable b
     ```

   - **No Mac:** abra o **Terminal**. Cole esta linha e aperte Enter:

     ```bash
     openssl rand -hex 32 | tr -d '\n' | pbcopy
     ```

   Nada aparece na tela: a chave, com 64 caracteres sorteados, fica só na área de transferência. **Daqui até o passo 3, não copie mais nada.** Se copiar algo por engano, rode a linha de novo: sai outra chave.

2. **Abrir o cofre do Worker.** No navegador, entre em dash.cloudflare.com com a conta do Safra. Abra **Workers & Pages** (no menu Compute), clique em **safra-prototipo-funil-01**, depois em **Settings** e em **Variables and Secrets**.
3. **Guardar a chave.** Clique em **+ Add**. Em **Type**, escolha **Secret**. Em **Variable name**, digite exatamente `CHAVE_MARCA_DO_CLIQUE`. Em **Value**, cole (Ctrl+V no Windows, Cmd+V no Mac). Clique em **Deploy** (o painel pode chamar de "Save and deploy"). Não copie o valor de volta e não clique para mostrá-lo.
4. **Limpar a área de transferência.**
   - **No Windows**, no mesmo PowerShell:

     ```powershell
     cmd /c "echo off | clip"
     ```

     Depois aperte **Windows + V**. Se a chave aparecer no histórico, clique nos três pontinhos dela e em **Excluir** (ou em **Limpar tudo**).
   - **No Mac**, no mesmo Terminal:

     ```bash
     pbcopy < /dev/null
     ```

5. **Diga no chat:** "A1 feita". Só isso, sem o valor.

**Deu certo se:** em Variables and Secrets aparece **CHAVE_MARCA_DO_CLIQUE**, do tipo **Secret**, com o valor escondido, ao lado dos três segredos de antes (SUPABASE_CHAVE_PUBLICAVEL, SUPABASE_CHAVE_SECRETA e CHAVE_PLANILHA) e das variáveis comuns, que não mudam. Ctrl+V (ou Cmd+V) num campo de texto não cola nada.

**O que acontece no ar.** Ao guardar um segredo, a Cloudflare cria uma versão nova do Worker, com o mesmo programa de hoje e a chave. Para quem visita, nada muda. Essa versão nova vira a versão de volta deste roteiro (B1).

**Onde a chave mora.** Só no cofre do Worker; quem lê é só o garçom. Não precisa de cópia (pergunta da resposta do pedido 30): se um dia a chave vazar ou você quiser trocar, repita os passos 1 a 4 com **Edit** no lugar de **+ Add**. A troca vale na hora, e as marcas mudam dali em diante: o mesmo clique, antes e depois da troca, ganha duas marcas diferentes. Não troque sem motivo.

**Se der errado:**
- Se o valor aparecer em algum lugar (na tela, num arquivo, numa mensagem), gere outra chave e troque com **Edit**. Antes da publicação, trocar não custa nada.
- Se o PowerShell disser que o comando não existe, confira que abriu o **Windows PowerShell**, e não o Prompt de Comando.
- Se o painel não mostrar **Variables and Secrets**, procure **Settings**, depois **Variables**: a Cloudflare muda os nomes de vez em quando. Na dúvida, pare e diga ao Claude o que aparece, sem o valor.

## A2 · A migração 008 e a conferência (você, 5 min)

**Feita pelo Otávio (07/12/2026):** "A2 feita, 24 de 24."

**Por quê.** Ensina o banco a aceitar a marca na visita. Tem de vir **antes** da publicação: com o garçom v9 no ar e sem a 008, o banco recusa toda visita que tiver a marca, e essas visitas se perdem (o quiz e o fim do quiz continuam funcionando). Rodar antes não muda nada no ar: as páginas de hoje não mandam fbclid na visita.

**Faça:**

1. No navegador, entre em supabase.com com a conta do Safra, abra o projeto **sistema-de-vendas-safra** e o **SQL Editor**.
2. **New query**. Cole o arquivo inteiro `dados/banco/migracoes/008-marca-do-clique-na-visita.sql` (no GitHub, no branch claude/sleepy-sagan-mgaosk, o botão **Copy raw file**; ou o SQL que o Claude mandar no chat) e clique em **Run**. Se aparecer o aviso de operação destrutiva ("Potential issue detected"), confirme com **Run this query**: é por causa do `revoke` do fim, que refaz as permissões da própria função, iguais às de antes; nenhuma tabela, coluna ou linha é apagada.
3. **New query** de novo. Cole o arquivo inteiro `dados/banco/conferir.sql` (v9), do mesmo branch, e clique em **Run**.

**Deu certo se:** a migração termina com "Success. No rows returned" e o conferir.sql mostra, na última linha, **true** e **24 de 24**. A linha 24 tem de sair assim:

| n | conferencia | encontrado | ok |
|---|---|---|---|
| 24 | a marca do clique na visita (migração 008) | registrar_evento v3, com a marca do clique na visita | true |
| 99 | tudo certo | 24 de 24 | true |

**Antes e depois.** Se rodar o conferir.sql v9 antes da 008, ele dá **23 de 24**, só com a linha 24 em false ("registrar_evento v2, sem fbclid (falta a 008)"). Depois da 008, 24 de 24.

**Se der errado:**
- A migração roda numa transação só: se der erro, nada mudou. Copie a mensagem em vermelho para o Claude. "migração 004 não encontrada" ou "migração 003 não encontrada" quer dizer que o banco não é o que o repositório registra: pare e avise.
- Se o conferir.sql der menos de 24, traga ao Claude o número das linhas com false e o encontrado delas. A parte B não começa antes de 24 de 24.
- **Não rode de novo a 001 nem a 004:** elas refazem registrar_evento numa versão antiga. Se uma delas rodar, rode a 008 de novo logo depois. A 008 pode rodar de novo sem mal nenhum.

## A3 · A política v13 (você, 5 min)

**Feita (07/12/2026):** "P1, P2 e P3 aprovados como estão. Aplique na política v13." O jurídico aprovou o P3 (#141). O Claude aplicou o texto na v13, com uma linha por trecho no registro de versões (v4); a frase do prazo de guarda das visitas não entrou (pergunta 10).

Os trechos P1 a P3 estão em prompts/30-marca-do-clique-na-visita-resposta.md, com o antes e o depois. A marca é medição nossa, feita antes do clique de aceite, e a política v12 não fala dela: por isso a v13 vai ao ar junto, na mesma publicação, como o item 7 da política promete ("Se a medição mudar, esta política muda antes").

**Faça:** diga no chat "P1 a P3 aprovados" ou mande o ajuste. Com a aprovação, o Claude aplica o texto na v13, com uma linha por trecho no registro de versões, roda de novo a montagem e o ensaio e sobe o commit no mesmo pull request.

**Sem a aprovação, a publicação espera.**

## A4 · O merge e o "pode publicar" (você, 2 min)

**Pela exceção à regra 7 (07/12/2026):** "Autorizo, só para esta publicação, a mesma exceção à regra 7: você mesmo faz o merge do #15 na main, depois de aplicar a v13 e rodar os testes." O merge fica registrado no log.md, com o commit. O passo a passo abaixo é o de antes da exceção.

1. Com a A3 feita e o commit da v13 no pull request #15, faça o merge do #15 na main, no GitHub.
2. No chat: "A1 feita; A2 feita, 24 de 24; pode publicar".

---

# Parte B · O que o Claude publica

## B1 · O que precisa existir antes (o Claude confere, 3 min)

1. A A1, a A2 com 24 de 24 e a A3 ditas por você no chat; a A4 feita.
2. O que sobe é a main depois do merge. Entre ela e o que está no ar (o commit da 00524a0a), nas pastas do site, só o previsto: o garçom, a página do quiz, a landing, a política, os documentos e os READMEs; o wrangler.toml só nos comentários.
3. A chave de publicação na variável **CLOUDFLARE_API_TOKEN**. O Claude confere sem mostrar o valor.
4. `wrangler secret list --config entregas/prototipo-funil-01/wrangler.toml` mostra **só os nomes** dos cinco segredos: CHAVE_MARCA_DO_CLIQUE, CHAVE_PLANILHA, SAFRA_CRM_WEBHOOK_URL, SUPABASE_CHAVE_PUBLICAVEL e SUPABASE_CHAVE_SECRETA (na v1, "quatro", sem o do Triad CRM). Os valores nunca aparecem. Sem a CHAVE_MARCA_DO_CLIQUE, o Claude **para e pede** a A1.
5. `wrangler deployments list --config entregas/prototipo-funil-01/wrangler.toml`: a versão no ar é a **00524a0a-e9c2-4a89-b168-caee59f022c7** ou uma criada depois dela só pela troca de segredo da A1. Essa é a **versão de volta**; o Claude anota o id. Se for outra, o Claude **para e pergunta**.

**Feita (07/12/2026):** a A1, a A2 (24 de 24) e a A3 ditas no chat; a A4 feita (8499d11). Entre o commit da 00524a0a (57895f5) e a main, nas pastas do site, só o previsto; o wrangler.toml só nos comentários. A chave na CLOUDFLARE_API_TOKEN, sem mostrar o valor. Os cinco segredos, só os nomes, com a CHAVE_MARCA_DO_CLIQUE. No ar, a 714deb48, criada pelo painel às 12h10min39s com a mensagem "Add secret: CHAVE_MARCA_DO_CLIQUE", com o mesmo programa da 00524a0a (a mesma etag do script): é a versão de volta.

## B2 · A publicação (o Claude, 5 min)

**Por que o quiz não sai do ar.** O garçom e as páginas são um Worker só, e o `wrangler deploy` troca a versão de uma vez, sem janela fora do ar. O segredo da A1 continua na versão nova. Quem estiver no meio do quiz continua na página que carregou; a visita dela já foi gravada.

**Faça (o Claude, na ordem):** `node entregas/prototipo-funil-01/montar-site.mjs` (tem de terminar com "Tudo certo") e depois `wrangler deploy --config entregas/prototipo-funil-01/wrangler.toml`, com `WRANGLER_SEND_METRICS=false` e o wrangler do repositório. Anota o **Version ID novo** e a **hora exata** que a Cloudflare registrou para ele (`wrangler deployments list`), **em Brasília e em UTC, com os segundos**. A hora vai para o log.md, para o registro de versões (as linhas "a preencher na publicação") e para as consultas da parte C.

**Deu certo se:** a saída mostra o Current Version ID novo, os três limitadores de sempre, SAFRA_CRM_ENABLED como antes e os dois endereços; são enviados /, /analise/ e /politica-de-privacidade/ (o programa da landing não muda nesta versão).

**Se der errado:** qualquer erro antes do fim não muda nada no ar. O Claude para e traz a mensagem.

**Feita (07/12/2026):** montagem "Tudo certo", a partir da main (8499d11). O comando começou às 12h41min17s e terminou às 12h41min29s. **Current Version ID b35d875a-20ee-44ba-aa4e-2f85dcfedc4c, registrada às 12h41min25s em Brasília (15h41min25s UTC)**, com 100% do tráfego. 3 arquivos enviados (/, /analise/ e /politica-de-privacidade/), 332 já no ar; os três limitadores, SAFRA_CRM_ENABLED "true", o envio agendado e os dois endereços como antes; os cinco segredos na versão nova. /analise/ diz `versao: 21`.

## B3 · A conferência do Claude no ar (o Claude, 10 min)

Sem mandar contato e sem gravar visita. No navegador sem tela, como aparelho da equipe (o cookie svs_equipe=1), com o envio do contato e dos eventos (/api/fim-quiz e /api/evento) **e o pedido ao www.googletagmanager.com segurados no próprio navegador**, respondidos ali mesmo: nada sai para o garçom, o banco, o Triad CRM, o Google ou a Meta. Só as etapas vão ao banco, marcadas como da equipe.

1. https://svsafra.gotriad.com.br/analise/?utm_source=meta-ads&utm_campaign=funil-01&fbclid=IwAR_conferencia_30 diz `versao: 21` no comentário do cabeçalho. Ao abrir, saem dois eventos segurados: a visita, com versao_entrega 3, as utm e o fbclid como veio, e o início do quiz, sem fbclid. A tela é a da b, sem mudança.
2. https://svsafra.gotriad.com.br/?utm_source=meta-ads&utm_campaign=funil-01&utm_medium=paid_social&utm_content=video-01&fbclid=IwAR_conferencia_30: a visita segurada leva as cinco utm e o fbclid. A tela é a da v10, sem mudança; as chamadas levam ao quiz com o fbclid, como antes.
3. Sem nada no endereço, a visita das duas páginas vai sem o campo fbclid.
4. https://svsafra.gotriad.com.br/politica-de-privacidade/ com o texto da v13.
5. Registra o Version ID, a hora (Brasília e UTC) e a versão de volta no log.md, no registro de versões, no README do protótipo, em conexoes.md e no index.md, e diz no chat: "B ok, pode conferir", com as consultas da parte C já com a hora.

A marca no banco não é conferida pelo Claude: isso exigiria gravar uma visita de teste. Quem confere é você, na parte C, com o tráfego de verdade, só em números.

**Se algo der errado:** o Claude volta à versão de volta ("Como voltar atrás") e avisa você.

**Feita (07/12/2026, das 12h41min51s às 12h43min53s): 66 de 66.** O quiz em 375 (qualificado) e em 1440 (faturamento abaixo de R$ 50 mil), a landing em 375 e em 1440, a política e as duas páginas sem nada no endereço, com utm_content aplicar-30 e o fbclid IwAR_conferencia_30. Os passos 1 a 4 conferidos; a tela é a da b; o fim do quiz continua com o fbclid inteiro. Só a /api/medicao foi ao site, marcada como da equipe; o resto ficou no navegador, e o único endereço barrado foi o script da Cloudflare.

---

# Parte C · O que você confere

## C1 · A marca nas visitas depois da hora (você, só leitura, 2 min)

Espere umas 20 visitas vindas dos anúncios (umas horas). No SQL Editor, **New query**, cole e clique em **Run**. A hora já é a da publicação: 07/12/2026, 12h41min25s em Brasília, 15h41min25s UTC.

```sql
select entrega,
       pg_catalog.count(*) as visitas,
       pg_catalog.count(*) filter (where fbclid ~ '^[0-9a-f]{32}$') as com_marca,
       pg_catalog.count(*) filter (where fbclid = '') as sem_marca,
       pg_catalog.count(*) filter (where fbclid <> '' and fbclid !~ '^[0-9a-f]{32}$') as fora_do_formato,
       pg_catalog.count(distinct fbclid) filter (where fbclid <> '') as marcas_diferentes,
       pg_catalog.count(*) filter (where utm_medium <> '') as com_utm_medium
  from public.eventos
 where tipo = 'visita' and utm_source = 'meta-ads'
   and gravado_em >= timestamptz '2026-12-07 15:41:25+00'
 group by 1
 order by 1;
```

**Deu certo se:** aparecem as duas entregas, landing-page-02 e quiz-01; **fora_do_formato é 0** nas duas; e com_marca é a maior parte das visitas. Se com_marca for 0 com muitas visitas, a chave não chegou ao garçom: diga ao Claude (o log do garçom diz "fbclid: sem-chave"). com_utm_medium conta as visitas com a origem completa; na landing, depende de os anúncios terem utm_medium no link. Só números, sem dado pessoal.

## C2 · Nenhum código inteiro na visita (você, só leitura, 1 min)

```sql
select pg_catalog.count(*) as visitas_com_codigo_inteiro
  from public.eventos v
 where v.tipo = 'visita' and v.fbclid <> ''
   and exists (select 1 from public.eventos f
                where f.tipo = 'fim_quiz' and f.fbclid <> '' and f.fbclid = v.fbclid);
```

**Deu certo se:** 0. O fim do quiz guarda o código inteiro; a visita, só a marca, que nunca é igual a ele.

Poucas visitas não dizem nada sobre a contagem do painel (CLAUDE.md, aprendizados/, amostra mínima).

---

## Como voltar atrás

**As páginas e o garçom de antes (o Claude, 2 min).** `wrangler rollback 714deb48-fd1c-4b64-9758-5c6fc60afe4d --config entregas/prototipo-funil-01/wrangler.toml`, com a chave da variável CLOUDFLARE_API_TOKEN. Voltam o garçom v8, o quiz v20, a landing v10 e a política v12: a visita volta a ir sem fbclid, e a da landing, só com utm_source e utm_campaign. **A migração 008 pode ficar** no banco: as páginas de antes não mandam fbclid na visita, e a 008 aceita a visita sem ele, como a v2. **A chave pode ficar** no cofre: o garçom v8 não a lê. A hora da volta também vai para o log.md e para o registro de versões.

**Deu certo se:** /analise/ volta a dizer `versao: 20` e `wrangler deployments list` mostra a versão de volta com 100% do tráfego.

**Para tirar a chave** (só se você quiser): no painel da Cloudflare, Variables and Secrets, apagar CHAVE_MARCA_DO_CLIQUE. Com o garçom v9 no ar, isso faz as visitas voltarem a ser gravadas com o fbclid vazio, sem quebrar nada.

---

## Fontes

- prompts/30-marca-do-clique-na-visita.md (o pedido), prompts/30-marca-do-clique-na-visita-resposta.md (os trechos da política, os testes e as perguntas) e prompts/30-marca-do-clique-na-visita-respostas-do-otavio.md (as respostas, a aprovação da v13 e a exceção à regra 7).
- base/decisoes.md v26 (#140 e #141); dados/planta/planta.md v8; entregas/documentos/politica-de-privacidade.md v13.
- dados/banco/migracoes/008-marca-do-clique-na-visita.sql; dados/banco/conferir.sql v9; dados/banco/README.md v12.
- entregas/garcom/ (v9); entregas/quizzes/quiz-01/pagina/ (v21); entregas/landings/landing-page-02/ (v11); entregas/registro-de-versoes/ (v4); nucleo/ferramentas/ensaio/ (v23).
- entregas/prototipo-funil-01/APLICAR-29.md v2 (o jeito de publicar, a conferência como aparelho da equipe e a volta, que este roteiro repete) e LIGAR.md, parte 3 (a CHAVE_PLANILHA, gerada do mesmo jeito).
