# 26 · Resposta · o novo critério de lead qualificado

Feito em 04/12/2026, no Claude Code online, sobre a main do GitHub em ee49dfb (o merge do pull request #10: o pedido 25 publicado e conferido), no branch claude/jolly-bell-mgxgt8. **Esta é a parte 1: a lista antes de qualquer mudança (item 1 do pedido), com os itens 2 e 3. Nada mudou no código, no banco, na planilha nem no ar.** As mudanças começam depois da sua palavra sobre esta lista e as perguntas do fim.

**Parte 2, no mesmo dia (seção 5):** com a sua resposta ("Nas outras dúvidas que tiverem recomendação clara, siga a recomendação e registre"), as mudanças estão feitas e testadas no mesmo branch, e o roteiro é o APLICAR-26. **Nada foi publicado:** a página nova espera a parte A do roteiro, que é sua.

## 1. A decisão, como a base a recebe

- **A regra nova já existe no código, como um dos lados.** A página do quiz tem os dois critérios do conflito-16: o do Júnior, a função `qualificado()` (fatura a partir de R$ 50 mil e tem vendedor), e o do lead score (faixas a e b). Quem escolhe é a constante `CRITERIO_DO_FIM`. Hoje ela vale `'mais-restritivo'` (regra provisória 14.2, #114, 09/11/2026): só qualifica quem passa **nos dois**. A sua decisão é o valor `'junior'`: só o corte do Júnior decide.
- **Quem passa a ser qualificado.** Ninguém que é qualificado hoje deixa de ser. Passam a ser qualificados, além dos de hoje, os que passam no corte do Júnior e estavam fora pelo lead score: a **faixa c** (nota abaixo de 50) e o **eliminatório só pelo valor médio** (venda abaixo de R$ 5 mil, com faturamento a partir de R$ 50 mil e pelo menos um vendedor). Os outros dois eliminatórios (faturamento abaixo de R$ 50 mil, nenhum vendedor) são a própria regra nova e continuam fora.
- **Quem decide, pela base.** O conflito-16 (base/lacunas.md) e a ficha-de-fatos#criterio-de-qualificacao dizem "o Otávio com o Júnior e o Euclides" (#98). A regra nova é o lado 1, o corte do próprio Júnior. Proposta de registro: decisão #132, sua, de 04/12/2026, com o Júnior e o Euclides pendentes no cabeçalho, como a #90 e a política de privacidade (pergunta 1).

## 2. Faturamento (item 2)

A pergunta é "Quanto a empresa fatura por mês, em média?": mensal, como a sua decisão.

| Resposta do quiz | Conta como "a partir de R$ 50 mil"? |
|---|---|
| Menos de R$ 50 mil | Não |
| R$ 50 mil a R$ 150 mil | Sim |
| R$ 150 mil a R$ 500 mil | Sim |
| R$ 500 mil a R$ 1,5 milhão | Sim |
| Mais de R$ 1,5 milhão | Sim |

**Nenhuma faixa fica no meio do caminho:** o corte cai na fronteira entre a primeira e a segunda opção ("R$ 50 mil a R$ 150 mil" começa em 50 mil). É o que a função `qualificado()` já faz: tudo, menos "Menos de R$ 50 mil".

## 3. Vendedores (item 3)

A pergunta é "Quantos vendedores conduzem conversas de venda com clientes?", com a ajuda "Conte quem conduz a conversa que fecha a venda, por vídeo ou presencial."

| Resposta do quiz | Conta como "pelo menos um"? |
|---|---|
| Nenhum por enquanto | Não |
| 1 | Sim |
| 2 ou 3 | Sim |
| 4 a 10 | Sim |
| Mais de 10 | Sim |

Também sem meio do caminho. O dono que conduz a conversa de venda conta como 1, porque a pergunta conta quem conduz a conversa, não o cargo; é a leitura de hoje, e nada muda nela.

## 4. A lista: tudo o que lê "qualificado" hoje e o que muda (item 1)

### O quiz (entregas/quizzes/quiz-01/pagina/index.html, v17, no ar)

| O que | O que lê hoje | O que muda |
|---|---|---|
| `CRITERIO_DO_FIM` e `qualificadoFim()` | `'mais-restritivo'`: o corte do Júnior **e** as faixas a ou b | **Muda:** `'junior'`. É a única troca de regra na página |
| O pacote do fim do quiz (`qualificado` e `id_qualificado`) | O resultado de `qualificadoFim()` | Segue sozinho a troca de cima |
| `quiz_qualificado` no dataLayer | Só quando o pacote diz qualificado, depois do 201 do garçom | Segue sozinho |
| O LeadQualificado da Meta | A tag Meta · LeadQualificado, pelo acionador ev_quiz_qualificado do Tag Manager (#122) | Segue sozinho; **nada muda no contêiner**. A conversão personalizada "Lead qualificado" da Meta passa a contar mais gente desde a publicação: é a quebra de série |
| A tela do fim | Qualificado com alguma etapa abaixo da meta: a conversa gratuita com o Junior (tela conversa); não qualificado: o relatório com "Tenho interesse"; funil saudável: o relatório de crescimento, com e sem a marca de qualificado | Segue sozinho. Nenhum texto de tela muda |
| **A nota do "Tenho interesse"** (M27) | **Depende do critério:** com `'mais-restritivo'`, "Anotado. Seu interesse fica registrado com o seu diagnóstico."; com `'junior'`, "Anotado. Alguém da nossa equipe vai chamar você no WhatsApp." | **Choque com a regra "não mude o texto das telas":** a troca do critério troca esta frase. Caminho conservador: manter a frase de hoje, separando a nota do critério (pergunta 2) |
| A medição das etapas (pedido 25) | A etapa conversa (17) só aparece para qualificado | Segue sozinho: mais gente chega à conversa. Quebra de série no ler-funil-do-quiz.sql |
| O lead score (nota, faixa, versão, partes) | Calculado e mandado no pacote | **Não muda:** calculado e gravado como hoje, só não decide mais |
| O console (os dois critérios lado a lado) | `criterio_em_uso` | Segue sozinho |

### O garçom (entregas/garcom/, v8, no ar)

Só confere a coerência: `qualificado` verdadeiro ou falso, `id_qualificado` só quando verdadeiro; e aceita as quatro faixas (a, b, c, eliminatorio). Não decide nada. **Não muda.**

### O banco (Supabase)

| O que | O que lê hoje | O que muda |
|---|---|---|
| eventos.qualificado e eventos.id_qualificado (migração 003) | Guardam o que o quiz manda | Não mudam |
| **leads_para_planilha** (v5, migração 003) | **Não lê o `qualificado`:** entra na planilha o primeiro fim de quiz de cada pessoa **nas faixas a ou b**, com aceite de WhatsApp | **Muda:** numa migração nova (007), entra quem tem `qualificado` verdadeiro. Os fins de quiz de antes de 18/11/2026, sem o campo (vazio), continuam pela faixa, como hoje: nenhum lead antigo é recalculado |
| respostas_a_confirmar (na mesma função) | Só para a faixa b: valor da venda, vendedores, leads por mês e CRM, que o SDR confirma | Fica como está até a sua resposta (pergunta 3) |
| safra_crm_enqueue (migração 005, o envio ao Triad CRM) | Todo fim de quiz com aceite, levando `qualificado`, a faixa e a nota do evento | **Não muda:** o qualificado que vai ao Triad CRM é o que o quiz marcou |
| conferir.sql | Confere que a função existe, com as permissões | v7, com a linha da 007 (e, junto, a pendência da linha 17) |
| ler-funil-do-quiz.sql e as leituras da 006 | Não leem `qualificado` | Não mudam |

### A planilha do SDR (entregas/planilha-sdr-funil-01/Codigo.gs, v5)

| O que | O que lê hoje | O que muda |
|---|---|---|
| A busca dos leads novos (linha 333) | **Confere a faixa de novo:** quem não é a ou b é pulado ("fora da faixa") | **Muda:** Codigo.gs v6, pelo `qualificado`, com a mesma regra para os antigos. Você cola a v6 no Apps Script |
| As colunas | lead_score_faixa "a ou b"; qualificado como "sim" ou "não" | Passam a chegar também c e eliminatorio na coluna da faixa |
| **O aviso no WhatsApp** | **Não achei no repositório:** nem no Codigo.gs, nem no garçom, nem no banco. O convite de WhatsApp da página v16 vai para todos os relatórios e não depende de qualificado | Pergunta 4 |

### O Triad CRM

Recebe, de cada fim de quiz com aceite, o `qualificado` do evento, a faixa e a nota. O que ele faz com isso (automações, listas, avisos) mora fora do repositório: se ele separa pelo `qualificado`, segue sozinho; se separa pela faixa, a mudança é lá (pergunta 5).

### A base e o funil (documentos que descrevem o critério)

| Documento | O que muda |
|---|---|
| base/decisoes.md | A decisão #132 (pergunta 1) |
| base/ficha-de-fatos.md, criterio-de-qualificacao | Sai do conflito: a regra nova (v10, com a cascata) |
| base/lacunas.md, conflito-16 | Resolvido pela #132, com o que fica pendente do Júnior e do Euclides |
| base/lead-score.md (v3) | Os eliminatórios e a faixa C deixam de tirar da fila; a nota continua (v4) |
| funis/funil-01/funil.md, planilha-sdr.md, roteiros-sdr.md | A fila do SDR recebe todo qualificado, e não só A e B; os roteiros só têm A e B (pergunta 3) |
| dados/planta/planta.md | A linha de `qualificado` cita o critério do fim |
| entregas/quizzes/quiz-01/copy.md e briefing.md | A M27 (as duas notas) e o critério |
| Os READMEs da página, do banco e da planilha; medicao.json e conexoes.md (a linha do quiz_qualificado) | O registro das versões novas |

### Os testes

O teste do quiz (a faixa c e o eliminatório por valor médio passam a qualificar), o teste da migração (a 007), o teste da planilha (a v6) e o ensaio de ponta a ponta, com dois leads TESTE @teste.invalid, como você pediu: um que antes caía na faixa c e agora qualifica, e um que continua não qualificado. O garçom não muda, mas o teste dele roda de novo.

### A ordem da publicação (APLICAR-26)

A migração 007 e o Codigo.gs v6 vêm **antes** da página nova. Com a página de hoje, `qualificado` verdadeiro e faixa a ou b dão o mesmo resultado, então os dois podem entrar antes sem mudar nada. Se a página fosse antes, um lead de faixa c qualificado podia ficar para trás na planilha: ela lê pela ordem de chegada, e o marcador dela passaria por cima dele. Depois, a página do quiz v18, com a data e a hora exatas no log.md, e a conferência no ar como aparelho da equipe, sem enviar contato.

## 5. A parte 2: o que foi feito (04/12/2026)

Sua resposta: "Decisão sobre a pergunta 28 ... Registre como decisão minha de 04/12 e feche a pergunta. 1. Faça o merge do PR #10. 2. Depois, o pedido 26 ..., para publicar hoje. Pare só se alguma faixa de faturamento ficar no meio dos R$ 50 mil, como o pedido manda. Nas outras dúvidas que tiverem recomendação clara, siga a recomendação e registre. Quando eu precisar rodar algo no SQL Editor, mande pronto para colar."

- **O merge do #10:** já estava feito (ee49dfb); nada a fazer.
- **Nenhuma faixa no meio:** o corte cai na fronteira das opções do faturamento (seção 2). Nada parou.
- **Pergunta 28 do pedido 25, fechada:** a #133 (o Web Analytics da Cloudflare fica ligado; a política v11 e o aviso de cookies não mudam). Registrada em prompts/25-etapas-do-quiz-resposta.md e no log.md; a pendência saiu. A política diz que, antes da escolha, a página "não guarda nada no seu navegador nem carrega nada do Google ou da Meta": o script da Cloudflare não é nenhum dos dois, e a decisão é sua.

### As perguntas da parte 1, como ficaram

| Pergunta | O que foi feito |
|---|---|
| 1 · O Júnior e o Euclides | A recomendação: a #132 é decisão sua, de 04/12/2026, com o Júnior e o Euclides pendentes no cabeçalho (ficha-de-fatos#criterio-de-qualificacao, pendente-aprovacao), e a publicação segue |
| 2 · A nota do "Tenho interesse" | A recomendação: a nota fica fixa na frase de hoje ("Anotado. Seu interesse fica registrado com o seu diagnóstico."), separada do critério. Nenhum texto de tela muda |
| 3 · A faixa C e o eliminatório por valor médio | A recomendação: entram na fila depois da A e da B (a nota ordena), pelo caminho da faixa B: ligar no mesmo dia e confirmar por telefone antes de marcar, com as respostas a confirmar (lead-score v4; migração 007; Codigo.gs v6) |
| 4 · O aviso no WhatsApp | Sem recomendação clara: segue aberta (abaixo). Não trava a publicação |
| 5 · O Triad CRM | A recomendação: a conferência das automações virou o passo A3 do APLICAR-26, seu |

### O que mudou, peça por peça

| Peça | Versão | O que mudou |
|---|---|---|
| base/decisoes.md | 16 para 17 | #132 (o critério; pendente-aprovacao, o Júnior e o Euclides pendentes; resolve o conflito-16 pelo lado 1; a regra provisória 14.2 vira histórico) e #133 (o Web Analytics). A #98 e a #114 ganham "revista por #132" |
| base/ficha-de-fatos.md | 9 para 10 | criterio-de-qualificacao sai do conflito: a regra nova, com as respostas do quiz que contam; as versões de antes ficam como histórico |
| base/lacunas.md | 9 para 10 | conflito-16 resolvido pelo lado 1; conflito-01 e lacuna-12 resolvidos em parte (ficam a seção "Para quem é" da landing, o FAQ e o público dos criativos) |
| base/lead-score.md | 3 para 4 | A nota continua calculada e gravada, só não decide; a C e o eliminatório por valor médio seguem o caminho da B |
| Migração 007 (nova) | 1 | leads_para_planilha pelo qualificado; os fins de quiz sem o campo, pelas faixas a e b; respostas a confirmar nas faixas b, c e eliminatorio |
| dados/banco/conferir.sql | 6 para 7 | Linha 23, da 007; a linha 17 passa a mostrar os valores encontrados (a pendência do seu ponto de 04/12) |
| entregas/planilha-sdr-funil-01/Codigo.gs | 5 para 6 | Entra quem é qualificado; sem o campo, as faixas a e b |
| entregas/quizzes/quiz-01/pagina/index.html | 17 para 18 | `CRITERIO_DO_FIM = 'junior'`; a nota do "Tenho interesse" fixa. versao_entrega continua 2 (pergunta 7) |
| READMEs da página (18), do banco (9) e da planilha (6); medicao.json; conexoes.md | | O registro: o que é qualificado desde a v18 e a linha do Web Analytics (#133) |
| nucleo/ferramentas/ensaio/ensaio.mjs | 18 para 19 | A 007 e os dois leads de teste do pedido |

### Os testes

| Teste | Antes | Agora |
|---|---|---|
| Migração (dados/banco/testar-migracao.mjs) | 209 de 209 | **230 de 230**: a 007 duas vezes, a recusa sem a 003, o banco com a 005 e um banco à parte com cada caso (seção 12) |
| Planilha (teste/testar-planilha.mjs) | 70 de 70 | **71 de 71** |
| Garçom (não mudou) | 569 de 569 | **569 de 569** |
| Quiz (testar-quiz-01.js) | 942 de 942 | **960 de 960**: a faixa c e o valor médio baixo vão para a conversa, com qualificado e id_qualificado; o eliminatório pelo faturamento vai para o relatório, sem os dois |
| Ensaio de ponta a ponta (ensaio.mjs) | 368 de 368 | ****377 de 377** (a primeira rodada deu 376: a conta de leads da porta privada do próprio ensaio, que passou de 5 para 6 com a faixa c qualificada)** |

**Os dois leads de teste do ensaio** (TESTE, @teste.invalid, só na máquina, num banco e num garçom de mentira):
- **TESTE Carla Ensaio**, faixa c, nota 24 (fatura de R$ 50 mil a R$ 150 mil, 1 vendedor), que até a v17 ia para o relatório de não qualificado: vai para a conversa gratuita; no banco, qualificado = true e id_qualificado; no dataLayer, quiz_qualificado com o mesmo id; na planilha, entra na fila com as respostas a confirmar.
- **TESTE Paulo Ensaio**, faturamento "Menos de R$ 50 mil": continua não qualificado; relatório de não qualificado, qualificado = false, sem quiz_qualificado, fora da planilha.

Nenhum lead de teste foi ao quiz publicado.

### A cascata (proposta, sem alterar)

Estes documentos já estavam marcados como desatualizados. Pela regra da cascata (nucleo/regras/versionamento.md, passos 4 e 5), eu proponho e só altero depois do seu sim:

| Documento | O que eu proponho mudar |
|---|---|
| funis/funil-01/funil.md (v5) | "Porta de qualificação": a porta é o critério da #132; a tabela passa a ter A, B e "C e eliminatório só pelo valor médio" (o caminho da B), e os eliminatórios pelo faturamento e pelos vendedores na nutrição. "Caminho do lead" e "Status do SDR" (nutrição) acompanham |
| funis/funil-01/planilha-sdr.md (v3) | lead_score_faixa passa a aceitar c e eliminatorio; respostas_a_confirmar nas faixas b, c e eliminatorio; "Ordem da fila" com a C depois da B |
| funis/funil-01/roteiros-sdr.md (v2) | Uma linha no primeiro contato da faixa B: "vale também para a C e para o eliminatório só pelo valor médio"; "Quem caiu nos eliminatórios" fica só para os dois eliminatórios que continuam |
| dados/planta/planta.md (v6) | A linha de `qualificado` cita a #132 e a v18 |
| entregas/quizzes/quiz-01/copy.md (v7) e briefing.md (v5) | A M27 com uma nota só; a tabela dos finais com o critério da #132 no lugar do {{BLOQUEADO: conflito-16}} |

### A publicação

Tudo pronto para o APLICAR-26 (entregas/prototipo-funil-01/APLICAR-26.md): **A**, você roda a 007 e o conferir.sql v7 no SQL Editor (23 de 23; os dois vão no chat, prontos para colar), cola o Codigo.gs v6 e confere as automações do Triad CRM; **B**, eu publico o quiz v18 e registro a hora exata no log.md; **C**, você confere os primeiros fins de quiz. A volta é para a d7e6f3af.

## Perguntas para o Otávio

1. **O Júnior e o Euclides.** **Respondida (04/12/2026): siga a recomendação.** Feito na seção 5. Dúvida: a base põe o critério nas mãos dos três (conflito-16; #98). Feito: nada ainda. Recomendação: registrar a #132 como decisão sua, com o Júnior e o Euclides pendentes no cabeçalho, e publicar, como foi com a #90 e com a política; a regra nova é o corte do próprio Júnior. Se decidir diferente: a publicação espera a aprovação dos dois, e o resto fica pronto no pull request.
2. **A nota do "Tenho interesse".** **Respondida (04/12/2026): siga a recomendação.** Feito na seção 5. Dúvida: a troca do critério troca a nota (M27) de "Seu interesse fica registrado com o seu diagnóstico." para "Alguém da nossa equipe vai chamar você no WhatsApp.", e a regra do pedido é não mudar texto de tela. Além disso, quem clica nela é não qualificado e não entra na planilha: a frase do lado do Júnior prometeria uma ligação que o SDR não vê. Feito: nada ainda. Recomendação: manter a frase de hoje, separando a nota do critério na página. Se decidir diferente (a frase do Júnior): o não qualificado que clica "Tenho interesse" precisa chegar ao SDR, o que muda a planilha e o banco.
3. **A faixa C e o eliminatório por valor médio na fila do SDR.** **Respondida (04/12/2026): siga a recomendação.** Feito na seção 5. Dúvida: hoje só A e B chegam; o lead-score.md manda a faixa A ligar em até 1 hora útil e a B ligar no mesmo dia e confirmar antes de marcar; a C vai para a nutrição; os roteiros do SDR só têm A e B; o "respostas a confirmar" só vem na faixa B. Com a regra nova, C e o eliminatório por valor médio entram na fila. Feito: nada ainda. Recomendação: a nota continua ordenando a fila (A, depois B, depois C); a C e o eliminatório por valor médio seguem o caminho da faixa B (ligar no mesmo dia, confirmar por telefone antes de marcar), com o "respostas a confirmar" também para eles; os roteiros do SDR ganham essa linha. Se decidir diferente (por exemplo, a C sem confirmação): mudo a função da planilha e os roteiros do jeito que você disser.
4. **O aviso no WhatsApp.** **Continua aberta** (sem recomendação clara, e não trava a publicação). Dúvida: o pedido fala do aviso no WhatsApp que vem com a entrada na planilha, e não há nada disso no repositório. Feito: nada. Recomendação: me diga onde ele mora (uma automação na conta do Google, no Triad CRM ou outra ferramenta) e o que ele lê. Se ler a planilha, segue sozinho; se ler a faixa, a mudança é lá, fora do repositório.
5. **O Triad CRM.** **Respondida (04/12/2026): siga a recomendação.** É o passo A3 do APLICAR-26. Dúvida: o CRM recebe o `qualificado`, a faixa e a nota; as automações dele não estão no repositório. Feito: nada. Recomendação: conferir no Triad CRM se alguma automação ou lista separa pela faixa; se separar, trocar para o campo qualificado no dia da publicação. Se decidir diferente: fica como está, e o CRM continua separando pela faixa.

6. **Os documentos do funil, pela cascata.** Dúvida: funil.md, planilha-sdr.md, roteiros-sdr.md, a planta, a copy e o briefing do quiz ainda dizem que a fila é só A e B. Feito: nada alterado; a proposta está na seção 5, "A cascata", e há pendência no log.md. Recomendação: aprovar como está proposto, num pedido pequeno, depois da publicação. Se decidir diferente: eu mudo do jeito que você disser; a página e a planilha não dependem desses textos.
7. **A versao_entrega continua 2.** Dúvida: a página muda o que "qualificado" quer dizer, mas a etiqueta que vai ao banco (quiz-01, versão 2) é a mesma. Feito: mantida; a quebra fica marcada pela hora exata da publicação no log.md, como o pedido manda. Recomendação: manter. Se decidir diferente (versão 3): entra uma linha nova no catálogo do banco (catalogo-prototipo.sql v4), mais um SQL para você rodar antes da publicação, e o painel separa pela versão em vez da hora.
8. **Os prints do quiz não foram regravados.** Dúvida: o teste regrava os prints, e numa máquina Linux as letras saem diferentes das do Mac; o resultado-faixa-c mudou de sentido (a faixa c agora vai para a conversa). Feito: os prints ficaram os de antes (como no pedido 25); o resultado-faixa-c ainda mostra o relatório de não qualificado da v17, e o README da página diz isso. Recomendação: regravar todos os prints juntos, numa máquina só, num pedido próprio. Se decidir diferente: eu regravo e subo os desta máquina.
9. **O nome "fora da faixa" no registro da planilha.** Dúvida: o contador do Codigo.gs que conta quem não entra se chama fora_da_faixa, e o registro diz "fora da faixa", mas agora quem fica fora é quem não é qualificado. Feito: mantido, para o registro e os testes não mudarem. Recomendação: manter. Se decidir diferente: troco o nome numa versão do Codigo.gs, com os testes.

**Atenção, sem pergunta:** a conversão "Lead qualificado" da Meta (ID 3212830525580751) muda de sentido na publicação. Se alguma campanha otimiza por ela, o volume sobe e o público que o algoritmo procura muda. A hora exata vai para o log.md, para o painel e para a leitura das campanhas.
