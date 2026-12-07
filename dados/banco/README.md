---
id: banco-rascunho
versao: 12
status: rascunho
aprovado_por:
  otavio: pendente
depende_de:
  - id: planta-do-banco
    versao: 6
  - id: decisoes
    versao: 18
  - id: funil-01
    versao: 3
  - id: lead-score
    versao: 4
  - id: funil-01-planilha-sdr
    versao: 3
  - id: ficha-de-fatos
    versao: 4
  - id: regra-seguranca
    versao: 3
  - id: lacunas
    versao: 6
desatualizado: true
---

# Banco · rascunho

**Versão 12 (07/12/2026, pedido 30: a marca do clique na visita, #140).** Um arquivo novo e dois mudam:
- **migracoes/008-marca-do-clique-na-visita.sql** (banco-migracao-008 v1): só refaz a função **registrar_evento** (v3) e as permissões dela, iguais às de antes, numa transação só; pode rodar de novo. A visita passa a aceitar o campo fbclid, com a **marca do clique** que o garçom v9 faz com a chave secreta (32 caracteres de 0 a 9 e de a a f). Qualquer outra coisa nesse campo (um código inteiro que escapasse, maiúsculas, outro tamanho, número) é gravada vazia, sem recusar a visita: o código inteiro nunca fica na visita. O início do quiz e o clique no fim do quiz continuam recusados (22023) se vier fbclid. O fim do quiz continua gravando o código inteiro (#121), e só ele vai ao Triad CRM (005) e à planilha (007): a marca da visita não sai do banco. Nenhuma linha, tabela, restrição ou outra função muda (a eventos_fbclid_formato, da 003, já aceita a marca).
- **conferir.sql v9**: a linha 24 confere a registrar_evento v3. Com a 008, **24 de 24**; sem ela, só a linha 24 dá false ("23 de 24").
- testar-migracao.mjs: **266 de 266** (eram 232), com a 008 duas vezes sobre os dados, a recusa sem a 004, a 008 de novo depois da 001 e da 004, o banco com a 005 (a visita com a marca não entra na fila do CRM; o fim do quiz entra com o código inteiro) e a seção 13 (o que a visita grava em cada formato, a planilha só com o código inteiro do fim do quiz, as permissões).
- Ordem: esquema.sql e as migrações 001 a 007 (todas já no banco do Safra), **008**, conferir.sql v9. **Não rode a 001 nem a 004 depois da 008**: elas recriam a registrar_evento numa versão antiga. Se uma delas rodar, rode a 008 de novo logo depois. O passo a passo para o SQL Editor está em entregas/prototipo-funil-01/APLICAR-30.md, parte A.

**Versão 11 (06/12/2026, pedido 29: a versão b do quiz, #135).** Um arquivo muda:
- **catalogo-prototipo.sql v4**: acrescenta, sem apagar nem mudar nenhuma linha, o quiz-01 **versão 3**, a versão b do quiz (a página v20, no mesmo endereço /analise/), com `on conflict do nothing`; pode rodar de novo. A versão 2 (a "a") continua: todos os eventos gravados até a publicação apontam para ela. A landing-page-02 continua na versão 1. **Rodar antes de publicar a b:** sem a linha, o início e o fim do quiz da página nova voltam recusados pela chave estrangeira, e quem termina o quiz vê o aviso de falha (422). O nome e o número de cada versão, com o que mudou, ficam em entregas/registro-de-versoes/. O passo a passo para o SQL Editor está em entregas/prototipo-funil-01/APLICAR-29.md, parte A.
- testar-migracao.mjs: **232 de 232**, sem mudança no teste, rodado em 06/12/2026 com o catálogo v4 (ele aplica o arquivo inteiro antes dos dados de teste). O ensaio v21 roda o catálogo v4 duas vezes e confere as cinco linhas e o início do quiz da versão 3 recusado antes dela.
- Nenhuma tabela, função ou permissão muda. As etapas da medição (etapas_quiz) não levam a versão da página: para separar a a da b, use a hora da publicação (log.md).

**Versão 10 (05/12/2026, pedido 27: todos os leads na planilha do SDR, #134).** Um arquivo muda de nome e de versão e outro muda:
- **migracoes/007-planilha-com-todos-os-leads.sql** (banco-migracao-007 v2; era 007-planilha-pelo-qualificado.sql, v1, que nunca rodou no banco): só troca a função **leads_para_planilha** (v6) e refaz as fechaduras dela, numa transação só; pode rodar de novo. **Desde 03/12/2026, 12h40 UTC** (09h40 em Brasília), entra na planilha o primeiro fim de quiz de cada pessoa, de qualquer faixa, qualificado ou não, com ou sem utm. **Antes desse corte, só as faixas a e b**, como até a v5: nenhum lead de antes do corte que ficou fora entra agora, mesmo com o cursor da planilha zerado (pedido 27, item 2). A faixa e o `qualificado` continuam nas colunas de sempre, para a planilha mostrar. As respostas a confirmar vêm nas faixas b, c e eliminatorio (lead-score v4, "Faixas"). Quem não aceitou o WhatsApp continua fora (21.4). Nenhuma tabela, coluna, linha nem permissão muda; a chave secreta continua a única que executa a função. Para no passo 0, sem mudar nada, se a função da 003 não estiver no banco.
- **conferir.sql v8**: a linha 23 confere a 007 v2 ("com todos os leads desde 03/12/2026 12h40 UTC"). "23 de 23" depois da 007; com a 006 e sem a 007, "22 de 23" (só a linha 23).
- testar-migracao.mjs: **232 de 232** (eram 230), com a seção 12 refeita para o corte: antes dele só as faixas a e b, do segundo exato do corte em diante todos, a pessoa que volta depois do corte, a recuperação pelo cursor no corte e quem não aceitou o WhatsApp fora.

Ordem: esquema.sql, 001, 002, 003, 004, (005), 006, 007, conferir.sql. **Logo depois da 007, o Codigo.gs novo na planilha e a recuperação** (roteiro entregas/prototipo-funil-01/APLICAR-27.md): o Codigo.gs de antes pula quem não é faixa a ou b e passaria o cursor por cima dele; a recuperação volta o cursor a 03/12/2026, 12h40 UTC, e traz esses leads sem duplicar. **Não rode a 001, a 002 nem a 003 de novo depois da 007:** cada uma refaz a função da planilha do jeito dela; se rodar, rode a 007 de novo logo depois.

**Versão 9 (04/12/2026, pedido 26: o novo critério de lead qualificado, #132).** (A 007 desta versão foi substituída pela 007 v2, da versão 10, antes de rodar no banco.) Um arquivo novo e um que muda:
- **migracoes/007-planilha-pelo-qualificado.sql** (banco-migracao-007 v1): só troca a função **leads_para_planilha** e refaz as fechaduras dela, numa transação só; pode rodar de novo. Entra na fila do SDR quem tem `qualificado` verdadeiro no fim do quiz (a regra do fim da página, CRITERIO_DO_FIM); os fins de quiz gravados antes da migração 003, com `qualificado` vazio, continuam pelas faixas a e b, como antes. As respostas a confirmar passam a vir nas faixas b, c e eliminatorio (lead-score v4, "Faixas"). Nenhuma tabela, coluna, linha nem permissão muda; a chave secreta continua a única que executa a função. Com as páginas da v10 à v17 no ar, `qualificado` verdadeiro é exatamente faixa a ou b, então a 007 não muda nada até a página v18 ir ao ar. Para no passo 0, sem mudar nada, se a função da 003 não estiver no banco.
- **conferir.sql v7**: a linha 23, da 007; a linha 17 passa a dizer em "encontrado" os valores que achou (antes, o texto do esperado). "23 de 23" depois da 007; com a 006 e sem a 007, "22 de 23" (só a linha 23).
- testar-migracao.mjs: **230 de 230** (eram 209), com a 007 duas vezes, a recusa sem a 003, o banco com a 005 e um banco à parte com os fins de quiz de cada faixa (seção 12).

Ordem: esquema.sql, 001, 002, 003, 004, (005), 006, 007, conferir.sql. **A 007 e o Codigo.gs v6 da planilha vão ao ar antes da página do quiz v18:** o Codigo.gs v5 só aceita as faixas a e b e passaria o cursor por cima de uma faixa c qualificada. **Não rode a 001, a 002 nem a 003 de novo depois da 007:** cada uma refaz a função da planilha do jeito dela; se rodar, rode a 007 de novo logo depois. Roteiro: entregas/prototipo-funil-01/APLICAR-26.md.

**Versão 8 (04/12/2026, pedido 25: em que etapa do quiz as pessoas desistem).** Três arquivos novos e um que muda:
- **migracoes/006-etapas-do-quiz.sql** (banco-migracao-006 v1): a lista fechada das etapas do quiz e três tabelas sem dado pessoal, gravadas pela porta nova **registrar_medicao** (garçom v8, POST /api/medicao): **etapas_vistas** (uma linha por sessão e etapa, com a ordem, os segundos desde a abertura, as cinco utm do inicio_quiz e a marca da equipe), **barreiras_contato** (o campo e o motivo de cada tentativa de envio que o formulário de contato barra, nunca o valor) e **escolhas_cookies** (aceitou ou recusou, uma por sessão); o teto do dia (**medicao_cota**), porque o limite por IP ainda não funciona (P1-9); e a leitura: as funções `*_desde` e as visões **funil_do_quiz**, **aceite_dos_cookies** e **barreiras_do_contato**, sem as sessões da equipe. A chave publicável (anon) executa registrar_medicao e ninguém de fora lê nada. Não revoga nada em massa: o que a 005 (o envio ao Triad CRM) abriu fica como está. Numa transação só; pode rodar de novo; nenhuma linha que já existe muda. Ver "As etapas do quiz".
- **ler-funil-do-quiz.sql** (banco-ler-funil-do-quiz v1): a consulta pronta para o SQL Editor, desde 2026-12-03 12:40 UTC, com o período, o funil (total, por utm_term e por utm_content), o aceite dos cookies e as barreiras do contato, numa tabela só.
- **conferir.sql v6**: a linha 22, da 006; as linhas 4 e 8 contam a porta nova; a linha 6 aceita também as duas funções da fila do CRM que a 005 abre para a chave secreta (com a 005 no banco, a v5 dava false nessa linha: é o "20 de 21" que um ensaio local da sessão do painel deu numa cópia do banco com a 005, reproduzido aqui com a v5). "22 de 22" depois da 006, com a linha 6 listando leads_para_planilha, safra_crm_claim e safra_crm_finish; a 006 não dá nada à chave secreta; com a 004 e sem a 006, "19 de 22" (linhas 4, 8 e 22).
- testar-migracao.mjs: **209 de 209** (eram 144), com a 006 duas vezes sobre os dados, a porta nova trocando de papel, a leitura e um banco à parte com a 005 (a linha 6 conferida antes e depois da 006).

Ordem: esquema.sql, 001, 002, 003, 004, (005), 006, conferir.sql. A 005 (o envio ao Triad CRM, do Otávio) está aplicada no banco no ar até 04/12/2026, sem hora exata: o Otávio conferiu no SQL Editor que leads_para_planilha, safra_crm_claim e safra_crm_finish existem (log.md, 04/12/2026). A 006 não depende da 005 e funciona com ou sem ela. **Não rode a 004 de novo depois da 005:** o passo 4 da 004 revoga tudo e tira da chave secreta a fila do CRM. Roteiro: entregas/prototipo-funil-01/APLICAR-25.md.

**Versão 7 (25/11/2026, pedido 24, itens 2, 4 e 5).** Três arquivos:
- **migracoes/004-utm-na-abertura-e-recusas.sql** (banco-migracao-004 v1): registrar_evento v2 grava também utm_medium, utm_content e utm_term na visita, no início do quiz e no clique, opcionais e saneadas pelo garçom (fora do formato da restrição da 003, gravadas vazias; nunca recusam o evento); e a tabela **recusas**, com a função **registrar_recusa**, a contagem das recusas do garçom nas duas portas públicas, por dia (horário de Brasília), porta e motivo, só números. A chave publicável (anon) executa registrar_recusa e ninguém lê a tabela pela API: o Otávio lê no SQL Editor. Ver "As recusas do garçom". Numa transação só; pode rodar de novo; nenhuma linha que já existe muda.
- **conferir.sql v5**: a linha 21, da 004; as linhas 4 e 8 contam a porta nova. "21 de 21" depois da 004; com a 003 e sem a 004, "18 de 21" (linhas 4, 8 e 21).
- **limpar-leads-de-teste.sql v2**: sai também a linha real do Otávio de 09/11/2026, pelo código que o banco deu a ela (f794c36d-7116-4ab3-aec3-54a147de97bc), com os eventos dela; a tabela do fim tem 7 linhas. Ver "A limpeza dos leads de teste".

Ordem: esquema.sql, 001, 002, 003, 004, conferir.sql. testar-migracao.mjs: **144 de 144** (eram 120), com a 004 duas vezes sobre os dados, as fechaduras da porta nova, o formato do motivo e a limpeza v2 (a linha de 09/11 sai pelo código; com o código numa pessoa de outra data, nada sai). Roteiro: entregas/prototipo-funil-01/APLICAR-24.md, passos 3 e 7.

**Versão 6 (18/11/2026, #121).** Entra a migração 003 (migracoes/003-origem-e-ids.sql): nove colunas novas na gaveta eventos (utm_medium, utm_content, utm_term, fbclid, fbp, fbc, id_lead, id_qualificado e qualificado), meta-ads nas listas de utm_source, registrar_fim_quiz v4 (os campos novos opcionais; o mesmo id_lead de novo não grava outra linha) e leads_para_planilha v5 (as onze colunas da origem e dos ids no fim). Nenhuma mudança de RLS: as tabelas continuam sem acesso direto e só as três funções são portas. conferir.sql v4 ganha a linha 20 ("20 de 20" depois da 003). Ordem: esquema.sql, 001, 002, 003, conferir.sql. testar-migracao.mjs: 120 de 120 (eram 85), com a 003 duas vezes sobre os dados e a seção 8, que confere o pacote antigo, o novo, o reenvio, as recusas do banco e a planilha.

O banco de dados dos leads do funil-01, escrito a partir de dados/planta/planta.md, para o projeto sistema-de-vendas-safra do Supabase (decisão #99; conexoes.md). O esquema v2 já roda no projeto do Safra, com o protótipo ligado e dados de teste (#102; log.md, pedido 10). A migração da versão 3 (001) rodou no Supabase em 09/11/2026, pelo Otávio, com o conferir.sql v2 dando 18 de 18 (APLICAR-11, parte 2; prompts/14-estado-para-o-mentor.md, "APLICAR-11, em 09/11/2026"). **A migração 002 e o SQL de limpeza dos leads de teste ainda não foram executados no Supabase:** foram conferidos só numa cópia local do Postgres, sem serviço real (ver "Conferido nesta máquina"). Nenhum dado deste repositório é real.

**Status.** Rascunho, pendente do Otávio. Continua desatualizado, porque se apoia na planilha do SDR (funil-01-planilha-sdr v2), marcada por cadeia (regra 11.1).

**Versão 3 (etapa 32, 09/11/2026).** O banco com dados não é refeito: o esquema v2 (esquema.sql) fica como está e a versão 3 entra por uma **migração** (migracoes/001-v3.sql), que roda por cima, sem apagar nada, e pode rodar de novo (21.11; prompts/11-decisoes-de-09-11.md, etapa 32). Ver "O que muda na versão 3".

**Versão 5 (15/11/2026, planilha do SDR v3).** Pelo pedido do Otávio de 15/11/2026 (duas abas na planilha, a fila e as respostas completas; limpar a planilha e o banco). Entram dois arquivos de SQL e um muda:
- **migracoes/002-respostas-na-planilha.sql** (banco-migracao-002 v1): a função da planilha devolve, no fim, a coluna `respostas` (jsonb), com as respostas completas do quiz, para a aba respostas da planilha do SDR v3. Ver "O que muda com a migração 002".
- **limpar-leads-de-teste.sql** (banco-limpar-leads-de-teste v1): apaga do banco só os leads de teste (nome começando por TESTE **e** e-mail terminado em @teste.invalid) e os eventos ligados a eles. Ver "A limpeza dos leads de teste".
- **conferir.sql v3**: a linha 19, da migração 002 (19 linhas de conferência, mais a 99).
- esquema.sql continua o esquema v2: só o aviso do topo ganha a 002 na ordem (21.11).

**Versão 4 (etapa 34, 09/11/2026).** Só documentação: catalogo-prototipo.sql (v2) ganhou as linhas da landing-page-01 versão 1 e do quiz-01 versão 2, que as páginas da etapa 34 mandam (32.4). Nenhuma linha de SQL do esquema nem da migração mudou.

**Destino dos contatos em conflito · bloqueado para entrega até a decisão** (conflito-17, em base/lacunas.md). O lado 1 manda os contatos do quiz para uma conta nova do Triad CRM; o lado 2 (#90) manda para este banco pelo garçom e para a planilha do SDR. Este rascunho segue o lado 2, como a planta e o funil-01, sem escolher: se o lado 1 vencer, ele vira só a especificação do que o CRM precisa guardar. O protótipo de teste não é entrega: com gente de verdade, nada vai ao ar antes da decisão.

## O que tem dentro

| Arquivo | O que é |
|---|---|
| esquema.sql | O esquema v2: as tabelas, as restrições, as duas funções das portas do garçom, a visão do painel, a contagem das análises gratuitas e as fechaduras, em Postgres para o Supabase. Comentários em português. Já rodou no projeto do Safra; o SQL não muda (21.11). A versão 3 do arquivo só ganhou o aviso do topo, com a ordem dos arquivos |
| migracoes/001-v3.sql | A migração do banco v2 para o v3, sobre os dados que já existem, sem apagar nada e numa transação só. Pode rodar de novo e dá o mesmo resultado. Ver "O que muda na versão 3". Rodou no Supabase em 09/11/2026 |
| migracoes/002-respostas-na-planilha.sql | A migração das respostas completas na função da planilha (v5 deste rascunho). Só troca a função e refaz as fechaduras, numa transação só; pode rodar de novo. Ver "O que muda com a migração 002" |
| limpar-leads-de-teste.sql | Apaga do banco só os leads de teste e, desde a v2, a linha real do Otávio de 09/11/2026 (pelo código dela), com os eventos ligados a eles, numa transação só, conferindo antes do commit. **Não dá para desfazer.** Ver "A limpeza dos leads de teste" |
| migracoes/003-origem-e-ids.sql | A origem completa e os ids do lead (v6 deste rascunho; #121) |
| migracoes/004-utm-na-abertura-e-recusas.sql | As três utm de texto livre na abertura do quiz e a contagem das recusas do garçom (v7 deste rascunho; pedido 24). Ver "As recusas do garçom" |
| conferir.sql | Uma consulta só de leitura que confere, linha por linha, se o banco ficou como devia depois das migrações: tabelas, RLS, quem pode o quê, funções, trava, índices, visões e o que as migrações puseram. Cada linha diz o esperado e dá ok verdadeiro ou falso (v5: 21 linhas, mais a 99) |
| catalogo-prototipo.sql | As linhas do catálogo de entregas que o protótipo precisa para o banco aceitar os eventos das páginas (23.10; 32.4): quiz-01 versão 1 (a página v2, que já gravou dados de teste), quiz-01 versão 2 (a página v3) e landing-page-01 versão 1 (a visita, igual nas duas variantes; pergunta 34.4). v2: só acrescenta, com `on conflict do nothing`; não apaga nem muda linha. Rodado depois do conferir.sql (25.3). v3: landing-page-02 versão 1. v4 (06/12/2026, #135): quiz-01 versão 3, a versão b, rodada antes de publicar a b |
| migracoes/008-marca-do-clique-na-visita.sql | A marca do clique da Meta na visita (v12 deste rascunho; #140): a registrar_evento v3 aceita, só na visita, o fbclid no formato da marca (32 caracteres hexadecimais) e grava vazio qualquer outra coisa. Ver "Versão 12" |
| testar-migracao.mjs | O teste local das migrações 001 e 002 e da limpeza dos leads de teste, num Postgres dentro do Node (PGlite, o do ensaio), sem rede. Ver "Conferido nesta máquina" |

## O que muda na versão 3

Pela planta v4 (dados/planta/planta.md) e pelas decisões do Otávio de 09/11/2026 (prompts/11-decisoes-de-09-11.md; base/decisoes.md, #114). Tudo em migracoes/001-v3.sql.

- **Clique no fim do quiz** (18.4, com 14.15, 15.16 e 16.13; 31.15): tipo de evento novo `interesse_pos_relatorio`, gravado pelo garçom, com o campo novo `clique_fim_quiz` na gaveta eventos. Lista fechada **proposta**: quero-conversa, chamar-whatsapp, tenho-interesse, agora-nao, um valor por botão do fim do quiz. O clique só existe nesse tipo, e esse tipo sempre leva sessão, pessoa e clique.
- **Porta nova `registrar_evento`** para a visita, o início do quiz e o clique (18.5, 10.6, 10.8). É a porta pública do garçom para eventos **sem dado de pessoa**, e por isso sem aceite: o pacote é só `{ "evento": {...} }`; com "pessoa", com campo fora da lista ou com outro tipo, é recusado. O fim do quiz continua só por `registrar_fim_quiz`, que não mudou.
  - Etiqueta presente e vazia conta como etiqueta: a visita sem etiqueta no link entra com a origem vazia (10.8); etiqueta que nem veio também vira vazio. Origem fora da lista é recusada pela tabela (o garçom esvazia antes, 5.5). A entrega e a versão precisam estar no catálogo (18.8); a sessão é obrigatória.
  - A visita e o início do quiz nascem sem pessoa e são ligados a ela pelo fim do quiz da mesma sessão, como no v2 (6.2). Se o fim do quiz da sessão chegou antes (envio fora de ordem), já nascem ligados. Sessão com fins de quiz de duas pessoas: nascem sem pessoa, sem escolher ninguém.
  - O clique só entra se a sessão tiver o fim do quiz de uma pessoa só; sem fim do quiz (quem desmarcou a caixa, 30.3) é recusado (pergunta 32.2).
- **Estado nutricao** na lista (5.3, com 15.11) e **produto** com lista fechada, iasv ou essencial (5.3); na v2, o produto era sempre vazio.
- **Função da planilha v3:** na faixa b, `respostas_a_confirmar` ganha as duas respostas do histórico, `leads-por-mes` (a linha "Leads por mês" dos números do quiz; não vem no modo chute) e `crm` (15.4, com 21.8); coluna nova `clique_fim_quiz`, o último clique da pessoa no fim do quiz (18.4, com 15.16). Quem entra, o cursor, a margem de 1 minuto e o teto de 200 não mudaram.
- **Fechaduras de novo**, as mesmas do v2, com a terceira porta: anon executa `registrar_fim_quiz` e `registrar_evento`; service_role, só `leads_para_planilha`; nada para mais ninguém, nenhuma permissão padrão, as três funções com SECURITY DEFINER e search_path vazio (#99, #100).
- **Já valiam no v2, sem mudança:** a nota guardada também no eliminatório (14.8: a restrição do fim do quiz exige a nota em toda faixa); entrou_em e tentativas_feitas na planilha (15.3). A ordem dentro da faixa (15.6) é da planilha, não do banco: a função continua entregando na ordem do cursor, que é o que garante não perder nem repetir lead (pergunta 32.6).
- **Fica para depois (6.6):** o papel e a chave do painel, do contador e da volta do status nascem quando cada um existir (log.md, Pendências).

**Seguro com os dados que já existem.** Nenhuma tabela, coluna ou linha é apagada nem reescrita; a migração não tem DELETE, TRUNCATE nem DROP de tabela ou coluna. As listas novas só acrescentam valores às antigas, então toda linha que já passou na regra v2 passa na v3; a coluna nova nasce vazia e só é exigida no tipo novo. O Postgres confere todas as linhas ao ligar cada restrição, e a migração roda numa transação só: se algo falhar, nada muda. As restrições do v2 que mudam (lista de tipos, de estados, do produto e quem grava cada tipo) não tinham nome escrito no esquema; a migração as acha pelas colunas que olham, e não pelo nome, e põe no lugar as v3, com nome.

## O que muda com a migração 002

Pelo pedido do Otávio de 15/11/2026 (log.md, entrada de 15/11/2026). Tudo em migracoes/002-respostas-na-planilha.sql.

- **Função da planilha v4:** `leads_para_planilha` devolve tudo o que a v3 (da 001) devolve, na mesma ordem, e mais uma coluna no fim, **respostas** (jsonb): as respostas completas do quiz, como a página mandou (o objeto `respostas` do pacote do fim do quiz), do **primeiro** fim de quiz da pessoa em faixa a ou b, o mesmo evento que já dá a nota, a faixa e entrou_em. Quem refaz o quiz não muda a linha (21.5).
- **Quem entra não muda:** faixas a e b, aceite do WhatsApp, consentimento não retirado, margem de 1 minuto, cursor, teto de 200. respostas_a_confirmar da faixa b e o clique também não mudam.
- **As fechaduras de novo, iguais às da 001:** anon executa registrar_fim_quiz e registrar_evento; service_role, só leads_para_planilha; nada para mais ninguém; a função continua SECURITY DEFINER, com search_path vazio.
- **Confere antes:** se o esquema v2 ou a 001 não estiverem no banco, para no passo 0, sem mudar nada.
- **Seguro com os dados:** só troca uma função, que não guarda dado; sem DELETE, UPDATE, TRUNCATE nem DROP de tabela ou coluna.
- **O garçom não muda:** a porta privada repassa os leads como vêm do banco (entregas/garcom/garcom.mjs, portaPlanilha; teste do garçom 360 de 360). A planilha v2 ignora a coluna nova; a v3 escreve a aba respostas com ela. A planilha v3 com o banco ainda sem a 002 escreve a aba respostas com as colunas das respostas vazias.
- **Se esquema.sql ou a 001 forem rodados de novo**, rodar a 002 logo depois: os dois refazem a função sem a coluna respostas (conferir.sql avisa na linha 19).
- O número 002 foi usado aqui; a migração do aceite como histórico que a fila 13 previa como "002" (prompts/13-correcoes-e-decisoes-restantes.md, etapa 42) passa a ser a seguinte (pergunta 5 da entrada de 15/11/2026 no log.md).

## A limpeza dos leads de teste

dados/banco/limpar-leads-de-teste.sql, para o Otávio rodar no SQL Editor do Supabase (roteiro entregas/planilha-sdr-funil-01/APLICAR-PLANILHA-V3.md, passo 1). **Não dá para desfazer.**

- **Quem sai:** só a pessoa com as duas marcas do #102 juntas, o nome começando por TESTE (sem diferenciar maiúsculas) **e** o e-mail terminado em @teste.invalid, e todos os eventos ligados a ela (o fim do quiz, o clique, a visita e o início do quiz ligados pela sessão, os do SDR). Quem tem só uma das marcas fica. A linha real do Otávio de 09/11 não tem as marcas e fica (pergunta 4 da entrada de 15/11/2026 no log.md).
- **O que fica:** todas as outras pessoas e os eventos delas, e os eventos sem pessoa (visitas e inícios do quiz de quem não terminou o quiz, sem dado pessoal).
- **Como:** numa transação só. Guarda quem vai sair e as contagens (só números); desliga a trava dos eventos (eventos_sem_mudanca, que não deixa apagar evento) só dentro da transação; apaga os eventos dessas pessoas e depois as pessoas (o evento aponta para a pessoa); liga a trava de novo; confere que nenhuma pessoa de teste nem evento delas sobrou, que as outras pessoas, os eventos delas e os eventos sem pessoa ficaram com o mesmo número e que a trava está ligada. Se algo não bater, dá erro e nada é apagado. No fim, uma tabela com 6 linhas (antes, depois e ok), sem nome, e-mail ou telefone.
- **Rodar de novo:** não acha ninguém e não apaga nada.
- Não é o caminho de apagamento do #106 (prazo de guarda, pedido de quem retira o consentimento): é a limpeza de propósito dos dados de teste que "O que falta para ir ao ar", item 3, pedia.
- **v2 (pedido 24, item 5):** sai também a linha real do Otávio de 09/11/2026, que não tem as duas marcas, com os eventos dela. Ela é achada só pelo id_pessoa que o Otávio passou no pedido (f794c36d-7116-4ab3-aec3-54a147de97bc), nunca por nome, e-mail ou telefone; o código é interno do banco e não identifica ninguém fora dele. Trava a mais: se esse código existir numa pessoa que não foi criada em 09/11/2026 (horário de Brasília), a limpeza para no passo 0 e nada sai. A tabela do fim ganha a linha 2 (a linha de 09/11, de 1 para 0). O roteiro conta antes e depois o banco e as duas abas da planilha, fila e respostas (APLICAR-24, passo 7), e manda apagar as linhas da planilha depois do banco.

## As recusas do garçom

Desde a migração 004 e o garçom v7 (pedido 24, item 2): "Nenhum lead verdadeiro pode ser recusado em silêncio: registre a contagem de recusas, sem dado pessoal."

- **A tabela recusas:** uma linha por dia (no horário de Brasília), porta (fim-quiz ou evento) e motivo (um código fixo do garçom, em letras minúsculas e hífen), com quantas recusas houve, a primeira e a última. Nenhum nome, e-mail, telefone, IP, sessão, resposta ou endereço. As restrições não deixam entrar outra porta nem um motivo fora do formato.
- **Quem grava:** só a função registrar_recusa, pela chave publicável (o garçom, depois de responder a quem foi recusado). Para uma enxurrada não virar uma enxurrada de gravações, o garçom soma até 30 por minuto para cada porta e motivo; as outras ficam no registro da Cloudflare como recusa-nao-contada.
- **Quem lê:** o Otávio, no SQL Editor (papel postgres). Ninguém lê pela API.

```
select dia, porta, motivo, quantas, primeira_em, ultima_em
  from public.recusas order by dia desc, porta, motivo;
```

Os motivos mais comuns: `limite` (passou do limite de pedidos por IP), `armadilha` (o campo escondido veio preenchido), `rapido-demais` (menos de 20 segundos entre abrir a página e mandar o contato), `protecao-faltando` (pacote sem o bloco de proteção, como o da página antiga), `origem` (outro site), `formato`, `campo-desconhecido`, `dado-de-pessoa` e `banco-recusou`. Quem é recusado vê na página o aviso de falha com "Tentar de novo"; a contagem é o que mostra à equipe que isso aconteceu.

## As etapas do quiz

Desde a migração 006, o garçom v8 e a página do quiz v17 (pedido 25, 04/12/2026): "Medir em que etapa do quiz (/analise/) as pessoas desistem", no nosso banco, sem depender do aceite dos cookies.

**A lista das etapas.** O identificador é o mesmo no banco e no Google Analytics (o evento quiz_etapa do dataLayer): minúsculas, sem acento, com sublinhado.

| ordem | etapa | a tela |
|---|---|---|
| 0 | abertura | a abertura do quiz, com o botão "Fazer a Análise" (não é linha de etapas_vistas: é o inicio_quiz da gaveta eventos) |
| 1 | nome | o nome |
| 2 | ramo | o ramo |
| 3 | faturamento | o faturamento |
| 4 | vendedores | os vendedores |
| 5 | quem_marca | quem marca a conversa (na página, a tela quem-marca) |
| 6 | valor_medio | o valor médio da venda (na página, valor-medio) |
| 7 | origem | a origem dos leads |
| 8 | crm | o CRM |
| 9 | cargo | o cargo |
| 10 | lembra | lembra dos números? |
| 11 | numeros | os cinco números (quem respondeu "Sim") |
| 11 | chute | o chute (quem respondeu "Não"); cada pessoa vê uma das duas |
| 12 | causa | causa · primeiro contato |
| 13 | causa2 | causa · tentativas |
| 14 | causa3 | causa · lead sem contato |
| 15 | contato | o formulário de contato |
| 16 | montando | montando o diagnóstico |
| 17 | conversa | a conversa gratuita com o Junior: só quem se qualifica com alguma etapa abaixo da meta; os outros vão do montando direto ao relatório |
| 18 | relatorio | o relatório (qualquer um dos cinco: qualificado, não qualificado, por estimativa, saudável e saudável não qualificado) |

A tela de erro (quando o envio do contato falha) não é etapa: quem cai nela aparece parado no montando.

**O que cada tabela guarda (nada de nome, e-mail, telefone, empresa ou valor de resposta):**
- **etapas_vistas:** id_sessao, etapa, ordem, segundos desde a abertura do quiz (no relógio da página), as cinco utm que o inicio_quiz grava, equipe e gravado_em. Uma linha por sessão e etapa: voltar uma tela não grava de novo (fica a primeira vez).
- **barreiras_contato:** id_sessao, campo (nome, email ou telefone), motivo (vazio, curto, formato ou incompleto), equipe e gravado_em. Uma linha por campo barrado em cada tentativa de envio que o próprio formulário barra; até 30 por sessão. As recusas do garçom continuam só na tabela recusas, sem duplicar.
- **escolhas_cookies:** id_sessao, escolha (aceitou ou recusou), equipe e gravado_em. A primeira escolha da sessão no aviso; quem já tinha escolhido antes não vê o aviso e não tem linha.
- **medicao_cota:** por dia (horário de Brasília), quantas chamadas a porta recebeu e o limite (20.000). Passou do limite, a chamada é aceita e descartada: descartadas = chamadas menos limite.

**A equipe.** Se o navegador tem o cookie svs_equipe=1 (quem grava é o Tag Manager), a página manda equipe: true. Uma linha com a marca em qualquer das três tabelas tira a sessão inteira da leitura. O inicio_quiz não leva a marca (os eventos que já existem não mudam): a abertura de um aparelho da equipe que não passa da abertura entra na leitura.

**Quem grava:** só registrar_medicao, pela chave publicável (o garçom v8). **Quem lê:** o Otávio, no SQL Editor (papel postgres). Ninguém lê pela API.

**Como ler.** A consulta pronta é dados/banco/ler-funil-do-quiz.sql (colar inteira e Run; a data de começo fica numa linha só). Para olhar desde o começo da medição, as três visões:

```
select * from public.funil_do_quiz where quebra = 'total';
select * from public.aceite_dos_cookies;
select * from public.barreiras_do_contato;
```

**O começo da medição** é a primeira etapa gravada (a página v17 no ar). Antes dela, as aberturas não entram: pareceriam desistências na abertura. A consulta pronta mostra quantas ficaram de fora.

**O teto.** O limite por IP do garçom ainda não funciona (P1-9). O que segura uma enxurrada de pedidos falsos na porta nova é: o corpo de até 1 KB, a lista fechada, o formato do id_sessao, uma linha por sessão e etapa (no máximo 19 por sessão), uma escolha por sessão, até 30 barreiras por sessão e o teto de 20.000 chamadas por dia, umas 30 vezes o movimento de 03 e 04/12/2026. No pior caso, uns 4 MB por dia no banco (o plano grátis tem 500 MB), e a medição do resto do dia se perde: o quiz continua funcionando, porque a página não espera a resposta. A conta fica em medicao_cota.

## O que mudou da versão 1 para a 2

Decisões #99 e #100 (base/decisoes.md), que respondem 18.2, 18.9 e os itens 1 a 3 de 18.11 (prompts/07-fila-perguntas.md).

- **Nenhuma permissão padrão** (#99). O projeto foi criado com "Automatically expose new tables" desligado. O esquema retira tudo de todo mundo (PUBLIC, anon, authenticated e service_role) nas tabelas, visões, sequências e funções, inclusive o EXECUTE que o Postgres dá a toda função nova, e faz o mesmo para o que for criado depois. Depois dá só duas permissões.
- **Duas chaves, uma por porta do garçom** (#100). A chave publicável (papel anon) só executa `registrar_fim_quiz`. A chave secreta (papel service_role) só executa `leads_para_planilha`. Na v1, o papel de serviço gravava; agora ele não grava nada e anon não lê nada.
- **As duas funções rodam com os direitos do dono** (SECURITY DEFINER), com search_path vazio e todos os nomes escritos com o esquema na frente, como recomenda o linter do Supabase. Sem FORCE ROW LEVEL SECURITY: o dono das tabelas passa pela fechadura; anon e authenticated ficam trancados.
- **Uma pessoa por telefone e uma por e-mail.** Índice único parcial no telefone contado só pelos dígitos e no e-mail em minúsculas, como a #100 manda; a condição só tira o vazio, que a tabela já não aceita (21.1). O telefone passa a precisar de 8 a 15 dígitos, para dois telefones só com sinais não virarem a mesma pessoa. Dois envios da mesma pessoa no mesmo instante não criam duas linhas: o segundo espera o primeiro, acha a linha e grava o próprio evento. Telefone de uma pessoa com e-mail de outra é recusado (21.2).
- **Função nova da planilha** (`leads_para_planilha`): até 200 leads por pedido, em ordem, a partir de um cursor. Ver "A função da planilha".
- **Visões do painel sem security_invoker**, com SELECT retirado de todo mundo até existir o papel do painel (18.3).
- **O catálogo de entregas é conferido pelo banco** (chave estrangeira), não pelo garçom (18.8; planta v3).
- **Sem pgcrypto**: `gen_random_uuid()` já vem no Postgres.
- O resto da v1 continua igual: as quatro gavetas, as listas fechadas, as etiquetas obrigatórias, a trava dos eventos, as regras da planta como restrição.

## O que o esquema faz

- **As quatro gavetas da planta**, com os mesmos nomes de tabela e de campo: `pessoas`, `eventos`, `entregas` e `investimento`. A gaveta `investimento` existe, mas está marcada como **fora do MVP** enquanto a Meta estiver fora (conexoes.md); nenhuma chave grava nem lê nela.
- **Etiquetas obrigatórias** (funil, entrega, versao_entrega, utm_source, utm_campaign) como NOT NULL em todo evento. As utm aceitam vazio, porque a planta manda gravar vazio o que veio fora da lista (5.5).
- **Listas fechadas como CHECK:** tipos de evento, estágios, estados, faixas do lead score, canais do SDR, sim ou não do consentimento, origens e campanhas da tabela de origens do funil-01, tipos de entrega. Valor fora da lista não entra. Desde a versão 3, nutricao está na lista dos estados e `produto` tem a lista iasv e essencial (5.3).
- **Regras da planta como restrição:** pelo menos um canal aceito com texto e data do consentimento; fim do quiz sempre com pessoa, sessão, respostas e lead score; stand-by sempre com data_volta; venda leva o estágio venda e perda leva o estado perdido (6.5); o par entrega e versão precisa existir no catálogo (6.6; 18.8); cada tipo de evento só pode ser gravado por quem a planta diz.
- **Evento não se apaga nem se reescreve:** uma trava recusa qualquer mudança, menos ligar à pessoa a visita e o início do quiz da mesma sessão no fim do quiz (6.2). Vale também para o clique no fim do quiz (v3).
- **Pessoa repetida:** `registrar_fim_quiz` reconhece quem já está no banco pelo telefone ou pelo e-mail e liga o evento novo à mesma linha, sem o garçom ler nada (6.3). A linha da pessoa não muda, nem o consentimento (18.6).
- **Painel:** a visão `painel_numeros` só tem números agregados por mês, entrega e versão, origem, faixa e estágio. Nenhum nome, telefone, e-mail, resposta nem id_pessoa.
- **Análises gratuitas:** a visão `contagem_analises_gratuitas` devolve só quantas foram usadas, contando uma por pessoa que terminou o quiz (recomendação de 5.7, ainda não decidida). O total de ficha-de-fatos#analises-gratuitas e o limite de ficha-de-fatos#barra-de-resgates não são escritos no banco: quem compara é o contador, que não vai ao ar até a decisão de 5.7 (6.7).

## A função da planilha

`leads_para_planilha(apos_gravado_em, apos_id_pessoa, quantos)`, chamada só pela porta privada do garçom, com a chave secreta.

- **Quem entra (v6, migração 007 v2; #134):** desde 03/12/2026, 12h40 UTC, todo fim de quiz, de qualquer faixa, qualificado ou não; antes disso, só as faixas a e b (até a v5, sempre só a e b). Só quem não retirou o consentimento e, por escolha provisória, só quem aceitou WhatsApp, o caminho em que menos gente é contatada (21.4).
- **Uma vez por pessoa:** cada pessoa entra pelo primeiro fim de quiz dela que passa na regra acima. Quem refaz o quiz não aparece de novo, e a linha que já foi não é atualizada (21.5).
- **Colunas:** as que funis/funil-01/planilha-sdr.md marca como "Banco", na mesma ordem: id_pessoa, nome, telefone, email, empresa, consentimento_whatsapp, consentimento_email, lead_score_faixa, lead_score_nota, respostas_a_confirmar (na faixa b e, desde a v6, também na c e no eliminatorio: valor da venda, vendedores e, desde a v3, leads por mês e CRM; 15.4), entrou_em (a hora do servidor em que o fim do quiz foi gravado, não a do navegador; 15.3; 21.16), tentativas_feitas (15.3; 21.7), clique_fim_quiz (o último clique da pessoa no fim do quiz, desde a v3; 18.4), estagio, estado e data_volta atuais (21.9). Mais `cursor_gravado_em`, para o cursor, e, desde a migração 002, `respostas`, as respostas completas do quiz, para a aba respostas da planilha (funis/funil-01/planilha-sdr.md v3, "Aba respostas").
- **O clique chega uma vez só:** a linha que já foi para a planilha não é atualizada (21.5). Se a pessoa clicar depois de a planilha ter lido a linha dela, o clique fica no banco e não chega à planilha (pergunta 32.3).
- **O cursor** é o par (gravado_em do fim de quiz de entrada, id_pessoa). A função devolve, em ordem desse par, só quem vem depois do par recebido. Na primeira vez, os dois vão vazios; depois, vão o `cursor_gravado_em` e o `id_pessoa` da última linha recebida, **exatamente como vieram** (o horário tem microssegundos; arredondado, a última linha volta repetida). Gente gravada no mesmo instante é desempatada pelo id_pessoa: ninguém se perde nem se repete. Mandar só um dos dois é recusado. O horário vem com o fuso no fim ("+00:00"): quem chamar pela API com GET, com o cursor no endereço, precisa codificar o sinal de mais (%2B), senão ele vira espaço e o horário quebra. Para a etapa 22: o garçom deve mandar o cursor bem codificado (ou no corpo de um POST).
- **Margem de 1 minuto:** só aparece quem foi gravado há mais de 1 minuto, para uma gravação que começou antes e terminou depois de uma leitura não ficar para trás do cursor (21.6).
- **No máximo 200** por pedido, mesmo que se peça mais.

## As fechaduras

- Row level security ligada nas quatro tabelas, **sem nenhuma política** e sem FORCE: quem vem de fora não lê nem grava nada direto nas tabelas.
- **anon** (chave publicável) só executa `registrar_fim_quiz` e, desde a v3, `registrar_evento`. **service_role** (chave secreta) só executa `leads_para_planilha`. **authenticated** e **PUBLIC** não têm nada. No Supabase, o service_role passa por cima da RLS, mas sem permissão em tabela não lê nada; quem tiver a chave secreta consegue, no máximo, os leads da planilha.
- **As chaves antigas** (legacy anon e service_role, em formato JWT) foram desativadas em 09/11/2026, mas o painel avisa que continuam válidas como JWT: a antiga service_role abre tudo o que a secreta nova abre. Aposentar de vez é trocar a assinatura do projeto, antes de ir ao ar (conexoes.md, linha do Supabase; log.md, Pendências).
- As visões do painel e do contador não têm leitor além do Otávio, pelo painel do Supabase, até as chaves delas existirem (18.3).
- A volta do status do SDR ainda não tem caminho no banco (18.3).

## Como aplicar

A ordem é sempre esta:

1. **esquema.sql (v2): já rodado** no projeto do Safra. Não rodar de novo: o banco já tem dados, e rodar o esquema de novo não muda tabela que já existe (21.11). Num projeto novo e vazio, a ordem é a mesma (esquema.sql, a migração e conferir.sql) e, para o protótipo, catalogo-prototipo.sql no fim.
2. **migracoes/001-v3.sql**, a migração 001: **já rodada** no projeto do Safra, em 09/11/2026.
3. **migracoes/002-respostas-na-planilha.sql**, a migração 002 (v5; roteiro APLICAR-PLANILHA-V3.md, passo 2).
4. **conferir.sql (v3)**, a conferência: 19 de 19.
5. **catalogo-prototipo.sql**, no protótipo, antes de publicar as páginas da etapa 34: no banco que já tem a linha do quiz-01 versão 1, acrescenta só as duas linhas novas e mostra as três (conferido no PGlite: rodado duas vezes, três linhas, a data da linha antiga sem mudar).

A limpeza dos leads de teste (limpar-leads-de-teste.sql) não faz parte da ordem: roda quando o Otávio decidir limpar, de preferência antes da migração 002 e de recriar as abas da planilha (APLICAR-PLANILHA-V3.md, passo 1).

Passo a passo da migração (o roteiro da etapa 35 traz a versão para o Otávio da 001; o APLICAR-PLANILHA-V3.md, a da 002, que é igual, com o arquivo 002):

1. Entrar no Supabase com sistemadevendassafra@gmail.com e abrir o projeto **sistema-de-vendas-safra** (conexoes.md).
2. No menu da esquerda, abrir o **SQL Editor** e criar uma consulta nova (New query).
3. Abrir dados/banco/migracoes/001-v3.sql no repositório, copiar o arquivo **inteiro**, colar no editor e clicar em **Run**. Se o editor mostrar o aviso de operação destrutiva ("Potential issue detected"), confirmar com **Run this query**: é esperado, por causa dos drop de restrição e de função e dos revoke do arquivo; nenhuma tabela, coluna ou linha é apagada. Deve terminar com "Success. No rows returned", sem erro em vermelho. Rodar numa hora sem teste em curso: troca de restrição trava a tabela eventos por um instante.
4. Criar outra consulta nova, colar dados/banco/conferir.sql inteiro e clicar em **Run**.
5. Comparar com "Como conferir", abaixo.

Se o passo 3 der erro, nada mudou (a migração roda numa transação só): não siga, copie só a mensagem de erro (ela não tem chave nem dado pessoal) e traga para o repositório. Rodar a migração de novo não quebra nada e dá o mesmo resultado. Se um dia esquema.sql for rodado de novo, rode a migração logo depois: o esquema v2 refaz a função da planilha e as permissões do jeito v2.

A migração não mexe no garçom: o garçom v3, que está no ar, continua chamando registrar_fim_quiz e leads_para_planilha como antes (a função da planilha só manda um campo a mais, que o garçom repassa e a planilha v1 ignora). A visita, o início do quiz e o clique só chegam ao banco com o garçom da etapa 33 e as páginas da etapa 34. Para a visita da landing e os eventos do quiz novo entrarem, o catálogo precisa das linhas da landing-page-01 versão 1 e do quiz-01 versão 2, que catalogo-prototipo.sql v2 acrescenta (32.4; etapa 34). Publicar as páginas novas antes de rodar o catálogo deixa a visita, o início do quiz e o fim do quiz novo recusados pela chave estrangeira.

## Como conferir

conferir.sql (v9) devolve uma tabela com 25 linhas: as conferências de 1 a 24 e a linha 99, "tudo certo". **Deu certo quando todas as linhas têm ok = true**, e a linha 99 diz "24 de 24". Com a 007 e sem a 008, só a linha 24 dá false ("23 de 24"): é o aviso de que falta rodar a 008. Até a v8, o banco ia até a linha 23 ("23 de 23"), e: Com a 006 e sem a 007, só a linha 23 dá false ("22 de 23"): é o aviso de que falta rodar a 007. Com a 004 e sem a 006, as linhas 4, 8, 22 e 23 dão false ("19 de 23"). Até a v6, o banco ia até a linha 22 ("22 de 22"). Até a v5, o banco ia até a linha 21 ("21 de 21"), e: Com a 003 e sem a 004, as linhas 4, 8 e 21 dão false, e a linha 99 diz "18 de 21": é o aviso de que falta rodar a 004 (as linhas 4 e 8 esperam a porta registrar_recusa, que só a 004 cria). Com a 001 e sem a 002, as linhas 4, 8 e 19 a 21 dão false ("16 de 21"). Num banco só com o esquema v2, sem as migrações, as linhas 4, 8 e 14 a 21 dão false ("11 de 21"). Até a v4, o mesmo valia com 20 linhas. Em resumo, o esperado:

| n | Conferência | Esperado |
|---|---|---|
| 1 | tabelas existem | entregas, eventos, investimento, pessoas |
| 2 | RLS ligada em todas, sem FORCE | nenhuma fora da regra |
| 3 | nenhuma política de RLS | 0 políticas |
| 4 | anon pode só isto | funcao registrar_evento, funcao registrar_fim_quiz, funcao registrar_medicao, funcao registrar_recusa (v6) |
| 5 | authenticated pode só isto | nada |
| 6 | service_role pode só isto | funcao leads_para_planilha; com a 005 no banco, também funcao safra_crm_claim e funcao safra_crm_finish (v6) |
| 7 | PUBLIC não tem nada | nada |
| 8 | funções das portas | as cinco (desde a v6, com registrar_medicao) com definer=true e search_path="" |
| 9 | função da trava | definer=false e search_path="" |
| 10 | trava dos eventos ligada | eventos_sem_mudanca (estado O) |
| 11 | índices únicos e parciais | pessoas_email_unico, pessoas_telefone_unico, os dois com WHERE |
| 12 | visões sem security_invoker | as duas com security_invoker=false |
| 13 | permissões padrão do papel atual | nenhuma |
| 14 | campo clique_fim_quiz na gaveta eventos | clique_fim_quiz (text) |
| 15 | restrições v3 da gaveta eventos | as 7 de 001-v3.sql, todas conferidas ("todas lá") |
| 16 | listas antigas trocadas, sem sobra | eventos_estado_lista, eventos_produto_lista, eventos_quem_grava, eventos_tipo_lista |
| 17 | valores novos nas listas | interesse_pos_relatorio, nutricao, iasv e essencial (desde a v7, "encontrado" lista o que achou) |
| 18 | função da planilha v3 | leads_para_planilha com clique_fim_quiz e o histórico |
| 19 | função da planilha v4 (respostas), da migração 002 | leads_para_planilha (com a coluna respostas no fim) |
| 20 | origem e ids do lead, da migração 003 | 9 colunas, 6 restrições, meta-ads nas 2 listas, planilha v5 |
| 21 | recusas e utm na abertura, da migração 004 | tabela recusas com chave e 3 restrições, registrar_recusa, registrar_evento v2 |
| 22 | etapas do quiz, da migração 006 | 5 tabelas, 17 restrições, registrar_medicao, 3 visões com security_invoker, 4 funções de leitura sem definer, recusas com medicao |
| 23 | quem entra na planilha, da migração 007 (v7; v8 confere a 007 v2) | leads_para_planilha com todos os leads desde 03/12/2026 12h40 UTC, respostas a confirmar nas faixas b, c e eliminatorio |
| 24 | a marca do clique na visita, da migração 008 (v9) | registrar_evento v3, com a marca do clique na visita |

A linha 12 olha só as duas visões do painel, pelo nome. As três visões da 006 têm security_invoker ligado de propósito: leem com os direitos de quem lê (o papel postgres), e ninguém de fora tem SELECT nelas (linhas 4 a 7).

Se alguma linha der false, não use as chaves: anote o número da linha e o que apareceu em "encontrado" e rode a migração de novo. Se continuar false, traga a linha para o repositório.

## Conferido nesta máquina

**Versão 12 (07/12/2026, pedido 30).** `node dados/banco/testar-migracao.mjs`, da raiz: **266 de 266** (antes, 232 de 232), e conferir.sql v9 **24 de 24**. O que entrou: a 008 duas vezes sobre os dados (as linhas e o fbclid de antes sem mudar, o esquema igual na segunda vez, as permissões e as outras funções iguais às de antes); a 008 recusada num banco sem a 004, sem mudar nada; a 008 de novo depois da 001 e da 004 rodadas de novo; no banco com a 005, a visita com a marca fora da fila do Triad CRM e o fim do quiz dentro, com o código inteiro e nunca a marca; e a seção 13: a marca gravada como veio; o código inteiro, maiúsculas, 31 ou 33 caracteres, um "g", um número, um espaço ou vazio gravados vazios sem recusar a visita; o início do quiz e o clique com fbclid recusados (22023); na mesma sessão, o fim do quiz com o código inteiro, a visita com a marca e o clique sem nada; a planilha só com o código inteiro do fim do quiz; authenticated e service_role sem acesso (42501) e o anon sem ler a gaveta eventos.

**Versão 10 (05/12/2026, pedido 27).** `node dados/banco/testar-migracao.mjs`, da raiz: **232 de 232**, e conferir.sql v8 **23 de 23**. Seção 12 refeita: com o cursor zerado, entram, na ordem de chegada, só as faixas a e b de antes do corte e todos os de depois (faixa c e eliminatório não qualificados incluídos, e o fim de quiz gravado no segundo exato do corte); ficam fora a faixa c e o não qualificado de antes do corte (o de um segundo antes também) e quem não aceitou o WhatsApp; quem já tinha entrado antes do corte não volta pelo fim de quiz novo; a faixa c de antes do corte entra pelo fim de quiz de depois; a recuperação (cursor em 03/12/2026 12h40 UTC com o menor id_pessoa) traz só os de depois do corte; o cursor, em duas páginas, não pula nem repete. Seção 5: os cinco fins de quiz de mentira, gravados agora, entram todos, com a faixa de cada um.

**Versão 9 (04/12/2026, pedido 26).** `node dados/banco/testar-migracao.mjs`, da raiz: **230 de 230** (antes, 209 de 209), e conferir.sql **23 de 23**. O conferir.sql v7 em cada passo: só v2, "11 de 23"; depois da 001, "16 de 23"; da 002, "17 de 23"; da 003, "18 de 23"; da 004, "19 de 23" (4, 8, 22 e 23); da 006, "22 de 23" (só a 23); da 007, "23 de 23". A 007 **duas vezes**: sem erro, o esquema igual, as permissões da função iguais (só a chave secreta); num banco sem a 003, para no passo 0 e não muda a função. Esquema e migrações de novo: a 001, a 002 e a 003 de novo desfazem a 007 (conferir avisa na linha 23), e a 007 de novo põe tudo como estava. Seção 11, com a 005: a 007 duas vezes não muda a fila nem o gatilho do CRM, e o conferir dá "23 de 23" com a linha 6 igual. Seção 12, um banco à parte (001 a 007, com a 005) com fins de quiz de cada caso: entram, na ordem de chegada, o fim de quiz antigo sem `qualificado` na faixa a, a faixa b qualificada, a faixa c qualificada, o eliminatório só pelo valor médio e a pessoa que voltou qualificada (pelo fim de quiz novo, não pelo de antes); ficam fora o antigo na faixa c, o eliminatório pelo faturamento (`qualificado` falso) e quem não aceitou o WhatsApp; as respostas a confirmar vêm nas faixas b, c e eliminatorio e, na faixa a, vazias; o cursor, em duas páginas, não pula nem repete.

**Versão 8 (04/12/2026, pedido 25).** `node dados/banco/testar-migracao.mjs`, da raiz: **209 de 209** (antes, 144 de 144), e conferir.sql **22 de 22**. O que entrou:

- o conferir.sql v6 em cada passo: só v2, "11 de 22" (falsas 4, 8 e 14 a 22); depois da 001, "16 de 22"; da 002, "17 de 22"; da 003, "18 de 22"; da 004, "19 de 22" (4, 8 e 22); da 006, "22 de 22";
- a 006 **duas vezes** sobre os dados: sem erro, cada linha igual, o esquema da segunda igual ao da primeira; a lista com as 19 etapas, na ordem; as quatro tabelas vazias; a lista de portas da tabela recusas com medicao; num banco sem a 004, a 006 para no passo 0 e não cria nada;
- esquema.sql rodado de novo e as migrações de novo: a 004 de novo tira do anon a porta da 006 (conferir avisa só na linha 4), e a 006 de novo deixa tudo como antes;
- seção 10, trocando de papel: a etapa com a ordem, os segundos e as cinco utm; voltar uma tela não grava outra linha (fica a primeira); 17 linhas do nome ao relatório; numeros e chute com a ordem 11; recusados (22023): a abertura, a tela de erro, o id com hífen, a ordem errada ou em texto, segundos negativos, com fração ou de mais de uma semana, o nome da pessoa, o valor de uma resposta, a sessão fora do formato, equipe em texto, outro tipo e o pacote com a pessoa; utm fora do formato gravada vazia; as barreiras, uma linha por campo e tentativa, com campo, motivo e o valor digitado recusados, e o teto de 30 por sessão; a primeira escolha dos cookies fica; 17 tentativas de quem não pode, todas 42501; a recusa da porta medicao contada; o teto do dia (aceita e não grava, a conta mostra a descartada); as três visões e a consulta pronta sem a equipe e sem o que veio antes da medição, sem nome, e-mail nem código de sessão;
- seção 11, num banco à parte com a 005: a 006 duas vezes não muda as permissões, a fila nem o gatilho do CRM; a chave secreta continua executando a fila; o fim do quiz de um lead TESTE com aceite continua entrando nela; conferir.sql v6 antes da 006, "19 de 22" (só 4, 8 e 22), com a linha 6 já passando, e depois, "22 de 22", com a linha 6 exatamente "funcao leads_para_planilha, funcao safra_crm_claim, funcao safra_crm_finish" (a 006 não deu nada à chave secreta).

**Versão 5 (15/11/2026, planilha do SDR v3).** `node dados/banco/testar-migracao.mjs`, da raiz: **85 de 85** (antes, 64 de 64), e conferir.sql **19 de 19**. Além do que a versão 3 já conferia (abaixo, com conferir.sql v3: o banco só v2 avisa nas linhas 4, 8 e 14 a 19):

- entre a 001 e a 002, conferir.sql avisa só na linha 19 ("18 de 19");
- a migração 002 roda **duas vezes** sobre os dados: sem erro, cada linha de pessoas, eventos e entregas igual, e a segunda rodada deixa o esquema igual ao da primeira; num banco só com o esquema v2 (sem a 001), ela para no passo 0 e não muda a função;
- com SET ROLE service_role: leads_para_planilha com as 18 colunas, a última `respostas`, igual às respostas que a página mandou, na faixa a e na faixa b (com a lista dos números);
- esquema.sql rodado de novo: a 001 de novo deixa o esquema como depois da 001 (conferir avisa só na linha 19), e a 002 de novo deixa como antes, sem mudar dado;
- **a limpeza** (seção 7), com dados de mentira: 6 pessoas de teste (uma com o nome em minúsculas e o e-mail em maiúsculas) e 16 eventos delas; ficam uma pessoa só com o nome TESTE, uma só com o e-mail @teste.invalid e uma "de verdade" de mentira (nome sem TESTE, e-mail @exemplo.invalid), com os 10 eventos delas, e 3 eventos sem pessoa. Na primeira vez, a tabela do fim tem 6 linhas, todas ok, só com números (pessoas de teste 6 para 0, eventos 16 para 0); as pessoas e os eventos que ficam estão iguais, linha por linha; a trava continua ligada (apagar evento continua recusado); leads_para_planilha entrega só os 3 que ficaram. Na segunda vez, não acha ninguém e não muda nada. Com a trava desligada antes, a limpeza para no passo 0 e não apaga nada.

O ensaio geral (nucleo/ferramentas/ensaio/, v12) aplica as duas migrações duas vezes e roda a planilha v3: 269 de 269.

**Versão 3 (09/11/2026, etapa 32).** `node dados/banco/testar-migracao.mjs`, da raiz do repositório: PGlite 0.5.15 (PostgreSQL 18.6) de nucleo/ferramentas/ensaio/, só na memória, sem rede, com os papéis de mentira do ensaio (o dono começa com as permissões padrão do pior caso). Resultado: **64 de 64**, e conferir.sql **18 de 18**. O teste:

- aplica esquema.sql (v2) e catalogo-prototipo.sql e confere que conferir.sql v2 avisa num banco só v2 (false nas linhas 4, 8 e 14 a 18);
- grava dados de teste do jeito v2 (#102: nome TESTE, e-mail @teste.invalid, telefones com zeros): quatro fins de quiz pelas portas (faixas a, b, c e eliminatório), uma visita e dois eventos do SDR;
- roda a migração **duas vezes**: sem erro, cada linha de pessoas, eventos e entregas igual antes e depois, e a segunda rodada deixa restrições, colunas, funções e permissões iguais às da primeira; num banco sem o esquema v2, a migração para no primeiro passo e não cria nada;
- conferir.sql: 18 de 18;
- com SET ROLE anon: visita com etiquetas vazias e sem etiquetas (entram vazias), início do quiz, clique numa sessão com fim do quiz (ligado à pessoa), visita que chega depois do fim do quiz (já ligada); recusados: origem fora da lista, sem sessão, pacote com pessoa, campo a mais, fim do quiz e evento do SDR por esta porta, entrega fora do catálogo, clique numa visita, clique sem fim do quiz na sessão, clique fora da lista ou sem valor;
- nota guardada no eliminatório e eliminatório sem nota recusado (14.8); nutricao e produto iasv aceitos, valores fora da lista recusados; clique gravado como volta do status recusado;
- com SET ROLE service_role: leads_para_planilha com as 17 colunas, faixa b com leads-por-mes e crm, o último clique, nutricao e venda nos atuais, cursor em duas páginas sem repetir;
- quem pode o quê: anon não chama a planilha nem lê tabela ou visão; service_role, authenticated e um papel qualquer não executam registrar_evento; a trava continua recusando apagar e reescrever evento;
- esquema.sql rodado de novo depois da migração: conferir.sql avisa (false nas linhas 4 e 18), e a migração rodada de novo deixa tudo como antes, sem mudar nenhum dado.

Na época (09/11/2026), o ensaio geral ainda aplicava só o esquema v2 e esperava o conferir.sql v1 ("13 de 13"); a etapa 35 o atualizou (pergunta 32.7).

**Versão 2.** Numa cópia local do Postgres que roda dentro do Node (PGlite 0.5.15, em nucleo/ferramentas/ensaio/, só a dependência, sem script ainda), com os papéis anon, authenticated e service_role criados de mentira, em 08/11/2026:

- esquema.sql rodou inteiro duas vezes seguidas, sem erro;
- conferir.sql deu 13 de 13 depois do esquema, e deu false nas linhas certas quando uma permissão foi dada a anon e a RLS foi desligada de propósito;
- anon gravou o fim do quiz e não conseguiu ler tabela, visão nem chamar a função da planilha; service_role e authenticated não conseguiram gravar; service_role chamou a função da planilha;
- pessoa repetida (mesmo telefone com outra formatação, e-mail em maiúsculas) não virou outra linha; telefone de uma pessoa com e-mail de outra foi recusado;
- a planilha recebeu só faixas a e b com WhatsApp aceito, cada pessoa uma vez; 250 leads gravados no mesmo instante saíram em duas páginas (200 e 50), sem repetir nem perder; cursor pela metade foi recusado;
- apagar evento foi recusado pela trava.

**O que só se confere no Supabase de verdade:** dois envios realmente simultâneos (a cópia local tem uma conexão só), as permissões que o próprio Supabase dá aos papéis dele, a chamada pela API (PostgREST) com cada chave e o aviso do linter sobre as visões (esperado, 21.13). O ensaio completo é a etapa 25.

## O que falta para ir ao ar com gente de verdade

1. **Decisão do conflito-17** pelo Júnior e pelo Euclides (aprovação da #90).
2. **Rodar a migração 001, o conferir.sql e o catalogo-prototipo.sql v2 no Supabase** (roteiro da etapa 35), com o garçom da etapa 33 e as páginas da etapa 34 para os eventos novos chegarem.
3. **Limpar os dados de teste** (leads com e-mail @teste.invalid e nome começando por TESTE, #102) de propósito, ou recomeçar o banco do zero, e registrar como foi feito. A trava não deixa apagar evento (log.md, Pendências). Desde a v5, o limpar-leads-de-teste.sql faz isso, desligando a trava só dentro da transação; falta o Otávio rodar (APLICAR-PLANILHA-V3.md, passo 1). A linha real do Otávio de 09/11 não sai por ele.
4. **Caminho de apagamento** (#106): o prazo de guarda está em ficha-de-fatos#prazo-de-guarda; o que se apaga, o que vira anônimo, quem faz e como fica registrado é pendência com prazo (log.md, Pendências). Até lá, nada é apagado automaticamente, e a trava dos eventos não deixa apagar nem pelo garçom (6.8; 18.10).
5. Aprovação da planta (6.1) e deste rascunho pelo Otávio.
6. As chaves da volta do status, do painel e do contador, cada uma com o seu papel, quando cada um existir (6.6; 18.3).

## Perguntas

prompts/07-fila-perguntas.md, 18.1 a 18.11; prompts/08-fila-perguntas.md, Etapa 21; prompts/11-fila-perguntas.md, Etapas 32 e 34; log.md, entrada de 15/11/2026 ("planilha do SDR v3"), perguntas 1 a 11.
