# 31 · A visita só quando a página estiver visível para a pessoa

Pedido do Otávio, numa mensagem na conversa com o Claude Code online em 09/12/2026, com a seção 10 do pedido do painel (roteiros/pedido-para-o-repositorio-do-safra.md, no repositório dashboard-midia-paga, commit 4ed8bdb), copiada abaixo como estava nesse commit. Decisão #144.

---

## A mensagem

Pedido novo: a seção 10 do pedido do painel (roteiros/pedido-para-o-repositorio-do-safra.md, no repositório dashboard-midia-paga, commit 4ed8bdb). A visita só é gravada quando a página fica visível para a pessoa.

Por quê: em 08/12, o site gravou 33 marcas de clique para 28 cliques da Meta. Não há marca repetida nem marca nas duas páginas. A suspeita é a página carregada pelo aplicativo sem ninguém ver.

O que muda: na landing e no quiz, o evento visita sai na primeira vez em que a página fica visível (por exemplo, document.visibilityState igual a "visible" e fora de pré-renderização). Se a página carregar escondida e nunca aparecer, não sai visita. A marca e as utm continuam iguais. Nada muda no garçom, no banco nem na política.

Prepare e teste. Com os testes passando, use a mesma exceção à regra 7: você faz o merge e publica. No fim, me mande a hora exata da publicação, em Brasília e em UTC.

---

## A seção 10 do pedido do painel (commit 4ed8bdb)

### 10. A visita só quando a página estiver visível para a pessoa (pedido, 09/12/2026)

Pedido do Otávio, para levar ao Safra. **Nada foi feito na central sobre isto:** o que a página grava é do repositório do Safra. A investigação inteira está em `roteiros/investigacao-marcas-e-cliques.md`, no repositório da central.

**O que aconteceu.** Desde 07/12/2026, 12h41, a visita grava a marca do clique da Meta (garçom v9, quiz v21, landing v11). A central conta as visualizações de página pelas marcas diferentes. Nos primeiros dias, o banco contou **mais marcas do que a Meta contou de cliques no link**. A métrica e o fuso estão conferidos. A principal suspeita é a página ser carregada por trás, com o endereço do anúncio, antes de alguém vê-la (o pré-carregamento do aplicativo). Hoje isso viraria visita, porque as duas páginas mandam a visita no instante em que o programa da página roda, sem olhar se a página está à vista.

**O pedido.** Na landing (`entregas/landings/landing-page-02`) e no quiz (`entregas/quizzes/quiz-01`):

1. **A visita só é mandada com a página visível.** Ao abrir: se `document.visibilityState` for `visible` e a página não estiver em pré-renderização (`document.prerendering` diferente de `true`), manda na hora, como hoje. Se não, espera a primeira vez em que a página ficar visível (`visibilitychange`; e `prerenderingchange`, onde existir) e manda nesse instante, uma vez só.
2. **No quiz, o evento de abertura (`inicio_quiz`, a ordem 0) segue a mesma regra**, junto com a visita e depois dela, como hoje.
3. **`ocorrido_em` é o instante em que a página ficou visível**, e não o do carregamento.
4. **Se a página nunca ficar visível, nada é mandado.** Para o banco, essa abertura não existiu.
5. **O resto não muda:** o código de sessão pode continuar nascendo ao abrir, na memória da aba; o repasse da landing ao quiz; as etapas, as barreiras e a escolha dos cookies, que já dependem de um gesto da pessoa; a volta pela memória do navegador, que não manda visita nova. Fica para o Safra decidir se os "segundos" das etapas passam a contar de quando a página ficou visível.
6. **Sem mudança no garçom e sem mudança no banco.** É só página.

**O que testar lá.** Quatro casos, com o navegador de teste: página visível ao abrir (uma visita, como hoje); página escondida ao abrir (nenhum pedido ao garçom); escondida e depois visível (uma visita, no instante em que apareceu, com a marca); escondida até fechar (nada).

**O que muda nos números.** As aberturas da página e as visualizações podem cair, na medida do que era página que ninguém viu. É quebra de série nas duas. **O Safra passa a hora da publicação e o código da versão**, e a central registra a quebra, como nas outras publicações.

**Como saber se era isso.** A consulta `banco/consultas/marcas-e-cliques.sql`, da central, mostra por dia as marcas ao lado dos cliques da Meta. Se depois da publicação as marcas ficarem dentro dos cliques, era o pré-carregamento. Se não ficarem, não era, e a mudança continua certa: página que ninguém viu não é visualização.

**A outra saída, que eu não recomendo agora.** Continuar mandando a visita ao abrir e gravar junto se a página estava visível. Dá a prova sem mexer nas contagens, mas pede coluna nova no banco, porta nova no garçom e leitura nova na central. A mudança só de página é menor e desfaz fácil.

**Sem dado pessoal.** Nada novo é gravado: muda só o momento em que a visita sai.
