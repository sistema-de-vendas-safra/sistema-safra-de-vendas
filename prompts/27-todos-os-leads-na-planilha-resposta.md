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

   Quem já tem linha na aba é pulado (a busca já confere o id_pessoa), então ninguém duplica. O teste da planilha vai conferir isso.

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
   - Recomendação: abra o Apps Script da planilha, copie o arquivo de código inteiro e cole na conversa. Se houver uma chave do serviço de WhatsApp escrita no meio (token, apikey, senha), troque por XXXX antes de mandar.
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

---

# Parte 2 · depois das suas respostas (05/12/2026)

Feito no mesmo branch, claude/sleepy-sagan-mgaosk, com as suas respostas guardadas como vieram em prompts/27-todos-os-leads-na-planilha-respostas-do-otavio.md. **Nada foi publicado, e nada mudou no banco, na planilha nem no ar.** Tudo o que é seu está num roteiro só: entregas/prototipo-funil-01/APLICAR-27.md, que substitui o APLICAR-26.

## O que ficou pronto

- **O aviso continua lá.** Antes de pedir para você colar qualquer coisa, conferi o Codigo.gs v7 contra a sua v6, função por função: o envio pela Evolution (instância soulstory-raiox), as propriedades (EVOLUTION_KEY e AVISO_NUMEROS), o limite de 5 avisos por rodada (mais que isso vira um resumo) e a pausa de 1,5 s são letra por letra os da v6. A chave continua só nas propriedades do script.
- **Planilha v7:** entra todo lead que termina o quiz e aceitou o WhatsApp, qualificado ou não; a coluna U, "qualificado"; o aviso com "Qualificado: sim" ou "Qualificado: não" na primeira linha; e a função de uso único `atualizarPedido27`, que põe o cabeçalho, preenche o qualificado das linhas antigas pela aba respostas e traz de volta os que ficaram de fora desde 03/12, 9h40 de Brasília, com uma mensagem só, com o total. Teste da planilha: **85 de 85**, com quem já está na aba sem duplicar nem gerar aviso.
- **Quiz v19, a conversa para todo mundo (opção b):** o qualificado vê o texto de hoje. Quem não se qualificou vê "Quer conversar com o meu time sobre o seu diagnóstico? É gratuito, e a gente olha com você por onde começar com o que você já tem." e, no "Sim, eu quero", "Fechou, [nome]. Alguém do meu time chama você no WhatsApp." Depois, o relatório de não qualificado vem só com o convite de WhatsApp. A conversa volta ao dataLayer como etapa 17. Teste do quiz: **984 de 984**.
- **Ensaio de ponta a ponta v20: 385 de 385.** Os dois leads de teste do pedido passam pela conversa, respondem "Sim, eu quero" e entram na planilha com o aviso:
  - a **TESTE Carla Ensaio** (faixa c, qualificada): "Qualificado: sim", "Lead score: 24 (faixa C)";
  - o **TESTE Paulo Ensaio** (menos de R$ 50 mil, não qualificado): o aviso abaixo, como a Evolution de mentira recebeu.

  ```
  Qualificado: não
  [TESTE] *Caiu um lead na planilha do SDR*

  Lead score: 81 (faixa ELIMINATORIO)
  Faturamento: Menos de R$ 50 mil
  Ticket médio: R$ 10.000

  https://planilha.teste.invalid/fila
  ```

  Nenhum aviso leva nome, e-mail, telefone, empresa ou a chave. Rodar de novo não repete linha nem aviso, nem com o cursor perdido.
- **A base:** decisoes v19 e ficha-de-fatos v11 (#132 e #134 decididas por você); lacunas v11; lead-score v7 (a frase do "Sim" de quem não é qualificado; pergunta 5 abaixo).

## O que você faz agora

**Depois das 19h30**, a parte A do APLICAR-27, uma vez só: A1 (a migração 007 v2 e o conferir.sql v8, "23 de 23"), A2 (o Codigo.gs v7 e o `atualizarPedido27`) e A3 (as automações do Triad CRM). Depois, "A ok" no chat. A publicação (parte B) é minha, só depois disso, com a hora exata no log.md.

## Perguntas para o Otávio (parte 2)

1. **O que o SDR faz com quem não é qualificado** (pergunta 6 da parte 1, ainda sem resposta).
   - O que foi feito: pelo caminho mais restritivo, com um ponto fechado pela sua opção b. Quem não é qualificado e diz "Sim" na conversa leu que alguém do time chama no WhatsApp, então o time chama. Para os outros, nada de marcar com o Júnior, e a fala é a de "Quem caiu nos eliminatórios" (roteiros-sdr.md). Está no lead-score v7.
   - Recomendação: o SDR chama no WhatsApp, em até um dia útil, quem não é qualificado e disse "Sim". Os outros ficam na planilha sem contato ativo, até a gente ver quantos chegam.
   - Se decidir diferente: mudam o lead-score e o roteiros-sdr.md. A fala do quiz só muda se o prazo ou o canal mudarem.
2. **Quem refaz o quiz depois do corte** (pergunta 9 da parte 1, ainda sem resposta).
   - O que foi feito: mantive a regra de sempre. Vale o primeiro fim de quiz, e a linha não muda depois (21.5).
   - Recomendação: manter. É raro, e o SDR confirma por telefone.
   - Se decidir diferente: a função do banco passa a escolher o último fim de quiz, e o cursor precisa de outro desenho.
3. **A cascata na planilha-sdr.md** (funis/funil-01/planilha-sdr.md, v3, já marcada como desatualizada). Ela ainda diz que a fila tem 20 colunas, que só entram as faixas A e B e que a faixa C e os eliminatórios nunca entram.
   - O que foi feito: nada no documento. Pela regra da cascata, proponho e só altero com o seu sim.
   - Proposta, a v4:
     - **Quem entra:** todo lead que termina o quiz e aceitou o WhatsApp, qualificado ou não, desde 03/12/2026, 12h40 UTC (#134).
     - **Colunas:** a coluna 21, "qualificado" (sim, não, ou vazia nas linhas de antes de 18/11/2026). O lead_score_faixa passa a aceitar a, b, c e eliminatorio.
     - **Aviso:** o aviso no WhatsApp por lead novo, com o qualificado na primeira linha.
     - **Ordem da fila:** primeiro os qualificados, pela nota. Quem não é qualificado vai pela resposta da pergunta 1.
     - **Status nutrição:** a nota do status "nutrição" deixa de dizer que eliminatórios e faixa C nunca entram.
   - O mesmo vale para funil.md, roteiros-sdr.md, planta.md e a copy e o briefing do quiz, pela pendência "A cascata da #132 e da #134" do log.md.
   - Se decidir diferente: nada muda no que vai ao ar. A planilha-sdr.md é a descrição, e o código já segue a #134.
4. **O clique de quem diz "Sim" depois que a busca passou.** A planilha pega cada lead entre 1 e 6 minutos depois do fim do quiz (a margem de 1 minuto e o gatilho de 5 minutos) e escreve o clique_fim_quiz só nessa hora.
   - O que foi feito: nada. Quem clica na conversa depois da busca fica com a coluna vazia, porque a linha não é reescrita. Para quem não é qualificado, é por essa coluna que o SDR saberia do "Sim".
   - Recomendação: aceitar por enquanto. A maioria responde a conversa logo, e a C1 do APLICAR-27 mostra os cliques no banco. Se o vazio aparecer na prática, uma versão nova da planilha atualiza o clique das linhas dos últimos dias.
   - Se decidir diferente: entra agora uma função na planilha e uma porta no banco, com teste e ensaio de novo, e a publicação de hoje atrasa.
5. **A sua data no lead-score voltou para pendente.** A frase nova do lead-score v7 (o time chama no WhatsApp quem não é qualificado e disse "Sim") muda o sentido do documento. Pela regra de versionamento, a data de aprovação volta para pendente.
   - O que foi feito: subi para a v7, com o Otávio pendente. O status continua pendente-aprovacao, pela #98.
   - Recomendação: aprovar a frase. Ela só escreve a consequência da sua opção b.
   - Se decidir diferente: a frase muda numa v8, e talvez a fala do "Sim" no quiz.
6. **Os prints do quiz foram todos refeitos.** Os do repositório eram da v14, sem o convite de WhatsApp no fim do relatório.
   - O que foi feito: guardei o conjunto que o teste da v19 tirou, com dois novos (a conversa de quem não se qualificou, antes e depois do "Sim"). A diferença de poucos pixels na altura vem das letras da máquina na nuvem.
   - Recomendação: manter.
   - Se decidir diferente: volto os prints antigos num commit, sem mexer na página.

---

# Parte 3 · a publicação e as suas respostas (05/12/2026)

Feito no mesmo branch, claude/sleepy-sagan-mgaosk, com a sua mensagem guardada em prompts/27-todos-os-leads-na-planilha-respostas-do-otavio.md (respostas à parte 2).

## A hora da publicação

**05/12/2026, 19h56min03s em Brasília (22h56min03s UTC).** É a hora em que a Cloudflare registrou a versão nova, a **f3410d86-dc05-4adb-9463-dc03351b6eaf**, com 100% do tráfego. A versão de volta é a d7e6f3af. Nas consultas ao banco: `timestamptz '2026-12-05 22:56:03+00'`.

Quem abriu o quiz antes dessa hora e terminou depois ainda pode ter gravado pelo critério antigo: o pacote não diz qual página gravou. Um fim de quiz da faixa c, ou do eliminatório, com qualificado true só sai da página nova.

## A3: o que vai ao Triad CRM

O que vai ao CRM sai do banco, em cada fim de quiz com aceite (migração 005), e o garçom leva. Os campos:

- **consent:** email, whatsapp, occurred_at;
- **fields.pessoa:** nome, email, telefone, empresa;
- **fields.evento:** respostas, score, faixa, qualificado;
- **attribution:** utm_source, utm_campaign, utm_medium, utm_content, utm_term, fbclid, fbp, fbc.

Os pedidos 26 e 27 não mudam a 005, o garçom nem o pacote do quiz. **Nenhum campo entra e nenhum sai.** Só muda o valor de `qualificado`: passa a vir true também na faixa c e no eliminatório só pelo valor médio, e quem vinha true continua true. O clique da conversa não vai ao CRM, nem antes nem agora. Por isso publiquei, e a conferência das automações com quem tiver acesso ficou como pendência no log.md.

## A conferência no ar (B3)

Das 19h57 às 19h59, como aparelho da equipe, com o envio do contato e dos cliques segurados no próprio navegador. Nada chegou ao garçom, ao banco nem ao CRM.

- **Faixa c que passa no corte do Júnior (375):** a conversa com o texto de hoje; `qualificado: true`, com `id_qualificado`; `quiz_qualificado` no dataLayer.
- **Faturamento abaixo de R$ 50 mil (1440):** a conversa de quem não se qualificou; no "Sim", "Fechou, Conferencia. Alguém do meu time chama você no WhatsApp."; o relatório de não qualificado, só com o WhatsApp; `qualificado: false`, sem `quiz_qualificado`.
- **Nas duas:** a conversa como etapa 17 no dataLayer; só as etapas foram ao banco, marcadas como da equipe.

## As suas respostas, aplicadas

- **Pergunta 1, o SDR chama todos, começando pelos qualificados:** na decisão #134 (decisoes v20), no lead-score v8 e na ordem da fila da planilha-sdr.md v4. Até a decisão (pergunta 2 abaixo), com quem não é qualificado continua o caminho mais restritivo: não marca com o Júnior e usa a fala "Quem caiu nos eliminatórios".
- **Pergunta 2, quem refaz o quiz:** na #134. Vale o primeiro fim de quiz, como já fazia; nada mudou no código.
- **Pergunta 3, planilha-sdr.md:** v4, com a sua proposta. Mudaram quem entra, a coluna 21, as quatro faixas, o aviso, a ordem da fila e a nota da nutrição. A sua data continua pendente só pelo que já esperava desde a v3 (os nomes das colunas da aba respostas).
- **Pergunta 4, o "Sim" que chega tarde:** na #134. Aceito por enquanto; nada mudou no código.
- **Pergunta 5, lead-score v7:** aprovada. A v8 só acrescenta a pergunta 1, nas suas palavras, com a sua data. O documento segue pendente do Júnior e do Euclides pela #98.
- **Pergunta 6, prints:** mantidos.
- **O merge do pull request #12:** depois deste commit, pelo Claude, a seu pedido, com a publicação conferida.

## O que falta

- **Parte C do APLICAR-27 (sua):** C1, os primeiros fins de quiz depois da hora, com a consulta pronta no APLICAR-27 v2. C2, a planilha e o aviso.
- **As automações do Triad CRM** com quem tiver acesso (pendência no log.md).
- **A cascata nos outros documentos do funil:** funil.md, roteiros-sdr.md, planta.md e a copy e o briefing do quiz ainda dizem que só as faixas A e B entram na fila (pendência no log.md).

## Perguntas para o Otávio (parte 3)

1. **A ordem entre quem não é qualificado.** **Respondida (05/12/2026): siga a recomendação** (prompts/28-cascata-nos-documentos-do-funil.md). Você disse "começando pelos qualificados", sem a ordem de quem vem depois.
   - O que foi feito: nota maior primeiro, como dentro de cada faixa (15.6). Está na planilha-sdr.md v4, marcado como escolha provisória.
   - Recomendação: primeiro quem disse "Sim, eu quero" na conversa, porque leu no quiz que o time chama; depois pela nota.
   - Se decidir diferente: muda só a planilha-sdr.md (Ordem da fila). A planilha não ordena sozinha, então o código não muda.
2. **Quem não é qualificado pode marcar a Call de Direcionamento?** **Respondida (05/12/2026), decisão do Otávio: fica como está; não marca com o Júnior, e o time conversa pelo WhatsApp.** A resposta 1 diz que o SDR chama, mas não diz o que ele oferece.
   - O que foi feito: continua o caminho mais restritivo, já aprovado por você no lead-score v7. Não marca com o Júnior, e a fala é a de "Quem caiu nos eliminatórios" (roteiros-sdr.md).
   - Recomendação: levar ao Júnior, porque é a agenda dele. Até lá, manter como está.
   - Se decidir diferente: mudam o lead-score (Faixas), a planilha-sdr.md (Ordem da fila, item 2) e o roteiros-sdr.md. O quiz não muda.
3. **A aba respostas na planilha-sdr.md está atrás da planilha real.** **Respondida (05/12/2026): incluir na próxima versão** (feito na v5). Desde a planilha v4 (18/11/2026, #121), a aba tem onze colunas no fim que o documento não lista: as cinco utm, fbclid, fbp, fbc, id_lead, id_qualificado e qualificado.
   - O que foi feito: nada, porque fica fora da proposta que você aprovou.
   - Recomendação: incluir na próxima versão da planilha-sdr.md, junto com a cascata dos outros documentos.
   - Se decidir diferente: nada muda no ar nem na planilha. É só a descrição.
4. **A cascata nos outros documentos do funil** **Respondida (05/12/2026): atualizar agora, num pedido curto** (pedido 28). (funil.md, roteiros-sdr.md, planta.md e a copy e o briefing do quiz).
   - O que foi feito: nada. Pela regra da cascata, só altero com o seu sim.
   - Recomendação: o mesmo que foi feito na planilha-sdr.md, num pedido curto: quem entra, a ordem e o que o SDR faz com quem não é qualificado, depois da pergunta 2.
   - Se decidir diferente: nada muda no ar. São descrições.
