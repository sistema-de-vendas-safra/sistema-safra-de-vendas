# 27 · Resposta · todos os leads na planilha e a conversa para todo mundo

Feito em 05/12/2026, no Claude Code online, no branch claude/sleepy-sagan-mgaosk, sobre o pedido 26 (o branch claude/jolly-bell-mgxgt8, pull request #11, que não foi ao ar). **Esta é a parte 1.** Nada foi publicado, e nada mudou no banco nem na planilha: o que é seu (o SQL e o Apps Script) vai num APLICAR único, quando a planilha estiver pronta.

**Onde parou:**
- **A planilha (itens 1 e 2) espera o seu Codigo.gs v6, com o aviso no WhatsApp.** O anexo não chegou à conversa, e o pedido manda partir dele. Sem ele, não escrevo a mudança da planilha nem o ensaio com o aviso.
- **A conversa para todos (item 3) parou no texto,** como o pedido manda (seção 3): o texto de hoje não serve para quem não se qualificou.

## 1. O que já está pronto

- **O banco (item 1, primeiro lugar; item 2):** a migração 007 passou para a v2, `dados/banco/migracoes/007-planilha-com-todos-os-leads.sql` (a v1, do pedido 26, nunca rodou no banco). A função da planilha manda:
  - **desde 03/12/2026, 12h40 UTC** (09h40 em Brasília): o primeiro fim de quiz de cada pessoa, de qualquer faixa, qualificado ou não, com ou sem utm;
  - **antes desse corte:** só as faixas a e b, como sempre.

  Por causa do corte, nenhum lead de antes de 03/12 que ficou fora entra agora, **nem se o cursor da planilha for zerado** (item 2). O qualificado e a faixa vêm nas colunas de sempre, e o "respostas a confirmar" vem nas faixas b, c e eliminatorio (pedido 26). O conferir.sql passou para a v8, e o teste da migração dá **232 de 232**.
- **A base:**
  - decisoes v18, com a **#134** (este pedido);
  - lead-score v5: todos entram na planilha e, até a sua decisão, quem não é qualificado não é marcado com o Júnior (pergunta 6).
- **Item 5:** a recusa "medicao · origem" das 16h53 de 05/12 foi minha. Está registrada no log.md.
- **Item 4:** o pedido 26 continua inteiro neste branch: a página v18, o critério do Júnior, o quiz_qualificado e a marca no banco. A publicação será uma só.

## 2. Como a planilha vai mudar (falta só o seu Codigo.gs v6)

Assim que ele chegar, a mudança entra por cima dele, sem tirar o aviso:

1. **Sai o pulo "fora da faixa".** Entra todo lead que o banco manda.
2. **Os leads de teste continuam entrando,** pelas duas marcas de sempre: o nome começando por TESTE e o e-mail @teste.invalid.
3. **A aba fila ganha duas colunas no fim:** "qualificado" (sim ou não) e "faixa". As 20 colunas de hoje não mudam. Como o cabeçalho tem de bater, o roteiro traz o passo de escrever os dois nomes na linha 1.
4. **O aviso no WhatsApp sai para todo lead novo,** com "Qualificado: sim" ou "Qualificado: não" na primeira linha.
5. **A recuperação, uma vez só,** por uma função que você roda no Apps Script:
   - volta o cursor para 03/12/2026, 12h40 UTC;
   - guarda a hora em que rodou;
   - os leads de teste gravados antes dessa hora ficam fora; os de depois entram, marcados, como hoje.

   Quem já tem linha na aba é pulado (a busca já confere o id_pessoa), então os dois leads da EntradaManual.gs não duplicam. O teste da planilha vai conferir isso com os dois ids do pedido.

**A ordem no roteiro:**
1. A 007.
2. Na mesma hora, o Codigo.gs novo.
3. A recuperação.

Entre o primeiro e o segundo passo, o Codigo.gs de hoje pularia a faixa c e o eliminatório e passaria o cursor por cima deles. A recuperação traz esses leads de volta.

**Quantos leads a recuperação traz.** Esta consulta só lê e só devolve números. Pode rodar antes de tudo:

```sql
-- Quantos leads a recuperação do pedido 27 pode trazer: só números, sem nome, e-mail, telefone nem empresa.
-- Os fins de quiz desde 03/12/2026, 12h40 UTC (09h40 em Brasília), um por pessoa, de quem aceitou o WhatsApp.
-- As faixas a e b já estão na planilha (entraram pela regra de antes); a recuperação traz os outros que não estão.
with entrada as (
  select distinct on (ev.id_pessoa) ev.id_pessoa, ev.gravado_em, ev.lead_score_faixa, ev.qualificado
    from public.eventos ev
   where ev.tipo = 'fim_quiz'
     and (ev.gravado_em >= timestamptz '2026-12-03 12:40:00+00' or ev.lead_score_faixa in ('a', 'b'))
   order by ev.id_pessoa, ev.gravado_em, ev.id_evento
)
select case when pe.nome ilike 'TESTE%' and pg_catalog.lower(pe.email) like '%@teste.invalid' then 'teste (fica fora)' else 'real' end as lead,
       en.lead_score_faixa as faixa,
       en.qualificado,
       pg_catalog.count(*) as quantos
  from entrada en
  join public.pessoas pe on pe.id_pessoa = en.id_pessoa
 where en.gravado_em >= timestamptz '2026-12-03 12:40:00+00'
   and pe.consentimento_retirado_em is null
   and pe.consentimento_whatsapp = 'sim'
 group by 1, 2, 3
 order by 1, 2, 3;
```

## 3. A conversa para todo mundo (item 3): o texto, e parei aqui

**O texto de hoje (página v18), na ordem em que aparece:**

1. Junior: "Antes de abrir o seu diagnóstico, uma pergunta, [nome]."
2. Pergunta: "Quer uma conversa gratuita comigo? Eu te apresento um plano de ação de 90 dias para aumentar a eficácia do sistema de vendas da sua empresa."
3. Botões: "Sim, eu quero" e "Agora não".
4. Depois do "Sim": "Fechou, [nome]. Em alguns minutos alguém do meu time chama você no WhatsApp para marcar."
5. Depois do "Agora não": "Tudo bem, [nome]. O seu diagnóstico está pronto."
6. Botão: "Ver meu diagnóstico".

**Por que não serve para quem não se qualificou:**

- **Oferece o plano de ação de 90 dias.** O roteiro do SDR proíbe oferecer o plano a quem não se qualificou (funis/funil-01/roteiros-sdr.md, "Quem caiu nos eliminatórios": "Não oferecer o plano de ação de 90 dias nem a Implementação Essencial"). O plano está em conflito (conflito-10, conflito-19).
- **Promete ligação em minutos.** Pela #132, quem não se qualifica fica sem promessa de ligação: a nota do "Tenho interesse" ficou "Seu interesse fica registrado com o seu diagnóstico." Com a #134, o SDR passa a ver todo mundo, mas o que ele faz com o não qualificado não está decidido.
- **A conversa com o Júnior é a call de venda.** Para quem não se qualificou, o roteiro diz que ela "ainda não é o melhor próximo passo".
- **Fala de um time que a pessoa pode não ter.** Para quem respondeu "Nenhum por enquanto" em vendedores, "o sistema de vendas da sua empresa" é um time que ela não tem.

**Proposta:** o qualificado continua com o texto de hoje. Só quem não se qualificou vê esta versão:

1. Junior: "Antes de abrir o seu diagnóstico, uma pergunta, [nome]." (igual)
2. Pergunta: "Quer conversar com o meu time sobre o seu diagnóstico? É gratuito, e a gente olha com você por onde começar com o que você já tem."
3. Botões: "Sim, eu quero" e "Agora não" (iguais). O clique vai ao banco e à planilha como hoje: quero-conversa ou agora-nao.
4. Depois do "Sim": "Combinado, [nome]. No fim do diagnóstico tem o botão para chamar o meu time no WhatsApp."
5. Depois do "Agora não": igual.
6. "Ver meu diagnóstico" (igual). Abre o relatório de quem não se qualificou, que termina no convite do WhatsApp (o de hoje, depois da conversa).

**Por quê:**
- Não oferece o plano e não promete prazo.
- Não diz o corte.
- O próximo passo é o botão do WhatsApp que todo relatório já tem (v16), e o SDR vê o lead na planilha com "Qualificado: não" e o clique.

**Se você decidir que o time chama todo "Sim":** troca só a fala 4 por "Fechou, [nome]. Alguém do meu time chama você no WhatsApp." (sem "em alguns minutos").

**O que muda junto, depois do seu ok no texto:**
- **Depois do "montando", todos vão para a conversa,** também quem tem o funil saudável.
- **O "Ver meu diagnóstico" abre o relatório certo:** qualificado ou não, com etapa fraca ou saudável. Hoje abre sempre o do qualificado com etapa fraca, porque só ele chegava ali.
- **O "Tenho interesse" sai do caminho:** depois da conversa, o relatório mostra só o convite do WhatsApp (regra da v16). O clique da conversa toma o lugar dele na planilha.
- **A conversa volta ao dataLayer** como quiz_etapa, etapa_id conversa, ordem 17.

**Com isso, a publicação pode ser uma só ou duas.** A conversa é só da página (a parte B, minha), e a sua parte A não muda:
- com o seu ok no texto antes da publicação, publico a página com tudo;
- sem o ok, publico a v18 (pedido 26) com a planilha e o banco, e a conversa sobe depois, sem parte A.

## Perguntas para o Otávio

1. **O texto da conversa para quem não se qualificou** (seção 3).
   - O que foi feito: parei só nesse item, como o pedido manda.
   - Recomendação: a proposta, com a fala 4 sem promessa de ligação.
   - Se decidir diferente: com "o time chama todo Sim", troca uma frase; com o texto de hoje para todos, a página sai sem texto novo, e o plano de 90 dias passa a ser oferecido a quem o roteiro do SDR diz para não oferecer.
2. **O Codigo.gs v6, com o aviso no WhatsApp,** não chegou.
   - O que foi feito: a planilha e o ensaio esperam.
   - Recomendação: abra o Apps Script da planilha, copie o arquivo de código inteiro e cole na conversa. Se houver uma chave do serviço de WhatsApp escrita no meio (token, apikey, senha), troque por XXXX antes de mandar. Mande também a EntradaManual.gs, ou me diga em quais abas ela escreveu os dois leads (só a fila, ou a fila e a respostas), para o teste de duplicata ficar igual ao que aconteceu.
   - Se decidir diferente: sem a v6, eu teria de partir da v5 do repositório, e o aviso sumiria quando você colasse. Por isso não faço.
3. **A coluna "faixa" repete uma que a fila já tem.** A fila já tem a faixa na coluna H (lead_score_faixa).
   - O que vou fazer, pelo pedido: as duas colunas novas no fim, "qualificado" e "faixa".
   - Recomendação: só "qualificado", porque a faixa já está na H.
   - Se decidir diferente: uma coluna a menos no fim, e o roteiro escreve um nome só na linha 1.
4. **As linhas que já estão na fila ficam com as duas colunas novas vazias.**
   - O que vou fazer: deixar vazias, pela regra do Codigo.gs de nunca reescrever linha que já existe.
   - Recomendação: uma função de uso único, que preenche só as células vazias das duas colunas novas: a faixa, copiada da coluna H da mesma linha; o qualificado, da aba respostas, pelo id_pessoa.
   - Se decidir diferente: entra essa função no roteiro.
5. **O aviso no WhatsApp para os leads recuperados** (os de 03/12 até a hora da recuperação).
   - O que vou fazer: não mandar um aviso por lead recuperado, porque podem ser dezenas de mensagens de uma vez para o mesmo número (a consulta da seção 2 diz quantos). O registro do Apps Script diz quantos entraram.
   - Recomendação: uma mensagem só, com o total.
   - Se decidir diferente: um aviso por lead, com uma pausa entre eles.
6. **O que o SDR faz com quem não é qualificado.**
   - O que foi feito: até a decisão, não marca com o Júnior e, se falar com ele, usa a fala de "Quem caiu nos eliminatórios" (lead-score v5).
   - Recomendação: decidir com o Júnior se o SDR chama esses leads e com que prazo.
   - Se decidir diferente: lead-score, roteiros-sdr e talvez a fala 4 da conversa mudam.
7. **Quem não aceitou o WhatsApp no quiz continua fora da planilha.** "Todo lead" poderia incluir essa pessoa, mas o SDR não pode chamar sem o aceite (seguranca.md; 21.4).
   - O que foi feito: mantive o filtro.
   - Recomendação: manter.
   - Se decidir diferente: sai uma linha da função, e a planilha passa a ter gente que o SDR não pode chamar.
8. **A #134 está como pendente do Júnior e do Euclides**, pelo caminho mais restritivo, porque mexe na fila do SDR e na agenda do Júnior.
   - O que foi feito: ela vale como direção de trabalho e vai ao ar, como a #132.
   - Recomendação: confirmar com eles junto da #132.
   - Se decidir diferente: o status passa a decidido.
9. **Quem refaz o quiz depois do corte** entra pelo primeiro fim de quiz, e a linha não muda depois (21.5). Se a primeira vez foi faixa c e a segunda faixa a, a planilha mostra a c.
   - O que foi feito: mantive a regra de sempre.
   - Recomendação: manter. É raro, e o SDR confirma por telefone.
   - Se decidir diferente: a função passa a escolher o último fim de quiz, e o cursor precisa de outro desenho.
