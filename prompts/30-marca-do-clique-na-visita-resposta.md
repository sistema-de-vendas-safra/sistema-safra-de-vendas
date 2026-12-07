# 30 · Resposta · a marca do clique na visita e a origem completa na visita da landing

Resposta ao pedido do Otávio de 07/12/2026 (prompts/30-marca-do-clique-na-visita.md; decisão #140). Feito no branch claude/sleepy-sagan-mgaosk, no mesmo pull request #15 dos registros da publicação da b (pergunta 12). **Nada foi publicado, nada rodou no Supabase e nenhuma chave foi criada:** o Claude parou antes de publicar, como o pedido manda. O roteiro da publicação é entregas/prototipo-funil-01/APLICAR-30.md.

## O que foi feito

- **Decisão #140** em base/decisoes.md (v25), com a nota na #121; **a planta do banco** (dados/planta/planta.md, v8): a coluna fbclid da visita guarda a marca.
- **O banco:** a migração 008 (dados/banco/migracoes/008-marca-do-clique-na-visita.sql) faz a versão 3 de registrar_evento: a visita aceita o campo fbclid, e só uma marca no formato (32 caracteres de 0 a 9 e de a a f) é gravada; qualquer outra coisa, mesmo um código inteiro que escapasse, vai vazia, sem recusar a visita. O início do quiz e o clique continuam recusando o fbclid. Nada mais muda: nenhuma tabela, restrição, permissão nem linha. O conferir.sql vai à v9, com a linha 24 ("24 de 24"; sem a 008, "23 de 24"). README do banco v12.
- **O garçom v9** (entregas/garcom/): na visita, troca o fbclid pela marca: os 32 primeiros caracteres, em hexadecimal, do HMAC-SHA256 do código com a chave secreta CHAVE_MARCA_DO_CLIQUE (no mínimo 32 caracteres; o roteiro gera 64). O código inteiro não é gravado nem aparece no log. Sem a chave, ou com um código fora do formato, a visita vai sem a marca, e o log diz "fbclid: sem-chave" ou "fbclid: formato", sem o código. O fbclid em outro tipo de evento é recusado antes do banco. O fim do quiz não muda: continua com o código inteiro (#121). O wrangler.toml (v16) só ganha o nome do segredo, em comentário.
- **O quiz v21** (entregas/quizzes/quiz-01/pagina/): ao abrir, manda a visita, antes do início do quiz, com as mesmas etiquetas (quiz-01, versão 3), a mesma sessão, as cinco utm e o fbclid do endereço, se estiver no formato. Até a v20, o quiz não mandava visita (pergunta 1). Nada muda na tela.
- **A landing v11** (entregas/landings/landing-page-02/): a visita leva as cinco utm (utm_medium, utm_content e utm_term saneadas como no quiz) e o fbclid do endereço, se estiver no formato. Nada muda na tela. No banco, continua a versão 1.
- **O registro de versões** (entregas/registro-de-versoes/, v3): quatro linhas novas, "a preencher na publicação", duas do quiz v21 e duas da landing v11.
- **O ensaio v23** (nucleo/ferramentas/ensaio/): roda a 008 duas vezes no banco de verdade, com o garçom v9 e uma chave de mentira, e confere a marca na ponta.
- **O roteiro APLICAR-30**, com a chave (A1), a migração (A2), a política (A3), o merge (A4), a publicação, a conferência e a volta.
- **A política** (entregas/documentos/politica-de-privacidade.md) **não foi mudada**: continua a v12. A proposta da v13 está abaixo.

## Como a marca funciona

- **O que é.** A Meta põe no link de cada anúncio clicado um código novo, o fbclid. O garçom calcula, com a chave secreta, um resumo desse código (HMAC-SHA256) e guarda só os 32 primeiros caracteres dele. Sem a chave, não dá para calcular a marca de um código, nem voltar da marca ao código.
- **Diferente para cada clique.** Cada clique tem um código diferente, e códigos diferentes dão marcas diferentes. Com 32 caracteres (128 bits), a chance de dois cliques terem a mesma marca é desprezível.
- **A mesma marca para o mesmo clique.** Quem chega à landing por um anúncio e vai ao quiz leva o mesmo código no endereço: as duas visitas ganham a mesma marca. Recarregar a página também dá a mesma marca. O ensaio confere isso (pergunta 5).
- **A chave.** Mora só no cofre do Worker (CHAVE_MARCA_DO_CLIQUE). No repositório, só o nome. O APLICAR-30, A1, diz como você gera e guarda o valor sem ele passar pelo chat, no Windows e no Mac.

## A política v13 · a proposta

A política v12 não fala da marca: o item 7 descreve a medição que é nossa (a etiqueta do link e o código da visita, sem cookie e sem depender do aceite), e o código do clique aparece só no envio pelo nosso sistema, com a caixa marcada. A marca é medição nossa, feita antes do clique de aceite, então a política muda antes, como o item 7 promete ("Se a medição mudar, esta política muda antes"). São três trechos do "Texto para o lead", na ordem em que aparecem. Aprovados, entram na v13, que vai ao ar junto (APLICAR-30, A3), com uma linha por trecho no registro de versões.

**P1 · Item 2, "Na página de apresentação", segunda frase.**
- Hoje: "Ela só lê a etiqueta do link pelo qual você chegou (de onde veio, por exemplo um story ou a bio, e de qual campanha) e registra a data e a hora da visita."
- Proposta: "Ela só lê as etiquetas do link pelo qual você chegou (de onde veio, por exemplo um story, a bio ou um anúncio, de qual campanha e, quando o link traz, outros detalhes do anúncio, como o formato e a peça) e registra a data e a hora da visita. Se você chegou por um anúncio da Meta, ela registra também uma marca do clique no anúncio, feita a partir do código que a Meta põe no link (ver item 7)."

**P2 · Item 2, "No diagnóstico", começo do parágrafo "Enquanto você responde...".**
- Hoje: "Enquanto você responde, a página registra também quais telas você viu e o tempo entre elas, [...]"
- Proposta: "Quando você abre o diagnóstico, a página registra a visita do mesmo jeito que a página de apresentação: as etiquetas do link, a data e a hora e, se você chegou por um anúncio da Meta, a marca do clique (ver item 7). Enquanto você responde, a página registra também quais telas você viu e o tempo entre elas, [...]" (o resto do parágrafo fica igual).

**P3 · Item 7, "A medição que é nossa."**
- Hoje: "O link pelo qual você chegou leva uma etiqueta de origem e de campanha, e a página cria um código de visita que é esquecido quando você fecha a aba. Esse código só passa a ser ligado a você se você terminar o diagnóstico e enviar o contato. Essa medição não usa cookie, não guarda nada no seu navegador e não depende do seu aceite."
- Proposta: "O link pelo qual você chegou leva etiquetas de origem e de campanha, e a página cria um código de visita que é esquecido quando você fecha a aba. Esse código só passa a ser ligado a você se você terminar o diagnóstico e enviar o contato. Se você chegou por um anúncio da Meta, o link traz também o código do clique no anúncio, que a Meta põe no endereço. Na visita, o nosso servidor não guarda esse código: guarda só uma marca feita a partir dele, com uma chave secreta que só o nosso servidor tem. A marca é diferente para cada clique, não dá para voltar dela ao código e não vai ao Google nem à Meta. Ela serve para contar quantas vezes as nossas páginas foram abertas a partir dos nossos anúncios. O código inteiro só fica guardado se você enviar o diagnóstico com a caixa de aceite marcada: ele fica no seu cadastro, para o envio pelo nosso sistema descrito abaixo. Essa medição não usa cookie, não guarda nada no seu navegador e não depende do seu aceite."

**O que fica como está:** o "Como você aceita" e tudo o que fala do aceite (#135, #139); o envio pelo nosso sistema, que já fala do "código do clique no anúncio, se houver"; a base legal ainda a definir das medições do Google e da Meta; e o item 8 (pergunta 10). Na seção "Para a equipe", a v13 ganha o parágrafo da versão, e em depende_de, decisoes vai a 25, quiz-01-pagina a 21 e landing-page-02 a 11.

## Os testes

Rodados em 07/12/2026, numa máquina Linux na nuvem:

- **O banco**, dados/banco/testar-migracao.mjs: **266 de 266** (a 008 num Postgres de verdade, duas vezes, com o conferir.sql v9; a marca gravada, o código inteiro e o que sai do formato gravados vazios, o fbclid recusado no início e no clique).
- **O garçom**, entregas/garcom/teste/testar-garcom.mjs: **633 de 633** (eram 569; 64 novas: a marca igual à de um HMAC calculado à parte, a mesma para o mesmo código e diferente para códigos diferentes, sem a chave, com a chave curta, com o código fora do formato, o código nunca no log nem no que vai ao banco).
- **A landing**, nucleo/ferramentas/prints/testar-landing-02.js (v4): **62 de 62** (as 53 da v10 e 9 novas, da visita).
- **O quiz**, nucleo/ferramentas/prints/testar-quiz-01.js: **990 de 990** (eram 980; 10 novas: a visita em cada uma das três larguras e as 7 da seção 12b, com o fbclid no endereço).
- **O ensaio**, nucleo/ferramentas/ensaio/ensaio.mjs (v23): **395 de 395**, em 298 segundos (eram 382; 13 novas, com a marca conferida no banco). A primeira rodada pegou 3 conferências antigas que contavam os eventos da sessão sem a visita do quiz; passaram a contar as duas visitas, em qualquer ordem entre a do quiz e o início, sem mudança no código do site.

Os prints das páginas não foram regravados: nada muda na tela.

## Perguntas para o Otávio

Escolhas provisórias, pelo caminho mais conservador (Regra de pausas).

1. **O quiz passa a mandar a visita.** Até a v20, ao abrir, o quiz mandava só o início do quiz; a visita era só da landing. O pedido diz "no próprio evento de visita, em todas as páginas do funil". **Feito:** o quiz v21 manda a visita antes do início, com a marca. Dois efeitos: o painel passa a ver visitas do quiz (quiz-01), além das da landing; e quem abre o quiz direto, sem a landing, passa a ter a primeira_visita_em preenchida no fim do quiz (antes, ficava vazia). **Recomendação:** manter. **Se decidir diferente:** o quiz volta a não mandar visita, e quem chega ao quiz direto pelo anúncio fica fora da contagem do painel.
2. **O quiz v21 continua a versão b (3) no banco.** Nada muda na tela, só o que vai ao banco. **Feito:** sem letra nova e sem linha nova no catálogo; o registro de versões ganha quatro linhas dentro da b e da landing 1, e a hora da publicação separa os dados de antes e de depois (#139). **Recomendação:** manter. **Se decidir diferente:** uma linha (quiz-01, 4) no catálogo antes da publicação, a letra c, e o quiz manda 4.
3. **A landing continua a versão 1 no banco**, como na b (resposta à pergunta 3 do pedido 29). **Recomendação:** manter. **Se decidir diferente:** uma linha (landing-page-02, 2) no catálogo antes da publicação.
4. **A marca tem 32 caracteres hexadecimais, sem prefixo.** **Feito:** os 32 primeiros do HMAC-SHA256, e o banco só aceita esse formato. **Recomendação:** manter. **Se decidir diferente:** o tamanho muda no garçom e na migração juntos, antes da publicação.
5. **Como o painel conta.** A mesma marca vale para o mesmo clique na landing, no quiz e nas recargas. **Feito:** nada no painel. **Recomendação:** para "visualizações de página" de cada página, marcas diferentes por entrega; somando as duas páginas, o clique que passa pela landing e pelo quiz conta uma vez. **Se decidir diferente:** para contar cada abertura, mesmo recarga, o painel conta linhas de visita, e não marcas.
6. **Trocar a chave muda as marcas dali em diante.** **Feito:** nenhuma troca programada; o APLICAR-30 diz como trocar. **Recomendação:** trocar só se a chave vazar. **Se decidir diferente** (troca periódica): a cada troca, um clique que estiver no meio dela ganha duas marcas e conta duas vezes; é raro.
7. **Sem a chave, a visita vai sem a marca, e não é recusada.** **Feito:** o garçom grava a visita com o fbclid vazio e escreve "fbclid: sem-chave" no log; a C1 do APLICAR-30 mostra. **Recomendação:** manter, para não perder a visita. **Se decidir diferente:** recusar a visita sem chave faz a visita se perder.
8. **Nenhuma cópia da chave.** **Feito:** o APLICAR-30 manda guardá-la só no cofre do Worker. **Recomendação:** sem cópia: perder a chave só obriga a gerar outra. **Se decidir diferente:** uma cópia num gerenciador de senhas do Safra, nunca em arquivo, no Drive ou no chat, registrada em conexoes.md.
9. **A política v13 depende da sua aprovação.** **Feito:** a v12 não mudou; P1 a P3 acima. A publicação espera a aprovação (APLICAR-30, A3). **Recomendação:** aprovar P1 a P3. **Se decidir diferente:** com outro texto, o Claude aplica o seu; sem a v13, a publicação não acontece.
10. **O prazo de guarda das visitas.** O item 8 da política dá prazo para os dados do diagnóstico, do Google Analytics e das etapas, mas não para os registros de visita, nem antes desta mudança. **Feito:** nada; a proposta não inventa prazo. **Recomendação:** o mesmo prazo das etapas (ficha-de-fatos#prazo-de-guarda-etapas), com uma frase no item 8 da v13: "Os registros de visita, com as etiquetas do link e a marca do clique, ficam guardados pelo mesmo prazo." **Se decidir:** a frase entra na v13, junto com P1 a P3.
11. **A base legal da nossa medição.** A política diz que a medição que é nossa não depende do aceite, mas não diz a base legal dela; a marca vem de um código do clique. **Feito:** nada. **Recomendação:** levar P3 ao jurídico junto com a base legal das medições do Google e da Meta, que continua a definir (#139); não precisa travar a publicação. **Se decidir diferente:** a v13 espera o jurídico, e a publicação também.
12. **O pedido 30 no mesmo pull request #15.** Esta sessão trabalha num branch só, e o #15 (os registros da publicação da b) ainda não entrou na main. **Feito:** o pedido 30 subiu no mesmo branch e no mesmo pull request. **Recomendação:** um merge só do #15, depois da A3. **Se decidir diferente:** o Claude separa os commits do pedido 30 num pull request novo.
13. **P1 descreve também as utm que já eram lidas.** Desde o quiz v14 (pedido 24), a página lê utm_medium, utm_content e utm_term; a política dizia só "origem e campanha". **Feito:** P1 inclui "outros detalhes do anúncio, como o formato e a peça". **Recomendação:** aprovar junto. **Se decidir diferente:** P1 fica só com a frase da marca.

## Parte 2 · As suas respostas, aplicadas (07/12/2026)

As suas respostas estão em prompts/30-marca-do-clique-na-visita-respostas-do-otavio.md, como vieram; a decisão #141 (base/decisoes.md, v26) as registra.

- **Mantidas as recomendações 1 a 4, 6 a 8, 12 e 13:** o quiz manda a visita; o quiz v21 continua a versão 3 no banco, e a landing, a versão 1; a marca com 32 caracteres, sem prefixo; troca da chave só se vazar; sem a chave, a visita vai sem a marca; a chave só no cofre do Worker; um merge só do #15; P1 com as utm aprovado junto.
- **Pergunta 5:** o painel conta as marcas diferentes no total, no funil, e por página, na tela Páginas. É do painel; nada mudou aqui.
- **Pergunta 9:** P1, P2 e P3 aplicados como estavam na política v13 (entregas/documentos/politica-de-privacidade.md), com o parágrafo "Versão 13" na seção "Para a equipe" e o aprovado_por do Otávio em 07/12/2026; o Júnior e o Euclides seguem pendentes, como nas versões anteriores. O registro de versões (v4) ganha três linhas, P1 a P3, "a preencher na publicação".
- **Pergunta 10:** a frase do prazo de guarda das visitas não entrou. O item 8 fica como estava.
- **Pergunta 11:** o ok do jurídico ao P3 está registrado na #141. A base legal das medições do Google e da Meta continua a definir (#139).
- **A1 e A2:** feitas por você (a chave no cofre do Worker; a 008 no Supabase, 24 de 24). Anotadas no APLICAR-30.
- **A4, o merge:** pela exceção à regra 7 que você autorizou só para esta publicação, o Claude faz o merge do #15 na main depois dos testes; o log.md registra a exceção com o commit do merge.
- **Os testes, de novo, com a v13:** rodados antes do merge; o resultado está no log.md e no pull request.
