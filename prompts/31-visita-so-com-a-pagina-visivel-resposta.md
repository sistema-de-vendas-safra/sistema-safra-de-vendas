# 31 · Resposta · a visita só com a página à vista

Resposta ao pedido do Otávio de 09/12/2026 (prompts/31-visita-so-com-a-pagina-visivel.md, com a seção 10 do pedido do painel; decisão #144). Feito no branch claude/sleepy-sagan-mgaosk. Nada mudou no garçom, no banco nem na política, e nenhuma chave passou pelo chat ou pelo repositório.

## O que foi feito

- **O quiz v23** (entregas/quizzes/quiz-01/pagina/): a visita e o início do quiz (a ordem 0) saem juntos, nessa ordem, só quando a página está à vista para a pessoa. À vista quer dizer `document.visibilityState` igual a "visible" e fora de pré-renderização (`document.prerendering` diferente de true). Se a página abre assim, os dois saem na hora, como até a v22. Se abre escondida ou em pré-renderização, os dois esperam o primeiro `visibilitychange` ou `prerenderingchange` que a deixar à vista e saem nesse instante, uma vez só. O `ocorrido_em` é o desse instante. Se a página nunca aparece, nada sai. A função é `quandoVisivel`, no programa da página.
- **A landing v13** (entregas/landings/landing-page-02/): a visita, na mesma regra, no programa do fim do index.html. O repasse ao quiz não espera nada: o botão leva ao quiz com a mesma sessão, como antes.
- **O que não muda:**
  - o código de sessão, que nasce ao abrir, na memória da aba;
  - as utm, o fbclid e a marca do clique (o garçom v9);
  - as etapas, as barreiras e a escolha dos cookies, que já dependem de um gesto da pessoa;
  - a volta pela memória do navegador, que não roda o programa de novo e não manda visita nova;
  - os segundos das etapas e da proteção, que continuam contados da abertura (pergunta 1).
- **Base e registros:**
  - a decisão #144 em base/decisoes.md (v29), com a nota na #140;
  - os READMEs das duas páginas;
  - o registro de versões (v8), com três linhas;
  - o log e o índice.

## Os testes

O navegador do teste, sem janela, mostra toda página como visível, até numa aba de fundo. Tentei também a pré-renderização de verdade (as regras de especulação do Chromium 158): ela não aconteceu nesse navegador, e a página só carregou depois do clique. Por isso, os testes põem o estado da página (`visibilityState`, `hidden` e `prerendering`) antes do programa dela rodar e avisam a mudança como o navegador avisa.

| Caso do pedido | Landing (seção 7, em 375) | Quiz (seção 12c, em 375) |
|---|---|---|
| Visível ao abrir | uma visita, na hora | a visita e o início, na hora, nessa ordem |
| Escondida ao abrir | nenhum pedido ao garçom | nenhum pedido ao garçom (nem evento nem medição) |
| Escondida e depois visível | uma visita, no instante em que apareceu, com o fbclid que vira a marca; esconder e mostrar de novo não manda outra | a visita e o início, no instante em que apareceu, na mesma sessão; nada mais ao esconder e mostrar de novo |
| Escondida até fechar | nada | nada |
| Pré-renderização (visível, mas com `prerendering` true) | nada até o `prerenderingchange`; depois, uma visita | nada até o `prerenderingchange`; depois, os dois |

- **Landing:** 71 de 71 (eram 62; 9 novas).
- **Quiz:** 1000 de 1001 (eram 991 de 992; 9 novas, todas certas). A única falha é a de antes, "a capa cabe na primeira tela com o botão à vista", em 360 por 640.
- **A prova de que os testes pegam o erro:** os testes novos, rodados contra o index.html da landing v12, falham em 4 conferências: escondida ao abrir, o instante da visita, escondida até fechar e a pré-renderização.

## A publicação

**No ar desde 09/12/2026, 14h10min11s em Brasília (17h10min11s UTC), na versão e3c9316e-8ac1-4e8a-aae9-9cd052f742f7 da Cloudflare, com 100% do tráfego.** É a hora da quebra de série, para a central registrar. Versão de volta: f124c9be-0337-482f-a0f7-c9c18f97aeec. Publicada a partir da main, depois do merge do #20 pelo Claude (commit eac775e1598dc968655567582c3bb82459309b20). Subiram só os 2 arquivos que mudaram (a página do quiz e a da landing), e os cinco segredos continuam, só pelo nome.

Conferência no ar, como aparelho da equipe, com todo pedido ao garçom segurado no navegador (nada chegou ao banco): 16 de 16, os quatro casos e a pré-renderização na landing e no quiz. Na primeira rodada, 2 conferências falharam por uma exigência errada do próprio script: ele barrava a medição da Cloudflare (static.cloudflareinsights.com, #133), que a borda põe em toda página e que a conferência das outras publicações já tratava como esperada. O script passou a aceitar só esse endereço, que continuou barrado.

O merge leva junto o pull request #20 (o registro da publicação de 07/12/2026, 17h19min08s), que estava aberto no mesmo branch. O Otávio respondeu, em 09/12/2026: "Sim, leve o #20 junto".

## O que fica de fora

- **O pré-carregamento do aplicativo da Meta não dá para reproduzir aqui.** Se a tela escondida do aplicativo disser à página que ela está à vista, esta mudança não diminui a contagem. A consulta banco/consultas/marcas-e-cliques.sql, da central, mostra isso nos dias seguintes. É como a seção 10 diz: se as marcas ficarem dentro dos cliques, era o pré-carregamento; se não ficarem, não era, e a mudança continua certa.
- **Quebra de série:** as aberturas e as visualizações de página podem cair, na medida do que era página que ninguém viu. A hora da publicação e o código da versão estão acima e no log.md, para a central registrar a quebra.

## Perguntas para o Otávio

Escolhas provisórias, pelo caminho mais conservador (Regra de pausas). Respondidas pelo Otávio em 09/12/2026 (#145): prompts/31-visita-so-com-a-pagina-visivel-respostas-do-otavio.md.

1. **Os segundos das etapas.** A seção 10 deixa ao Safra decidir se os segundos das etapas (`segundos_desde_inicio`, na medição) passam a contar de quando a página ficou à vista.
   - **Feito:** nada mudou. As etapas e a proteção contra robôs (`duracao_s`, o tempo mínimo) continuam contando da abertura.
   - **Recomendação:** contar as etapas de quando a página ficou à vista, porque é o tempo da pessoa na página. Manter a proteção contando da abertura, porque é a conta com mais folga contra recusar gente de verdade.
   - **Se decidir assim:** uma mudança pequena no quiz (v24), sem mudança no banco nem no garçom, com quebra de série nos segundos das etapas na hora da publicação.
2. **A versão no banco continua a mesma.** O quiz continua a b (versão 3) e a landing, a versão 1.
   - **Feito:** sem letra nova e sem linha nova no catálogo. A hora da publicação separa os dados de antes e de depois, como na #140.
   - **Recomendação:** manter, porque nada muda na tela.
   - **Se decidir diferente:** uma letra nova (c), com a linha no catálogo do banco antes de publicar.
3. **Navegador sem `visibilityState`.** Num navegador antigo que não diz se a página está à vista, a página manda como antes, na hora.
   - **Feito:** vale como à vista.
   - **Recomendação:** manter. Os navegadores de hoje têm esse dado, e assim nenhum navegador antigo fica sem visita.
   - **Se decidir diferente:** nesses navegadores, nada sai.
