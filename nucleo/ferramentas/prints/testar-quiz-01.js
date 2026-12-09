// Teste do quiz-01 (entregas/quizzes/quiz-01/pagina/index.html, v21), sem rede de verdade.
// Uso: node nucleo/ferramentas/prints/testar-quiz-01.js
// A página é servida por um servidorzinho em 127.0.0.1, só durante o teste, em /analise/ (como no site
// do protótipo, desde a decisão #120; antes, em /quiz/), com as fontes em /analise/fontes/ tiradas de nucleo/ferramentas/fontes/ (como faz o montador).
// Os POST para /api/fim-quiz e /api/evento são interceptados pelo navegador sem tela e respondidos aqui:
// nada sai para o garçom nem para o Supabase. Cada pacote recebido passa pelas mesmas conferências do
// garçom v4 (conferirPacote e conferirEvento, importadas de entregas/garcom/garcom.mjs).
// 1. Exemplo de base/lead-score.md, caixa marcada (o padrão): início do quiz ao abrir, total 96, faixa a.
// 2. Eliminatório com a sessão vinda da landing: faixa e nota; (v19; #134) a conversa, (#138, 07/12/2026) com o mesmo texto do qualificado, o clique
//    quero-conversa depois do fim gravado e o relatório do não qualificado só com o convite de WhatsApp; "Tenho interesse" e
//    "Agora não" do relatório continuam no painel "Telas" (revisão).
// 3. Corte do Júnior (v18; #132, pedido 26): faixa c, que passa no corte do Júnior, é qualificada e vai para a conversa gratuita
//    (até a v17, pelo corte mais restritivo da 14.2, ia para o relatório de não qualificado); a nota e a faixa do lead score
//    continuam no pacote; com /api/evento fora do ar, a pessoa segue sem aviso (10.10). E (v18) o eliminatório só pelo valor
//    médio (venda abaixo de R$ 5 mil, com faturamento e vendedor) também qualifica.
// 4. Caixa desmarcada (13.4): a conversa e o diagnóstico aparecem e nada é enviado, nem o fim do quiz nem o clique.
// 5. Envio que falha: aviso visível, diagnóstico na tela, "Tentar de novo" reenvia o mesmo pacote;
//    no eliminatório, o clique feito durante a falha só sai depois de o reenvio gravar (32.2).
// 6. Aberta direto do arquivo (file://): percorre tudo e nada é enviado.
// 7. (v12) Vendas zero, com o nome da empresa: a conta aguenta e o topo mostra a empresa.
// 8. (v12) Quem não lembra dos números: o relatório e a conversa com o aviso de exemplo.
// 9. (v12) Funil saudável, qualificado e não qualificado: a tabela de crescimento com os números da pessoa; (v19) os dois passam
//    pela conversa, (#138) com o mesmo texto.
// 10. (v12) Números fora de ordem: o aviso, o botão aceso e o relatório sem conta quebrada.
// Conversa gratuita (quiz-01-pagina v8; pedido do Otávio, 15/11/2026; v19, pedido 27, decisão #134: para todo mundo, desde 05/12/2026):
// depois do contato, todos vão à tela "conversa" (no lugar da oferta do plano de 90 dias): as falas e as opções com o texto aprovado; "Sim, eu quero"
// (exemplo) e "Agora não" (falha) dão cada um a sua resposta e mandam os cliques quero-conversa e agora-nao; o botão
// "Ver meu diagnóstico" abre o relatório do qualificado com o convite do WhatsApp (v16). Nenhum
// texto da oferta antiga sobra, nem no arquivo da página.
// Fim do relatório (quiz-01-pagina v9; pedido do Otávio, 16/11/2026): nenhum dos cinco relatórios tem mais o vídeo
// "Antes de decidir · 1 minuto com o Junior", os botões "Compartilhar" e "Baixar PDF" nem o rodapé (Triad, metas usadas e
// "Final do quiz"), nem pelo caminho do quiz nem pelo painel "Telas"; e nada disso sobra no arquivo da página.
// Abertura (v4): o quiz abre nela, sem a capa, com o cabeçalho e o botão "Fazer a Análise" da landing-page-02. No computador,
// título, promessa e botão ficam parados enquanto o relatório de exemplo rola; no celular, o texto vem antes e o botão fica fixo
// no rodapé quando o da página sai da tela. A entrada no quiz é pelo botão da abertura, pelo do cabeçalho (eliminatório) e,
// no celular, pelo do rodapé (corte).
// Cabeçalho (v13; pedido do Otávio, 25/11/2026): na abertura, a headline "Você já pagou pelas suas próximas vendas" no lugar do
// logo do Safra, inteira dentro do cabeçalho nas três larguras, e nenhum logo sobrando nele.
// Em todos: o console não mostra o pacote nem nenhum dado de pessoa, e nenhuma requisição sai para outro endereço.
// Medição (v9 do protótipo, pedido 17, 17.2; decisão #116): a página é servida com o bloco que a montagem acrescenta
// (entregas/prototipo-funil-01/medicao.mjs), salvo no caso 6, que abre a entrega crua. Os casos 1 a 6 rodam em 375, 360 (com 640
// de altura) e 1440. Desde a v20 da página (pedido 29, #135) não há aviso de cookies: o clique em "Fazer a Análise" é o aceite e
// carrega o Tag Manager, então, nos casos que entram pelo botão, a única requisição para outro endereço permitida é o gtm.js
// (soOCarregador). Seção da medição, nas três larguras: sem clique (nenhum aviso, nada guardado, nada para fora; a frase do aceite
// logo abaixo de cada "Fazer a Análise" com data-aceite, na tela e livre, numa linha só e no máximo da largura do botão, com o link
// para a política numa aba nova; a nota da capa saiu; o texto da capa da b (#136) e, no celular, a capa na primeira tela com o botão à vista; no celular, a barra fixa com a frase não cobre o fim da página); o link da
// frase (página e cabeçalho) abre a política sem aceitar, e o botão sobre o
// relatório de exemplo leva ao quiz sem aceitar; o clique no botão da página com o id_sessao no endereço (o primeiro pedido para
// fora é o gtm.js do GTM-T6L4QTB8, só o Google, pagina_limpa e origem_limpa sem o id_sessao, o endereço da barra limpo, só a análise
// concedida); uma rodada inteira pelo botão do cabeçalho (o mesmo id_sessao no início, no fim e no clique); teclado (o Tab chega
// ao botão e ao link da frase; o Enter no botão é o aceite); e um "recusado" guardado antes da v20, que não carrega nada até o
// clique (no celular, o do botão fixo do rodapé). Em todo contexto, o pedido a www.googletagmanager.com é respondido aqui com 404,
// como enquanto o contêiner não é publicado, e anotado como requisição para outro endereço: nenhum pedido ao Google sai da máquina.
// Tira prints em 375 e 1440 pixels em entregas/quizzes/quiz-01/prints/; em 360, nenhum. (Até a v19, também os do aviso, aviso-375 e aviso-1440.)
// Dados de pessoa de teste, marcados (#102): nome começando por TESTE, e-mail @teste.invalid.
// v12 da página (25/11/2026, #123; pedido 23, parte 23.4): a tela dos números só em quantidade (os textos novos, nenhum "%" além do
// "= n% de", o botão que só acende com os cinco e vendas podendo ser zero, a dica); as pessoas de teste escrevem a linha de
// pré-qualificados em número (200 · 100 e 30 · 15, os mesmos funis de antes, as mesmas notas); a pessoa de teste se chama Joana, não
// Marina, o nome do exemplo da página. O relatório de cada pessoa com os números dela, conferidos contra uma conta feita aqui à parte
// (contaAParte) e contra o perfil do painel da conversa gratuita, e o dinheiro na mesa igual ao que o lead score usou; sem empresa, o
// topo sem nome de empresa; casos novos: vendas zero (com empresa) e quem não lembra (o aviso de exemplo e nenhuma frase que dê o
// exemplo como dela); o funil pequeno da faixa c sem venda a mais; nada de NaN, Infinity, undefined ou negativo; o painel "Telas" e a
// abertura continuam com o exemplo. Prints novos: numeros, relatorio-pessoa e relatorio-exemplo, em 375 e 1440.
// v14 da página (25/11/2026, #124 e #125; pedido 24): (24.1) quem não lembra vê o funil pelas metas do método, dito como metas, sem
// volume, taxa nem valor em reais inventado, e com a estimativa dela do comparecimento; sem empresa, o topo diz "sua empresa", também
// pelo painel "Telas", e "Empresa Exemplo" não aparece em nenhum relatório; os três perfis do pedido (qualificado com números, faixa c
// sem números e não qualificado), com o que cada um vê na tela e um print de cada (perfil-qualificado, perfil-faixa-c-sem-numeros,
// perfil-nao-qualificado, em 375 e 1440). (24.2) o campo armadilha escondido, vazio e fora do Tab; o pacote com o bloco protecao
// (armadilha vazia e os segundos desde a abertura, conferidos contra o relógio do teste); um robô que preenche a armadilha leva a
// recusa do garçom (422) e vê o aviso, sem recusa em silêncio. (24.3) a abertura diz "Sempre gratuita". (24.4) o início do quiz
// leva utm_medium, utm_content e utm_term do endereço, saneadas como no fim.
// v15 da página (25/11/2026, #130; respostas do Otávio ao pedido 24): no ar, o botão "Telas" some. A montagem
// (entregas/prototipo-funil-01/montar-site.mjs) põe na página do site a meta safra-revisao = desligada; aqui ela é posta do mesmo
// jeito (a mesma linha, conferida contra a do montador) numa rodada à parte, nas três larguras: o painel "Telas" escondido e fora do
// Tab; o endereço com #relatorio, #relatorio-chute, #conversa ou #contato abre na abertura; a rodada inteira funciona (o fim do quiz
// gravado, a conversa e o relatório); e recarregar no relatório volta à abertura. Sem a meta (a entrega crua, para revisão), o painel
// e o #relatorio continuam como antes.
// v17 da página (04/12/2026; pedido 25 e o adendo do Google Analytics): o POST para /api/medicao também é interceptado e respondido
// aqui, e cada pacote passa pela conferência do garçom v8 (conferirMedicao). Seção nova, no fim: a rodada inteira como no ar, com a
// sessão e as cinco utm da landing (cada etapa vista vai ao banco uma vez, na ordem, com a ordem da lista, os segundos desde a abertura
// e as utm do inicio_quiz; o quiz_etapa do dataLayer com os mesmos valores; três tentativas barradas no contato, com os campos e os
// motivos, e o quiz_barreira de cada campo; nada do que a pessoa digitou ou respondeu sai; os avisos de antes ao dataLayer iguais);
// voltar uma tela não repete a etapa; no toque, uma barreira por toque; a escolha no aviso de cookies, uma vez por sessão; o cookie
// svs_equipe=1 põe equipe: true só no que vai ao banco; com o /api/medicao pendurado, fora do ar ou com 503, a rodada segue igual;
// aberta do arquivo, nada vai ao banco e o dataLayer recebe do mesmo jeito; o #relatorio e o painel "Telas" não contam como etapa.
// Antes de publicar (resposta do Otávio, 04/12/2026): no dataLayer, numeros e chute viram valores (ordem 11); no banco, nada muda
// (E1 e E9). A conversa, que até a v18 não ia ao dataLayer, vai desde a v19 como etapa 17 (pedido 27: aparece para todo mundo).
// A conferência "nenhum texto da oferta antiga" procura o nome WHATS inteiro (a constante da oferta antiga), e não mais qualquer
// texto que comece com WHATS: a v16 trouxe WHATSAPP_DIAGNOSTICO, o convite novo, e a conferência falhava por isso desde a v16.
// v20 da página (06/12/2026; pedido 29, #135, a versão b): versao_entrega 3 no início e no fim do quiz; a seção da medição refeita para
// o aceite no clique (acima); na seção v17, a escolha de cookies vira o primeiro clique num botão com data-aceite da sessão, sempre
// aceitou, uma vez (E4), e o aparelho da equipe entra pelo botão, sem aviso (E5).
// v21 da página (07/12/2026; pedido 30, #140): ao abrir, a visita sai antes do início do quiz, com as mesmas etiquetas, sessão e utm
// (item 1); e a seção 12b, em 375: o fbclid do endereço vai na visita, como veio, e só nela (o início do quiz e o clique sem ele,
// o fim do quiz com ele, como antes), nas conferências do garçom v9; fora do formato, ou sem ele, a visita vai sem o campo.
// v23 da página (09/12/2026; pedido 31, #144): a seção 12c, em 375: a visita e o início do quiz só com a página à vista. O navegador
// do teste, sem janela, mostra toda página como visível; por isso o estado da página (visibilityState, hidden e prerendering) é
// posto antes do programa dela rodar (opcoes.visibilidade em abrir) e a mudança é avisada como o navegador avisa. Os quatro casos
// do pedido (visível ao abrir; escondida ao abrir; escondida e depois visível; escondida até fechar) e a pré-renderização.
const { chromium } = require('playwright-core');
const path = require('path');
const fs = require('fs');
const http = require('http');
const { pathToFileURL } = require('url');
const { acharChromium } = require('./print.js');

const RAIZ = path.resolve(__dirname, '../../..');
const PASTA = path.join(RAIZ, 'entregas/quizzes/quiz-01/pagina');
const FONTES = path.join(RAIZ, 'nucleo/ferramentas/fontes');
const LISTA_FONTES = JSON.parse(fs.readFileSync(path.join(FONTES, 'fontes.json'), 'utf8')).quiz;
const BUSCA = '?utm_source=bio&utm_campaign=funil-01';
const ARQUIVO = 'file://' + path.join(PASTA, 'index.html') + BUSCA;
const PRINTS = path.join(RAIZ, 'entregas/quizzes/quiz-01/prints');
// v12 da página (#123): a pessoa de teste não se chama mais Marina, o nome do exemplo da página, para a conferência
// "nenhum valor de exemplo no relatório de quem fez o quiz" valer
const PESSOA = { nome: 'TESTE Joana', email: 'joana@teste.invalid', tel: '00900000000' };
const SESSAO_DA_LANDING = 'sessao-landing-teste-0001';
// copy v3 (M16; #122, 18/11/2026): a caixa cobre também o uso do e-mail e do WhatsApp, em código, para medir os anúncios da Meta
const CAIXA = 'Aceito receber o meu diagnóstico e o contato da equipe por WhatsApp, por mensagem ou ligação, e por e-mail, e o uso do meu e-mail e do meu WhatsApp, em código, para medir os anúncios da Meta.';
const NOTA_LEAD_SCORE = 'Anotado. Seu interesse fica registrado com o seu diagnóstico.';
// A conversa gratuita com o Junior (v8): os textos aprovados pelo Otávio, letra por letra, com o nome do teste (Joana)
const CONVERSA = {
  fala: 'Antes de abrir o seu diagnóstico, uma pergunta, Joana.',
  pergunta: 'Quer uma conversa gratuita comigo? Eu te apresento um plano de ação de 90 dias para aumentar a eficácia do sistema de vendas da sua empresa.',
  opcoes: ['Sim, eu quero', 'Agora não'],
  sim: 'Fechou, Joana. Em alguns minutos alguém do meu time chama você no WhatsApp para marcar.',
  nao: 'Tudo bem, Joana. O seu diagnóstico está pronto.',
  botao: 'Ver meu diagnóstico'
};
// #138 (07/12/2026): quem não se qualificou vê a mesma conversa do qualificado, a pergunta e a resposta do "Sim" (até aqui, a opção b da v19, #134)
const CONVERSA_NAO = { pergunta: CONVERSA.pergunta, sim: CONVERSA.sim };
// Os textos da opção b (v19, #134), que não podem sobrar na tela
const CONVERSA_OPCAO_B = ['Quer conversar com o meu time sobre o seu diagnóstico?', 'a gente olha com você por onde começar com o que você já tem', 'Alguém do meu time chama você no WhatsApp.'];
// O nome da Análise (#137, 07/12/2026; ficha-de-fatos#analise-nome-publico v13) e o de antes, que não pode sobrar
const NOME_ANALISE = 'Análise Estratégica do Funil';
const NOME_ANTES = 'Análise Estratégica do Sistema de Vendas';
// Textos da oferta antiga do plano de 90 dias (até a v7), que não podem sobrar
const OFERTA_ANTIGA = ['Quer receber o seu plano de ação de 90 dias?', 'Quero ver como é', 'recado rápido', 'placeholder · vídeo', 'Envie o meu plano de ação.'];
const CONVITE_WHATSAPP = 'Quer conversar sobre o seu diagnóstico?';
const DESTINO_WHATSAPP = 'https://wa.me/554723981220?text=Oi%2C%20fiz%20o%20diagn%C3%B3stico%20de%20vendas%20da%20Safra%20e%20quero%20conversar.';
// O fim que saiu de todos os relatórios na v9: o vídeo, os dois botões e o rodapé (textos e peças)
const FIM_ANTIGO = { textos: ['1 minuto com o Junior', 'vídeo do Junior', 'Compartilhar', 'Baixar PDF', 'Metas usadas', 'Final do quiz'],
  pecas: ['.video-bloco', '.video', '.acoes', '.rodape', 'footer'] };
const RELATORIOS = ['relatorio', 'relatorio-nao', 'relatorio-chute', 'relatorio-saudavel', 'relatorio-saudavel-nao'];
const FORMATO_SESSAO = /^sessao-[a-z0-9-]{1,60}$/;
// nada disto pode aparecer no console da página
const DADO_PESSOAL = /TESTE|teste\.invalid|90000|pacote fim_quiz|"pessoa"/;

// Servidorzinho só para o teste: serve a pasta da página em /analise/ e as fontes da lista em /analise/fontes/, nada mais;
// v20: e uma página mínima em /politica-de-privacidade/, para o link da frase abrir uma página de verdade (com 404 vazio,
// o Chromium do playwright-core 1.49 mostra a página de erro dele, e o endereço da aba vira chrome-error://)
const TIPOS = { '.html': 'text/html; charset=utf-8', '.jpg': 'image/jpeg', '.woff2': 'font/woff2' };
function servir() {
  const srv = http.createServer((req, res) => {
    const u = new URL(req.url, 'http://127.0.0.1');
    if (u.pathname === medicao.FRASE_DO_ACEITE.link.endereco) {
      res.writeHead(200, { 'Content-Type': TIPOS['.html'] });
      return res.end('<!DOCTYPE html><html lang="pt-BR"><meta charset="utf-8"><title>Política de privacidade</title><p>Política de privacidade (página mínima do teste)</p></html>');
    }
    let arq = null;
    const fonte = u.pathname.startsWith('/analise/fontes/') && LISTA_FONTES.find(f => '/analise/fontes/' + f.arquivo === u.pathname);
    if (fonte) arq = path.join(FONTES, 'node_modules', fonte.pacote, 'files', fonte.arquivo);
    else {
      const nome = u.pathname === '/analise/' ? 'index.html' : u.pathname.startsWith('/analise/') ? u.pathname.slice(9) : null;
      arq = nome && path.join(PASTA, path.normalize(nome));
      if (arq && !arq.startsWith(PASTA)) arq = null;
    }
    if (!arq || !fs.existsSync(arq) || fs.statSync(arq).isDirectory()) { res.writeHead(404); return res.end(); }
    res.writeHead(200, { 'Content-Type': TIPOS[path.extname(arq)] || 'application/octet-stream' });
    // A página vai com o bloco da medição, como no site montado (o mesmo medicao.mjs da montagem; v9 do protótipo)
    if (arq === path.join(PASTA, 'index.html')) return res.end(medicao.acrescentarMedicao(fs.readFileSync(arq, 'utf8')));
    fs.createReadStream(arq).pipe(res);
  });
  return new Promise(ok => srv.listen(0, '127.0.0.1', () => ok(srv)));
}

// Exemplo de conferência de base/lead-score.md (v3, mesmos pontos da v2):
// faturamento R$ 500 mil a R$ 1,5 milhão (15) · venda média R$ 10 mil (15) · 2 ou 3 vendedores (10) · 200 leads (10)
// CRM em dia (10) · dono (15) · dinheiro na mesa de 4 vezes o custo mensal (15) · tentativas "1 ou 2" e sobra "Alguns" (6) = 96
// O funil 200 · 100 · 50 · 40 · 2 (até a v11 da página, 200 · 50% · 50 · 40 · 2), com venda de R$ 10 mil, deixa 6 vendas na mesa: R$ 60 mil = 4 × (R$ 45 mil ÷ 3).
// Primeiro contato "Em até 1 hora" vale 0, para os sinais somarem os 6 do exemplo.
const EXEMPLO = {
  ramo: 'Serviços para empresas', faturamento: 'R$ 500 mil a R$ 1,5 milhão', vendedores: '2 ou 3',
  'quem-marca': 'Sim. O vendedor faz tudo', ticket: '10000', origem: 'Indicação de clientes',
  crm: 'Sim, e o time atualiza todo dia', cargo: 'Dono(a) ou sócio(a)',
  numeros: ['200', '100', '50', '40', '2'], causa: 'Em até 1 hora', causa2: '1 ou 2', causa3: 'Alguns'
};
const ELIMINATORIO = Object.assign({}, EXEMPLO, { faturamento: 'Menos de R$ 50 mil' });
// Faixa c que passa no corte do Júnior (fatura a partir de R$ 50 mil e tem vendedor):
// faturamento 5 · venda de R$ 6 mil 5 · 1 vendedor 3 · 30 leads 0 · sem CRM 0 · vendedor 2 · funil 30 · 15 · 5 · 4 · 1 (até a v11, 30 · 50% · 5 · 4 · 1),
// que na meta continua com 1 venda (dinheiro na mesa zero, "menos de 0,5": 3) · sinais 6 = 24, faixa c.
const FAIXA_C = Object.assign({}, EXEMPLO, {
  faturamento: 'R$ 50 mil a R$ 150 mil', ticket: '6000', vendedores: '1', crm: 'Não. Fica no WhatsApp e na cabeça de cada um',
  cargo: 'Vendedor(a)', numeros: ['30', '15', '5', '4', '1']
});
// v18 (#132): o eliminatório só pelo valor médio (venda de R$ 4 mil, abaixo dos R$ 5 mil do lead score), com faturamento e vendedor
const VALOR_MEDIO_BAIXO = Object.assign({}, EXEMPLO, { ticket: '4000' });
// v12 (#123): vendas zero, com o nome da empresa (o topo do relatório mostra a empresa); e quem não lembra dos números
const VENDAS_ZERO = Object.assign({}, EXEMPLO, { numeros: ['200', '100', '50', '40', '0'], empresa: 'TESTE Padaria' });
const NAO_LEMBRA = Object.assign({}, EXEMPLO, { lembra: 'Não', chute: 'Mais de 75%' });
// v12: o funil saudável (o da faixa b do ensaio), qualificado e, com o faturamento do eliminatório, não qualificado; e números fora de ordem
const SAUDAVEL = Object.assign({}, EXEMPLO, { numeros: ['200', '100', '50', '40', '10'] });
const SAUDAVEL_NAO = Object.assign({}, SAUDAVEL, { faturamento: 'Menos de R$ 50 mil' });
const FORA_DE_ORDEM = Object.assign({}, EXEMPLO, { numeros: ['200', '250', '50', '40', '2'], foraDeOrdem: true });
// v14 (pedido 24, 24.1): a faixa c sem números (a mesma pessoa da FAIXA_C, que responde "Não" e chuta 60% no comparecimento):
// o lead score troca os 0 dos leads por 5 ("não lembra") e os 3 do dinheiro na mesa por 7 ("sem números"): 24 - 3 + 5 + 7 = 33, faixa c
const FAIXA_C_SEM = Object.assign({}, FAIXA_C, { lembra: 'Não', chuteN: '60' });
// O dinheiro na mesa no lead score (base/lead-score.md v3): dinheiro na mesa por mês ÷ custo mensal (ficha-de-fatos#preco-avancada
// R$ 45 mil ÷ 3 = R$ 15 mil): 1 ou mais vale 15, 0,5 ou mais vale 8, menos vale 3. A nota é a soma das outras partes (fixas para cada
// pessoa de teste) com essa. A página não expõe a conta do lead score, então a nota recebida no pacote é a prova.
const pontosMesaT = mesa => mesa / 15000 >= 1 ? 15 : mesa / 15000 >= 0.5 ? 8 : 3;
// as outras partes: EXEMPLO e os que copiam dele 81 (96 menos os 15 do dinheiro na mesa); FAIXA_C 21 (24 menos 3); com o eliminatório, 15 a menos
const notaT = (base, r) => base + pontosMesaT(contaAParte(r.numeros, r.ticket).extraR);

// ··· v12 da página (#123, pedido 23): os números da pessoa no relatório ···
// A conta do relatório refeita aqui, à parte (não usa a da página), com as metas de ficha-de-fatos#metas-por-etapa (50 · 50 · 75 · 20):
// vendas de hoje, vendas com as etapas fracas na meta, dinheiro na mesa e a etapa que mais pesa (a de maior ln(meta ÷ taxa);
// com taxa zero, ela leva tudo).
const METAS_T = [50, 50, 75, 20];
const PERFIS_T = ['Semente fraca', 'Lead esfriando na fila', 'Agenda furada', 'Conversa sem fechamento'];
const pctT = n => n.toLocaleString('pt-BR', { maximumFractionDigits: 1 }) + '%';
const milT = n => 'R$ ' + Math.round(n / 1000).toLocaleString('pt-BR') + ' mil';
function contaAParte(numeros, ticket) {
  const v = numeros.map(Number), t = [1, 2, 3, 4].map(i => v[i] / v[i - 1] * 100);
  const fracas = [0, 1, 2, 3].filter(i => t[i] < METAS_T[i]);
  const hoje = Math.floor(v[4] + 1e-9);
  const naMeta = Math.floor(v[0] * t.reduce((a, x, i) => a * (fracas.includes(i) ? METAS_T[i] : x) / 100, 1) + 1e-9);
  const peso = i => t[i] === 0 ? Infinity : Math.log(METAS_T[i] / t[i]);
  let principal = null;
  fracas.forEach(i => { if (principal === null || peso(i) > peso(principal)) principal = i; });
  return { leads: v[0], taxas: t, fracas, hoje, naMeta, extraV: naMeta - hoje, extraR: (naMeta - hoje) * Number(ticket),
    perfil: principal === null ? 'Funil redondo, pouca semente' : PERFIS_T[principal] };
}
// Textos da tela dos números (copy v4, 5.2; proposta do mentor) e do relatório de quem não lembra (copy v4; #123)
const NUMEROS_T = {
  pergunta: 'Pense em um mês normal e escreva cada número como lembrar.',
  ajuda: 'Em quantidade, não em porcentagem: quantos leads chegaram, quantos marcaram a conversa, quantos compraram. Número aproximado já serve.',
  dica: 'Preencha os cinco números para seguir. Só as vendas podem ser zero. Se não lembrar de algum, toque no ✎ da pergunta anterior e responda “Não”.'
};
// o título leva o primeiro nome do contato (no teste, TESTE, de TESTE Joana)
// v14 (pedido 24, 24.1; #125): o relatório de quem não lembra, pelas metas do método (copy v6, "Relatório de quem não lembra";
// proposta do mentor). O título leva o primeiro nome do contato (no teste, TESTE, de TESTE Joana)
const METAS_TXT = ['metas do método · sem os seus números', 'TESTE, sem os seus números, este é o funil pelas metas do método.',
  'Cada etapa aparece com a meta do método, não com números da sua empresa. Com os cinco números de um mês, a leitura passa a ser a sua.',
  'As 4 etapas pelas metas do método', 'leads de referência · as sementes', 'vendas de cada 100 leads, pelas metas · os frutos',
  'dos leads viram venda quando as 4 etapas batem a meta.', 'O resumo do seu comercial, sem os números', 'Antes de consertar, contar',
  'Sai com os seus números.', 'Sem os cinco números, nenhum valor aparece aqui: um número inventado não ajuda a decidir nada.'];
const METAS_TAXAS = ['meta 50%', 'meta 50%', 'meta 75%', 'meta 20%'];
// frases e peças que dariam uma meta, ou um exemplo, como número dela ou do time dela
const PROIBIDAS_NAS_METAS = ['Suas 4 etapas', 'Onde sua equipe perde', 'Onde você respondeu', 'seus leads', 'estimativa · respostas por chute',
  'O que já funciona:', 'Dinheiro na mesa: ≈', 'Vocês sabem os números', 'confiança alta', 'exemplo', 'Exemplo', 'por mês'];
// valores de exemplo da página que não podem chegar a quem fez o quiz (23.3, itens 2 e 5)
const EXEMPLO_DA_PAGINA = ['R$ 120 mil', 'Empresa Exemplo', 'Marina', 'empresaexemplo'];
// e no histórico da conversa (as respostas que a página mostraria do exemplo se faltassem)
const EXEMPLO_NO_HISTORICO = ['marina@empresaexemplo.com.br', 'Marina', 'Empresa Exemplo', '+55 (11) 98765-4321'];
const QUEBRADO = /NaN|Infinity|undefined|(^|[\s(+])-\d/;

// Altura da janela em cada largura: 375 e 1440 como sempre; 360 com 640, o celular pequeno (medição, v9 do protótipo)
const ALTURA = { 375: 812, 360: 640, 1440: 900 };
let falhas = 0;
const conferir = (ok, texto) => { console.log((ok ? 'OK    ' : 'FALHOU') + ' · ' + texto); if (!ok) falhas++; };

// fim: lista de status que o garçom de mentira devolve em /api/fim-quiz, um por envio (o último se repete)
// evento: status de /api/evento, ou 'abortar' para a conexão cair
let garcom = null, medicao = null;
// O pedido a www.googletagmanager.com é respondido aqui com 404 em todo contexto (medição, v9 do protótipo), como o Google
// enquanto o contêiner não é publicado: nenhum pedido ao Google sai da máquina, e ele continua anotado em externas, para as
// conferências "nenhuma requisição para outro endereço" pegarem o vazamento. opcoes.referer abre a página como se viesse dali.
async function abrir(browser, largura, endereco, fim, evento, opcoes = {}) {
  // v17: opcoes.toque abre com tela de toque (o celular); opcoes.cookies põe cookies antes de abrir (o svs_equipe=1 da equipe)
  const ctx = await browser.newContext(Object.assign({ viewport: { width: largura, height: ALTURA[largura] || 900 }, reducedMotion: 'reduce' }, opcoes.toque ? { hasTouch: true } : {}));
  if (opcoes.cookies) await ctx.addCookies(opcoes.cookies);
  const page = await ctx.newPage();
  await page.route('https://www.googletagmanager.com/**', rota => rota.fulfill({ status: 404, contentType: 'text/plain', body: '' }));
  const t = { ctx, page, pacotes: [], envios: [], eventos: [], medicoes: [], ordem: [], consoleTexto: [], externas: [], pedidos: [] };
  page.on('console', m => t.consoleTexto.push(m.text()));
  await page.route('**/api/fim-quiz', async rota => {
    const r = rota.request();
    t.envios.push({ metodo: r.method(), tipo: r.headers()['content-type'], endereco: r.url() });
    let pacote = null;
    try { pacote = JSON.parse(r.postData()); } catch (e) {}
    t.pacotes.push(pacote);
    const status = fim[Math.min(t.envios.length - 1, fim.length - 1)];
    t.ordem.push('fim:' + status);
    await rota.fulfill({ status, contentType: 'application/json', body: status === 201 ? '{"ok":true}' : '{"ok":false,"erro":"servico indisponivel"}' });
  });
  await page.route('**/api/evento', async rota => {
    const r = rota.request();
    let pacote = null;
    try { pacote = JSON.parse(r.postData()); } catch (e) {}
    t.eventos.push({ metodo: r.method(), tipo: r.headers()['content-type'], endereco: r.url(), pacote });
    t.ordem.push('evento:' + (pacote && pacote.evento && pacote.evento.tipo));
    if (evento === 'abortar') return rota.abort();
    await rota.fulfill({ status: evento, contentType: 'application/json', body: evento === 201 ? '{"ok":true}' : '{"ok":false,"erro":"servico indisponivel"}' });
  });
  // v17: a medição das etapas (garçom v8). opcoes.medicao: o status (201 por padrão), 'abortar' (a conexão cai) ou 'pendurar' (nunca responde)
  await page.route('**/api/medicao', async rota => {
    const r = rota.request();
    let pacote = null;
    try { pacote = JSON.parse(r.postData()); } catch (e) {}
    t.medicoes.push({ metodo: r.method(), tipo: r.headers()['content-type'], pacote });
    if (opcoes.medicao === 'pendurar') return;
    if (opcoes.medicao === 'abortar') return rota.abort();
    const status = opcoes.medicao || 201;
    await rota.fulfill({ status, contentType: 'application/json', body: status === 201 ? '{"ok":true}' : '{"ok":false,"erro":"servico indisponivel"}' });
  });
  page.on('request', r => {
    const u = r.url();
    t.pedidos.push(u);
    if (!u.startsWith('file://') && !u.startsWith('data:') && !u.startsWith(BASE)) t.externas.push(u);
  });
  // v15 (#130): a página com a meta que a montagem põe no site (o painel "Telas" desligado), como no ar
  if (opcoes.semRevisao) await page.route(u => u.pathname === '/analise/', async rota => {
    const resp = await rota.fetch();
    await rota.fulfill({ response: resp, body: (await resp.text()).replace(/<title[\s>]/i, m => META_REVISAO + '\n' + m) });
  });
  // v23 (#144): opcoes.visibilidade = {estado, pre}, o estado da página antes do programa dela; __visibilidade(estado, pre) muda e avisa
  if (opcoes.visibilidade) await page.addInitScript(SIMULAR_VISIBILIDADE, opcoes.visibilidade);
  t.abertoEm = Date.now();
  await page.goto(endereco, opcoes.referer ? { referer: opcoes.referer } : undefined);
  return t;
}
let BASE = '';
// v23 (#144): o estado da página, posto antes do programa dela, e a mudança avisada como o navegador avisa
const SIMULAR_VISIBILIDADE = ({ estado, pre }) => {
  let e = estado, p = pre;
  const def = (k, g) => Object.defineProperty(Document.prototype, k, { configurable: true, get: g });
  def('visibilityState', () => e);
  def('hidden', () => e !== 'visible');
  def('prerendering', () => p);
  window.__visibilidade = (novoEstado, novoPre) => {
    const ativou = p && !novoPre, mudou = e !== novoEstado;
    e = novoEstado; p = novoPre;
    if (ativou) document.dispatchEvent(new Event('prerenderingchange'));
    if (mudou) document.dispatchEvent(new Event('visibilitychange'));
  };
};
// v15 (#130): a mesma linha que a montagem põe na página do site (conferida contra montar-site.mjs no começo da rodada)
const META_REVISAO = '<meta name="safra-revisao" content="desligada">';
const semDadoNoConsole = t => t.consoleTexto.every(x => !DADO_PESSOAL.test(x));
// v20 (#135): o clique em "Fazer a Análise" é o aceite e carrega o Tag Manager; fora isso, nada para outro endereço
const soOCarregador = t => t.externas.every(u => u === medicao.ENDERECO_GTM);
const naTela = (page, id) => page.waitForFunction(i => location.hash === '#' + i, id, { timeout: 15000 });
const opcao = (page, valor) => page.locator('[data-corpo] .opcao[data-valor="' + valor + '"]').click();
// Prints só em 375 e 1440, como sempre; em 360 os casos rodam sem print
const print = (page, nome, largura) => largura === 360 ? Promise.resolve() : page.screenshot({ path: path.join(PRINTS, nome + '-' + largura + '.png'), fullPage: true });
const doTipo = (t, tipo) => t.eventos.filter(e => e.pacote && e.pacote.evento && e.pacote.evento.tipo === tipo);
const espera = ms => new Promise(ok => setTimeout(ok, ms));
// A conversa gratuita (v8): o que está na tela, a fala nova do Junior depois da resposta e o que sobrou da oferta antiga
const lerConversa = page => page.evaluate(antigos => {
  const falas = [...document.querySelectorAll('.conversa .balao--bot .fala')].map(e => e.innerText.trim());
  const atual = document.querySelector('.conversa .balao--atual .pergunta__q');
  const ops = [...document.querySelectorAll('[data-corpo] .opcao')].map(e => e.innerText.trim());
  const bt = document.querySelector('[data-corpo] [data-acao="ver-diagnostico"]');
  const eu = [...document.querySelectorAll('.conversa .balao--eu')].map(e => e.innerText.trim());
  const texto = document.body.innerText;
  return { falas, pergunta: atual ? atual.innerText.trim() : null, ops, botao: bt ? bt.innerText.replace(/\s+/g, ' ').trim() : null,
    botaoSeta: !!(bt && bt.classList.contains('botao') && bt.querySelector('.seta')), foco: !!bt && document.activeElement === bt,
    eu: eu[eu.length - 1] || '', sobras: antigos.filter(x => texto.includes(x)) };
}, OFERTA_ANTIGA);
const lerRelatorio = page => page.evaluate(([antigos, chamada, fimAntigo]) => {
  const texto = document.body.innerText;
  const rel = document.querySelector('.relatorio');
  const textoRel = rel ? rel.textContent : '';
  const acoes = [...document.querySelectorAll('.relatorio .cta [data-acao]')].map(el => el.dataset.acao);
  const links = [...document.querySelectorAll('.relatorio .cta a[data-acao="whats"]')];
  const link = links[0];
  return { hash: location.hash, cta: document.querySelectorAll('.relatorio .cta').length, chamada: textoRel.includes(chamada),
    botoes: acoes.filter(a => ['whats', 'marcar', 'interesse', 'agora-nao'].includes(a)),
    whatsapp: links.length === 1 && link.getClientRects().length > 0 && link.target === '_blank' &&
      link.relList.contains('noopener') && link.relList.contains('noreferrer') && link.getAttribute('href'),
    qualificado: !!document.querySelector('.relatorio .rel-topo h1'), sobras: antigos.filter(x => texto.includes(x)),
    tem: !!rel, fim: fimAntigo.textos.filter(x => textoRel.toLowerCase().includes(x.toLowerCase())).concat(fimAntigo.pecas.filter(x => rel && rel.querySelector(x))) };
}, [OFERTA_ANTIGA, CONVITE_WHATSAPP, FIM_ANTIGO]);
const conferirConviteWhatsApp = (rel, onde) => conferir(rel.cta === 1 && rel.chamada &&
  rel.botoes[0] === 'whats' && rel.whatsapp === DESTINO_WHATSAPP, onde + ': convite principal para o WhatsApp da Safra em outra aba, com mensagem fixa');

async function ativarWhatsAppSemNavegar(page) {
  const link = page.locator('.relatorio a[data-acao="whats"]');
  if (await link.count() !== 1) return false;
  await page.evaluate(() => {
    document.addEventListener('click', e => {
      window.whatsappNavegacaoNativa = !e.defaultPrevented;
      e.preventDefault();
    }, { once: true });
  });
  await link.press('Enter');
  return page.evaluate(() => window.whatsappNavegacaoNativa === true);
}
// v9: o relatório que está na tela termina no dinheiro na mesa ou na chamada, sem o vídeo, os botões e o rodapé
const semFimAntigo = (rl, onde) => conferir(rl.tem && rl.fim.length === 0, 'fim do relatório (v9): ' + onde + ' sem o vídeo, sem "Compartilhar" e "Baixar PDF" e sem o rodapé' + (rl.fim.length ? ' (sobrou: ' + rl.fim.join(' | ') + ')' : ''));

// v12 (#123): o que o relatório na tela mostra, peça por peça
const lerNumerosDoRelatorio = page => page.evaluate(() => {
  const q = s => document.querySelector('.relatorio ' + s), qs = s => [...document.querySelectorAll('.relatorio ' + s)];
  const ponta = qs('.haste__ponta b').map(e => e.textContent.trim());
  return { texto: (q('') || document.querySelector('.relatorio') || { textContent: '' }).textContent, olho: (q('.rel-topo .olho') || { textContent: '' }).textContent.trim(),
    leads: ponta[0], vendas: ponta[ponta.length - 1], taxas: qs('.etapa__taxa').map(e => e.textContent.trim()),
    mesa: (q('.mesa__valor') || { textContent: '' }).textContent.trim(), nota: (q('.mesa__nota') || { textContent: '' }).textContent,
    tabela: qs('.tabela tbody tr').map(tr => tr.textContent.trim()),
    chip: (q('.perfil-chip b') || { textContent: '' }).textContent.trim(), h1: (q('h1') || { textContent: '' }).textContent.trim() };
});
// O perfil do funil no painel da conversa gratuita (no celular o painel fica na outra aba: lido pelo texto, sem abrir)
const lerPerfilDoPainel = page => page.evaluate(() => ({ volumes: [...document.querySelectorAll('#painelFunil .barras__eixo b')].map(e => e.textContent.trim()),
  historico: (document.querySelector('.conversa') || {}).textContent || '', cab: (document.querySelector('.perfil-funil__cab') || {}).textContent || '',
  nome: (document.querySelector('.perfil-funil__nome') || {}).textContent || '', sub: (document.querySelector('.perfil-funil__sub') || {}).textContent || '',
  painel: (document.querySelector('.painel') || {}).textContent || '' }));
// A conversa gratuita de quem respondeu "Sim": o perfil e os volumes do gráfico do painel são os dela, e o histórico sem valor de exemplo
function conferirConversaDaPessoa(pf, r, rotulo) {
  const k = contaAParte(r.numeros, r.ticket);
  conferir(!!pf, rotulo + ': a pessoa passa pela conversa gratuita');
  if (!pf) return;
  const vol = r.numeros.map(n => Number(n).toLocaleString('pt-BR'));
  conferir(pf.cab === 'Perfil do funil' && pf.nome === k.perfil, rotulo + ': o painel com o perfil do funil da pessoa, pela conta à parte (' + pf.cab + ': ' + pf.nome + ')');
  conferir(JSON.stringify(pf.volumes) === JSON.stringify(vol), rotulo + ': os volumes do gráfico do painel são os digitados (' + pf.volumes.join(' · ') + ')');
  const sobra = EXEMPLO_NO_HISTORICO.filter(x => pf.historico.includes(x));
  conferir(sobra.length === 0, rotulo + ': o histórico da conversa sem valor de exemplo da página' + (sobra.length ? ' (sobrou: ' + sobra.join(' | ') + ')' : ''));
}
// O relatório de quem respondeu "Sim" com os números dela: confere contra a conta à parte, e nada do exemplo da página
function conferirRelatorioDaPessoa(rl, r, rotulo, perfilNaConversa) {
  const k = contaAParte(r.numeros, r.ticket);
  const leads = k.leads.toLocaleString('pt-BR');
  conferir(rl.leads === leads && rl.vendas === String(k.hoje), rotulo + ': a haste com os leads e as vendas da pessoa (' + rl.leads + ' leads, ' + rl.vendas + ' vendas; conta à parte ' + leads + ' e ' + k.hoje + ')');
  conferir(JSON.stringify(rl.taxas) === JSON.stringify(k.taxas.map(pctT)), rotulo + ': as quatro taxas da pessoa (' + rl.taxas.join(' · ') + '; conta à parte ' + k.taxas.map(pctT).join(' · ') + ')');
  if (!k.fracas.length) {
    const linhas = [100, 200, 400].map(x => { const v = Math.floor(x * k.hoje / k.leads + 1e-9); return '+' + x + '+' + v + milT(v * Number(r.ticket)); });
    conferir(JSON.stringify(rl.tabela) === JSON.stringify(linhas), rotulo + ': a tabela de crescimento com as taxas da pessoa (' + rl.tabela.join(' · ') + '; conta à parte ' + linhas.join(' · ') + ')');
    const geral = pctT(k.hoje / k.leads * 100), valor = 'R$ ' + Number(r.ticket).toLocaleString('pt-BR');
    conferir(rl.nota.includes(geral + ' dos leads viram venda') && rl.nota.includes('valor médio de ' + valor), rotulo + ': a nota com a taxa geral (' + geral + ') e o valor médio (' + valor + ') da pessoa');
  }
  if (k.fracas.length) {
    const mesa = k.extraV > 0 ? milT(k.extraR) : 'R$ 0';
    conferir(rl.mesa.startsWith(mesa + 'por mês') || rl.mesa.startsWith(mesa + ' por mês') || rl.mesa === mesa + 'por mês', rotulo + ': o dinheiro na mesa da conta à parte (' + mesa + '; na tela ' + rl.mesa + ')');
    const vd = n => n + (n === 1 ? ' venda' : ' vendas');
    conferir(rl.nota.includes('Hoje: ' + vd(k.hoje) + ',') && rl.nota.includes('Com as etapas na meta: ' + vd(k.naMeta) + ','), rotulo + ': a nota com as vendas de hoje e na meta (' + k.hoje + ' e ' + k.naMeta + ')');
  }
  conferir(rl.chip === k.perfil && (perfilNaConversa === undefined || perfilNaConversa === k.perfil), rotulo + ': o perfil do funil da conta à parte, o mesmo do painel da conversa gratuita (' + rl.chip + (perfilNaConversa !== undefined ? '; conversa ' + perfilNaConversa : '') + ')');
  const sobras = EXEMPLO_DA_PAGINA.filter(x => rl.texto.includes(x)).concat(rl.leads === '400' ? ['400 leads'] : []);
  conferir(sobras.length === 0, rotulo + ': nenhum valor de exemplo da página (400 leads, R$ 120 mil, Empresa Exemplo, Marina)' + (sobras.length ? ' (sobrou: ' + sobras.join(' | ') + ')' : ''));
  const quebra = rl.texto.match(QUEBRADO);
  conferir(!quebra, rotulo + ': o relatório inteiro sem NaN, Infinity, undefined nem número negativo' + (quebra ? ' (' + quebra[0] + ')' : ''));
  const partes = rl.olho.split(' · ');
  // v14 (pedido 24, 24.1): sem empresa, o topo diz "sua empresa" (até a v13, ficava sem nome de empresa)
  conferir(partes.length === 3 && partes[1] === (r.empresa || 'sua empresa'), rotulo + ': o topo ' + (r.empresa ? 'com a empresa informada' : 'com "sua empresa"') + ' (' + rl.olho + ')');
  return k;
}
// v14 (pedido 24, 24.1; #125): o relatório de quem não lembra, pelas metas do método. Confere os textos, as quatro metas, os 100 leads de
// referência, o topo com "sua empresa" (ou a empresa), que nenhum valor em reais aparece além do valor médio que a pessoa informou, que
// nada se diz exemplo nem número dela, os selos só das respostas e, na conversa gratuita, o painel sem perfil inventado.
async function conferirRelatorioMetas(page, cx, r, rotulo) {
  const rl = await lerNumerosDoRelatorio(page);
  const extra = await page.evaluate(() => ({ pes: [...document.querySelectorAll('.relatorio .etapa__pe span')].map(e => e.textContent.trim()),
    selos: [...document.querySelectorAll('.relatorio .selo-item.is-ganho')].map(e => e.textContent.trim()), cta: document.querySelectorAll('.relatorio .cta').length,
    hash: location.hash, ficha: (document.querySelector('.relatorio .rel-ficha') || { textContent: '' }).textContent }));
  const faltam = METAS_TXT.filter(x => !rl.texto.includes(x));
  conferir(faltam.length === 0, rotulo + ': o relatório das metas (selo, título, abertura, títulos, dinheiro na mesa e nota da copy v6)' + (faltam.length ? ' (faltou: ' + faltam.join(' | ') + ')' : ''));
  conferir(rl.leads === '100' && JSON.stringify(rl.taxas) === JSON.stringify(METAS_TAXAS), rotulo + ': a haste com 100 leads de referência e as quatro metas (' + rl.leads + '; ' + rl.taxas.join(' · ') + ')');
  const partes = rl.olho.split(' · ');
  conferir(partes.length === 3 && partes[1] === (r.empresa || 'sua empresa'), rotulo + ': o topo com ' + (r.empresa ? 'a empresa' : '"sua empresa"') + ' (' + rl.olho + ')');
  // fora a ficha do topo (as respostas dela, como o faturamento), o único valor em reais é o valor médio que ela informou
  const reais = (rl.texto.replace(extra.ficha, '').match(/R\$ ?\d[\d.]*(,\d+)?( mil| milhão| milhões)?/g) || []).map(x => x.replace(/\.$/, '')), ticket = 'R$ ' + Number(r.ticket).toLocaleString('pt-BR');
  conferir(reais.every(x => x === ticket), rotulo + ': fora a ficha com as respostas dela, nenhum valor em reais além do valor médio que ela informou (' + (reais.join(' | ') || 'nenhum') + ')');
  conferir(rl.mesa === 'Sai com os seus números.', rotulo + ': o dinheiro na mesa sem valor ("' + rl.mesa + '")');
  const textos = rl.texto + (cx ? cx.perfil.painel : '');
  const ditas = PROIBIDAS_NAS_METAS.filter(x => textos.includes(x)).concat(EXEMPLO_DA_PAGINA.filter(x => textos.includes(x)));
  conferir(ditas.length === 0, rotulo + ': no relatório e no painel da conversa, nada dito como exemplo nem como número dela, e nenhum valor de exemplo da página' + (ditas.length ? ' (sobrou: ' + ditas.join(' | ') + ')' : ''));
  conferir(!extra.selos.some(x => ['Semente boa', 'Agenda que comparece', 'Fechador', 'Mede o funil'].includes(x)), rotulo + ': só os selos que saem das respostas, nenhum das taxas (' + (extra.selos.join(', ') || 'nenhum') + ')');
  if (cx) {
    conferir(cx.perfil.cab === 'Perfil do funil' && cx.perfil.nome === 'Sem os seus números' && cx.perfil.sub === 'Com os cinco números de um mês, o perfil do seu funil aparece.', rotulo + ': na conversa gratuita, o painel não inventa perfil (' + cx.perfil.nome + ')');
    const hist = EXEMPLO_NO_HISTORICO.filter(x => cx.perfil.historico.includes(x));
    conferir(hist.length === 0, rotulo + ': o histórico da conversa sem valor de exemplo da página' + (hist.length ? ' (sobrou: ' + hist.join(' | ') + ')' : ''));
  }
  conferir(!QUEBRADO.test(rl.texto), rotulo + ': o relatório sem NaN, Infinity, undefined nem número negativo');
  return Object.assign(rl, { etapaPes: extra.pes, selos: extra.selos, cta: extra.cta, hash: extra.hash });
}
// Depois do "Enviar" do contato (v19; #134): todos passam pela conversa gratuita. Lê o painel e a pergunta, responde "Agora não"
// e abre pelo botão dela o relatório de cada um (relatorio, relatorio-nao, relatorio-saudavel ou relatorio-saudavel-nao).
// Até a v18, só o qualificado com etapa abaixo da meta passava pela conversa
const RELATORIOS_DO_FIM = ['#relatorio', '#relatorio-nao', '#relatorio-saudavel', '#relatorio-saudavel-nao'];
async function ateORelatorio(t) {
  await naTela(t.page, 'conversa');
  await t.page.waitForTimeout(300);
  const conversa = { perfil: await lerPerfilDoPainel(t.page), texto: await t.page.evaluate(() => document.querySelector('.conversa').textContent),
    pergunta: (await lerConversa(t.page)).pergunta };
  await opcao(t.page, 'Agora não');
  await t.page.locator('[data-corpo] [data-acao="ver-diagnostico"]').click({ timeout: 15000 });
  await t.page.waitForFunction(h => h.includes(location.hash), RELATORIOS_DO_FIM, { timeout: 15000 });
  await t.page.waitForTimeout(300);
  return conversa;
}
// A tela dos números (v12; #123): só em quantidade, os textos novos, o botão que só acende com os cinco e a dica
async function conferirTelaNumeros(page, largura) {
  const rot = 'números (' + largura + ')';
  const tela = () => page.evaluate(() => {
    const bt = document.getElementById('seguirNums'), dica = document.getElementById('numsDica');
    return { pergunta: (document.querySelector('.balao--atual .pergunta__q') || {}).textContent, ajuda: (document.querySelector('.balao--atual .ajuda') || {}).textContent,
      livro: document.querySelector('.livro').textContent, botoesNoLivro: document.querySelectorAll('.livro button, [data-unidade]').length,
      fixas: document.querySelectorAll('.livro .alterna--fixa').length, desligado: !!bt && bt.disabled,
      dica: !!dica && !dica.hidden && dica.getBoundingClientRect().height > 0, dicaTexto: dica ? dica.textContent : '',
      tela: [document.querySelector('.balao--atual'), document.querySelector('[data-corpo]')].filter(Boolean).map(e => e.textContent).join(' ') };
  });
  const encher = async v => { for (let i = 0; i < 5; i++) await page.fill('#num' + i, v[i]); };
  let x = await tela();
  conferir(x.pergunta === NUMEROS_T.pergunta && x.ajuda === NUMEROS_T.ajuda, rot + ': a pergunta e a ajuda novas (copy v4, 5.2)');
  conferir(x.botoesNoLivro === 0 && x.fixas === 5 && !x.tela.includes('%'), rot + ': as cinco linhas só em quantidade, com o "nº" fixo, sem botão "%" e sem "%" em toda a pergunta (' + x.fixas + ' fixas, ' + x.botoesNoLivro + ' botões)');
  conferir(x.desligado && x.dica && x.dicaTexto === NUMEROS_T.dica, rot + ': com os campos vazios, o botão apagado e a dica nova perto dele');
  for (let i = 0; i < 5; i++) {
    const v = ['200', '100', '50', '40', '2']; v[i] = '';
    await encher(v); x = await tela();
    conferir(x.desligado && x.dica, rot + ': com a linha ' + (i + 1) + ' vazia, o botão continua apagado e a dica aparece');
  }
  for (let i = 0; i < 4; i++) {
    const v = ['200', '100', '50', '40', '2']; v[i] = '0';
    await encher(v); x = await tela();
    conferir(x.desligado && x.dica, rot + ': com zero na linha ' + (i + 1) + ', o botão apagado e a dica aparece');
  }
  await encher(['200', '100', '50', '40', '0']);
  x = await tela();
  conferir(!x.desligado && !x.dica, rot + ': com os cinco preenchidos e vendas zero, o botão aceso e a dica some');
  const semConta = x.tela.replace(/= [\d.,]+% de/g, '');
  conferir(!semConta.includes('%') && !x.tela.includes('≈') && !x.tela.includes('Acima de 100'), rot + ': em toda a pergunta, o "%" só no "= n% de [etapa anterior]"; sem "≈" e sem "Acima de 100%"');
  await encher(FORA_DE_ORDEM.numeros);
  x = await tela();
  conferir(x.tela.includes('Maior que a etapa anterior') && !x.desligado && !x.dica, rot + ': fora de ordem (200 · 250 · 50 · 40 · 2), o aviso "Maior que a etapa anterior" aparece e o botão continua aceso (só aviso)');
  await encher(['', '', '', '', '']);
}

// Percorre da abertura até a tela de contato; devolve o que viu dos campos de número e do valor médio.
// entrada: 'botao' (o da abertura), 'cabecalho' (o do cabeçalho da landing-page-02) ou 'barra' (o fixo no rodapé, só no celular)
async function ateContato(page, r, largura, comPrints, entrada = 'botao') {
  const visto = {};
  await naTela(page, 'abertura');
  if (comPrints) await print(page, 'abertura', largura);
  if (entrada === 'barra') {
    await page.evaluate(() => window.scrollTo(0, document.documentElement.scrollHeight));
    await page.waitForFunction(() => document.body.hasAttribute('data-barra'), null, { timeout: 5000 });
    await page.locator('#barraSafra [data-acao="proximo"]').click();
  } else {
    await page.locator(entrada === 'cabecalho' ? '#cabSafra [data-acao="proximo"]' : '.abertura__copy [data-acao="proximo"]').click();
  }
  await naTela(page, 'nome');
  await page.fill('#nomeIn', 'Joana');
  await page.click('#seguir');
  await naTela(page, 'ramo'); await opcao(page, r.ramo);
  await naTela(page, 'faturamento');
  if (comPrints) await print(page, 'pergunta', largura);
  await opcao(page, r.faturamento);
  await naTela(page, 'vendedores'); await opcao(page, r.vendedores);
  await naTela(page, 'quem-marca'); await opcao(page, r['quem-marca']);
  await naTela(page, 'valor-medio');
  visto.ticketVazioDesligado = (await page.inputValue('#ticket')) === '' && await page.locator('#seguirTicket').isDisabled();
  await page.fill('#ticket', r.ticket);
  await page.click('#seguirTicket');
  await naTela(page, 'origem'); await opcao(page, r.origem);
  await page.click('[data-corpo] [data-acao="proximo"]');
  await naTela(page, 'crm'); await opcao(page, r.crm);
  await naTela(page, 'cargo'); await opcao(page, r.cargo);
  await naTela(page, 'lembra'); await opcao(page, r.lembra || 'Sim');
  if (r.lembra === 'Não') {
    await naTela(page, 'chute');
    if (r.chuteN) await page.fill('#chuteN', r.chuteN); else await opcao(page, r.chute);
    await page.click('[data-corpo] [data-acao="proximo"]');
  } else {
    await naTela(page, 'numeros');
    visto.numerosVazios = await page.evaluate(() => [0, 1, 2, 3, 4].every(i => document.getElementById('num' + i).value === ''));
    if (comPrints) await conferirTelaNumeros(page, largura);
    for (let i = 0; i < 5; i++) await page.fill('#num' + i, r.numeros[i]);
    if (r.foraDeOrdem) visto.foraDeOrdem = await page.evaluate(() => ({ aviso: document.querySelector('[data-corpo]').textContent.includes('Maior que a etapa anterior'), aceso: !document.getElementById('seguirNums').disabled }));
    if (comPrints) await print(page, 'numeros', largura);
    await page.click('[data-corpo] [data-acao="proximo"]');
  }
  await naTela(page, 'causa'); await opcao(page, r.causa);
  await naTela(page, 'causa2'); await opcao(page, r.causa2);
  await naTela(page, 'causa3'); await opcao(page, r.causa3);
  await naTela(page, 'contato');
  await page.fill('#nome', PESSOA.nome);
  await page.fill('#email', PESSOA.email);
  await page.fill('#tel', PESSOA.tel);
  if (r.empresa) await page.fill('#empresa', r.empresa);
  return visto;
}

(async () => {
  const { conferirPacote, conferirEvento, conferirProtecao, conferirMedicao, sanearEvento } = await import(pathToFileURL(path.join(RAIZ, 'entregas/garcom/garcom.mjs')).href);
  // v23 (#144): sanearEvento, para conferir a marca do clique na visita que sai quando a página aparece
  garcom = { conferirPacote, conferirEvento, conferirProtecao, conferirMedicao, sanearEvento };
  medicao = await import(pathToFileURL(path.join(RAIZ, 'entregas/prototipo-funil-01/medicao.mjs')).href);
  fs.mkdirSync(PRINTS, { recursive: true });
  const srv = await servir();
  BASE = 'http://127.0.0.1:' + srv.address().port + '/';
  const PAGINA = BASE + 'analise/' + BUSCA;
  const browser = await chromium.launch({ executablePath: acharChromium() });

  // A barra fixa do rodapé (só no celular) aparece se, e só se, o botão da abertura está fora da tela ou sob o cabeçalho
  // (a regra da página, vigiarBotaoAbertura): vale com e sem o aviso de cookies, que, no alto, pode empurrar o botão para baixo da dobra
  const regraDaBarra = page => page.evaluate(async () => {
    await new Promise(ok => requestAnimationFrame(() => requestAnimationFrame(ok)));
    const b = document.getElementById('botaoAbertura').getBoundingClientRect(), cab = document.getElementById('cabSafra').getBoundingClientRect();
    // #143 (07/12/2026): "passou" é o botão acima, fora da tela pelo alto ou sob o cabeçalho; "abaixo", ainda fora da primeira tela
    const passou = b.bottom <= Math.max(0, cab.bottom), abaixo = b.top >= innerHeight;
    const aparece = document.body.hasAttribute('data-barra') && getComputedStyle(document.getElementById('barraSafra')).display !== 'none';
    return { passou, abaixo, aparece, celular: innerWidth < 900, botao: Math.round(b.top) + '-' + Math.round(b.bottom), visivel: Math.max(0, Math.round(Math.min(b.bottom, innerHeight) - Math.max(b.top, cab.bottom))) };
  });

  // v8: no arquivo da página (o programa inteiro, não só a tela), nenhum texto da oferta antiga do plano de 90 dias
  {
    const fonte = fs.readFileSync(path.join(PASTA, 'index.html'), 'utf8');
    // v17: WHATS é o nome inteiro da constante da oferta antiga; WHATSAPP_DIAGNOSTICO (o convite da v16) não é sobra
    const sobras = OFERTA_ANTIGA.concat(["'video-time'", "'plano-exemplo'", /\bWHATS\b/, 'planoVolta']).filter(x => x instanceof RegExp ? x.test(fonte) : fonte.includes(x));
    conferir(sobras.length === 0, 'arquivo da página: nenhum texto da oferta antiga do plano de 90 dias, nem as telas plano-exemplo e video-time (' + (sobras.length ? 'sobrou: ' + sobras.join(' | ') : OFERTA_ANTIGA.join(' | ')) + ')');
    // v9: o fim antigo dos relatórios também não sobra no programa (nem os estilos dele)
    const fimSobras = ['antes de decidir', '1 minuto com o Junior', 'avisoVideoRel', 'avisoAcoes', 'baixa o diagnóstico em PDF', 'Metas usadas', 'Final do quiz', 'video-bloco', 'class="rodape"', '.rodape{', '.acoes{', '.video{', 'const TRIAD', "case 'aviso'"].filter(x => fonte.includes(x));
    conferir(fimSobras.length === 0, 'arquivo da página (v9): nada do fim antigo dos relatórios (vídeo, "Compartilhar" e "Baixar PDF", rodapé) nem os estilos e trechos só dele' + (fimSobras.length ? ' (sobrou: ' + fimSobras.join(' | ') + ')' : ''));
  }

  for (const largura of [375, 360, 1440]) {
    console.log('\n· ' + largura + ' pixels' + (largura === 360 ? ', 640 de altura' : ''));

    // 1. Exemplo do lead score, caixa marcada (o padrão)
    let t = await abrir(browser, largura, PAGINA, [201], 201);
    conferir(await t.page.evaluate(() => document.compatMode) === 'CSS1Compat', 'doctype: modo padrão (CSS1Compat), não mais BackCompat (09.1)');
    // na abertura aparecem Inter, Space Grotesk e Geist (a do cabeçalho e do botão da landing-page-02); a de mão fica para o relatório
    const estadoFontes = await t.page.evaluate(async () => { await document.fonts.ready; return [...document.fonts].map(f => f.family.replace(/"/g, '') + ':' + f.status).join(', '); });
    conferir(['Inter', 'Space Grotesk', 'Geist'].every(n => estadoFontes.includes(n + ':loaded')), 'exemplo: Inter, Space Grotesk e Geist carregadas na abertura (' + estadoFontes + ')');
    const ab = await t.page.evaluate(() => {
      const vis = s => { const e = document.querySelector(s); return !!e && getComputedStyle(e).display !== 'none' && e.getBoundingClientRect().height > 0; };
      return { hash: location.hash, num: document.getElementById('protoNum').textContent, capa: !!document.querySelector('[data-ir="capa"]'),
        cab: vis('#cabSafra'), topo: vis('#topo'), logo: !!document.querySelector('#cabSafra .logo-safra, #cabSafra [role="img"]'),
        titulo: (() => { const e = document.querySelector('#cabSafra .cab-safra__titulo'), c = document.getElementById('cabSafra'); if (!e) return null;
          const r = e.getBoundingClientRect(), k = c.getBoundingClientRect();
          return { texto: e.textContent, alt: Math.round(k.height), dentro: r.left >= k.left && r.right <= k.right && r.top >= k.top && r.bottom <= k.bottom && e.scrollWidth <= e.clientWidth + 1 }; })(),
        botoes: [...document.querySelectorAll('#cabSafra .btn-safra, .abertura__copy .btn-safra')].map(b => b.textContent.trim()),
        comecar: document.body.textContent.includes('Começar diagnóstico'),
        telas: [...document.querySelectorAll('#protoLista [data-ir]')].map(b => b.dataset.ir + ':' + b.textContent.replace(/^\d+/, '').trim()) };
    });
    conferir(ab.hash === '#abertura' && ab.num === '1/25' && !ab.capa, 'abertura: o quiz abre nela, sem a capa (tela 1 de 25; ' + ab.hash + ', ' + ab.num + ')');
    conferir(ab.telas.includes('conversa:Conversa gratuita com o Junior') && !ab.telas.some(x => /^(plano|plano-exemplo|video-time):/.test(x)) && ab.telas.indexOf('conversa:Conversa gratuita com o Junior') === ab.telas.findIndex(x => x.startsWith('montando:')) + 1,
      'painel "Telas" (v8): "Conversa gratuita com o Junior" logo depois de "Montando o diagnóstico", sem as telas da oferta do plano, do exemplo do plano e do vídeo do time');
    conferir(await t.page.evaluate(() => { const v = document.querySelector('.previa'); return !!v && v.textContent.includes('Marina Souza') && v.textContent.includes('valor calculado no final'); }),
      'abertura (v12): o relatório de vitrine continua o de exemplo (Marina Souza), como antes');
    conferir(ab.cab && !ab.topo && !ab.logo && !!ab.titulo && ab.titulo.texto === 'Você já pagou pelas suas próximas vendas' && ab.titulo.dentro,
      'abertura (v13): cabeçalho da landing-page-02 com a headline "Você já pagou pelas suas próximas vendas" no lugar do logo do Safra, inteira dentro do cabeçalho (' + (ab.titulo ? ab.titulo.alt + ' pixels de altura' : 'sem headline') + '), no lugar do cabeçalho do quiz');
    conferir(ab.botoes.join('|') === 'Fazer a Análise|Fazer a Análise' && !ab.comecar, 'abertura: botões do cabeçalho e da página dizem "Fazer a Análise" (' + ab.botoes.join(' | ') + ')');
    // v14 (pedido 24, 24.3; #124): sem promoção nem cobrança depois. Pedido do Otávio de 07/12/2026 (#142): na lista curta, só
    // "Gratuito por pouco tempo" (ficha-de-fatos#analise-gratuidade, v14), sem o "8 minutos"
    const gratuidade = await t.page.evaluate(() => ({ meta: [...document.querySelectorAll('.abertura__meta li')].map(e => e.textContent.trim()), texto: document.body.innerText }));
    conferir(gratuidade.meta.join('|') === 'Gratuito por pouco tempo' && !/promoção|vai custar|R\$ 497|R\$ 4\.997/i.test(gratuidade.texto), 'abertura (#142): o fato curto diz só "Gratuito por pouco tempo", sem o "8 minutos", e a página não fala de promoção nem de cobrança depois (' + gratuidade.meta.join(' | ') + ')');
    await t.page.waitForTimeout(200);
    const rb = await regraDaBarra(t.page);
    conferir(!rb.aparece && !rb.passou, 'abertura, antes de rolar (#143): a barra do rodapé não aparece, mesmo com o botão da página abaixo da primeira tela, e não cobre nenhum texto da capa (botão ' + rb.botao + (rb.abaixo ? ', abaixo da tela' : ', ' + rb.visivel + ' pixels à vista') + '; barra ' + (rb.aparece ? 'aparece' : 'não aparece') + ')');
    // espera a entrada da tela (desliza alguns pixels) terminar; as animações sem fim (a luz dos botões) não contam
    await t.page.evaluate(() => Promise.all(document.getAnimations().filter(a => a.effect && a.effect.getComputedTiming().iterations !== Infinity).map(a => a.finished.catch(() => {}))));
    // A medida começa do alto (v20: sem o aviso de cookies, a abertura encosta no alto; até a v19, a medida começava com o aviso rolado para fora)
    await t.page.evaluate(() => window.scrollTo(0, 0)); await t.page.waitForTimeout(300);
    const antes =await t.page.evaluate(() => ['.abertura h1', '.abertura__lede', '#botaoAbertura', '.previa', '#cabSafra'].map(s => Math.round(document.querySelector(s).getBoundingClientRect().top)));
    await t.page.evaluate(() => window.scrollTo(0, document.documentElement.scrollHeight)); await t.page.waitForTimeout(400);
    const depois = await t.page.evaluate(() => ['.abertura h1', '.abertura__lede', '#botaoAbertura', '.previa', '#cabSafra'].map(s => Math.round(document.querySelector(s).getBoundingClientRect().top)));
    const comBarra = await t.page.evaluate(() => document.body.hasAttribute('data-barra') && getComputedStyle(document.getElementById('barraSafra')).display !== 'none');
    if (largura === 1440) {
      conferir(depois[0] === antes[0] && depois[1] === antes[1] && depois[2] === antes[2] && depois[3] < antes[3] && depois[4] === 0, 'abertura (computador): ao rolar, só o relatório se mexe; título, promessa, botão e cabeçalho ficam (' + antes.join(',') + ' → ' + depois.join(',') + ')');
      conferir(!comBarra, 'abertura (computador): a barra do rodapé não aparece');
    } else {
      conferir(antes[0] < antes[3] && depois[4] === 0, 'abertura (celular): o texto vem antes do relatório e o cabeçalho fica no alto (' + antes.join(',') + ' → ' + depois.join(',') + ')');
      conferir(comBarra, 'abertura (celular): rolando, o botão sai da tela e "Fazer a Análise" fica fixo no rodapé');
      // #143 (07/12/2026): rolando de 40 em 40 pixels, do alto ao fim, a barra nunca fica por cima de um texto da capa
      // (o selo, a headline, as pílulas, a sub-headline, a gratuidade, o bônus, o botão da página e a frase dele)
      const cobre = await t.page.evaluate(async () => {
        const quadro = () => new Promise(ok => requestAnimationFrame(() => requestAnimationFrame(ok)));
        const textos = [...document.querySelectorAll('.abertura__olho, .abertura__copy h1, .abertura__pilulas li, .abertura__lede, .abertura__meta li, .abertura__bonus, #botaoAbertura, .abertura__copy p.aceite')];
        const achados = [];
        for (let y = 0; y <= document.documentElement.scrollHeight; y += 40) {
          window.scrollTo(0, y); await quadro();
          if (!document.body.hasAttribute('data-barra')) continue;
          const bar = document.getElementById('barraSafra').getBoundingClientRect();
          for (const e of textos) { const r = e.getBoundingClientRect(); if (r.bottom > bar.top + 0.5 && r.top < bar.bottom && r.height > 0) achados.push(y + ':' + (e.className || e.tagName)); }
        }
        return achados;
      });
      conferir(cobre.length === 0, 'abertura (celular, #143): rolando do alto ao fim, o botão fixo do rodapé não cobre nenhum texto da capa' + (cobre.length ? ' (cobriu: ' + cobre.slice(0, 6).join(', ') + ')' : ''));
    }
    await t.page.evaluate(() => window.scrollTo(0, 0)); await t.page.waitForTimeout(300);
    await t.page.waitForTimeout(300);
    let ini = doTipo(t, 'inicio_quiz');
    const ei = ini[0] && ini[0].pacote.evento;
    conferir(ini.length === 1 && t.ordem[0] === 'evento:visita' && t.ordem[1] === 'evento:inicio_quiz', 'exemplo: uma visita (v21) e um início do quiz, nessa ordem, mandados quando o quiz abre (10.6; 18.5)');
    // v21 (pedido 30, #140): a visita do quiz, com as mesmas etiquetas, sessão e utm do início, sem fbclid (não há no endereço)
    { const vis = doTipo(t, 'visita'), ev = vis[0] && vis[0].pacote.evento;
      const iguais = ev && ei && ['funil', 'entrega', 'versao_entrega', 'utm_source', 'utm_campaign', 'utm_medium', 'utm_content', 'utm_term', 'id_sessao'].every(k => ev[k] === ei[k]);
      conferir(vis.length === 1 && iguais && !('fbclid' in ev) && Object.keys(vis[0].pacote).join() === 'evento' && garcom.conferirEvento(vis[0].pacote) === null && vis[0].endereco === BASE + 'api/evento',
        'exemplo (v21): a visita do quiz com as mesmas etiquetas, sessão e utm do início, sem pessoa e sem fbclid, nas conferências do garçom v9 (' + (vis[0] && garcom.conferirEvento(vis[0].pacote)) + ')'); }
    conferir(ini[0] && ini[0].metodo === 'POST' && ini[0].tipo === 'application/json' && ini[0].endereco === BASE + 'api/evento', 'exemplo: início do quiz por POST, application/json, na mesma origem (/api/evento)');
    conferir(ini[0] && garcom.conferirEvento(ini[0].pacote) === null, 'exemplo: início do quiz passa nas conferências do garçom v4 (' + (ini[0] && garcom.conferirEvento(ini[0].pacote)) + ')');
    conferir(ei && ei.funil === 'funil-01' && ei.entrega === 'quiz-01' && ei.versao_entrega === 3 && ei.utm_source === 'bio' && ei.utm_campaign === 'funil-01' && FORMATO_SESSAO.test(ei.id_sessao), 'exemplo: início com etiquetas funil-01, quiz-01, versão 3 (a b; v20), utm do endereço e sessão no formato do banco');
    conferir(ini[0] && Object.keys(ini[0].pacote).join() === 'evento', 'exemplo: início do quiz sem pessoa');
    conferir(ei && ei.utm_medium === '' && ei.utm_content === '' && ei.utm_term === '', 'exemplo (v14): sem utm_medium, utm_content e utm_term no endereço, o início leva as três vazias');
    let visto = await ateContato(t.page, EXEMPLO, largura, true);
    conferir(visto.numerosVazios, 'exemplo: campos de número começam vazios (14.4)');
    conferir(visto.ticketVazioDesligado, 'exemplo: valor médio vazio e "Continuar" desligado até ter valor (14.5)');
    conferir(await t.page.locator('#consAceite').isChecked(), 'exemplo: a caixa única já vem marcada (13.4)');
    conferir(await t.page.locator('input[type="checkbox"]').count() === 1, 'exemplo: uma caixa só');
    conferir(!(await t.page.locator('#consAviso').isVisible()), 'exemplo: com a caixa marcada, o aviso de desmarcada não aparece');
    conferir((await t.page.locator('#consentimento').innerText()).includes(CAIXA), 'exemplo: texto da caixa da copy v3 (M16; #122)');
    // v14 (pedido 24, 24.2): a armadilha existe, vazia, fora da tela, escondida do leitor de tela e fora da ordem do Tab
    const arm = await t.page.evaluate(() => {
      const e = document.getElementById('site'); if (!e) return null;
      const r = e.getBoundingClientRect();
      return { valor: e.value, fora: r.right <= 0 || r.bottom <= 0 || r.left >= innerWidth, tab: e.tabIndex, escondida: !!e.closest('[aria-hidden="true"]'), auto: e.getAttribute('autocomplete') };
    });
    conferir(!!arm && arm.valor === '' && arm.fora && arm.tab === -1 && arm.escondida && arm.auto === 'off', 'exemplo (v14): a armadilha está no formulário, vazia, fora da tela, com tabindex -1, autocomplete off e escondida do leitor de tela' + (arm ? '' : ' (não achou #site)'));
    await t.page.focus('#nome');
    const pelaTab = [];
    for (let i = 0; i < 12; i++) { await t.page.keyboard.press('Tab'); const id = await t.page.evaluate(() => document.activeElement.id || document.activeElement.tagName); pelaTab.push(id); if (id === 'enviar') break; }
    conferir(!pelaTab.includes('site') && pelaTab.includes('enviar'), 'exemplo (v14): do nome ao "Enviar" pelo Tab, o foco nunca passa pela armadilha (' + pelaTab.join(' → ') + ')');
    await print(t.page, 'contato-consentimento', largura);
    const antesDoEnvio = Date.now();
    await t.page.click('#enviar');
    await naTela(t.page, 'conversa');
    await t.page.waitForTimeout(300);
    // v12 (#123): o perfil do funil no painel da conversa gratuita sai da mesma conta do relatório
    const pfA = await lerPerfilDoPainel(t.page);
    conferirConversaDaPessoa(pfA, EXEMPLO, 'conversa (v12)');
    // v8: a conversa gratuita com o Junior, antes da resposta
    let cv = await lerConversa(t.page);
    conferir(cv.falas[cv.falas.length - 1] === CONVERSA.fala, 'conversa (v8): a fala do Junior antes da pergunta, com o nome ("' + cv.falas[cv.falas.length - 1] + '")');
    conferir(cv.pergunta === CONVERSA.pergunta, 'conversa (v8): a pergunta com o texto aprovado ("' + cv.pergunta + '")');
    conferir(cv.ops.join('|') === CONVERSA.opcoes.join('|') && !cv.botao, 'conversa (v8): as opções "Sim, eu quero" e "Agora não", e o botão do diagnóstico ainda não aparece (' + cv.ops.join(' | ') + ')');
    conferir(cv.sobras.length === 0, 'conversa (v8): nenhum texto da oferta antiga do plano na tela' + (cv.sobras.length ? ' (sobrou: ' + cv.sobras.join(' | ') + ')' : ''));
    let p = t.pacotes[0], e = t.envios[0];
    conferir(t.envios.length === 1, 'exemplo: um envio para /api/fim-quiz');
    conferir(e && e.metodo === 'POST' && e.tipo === 'application/json' && e.endereco === BASE + 'api/fim-quiz', 'exemplo: POST, application/json, na mesma origem (' + (e && e.endereco.replace(BASE, '/')) + ')');
    conferir(p && garcom.conferirPacote(p) === null, 'exemplo: o pacote passa nas conferências do garçom v4 (' + (p && garcom.conferirPacote(p)) + ')');
    conferir(p && p.evento.lead_score_nota === 96, 'exemplo: total 96 (veio ' + (p && p.evento.lead_score_nota) + ')');
    conferir(p && p.evento.lead_score_faixa === 'a', 'exemplo: faixa a (veio ' + (p && p.evento.lead_score_faixa) + ')');
    conferir(p && p.evento.lead_score_versao === 3, 'exemplo: lead_score_versao 3 (lead-score v3)');
    conferir(p && p.evento.tipo === 'fim_quiz' && p.evento.funil === 'funil-01' && p.evento.entrega === 'quiz-01' && p.evento.versao_entrega === 3, 'exemplo: etiquetas funil-01, quiz-01, versão 3 (a b; v20)');
    conferir(p && p.evento.utm_source === 'bio' && p.evento.utm_campaign === 'funil-01', 'exemplo: utm lidas do endereço (bio, funil-01)');
    conferir(p && ei && p.evento.id_sessao === ei.id_sessao, 'exemplo: o fim do quiz leva a mesma sessão do início');
    conferir(p && p.pessoa.consentimento_whatsapp === 'sim' && p.pessoa.consentimento_email === 'sim' && !!p.pessoa.consentimento_em, 'exemplo: a caixa preenche os dois consentimentos com o mesmo valor (#104)');
    conferir(p && p.pessoa.consentimento_texto.endsWith(CAIXA) && p.pessoa.consentimento_texto.includes('servem para três coisas') && p.pessoa.consentimento_texto.includes('nem para a gente, nem para a Meta'), 'exemplo: o texto aceito é o texto de antes da caixa (v3, com a Meta) e o da caixa');
    conferir(p && p.pessoa.nome === PESSOA.nome && p.pessoa.email === PESSOA.email, 'exemplo: pessoa de teste marcada (TESTE, @teste.invalid)');
    conferir(p && Object.keys(p).join() === 'pessoa,evento,protecao', 'exemplo (v14): pacote com pessoa, evento e protecao, nada mais');
    // os segundos desde a abertura, no relógio da página: entre o que o teste mediu até o clique e o que mediu depois do envio
    const dur = p && p.protecao ? p.protecao.duracao_s : null, minimo = Math.floor((antesDoEnvio - t.abertoEm) / 1000) - 2, maximo = Math.ceil((Date.now() - t.abertoEm) / 1000);
    conferir(p && p.protecao && p.protecao.armadilha === '' && Number.isInteger(dur) && dur >= minimo && dur <= maximo, 'exemplo (v14): protecao com a armadilha vazia e ' + dur + ' segundos desde a abertura (o teste mediu de ' + minimo + ' a ' + maximo + ')');
    const veredito = p && garcom.conferirProtecao(p);
    conferir(veredito === (dur >= 20 ? null : 'rapido-demais'), 'exemplo (v14): o garçom v7 deixaria passar com 20 segundos ou mais e recusaria antes (' + dur + ' s: ' + (veredito || 'passa') + '; o teste clica mais rápido do que gente)');
    conferir(!(await t.page.locator('#avisoEnvio').isVisible()), 'exemplo: nenhum aviso de falha');
    conferir(doTipo(t, 'interesse_pos_relatorio').length === 0, 'exemplo: nenhum clique mandado sem clique');
    // "Sim, eu quero" mantém o clique quero-conversa e abre o diagnóstico com o convite de WhatsApp.
    await opcao(t.page, 'Sim, eu quero');
    await t.page.locator('[data-corpo] [data-acao="ver-diagnostico"]').waitFor({ state: 'visible', timeout: 15000 });
    await t.page.waitForTimeout(400);
    cv = await lerConversa(t.page);
    conferir(cv.eu === 'Sim, eu quero' && cv.falas[cv.falas.length - 1] === CONVERSA.sim && !cv.pergunta && cv.ops.length === 0,
      'conversa (v8): "Sim, eu quero" vira a resposta da pessoa e o Junior responde "' + cv.falas[cv.falas.length - 1] + '"');
    conferir(cv.botao === CONVERSA.botao + ' →' && cv.botaoSeta && cv.foco, 'conversa (v8): depois da resposta, o botão "Ver meu diagnóstico" com a seta, no estilo dos outros, e com o foco nele (' + cv.botao + ')');
    let cl = doTipo(t, 'interesse_pos_relatorio');
    conferir(cl.length === 1 && cl[0].pacote.evento.clique_fim_quiz === 'quero-conversa' && garcom.conferirEvento(cl[0].pacote) === null && cl[0].pacote.evento.id_sessao === ei.id_sessao && t.ordem.indexOf('fim:201') < t.ordem.indexOf('evento:interesse_pos_relatorio'),
      'conversa (v8): "Sim, eu quero" manda o clique quero-conversa, uma vez, depois do fim gravado, com a mesma sessão e nas conferências do garçom v4');
    await print(t.page, 'resultado-a', largura);
    await t.page.click('[data-corpo] [data-acao="ver-diagnostico"]');
    await naTela(t.page, 'relatorio');
    await t.page.waitForTimeout(300);
    let rl = await lerRelatorio(t.page);
    conferirConviteWhatsApp(rl, 'qualificado com números');
    conferir(rl.qualificado && rl.botoes.join() === 'whats' && rl.sobras.length === 0,
      'conversa: "Ver meu diagnóstico" abre o relatório com o convite de WhatsApp e sem repetir a oferta de conversa');
    semFimAntigo(rl, 'o relatório aberto pelo "Ver meu diagnóstico"');
    // v12 (#123): o relatório do qualificado com os números da pessoa, iguais aos da conta à parte e aos do painel da conversa;
    // o dinheiro na mesa é o que o lead score usou: R$ 60 mil ÷ (R$ 45 mil ÷ 3) = 4 vezes o custo mensal, 15 pontos, que fecham os 96
    const kA = conferirRelatorioDaPessoa(await lerNumerosDoRelatorio(t.page), EXEMPLO, 'relatório do qualificado (v12)', pfA.nome);
    conferir(kA.extraR === 60000 && pontosMesaT(kA.extraR) === 15 && p && p.evento.lead_score_nota === notaT(81, EXEMPLO) && notaT(81, EXEMPLO) === 96, 'relatório do qualificado (v12): o dinheiro na mesa da tela (' + milT(kA.extraR) + ') é o do lead score: 4 vezes o custo mensal, 15 pontos, nota 96 (veio ' + (p && p.evento.lead_score_nota) + ')');
    await print(t.page, 'relatorio-pessoa', largura);
    conferir(doTipo(t, 'interesse_pos_relatorio').length === 1, 'conversa (v8): abrir o relatório não manda clique nenhum');
    const abriuWhatsApp = await ativarWhatsAppSemNavegar(t.page);
    await ativarWhatsAppSemNavegar(t.page);
    await t.page.waitForTimeout(400);
    const cliquesWhatsApp = doTipo(t, 'interesse_pos_relatorio').filter(({ pacote }) => pacote.evento.clique_fim_quiz === 'chamar-whatsapp');
    conferir(abriuWhatsApp && await t.page.evaluate(() => location.hash) === '#relatorio' && cliquesWhatsApp.length === 1 &&
      garcom.conferirEvento(cliquesWhatsApp[0].pacote) === null && cliquesWhatsApp[0].pacote.evento.id_sessao === ei.id_sessao,
      'WhatsApp: funciona pelo teclado, mantém o diagnóstico e só registra um clique depois de gravar o quiz com aceite');
    // pelo painel "Telas", o mesmo relatório continua com o bloco de chamada
    await t.page.click('#protoBotao');
    await t.page.click('#protoLista [data-ir="relatorio"]');
    await t.page.waitForTimeout(300);
    rl = await lerRelatorio(t.page);
    conferir(rl.hash === '#relatorio' && rl.cta === 1 && rl.chamada && rl.botoes.join() === 'whats,marcar,agora-nao', 'relatório pelo painel "Telas": o WhatsApp tem destaque e as opções de conversa continuam disponíveis');
    // v9: os cinco relatórios, pelo painel "Telas", sem o fim antigo (a chamada de cada um fica)
    for (const id of RELATORIOS) {
      await t.page.click('#protoBotao');
      await t.page.click('#protoLista [data-ir="' + id + '"]');
      await t.page.waitForTimeout(300);
      const r5 = await lerRelatorio(t.page);
      conferir(r5.hash === '#' + id && r5.cta === 1, 'relatório pelo painel "Telas" (v9): #' + id + ' abre com a chamada dele');
      conferirConviteWhatsApp(r5, id);
      const n5 = await lerNumerosDoRelatorio(t.page);
      // v14 (pedido 24, 24.1): pelo painel, os relatórios de quem lembra continuam com o exemplo (400 leads), e o "por estimativa" é o
      // das metas do método; em todos, o topo diz "sua empresa" e "Empresa Exemplo" não aparece
      const olho5 = n5.olho.split(' · ');
      conferir((id === 'relatorio-chute' ? n5.leads === '100' && n5.texto.includes(METAS_TXT[0]) : n5.leads === '400') && olho5[1] === 'sua empresa' && !n5.texto.includes('Empresa Exemplo'),
        'relatório pelo painel "Telas" (v14): #' + id + (id === 'relatorio-chute' ? ' é o das metas do método' : ' continua com o exemplo, para revisão') + ', com "sua empresa" no topo e sem "Empresa Exemplo" (' + n5.leads + ' leads; ' + n5.olho + ')');
      semFimAntigo(r5, '#' + id + ' pelo painel');
    }
    conferir(semDadoNoConsole(t), 'exemplo: console sem o pacote e sem dado de pessoa');
    conferir(soOCarregador(t) && t.externas.length === 1, 'exemplo: nenhuma requisição para outro endereço, salvo o gtm.js do Google, uma vez, depois do clique em "Fazer a Análise" (o aceite; v20)' + (t.externas.length ? ' (' + t.externas.join(', ') + ')' : ''));
    conferir(LISTA_FONTES.filter(f => !f.arquivo.startsWith('permanent-marker')).every(f => t.pedidos.includes(BASE + 'analise/fontes/' + f.arquivo)), 'exemplo: as fontes vêm de /analise/fontes/, junto com a página (10.7; a de mão só no relatório)');
    if (largura === 1440) console.log('  pacote do exemplo: ' + JSON.stringify(p) + '\n  início do quiz: ' + JSON.stringify(ini[0] && ini[0].pacote));
    await t.ctx.close();

    // 2. Eliminatório, com a sessão vinda da landing (v19; #134): passa pela conversa, (#138) com o mesmo texto do qualificado;
    // "Sim, eu quero" manda o clique quero-conversa e o relatório do não qualificado abre só com o convite de WhatsApp
    t = await abrir(browser, largura, PAGINA + '&id_sessao=' + SESSAO_DA_LANDING, [201], 201);
    await ateContato(t.page, ELIMINATORIO, largura, false, 'cabecalho');
    await t.page.click('#enviar');
    await naTela(t.page, 'conversa');
    await t.page.waitForTimeout(300);
    const pf2 = await lerPerfilDoPainel(t.page);
    conferirConversaDaPessoa(pf2, ELIMINATORIO, 'conversa do não qualificado (#138)');
    cv = await lerConversa(t.page);
    conferir(cv.falas[cv.falas.length - 1] === CONVERSA.fala && cv.pergunta === CONVERSA_NAO.pergunta && cv.ops.join('|') === CONVERSA.opcoes.join('|') && !cv.botao && cv.sobras.length === 0,
      'conversa do não qualificado (#138): a mesma fala, a mesma pergunta do qualificado ("' + cv.pergunta + '") e as mesmas opções, sem o botão do diagnóstico antes da resposta');
    conferir(doTipo(t, 'interesse_pos_relatorio').length === 0, 'conversa do não qualificado (#138): nenhum clique mandado antes da resposta');
    await print(t.page, 'conversa-nao-qualificado', largura);
    await opcao(t.page, 'Sim, eu quero');
    await t.page.locator('[data-corpo] [data-acao="ver-diagnostico"]').waitFor({ state: 'visible', timeout: 15000 });
    await t.page.waitForTimeout(400);
    cv = await lerConversa(t.page);
    conferir(cv.eu === 'Sim, eu quero' && cv.falas[cv.falas.length - 1] === CONVERSA_NAO.sim && !cv.pergunta && cv.ops.length === 0 && cv.botao === CONVERSA.botao + ' →',
      'conversa do não qualificado (#138): "Sim, eu quero" e o Junior responde o mesmo que ao qualificado, "' + cv.falas[cv.falas.length - 1] + '", e vem o botão "' + CONVERSA.botao + '"');
    const sobraB = await t.page.evaluate(lista => lista.filter(x => document.body.innerText.includes(x)), CONVERSA_OPCAO_B);
    conferir(sobraB.length === 0, 'conversa do não qualificado (#138): nenhum texto da opção b (v19) na tela' + (sobraB.length ? ' (sobrou: ' + sobraB.join(' | ') + ')' : ''));
    await print(t.page, 'conversa-nao-qualificado-sim', largura);
    cl = doTipo(t, 'interesse_pos_relatorio');
    conferir(cl.length === 1 && cl[0].pacote.evento.clique_fim_quiz === 'quero-conversa' && garcom.conferirEvento(cl[0].pacote) === null && cl[0].pacote.evento.id_sessao === SESSAO_DA_LANDING,
      'eliminatório (v19): o "Sim" da conversa vai como interesse_pos_relatorio, quero-conversa, nas conferências do garçom v4, com a mesma sessão');
    conferir(t.ordem.indexOf('fim:201') > -1 && t.ordem.indexOf('fim:201') < t.ordem.indexOf('evento:interesse_pos_relatorio'), 'eliminatório: o clique só sai depois do fim do quiz gravado (32.2)');
    await t.page.click('[data-corpo] [data-acao="ver-diagnostico"]');
    await naTela(t.page, 'relatorio-nao');
    await t.page.waitForTimeout(300);
    await print(t.page, 'resultado-eliminatorio', largura);
    const relEliminatorio = await lerRelatorio(t.page);
    semFimAntigo(relEliminatorio, 'o relatório do não qualificado pelo caminho do quiz');
    conferirConviteWhatsApp(relEliminatorio, 'não qualificado com números');
    conferir(relEliminatorio.hash === '#relatorio-nao' && relEliminatorio.botoes.join() === 'whats' && doTipo(t, 'interesse_pos_relatorio').length === 1,
      'eliminatório (v19): depois da conversa, o relatório do não qualificado só com o convite de WhatsApp, sem "Tenho interesse" nem outro clique (' + relEliminatorio.botoes.join(', ') + ')');
    conferirRelatorioDaPessoa(await lerNumerosDoRelatorio(t.page), ELIMINATORIO, 'relatório do não qualificado (v12)', pf2.nome);
    const nomeFim = await t.page.evaluate(() => { const o = document.querySelector('.rel-topo .olho'); return { olho: o ? o.textContent : '', titulo: document.title, corpo: document.body.innerText }; });
    conferir(nomeFim.olho.indexOf(NOME_ANALISE + ' · ') === 0 && nomeFim.titulo === NOME_ANALISE && !nomeFim.corpo.includes(NOME_ANTES),
      'relatório do fim (#137): o topo começa com "' + NOME_ANALISE + '" ("' + nomeFim.olho + '"), o título da aba também, e nenhum "' + NOME_ANTES + '"');
    p = t.pacotes[0];
    conferir(t.envios.length === 1, 'eliminatório: um envio');
    conferir(p && p.evento.lead_score_faixa === 'eliminatorio' && p.evento.lead_score_nota === 81, 'eliminatório: faixa eliminatorio, com a nota guardada (14.8; veio ' + (p && p.evento.lead_score_faixa) + ', nota ' + (p && p.evento.lead_score_nota) + ')');
    conferir(doTipo(t, 'inicio_quiz')[0] && doTipo(t, 'inicio_quiz')[0].pacote.evento.id_sessao === SESSAO_DA_LANDING && p && p.evento.id_sessao === SESSAO_DA_LANDING, 'eliminatório: início e fim com a sessão que a landing mandou no endereço (10.5)');
    conferir((await t.page.locator('.rel-copia').innerText()).trim() === 'Uma cópia deste diagnóstico vai para o seu e-mail e WhatsApp.', 'eliminatório: com a caixa marcada, a linha da cópia é a do mockup (copy v2, M21)');
    conferir(t.pacotes[0] && t.pacotes[0].evento.qualificado === false && !t.pacotes[0].evento.id_qualificado, 'eliminatório (v18): faturamento abaixo de R$ 50 mil continua não qualificado: qualificado = false, sem id_qualificado');
    // pelo painel "Telas" (revisão; no ar o painel fica escondido), o relatório do não qualificado continua com "Tenho interesse" e
    // "Agora não", e cada clique vai uma vez só
    await t.page.click('#protoBotao');
    await t.page.click('#protoLista [data-ir="relatorio-nao"]');
    await t.page.waitForTimeout(300);
    const relNaoPainel = await lerRelatorio(t.page);
    conferir(relNaoPainel.hash === '#relatorio-nao' && relNaoPainel.botoes.join() === 'whats,interesse,agora-nao' && await t.page.locator('[data-acao="interesse"]').isVisible(),
      'eliminatório: pelo painel "Telas", o relatório do não qualificado continua com "Tenho interesse" e "Agora não" (' + relNaoPainel.botoes.join(', ') + ')');
    await t.page.click('[data-acao="interesse"]');
    await t.page.waitForTimeout(400);
    cl = doTipo(t, 'interesse_pos_relatorio');
    conferir(cl.length === 2 && cl[1].pacote.evento.clique_fim_quiz === 'tenho-interesse' && garcom.conferirEvento(cl[1].pacote) === null && cl[1].pacote.evento.id_sessao === SESSAO_DA_LANDING,
      'eliminatório: pelo painel, "Tenho interesse" vai como interesse_pos_relatorio, tenho-interesse (18.4), nas conferências do garçom v4');
    conferir((await t.page.locator('#ctaNota').innerText()) === NOTA_LEAD_SCORE, 'eliminatório: nota do "Tenho interesse" de sempre, sem prometer ligação (31.14; v18, fixa com o corte do Júnior)');
    await t.page.click('[data-acao="agora-nao"]');
    await t.page.click('[data-acao="agora-nao"]');
    await t.page.waitForTimeout(300);
    cl = doTipo(t, 'interesse_pos_relatorio');
    conferir(cl.length === 3 && cl[2].pacote.evento.clique_fim_quiz === 'agora-nao', 'eliminatório: "Agora não" vai uma vez só, mesmo com dois toques');
    conferir(semDadoNoConsole(t), 'eliminatório: console sem dado de pessoa');
    await t.ctx.close();

    // 3. Corte do Júnior (v18; #132): a faixa c qualifica, com /api/evento fora do ar
    t = await abrir(browser, largura, PAGINA, [201], 'abortar');
    await ateContato(t.page, FAIXA_C, largura, false, largura < 900 ? 'barra' : 'cabecalho');
    await t.page.click('#enviar');
    await naTela(t.page, 'conversa');
    p = t.pacotes[0];
    conferir(p && p.evento.lead_score_faixa === 'c', 'corte: faixa c (veio ' + (p && p.evento.lead_score_faixa) + ', nota ' + (p && p.evento.lead_score_nota) + ')');
    conferir(p && p.evento.lead_score_nota === notaT(21, FAIXA_C) && notaT(21, FAIXA_C) === 24, 'corte (v18): a nota do lead score continua calculada e no pacote: 24, com o dinheiro na mesa de menos de 0,5 custo mensal, 3 pontos (veio ' + (p && p.evento.lead_score_nota) + ')');
    conferir(p && p.evento.qualificado === true && typeof p.evento.id_qualificado === 'string' && p.evento.id_qualificado.length > 0 && garcom.conferirPacote(p) === null,
      'corte (v18; #132): quem passa no corte do Júnior e fica na faixa c é qualificado: qualificado = true, com id_qualificado, nas conferências do garçom');
    conferir(await t.page.evaluate(() => location.hash) === '#conversa', 'corte (v18; #132): a faixa c qualificada vai para a conversa gratuita (até a v17, para o relatório de não qualificado)');
    await opcao(t.page, 'Sim, eu quero');
    await t.page.locator('[data-corpo] [data-acao="ver-diagnostico"]').waitFor({ state: 'visible', timeout: 15000 });
    await t.page.waitForTimeout(300);
    conferir(doTipo(t, 'inicio_quiz').length === 1 && doTipo(t, 'interesse_pos_relatorio').length === 1, 'corte: com /api/evento fora do ar, o início e o clique foram tentados uma vez cada, sem nova tentativa');
    conferir(!(await t.page.locator('#avisoEnvio').isVisible()), 'corte: a falha do registro de evento não trava nem avisa (10.10)');
    await t.page.click('[data-corpo] [data-acao="ver-diagnostico"]');
    await naTela(t.page, 'relatorio');
    await t.page.waitForTimeout(300);
    await print(t.page, 'resultado-faixa-c', largura);
    // v12 (#123): o funil pequeno, com etapa fraca e nenhuma venda a mais depois do arredondamento: a conta dela, sem cair no exemplo
    const rc = await lerNumerosDoRelatorio(t.page);
    conferirRelatorioDaPessoa(rc, FAIXA_C, 'funil pequeno (v12)');
    conferir(contaAParte(FAIXA_C.numeros, FAIXA_C.ticket).extraV === 0 && rc.mesa.startsWith('R$ 0') && !rc.texto.includes('R$ 0 mil'), 'funil pequeno (v12): sem venda a mais, o dinheiro na mesa é "R$ 0", sem as fatias de "R$ 0 mil"');
    const rlc = await lerRelatorio(t.page);
    conferir(rlc.qualificado && rlc.botoes.join() === 'whats', 'corte (v18): depois da conversa, o relatório do qualificado, só com o convite de WhatsApp (' + rlc.botoes.join(', ') + ')');
    await t.ctx.close();

    // 3b. (v18; #132) O eliminatório só pelo valor médio: venda de R$ 4 mil, com faturamento a partir de R$ 50 mil e vendedor.
    // O lead score continua marcando eliminatorio; o corte do Júnior qualifica
    t = await abrir(browser, largura, PAGINA, [201], 201);
    await ateContato(t.page, VALOR_MEDIO_BAIXO, largura, false);
    await t.page.click('#enviar');
    await naTela(t.page, 'conversa');
    p = t.pacotes[0];
    conferir(p && p.evento.lead_score_faixa === 'eliminatorio' && p.evento.qualificado === true && typeof p.evento.id_qualificado === 'string' && p.evento.id_qualificado.length > 0 && garcom.conferirPacote(p) === null,
      'valor médio baixo (v18; #132): faixa eliminatorio no pacote, e qualificado = true, com id_qualificado, pelo corte do Júnior (veio ' + (p && p.evento.lead_score_faixa) + ', ' + (p && p.evento.qualificado) + ')');
    await t.ctx.close();

    // 4. Caixa desmarcada (e sessão do endereço fora do formato)
    t = await abrir(browser, largura, PAGINA + '&id_sessao=SESSAO-Fora-Do-Formato', [201], 201);
    await ateContato(t.page, ELIMINATORIO, largura, false);
    await t.page.uncheck('#consAceite');
    conferir(await t.page.locator('#consAviso').isVisible() && (await t.page.locator('#consAviso').innerText()).includes('nada é enviado'), 'desmarcada: aviso "Sem o aceite, ..." visível');
    conferir(!(await t.page.locator('#enviar').isDisabled()), 'desmarcada: o botão continua ligado (nome, e-mail e WhatsApp válidos)');
    await print(t.page, 'contato-sem-consentimento', largura);
    await t.page.click('#enviar');
    await naTela(t.page, 'conversa');
    await opcao(t.page, 'Sim, eu quero');
    await t.page.locator('[data-corpo] [data-acao="ver-diagnostico"]').click({ timeout: 15000 });
    await naTela(t.page, 'relatorio-nao');
    await t.page.waitForTimeout(800);
    conferir(t.envios.length === 0, 'desmarcada: nenhum envio para /api/fim-quiz');
    conferir(doTipo(t, 'interesse_pos_relatorio').length === 0, 'desmarcada: o "Sim" da conversa (v19) não manda o clique');
    conferirConviteWhatsApp(await lerRelatorio(t.page), 'relatório sem aceite');
    const abriuSemAceite = await ativarWhatsAppSemNavegar(t.page);
    await t.page.waitForTimeout(400);
    conferir(abriuSemAceite && t.envios.length === 0 && doTipo(t, 'interesse_pos_relatorio').length === 0,
      'sem aceite: a pessoa pode abrir o WhatsApp sem mandar o contato nem registrar o clique no quiz');
    conferir(await t.page.evaluate(() => location.hash) === '#relatorio-nao' && !(await t.page.locator('#avisoEnvio').isVisible()), 'desmarcada: o diagnóstico aparece na tela, sem aviso de falha');
    conferir((await t.page.locator('.rel-copia').innerText()).trim() === 'Este diagnóstico fica só aqui na tela. Sem o aceite, nada foi enviado.', 'desmarcada: a linha da cópia diz que nada foi enviado (copy v2, M21)');
    ini = doTipo(t, 'inicio_quiz');
    conferir(ini.length === 1 && FORMATO_SESSAO.test(ini[0].pacote.evento.id_sessao) && ini[0].pacote.evento.id_sessao !== 'SESSAO-Fora-Do-Formato', 'desmarcada: sessão do endereço fora do formato é trocada por uma nova, no formato do banco');
    conferir(semDadoNoConsole(t), 'desmarcada: console sem dado de pessoa');
    await t.ctx.close();

    // 5. Envio que falha (o garçom de mentira responde 502 e, na segunda vez, 201)
    t = await abrir(browser, largura, PAGINA, [502, 201], 201);
    await ateContato(t.page, EXEMPLO, largura, false);
    await t.page.click('#enviar');
    await t.page.locator('#avisoEnvio').waitFor({ state: 'visible', timeout: 15000 });
    await naTela(t.page, 'conversa');
    const aviso = (await t.page.locator('#avisoEnvio').innerText()) || '';
    conferir(await t.page.locator('#avisoEnvio').isVisible() && aviso.includes('diagnóstico continua'), 'falha: aviso visível, dizendo que o diagnóstico continua na tela');
    conferir(!/502|servico|indisponivel|erro|api|fetch/i.test(aviso), 'falha: aviso sem detalhe técnico');
    conferir(await t.page.locator('#avisoEnvio').isVisible() && await t.page.evaluate(() => location.hash) === '#conversa', 'falha: o diagnóstico continua na tela, com o aviso por cima');
    // só a tela visível, onde o aviso fica preso no alto
    if (largura !== 360) await t.page.screenshot({ path: path.join(PRINTS, 'envio-falhou-' + largura + '.png') });
    await t.page.click('#reenviar');
    await t.page.locator('#avisoEnvio').waitFor({ state: 'hidden', timeout: 15000 });
    conferir(t.envios.length === 2, 'falha: "Tentar de novo" reenvia (2 envios)');
    conferir(JSON.stringify(t.pacotes[0]) === JSON.stringify(t.pacotes[1]), 'falha: o reenvio manda o mesmo pacote');
    // "Agora não" na conversa depois do reenvio: o clique agora-nao e o convite opcional no relatório.
    await opcao(t.page, 'Agora não');
    await t.page.locator('[data-corpo] [data-acao="ver-diagnostico"]').waitFor({ state: 'visible', timeout: 15000 });
    await t.page.waitForTimeout(400);
    const cn = await lerConversa(t.page);
    conferir(cn.eu === 'Agora não' && cn.falas[cn.falas.length - 1] === CONVERSA.nao && cn.botao === CONVERSA.botao + ' →',
      'conversa (v8): "Agora não" vira a resposta da pessoa, o Junior responde "' + cn.falas[cn.falas.length - 1] + '" e vem o botão "' + CONVERSA.botao + '"');
    const cln = doTipo(t, 'interesse_pos_relatorio');
    conferir(cln.length === 1 && cln[0].pacote.evento.clique_fim_quiz === 'agora-nao' && garcom.conferirEvento(cln[0].pacote) === null && t.ordem.lastIndexOf('fim:201') < t.ordem.indexOf('evento:interesse_pos_relatorio'),
      'conversa (v8): "Agora não" manda o clique agora-nao, uma vez, depois do fim gravado pelo reenvio, nas conferências do garçom v4');
    await t.page.click('[data-corpo] [data-acao="ver-diagnostico"]');
    await naTela(t.page, 'relatorio');
    await t.page.waitForTimeout(300);
    const rn = await lerRelatorio(t.page);
    conferirConviteWhatsApp(rn, 'conversa gratuita recusada');
    conferir(rn.qualificado && rn.botoes.join() === 'whats' && doTipo(t, 'interesse_pos_relatorio').length === 1,
      'conversa: depois de "Agora não", o convite opcional aparece sem mandar outro clique');
    conferir(semDadoNoConsole(t), 'falha: console sem dado de pessoa');
    await t.ctx.close();

    // 5b. Clique durante a falha do fim do quiz: espera o reenvio gravar
    t = await abrir(browser, largura, PAGINA, [502, 201], 201);
    await ateContato(t.page, ELIMINATORIO, largura, false);
    await t.page.click('#enviar');
    await t.page.locator('#avisoEnvio').waitFor({ state: 'visible', timeout: 15000 });
    await naTela(t.page, 'conversa');
    await opcao(t.page, 'Sim, eu quero');
    await t.page.waitForTimeout(500);
    conferir(doTipo(t, 'interesse_pos_relatorio').length === 0, 'falha e clique: com o fim do quiz sem gravar, o clique espera na memória da aba');
    await t.page.click('#reenviar');
    await t.page.locator('#avisoEnvio').waitFor({ state: 'hidden', timeout: 15000 });
    await t.page.waitForTimeout(400);
    cl = doTipo(t, 'interesse_pos_relatorio');
    conferir(cl.length === 1 && t.ordem.indexOf('fim:201') < t.ordem.indexOf('evento:interesse_pos_relatorio'), 'falha e clique: o clique sai depois do reenvio gravado, uma vez só');
    await t.ctx.close();

    // 7. (v12; #123) Vendas zero, com o nome da empresa: a conta aguenta (sem infinito) e o topo mostra a empresa
    t = await abrir(browser, largura, PAGINA, [201], 201);
    await ateContato(t.page, VENDAS_ZERO, largura, false);
    await t.page.click('#enviar');
    const cz = await ateORelatorio(t);
    conferirConversaDaPessoa(cz && cz.perfil, VENDAS_ZERO, 'vendas zero (v12)');
    const rz = await lerNumerosDoRelatorio(t.page);
    conferirRelatorioDaPessoa(rz, VENDAS_ZERO, 'vendas zero (v12)', cz ? cz.perfil.nome : null);
    p = t.pacotes[0];
    conferir(p && p.evento.lead_score_nota === notaT(81, VENDAS_ZERO) && notaT(81, VENDAS_ZERO) === 96, 'vendas zero (v12): o dinheiro na mesa da tela (' + milT(contaAParte(VENDAS_ZERO.numeros, VENDAS_ZERO.ticket).extraR) + ') é o do lead score: 15 pontos, nota 96 (veio ' + (p && p.evento.lead_score_nota) + ')');
    conferir(rz.texto.includes('Nenhuma conversa virou venda no mês.'), 'vendas zero (v12): a frase do fechamento sem venda, no lugar de "De cada Infinity conversas"');
    await t.ctx.close();

    // 8. (v14; pedido 24, 24.1; #125) Quem não lembra dos números: o funil pelas metas do método, dito como metas; nenhum volume,
    // taxa ou valor em reais inventado; a estimativa dela no comparecimento; e nada de exemplo
    t = await abrir(browser, largura, PAGINA, [201], 201);
    await ateContato(t.page, NAO_LEMBRA, largura, false);
    const falaContato = await t.page.evaluate(() => document.querySelector('.conversa').textContent);
    conferir(falaContato.includes('Pronto, Joana! Sem os seus números, o painel mostra o funil pelas metas do método.') && !/já mostra \d de 4 etapas|funil de exemplo/.test(falaContato), 'quem não lembra (v14): antes do contato, a fala diz que o painel mostra o funil pelas metas do método');
    await t.page.click('#enviar');
    const cx = await ateORelatorio(t);
    const rx = await conferirRelatorioMetas(t.page, cx, NAO_LEMBRA, 'quem não lembra (v14)');
    conferir(rx.etapaPes[2] === 'Sua estimativa: mais de 75%' && !rx.texto.includes('pela sua estimativa'), 'quem não lembra (v14): no comparecimento, a estimativa dela ("' + rx.etapaPes[2] + '"), e sem o bloco de etapa abaixo da meta, porque ela chutou acima');
    conferir(!!cx, 'quem não lembra (v14): passa pela conversa gratuita');
    conferirConviteWhatsApp(await lerRelatorio(t.page), 'qualificado sem números');
    // sem os números, o lead score usa "não lembra" nos leads (5 em vez de 10) e "sem números" no dinheiro na mesa (7 em vez de 15): 96 menos 13
    p = t.pacotes[0];
    conferir(p && p.evento.lead_score_nota === 83 && p.evento.lead_score_faixa === 'a', 'quem não lembra (v14): nota 83, faixa a, como antes (veio ' + (p && p.evento.lead_score_nota) + ', faixa ' + (p && p.evento.lead_score_faixa) + ')');
    await print(t.page, 'relatorio-exemplo', largura);
    await t.ctx.close();

    // 9. (v12) Funil saudável (200 · 100 · 50 · 40 · 10, as quatro etapas na meta): qualificado e não qualificado, a tabela de
    // crescimento com as taxas dela, a nota com a taxa geral e o valor médio, e nada do exemplo
    for (const [r, rot, tela, base] of [[SAUDAVEL, 'saudável qualificado (v12)', '#relatorio-saudavel', 81], [SAUDAVEL_NAO, 'saudável não qualificado (v12)', '#relatorio-saudavel-nao', 66]]) {
      t = await abrir(browser, largura, PAGINA, [201], 201);
      await ateContato(t.page, r, largura, false);
      await t.page.click('#enviar');
      const cs = await ateORelatorio(t);
      conferir(!!cs && cs.pergunta === (r === SAUDAVEL ? CONVERSA.pergunta : CONVERSA_NAO.pergunta) && await t.page.evaluate(() => location.hash) === tela,
        rot + ': sem etapa fraca, passa pela conversa gratuita (v19; #134), com o texto ' + (r === SAUDAVEL ? 'do qualificado' : 'do qualificado também (#138)') + ', e abre o relatório ' + tela + ' (até a v18, ia direto)');
      const rs = await lerNumerosDoRelatorio(t.page);
      conferirRelatorioDaPessoa(rs, r, rot, cs ? cs.perfil.nome : undefined);
      conferirConviteWhatsApp(await lerRelatorio(t.page), rot);
      p = t.pacotes[0];
      conferir(p && p.evento.lead_score_nota === notaT(base, r) && p.evento.lead_score_faixa === (r === SAUDAVEL ? 'a' : 'eliminatorio'), rot + ': sem dinheiro na mesa, 3 pontos no lead score, nota ' + notaT(base, r) + ' (veio ' + (p && p.evento.lead_score_nota) + ', faixa ' + (p && p.evento.lead_score_faixa) + ')');
      await t.ctx.close();
    }

    // 10. (v12) Números fora de ordem (200 · 250 · 50 · 40 · 2): o aviso, o botão aceso e o relatório sem conta quebrada
    t = await abrir(browser, largura, PAGINA, [201], 201);
    const vf = await ateContato(t.page, FORA_DE_ORDEM, largura, false);
    conferir(vf.foraDeOrdem && vf.foraDeOrdem.aviso && vf.foraDeOrdem.aceso, 'fora de ordem (v12): o aviso "Maior que a etapa anterior" aparece e o botão de seguir fica aceso');
    await t.page.click('#enviar');
    const cf = await ateORelatorio(t);
    const rf = await lerNumerosDoRelatorio(t.page);
    const qf = (rf.texto + (cf ? cf.perfil.painel : '')).match(QUEBRADO);
    conferir(rf.texto.length > 0 && !qf, 'fora de ordem (v12): o relatório' + (cf ? ' e o painel da conversa' : '') + ' sem NaN, Infinity, undefined nem número negativo' + (qf ? ' (' + qf[0] + ')' : ''));
    conferir(rf.leads === '200' && rf.vendas === '2', 'fora de ordem (v12): a haste com os números digitados (' + rf.leads + ' leads, ' + rf.vendas + ' vendas)');
    await t.ctx.close();

    // 11. (v14; pedido 24, 24.1) Os três perfis do pedido, cada um pelo caminho do quiz, com o que cada um vê e um print do relatório:
    // o qualificado com números (o exemplo do lead score), a faixa c sem números e o não qualificado (o eliminatório, com números)
    for (const [r, nome, rotulo] of [[EXEMPLO, 'perfil-qualificado', 'perfil qualificado com números (v14)'], [FAIXA_C_SEM, 'perfil-faixa-c-sem-numeros', 'perfil faixa c sem números (v14)'], [ELIMINATORIO, 'perfil-nao-qualificado', 'perfil não qualificado (v14)']]) {
      t = await abrir(browser, largura, PAGINA, [201], 201);
      await ateContato(t.page, r, largura, false);
      await t.page.click('#enviar');
      const c11 = await ateORelatorio(t);
      const hash = await t.page.evaluate(() => location.hash);
      const rl11 = await lerRelatorio(t.page);
      p = t.pacotes[0];
      let visto11;
      if (r === FAIXA_C_SEM) {
        const rm = await conferirRelatorioMetas(t.page, c11, r, rotulo);
        conferir(p && p.evento.lead_score_nota === 33 && p.evento.lead_score_faixa === 'c' && p.evento.qualificado === true && hash === '#relatorio' && !!c11, rotulo + ': nota 33, faixa c, qualificada pelo corte do Júnior (v18; #132), pela conversa gratuita ao relatório (veio ' + (p && p.evento.lead_score_nota) + ', ' + (p && p.evento.lead_score_faixa) + ', ' + hash + ')');
        conferir(rm.etapaPes[2] === 'Sua estimativa: 60%' && rm.texto.includes('pela sua estimativa') && rm.texto.includes('O valor médio da venda você já informou: R$ 6.000.'), rotulo + ': o chute dela (60%) no comparecimento, o bloco do comparecimento abaixo da meta pela estimativa dela e o valor médio dela');
        conferirConviteWhatsApp(rl11, 'qualificado sem números (faixa c, v18)');
        conferir(rl11.botoes.join() === 'whats', rotulo + ': depois da conversa, só o convite de WhatsApp (v18; ' + rl11.botoes.join(', ') + ')');
        visto11 = { h1: rm.h1, olho: rm.olho, haste: rm.leads + ' leads de referência, ' + rm.taxas.join(' · '), mesa: rm.mesa, perfil: 'nenhum' };
      } else {
        const k = conferirRelatorioDaPessoa(await lerNumerosDoRelatorio(t.page), r, rotulo, c11 ? c11.perfil.nome : undefined);
        const esperado = r === EXEMPLO ? ['#relatorio', 96, 'a', CONVERSA.pergunta] : ['#relatorio-nao', 81, 'eliminatorio', CONVERSA_NAO.pergunta];
        conferir(hash === esperado[0] && p && p.evento.lead_score_nota === esperado[1] && p.evento.lead_score_faixa === esperado[2] && !!c11 && c11.pergunta === esperado[3], rotulo + ': nota ' + esperado[1] + ', faixa ' + esperado[2] + ', pela conversa gratuita (v19: também quem não se qualificou; #138: com o mesmo texto do qualificado) ao ' + esperado[0] + ' (veio ' + (p && p.evento.lead_score_nota) + ', ' + (p && p.evento.lead_score_faixa) + ', ' + hash + ')');
        const n11 = await lerNumerosDoRelatorio(t.page);
        visto11 = { h1: n11.h1, olho: n11.olho, haste: n11.leads + ' leads, ' + n11.taxas.join(' · ') + ', ' + n11.vendas + ' vendas', mesa: n11.mesa, perfil: n11.chip, conta: k.perfil };
      }
      if (largura === 1440) console.log('  o que vê · ' + rotulo + ': tela ' + hash + (c11 ? ' (depois da conversa gratuita)' : '') + ' · topo "' + visto11.olho + '" · título "' + visto11.h1 + '" · haste ' + visto11.haste + ' · dinheiro na mesa "' + visto11.mesa + '" · perfil do funil ' + visto11.perfil + ' · chamada ' + (rl11.cta ? 'sim (' + rl11.botoes.join(', ') + ')' : 'não'));
      await print(t.page, nome, largura);
      await t.ctx.close();
    }

    // 12. (v14; pedido 24, 24.4) O início do quiz com utm_medium, utm_content e utm_term do endereço, saneadas como no fim:
    // minúsculas; letras, números, hífen e sublinhado; fora disso, vazia
    t = await abrir(browser, largura, PAGINA + '&utm_medium=Pago&utm_content=Criativo-01_A&utm_term=' + encodeURIComponent('<b>x</b>'), [201], 201);
    await naTela(t.page, 'abertura');
    await t.page.waitForTimeout(500);
    ini = doTipo(t, 'inicio_quiz');
    const eu12 = ini[0] && ini[0].pacote.evento;
    conferir(!!eu12 && eu12.utm_medium === 'pago' && eu12.utm_content === 'criativo-01_a' && eu12.utm_term === '' && garcom.conferirEvento(ini[0].pacote) === null,
      'utm na abertura (v14): o início do quiz leva utm_medium "pago" e utm_content "criativo-01_a", e utm_term fora do formato vai vazia, nas conferências do garçom v7 (' + (eu12 ? [eu12.utm_medium, eu12.utm_content, eu12.utm_term].join(' | ') : 'sem início') + ')');
    await ateContato(t.page, ELIMINATORIO, largura, false);
    await t.page.click('#enviar');
    await naTela(t.page, 'conversa');
    p = t.pacotes[0];
    conferir(p && eu12 && p.evento.utm_medium === eu12.utm_medium && p.evento.utm_content === eu12.utm_content && p.evento.utm_term === eu12.utm_term, 'utm na abertura (v14): o fim do quiz leva as mesmas três que o início');
    await t.ctx.close();

    // 12b. (v21; pedido 30, #140) O fbclid do endereço: na visita, como veio (o garçom v9 troca pela marca), e só nela entre os
    // eventos; o fim do quiz continua com ele (#121). Fora do formato, a visita vai sem o campo. Só em 375.
    if (largura === 375) {
      const CODIGO = 'IwAR0abc_DEF-123';
      t = await abrir(browser, largura, PAGINA.replace('utm_source=bio', 'utm_source=meta-ads') + '&utm_medium=paid&utm_content=video-01&fbclid=' + CODIGO, [201], 201);
      await naTela(t.page, 'abertura');
      await t.page.waitForTimeout(500);
      const vis = doTipo(t, 'visita'), ini12 = doTipo(t, 'inicio_quiz');
      const ev = vis[0] && vis[0].pacote.evento, ie = ini12[0] && ini12[0].pacote.evento;
      conferir(vis.length === 1 && ev && ev.fbclid === CODIGO && ev.utm_source === 'meta-ads' && ev.utm_medium === 'paid' && ev.utm_content === 'video-01' && garcom.conferirEvento(vis[0].pacote) === null,
        'fbclid (v21): a visita leva o código como veio e a origem completa, nas conferências do garçom v9 (' + (ev ? [ev.utm_source, ev.utm_medium, ev.utm_content, ev.fbclid].join(' | ') : 'sem visita') + ')');
      conferir(ini12.length === 1 && ie && !('fbclid' in ie) && garcom.conferirEvento(ini12[0].pacote) === null && ie.id_sessao === ev.id_sessao,
        'fbclid (v21): o início do quiz vai sem ele, na mesma sessão da visita');
      await ateContato(t.page, ELIMINATORIO, largura, false);
      await t.page.click('#enviar');
      await naTela(t.page, 'conversa');
      await opcao(t.page, 'Sim, eu quero');
      await t.page.waitForTimeout(500);
      p = t.pacotes[0];
      const cl12 = doTipo(t, 'interesse_pos_relatorio');
      conferir(p && p.evento.fbclid === CODIGO && cl12.length === 1 && !('fbclid' in cl12[0].pacote.evento) && garcom.conferirEvento(cl12[0].pacote) === null,
        'fbclid (v21): o fim do quiz continua com o código inteiro (#121), e o clique vai sem ele');
      conferir(t.eventos.filter(x => x.pacote && 'fbclid' in x.pacote.evento).length === 1, 'fbclid (v21): entre os eventos de /api/evento, só a visita leva o fbclid');
      await t.ctx.close();
      for (const [nome, valor] of [['com espaço', 'IwAR0%20abc'], ['com ponto', 'IwAR0.abc'], ['de 501 caracteres', 'a'.repeat(501)]]) {
        t = await abrir(browser, largura, PAGINA + '&fbclid=' + valor, [201], 201);
        await naTela(t.page, 'abertura');
        await t.page.waitForTimeout(400);
        const v2 = doTipo(t, 'visita');
        conferir(v2.length === 1 && !('fbclid' in v2[0].pacote.evento) && garcom.conferirEvento(v2[0].pacote) === null, 'fbclid (v21) ' + nome + ': a visita vai sem o campo');
        await t.ctx.close();
      }
    }

    // 12c. (v23; pedido 31, #144) A visita e o início do quiz só com a página à vista: os quatro casos do pedido e a
    // pré-renderização. Só em 375.
    if (largura === 375) {
      const CODIGO = 'IwAR0abc_DEF-123';
      const END = PAGINA.replace('utm_source=bio', 'utm_source=meta-ads') + '&utm_medium=paid&utm_content=video-01&fbclid=' + CODIGO;
      const ao = (tt, tipo) => { const x = doTipo(tt, tipo); return x[0] && x[0].pacote.evento; };
      const api = tt => tt.pedidos.filter(u => u.startsWith(BASE) && new URL(u).pathname.startsWith('/api/')).length;
      const nascida = e => parseInt(((e && e.id_sessao) || '').split('-')[1] || 'zz', 36);
      // Caso 1: visível ao abrir, a visita e o início saem na hora, nessa ordem, como até a v22
      t = await abrir(browser, largura, END, [201], 201);
      await naTela(t.page, 'abertura');
      await t.page.waitForTimeout(500);
      let v = ao(t, 'visita'), i = ao(t, 'inicio_quiz');
      conferir(t.ordem.join() === 'evento:visita,evento:inicio_quiz' && v && v.fbclid === CODIGO && Date.parse(v.ocorrido_em) - t.abertoEm < 5000 && i && i.id_sessao === v.id_sessao,
        'à vista (v23), caso 1: visível ao abrir, a visita e o início do quiz saem na hora, nessa ordem, uma vez cada (' + t.ordem.join() + ')');
      await t.ctx.close();
      // Casos 2 e 3: escondida ao abrir, nenhum pedido ao garçom; depois visível, os dois, no instante em que apareceu
      t = await abrir(browser, largura, END, [201], 201, { visibilidade: { estado: 'hidden', pre: false } });
      await naTela(t.page, 'abertura');
      await t.page.waitForTimeout(1500);
      conferir(api(t) === 0 && t.eventos.length === 0 && t.medicoes.length === 0 && await t.page.locator('#botaoAbertura').count() === 1,
        'à vista (v23), caso 2: escondida ao abrir, nenhum pedido ao garçom (nem evento nem medição), e a abertura se monta como sempre (' + api(t) + ' pedidos)');
      const apareceu = Date.now();
      await t.page.evaluate(() => window.__visibilidade('visible', false));
      await t.page.waitForTimeout(600);
      v = ao(t, 'visita'); i = ao(t, 'inicio_quiz');
      conferir(t.ordem.join() === 'evento:visita,evento:inicio_quiz' && v && v.fbclid === CODIGO && v.utm_source === 'meta-ads' && v.utm_medium === 'paid' && v.utm_content === 'video-01'
        && garcom.conferirEvento(doTipo(t, 'visita')[0].pacote) === null && i && !('fbclid' in i) && i.id_sessao === v.id_sessao && garcom.conferirEvento(doTipo(t, 'inicio_quiz')[0].pacote) === null,
        'à vista (v23), caso 3: escondida e depois visível, a visita (com o fbclid e a origem lidos ao abrir) e o início, nessa ordem, na mesma sessão, nas conferências do garçom v9 (' + t.ordem.join() + ')');
      conferir(v && i && Date.parse(v.ocorrido_em) >= apareceu - 50 && Date.parse(i.ocorrido_em) >= apareceu - 50 && Date.parse(v.ocorrido_em) - t.abertoEm >= 1400,
        'à vista (v23), caso 3: o ocorrido_em dos dois é o instante em que a página apareceu, e não o da abertura (' + (v ? (Date.parse(v.ocorrido_em) - t.abertoEm) + ' ms depois de abrir' : 'sem visita') + ')');
      conferir(v && nascida(v) <= apareceu, 'à vista (v23), caso 3: o código de sessão continua nascendo ao abrir, antes de a página aparecer');
      if (v) {
        const marcado = structuredClone(doTipo(t, 'visita')[0].pacote);
        await garcom.sanearEvento(marcado, { CHAVE_MARCA_DO_CLIQUE: 'chave-de-mentira-so-para-o-teste-do-quiz-0123456789' });
        conferir(/^[0-9a-f]{32}$/.test(marcado.evento.fbclid) && !JSON.stringify(marcado).includes(CODIGO), 'à vista (v23), caso 3: pelo garçom v9, o código vira a marca de 32 caracteres');
      }
      await t.page.evaluate(() => { for (const x of ['hidden', 'visible', 'hidden', 'visible']) window.__visibilidade(x, false); });
      await t.page.waitForTimeout(600);
      conferir(t.ordem.join() === 'evento:visita,evento:inicio_quiz', 'à vista (v23), caso 3: esconder e mostrar de novo não manda outra visita nem outro início (' + t.ordem.join() + ')');
      await t.ctx.close();
      // Caso 4: escondida até fechar, nada
      t = await abrir(browser, largura, END, [201], 201, { visibilidade: { estado: 'hidden', pre: false } });
      await naTela(t.page, 'abertura');
      await t.page.waitForTimeout(1500);
      await t.page.evaluate(() => window.dispatchEvent(new Event('pagehide')));
      await t.page.close({ runBeforeUnload: true });
      await espera(600);
      conferir(api(t) === 0 && t.eventos.length === 0, 'à vista (v23), caso 4: escondida até fechar, nada vai ao garçom (' + api(t) + ' pedidos)');
      await t.ctx.close();
      // Pré-renderização: visível, mas em pré-renderização, nada; ao sair dela (prerenderingchange), os dois, nesse instante
      t = await abrir(browser, largura, END, [201], 201, { visibilidade: { estado: 'visible', pre: true } });
      await naTela(t.page, 'abertura');
      await t.page.waitForTimeout(1500);
      const nadaAntes = api(t) === 0;
      const ativou = Date.now();
      await t.page.evaluate(() => window.__visibilidade('visible', false));
      await t.page.waitForTimeout(600);
      v = ao(t, 'visita'); i = ao(t, 'inicio_quiz');
      conferir(nadaAntes && t.ordem.join() === 'evento:visita,evento:inicio_quiz' && v && Date.parse(v.ocorrido_em) >= ativou - 50 && i && Date.parse(i.ocorrido_em) >= ativou - 50,
        'à vista (v23), pré-renderização: nada enquanto document.prerendering é true; ao sair dela, a visita e o início, nesse instante (' + t.ordem.join() + ')');
      await t.ctx.close();
    }

    // 13. (v14; pedido 24, 24.2) Um robô que preenche a armadilha: o pacote leva o que ele escreveu, o garçom v7 recusa (armadilha) e,
    // com a recusa (o garçom de mentira responde 422, como o de verdade), a página mostra o aviso: nada de recusa em silêncio
    t = await abrir(browser, largura, PAGINA, [422], 201);
    await ateContato(t.page, ELIMINATORIO, largura, false);
    await t.page.evaluate(() => { const e = document.getElementById('site'); e.value = 'https://spam.example'; e.dispatchEvent(new Event('input', { bubbles: true })); });
    await t.page.click('#enviar');
    await t.page.locator('#avisoEnvio').waitFor({ state: 'visible', timeout: 15000 });
    await naTela(t.page, 'conversa');
    p = t.pacotes[0];
    conferir(p && p.protecao && p.protecao.armadilha === 'https://spam.example' && garcom.conferirPacote(p) === null && garcom.conferirProtecao(p) === 'armadilha', 'robô (v14): a armadilha preenchida vai no pacote e o garçom v7 recusa por "armadilha" (' + (p && garcom.conferirProtecao(p)) + ')');
    conferir(await t.page.locator('#avisoEnvio').isVisible() && await t.page.evaluate(() => location.hash) === '#conversa', 'robô (v14): com a recusa, o aviso aparece e a pessoa segue na conversa, a caminho do diagnóstico (quem for gente vê que não foi; v19)');
    await t.ctx.close();

    // 6. Aberta direto do arquivo: revisão sem gravar
    t = await abrir(browser, largura, ARQUIVO, [201], 201);
    await ateContato(t.page, EXEMPLO, largura, false);
    await t.page.click('#enviar');
    await naTela(t.page, 'conversa');
    // v8: até o fim, pela conversa gratuita e pelo botão do diagnóstico
    await opcao(t.page, 'Sim, eu quero');
    await t.page.locator('[data-corpo] [data-acao="ver-diagnostico"]').click({ timeout: 15000 });
    await naTela(t.page, 'relatorio');
    await t.page.waitForTimeout(500);
    conferir(t.envios.length === 0 && t.eventos.length === 0, 'arquivo (file://): percorre tudo e nada é enviado, nem o fim do quiz nem os eventos');
    conferir(!(await t.page.locator('#avisoEnvio').isVisible()), 'arquivo (file://): nenhum aviso de falha');
    conferir(t.externas.length === 0, 'arquivo (file://): nenhuma requisição para outro endereço (sem a pasta fontes/, cai na letra do sistema)');
    conferir(semDadoNoConsole(t), 'arquivo (file://): console sem dado de pessoa');
    await t.ctx.close();
  }

  // ··· Medição (v9 do protótipo, #116; v20 da página, #135): o aceite no clique e o Tag Manager, no bloco que a montagem acrescenta ···
  // Desde a v20 (pedido 29) não há aviso nem recusa: o clique num dos três "Fazer a Análise" da abertura (os botões com data-aceite)
  // é o aceite, e a frase do bloco consentimento de aviso-de-cookies.md fica logo abaixo de cada um. O Google é respondido com 404
  // em todo contexto (abrir); nenhum pedido ao Google sai da máquina.
  const F = medicao.FRASE_DO_ACEITE;
  const ALVO_GTM = medicao.ENDERECO_GTM;
  const DO_GOOGLE = /^https:\/\/([a-z0-9-]+\.)*(googletagmanager\.com|google-analytics\.com|google\.com)\//;
  const SESSAO_TESTE = 'sessao-teste-0001';
  const ACEITE = '[' + medicao.MARCA_DO_ACEITE + ']';
  const lerMedicao = page => page.evaluate(chave => {
    const ls = f => { try { return f(); } catch (e) { return 'erro'; } };
    return { escolha: ls(() => localStorage.getItem(chave)), guardados: ls(() => localStorage.length),
      aviso: !!document.querySelector('#aviso-cookies, #aviso-cookies-reabrir') || [...document.querySelectorAll('button')].some(b => /^(Aceitar|Recusar|Cookies)$/.test(b.textContent.trim())),
      camada: (window.dataLayer || []).map(x => x && typeof x === 'object' && typeof x.length === 'number' && !Array.isArray(x) ? { gtag: Array.from(x) } : x),
      cookies: document.cookie, hash: location.hash };
  }, medicao.CHAVE_ESCOLHA);
  const consentimentos = (m, tipo) => m.camada.filter(x => x && x.gtag && x.gtag[0] === 'consent' && x.gtag[1] === tipo).map(x => x.gtag[2]);
  const padraoNegado = m => {
    const d = consentimentos(m, 'default');
    return d.length === 1 && m.camada[0] && m.camada[0].gtag && m.camada[0].gtag[1] === 'default' &&
      JSON.stringify(d[0]) === '{"ad_storage":"denied","ad_user_data":"denied","ad_personalization":"denied","analytics_storage":"denied"}';
  };
  const nadaCarregado = m => padraoNegado(m) && consentimentos(m, 'update').length === 0 && !m.camada.some(x => x && ('pagina_limpa' in x || x.event === 'gtm.js'));
  const pedidoAoGoogle = page => page.waitForRequest(r => r.url().startsWith('https://www.googletagmanager.com/'), { timeout: 10000 }).catch(() => null);
  const enderecoDe = page => new URL(page.url());
  // A frase logo abaixo do botão com data-aceite de um lugar da abertura: o texto, o link, a posição e se está livre (no centro dela, ela)
  // rolar: 'topo' (a página no alto), 'botao' (o botão no meio da tela) ou 'fim' (o fim da página, onde a barra do celular aparece)
  const lerFrase = (page, onde, rolar) => page.evaluate(async ([onde, rolar]) => {
    const quadro = () => new Promise(ok => requestAnimationFrame(() => requestAnimationFrame(ok)));
    const b = document.querySelector(onde + ' [data-aceite]');
    if (!b) return null;
    if (rolar === 'botao') b.scrollIntoView({ block: 'center', behavior: 'instant' });
    else if (rolar === 'fim') window.scrollTo({ top: document.documentElement.scrollHeight, behavior: 'instant' });
    else window.scrollTo({ top: 0, behavior: 'instant' });
    await quadro();
    if (rolar === 'fim') { for (let i = 0; i < 30 && !document.body.hasAttribute('data-barra'); i++) await new Promise(ok => setTimeout(ok, 100)); await new Promise(ok => setTimeout(ok, 400)); }
    const p = b.nextElementSibling;
    if (!p || !p.matches('p.aceite')) return { semFrase: true, botao: b.textContent.trim() };
    const a = p.querySelectorAll('a');
    const rb = b.getBoundingClientRect(), rp = p.getBoundingClientRect();
    const livre = el => { const r = el.getBoundingClientRect(), x = document.elementFromPoint(r.left + r.width / 2, r.top + r.height / 2); return !!x && el.contains(x); };
    // O texto em si (não a caixa da frase): numa linha só e dentro da largura do botão (pedido 29); a letra à vista, com o zoom do cabeçalho
    const rg = document.createRange(); rg.selectNodeContents(p);
    const rt = rg.getBoundingClientRect(), topos = [...rg.getClientRects()].filter(x => x.width > 0).map(x => x.top);
    return { botao: b.textContent.trim(), tipo: b.tagName.toLowerCase(),
      umaLinha: topos.length > 0 && Math.max(...topos) - Math.min(...topos) <= 2, dentro: rt.left >= rb.left - 1 && rt.right <= rb.right + 1,
      larguraTexto: Math.round(rt.width * 10) / 10, larguraBotao: Math.round(rb.width * 10) / 10,
      // se a letra diminuiu (o tamanho escrito na frase), diminuiu só o que precisava: o texto ocupa pelo menos 90% do botão
      justa: !p.style.fontSize || rt.width >= rb.width * 0.9,
      letraVisual: Math.round(parseFloat(getComputedStyle(p).fontSize) * rb.width / (b.offsetWidth || rb.width) * 10) / 10, texto: p.textContent, links: a.length, linkTexto: a[0] && a[0].textContent,
      href: a[0] && a[0].getAttribute('href'), alvo: a[0] && a[0].getAttribute('target'), rel: a[0] && a[0].getAttribute('rel'),
      abaixo: rp.top >= rb.bottom - 1 && rp.top - rb.bottom <= 16, junto: rp.left < rb.right && rb.left < rp.right,
      naTela: rp.top >= 0 && rp.bottom <= innerHeight && rp.left >= 0 && rp.right <= innerWidth, livre: livre(p) && livre(b) && livre(a[0]),
      letra: parseFloat(getComputedStyle(p).fontSize), visivel: p.getClientRects().length > 0,
      r: 'botão ' + Math.round(rb.top) + '-' + Math.round(rb.bottom) + ', frase ' + Math.round(rp.top) + '-' + Math.round(rp.bottom) + ', ' + Math.round(rp.left) + '-' + Math.round(rp.right) };
  }, [onde, rolar]);
  const fraseCerta = f => !!f && !f.semFrase && f.tipo === 'button' && f.botao === 'Fazer a Análise' && f.texto === medicao.TEXTO_DO_ACEITE && f.links === 1 &&
    f.linkTexto === F.link.texto && f.href === F.link.endereco && f.alvo === '_blank' && /\bnoopener\b/.test(f.rel || '');

  for (const largura of [375, 360, 1440]) {
    const rotulo = 'medição ' + largura;
    console.log('\n· medição (o aceite no clique e o Tag Manager) · ' + largura + ' pixels' + (largura === 360 ? ', 640 de altura' : ''));

    // M1. Sem clique: nenhum aviso, nada guardado, nada para fora; a frase logo abaixo de cada "Fazer a Análise" com data-aceite
    let t = await abrir(browser, largura, PAGINA, [201], 201);
    await naTela(t.page, 'abertura');
    await t.page.evaluate(() => document.fonts.ready);
    await t.page.waitForTimeout(400);
    let m = await lerMedicao(t.page);
    conferir(!m.aviso, rotulo + ' · sem aviso de cookies (v20): nem o aviso, nem o link "Cookies", nem botão "Aceitar" ou "Recusar"');
    conferir(m.escolha === null && m.guardados === 0 && m.cookies === '', rotulo + ' · sem clique: nada guardado no navegador, nem escolha nem cookie');
    conferir(nadaCarregado(m), rotulo + ' · sem clique: consentimento padrão com a análise e os três de anúncio negados, antes de tudo; nenhum update, nenhuma pagina_limpa e nenhum carregador');
    const marcados = await t.page.evaluate(sel => [...document.querySelectorAll(sel)].map(b => (b.closest('#cabSafra') ? 'cabeçalho' : b.closest('.abertura__copy') ? 'página' : b.closest('#barraSafra') ? 'barra' : 'outro') + ':' + b.textContent.trim()), ACEITE);
    conferir(marcados.join('|') === 'cabeçalho:Fazer a Análise|página:Fazer a Análise|barra:Fazer a Análise',
      rotulo + ' · os três "Fazer a Análise" da abertura (cabeçalho, página e barra do rodapé) levam a marca do aceite, e só eles (' + marcados.join(' | ') + ')');
    const previa = await t.page.evaluate(sel => { const b = document.querySelector('.previa__botao'); return !!b && !b.matches(sel) && !(b.nextElementSibling && b.nextElementSibling.matches('p.aceite')); }, ACEITE);
    conferir(previa, rotulo + ' · o botão sobre o relatório de exemplo não é aceite: sem a marca e sem a frase (pergunta 2 da resposta do pedido 29)');
    // A capa da b (#136; pedido 29, quarta mensagem): o texto do Otávio e, no celular, tudo na primeira tela com o botão à vista.
    // Antes das frases: a leitura da frase do rodapé deixa a página no fim, e a conferência da barra, logo depois, conta com isso.
    const capa = await t.page.evaluate(async () => {
      window.scrollTo(0, 0); await new Promise(r => setTimeout(r, 300));
      const q = s => document.querySelector(s), txt = s => q(s) ? q(s).textContent.replace(/\s+/g, ' ').trim() : null;
      const bo = q('.abertura__bonus'), b = q('#botaoAbertura').getBoundingClientRect(), f = q('.abertura__copy p.aceite').getBoundingClientRect();
      return { selo: txt('.abertura__olho'), h1: txt('.abertura h1'), sub: txt('.abertura__lede'), bonus: txt('.abertura__bonus'),
        forte: bo && bo.querySelector('strong') ? bo.querySelector('strong').textContent : null, colado: !!bo && bo.nextElementSibling === q('#botaoAbertura'),
        fimBotao: Math.round(b.bottom), fimFrase: Math.round(f.bottom), alt: innerHeight,
        titulo: document.title, nomeExemplo: txt('.previa .rel__titulo'), corpo: document.body.innerText };
    });
    const nomeCerto = capa.titulo === NOME_ANALISE && capa.selo === NOME_ANALISE && capa.nomeExemplo === NOME_ANALISE && !capa.corpo.includes(NOME_ANTES);
    conferir(nomeCerto, rotulo + ' · o nome da Análise (#137): "' + NOME_ANALISE + '" no título da aba, no selo e no relatório de exemplo, e nenhum "' + NOME_ANTES + '" na capa' +
      (nomeCerto ? '' : ' (veio: ' + JSON.stringify({ titulo: capa.titulo, exemplo: capa.nomeExemplo, antes: capa.corpo.includes(NOME_ANTES) }) + ')'));
    delete capa.corpo;
    const capaCerta = capa.selo === 'Análise Estratégica do Funil' && capa.h1 === 'Recupere o dinheiro escondido nos leads que ficaram para trás' &&
      capa.sub === 'Responda as perguntas sobre o seu funil de vendas e veja, etapa por etapa, o que fazer a partir de hoje para multiplicar as vendas, sem investir um único real a mais em anúncios.' &&
      capa.bonus === 'Bônus Gratuito: Plano de Ação de 90 dias' && capa.forte === 'Bônus Gratuito:' && capa.colado;
    conferir(capaCerta, rotulo + ' · a capa da b (#136): o selo, a headline, a sub-headline e, logo acima do botão da página, o bônus, com o texto do Otávio' + (capaCerta ? '' : ' (veio: ' + JSON.stringify(capa) + ')'));
    if (largura < 900) conferir(capa.fimFrase <= capa.alt, rotulo + ' · no celular, sem rolar, a capa cabe na primeira tela com o botão à vista (pedido 29): o botão da página termina a ' + capa.fimBotao + ' px do alto e a frase dele a ' + capa.fimFrase + ', numa tela de ' + capa.alt + ' (sobram ' + (capa.alt - capa.fimFrase) + ')');
    const lugares = [['#cabSafra', 'do cabeçalho', 'topo'], ['.abertura__copy', 'da página', 'botao']].concat(largura < 900 ? [['#barraSafra', 'fixo do rodapé', 'fim']] : []);
    for (const [onde, nome, rolar] of lugares) {
      const f = await lerFrase(t.page, onde, rolar);
      conferir(fraseCerta(f), rotulo + ' · embaixo do "Fazer a Análise" ' + nome + ', a frase "' + medicao.TEXTO_DO_ACEITE + '", com "' + F.link.texto + '" como link para ' + F.link.endereco + ', numa aba nova' +
        (f && !fraseCerta(f) ? ' (veio: ' + JSON.stringify(f) + ')' : ''));
      conferir(!!f && f.visivel && f.abaixo && f.junto && f.naTela && f.livre && f.letra <= 12,
        rotulo + ' · a frase ' + nome + ' fica logo abaixo do botão, na tela, em letra pequena (' + (f && f.letra) + ' px), sem nada por cima dela nem do botão (' + (f && f.r) + ')');
      conferir(!!f && f.umaLinha && f.dentro && f.justa,
        rotulo + ' · a frase ' + nome + ' fica numa linha só, no máximo da largura do botão, e a letra só diminui o que precisa (pedido 29): texto de ' + (f && f.larguraTexto) + ' px, botão de ' + (f && f.larguraBotao) + ' px, letra de ' + (f && f.letraVisual) + ' px à vista');
    }
    const semNota = await t.page.evaluate(() => !document.querySelector('.abertura__nota') && !/Suas respostas servem só|Como a gente cuida dos seus dados/.test(document.body.innerText));
    conferir(semNota, rotulo + ' · a nota da capa saiu (pedido 29: "Elimine esse texto. Toda distração mata a conversão."): nem a nota, nem o texto dela');
    if (largura < 900) {
      // No fim da página, com a barra fixa (mais alta por causa da frase): o conteúdo da abertura acaba antes da barra
      const fim = await t.page.evaluate(() => {
        const barra = document.getElementById('barraSafra').getBoundingClientRect(), ab = document.querySelector('.abertura').getBoundingClientRect();
        return { barra: document.body.hasAttribute('data-barra'), topoBarra: Math.round(barra.top), fimAbertura: Math.round(ab.bottom), fimDaPagina: Math.abs(scrollY + innerHeight - document.documentElement.scrollHeight) <= 1 };
      });
      conferir(fim.barra && fim.fimDaPagina && fim.fimAbertura <= fim.topoBarra,
        rotulo + ' · no fim da página, a barra fixa (com a frase) não cobre nada: a abertura acaba em ' + fim.fimAbertura + ', a barra começa em ' + fim.topoBarra);
    } else {
      const barra = await t.page.evaluate(() => getComputedStyle(document.getElementById('barraSafra')).display);
      conferir(barra === 'none', rotulo + ' · no computador, a barra do rodapé (e a frase dela) não aparece');
    }
    conferir(t.externas.length === 0, rotulo + ' · sem clique: nenhuma requisição para outro endereço' + (t.externas.length ? ' (' + t.externas.join(', ') + ')' : ''));
    await t.ctx.close();

    // M2. O link da frase (página e cabeçalho) abre a política numa aba nova sem aceitar; o botão sobre o relatório de exemplo leva ao quiz sem aceitar
    t = await abrir(browser, largura, PAGINA, [201], 201);
    await naTela(t.page, 'abertura');
    const abas = [];
    for (const sel of ['.abertura__copy p.aceite a', '#cabSafra p.aceite a']) {
      const [aba] = await Promise.all([t.ctx.waitForEvent('page', { timeout: 10000 }).catch(() => null), t.page.locator(sel).click()]);
      if (aba) { await aba.waitForLoadState().catch(() => {}); abas.push(new URL(aba.url()).pathname); await aba.close(); } else abas.push('nenhuma');
    }
    await t.page.waitForTimeout(300);
    m = await lerMedicao(t.page);
    conferir(abas.every(a => a === F.link.endereco) && m.hash === '#abertura' && m.escolha === null && m.guardados === 0 && nadaCarregado(m),
      rotulo + ' · o link da frase (página e cabeçalho) abre ' + F.link.endereco + ' numa aba nova; o quiz fica na abertura, nada guardado, nada carregado (' + abas.join(', ') + ')');
    await t.page.locator('.previa__botao').click();
    await naTela(t.page, 'nome');
    await t.page.waitForTimeout(400);
    m = await lerMedicao(t.page);
    conferir(m.escolha === null && nadaCarregado(m) && t.externas.length === 0,
      rotulo + ' · o botão sobre o relatório de exemplo leva à primeira pergunta sem aceite: nada guardado, nada carregado, nada para fora');
    await t.ctx.close();

    // M3. O clique no "Fazer a Análise" da página, com o id_sessao no endereço e na página de origem: o aceite, e o mesmo clique leva ao quiz
    t = await abrir(browser, largura, PAGINA + '&id_sessao=' + SESSAO_TESTE, [201], 201, { referer: BASE + '?utm_source=bio&id_sessao=' + SESSAO_TESTE });
    await naTela(t.page, 'abertura');
    let pedido = pedidoAoGoogle(t.page);
    await t.page.locator('.abertura__copy ' + ACEITE).click();
    await pedido;
    await naTela(t.page, 'nome');
    await t.page.waitForTimeout(400);
    m = await lerMedicao(t.page);
    let end = enderecoDe(t.page);
    conferir(t.externas[0] === ALVO_GTM, rotulo + ' · clique: a primeira requisição para outro endereço é ' + ALVO_GTM + ' (' + (t.externas[0] || 'nenhuma') + ')');
    conferir(t.externas.length > 0 && t.externas.every(u => DO_GOOGLE.test(u)), rotulo + ' · clique: nenhuma requisição vai para fora do Google (' + t.externas.length + ': ' + [...new Set(t.externas)].join(', ') + ')');
    conferir(m.escolha === medicao.ESCOLHAS.aceitar && m.guardados === 1 && !m.aviso && m.hash === '#nome',
      rotulo + ' · clique: guarda só "aceito" (' + medicao.CHAVE_ESCOLHA + ') e o mesmo clique leva à primeira pergunta (' + m.hash + ')');
    const limpa = m.camada.find(x => x && 'pagina_limpa' in x);
    const camadaTexto = JSON.stringify(m.camada);
    conferir(limpa && limpa.pagina_limpa === BASE + 'analise/' + BUSCA && !camadaTexto.includes('id_sessao') && !camadaTexto.includes(SESSAO_TESTE),
      rotulo + ' · clique: pagina_limpa sem o id_sessao e sem o # (' + (limpa && limpa.pagina_limpa.replace(BASE, '/')) + '); nada da camada de dados tem o código da visita');
    conferir(limpa && limpa.origem_limpa === BASE + '?utm_source=bio', rotulo + ' · clique: origem_limpa sem o id_sessao da página de origem (' + (limpa && limpa.origem_limpa.replace(BASE, '/')) + ')');
    conferir(end.searchParams.get('id_sessao') === null && end.searchParams.get('utm_source') === 'bio' && end.searchParams.get('utm_campaign') === 'funil-01',
      rotulo + ' · clique: o endereço da barra fica sem o id_sessao, com os outros parâmetros (' + end.search + end.hash + ')');
    const atualizacoes = consentimentos(m, 'update');
    conferir(atualizacoes.length === 1 && JSON.stringify(atualizacoes[0]) === '{"analytics_storage":"granted"}' && padraoNegado(m),
      rotulo + ' · clique: o consentimento muda só a análise para concedida; os três de anúncio ficam negados');
    const iUpd = m.camada.findIndex(x => x && x.gtag && x.gtag[1] === 'update'), iLimpa = m.camada.indexOf(limpa), iGtm = m.camada.findIndex(x => x && x.event === 'gtm.js');
    conferir(iUpd > 0 && iUpd < iLimpa && iLimpa < iGtm && m.camada.filter(x => x && x.event === 'gtm.js').length === 1,
      rotulo + ' · clique: na camada de dados, o consentimento, depois a pagina_limpa e só então o carregador, uma vez (' + [iUpd, iLimpa, iGtm].join(', ') + ')');
    const iniM3 = doTipo(t, 'inicio_quiz')[0];
    conferir(iniM3 && iniM3.pacote.evento.id_sessao === SESSAO_TESTE, rotulo + ' · clique: o quiz leu o id_sessao antes de ele sair do endereço (o início do quiz leva ' + SESSAO_TESTE + ')');
    // Com "aceito" guardado, a página seguinte carrega o Tag Manager direto, sem clique
    const jaPedidas = t.externas.length;
    pedido = pedidoAoGoogle(t.page);
    await t.page.reload();
    await pedido;
    await t.page.waitForTimeout(400);
    m = await lerMedicao(t.page);
    const novas = t.externas.slice(jaPedidas);
    conferir(!m.aviso && novas[0] === ALVO_GTM && novas.every(u => DO_GOOGLE.test(u)) && consentimentos(m, 'update').length === 1 && m.camada.some(x => x && 'pagina_limpa' in x),
      rotulo + ' · com "aceito" guardado, ao abrir de novo: sem clique, o consentimento, a pagina_limpa e o gtm.js direto, só do Google');
    conferir(semDadoNoConsole(t), rotulo + ' · clique: console sem dado de pessoa');
    await t.ctx.close();

    // M4. Rodada inteira (eliminatório) pelo botão do cabeçalho, com o id_sessao da landing no endereço
    t = await abrir(browser, largura, PAGINA + '&id_sessao=' + SESSAO_DA_LANDING, [201], 201);
    await ateContato(t.page, ELIMINATORIO, largura, false, 'cabecalho');
    end = enderecoDe(t.page);
    await t.page.click('#enviar');
    await naTela(t.page, 'conversa');
    await opcao(t.page, 'Sim, eu quero');
    await t.page.waitForTimeout(500);
    m = await lerMedicao(t.page);
    const pacoteDe = tipo => doTipo(t, tipo)[0] && doTipo(t, tipo)[0].pacote;
    const sessoes = [pacoteDe('inicio_quiz'), t.pacotes[0], pacoteDe('interesse_pos_relatorio')].map(x => x && x.evento && x.evento.id_sessao);
    conferir(m.escolha === medicao.ESCOLHAS.aceitar && sessoes.length === 3 && sessoes.every(s => s === SESSAO_DA_LANDING),
      rotulo + ' · rodada inteira pelo botão do cabeçalho: o clique guarda "aceito"; o início, o fim do quiz e o clique levam o id_sessao do endereço original (' + sessoes.join(', ') + ')');
    conferir(end.searchParams.get('id_sessao') === null && end.searchParams.get('utm_source') === 'bio' && enderecoDe(t.page).searchParams.get('id_sessao') === null,
      rotulo + ' · rodada inteira: o endereço segue sem o id_sessao de tela em tela, com as utm (' + end.search + end.hash + ')');
    conferir(t.externas.filter(u => u === ALVO_GTM).length === 1 && t.externas.every(u => DO_GOOGLE.test(u)), rotulo + ' · rodada inteira: só o gtm.js do Google, uma vez, e nada mais para fora');
    conferir(semDadoNoConsole(t), rotulo + ' · rodada inteira: console sem dado de pessoa');
    await t.ctx.close();

    // M5. Teclado: o Tab chega ao "Fazer a Análise" do cabeçalho e, logo depois, ao link da frase; o Enter no botão é o aceite
    t = await abrir(browser, largura, PAGINA, [201], 201);
    await naTela(t.page, 'abertura');
    // O contorno do foco à vista: a largura calculada vezes o zoom do cabeçalho (0,893 em 375 e 0,857 em 360). Os 2 px da página, com o
    // zoom, dão 1,79 px, que o navegador arredonda para 1 pixel de tela. Antes de a frase ficar sem transição (pedido 29), o teste
    // lia o contorno no meio da transição de 0,001 s do movimento reduzido, ainda nos 3 px iniciais, e pedia 2 px
    const focado = () => t.page.evaluate(sel => { const e = document.activeElement, c = getComputedStyle(e), r = e.getBoundingClientRect();
      const zoom = e.offsetWidth ? r.width / e.offsetWidth : 1, contorno = Math.round(parseFloat(c.outlineWidth) * zoom * 100) / 100;
      return { aceite: e.matches(sel), noCabecalho: !!e.closest('#cabSafra'), link: e.matches('p.aceite a'), texto: (e.textContent || '').trim(), contorno,
        visivel: e.matches(':focus-visible') && c.outlineStyle !== 'none' && contorno >= 0.99 }; }, ACEITE);
    let fb = null;
    for (let k = 0; k < 8; k++) { await t.page.keyboard.press('Tab'); fb = await focado(); if (fb.aceite) break; }
    await t.page.keyboard.press('Tab');
    const fl = await focado();
    conferir(fb.aceite && fb.noCabecalho && fl.link && fl.noCabecalho && fl.texto === F.link.texto && fl.visivel,
      rotulo + ' · teclado: o Tab chega ao "Fazer a Análise" do cabeçalho e, logo depois, ao link "' + F.link.texto + '" da frase, com o foco visível (' + fb.texto + ', ' + fl.texto + '; contorno de ' + fl.contorno + ' px à vista)');
    await t.page.keyboard.press('Shift+Tab');
    pedido = pedidoAoGoogle(t.page);
    await t.page.keyboard.press('Enter');
    await pedido;
    await naTela(t.page, 'nome');
    await t.page.waitForTimeout(300);
    m = await lerMedicao(t.page);
    conferir(m.escolha === medicao.ESCOLHAS.aceitar && t.externas[0] === ALVO_GTM && consentimentos(m, 'update').length === 1,
      rotulo + ' · teclado: Enter no botão do cabeçalho guarda "aceito", carrega o gtm.js e leva à primeira pergunta');
    await t.ctx.close();

    // M6. Um "recusado" guardado antes da v20 (no aviso de antes): nada carrega ao abrir; o clique troca por "aceito" e só então carrega.
    // No celular, o clique é o do botão fixo do rodapé
    t = await abrir(browser, largura, PAGINA, [201], 201);
    await naTela(t.page, 'abertura');
    await t.page.evaluate(([chave, valor]) => localStorage.setItem(chave, valor), [medicao.CHAVE_ESCOLHA, medicao.ESCOLHAS.recusar]);
    await t.page.reload();
    await naTela(t.page, 'abertura');
    await t.page.waitForTimeout(600);
    m = await lerMedicao(t.page);
    conferir(m.escolha === medicao.ESCOLHAS.recusar && !m.aviso && nadaCarregado(m) && t.externas.length === 0,
      rotulo + ' · com "recusado" guardado de antes: ao abrir, nenhum aviso e nada carregado, nada para fora');
    const onde = largura < 900 ? '#barraSafra' : '.abertura__copy';
    if (largura < 900) {
      await t.page.evaluate(() => window.scrollTo(0, document.documentElement.scrollHeight));
      await t.page.waitForFunction(() => document.body.hasAttribute('data-barra'), null, { timeout: 5000 });
    }
    pedido = pedidoAoGoogle(t.page);
    await t.page.locator(onde + ' ' + ACEITE).click();
    await pedido;
    await naTela(t.page, 'nome');
    await t.page.waitForTimeout(300);
    m = await lerMedicao(t.page);
    conferir(m.escolha === medicao.ESCOLHAS.aceitar && m.guardados === 1 && t.externas[0] === ALVO_GTM && consentimentos(m, 'update').length === 1,
      rotulo + ' · com "recusado" guardado, o clique no "Fazer a Análise" ' + (largura < 900 ? 'fixo do rodapé' : 'da página') + ' troca por "aceito" e só então carrega o gtm.js');
    await t.ctx.close();
  }

  // ··· v15 da página (#130): no ar, sem o painel "Telas" ···
  const MONTADOR = fs.readFileSync(path.join(RAIZ, 'entregas/prototipo-funil-01/montar-site.mjs'), 'utf8');
  conferir(MONTADOR.includes("const META_REVISAO = '" + META_REVISAO + "'"), 'no ar (#130): a meta posta aqui é a mesma que a montagem põe na página do site (' + META_REVISAO + ')');
  const painelTelas = page => page.evaluate(() => {
    const p = document.getElementById('proto'), b = document.getElementById('protoBotao');
    const r = b && b.getBoundingClientRect();
    return { escondido: !!p && p.hidden && getComputedStyle(p).display === 'none', botaoVisivel: !!r && r.width > 0 && r.height > 0, meta: (document.querySelector('meta[name="safra-revisao"]') || {}).content || '' };
  });
  for (const largura of [375, 360, 1440]) {
    const rotulo = 'no ar (#130) · ' + largura;
    // 1. Abrindo pela landing: o painel "Telas" escondido e fora do Tab
    let t = await abrir(browser, largura, BASE + 'analise/' + BUSCA, [201], 201, { semRevisao: true });
    await naTela(t.page, 'abertura');
    await t.page.waitForTimeout(300);
    let pt = await painelTelas(t.page);
    const focaveis = [];
    for (let k = 0; k < 40; k++) { await t.page.keyboard.press('Tab'); focaveis.push(await t.page.evaluate(() => !!document.activeElement.closest('#proto'))); }
    conferir(pt.meta === 'desligada' && pt.escondido && !pt.botaoVisivel && !focaveis.some(Boolean), rotulo + ' · o painel "Telas" não aparece nem recebe o foco pelo Tab');
    await t.ctx.close();
    // 2. O endereço com a tela no fim (#relatorio e as outras) abre na abertura, sem nada enviado além do início do quiz
    const abriram = [];
    for (const id of ['relatorio', 'relatorio-chute', 'conversa', 'contato']) {
      t = await abrir(browser, largura, BASE + 'analise/' + BUSCA + '#' + id, [201], 201, { semRevisao: true });
      await t.page.waitForTimeout(800);
      const h = await t.page.evaluate(() => location.hash);
      abriram.push('#' + id + ' → ' + h + (t.envios.length ? ' (com envio)' : ''));
      await t.ctx.close();
    }
    conferir(abriram.every(x => / → #abertura$/.test(x)), rotulo + ' · o endereço com a tela no fim abre na abertura (' + abriram.join('; ') + ')');
    // 3. A rodada inteira funciona sem o painel: do botão da abertura ao relatório, com o fim do quiz gravado; recarregar no relatório volta à abertura
    t = await abrir(browser, largura, BASE + 'analise/' + BUSCA, [201], 201, { semRevisao: true });
    await naTela(t.page, 'abertura');
    await ateContato(t.page, EXEMPLO, largura, false);
    await t.page.click('#enviar');
    await naTela(t.page, 'conversa');
    await opcao(t.page, 'Sim, eu quero');
    await t.page.locator('[data-corpo] [data-acao="ver-diagnostico"]').click({ timeout: 15000 });
    await naTela(t.page, 'relatorio');
    await t.page.waitForTimeout(500);
    pt = await painelTelas(t.page);
    conferir(t.pacotes.length === 1 && t.pacotes[0] && garcom.conferirPacote(t.pacotes[0]) === null && doTipo(t, 'inicio_quiz').length === 1 && pt.escondido && !pt.botaoVisivel,
      rotulo + ' · a rodada inteira funciona sem o painel: o fim do quiz gravado (' + t.pacotes.length + ' pacote), a conversa e o relatório, e o painel escondido até o fim');
    conferirConviteWhatsApp(await lerRelatorio(t.page), rotulo);
    await t.page.reload();
    await t.page.waitForTimeout(800);
    const depois = await t.page.evaluate(() => location.hash);
    conferir(depois === '#abertura' && t.pacotes.length === 1, rotulo + ' · recarregar no relatório volta à abertura (' + depois + '), sem reenviar o fim do quiz');
    conferir(soOCarregador(t) && semDadoNoConsole(t), rotulo + ' · nenhuma requisição para outro endereço, salvo o gtm.js do Google depois do aceite (v20), e o console sem dado de pessoa');
    await t.ctx.close();
  }
  // Sem a meta (a entrega crua, para revisão), o painel e o #relatorio continuam como antes
  {
    const t = await abrir(browser, 1440, BASE + 'analise/' + BUSCA + '#relatorio', [201], 201);
    await t.page.waitForTimeout(800);
    const pt = await painelTelas(t.page);
    const h = await t.page.evaluate(() => location.hash);
    conferir(pt.meta === '' && !pt.escondido && pt.botaoVisivel && h === '#relatorio', 'revisão (#130): sem a meta, o painel "Telas" aparece e o #relatorio abre o relatório, como antes');
    await t.ctx.close();
  }

  // ════ v17 da página (pedido 25 e o adendo do Google Analytics, 04/12/2026): as etapas, a barreira do contato e os cookies ════
  {
    const ETAPAS_V17 = { nome: 1, ramo: 2, faturamento: 3, vendedores: 4, quem_marca: 5, valor_medio: 6, origem: 7, crm: 8, cargo: 9,
      lembra: 10, numeros: 11, chute: 11, causa: 12, causa2: 13, causa3: 14, contato: 15, montando: 16, conversa: 17, relatorio: 18 };
    const CAMINHO_EXEMPLO = ['nome', 'ramo', 'faturamento', 'vendedores', 'quem_marca', 'valor_medio', 'origem', 'crm', 'cargo', 'lembra',
      'numeros', 'causa', 'causa2', 'causa3', 'contato', 'montando', 'conversa', 'relatorio'];
    // no dataLayer (resposta do Otávio, 04/12/2026: nenhuma resposta ao Google, nem indireta): numeros e chute são uma etapa só,
    // valores, com a ordem 11. A conversa, que até a v18 não ia, vai desde a v19 (pedido 27: aparece para todo mundo). No banco, nada muda
    const NO_DATALAYER = { numeros: 'valores', chute: 'valores' };
    const noDataLayer = id => (id in NO_DATALAYER ? NO_DATALAYER[id] : id);
    const SESSAO_V17 = 'sessao-landing-teste-v17';
    const UTM_V17 = '&utm_medium=cpc&utm_content=criativo-07&utm_term=donos_de_agencia';
    const etapasDe = t => t.medicoes.filter(m => m.pacote && m.pacote.medicao && m.pacote.medicao.tipo === 'etapa').map(m => m.pacote.medicao);
    const barreirasDe = t => t.medicoes.filter(m => m.pacote && m.pacote.medicao && m.pacote.medicao.tipo === 'barreira').map(m => m.pacote.medicao);
    const cookiesDe = t => t.medicoes.filter(m => m.pacote && m.pacote.medicao && m.pacote.medicao.tipo === 'cookies').map(m => m.pacote.medicao);
    // os avisos da página ao dataLayer (os objetos com event; os do consentimento do Google são outra coisa)
    const camada = page => page.evaluate(() => (window.dataLayer || []).filter(x => x && typeof x === 'object' && typeof x.event === 'string' && /^quiz_/.test(x.event))
      .map(x => JSON.parse(JSON.stringify(x))));
    const VALOR_GA = v => (typeof v === 'string' && /^[a-z0-9_]{1,40}$/.test(v)) || Number.isInteger(v);
    const tentarEnviar = async page => { await page.locator('#enviar').click({ force: true }); await espera(700); };

    // E1. Rodada inteira, como no ar (sem o painel "Telas"), com a sessão e as cinco utm da landing: cada etapa uma vez, na ordem,
    // com os segundos e as utm do inicio_quiz; os mesmos valores no quiz_etapa do dataLayer; as barreiras do contato
    {
      const rotulo = 'etapas (v17), 1440';
      const t = await abrir(browser, 1440, BASE + 'analise/' + BUSCA + UTM_V17 + '&id_sessao=' + SESSAO_V17, [201], 201, { semRevisao: true });
      await ateContato(t.page, EXEMPLO, 1440, false);
      // as barreiras: três tentativas barradas, cada uma com os campos e os motivos dela; nunca o valor
      await t.page.fill('#nome', ''); await t.page.fill('#email', ''); await t.page.fill('#tel', '');
      const desligado = await t.page.locator('#enviar').isDisabled();
      await tentarEnviar(t.page);
      await t.page.fill('#nome', 'T'); await t.page.fill('#email', 'joana@teste'); await t.page.fill('#tel', '0090000');
      await tentarEnviar(t.page);
      await t.page.fill('#nome', PESSOA.nome); await t.page.fill('#email', PESSOA.email); await t.page.fill('#tel', '00800000000');
      await tentarEnviar(t.page);
      const naTelaDoContato = await t.page.evaluate(() => location.hash);
      await t.page.fill('#tel', PESSOA.tel);
      const antesDoEnvio = barreirasDe(t).length;
      await t.page.click('#enviar');
      await ateORelatorio(t);
      await espera(500);
      const etapas = etapasDe(t), barreiras = barreirasDe(t), dl = await camada(t.page);
      const ini = doTipo(t, 'inicio_quiz')[0], ie = ini && ini.pacote.evento;
      conferir(desligado && naTelaDoContato === '#contato' && antesDoEnvio === 7 && barreiras.length === 7 && t.pacotes.length === 1,
        rotulo + ' · as três tentativas barradas não saem do contato, o envio de verdade passa, e só as barradas viram barreira (' + barreiras.length + ')');
      conferir(JSON.stringify(etapas.map(e => e.etapa)) === JSON.stringify(CAMINHO_EXEMPLO),
        rotulo + ' · cada etapa vista vai ao banco uma vez, na ordem do caminho (' + etapas.map(e => e.ordem + ' ' + e.etapa).join(', ') + ')');
      conferir(etapas.every(e => e.ordem === ETAPAS_V17[e.etapa]), rotulo + ' · cada etapa com a ordem da lista da migração 006');
      const segs = etapas.map(e => e.segundos), limite = Math.ceil((Date.now() - t.abertoEm) / 1000) + 1;
      conferir(segs.every((s, i) => Number.isInteger(s) && s >= 0 && s <= limite && (i === 0 || s >= segs[i - 1])),
        rotulo + ' · os segundos desde a abertura, inteiros e sem voltar (' + segs.join(', ') + '; o teste durou ' + limite + ' s)');
      conferir(!!ie && etapas.every(e => e.id_sessao === SESSAO_V17 && e.id_sessao === ie.id_sessao && ['utm_source', 'utm_campaign', 'utm_medium', 'utm_content', 'utm_term'].every(k => e[k] === ie[k]))
        && etapas[0].utm_medium === 'cpc' && etapas[0].utm_content === 'criativo-07' && etapas[0].utm_term === 'donos_de_agencia',
        rotulo + ' · a mesma sessão e as mesmas cinco utm do inicio_quiz em toda etapa (' + (ie ? [ie.utm_source, ie.utm_campaign, ie.utm_medium, ie.utm_content, ie.utm_term].join(', ') : 'sem inicio_quiz') + ')');
      conferir(etapas.every(e => Object.keys(e).join() === 'tipo,id_sessao,etapa,ordem,segundos,utm_source,utm_campaign,utm_medium,utm_content,utm_term')
        && t.medicoes.every(m => m.metodo === 'POST' && m.tipo === 'application/json' && garcom.conferirMedicao(m.pacote) === null),
        rotulo + ' · todo pacote da medição é POST em JSON, só com os campos da lista (sem equipe fora da equipe) e passa na conferência do garçom v8 (' + t.medicoes.length + ')');
      conferir(JSON.stringify(barreiras.map(b => b.campo + ':' + b.motivo)) === JSON.stringify(['nome:vazio', 'email:vazio', 'telefone:vazio', 'nome:curto', 'email:formato', 'telefone:incompleto', 'telefone:formato'])
        && barreiras.every(b => Object.keys(b).join() === 'tipo,id_sessao,campo,motivo'),
        rotulo + ' · as barreiras: os três vazios; nome curto, e-mail fora do formato e WhatsApp incompleto; WhatsApp de 11 números sem o 9 (' + barreiras.map(b => b.campo + ' · ' + b.motivo).join(', ') + ')');
      const tudoQueSaiu = JSON.stringify(t.medicoes.map(m => m.pacote)) + JSON.stringify(dl);
      conferir(!/joana|teste|0090000|00800000000|TESTE|R\$|500 mil|Agência|mil/i.test(tudoQueSaiu.replace(/sessao-landing-teste-v17/g, '')),
        rotulo + ' · nada do que a pessoa digitou ou respondeu sai na medição nem no dataLayer');
      // o dataLayer: um quiz_etapa por etapa, com os mesmos valores do banco (numeros como valores; a conversa dentro, v19), e um
      // quiz_barreira por campo barrado
      const qe = dl.filter(x => x.event === 'quiz_etapa'), qb = dl.filter(x => x.event === 'quiz_barreira');
      const esperadas = etapas.filter(e => noDataLayer(e.etapa)).map(e => ({ id: noDataLayer(e.etapa), ordem: e.ordem, segundos: e.segundos }));
      conferir(qe.length === esperadas.length && qe.every((x, i) => Object.keys(x).join() === 'event,etapa_id,etapa_ordem,segundos_desde_inicio'
        && x.etapa_id === esperadas[i].id && x.etapa_ordem === esperadas[i].ordem && x.segundos_desde_inicio === esperadas[i].segundos),
        rotulo + ' · quiz_etapa: um por etapa, com a mesma ordem e os mesmos segundos que foram ao banco (' + qe.length + ')');
      conferir(etapas.some(e => e.etapa === 'numeros') && etapas.some(e => e.etapa === 'conversa')
        && qe.filter(x => x.etapa_id === 'valores').length === 1 && qe.find(x => x.etapa_id === 'valores').etapa_ordem === 11
        && !qe.some(x => ['numeros', 'chute'].includes(x.etapa_id))
        && qe.filter(x => x.etapa_id === 'conversa').length === 1 && qe.find(x => x.etapa_id === 'conversa').etapa_ordem === 17,
        rotulo + ' · no banco, numeros e a conversa; no dataLayer, valores (ordem 11) no lugar de numeros, e a conversa como etapa 17 (v19; pedido 27) (' + qe.map(x => x.etapa_id).join(', ') + ')');
      conferir(qb.length === 7 && qb.every((x, i) => Object.keys(x).join() === 'event,campo,motivo' && x.campo === barreiras[i].campo && x.motivo === barreiras[i].motivo),
        rotulo + ' · quiz_barreira: um por campo barrado, com o campo e o motivo, nada mais (' + qb.map(x => x.campo + ':' + x.motivo).join(', ') + ')');
      conferir(qe.concat(qb).every(x => Object.entries(x).every(([k, v]) => k === 'event' || VALOR_GA(v))) && !JSON.stringify(dl).includes(SESSAO_V17),
        rotulo + ' · no quiz_etapa e no quiz_barreira, valores em minúsculas, sem acento nem espaço, até 40 caracteres; e nada no dataLayer leva o id_sessao');
      const antigos = dl.filter(x => !['quiz_etapa', 'quiz_barreira'].includes(x.event)).map(x => x.event);
      conferir(JSON.stringify(antigos) === JSON.stringify(['quiz_iniciado', 'quiz_enviado', 'quiz_qualificado']),
        rotulo + ' · os avisos de antes ao dataLayer continuam os mesmos, uma vez cada (' + antigos.join(', ') + ')');
      conferir(soOCarregador(t) && semDadoNoConsole(t), rotulo + ' · nenhuma requisição para outro endereço, salvo o gtm.js do Google depois do aceite (v20), e o console sem dado de pessoa');
      await t.ctx.close();
    }

    // E2. Voltar uma tela (o lápis de corrigir) não manda a etapa de novo, nem ao banco nem ao dataLayer
    {
      const rotulo = 'etapas (v17), voltar uma tela';
      const t = await abrir(browser, 1440, PAGINA, [201], 201, { semRevisao: true });
      await naTela(t.page, 'abertura');
      await t.page.locator('.abertura__copy [data-acao="proximo"]').click();
      await naTela(t.page, 'nome'); await t.page.fill('#nomeIn', 'Joana'); await t.page.click('#seguir');
      await naTela(t.page, 'ramo'); await opcao(t.page, EXEMPLO.ramo);
      await naTela(t.page, 'faturamento');
      await t.page.locator('[data-editar="ramo"]').first().click();
      await naTela(t.page, 'ramo'); await opcao(t.page, EXEMPLO.ramo);
      await naTela(t.page, 'faturamento');
      await espera(500);
      const etapas = etapasDe(t), qe = (await camada(t.page)).filter(x => x.event === 'quiz_etapa');
      conferir(etapas.map(e => e.etapa).join() === 'nome,ramo,faturamento' && qe.map(x => x.etapa_id).join() === 'nome,ramo,faturamento',
        rotulo + ': depois de voltar ao ramo e seguir de novo, nome, ramo e faturamento uma vez cada, no banco e no dataLayer (' + etapas.map(e => e.etapa).join(', ') + ')');
      await t.ctx.close();
    }

    // E3. No celular, com toque: o toque no botão desligado conta uma vez só (chega como pointerup e touchend)
    {
      const rotulo = 'barreira (v17), toque, 375';
      const t = await abrir(browser, 375, PAGINA, [201], 201, { semRevisao: true, toque: true });
      await ateContato(t.page, EXEMPLO, 375, false);
      await t.page.fill('#nome', '');
      await t.page.tap('#enviar', { force: true });
      await espera(800);
      const b = barreirasDe(t), qb = (await camada(t.page)).filter(x => x.event === 'quiz_barreira');
      conferir(b.length === 1 && b[0].campo === 'nome' && b[0].motivo === 'vazio' && qb.length === 1,
        rotulo + ': um toque, uma barreira (nome · vazio), no banco e no dataLayer (' + b.length + ' e ' + qb.length + ')');
      await t.ctx.close();
    }

    // E4. Os cookies (v20; #135): sem aviso, a escolha que vai ao banco é o primeiro clique num botão com data-aceite da sessão, sempre
    // aceitou, uma vez; o link da frase e o botão sobre o relatório de exemplo não contam, e nada disso vai ao dataLayer
    {
      const rotulo = 'cookies (v20)';
      let t = await abrir(browser, 1440, PAGINA, [201], 201, { semRevisao: true });
      await naTela(t.page, 'abertura');
      const [aba] = await Promise.all([t.ctx.waitForEvent('page', { timeout: 10000 }).catch(() => null), t.page.locator('.abertura__copy p.aceite a').click()]);
      if (aba) await aba.close();
      await espera(300);
      const peloLink = cookiesDe(t).length;
      await t.page.locator('.abertura__copy [data-aceite]').click();
      await naTela(t.page, 'nome');
      await espera(300);
      // o botão do cabeçalho de novo, fora da abertura (o quiz não anda): a mesma sessão não manda outra escolha
      await t.page.evaluate(() => document.querySelector('#cabSafra [data-aceite]').click());
      await espera(400);
      const c = cookiesDe(t);
      conferir(peloLink === 0 && c.length === 1 && c[0].escolha === 'aceitou' && Object.keys(c[0]).join() === 'tipo,id_sessao,escolha' && garcom.conferirMedicao({ medicao: c[0] }) === null
        && !(await camada(t.page)).some(x => /cookie/.test(x.event)),
        rotulo + ': o link da frase não conta; o clique no "Fazer a Análise" vai ao banco como aceitou, uma vez (' + c.map(x => x.escolha).join(', ') + '); outro clique na mesma sessão não manda outra, e nada disso vai ao dataLayer');
      await t.ctx.close();
      t = await abrir(browser, 1440, PAGINA, [201], 201, { semRevisao: true });
      await naTela(t.page, 'abertura');
      await t.page.locator('.previa__botao').click();
      await naTela(t.page, 'nome');
      await espera(400);
      conferir(cookiesDe(t).length === 0, rotulo + ': o botão sobre o relatório de exemplo leva ao quiz e não manda escolha de cookies');
      await t.ctx.close();
    }

    // E5. Aparelho da equipe (o cookie svs_equipe=1): equipe: true em tudo que vai ao banco, e nada a mais no dataLayer nem no início do quiz
    {
      const rotulo = 'equipe (v17)';
      const t = await abrir(browser, 1440, PAGINA, [201], 201, { semRevisao: true, cookies: [{ name: 'svs_equipe', value: '1', url: BASE }] });
      await naTela(t.page, 'abertura');
      await t.page.locator('.abertura__copy [data-acao="proximo"]').click();
      await naTela(t.page, 'nome'); await t.page.fill('#nomeIn', 'Joana'); await t.page.click('#seguir');
      await naTela(t.page, 'ramo');
      await espera(500);
      const todos = t.medicoes.map(m => m.pacote.medicao), qe = (await camada(t.page)).filter(x => x.event === 'quiz_etapa');
      const ini = doTipo(t, 'inicio_quiz')[0];
      conferir(todos.length === 3 && todos.every(m => m.equipe === true && garcom.conferirMedicao({ medicao: m }) === null),
        rotulo + ': com o cookie svs_equipe=1, a escolha (o clique no "Fazer a Análise"; v20) e as duas etapas vão ao banco com equipe: true (' + todos.map(m => m.tipo + (m.etapa ? ' ' + m.etapa : '')).join(', ') + ')');
      conferir(qe.length === 2 && qe.every(x => !('equipe' in x)) && !!ini && !('equipe' in ini.pacote.evento),
        rotulo + ': o dataLayer e o início do quiz não levam a marca da equipe');
      await t.ctx.close();
    }

    // E6. A medição nunca trava a tela: com o /api/medicao pendurado (sem resposta) ou fora do ar, a rodada inteira segue igual
    for (const modo of ['pendurar', 'abortar', 503]) {
      const rotulo = 'medição fora (v17), ' + modo;
      const t = await abrir(browser, 1440, PAGINA, [201], 201, { semRevisao: true, medicao: modo });
      const t0 = Date.now();
      await ateContato(t.page, EXEMPLO, 1440, false);
      await t.page.click('#enviar');
      await ateORelatorio(t);
      const aviso = await t.page.evaluate(() => !document.getElementById('avisoEnvio').hidden);
      conferir(t.pacotes.length === 1 && !aviso && etapasDe(t).length === CAMINHO_EXEMPLO.length,
        rotulo + ': a rodada vai até o relatório, o fim do quiz é gravado, nenhum aviso aparece (' + etapasDe(t).length + ' etapas tentadas, ' + Math.round((Date.now() - t0) / 1000) + ' s)');
      await t.ctx.close();
    }

    // E7. Aberta direto do arquivo: nada vai ao banco, e os avisos ao dataLayer saem do mesmo jeito (o push é sempre)
    {
      const t = await abrir(browser, 1440, ARQUIVO, [201], 201);
      await naTela(t.page, 'abertura');
      await t.page.locator('.abertura__copy [data-acao="proximo"]').click();
      await naTela(t.page, 'nome'); await t.page.fill('#nomeIn', 'Joana'); await t.page.click('#seguir');
      await naTela(t.page, 'ramo');
      await espera(300);
      const qe = (await camada(t.page)).filter(x => x.event === 'quiz_etapa');
      conferir(t.medicoes.length === 0 && !t.pedidos.some(u => u.includes('/api/')) && qe.map(x => x.etapa_id).join() === 'nome,ramo',
        'arquivo (v17): nenhum pedido ao /api/medicao, e o quiz_etapa vai ao dataLayer do mesmo jeito (' + qe.map(x => x.etapa_id).join(', ') + ')');
      await t.ctx.close();
    }

    // E9. Quem não lembra dos números (chute): no banco, a etapa chute; no dataLayer, a mesma valores, com a ordem 11
    {
      const rotulo = 'etapas (v17), quem não lembra';
      const t = await abrir(browser, 1440, PAGINA, [201], 201, { semRevisao: true });
      await ateContato(t.page, NAO_LEMBRA, 1440, false);
      await espera(500);
      const etapas = etapasDe(t), qe = (await camada(t.page)).filter(x => x.event === 'quiz_etapa');
      const doBanco = etapas.find(e => e.ordem === 11), noGa = qe.find(x => x.etapa_ordem === 11);
      conferir(!!doBanco && doBanco.etapa === 'chute' && !!noGa && noGa.etapa_id === 'valores' && noGa.segundos_desde_inicio === doBanco.segundos
        && !qe.some(x => ['numeros', 'chute'].includes(x.etapa_id)) && qe.length === etapas.length,
        rotulo + ': no banco, chute; no dataLayer, valores com a ordem 11 e os mesmos segundos, como para quem lembra (' + qe.map(x => x.etapa_id).join(', ') + ')');
      await t.ctx.close();
    }

    // E8. Revisão: a tela aberta pelo endereço (#relatorio) ou pelo painel "Telas" não conta como etapa vista
    {
      const t = await abrir(browser, 1440, PAGINA + '#relatorio', [201], 201);
      await naTela(t.page, 'relatorio');
      await t.page.locator('#protoBotao').click();
      await t.page.locator('#protoPainel [data-ir="contato"]').click();
      await naTela(t.page, 'contato');
      await espera(500);
      const qe = (await camada(t.page)).filter(x => x.event === 'quiz_etapa');
      conferir(etapasDe(t).length === 0 && qe.length === 0, 'revisão (v17): o #relatorio e o painel "Telas" não mandam etapa, nem ao banco nem ao dataLayer');
      await t.ctx.close();
    }
  }

  await browser.close();
  srv.close();
  console.log('\n' + (falhas ? falhas + ' conferência(s) falharam' : 'Tudo certo: todas as conferências passaram'));
  process.exit(falhas ? 1 : 0);
})().catch(e => { console.error(e); process.exit(1); });
