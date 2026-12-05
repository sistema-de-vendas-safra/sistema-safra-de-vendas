# 27 · Todos os leads na planilha e a conversa para todo mundo

Pedido do Otávio, colado na conversa com o Claude Code online em 05/12/2026. O texto abaixo é o do pedido, como veio. O anexo citado no pedido (o Codigo.gs v6 que roda na planilha, com o aviso no WhatsApp) não chegou à conversa; foi pedido de novo. Resposta: prompts/27-todos-os-leads-na-planilha-resposta.md.

---

PEDIDO 27 · TODOS OS LEADS NA PLANILHA E A CONVERSA PARA TODO MUNDO
Decisão minha, de 05/12. Quero publicado hoje.

ANTES DE TUDO
O Codigo.gs que roda na planilha é a v6, com o aviso no WhatsApp (anexo), e ela não está no repositório. Parta dela em qualquer mudança da planilha, no pedido 26 e neste. Antes de me pedir para colar um Codigo.gs novo, confira que o aviso continua lá.

1. Planilha do SDR: todo lead que terminar o quiz entra na planilha, qualificado ou não, de qualquer origem (anúncio, orgânico, direto, com ou sem utm).
   - Tire o filtro de faixa nos dois lugares: no banco (leads_para_planilha, que hoje só devolve as faixas a e b) e no Codigo.gs (que hoje pula quem não é a ou b, como "fora da faixa").
   - Os leads de teste continuam entrando, marcados como teste, como hoje.
   - Na aba fila, acrescente as colunas "qualificado" (sim ou não) e a faixa do lead score, para o SDR poder ordenar. Sem mexer nas colunas que o SDR já usa.
   - O aviso no WhatsApp passa a sair para todo lead novo, com "Qualificado: sim" ou "Qualificado: não" logo na primeira linha.

2. Leads que ficaram de fora: entram os leads reais gravados desde 03/12/2026, 12h40 UTC, que não estão na planilha. Ficam fora os de teste e os anteriores a essa hora.
   Hoje, dois deles (lead-1796464139626-ifu6n5w5 e lead-1796326973027-47zf2a24) estão entrando por um script de uso único no Apps Script (EntradaManual.gs), com o id_pessoa na planilha. A busca já pula quem tem id_pessoa na aba, então eles não podem duplicar: confira isso no teste.
   Não zere o cursor de um jeito que traga leads anteriores a 03/12.

3. A tela da conversa passa a aparecer para todo mundo que terminar as respostas, e não só para o qualificado com etapa abaixo da meta. Se o texto atual da conversa não fizer sentido para quem não se qualificou, me mostre o texto e uma proposta, e pare só nesse item. Com a conversa para todos, ela volta ao dataLayer como etapa 17.

4. O pedido 26 (PR #11) continua valendo para o resto: quiz_qualificado, o LeadQualificado da Meta e a marca de qualificado no banco seguem o critério novo (a partir de R$ 50 mil e pelo menos um vendedor). Junte os dois numa publicação só, com um APLICAR único, para eu rodar a parte A uma vez.

5. Suas perguntas de antes: registre no log.md que a recusa "medicao · origem" das 16h53 de 05/12 foi sua. O diagnóstico das recusas por origem fica para depois.

REGRAS
- Processo de sempre: versões, testes locais, ensaio de ponta a ponta com dois leads TESTE @teste.invalid, um qualificado e um não qualificado, os dois entrando na planilha com o aviso.
- Registre no log a data e a hora exatas da publicação, porque o painel marca a quebra de série a partir delas.
- Quando eu precisar rodar algo no SQL Editor ou colar algo no Apps Script, mande pronto para colar, com o passo a passo.
