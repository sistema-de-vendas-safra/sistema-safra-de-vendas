---
id: quiz-01-pagina
versao: 21
status: rascunho
aprovado_por:
  otavio: pendente
  junior: pendente
  euclides: pendente
depende_de:
  - id: quiz-01-copy
    versao: 7
  - id: quiz-01-briefing
    versao: 5
  - id: lead-score
    versao: 7
  - id: ficha-de-fatos
    versao: 13
  - id: planta-do-banco
    versao: 8
  - id: funil-01
    versao: 5
  - id: lacunas
    versao: 13
  - id: garcom
    versao: 9
  - id: decisoes
    versao: 25
  - id: landing-page-02
    versao: 11
  - id: politica-de-privacidade
    versao: 12
  - id: aviso-de-cookies
    versao: 5
desatualizado: true
---

# Quiz-01 · página

**Versão 21 (07/12/2026, pedido 30, decisão do Otávio #140): a visita com a marca do clique.** Ao abrir, o quiz passa a mandar o evento de visita ao garçom (POST /api/evento), antes do início do quiz: até a v20, o quiz mandava só o início, e a visita era só da landing. A visita vai com as mesmas etiquetas do início (quiz-01, versão 3), a mesma sessão e as cinco utm, e com o fbclid do endereço (o código do clique da Meta, como veio, se estiver no formato: letras, números, hífen e sublinhado, até 500; fora dele, ou sem ele, a visita vai sem o campo). O garçom v9 troca o código por uma marca feita com uma chave secreta antes de gravar (entregas/garcom/README.md, v9): no banco, a visita guarda só a marca, e o painel conta as visualizações de página pelas marcas diferentes. O início do quiz e o clique no fim continuam sem fbclid; o fim do quiz continua com o código inteiro, só para o envio do servidor (#121). Nada muda na tela, no dataLayer nem no pacote do fim. `versao_entrega` continua 3 (a b): a hora da publicação separa os dados de antes e de depois (#139; pergunta da resposta do pedido 30). Um efeito: quem abre o quiz direto, sem passar pela landing, passa a ter visita, e a primeira_visita_em do fim do quiz (migração 003) deixa de ficar vazia para essa pessoa. Teste: nucleo/ferramentas/prints/testar-quiz-01.js, com a visita conferida em cada largura (a primeira a sair, com as etiquetas, a sessão e as utm do início, sem fbclid quando o endereço não tem) e a seção nova 12b, em 375 (com o fbclid no endereço, só a visita o leva; o início e o clique, não; o fim, com o código inteiro; e um fbclid fora do formato não vai), rodado inteiro em 07/12/2026 numa máquina Linux na nuvem: **990 conferências, todas certas** (eram 980; 10 novas: a visita conferida em cada uma das três larguras e as 7 da seção 12b). Os prints da pasta prints/ não foram regravados. Ponta a ponta, o ensaio v23. Publicação pelo roteiro entregas/prototipo-funil-01/APLICAR-30.md, depois da migração 008 e da chave do garçom.

**Ainda na versão 20 (07/12/2026, pedido 29, respostas do Otávio: #137, #138 e #139).** Duas mudanças, ainda na b (no banco, versão 3; as respostas, como vieram, em prompts/29-quiz-versao-b-respostas-do-otavio.md). (1) **O nome novo da Análise** (#137: "Análise Estratégica do Funil" passa a ser o nome da Análise em tudo). O fato `analise_nome_publico` ganha o valor da ficha-de-fatos v13, e o selo da capa volta a ser o fato (de 06/12 a 07/12, era o mesmo texto escrito à mão). Com isso, o título da aba, o selo, o relatório de exemplo da capa, o painel do diagnóstico ao lado das perguntas, o relatório do fim, o passo do cabeçalho no relatório e a tela de erro dizem "Análise Estratégica do Funil". O nome de antes, "Análise Estratégica do Sistema de Vendas", fica só no comentário do fato, como histórico. Nenhum botão mudou de tamanho, e o título do cabeçalho ficou (resposta 9). (2) **A mesma jornada para todos** (#138: a jornada de quem não se qualificou passa a ser idêntica à do qualificado; substitui a decisão de 05/12/2026, a opção b da v19). Quem não se qualificou vê na conversa a pergunta do qualificado, "Quer uma conversa gratuita comigo? Eu te apresento um plano de ação de 90 dias para aumentar a eficácia do sistema de vendas da sua empresa.", e, depois do "Sim, eu quero", a mesma resposta, "Fechou, [nome]. Em alguns minutos alguém do meu time chama você no WhatsApp para marcar." O critério do fim (#132) continua decidindo só o que não aparece na tela: o qualificado e o id_qualificado do pacote, o quiz_qualificado do dataLayer (e, pelo GTM, o LeadQualificado da Meta), a coluna "qualificado" da planilha do SDR e o aviso no WhatsApp; a coluna fica para a prioridade e para as contas. Os relatórios de não qualificado abertos pelo painel "Telas", só para revisão, ainda terminam com o "Tenho interesse" (pergunta 22 da parte 2 da resposta do pedido 29). O bônus (fato `analise_bonus`) passa a decidido (#136; o Júnior confirmou, #139); o texto na tela não muda. Perguntas, pontuação, cálculo, relatórios, a frase do aceite, a caixa de aceite do contato e o pacote continuam iguais. Teste: nucleo/ferramentas/prints/testar-quiz-01.js, com o nome novo no título da aba, no selo e no relatório de exemplo da capa (e o nome de antes em nenhum lugar do texto visível), no relatório do fim, e a conversa de quem não se qualificou com o texto do qualificado (e nenhum pedaço da opção b), rodado inteiro em 07/12/2026 numa máquina Linux na nuvem: **980 conferências, todas certas** (eram 971; 9 novas, cada uma nas três larguras: o nome na capa, o nome no relatório do fim e nenhum texto da opção b na conversa de quem não se qualificou), em 12 minutos. A primeira rodada pegou 2 falhas do próprio teste, em 375 e 360: a conferência do relatório do fim lia o texto da página inteira, com o programa junto, e achava o nome de antes no comentário do fato; passou a ler só o texto visível, sem mudança na página. Os prints da pasta prints/ não foram regravados. Ponta a ponta, o ensaio v22.

**Versão 20 (06/12/2026, pedido 29, decisões do Otávio #135 e #136): a versão b.** No mesmo endereço /analise/; no banco, versão 3 (`versao_entrega` 3 no início do quiz, no fim, no clique e nas etapas); nos registros e no painel, b (entregas/registro-de-versoes/). Duas mudanças na capa: (1) **o consentimento no clique.** O aviso de cookies sai (o bloco da medição, entregas/prototipo-funil-01/medicao.mjs v27, não tem mais aviso nem link "Cookies"). Embaixo de cada um dos três "Fazer a Análise" da capa (o do cabeçalho, o da página e o botão fixo do rodapé no celular), em letra pequena, a frase do bloco consentimento de entregas/documentos/aviso-de-cookies.md (v5), "Ao clicar, você aceita a nossa Política de Privacidade.", com "Política de Privacidade" como link para /politica-de-privacidade/, numa aba nova (FRASE_ACEITE). A frase fica numa linha só, no máximo da largura do botão de cima (Otávio, 06/12/2026, pedido 29: "O texto deve ocupar no máximo a largura do botão em uma linha."): ela ganha a largura do botão, centrada, e, se não couber, a letra diminui até caber (caberFrase, refeita quando o botão muda de largura). A frase não tem transição: com o movimento reduzido, a página dá 0,001 s de transição a tudo, e a letra trocada virava animação, medida ainda no tamanho antigo (o teste pegou: a letra do cabeçalho ficava em 11 px ou caía a 4,5 px; agora confere também que a letra só diminui o que precisa). Sem a transição, a conferência do foco do teclado mostrou o contorno de verdade: no cabeçalho, com o zoom de 375 e 360, os 2 px da página viram 1 pixel de tela (sempre foi assim; o teste lia o contorno no meio da transição, nos 3 px iniciais); o teste passou a medir o contorno à vista, pelo menos 1 px. Por isso, a letra muda com o botão: no cabeçalho, 7,5 px (no celular, com o zoom do cabeçalho, uns 6,7 px à vista em 375); sob o botão da página, 12 px no celular e 9,5 px no computador; no botão fixo do celular, 11,5 px (pergunta 9 da resposta do pedido 29). **A nota da capa saiu** (Otávio, 06/12/2026: "Elimine esse texto. Toda distração mata a conversão."): "Suas respostas servem só para montar o seu diagnóstico e para a nossa equipe falar com você. Como a gente cuida dos seus dados: política de privacidade.", com o estilo dela; o link da política da tela do contato continua. Os três botões levam a marca `data-aceite`: o clique guarda "aceito" e só então carrega o Google Tag Manager, como o "Aceitar" fazia, e leva à primeira pergunta como antes. Não há recusa. O botão invisível sobre o relatório de exemplo também leva à primeira pergunta e não é aceite (sem a marca e sem a frase; pergunta 1 da resposta do pedido 29). A etapa `cookies` da medição vai ao banco uma vez por visita, com "aceitou", no primeiro clique num botão marcado (não há mais "recusou"). No celular, a capa ganha um espaço de 116 px no fim (mais a área segura do aparelho), porque o botão fixo, com a frase, ficou mais alto: no fim da capa, nada fica embaixo dele; a marca de protótipo sobe de 84 para 104 px. (2) **o texto da capa** (#136; quarta mensagem do pedido 29): o selo acima da headline passa a "Análise Estratégica do Funil", em texto (até a a, o selo mostrava o nome da Análise, ficha-de-fatos#analise-nome-publico, que continua no título da aba e no relatório de exemplo; pergunta 16 da resposta do pedido 29); a headline, "Recupere o dinheiro escondido nos leads que ficaram para trás", em três linhas no computador ("Recupere o dinheiro", "escondido nos leads", "que ficaram para trás"; a mais longa com 21 letras, como antes, para o tamanho da letra não mudar); a sub-headline, "Responda algumas perguntas sobre o seu funil de vendas e veja, etapa por etapa, o que fazer a partir de hoje para vender mais, sem investir um único real em anúncios.", sem negrito (o texto veio sem); e, logo acima do botão da página, "Bônus Gratuito: Plano de Ação de 90 dias", com "Bônus Gratuito:" em negrito e o nome do plano pelo fato `analise_bonus` (ficha-de-fatos#analise-bonus, pendente do Júnior, vale para o protótipo). A linha "8 minutos" e "Sempre gratuita" fica, entre a sub-headline e o bônus. Medido antes de aplicar, como o pedido manda: em 375 × 812, o botão da página termina a 625 px do alto e a frase do aceite a 651 (sobram 161 px); em 375 × 667, a 616 e a 642 (sobram 25); em 360 × 640, a 607 e a 633 (sobram 7). A headline não vira mais a versão c. Perguntas, pontuação, cálculo, relatórios, a caixa de aceite do contato, o critério de qualificado (#132), a conversa (#134) e o pacote continuam iguais. Teste: nucleo/ferramentas/prints/testar-quiz-01.js, com a seção nova da medição (M1 a M6, nas três larguras: sem aviso e nada carregado antes do clique; os três botões marcados e a frase embaixo de cada um, na tela, sem nada por cima, numa linha só e no máximo da largura do botão; a nota da capa fora; o link da frase, na página e no cabeçalho, abrindo a política numa aba nova sem aceite; o clique carregando só o gtm.js, com a página limpa; o caminho todo pelo cabeçalho; o teclado; e uma escolha "recusado" de antes trocada no clique) e a versão 3 conferida no início e no fim. Rodado inteiro em 06/12/2026 numa máquina Linux na nuvem: **971 conferências, todas certas** (as 955 da primeira rodada do pedido 29; 5 do texto da capa da #136: o texto nas três larguras e, em 375 e 360, a capa na primeira tela com o botão à vista; e 11 do ajuste dos prints: a linha só e a largura de cada frase, com a letra que só diminui o que precisa, e a nota da capa fora). O servidorzinho do teste passou a servir uma página mínima em /politica-de-privacidade/: com o 404 vazio, o Chromium do playwright-core 1.49 mostra a página de erro dele e o endereço da aba vira chrome-error://, e a conferência do link falhava nas três larguras sem erro na página. **Os prints da pasta prints/ não foram regravados** (as letras saem diferentes nesta máquina, como nos pedidos 25 a 27), e os dois do aviso (aviso-375.png e aviso-1440.png) saem, porque o aviso não existe mais; os prints da capa em 375, com a frase, estão na resposta do pedido 29. Ponta a ponta, o ensaio v21. Publicação pelo roteiro entregas/prototipo-funil-01/APLICAR-29.md, depois da linha (quiz-01, 3) no catálogo do banco.

**Versão 19 (05/12/2026, pedido 27, decisão do Otávio #134).** A conversa gratuita aparece para todo mundo que termina as respostas, e não só para o qualificado com alguma etapa do funil abaixo da meta: depois do "montando", todos vão para a tela `conversa`, também quem tem o funil saudável e quem não se qualificou. O qualificado vê o texto de hoje, letra por letra. Quem não se qualificou vê a pergunta "Quer conversar com o meu time sobre o seu diagnóstico? É gratuito, e a gente olha com você por onde começar com o que você já tem." e, depois do "Sim, eu quero", a resposta "Fechou, [nome]. Alguém do meu time chama você no WhatsApp.", sem prazo (resposta do Otávio ao pedido 27, opção b; prompts/27-todos-os-leads-na-planilha-respostas-do-otavio.md). A fala de antes da pergunta, as duas opções, a resposta do "Agora não", o botão "Ver meu diagnóstico" e os cliques (quero-conversa e agora-nao, pelo interesse_pos_relatorio, uma vez cada, só depois do fim gravado e só com o aceite) são os de hoje. O botão abre o relatório de cada um (relatorioDoFim: relatorio, relatorio-nao, relatorio-saudavel ou relatorio-saudavel-nao), que termina só com o convite do WhatsApp, como depois da conversa desde a v16; o "Tenho interesse" e o "Agora não" do relatório do não qualificado ficam só no painel "Telas", para revisão. **dataLayer:** a conversa volta ao quiz_etapa, com etapa_id conversa e a ordem 17 (ETAPA_NO_DATALAYER só troca numeros e chute por valores); como agora aparece para todo mundo, ela não diz mais nada da pessoa. No banco, nada muda. Perguntas, pontuação, cálculo, relatórios, aceite, critério de qualificação (#132), pacote e versao_entrega (2) continuam iguais. Teste: nucleo/ferramentas/prints/testar-quiz-01.js, com a conversa do não qualificado (as duas falas novas, o clique depois do fim gravado e o relatório só com o WhatsApp), o funil saudável pela conversa, o "Tenho interesse" pelo painel e a etapa 17 no dataLayer, rodado inteiro em 05/12/2026 numa máquina Linux na nuvem: **984 de 984** (eram 960); a primeira rodada deu 981 de 984, com 3 falhas do próprio teste (a mesma conferência nas três larguras, que reconhecia o relatório do qualificado pelo título, que os dois relatórios têm; passou a olhar o endereço da tela), corrigidas no teste, sem mudança na página. Ponta a ponta, o ensaio v20, com os dois leads de teste do pedido 27. Publicação junto com o pedido 26, pelo roteiro entregas/prototipo-funil-01/APLICAR-27.md.

**Versão 18 (04/12/2026, pedido 26, decisão do Otávio #132).** Muda só quem a página chama de qualificado. Qualificado passa a ser quem fatura a partir de R$ 50 mil por mês (as quatro opções de cima da pergunta do faturamento) e tem pelo menos um vendedor (qualquer opção menos "Nenhum por enquanto"): `CRITERIO_DO_FIM = 'junior'`, o lado 1 do conflito-16, que já existia na página. O lead score continua calculado e no pacote (lead_score_nota e lead_score_faixa), só não decide mais. Passam a ser qualificados também a faixa c e o eliminatório só pelo valor médio; ninguém deixa de ser. Seguem a regra nova, sem mudança de código: o qualificado e o id_qualificado do pacote, o aviso quiz_qualificado ao dataLayer (e, pelo GTM, o LeadQualificado da Meta), a tela do fim (a conversa gratuita) e o que vai ao Triad CRM. A nota do "Tenho interesse" fica fixa na frase de antes ("Anotado. Seu interesse fica registrado com o seu diagnóstico."), para nenhum texto de tela mudar (pedido 26, pergunta 2). Perguntas, pontuação, relatório, textos das telas, aceite, medição por etapa e versao_entrega (2) continuam iguais. Os fins de quiz de antes não são recalculados: a quebra é a hora da publicação, no log.md. A entrada na planilha do SDR segue o qualificado com a migração 007 e o Codigo.gs v6, que vão ao ar antes desta página (APLICAR-26). Teste: nucleo/ferramentas/prints/testar-quiz-01.js, com a faixa c e o valor médio baixo indo para a conversa e o eliminatório pelo faturamento indo para o relatório, rodado inteiro em 04/12/2026 numa máquina Linux na nuvem: **960 de 960** (eram 942). Ponta a ponta, o ensaio v19, com os dois leads de teste do pedido. **Os prints não foram regravados** (as letras saem diferentes nesta máquina, como no pedido 25): o resultado-faixa-c ainda mostra o relatório de não qualificado da v17; a faixa c agora vai para a conversa (pergunta 8 da resposta do pedido 26).

**Versão 17 (04/12/2026, pedido 25 e o adendo do Google Analytics).** A página passa a contar, no nosso banco, até onde cada pessoa chega no quiz, com ou sem o aceite dos cookies. Nada muda para quem responde: o fluxo, as perguntas, a pontuação, o relatório, o aceite, os eventos de antes (inicio_quiz, fim_quiz, interesse_pos_relatorio) e os avisos de antes ao dataLayer (quiz_iniciado, quiz_enviado, quiz_qualificado) continuam iguais; versao_entrega continua 2. (1) **Etapa vista:** cada tela do quiz, da primeira pergunta ao relatório, vai ao garçom v8 (POST /api/medicao) na primeira vez que aparece na sessão, com só a sessão, o identificador fixo da etapa, a ordem, os segundos desde a abertura (no relógio da página, o mesmo da proteção) e as cinco utm que o inicio_quiz leva. Voltar uma tela (o lápis de corrigir) não manda de novo. A lista das 19 etapas, com a ordem e o identificador, está em dados/banco/README.md, "As etapas do quiz"; os cinco relatórios são a etapa `relatorio`, a abertura é o inicio_quiz (ordem 0) e a tela de erro não conta. A tela aberta pelo painel "Telas" ou pelo endereço, só na revisão, também não conta. (2) **Barreira do contato:** o botão "Ver meu diagnóstico" fica desligado até nome, e-mail e WhatsApp estarem válidos; cada toque ou clique nele desligado é uma tentativa barrada, e cada campo que barrou vai ao banco com o motivo (nome: vazio ou curto; email: vazio ou formato; telefone: vazio, incompleto ou formato), nunca o valor. O botão desligado não dispara click, mas o pointerup (e, no toque, o touchend) chega à página; o mesmo toque conta uma vez. Até 30 por sessão vão ao banco. (3) **Cookies:** a primeira escolha da sessão no aviso (aceitou ou recusou) vai ao banco, uma vez. Quem já escolheu numa visita anterior não vê o aviso e fica sem escolha registrada. (4) **dataLayer** (adendo): no mesmo momento da etapa, `{event: "quiz_etapa", etapa_id, etapa_ordem, segundos_desde_inicio}`, uma vez por etapa por sessão, com os mesmos valores do banco; a cada campo barrado, `{event: "quiz_barreira", campo, motivo}`. Sempre, com ou sem aceite: quem decide o que sai é o Tag Manager, que só carrega depois do "Aceitar". Nunca a sessão, resposta, nome, e-mail, telefone, empresa ou faturamento; nada de gtag direto. (5) **Equipe:** com o cookie `svs_equipe=1` (quem grava é o Tag Manager), tudo o que vai ao banco leva `equipe: true`; o dataLayer não. (6) **Dispara e esquece:** fetch com keepalive, sem esperar a resposta, falha silenciosa e tudo em try/catch; nada fica guardado no navegador (a marca do "uma vez" fica na memória da aba). Aberta direto do arquivo, nada vai ao banco. (7) **Nenhuma resposta ao Google, nem indireta** (resposta do Otávio, 04/12/2026, antes de publicar; a v17 ainda não tinha ido ao ar): no quiz_etapa, numeros e chute, que dizem a resposta do "lembra", vão como uma etapa só, `valores`, com a ordem 11, uma vez por sessão; a conversa (17), que só aparece para quem se qualifica com alguma etapa do funil abaixo da meta, não vai ao dataLayer (ETAPA_NO_DATALAYER). No banco, nada muda: numeros, chute e conversa continuam. Teste do quiz: a seção v17 de nucleo/ferramentas/prints/testar-quiz-01.js (E1 a E9, 26 conferências novas), rodado inteiro em 04/12/2026 numa máquina Linux na nuvem: **942 de 942** (antes da regra do item 7, 940 de 940). Antes da mudança, a v16 dava 915 de 916: a única falha era do próprio teste ("sobrou: WHATS", porque a v16 trouxe a constante WHATSAPP_DIAGNOSTICO e o teste procurava o pedaço WHATS em qualquer lugar do arquivo); agora ele procura só a palavra inteira WHATS. Ponta a ponta, o ensaio v18. Publicação junto com o garçom v8, pelo roteiro entregas/prototipo-funil-01/APLICAR-25.md, depois da migração 006.

**Versão 16 (03/12/2026, pedido do Junior).** Todo diagnóstico termina com o convite para chamar a equipe da Safra no WhatsApp. Depois da conversa gratuita, o WhatsApp é a única opção de contato no relatório. O link abre em outra aba, com uma mensagem fixa. O registro do clique segue o aceite original e só acontece depois de o quiz ser gravado. As respostas, o cálculo e a versao_entrega 2 continuam iguais.

**Versão 15 (25/11/2026, #130; respostas do Otávio ao pedido 24).** "Botão \"Telas\": esconder no ar." O painel "Telas" (o botão no canto, com a lista das telas) continua na entrega, para revisão, mas some na página que vai ao ar: a montagem (entregas/prototipo-funil-01/montar-site.mjs, v22) põe na página do site a linha `<meta name="safra-revisao" content="desligada">`, e a página, quando a encontra, esconde o painel (fica fora da tela e fora do Tab) e não abre mais a tela que vier no fim do endereço: /analise/#relatorio, #conversa ou #contato abrem na abertura, e recarregar no meio do quiz também volta à abertura. Aberta direto do arquivo ou servida sem a meta (como no teste), tudo fica como antes, com o painel e o endereço abrindo a tela, para revisão. Nenhum texto mudou; versao_entrega continua 2. Os textos da v14 (o relatório de quem não lembra e "Sempre gratuita") foram aprovados pelo Otávio (copy v7), e o nome da Análise, que a página já tirava da ficha de fatos, ficou decidido (#127). O cabeçalho do HTML acompanha as versões novas da base (decisoes 16, ficha-de-fatos 8, lacunas 9), da copy (7), do briefing (5) e da landing-page-02 (8). Teste do quiz: **871 conferências, todas certas** (eram 851): a seção nova "no ar (#130)", nas três larguras, com a meta posta do mesmo jeito que a montagem (conferida contra a linha de montar-site.mjs): o painel escondido e fora do Tab; #relatorio, #relatorio-chute, #conversa e #contato abrindo na abertura; a rodada inteira, do botão da abertura ao relatório pela conversa, com o fim do quiz gravado; e recarregar no relatório voltando à abertura sem reenviar nada; e, sem a meta, o painel e o #relatorio como antes. Os prints não mudam: o painel não aparece em nenhum deles.

**Versão 14 (25/11/2026, #124 e #125; pedido 24, itens 1 a 4).** (1) **Quem não lembra dos números** (respondeu "Não") vê o relatório pelas metas do método (telaRelatorioMetas e hasteMetas): as quatro etapas de cada 100 leads de referência, com as metas de ficha-de-fatos#metas-por-etapa (50% · 50% · 75% · 20%; cerca de 4 vendas de cada 100 leads), ditas como metas e nunca como números dela; nenhum volume, taxa ou valor em reais inventado; da pessoa, só o que ela respondeu: a ficha do topo, os selos das respostas (nenhum selo de taxa), o CRM, o valor médio ("Sai com os seus números.", no lugar do dinheiro na mesa) e a estimativa dela do comparecimento ("Sua estimativa: ..."), com o bloco do comparecimento abaixo da meta só quando ela chutou abaixo de 75%. Na conversa gratuita, o painel mostra o funil das metas, rotulado "metas do método", e o perfil "Sem os seus números", sem perfil inventado. O exemplo CENARIOS.chute saiu. Textos: copy v6, "Relatório de quem não lembra", proposta do mentor. (2) **Sem empresa, o topo diz "sua empresa"**, pelo caminho do quiz e pelo painel "Telas"; "Empresa Exemplo" saiu da página. (3) **A armadilha e o tempo mínimo** (garçom v7): no formulário de contato, um campo "Site" fora da tela, com tabindex -1, autocomplete off e escondido do leitor de tela, que pessoa nenhuma vê nem preenche; o pacote do fim do quiz leva o bloco protecao, com a armadilha (até 200 caracteres) e duracao_s, os segundos entre abrir a página e mandar o contato, medidos com performance.now (que não depende da hora do aparelho). Nada fica guardado no navegador; o garçom tira o bloco antes de gravar. Recusado, a pessoa vê o aviso de falha com "Tentar de novo", como em qualquer falha. (4) **O início do quiz** (/api/evento) leva também utm_medium, utm_content e utm_term, lidas do endereço e saneadas como no fim (migração 004). (5) **A gratuidade da abertura** é "Sempre gratuita" (ficha-de-fatos#analise-gratuidade, #124), no lugar de "Sem custo na promoção de lançamento". versao_entrega continua 2. Teste do quiz: **851 conferências, todas certas** (eram 719): o relatório pelas metas e os três perfis do pedido, com print de cada um (perfil-qualificado, perfil-faixa-c-sem-numeros e perfil-nao-qualificado, em 375 e 1440); "sua empresa" em todos os relatórios, também pelo painel "Telas"; a armadilha vazia, fora da tela e fora do Tab; o bloco protecao com os segundos conferidos contra o relógio do teste; o robô que preenche a armadilha vê o aviso; as utm no início e no fim; "Sempre gratuita". Com quatro erros postos de propósito ("Empresa Exemplo", a promoção, a armadilha no Tab e o início sem utm_content), 48 conferências falharam só em 375 e no começo de 360; o arquivo voltou igual. Prints refeitos todos; relatorio-exemplo passa a mostrar o relatório pelas metas.

**Versão 13 (25/11/2026, pedido do Otávio).** Na abertura, o logo do Safra sai do cabeçalho e, no lugar dele, entra a headline "Você já pagou pelas suas próximas vendas" (copy v5, seção 2), em texto: Geist 600, 22 pixels no computador, 18 até 899 e 16 até 599, na cor do logo (#e5ece7). No computador ela cabe numa linha e o cabeçalho continua com 87 pixels; no celular, quebra em três linhas ao lado do botão (87 a 90 pixels). O botão "Fazer a Análise" do cabeçalho fica, e nas outras telas o cabeçalho do quiz não muda. O código do logo (a constante LOGO_SAFRA e o estilo .logo-safra) saiu, porque só o cabeçalho o usava; ele fica no histórico do Git. versao_entrega continua 2: a página não muda o fim do quiz nem o aceite (regra das etiquetas). Teste do quiz: a conferência do cabeçalho passa a pedir a headline inteira dentro dele e nenhum logo, nas três larguras: **719 de 719**; com a headline trocada de propósito por uma longa, ela falha nas três larguras (e duas conferências de layout junto), e o arquivo voltou igual. Prints novos: abertura-375 e abertura-1440.

**Versão 12 (25/11/2026, #123, pedido 23).** A tela dos cinco números do funil fica só em quantidade (copy v4, 5.2): as cinco linhas com o "nº" fixo, sem o botão "%" e sem a troca de unidade (a de pré-qualificados, que começava em "%", começa em "nº" como as outras). A conta ao vivo fica com "base de todas as contas", "= [n]% de [etapa anterior]" e o aviso "Maior que a etapa anterior. Confere esse número?", que continua só aviso; saem o "≈ [n] [etapa]" e o "Acima de 100%". O botão de seguir só acende com os cinco preenchidos, leads, pré-qualificados, agendados e conversas maiores que zero; vendas pode ser zero (numerosCompletos, a mesma condição que o lead score usa em dinheiroNaMesaInformado). Com o botão apagado, a dica nova aparece perto dele. Saiu o que a porcentagem deixava sem uso (o ramo "%" de volumesDe, de atualizarLivro e de resumoNumeros, e o estilo da troca de unidade). O pacote do fim do quiz mantém o formato: cada linha de respostas.numeros continua com unidade, agora sempre "nº"; o garçom, o banco e a planilha continuam aceitando o "%" das respostas antigas. A tela do chute não muda. versao_entrega continua 2 (log.md, entrada da Etapa 3, pergunta 1: sobe só quando muda o fim do quiz ou o aceite).

**Versão 12, relatório (25/11/2026, #123, pedido 23, parte 23.3).** O relatório e a conversa gratuita saem de uma conta só, funilDaPessoa(): os cinco números e o valor médio que a pessoa informou. Pelo caminho do quiz, todo relatório de quem respondeu "Sim" (o do qualificado aberto por "Ver meu diagnóstico", o do não qualificado e os dois saudáveis) e o perfil do funil no painel da conversa gratuita usam essa conta; nenhum número dos cenários de exemplo (CENARIOS) chega a essa pessoa. O lead score usa a mesma função em dinheiroNaMesaInformado, com a mesma condição e o mesmo valor de antes (as notas não mudam). Sem empresa, o topo fica só com o nome da Análise e o mês; o nome e a ficha (cargo, ramo, faturamento) vêm só das respostas. Casos-limite: vendas zero (a divisão do dinheiro entre as etapas dá a fatia toda às etapas com taxa 0, que é o limite da conta; frase nova para o fechamento zero), funil pequeno sem venda a mais (o valor "R$ 0", sem as fatias, com frase nova) e números fora de ordem (só aviso), sem NaN, Infinity, undefined nem número negativo. Quem respondeu "Não" continua com a conta de exemplo (CENARIOS.chute; o que a pessoa respondeu no chute não entra na conta), e o relatório e o painel dizem com todas as letras que é um exemplo (copy v4, "Relatório de quem não lembra"); os selos e as frases que saem das respostas dela continuam dela, e os que saem das taxas do exemplo não são dados como dela. A causa do agendamento diz o primeiro contato que a pessoa respondeu (copy, 10.2), e não mais "no mesmo dia" fixo. Pelo painel "Telas" ou pelo endereço (#relatorio...), os relatórios continuam com o exemplo, para revisão; o relatório de vitrine da abertura não muda. versao_entrega continua 2.

**Versão 11 (18/11/2026, #122).** O texto de aceite e o rótulo da caixa da copy v3 (M16), que cobrem também a medição dos anúncios da Meta pelo nosso sistema. A frase "Tudo explicado na política de privacidade." continua vindo depois do texto, com o link, como antes. O consentimento_texto gravado no banco passa a ser o texto novo, a frase da política e a caixa nova (conferido no ensaio v14, no banco de mentira). O aviso com a caixa desmarcada não mudou. versao_entrega continua 2 (ver log.md, entrada da Etapa 3, pergunta 1).

**Versão 10 (18/11/2026, #121).** A origem completa, os ids e os avisos ao GTM, sem nada da Meta. (1) A página lê do endereço, uma vez ao abrir, as cinco utm e o fbclid: utm_source na lista (agora com meta-ads) e utm_campaign em funil-01, como antes; utm_medium, utm_content e utm_term saneadas (minúsculas, letras, números, hífen e sublinhado, até 100; fora disso, vazio); fbclid como veio, se tiver só letras, números, hífen e sublinhado, até 500. Nada fica guardado no navegador. (2) No envio, o pacote do fim do quiz leva esses campos e mais id_lead (lead-<milissegundos>-<sorte>), qualificado (o resultado de qualificadoFim(), a mesma regra que decide o fim do quiz, CRITERIO_DO_FIM) e, só se qualificado, id_qualificado (qualificado-<milissegundos>-<sorte>). O "Tentar de novo" reenvia o mesmo pacote, com o mesmo id_lead, e o banco não duplica. (3) Avisos ao GTM pelo dataLayer, em try/catch: quiz_iniciado na primeira resposta (uma vez por sessão, marcado na memória da aba); quiz_enviado com id_lead só depois do 201 do garçom; quiz_qualificado com id_qualificado logo depois, só se qualificado. Nenhuma resposta, faixa, nota, valor ou dado da pessoa vai ao dataLayer; com erro no envio, nada é avisado. O GTM só lê o dataLayer depois do "Aceitar". (4) O título e o nome da agência no HTML estático passam a ser os valores que a página já mostrava ("Análise Estratégica do Sistema de Vendas" e "Triad", ficha-de-fatos#analise-nome-publico e #nome-agencia), para a prévia de link não mostrar o marcador. O texto do consentimento, as telas e a regra de corte não mudaram; versao_entrega continua 2 (o lead vê a mesma página). Ensaio v13: 283 de 283; teste do quiz: tudo certo.

A página do quiz-01 do funil-01, em rascunho. Nada daqui vai ao ar.

**O que é.** Uma cópia do mockup do Júnior (fontes/quiz-01-repositorio-2026-11-08/mockups/quiz-diagnostico.html, que não foi alterado) com o texto de `quiz-01-copy` (mudanças M1 a M30) e a lógica pedida na etapa 14 (prompts/07-fila-da-noite.md) e na etapa 34 (prompts/11-decisoes-de-09-11.md). O mesmo cabeçalho está num comentário no topo do index.html, logo depois do doctype e da meta charset.

**Status.** Rascunho, avisando que pode mudar. O quiz é do Júnior, e o fim dele depende do funil-01 (#90), pendente do Júnior e do Euclides; o critério de qualificação (conflito-16) está decidido pelo Otávio desde a #132 (04/12/2026), sem pendência do Júnior nem do Euclides (correção do Otávio, 05/12/2026). Continua desatualizado, porque se apoia na copy e no briefing do quiz, marcados pela cadeia da pauta, que ainda declara a página v2 (regra 11.1; pergunta 31.19), e no garçom v4, marcado pelo banco.

## O que tem dentro

| Arquivo | O que é |
|---|---|
| index.html | A página: HTML, CSS e o script, num arquivo só |
| poster-junior.jpg | A foto do Júnior que o mockup usa (cópia do arquivo em fontes/) |

No topo do script, quatro objetos concentram o que se ajusta:

- **FATOS:** os fatos da ficha que a página usa, cada um com o id do campo de base/ficha-de-fatos.md (v4). Campo em conflito aparece na tela como aviso visível "[a definir: ...]" (nome público da Análise, nome da agência). As metas por etapa saem daqui, e com elas os números das metas escritos no relatório ("pelo menos 5", "1 a cada 4", "1 a cada 5", "metade", a conversão geral e o rodapé), como pede a pergunta 13.13. O preço da Avançada só entra na conta do lead score; não aparece na tela.
- **LEAD_SCORE:** pontos, faixas e eliminatórios de base/lead-score.md (v3; os pontos são os da v2), comentados, com lead_score_versao 3 no pacote. A conta está em `calcularLeadScore()`, que só usa o que a pessoa respondeu. O eliminatório também tem a nota calculada e guardada (14.8). Funil todo na meta vale a faixa "menos de 0,5"; modo chute, número faltando ou valor vazio contam como "sem números informados" (14.9). O custo mensal sai de ficha-de-fatos#preco-avancada, que vale enquanto houver vaga (4.7).
- **CRITERIO_DO_FIM:** qual critério decide o final. Está em `'junior'` desde a v18 (#132, decisão do Otávio de 04/12/2026; correção dele em 05/12/2026: não fica pendente do Júnior nem do Euclides): é qualificado quem fatura a partir de R$ 50 mil e tem vendedor; o lead score não decide. Da v3 à v17, valia `'mais-restritivo'` (14.2): o corte do Júnior e o do lead score (faixas a e b) juntos. Os dois critérios continuam lado a lado no console (13.6). `'mais-restritivo'` e `'lead-score'` continuam disponíveis.
- **ETIQUETAS e UTM_ACEITAS:** funil-01, entrega quiz-01, **versão 2** (a v3 da página muda o fim e o aceite; a versão 1 foi a da página v2; linha nova no catálogo, dados/banco/catalogo-prototipo.sql v2), e os valores de utm_source e utm_campaign aceitos, da tabela de origens do funil-01. Fora da lista, a etiqueta vai vazia.

**Pacote.** No envio do contato, `montarPacote()` monta o pacote no formato de dados/planta/planta.md (v4): a parte da gaveta pessoas (nome, telefone, email, empresa, os quatro campos de consentimento, e primeira_utm_source e primeira_utm_campaign) e o evento fim_quiz (etiquetas, id_sessao, ocorrido_em, respostas, lead_score_nota, lead_score_faixa, lead_score_versao). A caixa única preenche consentimento_whatsapp e consentimento_email com o mesmo valor, e consentimento_texto leva o texto de antes da caixa, a frase da política e o texto da caixa (#104). Os campos que o banco e o garçom dão (id_pessoa, id_evento, gravado_em, gravado_por) não saem da página.

**Sessão.** O código de sessão vem da landing, no parâmetro `id_sessao` do endereço (10.5), quando está no formato do banco (`sessao-` e até 60 letras minúsculas, números e hífen); senão, a página cria um no mesmo formato ao abrir. Fica só na memória da aba. O mesmo código vai no início do quiz, no fim e nos cliques (6.2; 18.5).

**Envio.** `enviarPacote(pacote)` manda o pacote ao garçom (entregas/garcom/, v4) por POST no endereço relativo `/api/fim-quiz`, em JSON (`Content-Type: application/json`), na mesma origem do site do protótipo (#101), só com a caixa de aceite marcada. Nenhuma chave na página. O pacote não vai mais para o console nem fica guardado no navegador, porque tem dado pessoal; no console só fica a linha dos dois critérios do fim (sem dado de pessoa). O destino dos contatos continua em conflito (conflito-17): o protótipo de teste segue o lado 2 (#90), sem escolher.

- **Se o envio falhar** (o garçom responde erro ou não responde), o diagnóstico continua na tela e aparece um aviso no alto: "Não conseguimos enviar o seu contato para a nossa equipe agora. O seu diagnóstico continua aqui na tela.", com o botão "Tentar de novo", que reenvia o mesmo pacote. Nenhum detalhe técnico aparece (pergunta 23.2).
- **Aberta direto do arquivo** (file://, para revisão), a página funciona igual e não envia nada, nem o fim do quiz nem os eventos, sem aviso na tela (não há garçom no arquivo). O painel "Telas" diz em cada modo se o contato é enviado (pergunta 23.3).

**Eventos sem dado de pessoa** (garçom v4, POST `/api/evento`; planta v4). O pacote é só `{"evento": {...}}`, com as cinco etiquetas, a sessão e a data, sem pessoa e sem aceite. A página não espera a resposta, não avisa e não tenta de novo: se a gravação falhar, o evento se perde e a pessoa segue (10.10).

- **Início do quiz** (`inicio_quiz`; 10.6, 18.5): mandado uma vez, quando a página abre.
- **Clique no fim** (`interesse_pos_relatorio`, com `clique_fim_quiz`; 18.4; lista proposta da 31.15): "Quero marcar uma conversa" vai como quero-conversa, "Chamar no WhatsApp" como chamar-whatsapp, "Tenho interesse" como tenho-interesse e "Agora não" como agora-nao; desde a v8, as duas opções da conversa gratuita com o Junior também: "Sim, eu quero" como quero-conversa e "Agora não" como agora-nao. Cada valor vai uma vez por sessão. O clique só sai **depois de o fim do quiz ter sido gravado** (o banco recusa o clique sem ele, 32.2): antes disso, fica na memória da aba e sai quando o fim do quiz gravar, inclusive pelo "Tentar de novo". Com a caixa desmarcada, nenhum clique é mandado (13.4). O "Ver meu diagnóstico" da conversa gratuita só abre o relatório e não manda clique.
- **Dados de teste** (#102): no site do protótipo o envio grava de verdade no banco de teste; o contato é sempre preenchido à mão, com nome começando por TESTE e e-mail terminado em @teste.invalid. Até a v6, um botão "protótipo · preencher exemplo" preenchia um contato de teste; ele saiu na v7.

**Consentimento** (quiz-01-copy v2, seção 7 e M16; #104, #105). Uma caixa só, que já vem marcada, antes dos campos de e-mail e WhatsApp (a posição fica, #110). Texto de antes da caixa, caixa e aviso são os da copy v2, para o Otávio conferir (pergunta 31.1). O botão "Ver meu diagnóstico" libera com nome, e-mail e WhatsApp válidos, com a caixa marcada ou não. Marcada: o pacote vai ao garçom. Desmarcada: aparece o aviso "Sem o aceite, o diagnóstico aparece só aqui na tela, e nada é enviado.", o diagnóstico aparece na tela e nada vai ao banco nem à equipe, nem o fim do quiz nem o clique do fim (escolha provisória, pergunta 30.3). A linha da cópia no relatório segue a M21 da copy v2: com a caixa marcada, o texto do mockup ("Uma cópia deste diagnóstico vai para o seu e-mail e WhatsApp."); desmarcada, "Este diagnóstico fica só aqui na tela. Sem o aceite, nada foi enviado." (30.3; correção do revisor da etapa 34). As outras frases do quiz que falam de cópia ou contato ficam como estão, também para quem desmarca (7.5; pergunta 34.2).

**Texto.** Como está (7.5, #110), salvo a caixa de aceite e a linha da cópia no relatório, que depende dela (M21). Desde a v8, a oferta do plano de 90 dias saiu do fim do quiz, e com ela a fala 2 do plano, que estava sem o percentual (perguntas 31.3 e 34.1); no lugar, a conversa gratuita com o Junior, com os textos aprovados pelo Otávio em 15/11/2026 (abaixo, "O que mudou na versão 8"). A nota do "Tenho interesse" é a do lado do lead score ("Anotado. Seu interesse fica registrado com o seu diagnóstico."), que já estava na página, porque vale o corte mais restritivo e ela não promete ligação (13.7; pergunta 31.14).

**Visual.** O do mockup, em conflito (conflito-18), salvo a abertura, que desde a v4 tem o cabeçalho e o botão da landing-page-02 (abaixo). Duas mudanças técnicas da v3: o `<!doctype html>` e a meta charset como as duas primeiras linhas (09.1), e as fontes (Inter, Space Grotesk e Permanent Marker, de licença livre) servidas junto com a página, em fontes/, sem nenhum pedido ao Google (10.7). Os arquivos de fonte não ficam nesta pasta: são instalados pelo npm em nucleo/ferramentas/fontes/ (lista em fontes.json) e o montador do site os copia para /quiz/fontes/, com a licença de cada um. Aberta direto do arquivo, sem a pasta fontes/, a página cai na letra do sistema, sem pedir nada a ninguém.

## O que mudou na versão 9

Pedido do Otávio, 16/11/2026, na conversa com o Claude: "Agora eu quero que vc elimine a parte anexada de todos os relatórios.", com um print do fim do relatório, e depois "é a ultima parte do quiz, essa da imagem".

- **Saiu o fim de todos os relatórios** (qualificado, não qualificado, por estimativa, funil saudável e saudável não qualificado), em três peças: o vídeo ("Antes de decidir", "1 minuto com o Junior sobre o seu diagnóstico", a pílula "vídeo do Junior · cerca de 1 min" e o aviso de protótipo do play); os botões "Compartilhar" e "Baixar PDF", com o aviso de protótipo deles; e o rodapé (a marca Triad, "Metas usadas: ..." e "Final do quiz: [a definir: critério de qualificação]"). Agora o relatório termina no dinheiro na mesa ou, onde existe, na chamada.
- **Saiu junto o que só essas peças usavam:** os estilos .video, .video-bloco, .pilula, .play, .cartao__aviso, .acoes e .rodape, a constante TRIAD (o símbolo do rodapé) e a ação "aviso" do programa.
- **Ficou:** o botão "Cookies" (o link do consentimento, que é da montagem do site e aparece em todas as páginas, não do relatório); a chamada de cada relatório, como na v8 (o relatório aberto pela conversa continua sem ela); a foto do Junior, que a conversa usa; o nome da agência, que o cabeçalho usa; e os botões "Compartilhar" e "Baixar PDF" desativados do painel lateral que acompanha o quiz, que não é relatório (pergunta no log.md).
- **O critério de qualificação** (conflito-16) continua a definir, mas deixa de aparecer na tela: só o rodapé o mostrava.
- **Não mudou:** as outras telas e textos, as regras de qualificação, a conta, o envio, a medição, os eventos e a etiqueta que a página manda ao banco (quiz-01, versão 2).
- **Testes:** o teste do quiz confere, nas três larguras, que nenhum dos cinco relatórios (pelo painel "Telas"), nem o do qualificado aberto pela conversa, nem o do não qualificado pelo caminho do quiz, tem o vídeo, os dois botões ou o rodapé, e que nada deles sobra no arquivo da página: 425 de 425 (eram 388).

## O que mudou na versão 8

Pedido do Otávio, 15/11/2026, na conversa com o Claude: "Agora eu queria retirar o vídeo e as mensagens do formulário do quiz. Vamos mudar para o Junior dizendo que antes de enviar o diagnóstico, perguntar pra pessoa se ela quer uma reunião gratuita com Junior Neves para que ele apresente um plano de ação de 90 dias para aumentar a eficácia do sistema de vendas do LEAD. Ele responde sim ou não e o Junior responde que em alguns minutos o time entrará em contato com ele." Respostas dele às perguntas do Claude: a pergunta entra depois do contato, no lugar da oferta de hoje, e no fim a pessoa aperta um botão e vê o diagnóstico; o "não" tem resposta própria; a palavra é "conversa", não "reunião" (o GLOSSARY.md manda evitar "reunião" para a conversa com o Junior, a Call de Direcionamento).

- **Saiu a oferta do plano de 90 dias,** as três telas que só ela usava: `plano` (a fala do dinheiro na mesa, a do plano de 90 dias, a da promoção com o valor depois dela, a pergunta "Quer receber o seu plano de ação de 90 dias?" e as opções "Sim, eu quero" e "Quero ver como é"), `plano-exemplo` (a página de exemplo do plano, com os botões flutuantes "Voltar" e "Quero o meu") e `video-time` (o vídeo de alguém do time e a mensagem pronta para o WhatsApp). Saíram junto os estilos só delas (.plano-ex, .folha, .flutua, .video--time, .video__ph, .video-chat, .whats e a largura "plano") e os trechos do programa só delas: a página de exemplo, as ações dos três botões, a constante WHATS, o desenho do balão de conversa do botão do WhatsApp, o "a definir" do número do WhatsApp (A_DEFINIR, que só aparecia ali) e, em FATOS, o valor da Análise (ficha-de-fatos#analise-valor) e a frase da promoção, que só a fala da promoção usava.
- **Ficou, porque outra tela usa:** o vídeo do Junior e o "Chamar no WhatsApp" do relatório; a conta da conversa (contaConversa e perfilConversa), que dá o perfil do funil no painel depois do contato; `mil` e `fato`; a gratuidade da Análise na abertura (ficha-de-fatos#analise-gratuidade, sem a frase).
- **Entrou a tela `conversa`** ("Conversa gratuita com o Junior" no painel "Telas", logo depois de "Montando o diagnóstico"; agora são 25 telas, eram 27), no mesmo lugar do caminho: depois de montar o diagnóstico, só para quem ia para a oferta (qualificado com etapa abaixo da meta). Quem não se qualifica e quem tem o funil saudável continuam indo direto para os relatórios deles. A tela segue o padrão das outras da conversa: a fala do Junior "Antes de abrir o seu diagnóstico, uma pergunta, {nome}.", a pergunta "Quer uma conversa gratuita comigo? Eu te apresento um plano de ação de 90 dias para aumentar a eficácia do sistema de vendas da sua empresa." e as opções "Sim, eu quero" e "Agora não". A resposta entra como a da pessoa, e o Junior responde: ao sim, "Fechou, {nome}. Em alguns minutos alguém do meu time chama você no WhatsApp para marcar."; ao não, "Tudo bem, {nome}. O seu diagnóstico está pronto." Depois, o botão "Ver meu diagnóstico", com a seta, no estilo dos outros botões, abre o relatório do qualificado (a tela `relatorio`, que já escolhe sozinha a conta por estimativa para quem não lembrava dos números, como antes). A resposta da conversa fica sem o lápis de corrigir, como a do contato, porque o clique já foi.
- **Eventos:** "Sim, eu quero" manda o clique quero-conversa e "Agora não" manda agora-nao, pelo mesmo caminho do relatório (interesse_pos_relatorio, uma vez por sessão, só depois de o fim do quiz ter sido gravado; com a caixa desmarcada, nada). Os dois valores o banco já aceita: nenhum SQL mudou.
- **O relatório aberto pelo botão da conversa vai sem o bloco de chamada** ("Quer resolver isso junto com a nossa equipe?", com "Quero marcar uma conversa", "Chamar no WhatsApp" e "Agora não"), porque a pessoa já respondeu na conversa. Nos outros caminhos e pelo painel "Telas", o relatório continua como antes, com o bloco.
- **Não mudou:** as outras telas e textos, as regras de qualificação (o corte mais restritivo), a conta, o envio, a medição, o aviso "Não conseguimos enviar o seu contato..." e a etiqueta que a página manda ao banco (quiz-01, versão 2; o catálogo não muda). A copy do quiz (quiz-01-copy v2, seção 10.1, "Qualificado · oferta do plano de 90 dias") ficou desatualizada e não foi editada: a atualização dela fica proposta.
- **Testes:** o teste do quiz confere a tela nova (as falas e as opções com o texto aprovado, a resposta do sim e a do não, os dois cliques, o botão, o relatório sem o bloco de chamada e, pelo painel, com ele) e que nenhum texto da oferta antiga sobra, na tela e no arquivo: **388 de 388** (as 345 da v7 e 43 novas). Os prints resultado-a (a conversa respondida com "Sim, eu quero") e envio-falhou (a conversa, com o aviso por cima) mudaram; os outros ficaram os de antes. O ensaio geral (v11) leva o lead A pela conversa gratuita: **258 de 258**.

## O que mudou na versão 7

Pedido do Otávio, 15/11/2026, na conversa com o Claude ("Retire do quiz o \"protótipo pendente\"", com um print da tela do contato apontando o botão). Aplica, para esse botão, o que a #114 já dizia (resposta 23.3, em prompts/08-decisoes-em-uma-pagina.md: "o painel e o botão saem antes de ir ao ar").

- **Saiu o botão "protótipo · preencher exemplo"** da tela do contato, com o estilo dele (.proto-encher) e o trecho do programa que ele chamava (a ação "encher", que punha um contato de teste no formulário). Nenhum outro texto, campo ou regra da tela mudou.
- **Ficou o painel "Telas"** do protótipo (o botão no canto da tela, com a lista das telas), que a mesma resposta 23.3 também manda tirar antes de ir ao ar. O pedido apontou só o botão do contato.
- A etiqueta que a página manda ao banco continua quiz-01, versão 2 (o catálogo não muda).

## O que mudou na versão 6

Decisão do Otávio, 13/11/2026 (base/decisoes.md, #120; pedido 21, parte 21.2). **Só este README: o arquivo da página não mudou.** No site do protótipo, o quiz passa a ser montado em /analise/ no lugar de /quiz/, e o teste (nucleo/ferramentas/prints/testar-quiz-01.js) passa a servir a pasta em /analise/. As frases de "Como abrir" e de "Como testar" acompanham. As saídas de exemplo mais abaixo são registro de rodadas anteriores e ainda mostram /quiz/fontes/. Os caminhos que a página usa são relativos (as fontes e a imagem) ou pela raiz (/politica-de-privacidade/, /api/fim-quiz e /api/evento), e continuam valendo. O cabeçalho de comentário do index.html continua dizendo a versão em que o arquivo foi mexido pela última vez.

## O que mudou na versão 5

Respostas do Otávio aos "a definir" do funil, 13/11/2026 (base/decisoes.md, #117).

- **Nome público da Análise:** "Análise Estratégica do Funil" desde 07/12/2026 (#137; antes, "Análise Estratégica do Sistema de Vendas", #127), em FATOS, vindo de ficha-de-fatos#analise-nome-publico (decidido). Aparece no título da aba, no selo da capa, no relatório de exemplo, no painel do diagnóstico, nos relatórios e na tela de erro, no lugar de "[a definir: nome público da Análise]".
- **Nome da agência:** "Triad", em FATOS, vindo de ficha-de-fatos#nome-agencia (pendente do Júnior e do Euclides; vale para o protótipo). Aparece no cabeçalho do quiz, nos relatórios e no rodapé, no lugar de "[a definir: nome da agência]".
- **Política de privacidade:** na abertura e na tela do contato, "política de privacidade" passa a ser um link para /politica-de-privacidade/, a página da política no site do protótipo, que abre numa aba nova para o diagnóstico não se perder. No texto aceito que vai ao banco, a frase passa a "Tudo explicado na política de privacidade.", que é o que a pessoa vê.
- **Continuam "a definir":** o critério de qualificação (conflito-16, no rodapé dos relatórios) e o número do WhatsApp.
- A copy (quiz-01-copy v2) ainda marca os dois nomes como bloqueados: a atualização dela fica proposta, como manda a cascata.
- depende_de: ficha-de-fatos 5, lacunas 7, decisoes 7, landing-page-02 2 e politica-de-privacidade 4.

## O que mudou na versão 4

Pedido do Otávio, 12/11/2026, na conversa com o Claude. Só a entrada do quiz; o fim, o aceite, os eventos e as etiquetas não mudaram.

- **A capa saiu do funil.** O quiz abre direto na abertura ("Descubra onde sua equipe de vendas está perdendo performance"), que vira a tela 1 de 27 no botão "Telas". Saíram junto o que só a capa usava: a grade verde do fundo, os cartões (o exemplo de diagnóstico e o vídeo do Júnior), o rótulo "Comece aqui", o "Falar no WhatsApp" e a legenda "na meta" do gráfico pequeno. A pílula, o aviso e o botão de play continuam, porque as telas de vídeo usam.
- **Cabeçalho da landing-page-02 na abertura:** o mesmo da página de vendas, fixo no alto (faixa escura com desfoque, logo do Safra e o botão "Fazer a Análise"), com as medidas tiradas da landing-page-02 montada; no celular, reduzido para caber, como na landing. Os desenhos do logo e da seta ficam embutidos na página, sem pedir arquivo à landing. Nas outras telas continua o cabeçalho do quiz.
- **Botão "Fazer a Análise"** no lugar de "Começar diagnóstico", igual ao da landing-page-02 (Botão/Primário: menta, brilho de baixo, reflexo, a faixa de luz que passa sozinha e, no mouse, a seta que anda e a luz que atravessa). Fonte Geist, servida junto com a página como as outras (nucleo/ferramentas/fontes/fontes.json).
- **Computador:** ao rolar, só o relatório de exemplo se mexe; etiqueta, título, promessa, botão e nota ficam parados logo abaixo do cabeçalho (conferido em 1366, 1440 e 1920 pixels de largura).
- **Celular** (escolha do Otávio, 12/11/2026, entre três desenhos): título, promessa e botão vêm antes do relatório; ao rolar, quando o botão da página sai da tela, o mesmo "Fazer a Análise" fica fixo no rodapé (e o botão "Telas" sobe para não ficar por cima).
- **Etiquetas sem mudança:** versao_entrega continua 2. Pela regra escrita nas etiquetas, a versão da entrega sobe quando a página muda o fim do quiz ou o aceite, e esta versão não muda nenhum dos dois; assim o catálogo do banco não precisa de linha nova. Pergunta no log.md (entrada de 12/11/2026, abertura do quiz).
- depende_de ganha landing-page-02 1, de onde vêm o cabeçalho e o botão.

## O que mudou na versão 3

Etapa 34 (prompts/11-decisoes-de-09-11.md), 09/11/2026, com as respostas do Otávio de 09/11/2026 (decisão do Otávio, 09/11/2026).

- **Fim do quiz:** o corte mais restritivo dos dois (14.2): faixa c que passa no corte do Júnior, que antes ia para a oferta do plano, vai para o relatório de não qualificado.
- **Aceite:** caixa única já marcada, com o texto final da copy v2 (M16), os dois consentimentos com o mesmo valor e o mesmo texto, e o comportamento ao desmarcar (13.4, 16.12; #104, #105; 30.3).
- **Eventos novos:** início do quiz ao abrir e clique no fim por /api/evento do garçom v4, sem travar a pessoa; o clique só depois do fim do quiz gravado (18.4, 18.5, 10.6; 32.2; 33.1). A sessão vem da landing (10.5).
- **Etiquetas:** versao_entrega 2 (catálogo v2) e lead_score_versao 3.
- **Doctype e fontes locais** (09.1, 10.7), sem mudança visível nos prints (ver "Prints").
- **Sem mudança:** os campos de número continuam começando vazios (14.4) e o valor médio continua obrigatório (14.5), como na v1; 14.8 e 14.9 já eram assim e agora estão escritos no lead-score v3. O texto das telas não mudou fora da caixa de aceite (7.5).
- depende_de com as versões atuais (quiz-01-copy 2, quiz-01-briefing 2, lead-score 3, ficha-de-fatos 4, planta-do-banco 4, funil-01 3, lacunas 6, garcom 4, decisoes 5).

## O que mudou na versão 2

Etapa 23 (prompts/08-fila-da-madrugada.md; #101 e #102). Só o envio: `enviarPacote` passa a mandar o pacote ao garçom em /api/fim-quiz, mostra o aviso de falha com "Tentar de novo", não envia quando a página é aberta do arquivo e para de escrever o pacote no console. O painel "Telas" e o botão "preencher exemplo" acompanham (dados de teste marcados). O formato do pacote, o texto das telas, o lead score e o visual não mudaram; o único texto novo é o do aviso de falha e o da nota do painel (perguntas 23.2 e 23.3). depende_de ganha garcom 2 e decisoes 4.

## Como abrir

Abrir entregas/quizzes/quiz-01/pagina/index.html no navegador: tudo funciona para revisão, só sem gravar e com a letra do sistema (as fontes só existem no site montado). Para ver as etiquetas, abrir com o endereço terminado em `?utm_source=bio&utm_campaign=funil-01`. O pacote não aparece no console; para ver o pacote, rodar o teste abaixo, que mostra o do exemplo.

No site do protótipo (entregas/prototipo-funil-01/), o quiz fica em /analise/, com as fontes em /analise/fontes/ (desde a decisão #120; até 14/11/2026, em /quiz/, que passa a levar a /analise/), e envia ao garçom em /api/fim-quiz e /api/evento.

O botão "Telas", no canto, é do protótipo: pula direto para qualquer tela, para revisão. Desde a v15 (#130), ele não aparece no site: a montagem põe na página a meta safra-revisao = desligada, e com ela o painel some e o endereço com a tela no fim (#relatorio e as outras) abre na abertura.

## Como testar

```
node nucleo/ferramentas/prints/testar-quiz-01.js
```

Usa o playwright-core de nucleo/ferramentas/prints/ e as fontes de nucleo/ferramentas/fontes/ (`npm install` nas duas pastas; veja nucleo/ferramentas/README.md). Serve esta pasta em /analise/ e as fontes em /analise/fontes/ num servidorzinho em 127.0.0.1, só durante o teste, e intercepta no navegador sem tela os POST para /api/fim-quiz e /api/evento, respondendo no lugar do garçom: nada sai para o garçom nem para o Supabase. Cada pacote passa pelas conferências do próprio garçom v4 (`conferirPacote` e `conferirEvento`, importadas de entregas/garcom/garcom.mjs). Em 375 e 1440 pixels:

1. exemplo de base/lead-score.md (faturamento de R$ 500 mil a R$ 1,5 milhão, venda média de R$ 10 mil, 2 ou 3 vendedores, 200 leads, CRM em dia, dono, dinheiro na mesa de 4 vezes o custo mensal, tentativas "1 ou 2" e sobra "Alguns"), com a caixa marcada como vem: modo padrão (doctype), fontes carregadas de /quiz/fontes/, início do quiz ao abrir, campos de número vazios e valor médio obrigatório, caixa única marcada, um POST em /api/fim-quiz com total 96, faixa a, versão 2, lead score 3, os dois consentimentos iguais e a mesma sessão do início;
2. eliminatório (faturamento "Menos de R$ 50 mil") com a sessão vinda da landing no endereço: faixa eliminatorio com a nota 81; (v19) a conversa com o texto de quem não se qualificou, o "Sim" com a resposta sem prazo, o clique quero-conversa só depois do fim gravado e o relatório só com o convite do WhatsApp; pelo painel "Telas", "Tenho interesse" com a nota do lado do lead score e "Agora não" uma vez só;
3. (v18) faixa c (nota 24) que passa no corte do Júnior vai para a conversa gratuita, com qualificado e id_qualificado no pacote; com /api/evento fora do ar, nada trava nem avisa; e (3b) o eliminatório só pelo valor médio (R$ 4 mil) também vai para a conversa (até a v17, os dois iam para o relatório de não qualificado);
4. caixa desmarcada: aviso, botão ligado, a conversa e o diagnóstico na tela e nada enviado (nem o fim nem o clique do "Sim"); sessão do endereço fora do formato trocada por uma nova;
5. envio que falha (502): aviso sem detalhe técnico, diagnóstico na tela e "Tentar de novo" reenviando o mesmo pacote; no eliminatório, o "Sim" da conversa dado durante a falha só sai depois do reenvio gravado;
6. aberta direto do arquivo (file://): percorre tudo, até o relatório pela conversa gratuita, sem enviar nada;
7. (v4) a abertura: o quiz abre nela, sem a capa; cabeçalho da landing-page-02 com o logo; os dois botões dizem "Fazer a Análise"; no computador, ao rolar, só o relatório se mexe e a barra do rodapé não aparece; no celular, o texto vem antes do relatório e a barra aparece ao rolar. Entra no quiz pelo botão da página (exemplo e falhas), pelo do cabeçalho (eliminatório) e, no celular, pelo da barra (corte);
8. em todos, o console sem o pacote nem dado de pessoa, e nenhuma requisição para outro endereço;
9. (v8) a conversa gratuita com o Junior, no lugar da oferta do plano: no exemplo, a tela `conversa` com as falas e as opções do texto aprovado, "Sim, eu quero" com a resposta do Junior, o clique quero-conversa depois do fim gravado e o botão "Ver meu diagnóstico" abrindo o relatório sem o bloco de chamada (pelo painel "Telas", com ele); no envio que falha, depois do reenvio, "Agora não" com a resposta do não e o clique agora-nao; o painel "Telas" com a tela nova e sem as três da oferta; e nenhum texto da oferta antiga, nem na tela nem no arquivo da página.

Os prints ficam em entregas/quizzes/quiz-01/prints/: abertura (v4, no lugar da capa), pergunta, contato-consentimento (caixa marcada, como vem), contato-sem-consentimento (caixa desmarcada), resultado-a (desde a v8, a conversa gratuita respondida com "Sim, eu quero"), resultado-eliminatorio, resultado-faixa-c (novo) e envio-falhou (só a tela visível), cada um com -375 e -1440. Desde a v19, também conversa-nao-qualificado e conversa-nao-qualificado-sim (a conversa de quem não se qualificou, antes e depois do "Sim, eu quero"). Na v19, todos os prints foram refeitos pelo teste (os do repositório eram da v14): mostram a página como vai ao ar pelo APLICAR-27, com o convite de WhatsApp no fim do relatório e, no resultado-eliminatorio, o relatório de não qualificado só com o WhatsApp, depois da conversa. Foram tirados numa máquina Linux na nuvem: fora o que as versões 15 a 19 mudaram na tela, a diferença para os de antes é de poucos pixels na altura, pelo desenho das letras dessa máquina. Os dados de pessoa do teste são de teste, marcados como manda a #102 (TESTE Marina, marina@teste.invalid, telefone com zeros).

### Prints da v3 comparados com os da v2

Comparados pixel a pixel com os da v2 (que estavam sem doctype e com as fontes do Google): capa, pergunta, resultado-eliminatorio e envio-falhou ficaram **idênticos** nas duas larguras, e resultado-a em 375 também (só 26 por 8 pixels no painel). Ou seja, o doctype (modo padrão no lugar do de compatibilidade) e as fontes servidas junto não mudaram nada visível nessas telas. As diferenças são:

- **contato-consentimento e contato-sem-consentimento:** o bloco do aceite tem uma caixa só, com o texto novo, mais longo; as telas ficam de 9 a 28 pixels mais altas. Marcada, a caixa aparece com o visto e sem aviso; desmarcada, aparece o aviso "Sem o aceite, ..." e o botão "Ver meu diagnóstico" continua ligado (na v2, com as caixas desmarcadas, o botão ficava cinza).
- **resultado-a em 1440:** o mesmo conteúdo, com o painel fixo do lado direito numa altura diferente da página inteira (o painel acompanha a rolagem no momento do print); nada mudou na tela.
- **resultado-eliminatorio (depois da correção do revisor):** a linha da cópia do relatório ficou com o texto do mockup, sem "nos canais que você aceitou" (M21); o resto igual.
- **resultado-faixa-c:** print novo, o relatório de não qualificado do caso do corte mais restritivo.

### Resultado do teste (12/11/2026, v4)

**144 de 144** (72 por largura), seis rodadas seguidas, numa máquina Linux na nuvem. São as 132 da v3 com estas mudanças: a das fontes confere Inter, Space Grotesk e Geist na abertura (a Permanent Marker só aparece no relatório, e a conferência das fontes servidas junto deixa a de mão de fora no exemplo, que vai para o plano); entram as da abertura (sem a capa e na tela 1 de 27; cabeçalho da landing-page-02 com o logo no lugar do do quiz; os dois botões "Fazer a Análise"; sem a barra antes de rolar; no computador, ao rolar, só o relatório se mexe e a barra não aparece; no celular, o texto antes do relatório e a barra ao rolar). Numa rodada anterior, a conferência "só o relatório se mexe" falhou uma vez porque mediu no meio da animação de entrada da tela (10 pixels); o teste passou a esperar a animação acabar antes de medir, e as seis rodadas seguintes passaram. Os prints das outras telas, regravados nesta máquina, só mudaram no desenho das letras e ficaram os de antes; os da abertura substituem os da capa.

### Resultado do teste (09/11/2026)

Antes 60 conferências (30 por largura), agora 132 (66 por largura), todas certas. Todas as conferências da v2 continuam, com estas expectativas mudadas: lead_score_versao 2 para 3 (lead-score v3); versão da entrega 1 para 2 (catálogo v2); "nenhuma requisição externa além das fontes do mockup" passa a "nenhuma requisição para outro endereço" (10.7); os quatro casos "sem consentimento" (botão desligado, aviso, nenhum envio forçando o clique, fica na tela de contato) passam ao caso "desmarcada" (aviso, botão ligado, nenhum envio, diagnóstico na tela), pela 13.4; no arquivo, "nada é enviado" passa a valer também para os eventos.

```
· 375 pixels
OK     · doctype: modo padrão (CSS1Compat), não mais BackCompat (09.1)
OK     · exemplo: Inter, Space Grotesk e Permanent Marker carregadas na capa (Inter:loaded, Space Grotesk:loaded, Permanent Marker:loaded)
OK     · exemplo: um início do quiz, mandado quando o quiz abre (10.6; 18.5)
OK     · exemplo: início do quiz por POST, application/json, na mesma origem (/api/evento)
OK     · exemplo: início do quiz passa nas conferências do garçom v4 (null)
OK     · exemplo: início com etiquetas funil-01, quiz-01, versão 2, utm do endereço e sessão no formato do banco
OK     · exemplo: início do quiz sem pessoa
OK     · exemplo: campos de número começam vazios (14.4)
OK     · exemplo: valor médio vazio e "Continuar" desligado até ter valor (14.5)
OK     · exemplo: a caixa única já vem marcada (13.4)
OK     · exemplo: uma caixa só
OK     · exemplo: com a caixa marcada, o aviso de desmarcada não aparece
OK     · exemplo: texto da caixa da copy v2 (M16)
OK     · exemplo: um envio para /api/fim-quiz
OK     · exemplo: POST, application/json, na mesma origem (/api/fim-quiz)
OK     · exemplo: o pacote passa nas conferências do garçom v4 (null)
OK     · exemplo: total 96 (veio 96)
OK     · exemplo: faixa a (veio a)
OK     · exemplo: lead_score_versao 3 (lead-score v3)
OK     · exemplo: etiquetas funil-01, quiz-01, versão 2
OK     · exemplo: utm lidas do endereço (bio, funil-01)
OK     · exemplo: o fim do quiz leva a mesma sessão do início
OK     · exemplo: a caixa preenche os dois consentimentos com o mesmo valor (#104)
OK     · exemplo: o texto aceito é o texto de antes da caixa e o da caixa
OK     · exemplo: pessoa de teste marcada (TESTE, @teste.invalid)
OK     · exemplo: pacote só com pessoa e evento
OK     · exemplo: nenhum aviso de falha
OK     · exemplo: nenhum clique mandado sem clique
OK     · exemplo: console sem o pacote e sem dado de pessoa
OK     · exemplo: nenhuma requisição para outro endereço
OK     · exemplo: as fontes vêm de /quiz/fontes/, junto com a página (10.7)
OK     · eliminatório: um envio
OK     · eliminatório: faixa eliminatorio, com a nota guardada (14.8; veio eliminatorio, nota 81)
OK     · eliminatório: início e fim com a sessão que a landing mandou no endereço (10.5)
OK     · eliminatório: tela do relatório com "Tenho interesse"
OK     · eliminatório: o clique vai como interesse_pos_relatorio, tenho-interesse (18.4)
OK     · eliminatório: o clique passa nas conferências do garçom v4, com a mesma sessão
OK     · eliminatório: o clique só sai depois do fim do quiz gravado (32.2)
OK     · eliminatório: nota do "Tenho interesse" do lado do lead score, sem prometer ligação (31.14)
OK     · eliminatório: "Agora não" vai uma vez só, mesmo com dois toques
OK     · eliminatório: console sem dado de pessoa
OK     · corte: faixa c (veio c, nota 24)
OK     · corte: quem passa no corte do Júnior e fica na faixa c vai para o relatório de não qualificado (14.2; antes ia para o plano)
OK     · corte: com /api/evento fora do ar, o início e o clique foram tentados uma vez cada, sem nova tentativa
OK     · corte: a falha do registro de evento não trava nem avisa (10.10)
OK     · desmarcada: aviso "Sem o aceite, ..." visível
OK     · desmarcada: o botão continua ligado (nome, e-mail e WhatsApp válidos)
OK     · desmarcada: nenhum envio para /api/fim-quiz
OK     · desmarcada: o clique no fim não é mandado
OK     · desmarcada: o diagnóstico aparece na tela, sem aviso de falha
OK     · desmarcada: sessão do endereço fora do formato é trocada por uma nova, no formato do banco
OK     · desmarcada: console sem dado de pessoa
OK     · falha: aviso visível, dizendo que o diagnóstico continua na tela
OK     · falha: aviso sem detalhe técnico
OK     · falha: o diagnóstico continua na tela, com o aviso por cima
OK     · falha: "Tentar de novo" reenvia (2 envios)
OK     · falha: o reenvio manda o mesmo pacote
OK     · falha: console sem dado de pessoa
OK     · falha e clique: com o fim do quiz sem gravar, o clique espera na memória da aba
OK     · falha e clique: o clique sai depois do reenvio gravado, uma vez só
OK     · arquivo (file://): percorre tudo e nada é enviado, nem o fim do quiz nem os eventos
OK     · arquivo (file://): nenhum aviso de falha
OK     · arquivo (file://): nenhuma requisição para outro endereço (sem a pasta fontes/, cai na letra do sistema)
OK     · arquivo (file://): console sem dado de pessoa

· 1440 pixels
OK     · doctype: modo padrão (CSS1Compat), não mais BackCompat (09.1)
OK     · exemplo: Inter, Space Grotesk e Permanent Marker carregadas na capa (Inter:loaded, Space Grotesk:loaded, Permanent Marker:loaded)
OK     · exemplo: um início do quiz, mandado quando o quiz abre (10.6; 18.5)
OK     · exemplo: início do quiz por POST, application/json, na mesma origem (/api/evento)
OK     · exemplo: início do quiz passa nas conferências do garçom v4 (null)
OK     · exemplo: início com etiquetas funil-01, quiz-01, versão 2, utm do endereço e sessão no formato do banco
OK     · exemplo: início do quiz sem pessoa
OK     · exemplo: campos de número começam vazios (14.4)
OK     · exemplo: valor médio vazio e "Continuar" desligado até ter valor (14.5)
OK     · exemplo: a caixa única já vem marcada (13.4)
OK     · exemplo: uma caixa só
OK     · exemplo: com a caixa marcada, o aviso de desmarcada não aparece
OK     · exemplo: texto da caixa da copy v2 (M16)
OK     · exemplo: um envio para /api/fim-quiz
OK     · exemplo: POST, application/json, na mesma origem (/api/fim-quiz)
OK     · exemplo: o pacote passa nas conferências do garçom v4 (null)
OK     · exemplo: total 96 (veio 96)
OK     · exemplo: faixa a (veio a)
OK     · exemplo: lead_score_versao 3 (lead-score v3)
OK     · exemplo: etiquetas funil-01, quiz-01, versão 2
OK     · exemplo: utm lidas do endereço (bio, funil-01)
OK     · exemplo: o fim do quiz leva a mesma sessão do início
OK     · exemplo: a caixa preenche os dois consentimentos com o mesmo valor (#104)
OK     · exemplo: o texto aceito é o texto de antes da caixa e o da caixa
OK     · exemplo: pessoa de teste marcada (TESTE, @teste.invalid)
OK     · exemplo: pacote só com pessoa e evento
OK     · exemplo: nenhum aviso de falha
OK     · exemplo: nenhum clique mandado sem clique
OK     · exemplo: console sem o pacote e sem dado de pessoa
OK     · exemplo: nenhuma requisição para outro endereço
OK     · exemplo: as fontes vêm de /quiz/fontes/, junto com a página (10.7)
  pacote do exemplo: {"pessoa":{"nome":"TESTE Marina","telefone":"+55 (00) 90000-0000","email":"marina@teste.invalid","empresa":"","consentimento_whatsapp":"sim","consentimento_email":"sim","consentimento_texto":"Antes do seu contato, o combinado. Seu nome, e-mail e WhatsApp servem para duas coisas: mandar o seu diagnóstico e alguém da nossa equipe falar com você sobre ele, por mensagem ou ligação no WhatsApp e por e-mail. Nada além disso. A caixa abaixo já vem marcada. Se preferir, desmarque: você vê o diagnóstico aqui na tela, e nada é enviado para a gente. Você pode retirar o aceite ou pedir para apagar seus dados quando quiser. Tudo explicado na política de privacidade [a definir: link da política de privacidade]. Aceito receber o meu diagnóstico e o contato da equipe por WhatsApp, por mensagem ou ligação, e por e-mail.","consentimento_em":"2026-11-09T15:47:10.454Z","primeira_utm_source":"bio","primeira_utm_campaign":"funil-01"},"evento":{"tipo":"fim_quiz","funil":"funil-01","entrega":"quiz-01","versao_entrega":2,"utm_source":"bio","utm_campaign":"funil-01","id_sessao":"sessao-mw9fpihp-kp4y5auj","ocorrido_em":"2026-11-09T15:47:10.454Z","respostas":{"ramo":"Serviços para empresas","faturamento":"R$ 500 mil a R$ 1,5 milhão","vendedores":"2 ou 3","quem-marca":"Sim. O vendedor faz tudo","valor-medio":"R$ 10.000","origem":["Indicação de clientes"],"crm":"Sim, e o time atualiza todo dia","cargo":"Dono(a) ou sócio(a)","lembra":"Sim","numeros":[{"linha":"Leads por mês","valor":"200","unidade":"nº"},{"linha":"Pré-qualificados","valor":"50","unidade":"%"},{"linha":"Agendados","valor":"50","unidade":"nº"},{"linha":"Conversas realizadas","valor":"40","unidade":"nº"},{"linha":"Vendas fechadas","valor":"2","unidade":"nº"}],"causa":"Em até 1 hora","causa2":"1 ou 2","causa3":"Alguns"},"lead_score_nota":96,"lead_score_faixa":"a","lead_score_versao":3}}
  início do quiz: {"evento":{"tipo":"inicio_quiz","funil":"funil-01","entrega":"quiz-01","versao_entrega":2,"utm_source":"bio","utm_campaign":"funil-01","id_sessao":"sessao-mw9fpihp-kp4y5auj","ocorrido_em":"2026-11-09T15:47:05.055Z"}}
OK     · eliminatório: um envio
OK     · eliminatório: faixa eliminatorio, com a nota guardada (14.8; veio eliminatorio, nota 81)
OK     · eliminatório: início e fim com a sessão que a landing mandou no endereço (10.5)
OK     · eliminatório: tela do relatório com "Tenho interesse"
OK     · eliminatório: o clique vai como interesse_pos_relatorio, tenho-interesse (18.4)
OK     · eliminatório: o clique passa nas conferências do garçom v4, com a mesma sessão
OK     · eliminatório: o clique só sai depois do fim do quiz gravado (32.2)
OK     · eliminatório: nota do "Tenho interesse" do lado do lead score, sem prometer ligação (31.14)
OK     · eliminatório: "Agora não" vai uma vez só, mesmo com dois toques
OK     · eliminatório: console sem dado de pessoa
OK     · corte: faixa c (veio c, nota 24)
OK     · corte: quem passa no corte do Júnior e fica na faixa c vai para o relatório de não qualificado (14.2; antes ia para o plano)
OK     · corte: com /api/evento fora do ar, o início e o clique foram tentados uma vez cada, sem nova tentativa
OK     · corte: a falha do registro de evento não trava nem avisa (10.10)
OK     · desmarcada: aviso "Sem o aceite, ..." visível
OK     · desmarcada: o botão continua ligado (nome, e-mail e WhatsApp válidos)
OK     · desmarcada: nenhum envio para /api/fim-quiz
OK     · desmarcada: o clique no fim não é mandado
OK     · desmarcada: o diagnóstico aparece na tela, sem aviso de falha
OK     · desmarcada: sessão do endereço fora do formato é trocada por uma nova, no formato do banco
OK     · desmarcada: console sem dado de pessoa
OK     · falha: aviso visível, dizendo que o diagnóstico continua na tela
OK     · falha: aviso sem detalhe técnico
OK     · falha: o diagnóstico continua na tela, com o aviso por cima
OK     · falha: "Tentar de novo" reenvia (2 envios)
OK     · falha: o reenvio manda o mesmo pacote
OK     · falha: console sem dado de pessoa
OK     · falha e clique: com o fim do quiz sem gravar, o clique espera na memória da aba
OK     · falha e clique: o clique sai depois do reenvio gravado, uma vez só
OK     · arquivo (file://): percorre tudo e nada é enviado, nem o fim do quiz nem os eventos
OK     · arquivo (file://): nenhum aviso de falha
OK     · arquivo (file://): nenhuma requisição para outro endereço (sem a pasta fontes/, cai na letra do sistema)
OK     · arquivo (file://): console sem dado de pessoa

Tudo certo: todas as conferências passaram
```

## O que ainda falta para ir ao ar

- Decidir os conflitos 16 a 19 e o nome da agência (conflito-07). O nome da Análise ficou decidido em 25/11/2026 (#127) e mudou em 07/12/2026: "Análise Estratégica do Funil" em tudo (#137).
- Conferir o texto da caixa de aceite (31.1) e decidir o que acontece com quem desmarca (30.3, 31.2) e a volta do percentual (31.3).
- O link da política de privacidade no consentimento; o número do WhatsApp.
- A migração 004, o garçom v7 e esta página v15 no ar, juntos, pelo roteiro entregas/prototipo-funil-01/APLICAR-24.md, v2 (a proteção contra robô e o limite de pedidos entram com eles, e o painel "Telas" sai do ar).
- Os textos novos do relatório de quem não lembra e "Sempre gratuita" foram aprovados pelo Otávio em 25/11/2026 (copy v7). O relatório já usa os números da pessoa (v12) e as metas para quem não lembra (v14): a 14.7 está resolvida no repositório e só falta ir ao ar.
- A montagem tirar os comentários de cabeçalho dos HTML antes de ir ao ar com gente de verdade (23.9: fica para a versão que for ao ar).
- Revisão jurídica fica com a empresa que assina a política, fora do sistema (#103).

## Perguntas

log.md, entrada de 12/11/2026, abertura do quiz (versão 4); prompts/07-fila-perguntas.md, 14.1 a 14.13; prompts/08-fila-perguntas.md, 23.1 a 23.5 e 23.8 (versão 2); prompts/09-acentos-do-quiz-resposta.md, 09.1; prompts/11-fila-perguntas.md, 30.3, 31.1 a 31.3, 31.13 a 31.15, 32.2 e Etapa 34 (versão 3).
