# 29 · Resposta · a versão b do quiz: o consentimento no clique

Resposta ao pedido do Otávio de 06/12/2026 (prompts/29-quiz-versao-b.md). Feito no branch claude/quiz-versao-b, a partir da main (e316e62), sem esperar o pull request #13. **Nada foi publicado e nada rodou no Supabase:** o Claude parou antes de publicar, como o pedido manda. O roteiro da publicação é entregas/prototipo-funil-01/APLICAR-29.md.

## O que foi feito

- **Decisão #135** em base/decisoes.md (v22): o aviso sai, o consentimento é o clique em "Fazer a Análise", a frase, sem recusa, a política sem medição, e o ok do jurídico a esta forma de consentimento, registrado na #135 e anotado na #122 ("Revista por"), no lugar do ok que a #122 registrava para o aviso. A #116 também aponta para a #135.
- **A frase** mora no bloco `consentimento` de entregas/documentos/aviso-de-cookies.md (v5); a montagem e os testes conferem que cada página tem a mesma.
- **A medição** (entregas/prototipo-funil-01/medicao.mjs e montar-site.mjs, v27): sem aviso, sem link "Cookies" e sem recusa; o clique em qualquer botão marcado com `data-aceite` guarda "aceito" e só então carrega o Google Tag Manager, como o "Aceitar" fazia. A página da política fica sem medição nenhuma.
- **O quiz v20, a versão b** (entregas/quizzes/quiz-01/pagina/): a frase embaixo dos três "Fazer a Análise" da capa (cabeçalho, página e botão fixo do rodapé no celular); os três com a marca do aceite; `versao_entrega` 3; a etapa "cookies" da medição com "aceitou", uma vez por visita, no primeiro clique. No celular, um espaço no fim da capa para o botão fixo, que ficou mais alto com a frase.
- **O ajuste depois dos prints** (a sua terceira mensagem, guardada em prompts/29-quiz-versao-b.md): (1) cada frase, no quiz e na landing, fica numa linha só, no máximo da largura do botão de cima: ela ganha a largura do botão, centrada, e, se não couber, a letra diminui até caber; refaz sozinha quando o botão muda de largura (girar o celular, mudar a janela). (2) A nota da capa saiu, com o estilo dela. O link da política continua na frase e na tela do contato.
- **A landing v9** (entregas/landings/landing-page-02/): a frase embaixo das chamadas que levam ao quiz (10 à vista em cada largura), com a marca do aceite. No banco, continua a versão 1.
- **O banco:** dados/banco/catalogo-prototipo.sql v4, com a linha (quiz-01, 3). O passo a passo está abaixo e na parte A do APLICAR-29.
- **O registro de versões** (entregas/registro-de-versoes/): README.md e versoes.csv, com a a (versão 2) e a b (versão 3), a landing v9 e a política, uma linha por mudança.
- **O texto da capa** (a sua quarta mensagem, decisão #136): o selo, a headline, a sub-headline e o bônus acima do botão entraram na b, depois da conferência em 375. Detalhes na seção "A quarta mensagem: o texto da capa".

## Os prints

Mandados no chat, montados como vão ao ar, em 375 de largura e com o dobro de pixels: /analise/ na primeira tela, sem rolar; a landing na primeira tela; e /analise/ rolada até o botão fixo do rodapé aparecer, porque na primeira tela ele ainda não aparece (ele só entra quando o "Fazer a Análise" da página sai da tela). Nos três, a frase fica numa linha só, dentro da largura do botão, sem cobrir nada, e a capa não tem mais a nota. O teste confere o mesmo em 375, 360 e 1440 (no quiz e na landing), e que, no fim da capa, o botão fixo não cobre nada.

## A quarta mensagem: o texto da capa

O texto chegou depois do pull request aberto (prompts/29-quiz-versao-b.md, quarta mensagem) e entrou na b como decisão #136 (base/decisoes.md v23).

**A conferência antes de aplicar (o seu item 1).** Com o texto novo montado como vai ao ar, no celular, sem rolar (os prints foram no chat):

| Tela | O botão da página termina a | A frase do aceite termina a | Sobra |
|---|---|---|---|
| 375 × 812 | 625 px | 651 px | 161 px |
| 375 × 667 (iPhone SE) | 616 px | 642 px | 25 px |
| 360 × 640 | 607 px | 633 px | 7 px |

Tudo cabe na primeira tela com o botão à vista; nenhum texto foi cortado. Um aviso: a barra do navegador (ou a do Instagram, quando o anúncio abre dentro dele) toma parte da altura da tela. Com menos de 625 px de altura visível, o botão da página fica cortado embaixo; entre 625 e 651, só a frase dele. O "Fazer a Análise" do cabeçalho, com a frase, fica sempre à vista.

**O que entrou na capa:**

- **Selo:** "Análise Estratégica do Funil", em texto. Até a a, o selo mostrava o nome da Análise, que é um fato da ficha (#117; #127: "em tudo"); o nome continua no resto (pergunta 16).
- **Headline:** "Recupere o dinheiro escondido nos leads que ficaram para trás". Três linhas no celular e no computador ("Recupere o dinheiro", "escondido nos leads", "que ficaram para trás"); a mais longa tem 21 letras, como a de antes, e a letra não muda de tamanho.
- **Sub-headline:** o texto inteiro, sem negrito (a de antes tinha as quatro etapas em negrito; o texto novo veio sem).
- **Bônus:** "Bônus Gratuito: Plano de Ação de 90 dias", logo acima do botão da página, com "Bônus Gratuito:" em negrito. O nome do plano é um fato: entrou na ficha de fatos (v12, ficha-de-fatos#analise-bonus), e a página o cita de lá. A linha "8 minutos" e "Sempre gratuita" fica onde estava, entre a sub-headline e o bônus.

**A base:** decisoes v23 (#136, com a #127 e a #135 apontando para ela); ficha-de-fatos v12 (analise-bonus, novo, e a nota do selo em analise-nome-publico); lacunas v12 (o conflito-10 e a lacuna-22, que diziam que o plano não tinha decisão, com a sua confirmação; falta o Júnior, pergunta 17). Nenhum documento novo ficou marcado como desatualizado: os que dependem dessas três já estavam marcados.

**O registro de versões:** a linha "headline da capa, pendente" virou quatro, uma por elemento, com o antes e o depois: o selo, a headline, a sub-headline e o bônus (antes, "não havia").

## Os trechos da política

A política (entregas/documentos/politica-de-privacidade.md, v11) **não foi mudada**: os trechos abaixo esperam a sua aprovação. Aprovados, entram na v12, que vai ao ar junto com a b (APLICAR-29, A2). São os trechos do "Texto para o lead" que falam do aviso de cookies ou do aceite da medição, na ordem em que aparecem. A proposta usa "Fazer a Análise" como o nome dos botões, porque é o nome do botão do quiz e do cabeçalho da landing; as outras chamadas da landing entram em "os botões que levam ao diagnóstico".

**T1 · Item 2, "Na página de apresentação", última frase.**
- Hoje: "Se você aceitar a medição no aviso de cookies, o Google Analytics e o Pixel da Meta também registram a visita, nesta página e na do diagnóstico (ver item 7)."
- Proposta: "Se você clicar num botão que leva ao diagnóstico, como "Fazer a Análise", você aceita a medição, e o Google Analytics e o Pixel da Meta também registram a visita, nesta página e na do diagnóstico (ver item 7)."

**T2 · Item 2, no diagnóstico ("Enquanto você responde...").**
- Hoje: "Enquanto você responde, a página registra também quais telas você viu e o tempo entre elas, os campos do contato que o formulário recusou, sem o que você escreveu, e a sua escolha no aviso de cookies (ver item 7)."
- Proposta: "Enquanto você responde, a página registra também quais telas você viu e o tempo entre elas, os campos do contato que o formulário recusou, sem o que você escreveu, e se você aceitou a medição, ao clicar em "Fazer a Análise" (ver item 7)."

**T3 · Item 3, finalidade 5.**
- Hoje: "**Medir como as páginas são usadas com o Google Analytics**, só se você aceitar no aviso de cookies (ver item 7)."
- Proposta: "**Medir como as páginas são usadas com o Google Analytics**, só depois do seu aceite, no clique em "Fazer a Análise" (ver item 7)."

**T4 · Item 3, finalidade 6.**
- Hoje: "**Medir os nossos anúncios no Facebook e no Instagram**: com o Pixel da Meta, só se você aceitar no aviso de cookies; e pelo nosso sistema, só se você deixar a caixa de aceite marcada (ver item 7)."
- Proposta: "**Medir os nossos anúncios no Facebook e no Instagram**: com o Pixel da Meta, só depois do seu aceite, no clique em "Fazer a Análise"; e pelo nosso sistema, só se você deixar a caixa de aceite marcada (ver item 7)."

**T5 · Item 6, tabela, linha do Google.**
- Hoje: "Medição de como as páginas são usadas, só depois do "Aceitar" no aviso de cookies (ver item 7)"
- Proposta: "Medição de como as páginas são usadas, só depois do seu aceite, no clique em "Fazer a Análise" (ver item 7)"

**T6 · Item 6, tabela, linha da Meta.**
- Hoje: "Medição dos nossos anúncios no Facebook e no Instagram: pela página, só depois do "Aceitar" no aviso de cookies; pelo nosso sistema, só com a caixa de aceite marcada (ver item 7)"
- Proposta: "Medição dos nossos anúncios no Facebook e no Instagram: pela página, só depois do seu aceite, no clique em "Fazer a Análise"; pelo nosso sistema, só com a caixa de aceite marcada (ver item 7)"

**T7 · Item 7, "Antes de você escolher."**
- Hoje: "**Antes de você escolher.** Enquanto você não escolhe, aparece no topo das nossas páginas um aviso de cookies com dois botões, "Aceitar" e "Recusar", e a página não guarda nada no seu navegador nem carrega nada do Google ou da Meta."
- Proposta: "**Como você aceita.** Embaixo de cada botão que leva ao diagnóstico, como "Fazer a Análise", está escrito "Ao clicar, você aceita a nossa Política de Privacidade.", com o link para esta política. Clicar num desses botões é o seu aceite da medição descrita neste item. Antes do clique, a página não guarda nada no seu navegador nem carrega nada do Google ou da Meta. Abrir esta política pelo link não é aceite."

**T8 · Item 7, "A medição que é nossa", última frase.**
- Hoje: "Essa medição não usa cookie, não guarda nada no seu navegador e não depende da sua escolha no aviso."
- Proposta: "Essa medição não usa cookie, não guarda nada no seu navegador e não depende do seu aceite."

**T9 · Item 7, "As etapas do diagnóstico", dois pedaços.**
- Hoje (primeira frase, o fim): "...nunca o que você escreveu; e a sua escolha no aviso de cookies."
- Proposta: "...nunca o que você escreveu; e se você aceitou a medição, ao clicar em "Fazer a Análise"."
- Hoje (última frase): "Se você aceitar a medição no aviso de cookies, o Google Analytics recebe também essas etapas e os campos recusados, sem nada que mostre o que você respondeu, sem o que você escreveu e sem o código da visita."
- Proposta: "Depois do seu aceite, o Google Analytics recebe também essas etapas e os campos recusados, sem nada que mostre o que você respondeu, sem o que você escreveu e sem o código da visita."

**T10 · Item 7, "O que fica guardado no seu navegador."**
- Hoje: "Antes de você escolher, nada. Depois, a nossa página guarda só a sua escolha, no armazenamento local do navegador (localStorage), com o nome `safra_cookies_v1` e o valor `aceito` ou `recusado`. Ela serve para o aviso não aparecer de novo e para a página saber se pode carregar a medição do Google e a da Meta. A mesma escolha vale para a página de apresentação e para a do diagnóstico. Se você aceitar, o Google Analytics grava no seu navegador os dois cookies descritos abaixo, e o Pixel da Meta grava os dois dele."
- Proposta: "Antes do seu aceite, nada. Depois do clique, a nossa página guarda só o seu aceite, no armazenamento local do navegador (localStorage), com o nome `safra_cookies_v1` e o valor `aceito`. Ele serve para a página saber, nas próximas visitas, que pode carregar a medição do Google e a da Meta. O mesmo aceite vale para a página de apresentação e para a do diagnóstico. Quem recusou no aviso de cookies que existia antes pode ter o valor `recusado` guardado: com ele, nada é carregado até o próximo clique num desses botões. Depois do aceite, o Google Analytics grava no seu navegador os dois cookies descritos abaixo, e o Pixel da Meta grava os dois dele."

**T11 · Item 7, "Se você aceitar."**
- Hoje: "**Se você aceitar.** A página carrega o Google Tag Manager, ..." (o resto do parágrafo fica igual).
- Proposta: "**Depois do seu aceite.** A página carrega o Google Tag Manager, ..." (só o título muda).

**T12 · Item 7, "Com a caixa marcada, o envio pelo nosso sistema", última frase.**
- Hoje: "Esse envio não depende do aviso de cookies e para quando você retirar o aceite."
- Proposta: "Esse envio não depende do clique em "Fazer a Análise" e para quando você retirar o aceite."

**T13 · Item 7, "Se você recusar."**
- Hoje: "**Se você recusar.** Nada muda na página: ela e o diagnóstico funcionam do mesmo jeito, e nada do Google nem da Meta é carregado. Fica guardada só a sua escolha. O envio pelo nosso sistema depende só da caixa de aceite do diagnóstico."
- Proposta: "**Se você não aceitar.** Não clique nos botões que levam ao diagnóstico. Sem o clique, nada do Google nem da Meta é carregado e nada fica guardado no seu navegador; você continua podendo ler as nossas páginas e esta política. O envio pelo nosso sistema depende só da caixa de aceite do diagnóstico."

**T14 · Item 7, "Como mudar a sua escolha."**
- Hoje: "**Como mudar a sua escolha.** O link "Cookies", no fim da página, abre o aviso de novo. Se você tinha aceitado e passar a recusar, a página avisa o Google e a Meta da sua recusa e apaga os cookies do Google Analytics e do Pixel da Meta deste site. Até você sair desta página, o Google ainda pode receber medições sem cookie; da próxima página em diante, nada do Google nem da Meta é carregado. Você também pode apagar os dados deste site nas configurações do seu navegador; aí o aviso aparece de novo na próxima visita."
- Proposta: "**Como retirar o seu aceite.** Apague os dados deste site (cookies e armazenamento) nas configurações do seu navegador. O aceite guardado e os cookies do Google Analytics e do Pixel da Meta deste site saem, e da próxima página em diante nada do Google nem da Meta é carregado, até você clicar de novo num botão que leva ao diagnóstico."

**Ficam como estão**, porque falam do aceite sem falar do aviso, ou de outro aceite:
- item 7, último parágrafo: "Base legal das duas medições pela página (Google e Meta) e transferência dos dados para fora do Brasil: {{a definir: jurídico da empresa que assina a política (#103)}}". O ok do jurídico do pedido é à forma de consentimento, não a esta frase (pergunta 7);
- item 8: "Os dados da medição com o Google Analytics, se você aceitar, ficam guardados por..." ("se você aceitar" continua certo);
- itens 4, 6 (o resto), 9 e 10: o aceite da caixa do contato no diagnóstico, que não muda.

**Fora do texto para o lead**, na mesma v12: a seção "Para a equipe" ganha o parágrafo da versão 12 (#135, os trechos aprovados), e as "Fontes" passam a citar a #135 e o aviso-de-cookies v5. O depende_de sobe para decisoes 22 e aviso-de-cookies 5.

## O SQL da linha nova do catálogo

Para rodar antes da publicação. Rodar antes não muda nada no ar: a página de hoje manda a versão 2.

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

3. **Deu certo se** aparecem três linhas, versão 1, 2 e 3, todas quiz e funil-01, com publicada_em preenchida e retirada_em vazia. Diga no chat: "A1 feita, três linhas".

Rodar de novo não duplica nem muda nada. Se aparecer uma mensagem em vermelho, nada mudou: copie a mensagem para o Claude. O bloco é a parte nova de dados/banco/catalogo-prototipo.sql (v4).

## Os testes

Rodados inteiros em 06/12/2026, numa máquina Linux na nuvem, depois do ajuste dos prints; o quiz e o ensaio de novo depois do texto da capa (a landing, o garçom e a migração não mudaram com ele):

- **Quiz** (nucleo/ferramentas/prints/testar-quiz-01.js): **971 de 971**. São as 955 da primeira rodada do pedido 29, 11 do ajuste dos prints (a linha só e a largura de cada frase, com a letra que só diminui o que precisa, e a nota da capa fora, em 375, 360 e 1440) e 5 do texto da capa (o texto nas três larguras e, em 375 e 360, a capa na primeira tela com o botão à vista). Na primeira rodada com a capa nova, 2 falharam por erro do próprio teste (a conferência nova voltava a página ao topo antes da conferência da barra fixa, que conta com a página no fim); corrigido no teste, sem mudança na página.
- **Landing** (testar-landing-02.js): **53 de 53**, com a linha só e a largura de cada uma das 10 frases nas três larguras.
- **Garçom** (entregas/garcom/teste/testar-garcom.mjs): **569 de 569**.
- **Migração do banco** (dados/banco/testar-migracao.mjs, com o catálogo v4): **232 de 232**.
- **Ensaio geral v21** (nucleo/ferramentas/ensaio/), ponta a ponta, sem serviço real: **382 de 382**, em 305 segundos, e de novo com o texto da capa, **382 de 382**, em 312 segundos. Na primeira rodada, 18 falharam, todas por dois pontos do próprio ensaio, não da página (abaixo).

Quatro acertos que os testes pegaram no caminho (nenhum deles muda o que a página faz para o visitante, fora o primeiro):

- **A frase sem transição.** Com o movimento reduzido ligado no aparelho, a página dá uma transição de 0,001 s a tudo, e a troca de letra da frase virava animação, medida ainda no tamanho antigo: no cabeçalho, a letra ficava em 11 px (passando do botão) ou caía a 4,5 px. A frase, no quiz e na landing, ficou sem transição, e os testes conferem também que a letra só diminui o que precisa.
- **A sessão lida no pedido, no ensaio.** Com o aceite no clique, a medição tira o id_sessao da barra do quiz logo que ele abre, para o código da visita não ir ao Google. O ensaio lia a sessão da barra e perdia o fio da visita (17 das 18 falhas). Ele passou a ler a sessão do primeiro pedido de navegação a /analise/, e uma conferência nova diz que a barra fica sem o id_sessao e com as utm.
- **Os cookies contados por sessão, no ensaio.** A escolha "aceitou" agora é gravada no clique em "Fazer a Análise", antes da primeira etapa. A consulta pronta conta as sessões do período que aceitaram, seja qual for a hora da escolha; a conta direta do ensaio filtrava pela hora da escolha e dava 6 contra 7 (a outra falha). A conta do ensaio passou a ser igual à da consulta; a consulta pronta não mudou.
- **O contorno do foco.** Sem a transição, a conferência do teclado leu o contorno de verdade do link no cabeçalho: com o zoom do cabeçalho em 375 e 360, os 2 px da página viram 1 pixel de tela. Sempre foi assim; o teste antigo lia o contorno no meio da transição. O teste passou a medir o contorno à vista (pelo menos 1 px).

## Perguntas para o Otávio

Escolhas provisórias, pelo caminho mais conservador (Regra de pausas).

1. **O botão invisível sobre o relatório de exemplo.** Na capa, tocar no relatório de exemplo também leva à primeira pergunta. O pedido fala dos botões "Fazer a Análise"; esse não tem nome nem frase. **Feito:** ele não é aceite (sem a marca e sem a frase): quem entra por ele faz o quiz sem medição do Google e da Meta. **Recomendação:** deixar assim, porque não há frase perto dele. **Se decidir diferente:** ele ganha a marca do aceite, e a frase teria de aparecer perto dele.
2. **Uma escolha "recusado" de antes.** Quem recusou no aviso da a tem "recusado" guardado. **Feito:** com ele, nada carrega até o próximo clique num "Fazer a Análise", que troca para "aceito" (o pedido diz que o clique conta como "aceitou"). **Recomendação:** manter. **Se decidir diferente:** quem recusou antes nunca mais seria medido, mesmo clicando, e a página teria de dizer isso.
3. **A landing continua na versão 1 no banco.** O pedido fala da versão do quiz. **Feito:** a landing v9 manda a mesma etiqueta de antes, (landing-page-02, 1); o registro de versões diz o que mudou nela e a hora. **Recomendação:** manter; para comparar a landing antes e depois, a hora da publicação basta. **Se decidir diferente:** uma linha nova no catálogo, (landing-page-02, 2), antes da publicação, e a landing passa a mandar 2.
4. **As etapas da medição não levam a versão.** As tabelas etapas_vistas, barreiras_contato e escolhas_cookies não têm o número da versão da página. **Feito:** nada muda no banco; para separar a a da b nelas, vale a hora da publicação, no log.md (o pedido já manda registrá-la). **Recomendação:** manter, porque mudar exige migração nova e garçom novo. **Se decidir diferente:** migração e garçom novos, num pedido próprio.
5. **A escolha "cookies" na medição é sempre "aceitou".** **Feito:** vai uma vez por visita, no primeiro clique num botão marcado; quem não clica fica "sem escolha registrada" na leitura (C2 do APLICAR-29). O link da frase e o botão sobre o exemplo não mandam nada. **Recomendação:** manter. **Se decidir diferente:** só a leitura muda.
6. **A headline da capa.** Respondida na quarta mensagem: o texto chegou e entrou na b (#136), com o selo, a sub-headline e o bônus. A b não leva mais a headline para a versão c, e o registro de versões tem uma linha por elemento.
7. **"Registre isso no lugar do #122".** **Feito:** o ok do jurídico a esta forma de consentimento está na #135 nova (em "Quem decidiu" e no status), e a #122 ganhou, em "Revista por", que esse ok fica na #135, no lugar do ok dela ao aviso. A #122 não foi apagada nem reescrita, porque o registro não apaga nada e o resto dela continua valendo (o Pixel, os quatro eventos, a caixa única). A frase da base legal das duas medições continua "a definir" na política, porque o ok foi à forma do consentimento. **Recomendação:** confirmar essa leitura. **Se decidir diferente** (por exemplo, o ok cobre também a base legal): a frase do item 7 sai do "a definir" na v12, com o texto que você mandar.
8. **A numeração da decisoes.md.** O pull request #13 (pedido 28) leva a decisoes.md à v21 e ainda não entrou na main. **Feito:** aqui ela vai da v20 à v22, com a #135, para não haver duas v21 diferentes, e à v23, com a #136 (o texto da capa). A #13 muda a linha #134 e esta muda a #116, a #122 e a #127 e acrescenta a #135 e a #136, logo depois da #134: o segundo merge vai dar conflito na decisoes.md (a versão e as linhas vizinhas). **Recomendação:** fazer o merge do #13 primeiro; o Claude resolve o conflito deste se você pedir. **Se decidir diferente:** nada muda no conteúdo; só quem resolve o conflito.
9. **A letra da frase do cabeçalho fica muito pequena.** Para caber numa linha na largura do botão, a letra diminui onde o botão é estreito. Medido: no cabeçalho do quiz e da landing, 7,5 px (no celular, o cabeçalho do quiz ainda encolhe: uns 6,7 px à vista em 375 e 6,4 px em 360); sob o botão da página do quiz, 12 px no celular e 9,5 px no computador; no botão fixo do celular, 11,5 px; sob as outras chamadas da landing, 12 px. **Feito:** como a sua mensagem manda, sem mudar o tamanho de nenhum botão; a frase fica centrada sob o botão quando sobra espaço. **Recomendação:** abaixo de uns 9 px a frase fica difícil de ler, e o aceite vale melhor quando a pessoa consegue ler o que aceita. Dois caminhos, sem mexer no texto: alargar o "Fazer a Análise" do cabeçalho (com uns 235 px, a frase cabe em 11 px; hoje ele tem 181 no computador e 162 em 375, onde disputa espaço com o título) e o da página do quiz no computador (com uns 290 px, cabe em 12 px; hoje, 229); ou, no celular, tirar o botão do cabeçalho da capa, porque o da página e o fixo do rodapé estão logo ali. **Se decidir diferente:** muda só o estilo do botão escolhido; a frase se ajusta sozinha.
10. **O espaço no fim da capa, no celular.** "Nada mais muda na capa", mas o botão fixo do rodapé ficou mais alto com a frase. **Feito:** a capa ganhou um espaço de 116 px no fim, para nada ficar embaixo do botão fixo, e a marca de protótipo subiu de 84 para 104 px. **Recomendação:** manter; sem isso, a frase cobriria o fim da capa. **Se decidir diferente:** a frase do botão fixo sai, e o espaço volta.
11. **Os dois acertos da landing.** (a) Nas colunas com espaço entre as peças, a frase ficava 23 a 26 px abaixo da chamada; passou a 8 px, como nas outras. (b) O programa original da landing leva todo link do cabeçalho até o cartão da oferta; sem um ajuste, o link da frase do cabeçalho não abria a política. **Feito:** os dois, só no programa da v9. **Recomendação:** manter.
12. **Os prints do aviso saíram.** aviso-375.png e aviso-1440.png, em entregas/quizzes/quiz-01/prints/, mostravam o aviso, que não existe mais. **Feito:** apagados (estão no histórico do Git). Os outros prints do quiz não foram regravados, porque as letras saem diferentes nesta máquina (como nos pedidos 25 a 27); os prints da capa com a frase estão no chat. **Recomendação:** regravar os prints do quiz no Mac, num pedido curto, quando quiser.
13. **Como retirar o aceite.** Sem o link "Cookies", a página não tem mais um jeito de voltar atrás; a proposta do T14 manda apagar os dados do site no navegador. **Feito:** só a proposta de texto; nada no código. **Recomendação:** mostrar o T14 ao jurídico junto com os outros trechos, porque a LGPD pede que a retirada do consentimento seja fácil e gratuita. **Se decidir diferente:** um link discreto "Retirar o aceite" no fim das páginas, que apaga o "aceito" e os cookies, num pedido próprio.
14. **O diagnóstico depende do aceite.** Com a b, o único botão com nome que leva ao diagnóstico é o "Fazer a Análise", e clicar nele é o aceite da medição; o T13 diz, para quem não aceita, "não clique". **Feito:** o texto proposto diz isso com todas as letras, sem esconder. **Recomendação:** o jurídico já deu o ok a esta forma; vale ele ver o T13 junto. **Se decidir diferente:** só o texto muda.
15. **A copy do quiz ainda tem a nota.** A copy (entregas/quizzes/quiz-01/copy.md, v7 na main) diz, na seção 2, que a capa tem a letra miúda (M7), e não fala da frase do aceite. O pull request #13 leva a copy à v8. **Feito:** a copy não foi editada aqui, para não haver duas v8 diferentes nem um conflito a mais no merge; a página e o registro de versões dizem que a nota saiu. **Recomendação:** depois do merge do #13 e deste, a copy v9: o selo, a headline, a sub-headline e o bônus da #136 na seção 2; a letra miúda sai da seção 2 (com a sua frase como motivo e o M7 marcado como fora da página), e entra a frase do aceite, citando o bloco consentimento do aviso-de-cookies v5. **Se decidir diferente:** a copy v9 entra neste PR, e o conflito com o #13 cresce (o cabeçalho e o começo da copy).
16. **O selo e o nome da Análise.** O selo de hoje mostra o nome público da Análise, "Análise Estratégica do Sistema de Vendas" (#117; #127: "em tudo"). O selo novo diz "Análise Estratégica do Funil", e não está escrito se é só o selo da capa ou o nome novo da Análise. **Feito:** só o selo, em texto. O nome continua no título da aba, no relatório de exemplo logo abaixo do botão (no celular, a primeira coisa depois dele), no relatório do fim e nas chamadas da landing ("Faça uma Análise Estratégica do Sistema de Vendas"), que levam ao quiz. A #127 ganhou, em "Revista por", a #136, só no selo; e a ficha, uma nota. **Recomendação:** um nome só. Quem clica em "Faça uma Análise Estratégica do Sistema de Vendas" e chega numa capa que diz "Análise Estratégica do Funil", com o relatório de exemplo dizendo "do Sistema de Vendas", lê dois produtos. Se "do Funil" for o nome novo, a troca entra em tudo ainda na b, antes da publicação, sem versão nova. **Se decidir diferente:** nome novo: a ficha muda (analise-nome-publico) e a cascata leva o nome ao título da aba, ao relatório de exemplo, ao relatório do fim, à landing (v10) e à base; o selo continua. Só o selo: nada muda.
17. **O bônus e o Júnior.** O conflito-10 diz que o plano de ação de 90 dias é do Júnior, com o Otávio, e "está confirmado" não diz se o Júnior confirmou. **Feito:** o fato entrou na ficha como pendente-aprovacao (otavio: 06/12/2026; junior: pendente), valendo para o protótipo, como o nome da agência; o conflito-10 e a lacuna-22 ganharam a situação de 06/12. **Recomendação:** se o Júnior já confirmou, diga, e o campo vira decidido, fechando o conflito-10. **Se decidir diferente:** muda só o status na ficha, nas lacunas e na #136; a página não muda.
18. **Como o bônus chega a quem fez a Análise.** A capa promete o plano a todo mundo que faz a Análise. No fim do quiz, só o qualificado ouve falar dele, na conversa gratuita ("Eu te apresento um plano de ação de 90 dias..."); quem não se qualificou vê "Quer conversar com o meu time sobre o seu diagnóstico?", sem o plano, e o relatório não fala do plano para ninguém. Não está escrito o que o plano traz nem quando e como ele chega a cada um. **Feito:** nada mudou no fim do quiz (a mensagem não fala dele: "O resto do pedido continua igual"); a ficha registra que o conteúdo e a entrega do plano não estão decididos. **Recomendação:** antes de publicar, dizer como o não qualificado recebe o plano (na conversa com o time, por exemplo) e, se for o caso, o relatório do fim lembrar o bônus. Uma promessa na capa que metade das pessoas não vê cumprida no fim pesa contra a confiança. **Se decidir diferente:** muda o fim do quiz (página e copy), na b, se vier antes da publicação, ou numa versão c.
19. **O bônus só acima do botão da página.** A capa tem três "Fazer a Análise" (cabeçalho, página e o fixo do rodapé no celular), e o pedido diz "acima do botão". **Feito:** só acima do da página, que é o que segue a sub-headline. **Recomendação:** manter. O botão fixo aparece quando o da página sai da tela, e uma linha a mais nele cobre mais da página. **Se decidir diferente:** a linha entra também na barra fixa, que fica uns 25 px mais alta, e o espaço do fim da capa cresce junto.
