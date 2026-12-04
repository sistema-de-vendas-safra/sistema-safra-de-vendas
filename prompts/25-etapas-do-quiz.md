# 25 · As etapas do quiz: em que tela as pessoas desistem

Pedido do Otávio, colado na conversa com o Claude Code online em 04/12/2026, o adendo do Google Analytics e mais um ponto, sobre a linha 6 da conferência do banco, colados na mesma conversa. Os textos abaixo são os do pedido, do adendo e do ponto, como vieram. Resposta: prompts/25-etapas-do-quiz-resposta.md.

---

TAREFA
Medir em que etapa do quiz (/analise/) as pessoas desistem.

CONTEXTO
- O funil-01 está com anúncios no ar desde 03/12. Entre 03/12, 9h40, e 04/12, 15h50, o banco registrou 145 aberturas do quiz (inicio_quiz) e só 3 leads (fim_quiz): cerca de 2%. A meta é pelo menos 10%.
- Hoje o banco grava só a abertura e o fim. Não dá para saber em que tela a pessoa parou.
- A Meta e o GA4 só enxergam quem aceita os cookies, que são cerca de 14% dos visitantes. A medição tem de ser nossa, no banco, como já é o inicio_quiz.

ANTES DE COMEÇAR
- Leia as regras do repositório (segurança, decisões, log.md) e siga o processo de sempre: versões, testes locais e um roteiro APLICAR para eu publicar.
- Confira se já existe algo parecido (por exemplo, o tipo "perda" na tabela eventos) e me diga antes de criar coisa nova.

O QUE EU QUERO
1. Etapas vistas: um evento por tela do quiz que a pessoa vê, da primeira pergunta ao relatório final, incluindo a tela de contato. Cada evento leva só:
   - id_sessao;
   - um identificador fixo da etapa (por exemplo "faturamento", "contato", "relatorio");
   - a ordem da etapa;
   - os segundos desde a abertura do quiz;
   - as mesmas UTMs que o inicio_quiz já grava.
   Nada de nome, e-mail, telefone, empresa ou valor de resposta.
2. Barreira do formulário: na tela de contato, um evento quando a pessoa tenta enviar e o próprio formulário barra (campo inválido), com o nome do campo e o motivo, nunca o valor digitado. As recusas do garçom já vão para a tabela recusas: não duplique.
3. Aviso de cookies: um evento por sessão com a escolha (aceitou ou recusou). Quero saber a taxa de aceite.
4. Leitura do funil:
   - uma visão no banco, sem dado pessoal, que mostre quantas sessões chegaram a cada etapa e quantas pararam nela, com quebra por utm_term e utm_content;
   - a taxa de aceite dos cookies;
   - as barreiras do formulário por campo;
   - uma consulta pronta para eu rodar no SQL Editor, que devolva essas três tabelas desde 2026-12-03 12:40 UTC.

REGRAS
- Não mude o fluxo, as perguntas, a pontuação, o relatório, os eventos que já existem (inicio_quiz, fim_quiz, interesse_pos_relatorio), o dataLayer, o pixel nem o consentimento.
- O envio desses eventos nunca pode travar nem atrasar a tela: dispare e esqueça (sendBeacon ou fetch com keepalive), sem esperar resposta e com falha silenciosa.
- No garçom:
  - aceite só etapas de uma lista fechada, com tamanho de corpo limitado e formato do id_sessao conferido;
  - grave uma linha por sessão e etapa, sem duplicar se a pessoa voltar uma tela.
  O limitador por IP ainda não funciona (P1-9): diga quanto abuso isso abre e como você segura.
- Confira se a política de privacidade precisa de uma linha sobre essa medição e me diga. Não mude o texto sem eu aprovar.
- Nenhuma chave na conversa. A publicação na Cloudflare segue o procedimento de sempre, com a chave lida em silêncio.

ENTREGA
- A lista das etapas, com ordem e identificador, para eu saber ler o funil.
- A migração do banco, a mudança no garçom e na página, os testes locais passando e o roteiro APLICAR, com:
  - a ordem de publicação: banco, depois garçom, depois página;
  - como conferir depois de publicar;
  - como voltar atrás se algo quebrar.
  Os anúncios estão no ar: o quiz não pode ficar fora do ar nem por um minuto.
- Um teste de ponta a ponta com o lead de teste de sempre (nome TESTE, e-mail @teste.invalid), mostrando as etapas gravadas no banco.

---

ADENDO À TAREFA DAS ETAPAS DO QUIZ: GOOGLE ANALYTICS

As mesmas etapas também vão para o Google Analytics, pelo dataLayer. Este adendo abre uma exceção à regra "não mude o dataLayer": acrescente só os dois eventos abaixo. Os que já existem (quiz_iniciado, quiz_enviado, quiz_qualificado) ficam como estão.

1. quiz_etapa: no mesmo momento em que a etapa vai para o banco.
   dataLayer.push({event: "quiz_etapa", etapa_id: "<o mesmo identificador do banco>", etapa_ordem: <número>, segundos_desde_inicio: <número inteiro>})
   Uma vez por etapa por sessão, como no banco: voltar uma tela não dispara de novo.
2. quiz_barreira: a cada tentativa de envio que o formulário barra.
   dataLayer.push({event: "quiz_barreira", campo: "<nome do campo>", motivo: "<motivo curto>"})

REGRAS
- Use exatamente esses nomes de evento e de parâmetro. O Tag Manager vai estar esperando por eles.
- Valores em minúsculas, sem acento e sem espaço (use _), com até 40 caracteres.
- Nunca mande valor de resposta, nome, e-mail, telefone, empresa, faturamento ou id_sessao.
- O push acontece sempre, com ou sem aceite. Quem decide o que sai é o Tag Manager, que só carrega depois do "Aceitar".
- Nada de gtag direto, tag nova ou mudança no contêiner do Tag Manager. A configuração do GA4 fica lá, e eu faço por outro caminho.
- Aparelhos da equipe: se existir o cookie svs_equipe=1 (quem grava é o Tag Manager), mande equipe: true junto das etapas que vão para o banco. A visão do funil e a consulta pronta deixam essas sessões de fora. Os eventos que já existem não mudam.
- No teste de ponta a ponta, mostre os pushes no console, com os valores, para eu conferir que nada pessoal sai.
- Registre os dois eventos no medicao.json e no conexoes.md, ao lado dos que já existem.

---

MAIS UM PONTO, PEQUENO, PARA A MESMA ENTREGA

A conferência do banco (conferir.sql) está em 20 de 21 desde a migração 005: a linha 6, "service_role pode só isto", não foi atualizada quando a 005 deu duas funções novas ao service_role. Corrija junto com a migração das etapas, para a conferência voltar a passar inteira, e mostre o resultado no roteiro APLICAR. Se a migração nova também mexer no que o service_role pode, a linha 6 já sai com tudo.
