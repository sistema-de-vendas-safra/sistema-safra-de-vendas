---
id: funil-01-planilha-sdr
versao: 5
status: pendente-aprovacao
aprovado_por:
  otavio: pendente
  junior: pendente
  euclides: pendente
depende_de:
  - id: funil-01
    versao: 3
  - id: lead-score
    versao: 9
  - id: planta-do-banco
    versao: 4
  - id: metodo
    versao: 4
  - id: ficha-de-fatos
    versao: 11
  - id: decisoes
    versao: 21
  - id: lacunas
    versao: 11
  - id: provas-e-conformidade
    versao: 4
  - id: regra-seguranca
    versao: 3
  - id: glossario
    versao: 4
  - id: quiz-01-copy
    versao: 2
  - id: quiz-01-pagina
    versao: 19
desatualizado: true
---

# Planilha do SDR · funil-01

O desenho da planilha de quem liga para os leads do funil-01: as colunas, o que o SDR pode mudar e o que não pode, a lista fechada de status, a ordem da fila e o que volta para o banco. Só a descrição. Nenhum dado real e nenhuma chave aparece aqui: onde cada chave mora está em conexoes.md, e as regras, em nucleo/regras/seguranca.md.

**Status.** Pendente de aprovação. Serve ao funil-01, pendente do Júnior e do Euclides (#90), e usa o lead score, também pendente (#98). Segue a mesma aprovação do funil-01: o Otávio aprovou em 09/11/2026, e o Júnior e o Euclides aprovam junto com o item 1 da pauta (decisão do Otávio, 09/11/2026, 5.1 com 15.1; base/decisoes.md, #111). Enquanto isso, só serve como rascunho, avisando que pode mudar (nucleo/regras/versionamento.md).

**Versão 5 (05/12/2026, pedido 28).** As respostas do Otávio à parte 3 do pedido 27 (prompts/28-cascata-nos-documentos-do-funil.md): entre quem não é qualificado, "Primeiro quem disse 'Sim' na conversa, depois pela nota, maior primeiro"; quem não é qualificado não marca a Call de Direcionamento com o Júnior, e o time conversa com ele pelo WhatsApp (decisão do Otávio); e as onze colunas que a aba respostas tem desde a planilha v4 (18/11/2026, #121), que este documento não listava ("inclua as 11 colunas da aba respostas na próxima versão"). A data do Otávio continua pendente pelo mesmo motivo da v4.

**Versão 4 (05/12/2026).** A cascata da #132 e da #134 (decisões do Otávio de 04 e 05/12/2026), pela proposta da resposta do pedido 27, parte 2 (pergunta 3), aprovada pelo Otávio ("planilha-sdr.md: pode atualizar com a sua proposta", 05/12/2026), com a ordem da resposta dele à pergunta 1 ("O SDR chama todos os leads da planilha, começando pelos qualificados."). Muda: quem entra (todo lead que termina o quiz e aceitou o WhatsApp, qualificado ou não, desde 03/12/2026, 12h40 UTC); a coluna 21, "qualificado"; o lead_score_faixa com as quatro faixas; o aviso no WhatsApp; a ordem da fila; a nota do estado nutrição. O resto não mudou. A data do Otávio continua pendente pelo que já esperava a aprovação dele desde a v3 (os nomes das colunas da aba respostas); o que a v4 muda é o que ele aprovou.

**Versão 3 (15/11/2026).** Só a aba nova **respostas**, a segunda da planilha, com as respostas completas do quiz (ver "Aba respostas", abaixo), pelo pedido do Otávio de 15/11/2026: "A planilha deve ter duas abas, a primeira resumida, como é a \"fila\" hoje e outra aba com as respostas completas." Quem entra na aba respostas são os mesmos da fila (resposta do Otávio na mesma conversa). A fila, as colunas dela, a lista fechada, a ordem e a volta para o banco não mudaram. Como é mudança de sentido, a data do Otávio voltou para pendente até ele aprovar os nomes das colunas (nucleo/regras/versionamento.md, "Forma e sentido"); o pedido é dele (log.md, entrada de 15/11/2026, pergunta 1).

**Continua desatualizado.** A versão 2 aplica as decisões de 09/11/2026 e a versão 4, a #132 e a #134, mas o documento se apoia em `funil-01` e em `quiz-01-copy`, que continua marcado por cadeia (a pauta e a página do quiz, atualizadas nas etapas 34 e seguintes); pela regra de versionamento, só sai da marca quando nenhuma base estiver marcada (11.1; #114).

**Destino dos contatos em conflito · bloqueado para entrega até a decisão** (conflito-17). Ver "Onde a planilha mora", abaixo.

**Como ler.** Fatos pelo id do campo em `ficha-de-fatos`; decisões por #n; pendências pelo id de `lacunas`. Nomes de coluna como os campos de `planta-do-banco`. Tudo marcado **proposta** é escolha provisória desta etapa e está em prompts/07-fila-perguntas.md (15.1 a 15.16). Os exemplos são fictícios de propósito, no padrão da planta: "Maria Exemplo", telefone só com zeros, e-mail no domínio example.com.

---

## Onde a planilha mora

**Em conflito · bloqueado para entrega até a decisão** (conflito-17). Os dois lados, sem escolha:

| Lado | O que diz | Fonte |
|---|---|---|
| 1 · Triad CRM | Os contatos do quiz vão para uma conta nova do Triad CRM, só da agência, com a origem marcada; automação no CRM depois | CLAUDE.md do quiz (fontes/quiz-01-repositorio-2026-11-08/); conflito-17 |
| 2 · Banco e planilha (#90) | O quiz grava no banco pelo garçom; a planilha recebe os leads (as faixas A e B, pela #90; desde a #134, todos, qualificados ou não) e devolve o status ao banco | #90 (pendente do Júnior e do Euclides); #134; `funil-01`, "Caminho do dado"; `planta-do-banco` |

Este documento descreve o lado 2, porque é o que a base tem desenhado. Se o lado 1 vencer, a lista fechada de status e as colunas continuam valendo como especificação do que o CRM precisa guardar, e a seção "O que volta para o banco" muda inteira (15.2).

No lado 2, a planilha mora no Drive do Safra, como exceção registrada à regra 4 de segurança: acesso só do Otávio e de quem liga para os leads, sem outro compartilhamento. Quem liga abre só a planilha; o acesso ao sistema continua só do Otávio (decisão do Otávio, 09/11/2026, 5.4 com 16.8 e 24.1; base/decisoes.md, #114; nucleo/regras/seguranca.md, regra 4; #95). A planilha de teste do protótipo é apagada antes de qualquer lead de verdade (#102; log.md, Pendências). Quem é o SDR continua em aberto (ficha-de-fatos#quem-agenda).

---

## Colunas

Uma linha por lead da fila. "Banco" quer dizer que o valor vem do banco pela porta privada do garçom: a planilha não guarda chave do Supabase, guarda a CHAVE_PLANILHA, que só abre essa porta; lá, o garçom chama leads_para_planilha com a chave secreta do Supabase, que só executa essa função (`planta-do-banco`, "Quem grava e quem lê"; #100; 21.14). O SDR não muda esses valores. "SDR" quer dizer que o SDR preenche, e cada preenchimento volta ao banco como evento (ver "O que volta para o banco").

| Coluna | O que guarda | Quem preenche | O SDR edita? | Dado pessoal? |
|---|---|---|---|---|
| id_pessoa | O código que o banco dá à pessoa; liga a linha aos eventos | Banco | Não | Indireto: não sai do banco nem da planilha |
| nome | Como a pessoa quer ser chamada | Banco | Não | Sim |
| telefone | WhatsApp com o código do país | Banco | Não | Sim |
| email | E-mail | Banco | Não | Sim |
| empresa | Nome da empresa | Banco | Não | Sim, junto com o contato |
| consentimento_whatsapp | Se aceitou a caixa de aceite única (sim ou não); com a caixa única, sempre igual a consentimento_email (#104) | Banco | Não | Sim |
| consentimento_email | Se aceitou a caixa de aceite única (sim ou não) (#104) | Banco | Não | Sim |
| lead_score_faixa | a, b, c ou eliminatorio (`lead-score`, "Faixas" e "Eliminatórios"). Até a #134, a planilha recebia só a e b | Banco | Não | Sim, ligada à pessoa |
| lead_score_nota | A nota de 0 a 100 | Banco | Não | Sim, ligada à pessoa |
| respostas_a_confirmar | As respostas que o SDR confirma nas faixas B, C e eliminatorio (até a #134, só na B): valor da venda, time e histórico (`lead-score`, "Faixas"). O histórico são as respostas de leads por mês e de CRM do quiz (15.4; #114); as duas entram na função da planilha na etapa 32 | Banco | Não | Sim |
| entrou_em | Data e hora em que o banco recebeu o fim do quiz, para contar o prazo da faixa (15.3; #114; `planta-do-banco`, "O que sai do banco") | Banco | Não | Não sozinho; ligado à pessoa, sim |
| tentativas_feitas | Quantos contatos do SDR já foram registrados, contados dos eventos contato_sdr (15.3; #114) | Banco (conta) | Não | Não sozinho; ligado à pessoa, sim |
| clique_fim_quiz | O que a pessoa clicou no fim do quiz, só de leitura, para quem liga saber (18.4, com 15.16; #114; `planta-do-banco`). Entra quando o quiz, o banco e o garçom passarem a gravar o clique (etapas 32 a 34) | Banco | Não | Sim, ligado à pessoa |
| estagio | O estágio atual, da lista fechada; o SDR escolhe o próximo | Banco traz o atual; SDR muda | Sim, só com valor da lista e só para a frente | Sim, ligado à pessoa |
| estado | O estado atual, da lista fechada | Banco traz o atual; SDR muda | Sim, só com valor da lista | Sim, ligado à pessoa |
| data_volta | A data de volta ao contato | Banco traz a atual; SDR muda | Sim; obrigatória quando o estado é stand-by | Sim, ligada à pessoa |
| canal | Por onde foi o contato que o SDR acaba de fazer: telefone ou whatsapp | SDR | Sim, a cada contato | Não sozinho; ligado à pessoa, sim |
| contato_em | Data e hora desse contato | SDR | Sim, a cada contato | Não sozinho; ligado à pessoa, sim |
| reuniao_em | Data e hora da Call de Direcionamento marcada (ficha-de-fatos#nome-call-de-venda) | SDR | Sim, ao marcar | Sim, ligada à pessoa |
| produto | O que foi vendido: iasv ou essencial, lista fechada (5.3; #114) | SDR, ao marcar venda | Sim, só com valor da lista | Sim, ligado à pessoa |
| qualificado | sim ou não, pelo critério de qualificado (ficha-de-fatos#criterio-de-qualificacao; #132), como a página do quiz gravou no fim do quiz; vazio nas linhas de fim de quiz de antes de 18/11/2026, que não têm a marca. É a coluna 21, no fim, depois das do SDR, para as colunas que ele já usa não mudarem de lugar (#134) | Banco | Não | Sim, ligado à pessoa |

**A fila é a primeira aba** da planilha (o nome dela na planilha é `fila`), com 21 colunas desde a #134. A segunda é a aba respostas (abaixo).

**Quem entra** (#134): todo lead que termina o quiz e aceitou o WhatsApp, qualificado ou não, de qualquer faixa e de qualquer origem, desde 03/12/2026, 12h40 UTC; antes dessa hora, só as faixas A e B, como era. Entra o primeiro fim de quiz da pessoa, e a linha não muda depois, mesmo se ela refizer o quiz (21.5; resposta do Otávio, 05/12/2026). Os leads de teste entram, marcados como teste no aviso. Quem não aceitou o WhatsApp no quiz fica fora (21.4).

**Aviso no WhatsApp** (#134): a cada lead novo na fila, a equipe recebe uma mensagem, com "Qualificado: sim" ou "Qualificado: não" na primeira linha; os leads recuperados de uma vez vão numa mensagem só, com o total. Como funciona, o número que manda e onde mora a chave estão em entregas/planilha-sdr-funil-01/README.md e em conexoes.md.

**O que não tem coluna, de propósito.**

- **Texto livre** (anotações, motivo da perda): nada de texto livre na planilha inteira, porque pode trazer dado pessoal que não precisa estar ali; um motivo da perda, se for útil, entra como lista fechada nova (6.5, com 15.7; #114; `planta-do-banco`, "Outros campos do evento").
- **Origem do lead (UTM), entrega e versão:** os eventos do SDR levam esses valores pelo banco (`planta-do-banco`, "Etiquetas obrigatórias"), sem o SDR ver nem mexer.

**Quem retirou o consentimento** não entra na planilha (`planta-do-banco`, "O que sai do banco"). Quem retira depois de entrar continua na aba até o Otávio apagar a linha à mão, quando registrar a retirada; o caminho automático entra junto com a volta do status (21.10; #114). **Quem aceitou a caixa única** pode ser contatado por WhatsApp, por ligação no número do WhatsApp e por e-mail (#105); ver `funil-01-roteiros-sdr`, "Antes de qualquer contato".

---

## Aba respostas

**Proposta** (versão 3; os nomes das colunas são escolha provisória, log.md, entrada de 15/11/2026). A segunda aba da planilha, `respostas`: as respostas completas do quiz de cada lead da fila, para quem liga conhecer a empresa antes do contato sem abrir o banco. Uma linha por lead, para **as mesmas pessoas da fila** (desde a #134, todos os que entram na fila, qualificados ou não; até ela, as faixas A e B; sempre com o aceite do WhatsApp e sem consentimento retirado), na mesma rodada em que a linha entra na fila. As respostas são as do **primeiro** fim de quiz da pessoa que entra na fila (até a #134, nas faixas A ou B), o mesmo que dá a nota e o entrou_em da fila; quem refaz o quiz não muda a linha (21.5). Tudo vem do banco; **o SDR não edita nada** nesta aba, e nada dela volta para o banco.

| Coluna | O que guarda | Pergunta do quiz (`quiz-01-pagina`) |
|---|---|---|
| id_pessoa | O mesmo código da fila, que liga as duas abas | (do banco) |
| nome | O mesmo nome da fila | (do banco) |
| entrou_em | A mesma data e hora da fila | (do banco) |
| lead_score_faixa | a, b, c ou eliminatorio, como na fila | (do banco) |
| lead_score_nota | A nota, como na fila | (do banco) |
| ramo | O ramo da empresa | Em que ramo sua empresa atua? |
| faturamento | O faturamento por mês | Quanto a empresa fatura por mês, em média? |
| vendedores | Quantos vendedores conduzem a conversa de venda | Quantos vendedores conduzem conversas de venda com clientes? |
| quem marca a conversa | Se quem marca é quem vende | Quem marca as conversas de venda é a mesma pessoa que vende? |
| valor médio da venda | O valor, como número (R$ 15.000 vira 15000) | Qual o valor médio de uma venda? |
| origem dos leads | As origens marcadas, separadas por "; " | De onde vêm os seus leads? |
| CRM | O uso do CRM | Vocês usam um CRM para acompanhar os clientes? |
| cargo | O cargo de quem respondeu | Qual é o seu cargo? |
| lembra dos números | Sim (números) ou Não (chute) | Você lembra, mais ou menos, dos números do seu funil? |
| leads por mês, pré-qualificados, agendados, conversas realizadas, vendas fechadas | Os cinco números do funil, cada um na sua coluna: em quantidade, como número; em porcentagem, como texto com o sinal ("50%"); vazios no modo chute | Os números do funil, linha por linha |
| chute de comparecimento | O chute de quantos agendados vêm para a conversa; vazio no modo números | Se fosse chutar, quantos dos agendados vêm para a conversa de venda? |
| causa · primeiro contato | Em quanto tempo o lead recebe o primeiro contato | Em quanto tempo o lead recebe o primeiro contato? |
| causa · tentativas | Quantas tentativas antes de desistir | Quantas vezes vocês tentam falar com o lead antes de desistir? |
| causa · lead sem contato | Se sobra lead sem contato no fim do dia | No fim do dia, sobra lead sem contato? |
| outras respostas | Qualquer resposta que o quiz venha a mandar e que não tem coluna aqui, como "chave: valor; ..." | (nenhuma hoje) |
| utm_source, utm_medium, utm_campaign, utm_content, utm_term | As etiquetas do link por onde a pessoa chegou, do mesmo fim de quiz (`planta-do-banco`, "Outros campos do evento") | (do banco, desde a planilha v4; #121) |
| fbclid | O código do clique que a Meta põe no endereço do anúncio, do mesmo fim de quiz (`planta-do-banco`) | (do banco, desde a planilha v4; #121) |
| fbp, fbc | Os cookies da Meta, do mesmo fim de quiz (`planta-do-banco`) | (do banco, desde a planilha v4; #121) |
| id_lead | O código do envio do fim do quiz, criado pela página (`planta-do-banco`) | (do banco, desde a planilha v4; #121) |
| id_qualificado | O código do envio de quem é qualificado, só com qualificado sim (`planta-do-banco`) | (do banco, desde a planilha v4; #121) |
| qualificado | sim ou não, como na fila (coluna 21); vazio nos fins de quiz de antes de 18/11/2026 | (do banco, desde a planilha v4; #121) |

**As onze colunas do fim** (de utm_source a qualificado) vêm na ordem acima, depois de "outras respostas", e são as da planilha desde a v4 (18/11/2026, #121; entregas/planilha-sdr-funil-01/README.md). Não são respostas do quiz: são a origem e a marca do mesmo fim de quiz.

**Regras da aba.** O que a pessoa não respondeu fica vazio. Nada de texto livre: as respostas do quiz são opções e números, e "outras respostas" só existe para uma pergunta nova não se perder nem quebrar a planilha (a pergunta nova ganha coluna numa versão seguinte). Os nomes das perguntas do quiz não entram na planilha: o nome curto da coluna basta.

**Dado pessoal.** As respostas, ligadas à pessoa, são dado pessoal (nucleo/regras/seguranca.md, regra 4). Ficam na planilha do SDR pela exceção registrada da regra 4, com o mesmo acesso da fila; ver a pergunta 2 da entrada de 15/11/2026 no log.md sobre a exceção e a política de privacidade, que hoje diz que quem liga vê "só o necessário" (`politica-de-privacidade`, item 5).

---

## Lista fechada de status

Exatamente a de `funil-01`, "Status do SDR", com os nomes do método (`metodo`, "As seis regras"). Valor fora da lista não entra na planilha nem no banco. No banco, os valores vão sem acento (`planta-do-banco`, "Nomes").

**Estágio** (só avança):

| Na planilha | No banco | Quando, no funil-01 (5.2; #114; `funil-01`) |
|---|---|---|
| captado | captado | Terminou o quiz e deixou o contato |
| pré-qualificado | pre-qualificado | Passou pela porta: faixa A, ou faixa B depois da confirmação do SDR |
| agendado | agendado | Call de Direcionamento marcada |
| realizado | realizado | A Call de Direcionamento aconteceu |
| venda | venda | Comprou |

**Estado** (situação do contato):

| Na planilha | No banco | O que significa (`funil-01`; 5.2 e 5.3; #114) |
|---|---|---|
| conversando | conversando | Há conversa em curso com o lead |
| tentativa | tentativa | O SDR tenta contato e ainda não teve resposta |
| abandonado | abandonado | Sumiu depois de esgotadas as tentativas (número do funil-01 não escrito: ver `funil-01-roteiros-sdr`, "Tentativas até o abandono") |
| stand-by | stand-by | Pausado, sempre com data_volta |
| perdido | perdido | Só quem disse não: "perdido é quem falou não" (`metodo`) |
| nutrição | nutricao | Fora da fila do SDR. Na planilha, para a faixa B que cai num eliminatório na confirmação (15.11). Até a #134, eliminatórios e faixa C não entravam na planilha (5.3; #114); desde a #134, entram todos, e o SDR chama todos (Ordem da fila) |

**Regras da lista** (`metodo`; `funil-01`):

- Estágio e estado são colunas separadas.
- O estágio nunca volta. A planilha recusa um estágio anterior ao atual.
- Stand-by sem data_volta não entra.
- Perdido só com o não dito pelo lead. Silêncio não é não: silêncio esgotado é abandonado.
- Ao fim do relógio, nenhum lead pode estar em conversando ou em tentativa. O relógio do funil-01 não está escrito (`funil-01`; 5.2).

**O que o método não nomeava** (5.3; #114; `funil-01`): nutrição entra na lista de estados (acima); quem faltou à Call de Direcionamento continua em agendado, com estado tentativa, até remarcar, ser abandonado ou dizer não; o produto vendido é a coluna produto. A lista fechada do estado (nutricao) e a coluna produto entram no programa da planilha e no banco nas etapas 32 a 34; até lá, a planilha do protótipo não oferece esses valores.

**Quem marca pré-qualificado na faixa A:** o lead chega à planilha como captado, e quem liga marca a passagem nas duas faixas, para toda mudança de status seguir o mesmo caminho; a meta de pré-qualificação mede o mesmo nas duas faixas (5.2, com 15.5; #114).

---

## Ordem da fila

**O SDR chama todos os leads da planilha, começando pelos qualificados** (resposta do Otávio, 05/12/2026; #134). A nota ordena dentro de cada grupo (`lead-score`, "Para que serve" e "Faixas").

1. **Primeiro os qualificados** (qualificado = sim): a faixa A no prazo dela, depois a B no prazo dela (`lead-score`, "Faixas"), depois a C e o eliminatório só pelo valor médio, que seguem o caminho da B (#132). As linhas de antes de 18/11/2026, com a coluna vazia, são todas das faixas A ou B, as únicas que entravam, e ficam neste grupo.
2. **Depois quem não é qualificado** (qualificado = não): **primeiro quem disse "Sim" na conversa** (clique_fim_quiz = quero-conversa), **depois pela nota, maior primeiro** (resposta do Otávio, 05/12/2026). Quem disse "Sim, eu quero" leu no quiz que alguém do time chama no WhatsApp. **Não marca a Call de Direcionamento com o Júnior; o time conversa com ele pelo WhatsApp** (decisão do Otávio, 05/12/2026), com a fala de `funil-01-roteiros-sdr`, "Quem não é qualificado". O clique que chega depois da busca da planilha fica fora da coluna (a linha não é reescrita; resposta do Otávio, 05/12/2026): esse lead vai pela nota.
3. **Dentro do grupo dos qualificados, nota maior primeiro** (15.6; #114); no de quem não é qualificado, depois de quem disse "Sim" (item 2).
4. **Empate de nota: quem entrou antes primeiro**, por entrou_em (15.6; #114).
5. **Lead em stand-by** volta à fila no dia de data_volta, na posição do grupo e da nota dele (15.6; #114).
6. **Saem da fila** os leads em abandonado, perdido, nutrição, os que chegaram a agendado (passam a ser acompanhados pela data de reuniao_em) e quem retirou o consentimento.

Até a #134, eliminatórios e faixa C não entravam na fila; até a #132, quem clicou "Tenho interesse" do lado do critério do Júnior (conflito-16) ficava bloqueado para entrega. Com a #132, o conflito-16 foi resolvido pelo lado do Júnior, e com a #134 todos entram.

A faixa e a nota nunca aparecem para o lead (`quiz-01-copy`, seção 10).

---

## O que volta para o banco

Só eventos dos tipos do SDR, com valores da lista fechada, pela chave que só grava esses eventos, com o seu papel, numa versão nova do banco (`planta-do-banco`, "Quem grava e quem lê"; 6.6; #114). A volta do status ainda não existe (log.md, Pendências). Valor fora da lista não entra. Cada evento é uma linha nova; nada é apagado nem reescrito, e uma correção é um evento novo (`planta-do-banco`, "Gaveta eventos"). A chave da volta do status não é a da porta pública do garçom nem a CHAVE_PLANILHA da leitura (`funil-01`, passo 5; `planta-do-banco`).

| O que o SDR faz na planilha | Evento que volta (`planta-do-banco`) | Campos |
|---|---|---|
| Registra um contato (preenche canal e contato_em) | contato_sdr | canal, ocorrido_em, estado |
| Muda o estágio, o estado ou a data_volta | mudanca_status | estagio, estado, data_volta, ocorrido_em |
| Marca a Call de Direcionamento (reuniao_em e estágio agendado) | reuniao_marcada | reuniao_em, estagio agendado |
| Marca o estágio realizado | reuniao_realizada | estagio realizado |
| Marca o estágio venda e o produto | venda | estagio venda, produto (5.3) |
| Marca o estado perdido | perda | estado perdido, sem motivo |

As ligações entre o que o SDR faz e cada tipo (reuniao_marcada leva agendado, reuniao_realizada leva realizado, venda e perda como tipos próprios) são as de 6.5 em `planta-do-banco`, aceitas em 09/11/2026 (#114).

Cada evento leva também id_pessoa, gravado_por = volta-do-status e as etiquetas que o banco já tem da pessoa (funil, entrega e versão do quiz respondido, origem da primeira visita), sem o SDR digitar nada (`planta-do-banco`; 6.4; #114).

**Não volta para o banco:** nada das colunas que vêm do banco (o SDR não as edita), nenhum texto livre, e nada fora da lista fechada.

---

## Exemplo fictício

**Fictício.** Duas linhas inventadas, só para mostrar a forma. Nenhuma pessoa, empresa, telefone ou e-mail real.

| Coluna | Linha 1 (fictícia) | Linha 2 (fictícia) |
|---|---|---|
| id_pessoa | pessoa-exemplo-0001 | pessoa-exemplo-0002 |
| nome | Maria Exemplo | João Exemplo |
| telefone | +55 00 00000-0000 | +55 00 00000-0000 |
| email | maria@example.com | joao@example.com |
| empresa | Empresa Exemplo Ltda. | Outra Exemplo Ltda. |
| consentimento_whatsapp | sim | sim |
| consentimento_email | sim | sim |
| lead_score_faixa | a | b |
| lead_score_nota | 96 (a do exemplo de conferência de `lead-score`) | 55 (fictícia) |
| respostas_a_confirmar | (respostas fictícias) | (respostas fictícias) |
| entrou_em | 2026-11-20 14:32 | 2026-11-20 15:10 |
| tentativas_feitas | 1 | 0 |
| clique_fim_quiz | quero-conversa (fictício; lista proposta) | agora-nao (fictício; lista proposta) |
| estagio | agendado | captado |
| estado | conversando | vazio |
| data_volta | vazio | vazio |
| canal | telefone | vazio |
| contato_em | 2026-11-20 15:01 | vazio |
| reuniao_em | 2026-11-25 10:00 | vazio |
| produto | vazio (sem venda) | vazio (sem venda) |
| qualificado | sim | sim |

---

## Pendências que tocam a planilha

| O que falta | Quem decide | Onde |
|---|---|---|
| Destino dos contatos: Triad CRM ou banco e planilha | O Júnior e o Euclides | conflito-17; #90; 15.2 |
| Apagar a planilha de teste antes do primeiro lead de verdade | O Otávio | #102; log.md, Pendências |
| Quem é o SDR | Não registrado | ficha-de-fatos#quem-agenda |
| A nota que ordena dentro de cada grupo (o lead score) | O Júnior e o Euclides | #98 |
| Prazo do relógio do funil-01 | Calibrado depois das primeiras safras | 5.2 |
| Número de tentativas até o abandono | O Júnior confirma o da operação dele | 5.3; ficha-de-fatos#tentativas-ate-abandonado |
| Programa da planilha com nutricao, produto, clique_fim_quiz e as duas respostas do histórico | O Otávio aprova; etapas 32 a 34 | 5.3; 15.4; 18.4 |
| Volta do status e retirada automática de quem retira o consentimento | O Otávio | 21.10; log.md, Pendências |
| Aprovação deste documento | O Júnior e o Euclides, com o item 1 da pauta (o Otávio aprovou em 09/11/2026) | 15.1; #111 |

---

## Fontes

- funis/funil-01/funil.md (v3): "Caminho do dado", "Porta de qualificação", "Status do SDR".
- Otávio, 04 e 05/12/2026: #132 e #134 (base/decisoes.md v21); prompts/28-cascata-nos-documentos-do-funil.md (v5); prompts/27-todos-os-leads-na-planilha-resposta.md, parte 2, pergunta 3 (a proposta desta v4), e as respostas dele (prompts/27-todos-os-leads-na-planilha-respostas-do-otavio.md); entregas/planilha-sdr-funil-01/README.md (v7: a coluna 21, o aviso e quem entra).
- base/lead-score.md (v9; até a v3 deste documento, v3): "Para que serve", "Eliminatórios", "Faixas", "Exemplo de conferência".
- dados/planta/planta.md (v4): "Quem grava e quem lê", "Gaveta eventos", "O que sai do banco".
- base/metodo.md (v4), "As seis regras" e "Detalhes das regras de estado"; base/ficha-de-fatos.md (v4), quem-agenda, nome-call-de-venda; base/decisoes.md (v5), #67, #90, #95, #98, #100, #104, #105, #111, #114; base/lacunas.md (v6), conflito-16, conflito-17; base/provas-e-conformidade.md (v4), "LGPD"; GLOSSARY.md (v4), verbetes Estado e Funil-01.
- entregas/quizzes/quiz-01/copy.md (v2), seção 10; nucleo/regras/seguranca.md (v3), regra 4; conexoes.md.
- entregas/quizzes/quiz-01/pagina/index.html (`quiz-01-pagina` v8): as perguntas e o pacote do fim do quiz (respostasDoQuiz), para a aba respostas (v3).
- prompts/11-decisoes-de-09-11.md; prompts/11-respostas.md.
- prompts/05-fila-perguntas.md, 5.2 a 5.4 e 6.4 a 6.6; prompts/06-para-o-otavio.md; prompts/07-fila-da-noite.md, "Etapa 15".
