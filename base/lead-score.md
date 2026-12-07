---
id: lead-score
versao: 9
status: pendente-aprovacao
aprovado_por:
  otavio: 2026-12-05
  junior: pendente
  euclides: pendente
depende_de:
  - id: ficha-de-fatos
    versao: 11
  - id: persona
    versao: 4
  - id: decisoes
    versao: 21
  - id: lacunas
    versao: 11
desatualizado: true
---

# Lead score

A proposta de critério de qualificação do Safra (#98), escrita pelo Otávio em 08/11/2026 (prompts/04-decisoes-de-08-11-e-lead-score.md, seção 3).

**Desde a #132 (04/12/2026), o lead score não é mais o critério de qualificação.** Decisão do Otávio: "Lead qualificado passa a ser quem fatura a partir de R$ 50 mil por mês e tem pelo menos um vendedor. O lead score sai do critério: as faixas c e eliminatório deixam de barrar." O critério mora em ficha-de-fatos#criterio-de-qualificacao. O lead score continua calculado e gravado em todo fim de quiz, e a nota ordena a fila do SDR (abaixo, "Faixas"). Vale da publicação da página do quiz v18 em diante; leads antigos não são recalculados.

**Status.** Pendente de aprovação do Júnior e do Euclides, pela #98 (a proposta do lead score, de 08/11/2026). As #132 e #134, que mudam o papel da nota, são decisões do Otávio, decididas, e não ficam pendentes do Júnior nem do Euclides (correção do Otávio, 05/12/2026; até a v5 deste documento, este parágrafo dizia "como a #132"). O Otávio aprovou a v7 em 05/12/2026 ("lead-score v7: aprovado"); a v8 só acrescenta a resposta dele de 05/12/2026 sobre quem o SDR chama, e a v9, as respostas dele à parte 3 (a ordem entre quem não é qualificado e a Call de Direcionamento), nas palavras dele, e por isso as duas levam a data dele. Enquanto estiver pendente, serve só de base para rascunho, avisando que pode mudar (nucleo/regras/versionamento.md).

**Como ler.** Fatos pelo id do campo em `ficha-de-fatos`; decisões por #n; pendências pelo id de `lacunas`. As faixas de faturamento, de valor da venda e de leads abaixo são respostas do quiz, não fatos da oferta. O comprador que o quiz procura está em `persona`.

---

## Para que serve

Ordenar a fila do SDR e proteger a agenda do Júnior. Cada lead que termina o quiz ganha uma nota de 0 a 100 e uma faixa. Desde a #132, quem entra na fila é decidido pelo critério de qualificação (ficha-de-fatos#criterio-de-qualificacao), e não por esta nota. Desde a #134 (05/12/2026), todo lead que termina o quiz entra na planilha do SDR, qualificado ou não, com a faixa e o "qualificado" em colunas próprias (a faixa, na lead_score_faixa de sempre; o qualificado, numa coluna nova no fim), para o SDR ordenar.

## Eliminatórios

Marcam a faixa "eliminatorio", seja qual for o resto:

- nenhum vendedor fazendo reunião;
- faturamento abaixo de R$ 50 mil por mês;
- valor médio da venda abaixo de R$ 5 mil.

**Motivo:** são os mínimos da versão mais generosa entre as cinco versões de critério que existiam (ficha-de-fatos#criterio-de-qualificacao, histórico), então nenhum documento anterior é atropelado.

**Desde a #132:** os dois primeiros são o próprio critério de qualificação: quem cai neles não é qualificado e recebe o diagnóstico normalmente; até a #134, ia para a nutrição; desde a #134, entra na planilha do SDR marcado como não qualificado, e o SDR chama depois dos qualificados (ver "Faixas"). O terceiro (valor médio abaixo de R$ 5 mil) deixa de barrar: com faturamento a partir de R$ 50 mil e pelo menos um vendedor, o lead é qualificado e entra na fila, com a faixa "eliminatorio" e a nota (abaixo, "Faixas"). Até a #132, os três tiravam da fila.

A nota também é calculada e guardada para quem cai num eliminatório, com a faixa "eliminatorio": ajuda a rever as faixas depois das 50 primeiras respostas (14.8; decisão do Otávio, 09/11/2026; base/decisoes.md, #114).

## Pontos (até 100)

| Bloco | Pergunta do quiz | Pontos |
|---|---|---|
| Perfil do negócio (40) | Faturamento | R$ 50 mil a R$ 150 mil: 5 · R$ 150 mil a R$ 500 mil: 15 · R$ 500 mil a R$ 1,5 milhão: 15 · mais de R$ 1,5 milhão: 10 |
| | Valor médio da venda | R$ 5 mil a menos de R$ 10 mil: 5 · R$ 10 mil ou mais: 15 |
| | Vendedores | 1: 3 · 2 ou 3: 10 · 4 a 10: 10 · mais de 10: 7 |
| Volume e dados (20) | Leads por mês (primeiro número do funil) | 100 ou mais: 10 · 50 a 99: 5 · menos de 50: 0 · não lembra: 5 |
| | CRM | "Sim, e o time atualiza todo dia": 10 · "Sim, mas pouca gente atualiza": 7 · "Usamos planilha": 5 · "Não. Fica no WhatsApp e na cabeça de cada um": 0 |
| Quem responde (15) | Cargo | Dono(a) ou sócio(a): 15 · Diretor(a) comercial: 10 · Gestor(a) de vendas: 7 · Marketing: 3 · Outro: 3 · Vendedor(a): 2 |
| Dor e oportunidade (25) | Dinheiro na mesa por mês (o valor que o quiz já calcula) dividido pelo custo mensal da implementação (o preço da implementação que vale no dia da resposta, dividido por 3; ver abaixo) | 1 ou mais: 15 · de 0,5 a menos de 1: 8 · menos de 0,5: 3 · sem números informados: 7 |
| | Sinais de vazamento (até 10) | Tentativas: "1 ou 2" ou "Depende do vendedor": 4 · "3 a 5": 2 · "6 ou mais, com roteiro definido": 0. Sobra lead: "Sim, muitos": 4 · "Alguns": 2 · "Não": 0. Primeiro contato: "No dia seguinte ou depois" ou "Não sei": 2 · "No mesmo dia": 1 · "Em até 1 hora" ou "Em até 10 minutos": 0. Se as perguntas de causa não aparecerem no quiz: 5 |

O custo mensal da implementação não é escrito aqui em reais: sai do preço da implementação que vale no dia da resposta, dividido por 3, como manda a regra da casa (fatos só na ficha). Enquanto houver vaga no preço de lançamento (ficha-de-fatos#vagas), vale ficha-de-fatos#preco-avancada; depois, ficha-de-fatos#preco-avancada-depois (4.7; decisão do Otávio, 09/11/2026; base/decisoes.md, #114).

**Os dois casos de borda do dinheiro na mesa** (14.9; decisão do Otávio, 09/11/2026; base/decisoes.md, #114): com o funil todo na meta, o dinheiro na mesa é zero e vale a linha "menos de 0,5"; número faltando, valor vazio ou resposta no modo chute contam como "sem números informados". Os dois são revistos junto com as faixas depois das 50 primeiras respostas (outros-22).

## Faixas

Na fila do SDR, o caminho de cada faixa vale para quem é qualificado (ficha-de-fatos#criterio-de-qualificacao). A nota ordena: primeiro a A, depois a B, depois a C e o eliminatório só pelo valor médio. Quem não é qualificado vem depois de todos os qualificados: primeiro quem disse "Sim" na conversa, depois pela nota, maior primeiro (abaixo).

**Desde a #134 (05/12/2026):** todo lead que termina o quiz entra na planilha do SDR, qualificado ou não, com a coluna "qualificado" (sim ou não) ao lado da faixa que a fila já tinha, e o aviso no WhatsApp diz "Qualificado: sim" ou "Qualificado: não" na primeira linha. **O SDR chama todos os leads da planilha, começando pelos qualificados** (resposta do Otávio ao pedido 27, parte 2, 05/12/2026). Quem não é qualificado e responde "Sim, eu quero" na conversa gratuita lê no quiz "Fechou, [nome]. Alguém do meu time chama você no WhatsApp.", sem prazo (resposta do Otávio ao pedido 27, opção b; quiz-01-pagina v19). Entre quem não é qualificado, "Primeiro quem disse 'Sim' na conversa, depois pela nota, maior primeiro". **Quem não é qualificado não marca a Call de Direcionamento com o Júnior, e o time conversa com ele pelo WhatsApp** (decisão do Otávio, 05/12/2026: "Fica como está: quem não é qualificado não marca com o Júnior, e o time conversa com ele pelo WhatsApp."; prompts/28-cascata-nos-documentos-do-funil.md), com a fala de funis/funil-01/roteiros-sdr.md, "Quem não é qualificado".

| Faixa | Nota | O que o SDR faz |
|---|---|---|
| A | de 70 a 100 | Liga em até 1 hora útil e marca com o Júnior |
| B | de 50 a 69 | Liga no mesmo dia, confirma por telefone o que o quiz deixou em dúvida (valor da venda, time, histórico) e só então marca |
| C | abaixo de 50 | Desde a #132, o mesmo caminho da B: liga no mesmo dia, confirma por telefone o que o quiz deixou em dúvida e só então marca. Até a #132: nutrição, sem ocupar a agenda do Júnior |
| eliminatorio só pelo valor médio | qualquer nota | Desde a #132, o mesmo caminho da B. Os outros eliminatórios não são qualificados: até a #134, não chegavam à planilha; desde a #134, entram nela marcados como não qualificados; o SDR chama depois dos qualificados, pelo WhatsApp, sem marcar com o Júnior (acima) |

O caminho da B para a C e para o eliminatório só pelo valor médio foi a recomendação da resposta do pedido 26 (pergunta 3), seguida por palavra do Otávio (04/12/2026; #132). A planilha do SDR manda, para essas três, o "respostas a confirmar" (valor da venda, vendedores, leads por mês e CRM).

**Até a #132** (14.2; decisão do Otávio, 09/11/2026; base/decisoes.md, #114): o quiz usava o mais restritivo dos dois cortes, o do Júnior (ficha-de-fatos#criterio-de-qualificacao, versão e) e o desta nota. Deixa de valer na publicação da página do quiz v18.

## Fica de fora, de propósito

Ramo, origem dos leads e quem marca as reuniões. Nenhum muda a decisão do SDR.

## Exemplo de conferência

| Resposta | Pontos |
|---|---|
| Faturamento de R$ 500 mil a R$ 1,5 milhão | 15 |
| Venda média de R$ 10 mil | 15 |
| 2 ou 3 vendedores | 10 |
| 200 leads por mês | 10 |
| CRM em dia | 10 |
| Dono | 15 |
| Dinheiro na mesa de 4 vezes o custo mensal | 15 |
| Tentativas "1 ou 2" e sobra "Alguns" | 6 |
| **Total** | **96, faixa A** |

## Revisão programada

Depois das primeiras 50 respostas reais, conferir se as faixas batem com quem agendou e comprou. Está em lacunas (outros-22). Nada vai para aprendizados/ agora, porque ainda não há dado.

## Fontes

- Otávio, 08/11/2026: prompts/04-decisoes-de-08-11-e-lead-score.md (seção 1, item 7, e seção 3).
- Quiz: fontes/acervo-2026-11-08/safra-acervo/05-paginas/quiz-diagnostico-de-vendas/index.html (as respostas citadas entre aspas conferem com as opções do quiz).
- Otávio, 04/12/2026: prompts/26-criterio-de-lead-qualificado.md; decisão #132.
- Otávio, 05/12/2026: prompts/27-todos-os-leads-na-planilha.md e as respostas dele (prompts/27-todos-os-leads-na-planilha-respostas-do-otavio.md, partes 1 e 2, e prompts/28-cascata-nos-documentos-do-funil.md); decisão #134.
- Decisões #98 e #114 (4.7, 14.2, 14.8 e 14.9) (base/decisoes.md); ficha-de-fatos#criterio-de-qualificacao, ficha-de-fatos#preco-avancada, ficha-de-fatos#preco-avancada-depois, ficha-de-fatos#vagas; lacuna-12, conflito-01, conflito-16, outros-22.
