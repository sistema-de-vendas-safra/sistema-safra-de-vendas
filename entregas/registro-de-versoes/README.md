---
id: registro-de-versoes
versao: 9
status: rascunho
aprovado_por:
  otavio: pendente
depende_de:
  - id: quiz-01-pagina
    versao: 23
  - id: landing-page-02
    versao: 13
  - id: prototipo-funil-01
    versao: 27
  - id: banco-catalogo-prototipo
    versao: 4
  - id: decisoes
    versao: 29
  - id: ficha-de-fatos
    versao: 15
desatualizado: true
---

# Registro de versões das páginas no ar

Pedido do Otávio (06/12/2026, prompts/29-quiz-versao-b.md): um registro de cada versão das páginas, com o nome e o número, a data e a hora em que entrou no ar e cada mudança, com o elemento, o antes, o depois e o motivo. Começa pela a (versão 2 no banco) e pela b (versão 3) do quiz.

## Onde estão os dados

Em [versoes.csv](versoes.csv), uma linha por mudança. O GitHub mostra o arquivo como tabela; uma planilha abre direto.

| Coluna | O que diz |
|---|---|
| pagina | o id da entrega (quiz-01, landing-page-02, politica-de-privacidade) |
| endereco | o caminho no site svsafra.gotriad.com.br |
| versao_nome | o nome da versão nos registros e no painel (a, b, c...). Só o quiz tem nome por enquanto |
| versao_banco | o número que a página manda ao banco (versao_entrega), que precisa estar no catálogo public.entregas |
| versao_da_pagina | a versão do documento da página no repositório (o cabeçalho do README da entrega) |
| no_ar_desde_brasilia e no_ar_desde_utc | a hora em que a Cloudflare registrou a publicação, como no log.md |
| publicacao | o id da versão na Cloudflare (wrangler deployments list) |
| elemento, antes, depois, motivo | a mudança; o motivo cita a decisão (#n, em base/decisoes.md) ou o pedido |

Para separar os dados de cada versão no banco: pelo número (`versao_entrega` 2 é a a, 3 é a b). As etapas da medição (`etapas_quiz`) não levam o número: separe pela hora de publicação (pergunta 4 da resposta do pedido 29).

## Como acrescentar uma versão

1. Antes da publicação: uma linha por mudança, com a data e a hora "a preencher na publicação". Uma versão nova do quiz ganha a letra seguinte e o número seguinte no banco, com a linha nova no catálogo (dados/banco/catalogo-prototipo.sql) rodada antes de publicar.
2. Na publicação: a data e a hora exatas, em Brasília e em UTC, e o id da versão na Cloudflare, nas linhas da versão, iguais às do log.md.
3. Nada se apaga: a versão que sai do ar continua no registro.

## Estado

**A b está no ar desde 07/12/2026, 10h23min54s em Brasília (13h23min54s UTC), na versão 00524a0a-e9c2-4a89-b168-caee59f022c7 da Cloudflare**, com a landing v10 (e o que a v9 trouxe) e a política v12, sem medição, pelo roteiro entregas/prototipo-funil-01/APLICAR-29.md (v2, a parte B). A a ficou no ar de 05/12/2026, 19h56min03s, até essa hora (f3410d86, a versão de volta). Versão 2 deste registro (07/12/2026): só a data, a hora e o id da publicação nas 41 linhas que diziam "a preencher na publicação". O texto novo da capa do quiz (o selo, a headline, a sub-headline e o bônus acima do botão) chegou em 06/12/2026 e entrou na b (#136), uma linha por elemento. Em 07/12/2026, ainda na b e pelas respostas do Otávio ao pedido 29: o nome novo da Análise, "Análise Estratégica do Funil" (#137), com uma linha para cada lugar onde ele aparece no quiz e duas para a landing, que vai à v10 e ao ar junto com a b (a v9 nunca foi ao ar sozinha: as linhas dela ficam, com o que ela mudou); a mesma jornada para todos depois do relatório (#138), com a pergunta e a resposta da conversa de quem não se qualificou e a jornada fora da página; e o texto da política v12, uma linha por trecho aprovado (T1 a T14, #139), no lugar da linha "pendente".

**Versão 3 (07/12/2026, pedido 30, #140): quatro linhas novas, "a preencher na publicação".** O quiz v21, ainda na b (no banco, versão 3): o evento de visita ao abrir, que o quiz não mandava, e o fbclid na visita, gravado como a marca do clique. A landing v11 (no banco, versão 1): a origem completa na visita (as três utm de texto livre) e o fbclid na visita, também como a marca. Nenhuma letra nova: a mudança é só do que vai ao banco, nada muda na tela, e a hora da publicação separa os dados de antes e de depois (pergunta da resposta do pedido 30). Vão ao ar pelo roteiro entregas/prototipo-funil-01/APLICAR-30.md.

**Versão 4 (07/12/2026, pedido 30, #141): três linhas da política v13, "a preencher na publicação".** Os trechos P1 a P3, aprovados pelo Otávio, com o antes e o depois: o item 2 na página de apresentação e no diagnóstico, e o item 7, "A medição que é nossa" (o jurídico aprovou o P3). Vão ao ar junto com as quatro linhas da v3, pelo APLICAR-30.

**Versão 5 (07/12/2026): no ar desde 07/12/2026, 12h41min25s em Brasília (15h41min25s UTC), na versão b35d875a-20ee-44ba-aa4e-2f85dcfedc4c da Cloudflare,** pelo APLICAR-30 (v2, a parte B): o quiz v21, ainda a b (versão 3 no banco), a landing v11 (versão 1) e a política v13. Só a data, a hora e o id da publicação nas 7 linhas que diziam "a preencher na publicação" (as quatro da v3 e as três da v4). A b com o quiz v20 ficou no ar de 07/12/2026, 10h23min54s, até essa hora (00524a0a; a versão de volta é a 714deb48, o mesmo código com a chave nova da A1). Para separar os dados de antes e de depois, a hora (a versao_entrega não mudou).

**Versão 6 (07/12/2026, #143): cinco linhas novas, "a preencher na publicação".** O quiz v22, ainda a b (versão 3 no banco): a frase sob o título do cabeçalho só no computador, o botão fixo do rodapé só depois que o botão da página passa para cima, e a fala da tela Nome sem o tempo. A landing v12 (versão 1 no banco): o selo e a frase do cartão da oferta. A capa nova de 14h38min29s (#142, versão 57ced5cd) não tem linhas aqui: o Otávio pediu que aquela mudança não mexesse no registro.

**Versão 7 (07/12/2026): no ar desde 07/12/2026, 17h19min08s em Brasília (20h19min08s UTC), na versão f124c9be-0337-482f-a0f7-c9c18f97aeec da Cloudflare,** publicada a partir da main depois do merge do #19 pelo Claude (exceção à regra 7 do Otávio, #143): o quiz v22, ainda a b (versão 3 no banco), e a landing v12 (versão 1). Só a data, a hora e o id da publicação nas 5 linhas que diziam "a preencher na publicação" (as da v6). A capa de 14h38min29s ficou no ar de 07/12/2026, 14h38min29s, até essa hora (57ced5cd, a versão de volta). Para separar os dados de antes e de depois, a hora (a versao_entrega não mudou).

**Versão 8 (09/12/2026, pedido 31, #144): três linhas novas, "a preencher na publicação".** O quiz v23, ainda a b (versão 3 no banco): a visita e o início do quiz só saem com a página à vista para a pessoa, no instante em que ela aparece. A landing v13 (versão 1 no banco): a visita, na mesma regra. Nada muda na tela; nenhuma letra nova. As aberturas e as visualizações de página podem cair, na medida do que era página que ninguém viu: quebra de série nas duas, e a hora da publicação separa os dados de antes e de depois.

**Versão 9 (09/12/2026): no ar desde 09/12/2026, 14h10min11s em Brasília (17h10min11s UTC), na versão e3c9316e-8ac1-4e8a-aae9-9cd052f742f7 da Cloudflare,** publicada a partir da main depois do merge do #20 pelo Claude (exceção à regra 7 do pedido 31, com o #20 junto, por resposta do Otávio): o quiz v23, ainda a b (versão 3 no banco), e a landing v13 (versão 1). Só a data, a hora e o id da publicação nas 3 linhas que diziam "a preencher na publicação" (as da v8). A versão anterior, f124c9be, ficou no ar de 07/12/2026, 17h19min08s, até essa hora, e é a versão de volta. Esta é a hora da quebra de série nas aberturas e nas visualizações de página.

Rascunho até o Otávio aprovar o formato. Desatualizado porque depende de documentos marcados (nucleo/regras/versionamento.md, 11.1).
