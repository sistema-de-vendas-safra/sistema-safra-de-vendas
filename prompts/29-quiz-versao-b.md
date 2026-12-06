# 29 · A versão b do quiz: o consentimento no clique e a headline da capa

Pedido do Otávio, em duas mensagens coladas na conversa com o Claude Code online em 06/12/2026, um ajuste na terceira, no mesmo dia, depois dos prints, e o texto da capa na quarta. O pedido do aviso de cookies que a primeira mensagem cita não tinha chegado à conversa; a segunda mensagem é o pedido completo, que junta os dois. Os textos abaixo são os das mensagens, como vieram. Resposta: prompts/29-quiz-versao-b-resposta.md.

---

## Primeira mensagem

Mudança no pedido do aviso de cookies: ele vira a versão b do quiz.

1. Mantenha o endereço /analise/ (os anúncios apontam para ele) e suba a versão da entrega, para o painel separar a nova da anterior. Chame essa versão de b nos registros.
2. Na b entram duas mudanças:
   · o aviso de cookies sai, e o consentimento passa a ser dado no clique em "Fazer a Análise", como no pedido anterior;
   · a headline da capa, com o texto que eu vou te mandar. Se eu não mandar até a publicação, publique a b só com o aviso, e a headline vira a versão c.
3. Nada mais muda na capa.
4. Crie no repositório um registro das versões das páginas, com cada mudança: página, versão, data e hora em que entrou no ar, elemento, como era antes, como ficou depois e o motivo. Comece pela versão atual e pela b. O painel vai usar esse registro para comparar as versões.
5. Os itens 5, 6 e 7 do pedido anterior continuam: o print no celular, os trechos da política e parar antes de publicar, com a data e a hora exatas no log.md.

---

## Segunda mensagem, o pedido completo

Aqui vai o pedido completo. Ele junta o pedido do aviso de cookies, que não tinha chegado, com a mudança para a versão b.

O QUE É
Versão b do quiz, no mesmo endereço /analise/ (no banco, versão 3; nos registros e no painel, b). Duas mudanças na capa, e nada mais:
1. O aviso de cookies sai, e o consentimento passa a ser dado no clique em "Fazer a Análise".
2. A headline da capa, com o texto que eu vou mandar. Se ele não chegar até a publicação, a b sai só com o consentimento, e a headline vira a versão c.

RESPOSTAS ÀS SUAS PERGUNTAS
1. Perto do botão: logo abaixo de cada botão "Fazer a Análise" (no cabeçalho, na página e no botão fixo do rodapé no celular), em letra pequena: "Ao clicar, você aceita a nossa Política de Privacidade.", com "Política de Privacidade" como link para /politica-de-privacidade/, numa aba nova. O clique conta como "aceitou": grava a escolha como hoje e só então carrega o pixel da Meta e o Google Analytics, do mesmo jeito que o "Aceitar" carregava. Antes do clique, nada de pixel nem de Analytics, como hoje.
2. Recusa: não há opção de recusa. Quem não concorda não clica.
3. O aviso sai das três páginas. Na landing, a mesma frase vai embaixo dos botões que levam ao quiz. A página da política fica sem medição.
4. Itens 5, 6 e 7:
   · Print: a primeira tela de /analise/ e da landing, no celular (375 de largura), sem rolar, conferindo que a frase cabe embaixo do botão fixo sem cobrir nada. Mande os prints aqui.
   · Política: me diga quais trechos falam do aviso de cookies ou do aceite e proponha o texto novo de cada um, para eu aprovar antes de publicar.
   · Hora: na publicação, registre no log.md a data e a hora exatas, em Brasília e em UTC. O painel marca a quebra de série a partir delas.

JURÍDICO
O jurídico já deu o ok para esta forma de consentimento. Registre isso no lugar do #122.

REGISTRO DE VERSÕES
Crie no repositório um registro das versões das páginas: página, versão (nome e número), data e hora em que entrou no ar, e cada mudança com elemento, como era antes, como ficou depois e o motivo. Comece pela versão atual (a, 2) e pela b (3). O painel vai usar esse registro para comparar as versões.

BANCO
Prepare o SQL da linha nova do catálogo, com o passo a passo, para eu rodar antes da publicação.

PR
Faça este pedido num branch e num PR separados, a partir da main, sem esperar o #13.

Rode os testes, faça commit e push e pare antes de publicar.

## Terceira mensagem, o ajuste depois dos prints

Com dois recortes dos prints em 375: o primeiro mostra a frase do cabeçalho passando da largura do botão "Fazer a Análise"; o segundo, a nota da capa ("Suas respostas servem só para montar o seu diagnóstico e para a nossa equipe falar com você. Como a gente cuida dos seus dados: política de privacidade."). O texto da mensagem, como veio:

- O texto deve ocupar no máximo a largura do botao em uma linha.
- Elimine esse texto. Toda distração mata a conversão.

## Quarta mensagem, o texto da capa

Depois do pull request #14 aberto. O texto da mensagem, como veio:

A headline chegou. A versão b leva estas mudanças na capa, além do aceite no clique:

· Selo acima da headline: "Análise Estratégica do Funil"
· Headline: "Recupere o dinheiro escondido nos leads que ficaram para trás"
· Sub-headline: "Responda algumas perguntas sobre o seu funil de vendas e veja, etapa por etapa, o que fazer a partir de hoje para vender mais, sem investir um único real em anúncios."
· Acima do botão "Fazer a Análise": "Bônus Gratuito: Plano de Ação de 90 dias". O plano de ação de 90 dias existe e é entregue; está confirmado.

Antes de aplicar:
1. Confira no celular (375) se tudo cabe na primeira tela com o botão à vista, e me mande o print. Se não couber, me diga o que sobra; não corte texto por conta própria.
2. Registre cada elemento no registro de versões, com o antes (o texto atual, ou "não havia") e o depois.

O resto do pedido continua igual. Pare antes de publicar.
