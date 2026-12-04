# 26 · Resposta · o novo critério de lead qualificado

Feito em 04/12/2026, no Claude Code online, sobre a main do GitHub em ee49dfb (o merge do pull request #10: o pedido 25 publicado e conferido), no branch claude/jolly-bell-mgxgt8. **Esta é a parte 1: a lista antes de qualquer mudança (item 1 do pedido), com os itens 2 e 3. Nada mudou no código, no banco, na planilha nem no ar.** As mudanças começam depois da sua palavra sobre esta lista e as perguntas do fim.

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

## Perguntas para o Otávio

1. **O Júnior e o Euclides.** Dúvida: a base põe o critério nas mãos dos três (conflito-16; #98). Feito: nada ainda. Recomendação: registrar a #132 como decisão sua, com o Júnior e o Euclides pendentes no cabeçalho, e publicar, como foi com a #90 e com a política; a regra nova é o corte do próprio Júnior. Se decidir diferente: a publicação espera a aprovação dos dois, e o resto fica pronto no pull request.
2. **A nota do "Tenho interesse".** Dúvida: a troca do critério troca a nota (M27) de "Seu interesse fica registrado com o seu diagnóstico." para "Alguém da nossa equipe vai chamar você no WhatsApp.", e a regra do pedido é não mudar texto de tela. Além disso, quem clica nela é não qualificado e não entra na planilha: a frase do lado do Júnior prometeria uma ligação que o SDR não vê. Feito: nada ainda. Recomendação: manter a frase de hoje, separando a nota do critério na página. Se decidir diferente (a frase do Júnior): o não qualificado que clica "Tenho interesse" precisa chegar ao SDR, o que muda a planilha e o banco.
3. **A faixa C e o eliminatório por valor médio na fila do SDR.** Dúvida: hoje só A e B chegam; o lead-score.md manda a faixa A ligar em até 1 hora útil e a B ligar no mesmo dia e confirmar antes de marcar; a C vai para a nutrição; os roteiros do SDR só têm A e B; o "respostas a confirmar" só vem na faixa B. Com a regra nova, C e o eliminatório por valor médio entram na fila. Feito: nada ainda. Recomendação: a nota continua ordenando a fila (A, depois B, depois C); a C e o eliminatório por valor médio seguem o caminho da faixa B (ligar no mesmo dia, confirmar por telefone antes de marcar), com o "respostas a confirmar" também para eles; os roteiros do SDR ganham essa linha. Se decidir diferente (por exemplo, a C sem confirmação): mudo a função da planilha e os roteiros do jeito que você disser.
4. **O aviso no WhatsApp.** Dúvida: o pedido fala do aviso no WhatsApp que vem com a entrada na planilha, e não há nada disso no repositório. Feito: nada. Recomendação: me diga onde ele mora (uma automação na conta do Google, no Triad CRM ou outra ferramenta) e o que ele lê. Se ler a planilha, segue sozinho; se ler a faixa, a mudança é lá, fora do repositório.
5. **O Triad CRM.** Dúvida: o CRM recebe o `qualificado`, a faixa e a nota; as automações dele não estão no repositório. Feito: nada. Recomendação: conferir no Triad CRM se alguma automação ou lista separa pela faixa; se separar, trocar para o campo qualificado no dia da publicação. Se decidir diferente: fica como está, e o CRM continua separando pela faixa.

**Atenção, sem pergunta:** a conversão "Lead qualificado" da Meta (ID 3212830525580751) muda de sentido na publicação. Se alguma campanha otimiza por ela, o volume sobe e o público que o algoritmo procura muda. A hora exata vai para o log.md, para o painel e para a leitura das campanhas.
