---
id: prototipo-funil-01-aplicar-29
versao: 2
status: rascunho
aprovado_por:
  otavio: pendente
depende_de:
  - id: decisoes
    versao: 24
  - id: aviso-de-cookies
    versao: 5
  - id: politica-de-privacidade
    versao: 12
  - id: banco-catalogo-prototipo
    versao: 4
  - id: quiz-01-pagina
    versao: 20
  - id: landing-page-02
    versao: 10
  - id: registro-de-versoes
    versao: 2
  - id: ensaio-prototipo-funil-01
    versao: 22
  - id: prototipo-funil-01
    versao: 28
desatualizado: true
---

# APLICAR-29 · a versão b do quiz: o consentimento no clique

Roteiro para levar ao ar o pedido 29 (prompts/29-quiz-versao-b.md; decisões do Otávio #135 a #139, em base/decisoes.md): a versão b do quiz, no mesmo endereço /analise/ (no banco, versão 3; nos registros e no painel, b), com o texto novo da capa, o nome novo da Análise, a mesma conversa para todos, a landing com a mesma frase e o nome novo e a página da política sem medição, com o texto aprovado.

**Versão 1 (06/12/2026): nada feito no ar.** O Claude parou antes de publicar, como o pedido manda. **Em 07/12/2026**, com as respostas do Otávio (prompts/29-quiz-versao-b-respostas-do-otavio.md; #137 a #139): a A2 feita (a política v12, com os trechos aprovados); o nome novo da Análise e a mesma conversa para todos entram na b, e a landing vai à v10. Continua nada feito no ar.

**Versão 2 (07/12/2026): as partes A e B feitas.** A A1 pelo Otávio ("A1 feita, três linhas."). A A4 pelo Claude, numa exceção à regra 7 que o Otávio autorizou só para esta publicação: o merge do #13 na main (a6ea89f), a main trazida para o #14 com os testes de novo, e o merge do #14 na main (57895f5). **Publicado em 07/12/2026, às 10h23min54s em Brasília (13h23min54s UTC): a 00524a0a-e9c2-4a89-b168-caee59f022c7**, conferida no ar como aparelho da equipe, sem envio de contato (B3, das 10h24 às 10h26, 49 de 49). A versão de volta é a f3410d86. Falta a parte C, do Otávio, com a hora já posta nas duas consultas. O que foi visto em cada passo está no log.md, entrada de 07/12/2026, publicação do APLICAR-29.

O que vai ao ar:

- **O aviso de cookies sai das três páginas.** O consentimento é o clique em "Fazer a Análise". Embaixo de cada botão que leva ao quiz (no quiz, os três "Fazer a Análise" da capa: cabeçalho, página e botão fixo do rodapé no celular; na landing, as chamadas que levam ao quiz), em letra pequena: "Ao clicar, você aceita a nossa Política de Privacidade.", com o link para /politica-de-privacidade/, numa aba nova.
- **O clique conta como "aceitou":** guarda a escolha e só então carrega o Google Tag Manager, que carrega o Google Analytics e o Pixel da Meta, como o "Aceitar" fazia. Antes do clique, nada do Google nem da Meta. Não há recusa.
- **A política fica sem medição** e, antes de ir ao ar, com o texto novo dos trechos que falam do aviso ou do aceite, aprovado por você (A2).
- **No banco, o quiz passa a mandar a versão 3** no início, no fim e no clique. A versão 2 (a "a") fica no catálogo e nos eventos gravados até a hora da publicação.
- **O nome da Análise (#137):** "Análise Estratégica do Funil" em tudo: no título da aba, no selo da capa, no relatório de exemplo, no relatório do fim e nas chamadas da landing ("Faça uma Análise Estratégica do Funil").
- **A mesma jornada para todos (#138):** quem não se qualificou vê a mesma conversa do qualificado, com o plano de ação de 90 dias, e a mesma resposta ao "Sim". A coluna "qualificado" continua na planilha do SDR e no painel.
- **O texto da capa (#136):** o selo "Análise Estratégica do Funil", a headline "Recupere o dinheiro escondido nos leads que ficaram para trás", a sub-headline nova e, logo acima do botão da página, "Bônus Gratuito: Plano de Ação de 90 dias". No celular (375), tudo cabe na primeira tela com o botão à vista.

**Nenhum lead de teste no quiz publicado:** o envio ao Triad CRM está ligado. A conferência no ar (B3) é como aparelho da equipe, com o envio do contato e dos cliques e o pedido ao Google segurados no próprio navegador.

## O que muda no ar e o que não muda

| Peça | Muda? |
|---|---|
| O banco (Supabase) | **Sim, antes de tudo:** uma linha nova no catálogo, (quiz-01, 3) (A1). Nenhuma tabela, função, permissão nem linha antiga muda. |
| A página do quiz (/analise/) | **Sim:** v20, a versão b. Sem aviso; a frase embaixo dos três "Fazer a Análise", numa linha, no máximo da largura do botão; sem a nota da capa; o selo, a headline, a sub-headline e o bônus novos (#136); o nome novo da Análise no título da aba e nos relatórios (#137); a conversa de quem não se qualificou igual à do qualificado (#138); o clique é o aceite; `versao_entrega` 3. Perguntas, pontuação, conta dos relatórios, caixa de aceite do contato e critério de qualificado iguais. |
| A landing (/) | **Sim:** v10 (a v9 e o nome novo nas chamadas e no título do alto da seção da oferta, #137). Sem aviso; a frase embaixo das chamadas que levam ao quiz, numa linha, no máximo da largura da chamada; o clique é o aceite. No banco, continua a versão 1. |
| A política (/politica-de-privacidade/) | **Sim:** sem aviso e sem medição; o texto novo dos trechos aprovados (política v12, A2 feita em 07/12/2026). |
| O garçom (/api/) | Não (v8). Ele já aceita a versão 3; quem barra versão sem linha no catálogo é o banco. |
| O Google Tag Manager, o Google Analytics e o Pixel | Não. Carregam do mesmo jeito, só que depois do clique, e não do "Aceitar". |
| A planilha do SDR e o Triad CRM | Não. A coluna "qualificado" e o aviso no WhatsApp continuam como estão (#138); muda só o que o time oferece a quem não se qualificou (a mesma conversa e o mesmo plano). |

---

# Parte A · O que você faz

## A1 · A linha nova do catálogo (você, 3 min)

**Feita pelo Otávio (07/12/2026):** "A1 feita, três linhas."

**Por quê.** O banco só aceita um evento se o par (entrega, versão) que a página manda existir no catálogo. Sem a linha (quiz-01, 3), o início e o fim do quiz da b voltam recusados, e quem termina o quiz vê o aviso de falha. Rodar antes de publicar não muda nada no ar: a página de hoje manda a versão 2.

**Faça:**

1. No navegador, entre em supabase.com com a conta do Safra, abra o projeto **sistema-de-vendas-safra** e o **SQL Editor**.
2. **New query**. Cole o bloco abaixo inteiro e clique em **Run**.

```sql
insert into public.entregas (id_entrega, versao, tipo_entrega, funil, caminho_no_repositorio, publicada_em)
values ('quiz-01', 3, 'quiz', 'funil-01', 'entregas/quizzes/quiz-01/pagina/', pg_catalog.now())
on conflict (id_entrega, versao) do nothing;

select id_entrega, versao, tipo_entrega, funil, publicada_em, retirada_em
  from public.entregas
 where id_entrega = 'quiz-01'
 order by versao;
```

**Deu certo se:** aparecem três linhas, versão 1, 2 e 3, todas quiz e funil-01, com publicada_em preenchida e retirada_em vazia. A da versão 3 tem a data e a hora de agora (o banco chama de "publicada" a hora da linha; a hora da publicação de verdade vai para o log.md, na B2).

**Se der errado:**
- Rodar de novo não duplica nem muda nada (`on conflict do nothing`).
- Uma mensagem em vermelho: copie para o Claude e pare. Nada mudou.
- O bloco é a parte nova de dados/banco/catalogo-prototipo.sql (v4). O arquivo inteiro também pode ser colado: ele só acrescenta o que faltar e mostra as cinco linhas do protótipo.

## A2 · Os trechos da política (feito)

Aprovados pelo Otávio em 07/12/2026 ("Os trechos da política T1 a T14: aprovados. Entram na v12, junto com a b."; #139). O Claude aplicou o texto na política v12 (entregas/documentos/politica-de-privacidade.md), no mesmo pull request, com uma linha por trecho no registro de versões. Nada a fazer aqui.

## A3 · O texto da capa (feito)

O texto chegou em 06/12/2026 (quarta mensagem do pedido 29; #136) e entrou na b: o selo, a headline, a sub-headline e o bônus acima do botão, com uma linha por elemento no registro de versões. Conferido antes de aplicar, em 375: tudo cabe na primeira tela com o botão à vista. Nada a fazer aqui; a b não leva a headline para a versão c.

## A4 · Os merges e o "pode publicar" (você e o Claude)

**Feita em 07/12/2026, com uma exceção à regra 7:** o Otávio autorizou, só para esta publicação, que o Claude fizesse os dois merges. O #13 entrou na main pelo commit de merge a6ea89f; a main foi trazida para o #14, os três testes rodaram de novo e passaram, e o #14 entrou na main pelo commit de merge 57895f5. O "pode publicar" veio na mesma mensagem. O passo a passo abaixo é o de antes da exceção.

1. **Você, 2 min:** o merge do pull request #13 (pedido 28) no GitHub, primeiro.
2. **O Claude, 30 a 45 min:** traz a main para o branch do pedido 29 (pull request #14), resolve os conflitos (a decisoes.md, o log.md e o index.md; ver a pergunta 8 da resposta), roda de novo os testes e sobe o commit.
3. **Você, 2 min:** o merge do #14 e, no chat: "A1 feita, três linhas; pode publicar".

---

# Parte B · O que o Claude publica

## B1 · O que precisa existir antes (o Claude confere, 2 min)

**Feita pelo Claude (07/12/2026):** os quatro pontos certos; a versão no ar ainda era a f3410d86.

1. A A1 dita por você no chat, com as três linhas; a A2 aprovada e a política v12 no commit; a A4 feita.
2. O que sobe é a main depois do merge. Entre ela e o que está no ar (o commit da f3410d86), nas pastas do site, só o previsto: a página do quiz, a landing, a política, medicao.mjs, montar-site.mjs, medicao.json (registro), os documentos e os READMEs.
3. A chave na variável **CLOUDFLARE_API_TOKEN**. O Claude confere sem mostrar o valor.
4. `wrangler deployments list --config entregas/prototipo-funil-01/wrangler.toml`: a versão no ar ainda é a **f3410d86-dc05-4adb-9463-dc03351b6eaf**. Se for outra, o Claude **para e pergunta**.

## B2 · A publicação (o Claude, 5 min)

**Feita pelo Claude (07/12/2026, das 10h23min48s às 10h23min56s em Brasília):** a montagem com "Tudo certo" e o deploy com 4 arquivos enviados (/, o programa da landing, /analise/ e /politica-de-privacidade/) e 331 já no ar; os três limitadores, SAFRA_CRM_ENABLED "true" como antes e os dois endereços. **Version ID 00524a0a-e9c2-4a89-b168-caee59f022c7, registrada pela Cloudflare às 10h23min54s em Brasília (13h23min54s UTC).**

**Por que o quiz não sai do ar.** O garçom e as páginas são um Worker só, e o `wrangler deploy` troca a versão de uma vez, sem janela fora do ar. Quem estiver no meio do quiz continua na a que carregou (e grava a versão 2); quem abre depois recebe a b.

**Faça (o Claude, na ordem):** `node entregas/prototipo-funil-01/montar-site.mjs` (tem de terminar com "Tudo certo") e depois `wrangler deploy --config entregas/prototipo-funil-01/wrangler.toml`, com `WRANGLER_SEND_METRICS=false` e o wrangler do repositório. Anota o **Version ID novo** e a **hora exata** que a Cloudflare registrou para ele (`wrangler deployments list`), **em Brasília e em UTC, com os segundos**. É a hora da quebra de série: vai para o log.md, para o registro de versões (entregas/registro-de-versoes/versoes.csv, as linhas "a preencher na publicação") e para a consulta da C1.

**Deu certo se:** a saída mostra o Current Version ID novo, os três limitadores de sempre, SAFRA_CRM_ENABLED como antes e os dois endereços; são enviados /, /analise/ e /politica-de-privacidade/.

**Se der errado:** qualquer erro antes do fim não muda nada no ar. O Claude para e traz a mensagem.

## B3 · A conferência do Claude no ar (o Claude, 10 min)

**Feita pelo Claude (07/12/2026, das 10h24min09s às 10h26min06s):** 49 de 49, num quiz em 375 que termina qualificado e num em 1440 que termina não qualificado; o detalhe está no log.md.

Sem mandar contato. No navegador sem tela, como aparelho da equipe (o cookie svs_equipe=1), com o envio do contato e dos cliques (/api/fim-quiz e /api/evento) **e o pedido ao www.googletagmanager.com segurados no próprio navegador**, respondidos ali mesmo: nada sai para o garçom, o banco, o Triad CRM, o Google ou a Meta. Só as etapas vão ao banco, marcadas como da equipe (e ficam fora da leitura do funil).

1. https://svsafra.gotriad.com.br/analise/ diz `versao: 20` no comentário do cabeçalho e manda `versao_entrega` 3; não tem aviso de cookies nem link "Cookies". O título da aba é "Análise Estratégica do Funil" (#137), e o programa servido tem a pergunta da conversa do qualificado e não tem a da opção b ("Quer conversar com o meu time sobre o seu diagnóstico?"; #138).
2. Em 375, sem rolar: a frase embaixo do "Fazer a Análise" do cabeçalho, do da página e do botão fixo do rodapé, inteira, numa linha, sem passar da largura do botão e sem cobrir nada; em 1440, embaixo do cabeçalho e da página. A nota da capa não aparece. Em 375, sem rolar, o selo, a headline, a sub-headline, a linha do bônus, o botão da página e a frase dele, inteiros, com o texto da #136. Antes do clique, nenhum pedido ao Google nem à Meta (o script de estatística da Cloudflare, que a própria Cloudflare põe nas páginas, continua, #133).
3. O link da frase abre /politica-de-privacidade/ numa aba nova, sem aceite.
4. O clique no "Fazer a Análise" da página: o navegador guarda "aceito", o único pedido novo para fora é o gtm.js (segurado), e a página vai à primeira pergunta.
5. https://svsafra.gotriad.com.br/: as chamadas dizem "Faça uma Análise Estratégica do Funil" (#137), sem o nome de antes; a frase embaixo das chamadas que levam ao quiz; o clique numa delas pede o gtm.js (segurado) e abre o quiz.
6. https://svsafra.gotriad.com.br/politica-de-privacidade/: sem o bloco da medição e com o texto da v12.
7. Registra o Version ID, a hora (Brasília e UTC) e a versão de volta no log.md, no registro de versões, no README do protótipo, em conexoes.md e no index.md, e diz no chat: "B ok, pode conferir".

**Se algo der errado:** o Claude volta à f3410d86 ("Como voltar atrás") e avisa você.

---

# Parte C · O que você confere

## C1 · A versão nos eventos depois da hora (você, só leitura, 2 min)

No SQL Editor, **New query**, cole e clique em **Run**. A hora da B2 já está na consulta: 07/12/2026, 13h23min54s UTC (10h23min54s em Brasília).

```sql
select tipo, versao_entrega, count(*) as eventos
  from public.eventos
 where entrega = 'quiz-01' and gravado_em >= timestamptz '2026-12-07 13:23:54+00'
 group by 1, 2
 order by 1, 2;
```

**Deu certo se:** os eventos novos vêm com a versão 3. Nos primeiros minutos, ainda pode vir a versão 2 de quem abriu a a antes da hora. Só números, sem dado pessoal.

## C2 · Quantos aceitam (você, só leitura, 1 min)

```sql
select * from public.aceite_dos_cookies_desde(timestamptz '2026-12-07 13:23:54+00');
```

Na b, "aceitou" é quem clicou num "Fazer a Análise"; "sem escolha registrada" é quem abriu o quiz e não clicou. Não há mais "recusou". Poucas visitas não dizem nada (CLAUDE.md, aprendizados/, amostra mínima).

---

## Como voltar atrás

**As páginas de antes (o Claude, 2 min).** `wrangler rollback f3410d86-dc05-4adb-9463-dc03351b6eaf --config entregas/prototipo-funil-01/wrangler.toml`, com a chave da variável CLOUDFLARE_API_TOKEN. Voltam a a (quiz v19, versão 2), a landing v8 e a política v11, com o aviso de cookies e o "Aceitar" e o "Recusar", o nome de antes ("Análise Estratégica do Sistema de Vendas") e a conversa da opção b para quem não se qualificou. Quem clicou na b fica com "aceito" guardado e, na a, não vê o aviso (o "aceito" vale nas duas). **A linha (quiz-01, 3) pode ficar** no catálogo: sem a b no ar, ninguém a usa. A hora da volta também vai para o log.md e para o registro de versões.

**Deu certo se:** /analise/ volta a dizer `versao: 19` e `wrangler deployments list` mostra a f3410d86 com 100% do tráfego.

---

## Fontes

- prompts/29-quiz-versao-b.md (o pedido), prompts/29-quiz-versao-b-resposta.md (os trechos da política, os prints e as perguntas) e prompts/29-quiz-versao-b-respostas-do-otavio.md (as respostas de 07/12/2026).
- base/decisoes.md v24 (#135 a #139); base/ficha-de-fatos.md v13 (analise-nome-publico e analise-bonus); entregas/documentos/aviso-de-cookies.md v5 (a frase); entregas/documentos/politica-de-privacidade.md v12.
- dados/banco/catalogo-prototipo.sql v4; dados/banco/README.md v11.
- entregas/quizzes/quiz-01/pagina/ (v20); entregas/landings/landing-page-02/ (v10); entregas/prototipo-funil-01/medicao.mjs e montar-site.mjs (v27); entregas/registro-de-versoes/ (v2).
- entregas/prototipo-funil-01/APLICAR-27.md v2 (o jeito de publicar e a volta, que este roteiro repete).
