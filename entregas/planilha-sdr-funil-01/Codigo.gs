/*
 * ---
 * id: planilha-sdr-funil-01
 * versao: 7
 * status: rascunho
 * aprovado_por:
 *   otavio: pendente
 * depende_de:
 *   - id: funil-01-planilha-sdr
 *     versao: 3
 *   - id: garcom
 *     versao: 6
 *   - id: banco-rascunho
 *     versao: 5
 *   - id: banco-migracao-002
 *     versao: 1
 *   - id: banco-migracao-003
 *     versao: 1
 *   - id: banco-migracao-007
 *     versao: 2
 *   - id: regra-seguranca
 *     versao: 3
 *   - id: decisoes
 *     versao: 19
 * desatualizado: true
 * ---
 *
 * Planilha do SDR do funil-01 · Apps Script (JavaScript V8, sem bibliotecas).
 * Leia entregas/planilha-sdr-funil-01/README.md antes de usar.
 *
 * DADO PESSOAL PELA EXCEÇÃO DA REGRA 4 (nucleo/regras/seguranca.md v3, regra 4; decisão do Otávio,
 * 09/11/2026, 5.4 com 16.8 e 24.1; base/decisoes.md, #114): esta planilha é o único lugar do Google
 * Drive com dado pessoal. Mora no Drive do Safra, com acesso só do Otávio e de quem liga para os
 * leads, sem outro compartilhamento; quem liga abre só a planilha (#95). Leads de teste continuam
 * marcados (#102: nome começando por TESTE, e-mail @teste.invalid) e saem pela limpeza dos leads
 * de teste. (Até a v4, este aviso dizia "só dados de teste até a decisão"; a decisão é a #114.)
 *
 * Destino dos contatos em conflito (conflito-17): este código segue o lado 2 (banco e planilha,
 * #90), sem escolher. Protótipo de teste não é entrega.
 *
 * O que faz:
 *   instalar()          o Otávio roda uma vez (rodar de novo não estraga nada): abas "fila" (a
 *                       primeira) e "respostas" (a segunda), cabeçalhos na ordem de
 *                       funis/funil-01/planilha-sdr.md, primeira linha congelada, lista fechada em
 *                       estagio, estado e canal da fila, gatilho de 5 minutos
 *   buscarLeadsNovos()  o gatilho roda a cada 5 minutos: pede ao garçom os leads novos pela porta
 *                       privada (GET /api/planilha/leads-novos) e acrescenta linhas no fim das duas
 *                       abas, a mesma pessoa nas duas, na mesma rodada
 *   desligar()          apaga o gatilho; não mexe nas abas nem nas propriedades
 *   testarAvisoWhatsapp()  rodar à mão: manda um aviso de exemplo para os números de AVISO_NUMEROS
 *   atualizarPedido27()    v7, o Otávio roda uma vez, logo depois de colar esta versão: põe o
 *                       cabeçalho "qualificado" na aba fila, preenche essa coluna nas linhas que já
 *                       existem (pela aba respostas) e faz a recuperação dos leads de 03/12/2026
 *
 * Propriedades do script (Configurações do projeto, Propriedades do script), nunca no código:
 *   GARCOM_URL          endereço do protótipo, com https:// e sem barra no fim
 *   CHAVE_PLANILHA      a mesma do segredo CHAVE_PLANILHA do Worker (pelo menos 32 caracteres)
 * O script guarda sozinho o cursor em CURSOR_GRAVADO_EM e CURSOR_ID_PESSOA (pergunta 24.3) e, desde
 * a v7, a hora da recuperação em RECUPERACAO_ATE (atualizarPedido27).
 * v6, aviso no WhatsApp (opcionais; sem elas, a busca segue igual e o aviso não sai):
 *   EVOLUTION_KEY       a mesma chave da Evolution API do script do Raio-X da Soulstory
 *   AVISO_NUMEROS       números da equipe, separados por vírgula (Brasil com DDD; fora do Brasil
 *                       com + e o código do país, por exemplo +1 407 000 0000)
 *
 * Nada de dado pessoal no registro: só contagens e códigos.
 * A volta do status para o banco não existe ainda (não há porta para isso): não está aqui.
 *
 * Versão 7 (05/12/2026, pedido 27; decisão do Otávio #134): a partir da v6 que roda na planilha (a do
 * aviso no WhatsApp). Com a migração 007 v2, o banco manda todo fim de quiz desde 03/12/2026, 12h40 UTC,
 * de qualquer faixa, qualificado ou não; este código deixa de pular quem não é faixa a ou b ("fora
 * da faixa"). Os leads de teste continuam entrando, marcados como antes. A aba fila ganha, no fim,
 * a coluna "qualificado" (sim ou não), que vem do banco, só nas linhas novas; as 20 de antes não
 * mudam. O aviso no WhatsApp sai para todo lead novo, com "Qualificado: sim" ou "Qualificado: não"
 * na primeira linha. atualizarPedido27() faz, uma vez: o cabeçalho novo, a coluna "qualificado"
 * das linhas que já existem (copiada da aba respostas, pelo id_pessoa, só nas células vazias) e a
 * recuperação: o cursor volta a 03/12/2026 12h40 UTC e a hora em que rodou fica em
 * RECUPERACAO_ATE. Quem já tem linha nas duas abas é pulado, como sempre. Dos leads gravados antes
 * dessa hora, os de teste (nome TESTE e e-mail @teste.invalid, #102) ficam fora, e os reais entram
 * sem um aviso cada um: uma mensagem só, com o total. A v6 do repositório do pedido 26 (entra quem
 * é qualificado) nunca foi colada; esta a substitui.
 *
 * Versão 6 (03/12/2026, pedido do Otávio): a cada lead novo na aba fila, a equipe recebe uma
 * mensagem no WhatsApp, pelo mesmo número do script do Raio-X (Evolution API, instância
 * soulstory-raiox), com a nota do lead score, a faixa, o faturamento, o ticket médio, o anúncio de
 * origem e o link da planilha. Sem nome, telefone ou e-mail: o dado pessoal fica só na planilha
 * (regra 4). O aviso sai depois de as linhas estarem gravadas e fora da trava; se falhar, a busca
 * não falha. Rodada com mais de 5 leads novos manda uma mensagem só, com a contagem.
 *
 * Versão 5 (18/11/2026, pedido do Otávio): só o aviso do topo, pela exceção da regra 4 (#114). O
 * código não mudou; colar de novo no Apps Script é opcional (o que roda lá é igual).
 *
 * Versão 3 (15/11/2026, pedido do Otávio): aba nova "respostas", a segunda, com as respostas
 * completas do quiz (uma linha por lead, as mesmas pessoas da fila, na mesma rodada); vem da coluna
 * respostas de leads_para_planilha (migração 002). Sem a migração, a linha entra com as colunas
 * das respostas vazias, sem erro. A fila não mudou. instalar() cria as duas abas e, se criou
 * alguma, apaga o cursor: as duas recebem tudo desde o início, sem duplicar (README, "Atualizar
 * da versão 2").
 *
 * Versão 2 (etapa 32): coluna nova clique_fim_quiz, só de leitura, entre tentativas_feitas e
 * estagio, como em planilha-sdr v2; vem do banco v3 (leads_para_planilha, migração 001). A aba
 * passa de 19 para 20 colunas. A aba de 19 colunas que já existe tem outro cabeçalho: renomear a
 * aba e rodar instalar() de novo (README, "Atualizar da versão 1"). O estado nutrição e a lista do
 * produto ainda não estão aqui (pergunta 31.20; prompts/11-fila-perguntas.md, 32.5).
 */

var NOME_ABA = 'fila';
var NOME_ABA_RESPOSTAS = 'respostas';

// Todas as colunas de funis/funil-01/planilha-sdr.md ("Colunas"), na mesma ordem.
var COLUNAS = [
  'id_pessoa', 'nome', 'telefone', 'email', 'empresa',
  'consentimento_whatsapp', 'consentimento_email',
  'lead_score_faixa', 'lead_score_nota', 'respostas_a_confirmar',
  'entrou_em', 'tentativas_feitas', 'clique_fim_quiz',
  'estagio', 'estado', 'data_volta',
  'canal', 'contato_em', 'reuniao_em', 'produto',
  // v7 (#134): no fim, depois das do SDR, para ele ordenar; vem do banco, só na linha nova
  'qualificado'
];

// As que vêm do banco: as 16 primeiras (de id_pessoa a data_volta). estagio, estado e data_volta
// vêm do banco só na linha nova; depois, quem muda é o SDR. Linha que já existe nunca é reescrita.
var COLUNAS_DO_BANCO = COLUNAS.slice(0, 16);
// v7: as 20 colunas de antes (até a v6) e a coluna nova do fim, que também vem do banco
var COLUNAS_ATE_V6 = COLUNAS.slice(0, 20);
var COLUNA_QUALIFICADO = COLUNAS.indexOf('qualificado') + 1;   // 21, a coluna U

// Lista fechada (planilha-sdr.md, "Lista fechada de status"), com os nomes "Na planilha".
var ESTAGIOS = ['captado', 'pré-qualificado', 'agendado', 'realizado', 'venda'];
var ESTADOS = ['conversando', 'tentativa', 'abandonado', 'stand-by', 'perdido'];
var CANAIS = ['telefone', 'whatsapp'];

// Do nome no banco (sem acento) para o nome na planilha.
var ESTAGIO_DO_BANCO = {
  'captado': 'captado', 'pre-qualificado': 'pré-qualificado', 'agendado': 'agendado',
  'realizado': 'realizado', 'venda': 'venda'
};
var ESTADO_DO_BANCO = {
  'conversando': 'conversando', 'tentativa': 'tentativa', 'abandonado': 'abandonado',
  'stand-by': 'stand-by', 'perdido': 'perdido'
};

// A aba respostas (v3; funis/funil-01/planilha-sdr.md, "Aba respostas"): quem é o lead e, depois,
// uma coluna por resposta do quiz, na ordem das perguntas do quiz
// (entregas/quizzes/quiz-01/pagina/index.html, PERFIL, LIVRO e as telas de causa), e no fim as
// respostas que o quiz venha a mandar sem coluna aqui.
var COLUNAS_RESPOSTAS = [
  'id_pessoa', 'nome', 'entrou_em', 'lead_score_faixa', 'lead_score_nota',
  'ramo', 'faturamento', 'vendedores', 'quem marca a conversa', 'valor médio da venda',
  'origem dos leads', 'CRM', 'cargo', 'lembra dos números',
  'leads por mês', 'pré-qualificados', 'agendados', 'conversas realizadas', 'vendas fechadas',
  'chute de comparecimento',
  'causa · primeiro contato', 'causa · tentativas', 'causa · lead sem contato',
  'outras respostas',
  // v4 (#121; migração 003): a origem e os ids do lead, no fim, sem mudar a ordem das de antes
  'utm_source', 'utm_medium', 'utm_campaign', 'utm_content', 'utm_term',
  'fbclid', 'fbp', 'fbc', 'id_lead', 'id_qualificado', 'qualificado'
];
// v4: as onze colunas da origem e dos ids, como vêm do banco (qualificado vira "sim" ou "não")
var COLUNAS_ORIGEM_E_IDS = COLUNAS_RESPOSTAS.slice(-11);
// Cada chave de respostas (o objeto que a página manda no fim do quiz) e a coluna dela.
var COLUNA_DA_RESPOSTA = {
  'ramo': 'ramo', 'faturamento': 'faturamento', 'vendedores': 'vendedores',
  'quem-marca': 'quem marca a conversa', 'valor-medio': 'valor médio da venda',
  'origem': 'origem dos leads', 'crm': 'CRM', 'cargo': 'cargo', 'lembra': 'lembra dos números',
  'chute': 'chute de comparecimento',
  'causa': 'causa · primeiro contato', 'causa2': 'causa · tentativas', 'causa3': 'causa · lead sem contato'
};
// Cada linha dos números do funil (respostas.numeros[].linha) e a coluna dela.
var COLUNA_DO_NUMERO = {
  'Leads por mês': 'leads por mês', 'Pré-qualificados': 'pré-qualificados', 'Agendados': 'agendados',
  'Conversas realizadas': 'conversas realizadas', 'Vendas fechadas': 'vendas fechadas'
};
// Texto simples nas colunas de texto da aba respostas (como na fila, 24.12): "1", "2 ou 3" e
// "60%" continuam como a pessoa respondeu. Os números do funil, o valor médio e a nota ficam
// fora, para continuarem números.
var COLUNAS_TEXTO_RESPOSTAS = [
  'nome', 'ramo', 'faturamento', 'vendedores', 'quem marca a conversa', 'origem dos leads', 'CRM',
  'cargo', 'lembra dos números', 'chute de comparecimento',
  'causa · primeiro contato', 'causa · tentativas', 'causa · lead sem contato', 'outras respostas',
  'utm_source', 'utm_medium', 'utm_campaign', 'utm_content', 'utm_term',
  'fbclid', 'fbp', 'fbc', 'id_lead', 'id_qualificado', 'qualificado'
];

var ROTA = '/api/planilha/leads-novos';
var LIMITE = 200;                   // o teto do garçom e do banco (22.3)
var MAX_VOLTAS = 10;                // páginas por execução; o resto fica para a próxima
var CHAVE_MINIMO = 32;              // o mesmo mínimo do garçom (22.4)
var FUSO = 'America/Sao_Paulo';
var MINUTOS_GATILHO = 5;
var FUNCAO_GATILHO = 'buscarLeadsNovos';

var PROP_URL = 'GARCOM_URL';
var PROP_CHAVE = 'CHAVE_PLANILHA';
var PROP_CURSOR_GRAVADO_EM = 'CURSOR_GRAVADO_EM';
var PROP_CURSOR_ID_PESSOA = 'CURSOR_ID_PESSOA';

// v7: a recuperação do pedido 27 (atualizarPedido27). O cursor volta ao corte da migração 007 v2,
// com o menor id_pessoa possível; a hora em que a recuperação rodou fica nas propriedades.
var PROP_RECUPERACAO_ATE = 'RECUPERACAO_ATE';
var RECUPERAR_DESDE = '2026-12-03T12:40:00Z';
var ID_PESSOA_ZERO = '00000000-0000-0000-0000-000000000000';

var MENSAGENS = {
  'sem-propriedades': 'faltam as propriedades do script GARCOM_URL e CHAVE_PLANILHA, ou uma delas. Veja o README, passo 5.',
  'endereco-invalido': 'GARCOM_URL precisa começar com https:// (sem barra no fim). Veja o README, passo 5.',
  'chave-curta': 'CHAVE_PLANILHA tem menos de 32 caracteres; o garçom não abre a porta com ela.',
  'sem-aba': 'a aba "fila" ou a aba "respostas" não existe. Rode instalar() de novo.',
  'cabecalho-diferente': 'o cabeçalho da aba "fila" ou da aba "respostas" não é o esperado; nada foi gravado. Veja o README.',
  'nao-autorizado': 'o garçom respondeu 401: a CHAVE_PLANILHA das propriedades não é a mesma do Worker.',
  'erro-garcom': 'o garçom respondeu com erro; nada novo foi gravado nesta página. Tenta de novo em 5 minutos.',
  'erro-rede': 'não deu para falar com o garçom (rede ou endereço). Tenta de novo em 5 minutos.',
  'resposta-ilegivel': 'a resposta do garçom não é JSON; nada foi gravado nesta página.',
  'resposta-fora-do-formato': 'a resposta do garçom veio fora do formato; nada foi gravado nesta página.'
};


// ··· Registro: só contagens e códigos, nunca dado de pessoa, cursor, endereço ou chave ···
function registrar_(texto) {
  console.log('[planilha] ' + texto);
}


// ··· instalar() · o Otávio roda uma vez ···
function instalar() {
  var trava = LockService.getScriptLock();
  trava.waitLock(30000);
  try {
    var planilha = SpreadsheetApp.getActiveSpreadsheet();
    var abas = [
      { nome: NOME_ABA, colunas: COLUNAS, aba: planilha.getSheetByName(NOME_ABA), criada: false },
      { nome: NOME_ABA_RESPOSTAS, colunas: COLUNAS_RESPOSTAS, aba: planilha.getSheetByName(NOME_ABA_RESPOSTAS), criada: false }
    ];

    // Cabeçalho: antes de criar ou mudar qualquer coisa, as abas que já existem com algo escrito
    // precisam ter o cabeçalho certo. Se uma tem outro, não mexe em nada (nem cria a outra aba).
    var poeQualificado = false;
    for (var i = 0; i < abas.length; i++) {
      // v7: a fila com o cabeçalho da v6 (20 colunas) ganha a coluna "qualificado", se a coluna 21
      // estiver vazia (se não, para aqui, sem mudar nada); o resto, como antes
      if (i === 0 && abas[i].aba && abas[i].aba.getLastRow() > 0 && cabecalhoDaV6_(abas[i].aba)) {
        conferirColunaQualificado_(abas[i].aba);
        poeQualificado = true;
        continue;
      }
      if (abas[i].aba && abas[i].aba.getLastRow() > 0 && !cabecalhoConfere_(abas[i].aba, abas[i].colunas)) {
        registrar_('instalar: cabecalho-diferente (' + abas[i].nome + ')');
        throw new Error('Planilha do SDR: a aba "' + abas[i].nome + '" já existe com outro cabeçalho na linha 1. Nada foi mudado. ' +
          'Renomeie essa aba (por exemplo, "' + abas[i].nome + ' antiga") e rode instalar() de novo: a aba nova recebe todos os leads desde o início.');
      }
    }

    if (poeQualificado) escreverColunaQualificado_(abas[0].aba);

    // Abas que faltam: a fila na primeira posição, a respostas logo depois da fila.
    if (!abas[0].aba) {
      abas[0].aba = planilha.insertSheet(NOME_ABA, 0);
      abas[0].criada = true;
    }
    if (!abas[1].aba) {
      abas[1].aba = planilha.insertSheet(NOME_ABA_RESPOSTAS, abas[0].aba.getIndex());
      abas[1].criada = true;
    }
    if (abas[0].criada || abas[1].criada) {
      // Aba nova: o cursor antigo (de uma aba renomeada ou apagada) deixaria os leads de fora.
      // Sem cursor, o garçom manda tudo desde o início, e a conferência do id_pessoa, aba por aba,
      // evita duplicata: a aba que já tinha os leads não recebe de novo, a nova recebe todos.
      var props = PropertiesService.getScriptProperties();
      props.deleteProperty(PROP_CURSOR_GRAVADO_EM);
      props.deleteProperty(PROP_CURSOR_ID_PESSOA);
    }

    // Cabeçalho numa aba vazia; primeira linha congelada; formatos e listas.
    for (var j = 0; j < abas.length; j++) {
      var aba = abas[j].aba;
      if (aba.getLastRow() === 0) {
        garantirColunas_(aba, abas[j].colunas.length);
        aba.getRange(1, 1, 1, abas[j].colunas.length).setValues([abas[j].colunas.slice()]);
      }
      aba.setFrozenRows(1);
    }
    aplicarValidacoes_(abas[0].aba);
    aplicarFormatos_(abas[0].aba);
    aplicarFormatosRespostas_(abas[1].aba);

    // Propriedades: sem elas, o gatilho falharia a cada 5 minutos. Confere antes de criar.
    var problema = conferirPropriedades_(PropertiesService.getScriptProperties());
    if (problema) {
      registrar_('instalar: ' + problema);
      throw new Error('Planilha do SDR: as abas estão prontas, mas o gatilho não foi criado: ' + MENSAGENS[problema] +
        ' Depois, rode instalar() de novo.');
    }

    var gatilho = garantirGatilhoUnico_();
    var situacaoFila = abas[0].criada ? 'criada' : 'mantida';
    var situacaoRespostas = abas[1].criada ? 'criada' : 'mantida';
    registrar_('instalar: aba ' + situacaoFila + '; respostas ' + situacaoRespostas + '; gatilho ' + gatilho);
    return { aba: situacaoFila, aba_respostas: situacaoRespostas, gatilho: gatilho };
  } finally {
    trava.releaseLock();
  }
}

// ··· desligar() · apaga o gatilho; abas e propriedades ficam como estão ···
function desligar() {
  var apagados = 0;
  var gatilhos = ScriptApp.getProjectTriggers();
  for (var i = 0; i < gatilhos.length; i++) {
    if (gatilhos[i].getHandlerFunction() === FUNCAO_GATILHO) {
      ScriptApp.deleteTrigger(gatilhos[i]);
      apagados++;
    }
  }
  registrar_('desligar: ' + apagados + ' gatilho(s) apagado(s)');
  return { apagados: apagados };
}


// ··· buscarLeadsNovos() · o gatilho de 5 minutos ···
// Falha vira erro (sem dado pessoal), para o Google mandar o aviso de falha do gatilho por e-mail.
function buscarLeadsNovos() {
  var resultado = buscar_();
  // v6: o aviso sai fora da trava e antes do erro, para os leads gravados antes de uma falha
  avisarLeadsNovos_(resultado.novos, resultado.recuperados);
  if (resultado.situacao !== 'ok' && resultado.situacao !== 'ocupado') {
    throw new Error('Planilha do SDR: ' + MENSAGENS[resultado.situacao] +
      ' (acrescentadas antes do erro: ' + resultado.acrescentadas + ')');
  }
  return resultado;
}

function buscar_() {
  // acrescentadas: linhas novas na fila; respostas_acrescentadas: na aba respostas
  // v7: sem o "fora da faixa"; testes_de_antes: leads de teste gravados antes da recuperação (ficam
  // fora); recuperados: os outros gravados antes dela (entram, com uma mensagem só no aviso)
  var resultado = { situacao: 'ok', acrescentadas: 0, respostas_acrescentadas: 0, repetidas: 0, testes_de_antes: 0, voltas: 0, codigo: null, pode_ter_mais: false, novos: [], recuperados: [] };

  var trava = LockService.getScriptLock();
  if (!trava.tryLock(10000)) {
    registrar_('busca: ocupado (outra execucao em curso)');
    resultado.situacao = 'ocupado';
    return resultado;
  }
  try {
    var propriedades = PropertiesService.getScriptProperties();
    var problema = conferirPropriedades_(propriedades);
    if (problema) {
      registrar_('busca: ' + problema);
      resultado.situacao = problema;
      return resultado;
    }
    var endereco = propriedades.getProperty(PROP_URL).replace(/\/+$/, '') + ROTA;
    var chave = propriedades.getProperty(PROP_CHAVE);
    var recuperacaoAte = instanteDe_(propriedades.getProperty(PROP_RECUPERACAO_ATE));   // v7; null antes dela

    var planilha = SpreadsheetApp.getActiveSpreadsheet();
    var aba = planilha.getSheetByName(NOME_ABA);
    var abaRespostas = planilha.getSheetByName(NOME_ABA_RESPOSTAS);
    if (!aba || !abaRespostas) {
      registrar_('busca: sem-aba (' + (!aba ? NOME_ABA : NOME_ABA_RESPOSTAS) + ')');
      resultado.situacao = 'sem-aba';
      return resultado;
    }
    if (!cabecalhoConfere_(aba, COLUNAS) || !cabecalhoConfere_(abaRespostas, COLUNAS_RESPOSTAS)) {
      registrar_('busca: cabecalho-diferente (' + (!cabecalhoConfere_(aba, COLUNAS) ? NOME_ABA : NOME_ABA_RESPOSTAS) + ')');
      resultado.situacao = 'cabecalho-diferente';
      return resultado;
    }

    // Os id_pessoa que já estão em cada aba: além do cursor, nunca acrescentar quem já tem linha
    // (21.6). Cada aba confere a sua: uma aba nova recebe quem a outra já tinha.
    var presentes = idsPresentes_(aba);
    var presentesRespostas = idsPresentes_(abaRespostas);

    while (resultado.voltas < MAX_VOLTAS) {
      resultado.voltas++;
      var cursor = lerCursor_(propriedades);
      var pagina = pedirPagina_(endereco, chave, cursor);
      resultado.codigo = pagina.codigo;
      if (pagina.situacao !== 'ok') {
        registrar_('busca: ' + pagina.situacao + (pagina.codigo ? ' (' + pagina.codigo + ')' : ''));
        resultado.situacao = pagina.situacao;
        return resultado;
      }

      var linhas = [];
      var qualificados = [];    // v7: a coluna "qualificado" de cada linha nova da fila
      var linhasRespostas = [];
      var novosDaPagina = [];   // v6: o resumo de quem entra na fila, para o aviso
      var recuperadosDaPagina = [];   // v7: os gravados antes da recuperação, para a mensagem única
      for (var i = 0; i < pagina.leads.length; i++) {
        var lead = pagina.leads[i];
        if (presentes[lead.id_pessoa] && presentesRespostas[lead.id_pessoa]) { resultado.repetidas++; continue; }
        // v7 (#134): entra todo lead que o banco manda, de qualquer faixa. Só os de teste gravados
        // antes da recuperação ficam fora (pedido 27, item 2)
        var deAntes = recuperacaoAte !== null && gravadoAntes_(lead.entrou_em, recuperacaoAte);
        if (deAntes && ehLeadDeTeste_(lead)) { resultado.testes_de_antes++; continue; }
        if (!presentes[lead.id_pessoa]) {
          linhas.push(linhaDoLead_(lead));
          qualificados.push([qualificadoEmTexto_(lead.qualificado)]);
          (deAntes ? recuperadosDaPagina : novosDaPagina).push(resumoDoLead_(lead));
          presentes[lead.id_pessoa] = true;
        }
        if (!presentesRespostas[lead.id_pessoa]) {
          linhasRespostas.push(linhaDeRespostas_(lead));
          presentesRespostas[lead.id_pessoa] = true;
        }
      }

      if (linhas.length) {
        acrescentarLinhas_(aba, linhas, qualificados);
        resultado.novos = resultado.novos.concat(novosDaPagina);   // só depois de gravadas
        resultado.recuperados = resultado.recuperados.concat(recuperadosDaPagina);
      }
      if (linhasRespostas.length) acrescentarLinhasRespostas_(abaRespostas, linhasRespostas);
      if (linhas.length || linhasRespostas.length) {
        SpreadsheetApp.flush();
        resultado.acrescentadas += linhas.length;
        resultado.respostas_acrescentadas += linhasRespostas.length;
      }
      // O cursor só é salvo DEPOIS de as linhas estarem gravadas. Lista vazia: cursor como está.
      if (pagina.cursor_seguinte) {
        var novo = {};
        novo[PROP_CURSOR_GRAVADO_EM] = pagina.cursor_seguinte.depois_de_gravado_em;
        novo[PROP_CURSOR_ID_PESSOA] = pagina.cursor_seguinte.depois_de_id_pessoa;
        propriedades.setProperties(novo);   // os dois juntos, numa gravação só
      }

      resultado.pode_ter_mais = pagina.pode_ter_mais;
      if (!pagina.pode_ter_mais || !pagina.leads.length) break;
    }

    registrar_('busca: ' + resultado.acrescentadas + ' linha(s) nova(s) (' + resultado.recuperados.length +
      ' da recuperacao), ' + resultado.repetidas + ' repetida(s), ' + resultado.testes_de_antes +
      ' teste(s) de antes da recuperacao, ' + resultado.voltas + ' volta(s)' +
      (resultado.pode_ter_mais ? ', continua na proxima' : '') +
      '; respostas: ' + resultado.respostas_acrescentadas + ' linha(s) nova(s)');
    return resultado;
  } finally {
    trava.releaseLock();
  }
}


// ··· Garçom ···
function pedirPagina_(endereco, chave, cursor) {
  var url = endereco + '?';
  if (cursor) {
    url += 'depois_de_gravado_em=' + encodeURIComponent(cursor.depois_de_gravado_em) +
      '&depois_de_id_pessoa=' + encodeURIComponent(cursor.depois_de_id_pessoa) + '&';
  }
  url += 'limite=' + LIMITE;

  var resposta;
  try {
    resposta = UrlFetchApp.fetch(url, {
      method: 'get',
      headers: { 'X-Chave-Planilha': chave },
      muteHttpExceptions: true,
      followRedirects: false
    });
  } catch (e) {
    return { situacao: 'erro-rede', codigo: null };
  }

  var codigo = resposta.getResponseCode();
  if (codigo === 401) return { situacao: 'nao-autorizado', codigo: codigo };
  if (codigo !== 200) return { situacao: 'erro-garcom', codigo: codigo };

  var corpo;
  try {
    corpo = JSON.parse(resposta.getContentText());
  } catch (e) {
    return { situacao: 'resposta-ilegivel', codigo: codigo };
  }
  if (!respostaConfere_(corpo)) return { situacao: 'resposta-fora-do-formato', codigo: codigo };

  return {
    situacao: 'ok', codigo: codigo,
    leads: corpo.leads, cursor_seguinte: corpo.cursor_seguinte, pode_ter_mais: corpo.pode_ter_mais
  };
}

// { leads: [...], cursor_seguinte: {...} ou null, pode_ter_mais: true ou false }
// (entregas/garcom/README.md, "Porta privada", item 7). Qualquer coisa fora disso: nada é gravado.
function respostaConfere_(corpo) {
  if (!corpo || typeof corpo !== 'object' || Array.isArray(corpo)) return false;
  if (!Array.isArray(corpo.leads) || corpo.leads.length > LIMITE) return false;
  if (typeof corpo.pode_ter_mais !== 'boolean') return false;
  for (var i = 0; i < corpo.leads.length; i++) {
    var lead = corpo.leads[i];
    if (!lead || typeof lead !== 'object' || Array.isArray(lead)) return false;
    if (typeof lead.id_pessoa !== 'string' || !lead.id_pessoa) return false;
  }
  var c = corpo.cursor_seguinte;
  if (corpo.leads.length === 0) return c === null || c === undefined;
  return !!c && typeof c === 'object' &&
    typeof c.depois_de_gravado_em === 'string' && c.depois_de_gravado_em !== '' &&
    typeof c.depois_de_id_pessoa === 'string' && c.depois_de_id_pessoa !== '';
}


// ··· Linha nova: só as colunas do banco, na ordem da planilha ···
function linhaDoLead_(lead) {
  var estagio = vazio_(lead.estagio) ? 'captado' : (ESTAGIO_DO_BANCO[lead.estagio] || '');  // 21.9; 15.5; 24.5
  var estado = vazio_(lead.estado) ? '' : (ESTADO_DO_BANCO[lead.estado] || '');
  var valores = {
    id_pessoa: lead.id_pessoa,
    nome: lead.nome,
    telefone: lead.telefone,
    email: lead.email,
    empresa: lead.empresa,
    consentimento_whatsapp: simOuNao_(lead.consentimento_whatsapp),
    consentimento_email: simOuNao_(lead.consentimento_email),
    lead_score_faixa: lead.lead_score_faixa,
    lead_score_nota: numero_(lead.lead_score_nota),
    respostas_a_confirmar: respostasEmTexto_(lead.respostas_a_confirmar),
    entrou_em: horarioLocal_(lead.entrou_em),
    tentativas_feitas: numero_(lead.tentativas_feitas),
    clique_fim_quiz: vazio_(lead.clique_fim_quiz) ? '' : String(lead.clique_fim_quiz),
    estagio: estagio,
    estado: estado,
    data_volta: vazio_(lead.data_volta) ? '' : String(lead.data_volta)
  };
  return COLUNAS_DO_BANCO.map(function (nome) { return comoTexto_(valores[nome]); });
}

function acrescentarLinhas_(aba, linhas, qualificados) {
  var primeira = ultimaLinhaPreenchida_(aba, COLUNAS.length) + 1;
  var faltam = primeira + linhas.length - 1 - aba.getMaxRows();
  if (faltam > 0) {
    aba.insertRowsAfter(aba.getMaxRows(), faltam);
    aplicarValidacoes_(aba);
    aplicarFormatos_(aba);
  }
  // Só as colunas do banco (1 a 16), só nas linhas novas. As do SDR (17 a 20) não são tocadas.
  aba.getRange(primeira, 1, linhas.length, COLUNAS_DO_BANCO.length).setValues(linhas);
  // v7: e a coluna "qualificado" (21), também só nas linhas novas
  aba.getRange(primeira, COLUNA_QUALIFICADO, linhas.length, 1).setValues(qualificados);
}

// v7: o qualificado do fim do quiz na planilha, como na aba respostas: "sim", "não" ou vazio (os fins
// de quiz de antes de 18/11/2026 não têm o campo)
function qualificadoEmTexto_(v) {
  return v === true ? 'sim' : v === false ? 'não' : '';
}

// ··· Linha nova da aba respostas (v3) ···
// Lista vira texto separado por "; "; número fica número; o que faltar fica vazio. A resposta que
// não tem coluna vai para "outras respostas", como "chave: valor; ...", sem quebrar a rodada. Sem a
// coluna respostas (o banco sem a migração 002), as colunas das respostas ficam vazias.
function linhaDeRespostas_(lead) {
  var valores = {
    'id_pessoa': lead.id_pessoa,
    'nome': lead.nome,
    'entrou_em': horarioLocal_(lead.entrou_em),
    'lead_score_faixa': lead.lead_score_faixa,
    'lead_score_nota': numero_(lead.lead_score_nota)
  };
  var outras = [];
  var r = lead.respostas;
  if (r !== null && r !== undefined) {
    if (typeof r !== 'object' || Array.isArray(r)) {
      outras.push(textoDaResposta_(r, ', '));
    } else {
      var chaves = Object.keys(r);
      for (var i = 0; i < chaves.length; i++) {
        var chave = chaves[i], v = r[chave];
        if (chave === 'numeros' && Array.isArray(v)) {
          for (var j = 0; j < v.length; j++) {
            var n = v[j];
            var coluna = n && typeof n === 'object' ? colunaDe_(COLUNA_DO_NUMERO, n.linha) : null;
            if (coluna && !(coluna in valores)) valores[coluna] = numeroDoFunil_(n);
            else outras.push('numeros: ' + textoDaResposta_(n, ', '));
          }
        } else if (colunaDe_(COLUNA_DA_RESPOSTA, chave) && !(colunaDe_(COLUNA_DA_RESPOSTA, chave) in valores)) {
          valores[colunaDe_(COLUNA_DA_RESPOSTA, chave)] = chave === 'valor-medio' ? valorMedio_(v) : textoDaResposta_(v, '; ');
        } else if (!vazio_(v)) {
          outras.push(chave + ': ' + textoDaResposta_(v, ', '));
        }
      }
    }
  }
  valores['outras respostas'] = outras.join('; ');
  // v4: a origem e os ids (o banco sem a migração 003 não manda: ficam vazios)
  for (var k = 0; k < COLUNAS_ORIGEM_E_IDS.length; k++) {
    var nomeOrigem = COLUNAS_ORIGEM_E_IDS[k], vo = lead[nomeOrigem];
    valores[nomeOrigem] = nomeOrigem === 'qualificado' ? (vo === true ? 'sim' : vo === false ? 'não' : '') : (vo === null || vo === undefined ? '' : String(vo));
  }
  return COLUNAS_RESPOSTAS.map(function (nome) {
    var v = valores[nome];
    // texto que precisa continuar texto (a porcentagem do funil): o apóstrofo na frente não aparece
    if (v && typeof v === 'object' && typeof v.texto === 'string') return "'" + v.texto;
    return comoTexto_(v);
  });
}

// A coluna de uma chave, só se a chave for mesmo do mapa (nada herdado, como "constructor").
function colunaDe_(mapa, chave) {
  return typeof chave === 'string' && Object.prototype.hasOwnProperty.call(mapa, chave) ? mapa[chave] : null;
}

// Texto e número como vieram; lista com os itens separados por "separador" ("; " na coluna da
// resposta; ", " dentro de "outras respostas", que já usa "; " entre uma resposta e outra);
// objeto como veio, em JSON; vazio, vazio.
function textoDaResposta_(v, separador) {
  if (v === null || v === undefined) return '';
  if (typeof v === 'string') return v;
  if (typeof v === 'number' || typeof v === 'boolean') return String(v);
  if (Array.isArray(v)) {
    return v.map(function (x) {
      return x !== null && typeof x === 'object' ? JSON.stringify(x) : textoDaResposta_(x, separador);
    }).join(separador);
  }
  return JSON.stringify(v);
}

// Um número do funil ({ linha, valor, unidade }): em quantidade, vira número, lido como o quiz lê
// ("1.200" é mil e duzentos, "12,5" é doze e meio); em porcentagem, fica texto com o sinal
// ("50%"). O que não for número fica como veio, como texto.
function numeroDoFunil_(n) {
  var valor = n.valor === null || n.valor === undefined ? '' : String(n.valor).trim();
  if (valor === '') return '';
  if (n.unidade === '%') return { texto: valor + '%' };
  if (typeof n.valor === 'number' && isFinite(n.valor)) return n.valor;
  if (/^\d[\d.]*(,\d+)?$/.test(valor)) return Number(valor.replace(/\./g, '').replace(',', '.'));
  return { texto: valor };
}

// O valor médio da venda vem como "R$ 15.000" (a página escreve o R$ e os pontos): vira o número
// 15000. Se vier de outro jeito, fica como veio, como texto.
function valorMedio_(v) {
  if (typeof v === 'number' && isFinite(v)) return v;
  var texto = textoDaResposta_(v, '; ').trim();
  var m = /^R\$\s*(\d[\d.]*)$/.exec(texto);
  if (m) return Number(m[1].replace(/\./g, ''));
  return texto === '' ? '' : { texto: texto };
}

function acrescentarLinhasRespostas_(aba, linhas) {
  var primeira = ultimaLinhaPreenchida_(aba, COLUNAS_RESPOSTAS.length) + 1;
  var faltam = primeira + linhas.length - 1 - aba.getMaxRows();
  if (faltam > 0) {
    aba.insertRowsAfter(aba.getMaxRows(), faltam);
    aplicarFormatosRespostas_(aba);
  }
  aba.getRange(primeira, 1, linhas.length, COLUNAS_RESPOSTAS.length).setValues(linhas);
}

// Valor que começa por = + - @ (ou tabulação, retorno, apóstrofo) vira texto com o apóstrofo na
// frente: ninguém injeta fórmula pelo nome ou pela empresa do quiz. O apóstrofo não aparece na célula.
function comoTexto_(valor) {
  if (valor === null || valor === undefined) return '';
  if (typeof valor === 'number') return valor;
  var texto = String(valor);
  if (/^[=+\-@\t\r']/.test(texto)) return "'" + texto;
  return texto;
}

function vazio_(v) { return v === null || v === undefined || v === ''; }

function numero_(v) {
  return typeof v === 'number' && isFinite(v) ? v : '';
}

function simOuNao_(v) {
  if (v === 'sim') return 'sim';
  if (v === 'nao') return 'não';
  return '';
}

// respostas_a_confirmar vem como objeto (faixa b; desde a migração 007, também c e eliminatorio) ou vazio (faixa a): "chave: valor; chave: valor".
function respostasEmTexto_(v) {
  if (vazio_(v)) return '';
  if (typeof v !== 'object') return String(v);
  var partes = [];
  var chaves = Object.keys(v);
  for (var i = 0; i < chaves.length; i++) {
    var item = v[chaves[i]];
    var texto = typeof item === 'string' ? item
      : Array.isArray(item) ? item.join(', ')
      : JSON.stringify(item);
    partes.push(chaves[i] + ': ' + texto);
  }
  return partes.join('; ');
}

// entrou_em vem do banco com fuso (por exemplo 2026-11-08T12:00:00.123456+00:00); na planilha vai
// no horário de Brasília, como texto. Se não der para ler, vai como veio.
function horarioLocal_(v) {
  if (vazio_(v)) return '';
  var data = new Date(v);
  if (isNaN(data.getTime())) return String(v);
  return Utilities.formatDate(data, FUSO, 'yyyy-MM-dd HH:mm:ss');
}


// ··· Aba, cabeçalho, validações, gatilho, propriedades ···
function garantirColunas_(aba, quantas) {
  var faltam = quantas - aba.getMaxColumns();
  if (faltam > 0) aba.insertColumnsAfter(aba.getMaxColumns(), faltam);
}

function cabecalhoConfere_(aba, colunas) {
  if (aba.getLastRow() < 1 || aba.getMaxColumns() < colunas.length) return false;
  var linha = aba.getRange(1, 1, 1, colunas.length).getValues()[0];
  for (var i = 0; i < colunas.length; i++) {
    if (String(linha[i]) !== colunas[i]) return false;
  }
  return true;
}

// A última linha com algo nas colunas da aba (21 na fila desde a v7, 35 na respostas). Anotação à direita
// delas não empurra os leads.
function ultimaLinhaPreenchida_(aba, quantas) {
  var ultima = aba.getLastRow();
  if (ultima < 1) return 0;
  var valores = aba.getRange(1, 1, ultima, quantas).getValues();
  for (var i = valores.length - 1; i >= 0; i--) {
    for (var j = 0; j < quantas; j++) {
      if (valores[i][j] !== '' && valores[i][j] !== null) return i + 1;
    }
  }
  return 0;
}

// Texto simples nas colunas de texto livre do quiz: o Google não transforma "00123", "TRUE"
// ou "1/2" em número, verdadeiro ou data (24.12).
var COLUNAS_TEXTO = ['nome', 'telefone', 'email', 'empresa', 'respostas_a_confirmar'];
function aplicarFormatos_(aba) {
  if (aba.getMaxRows() < 2) aba.insertRowsAfter(aba.getMaxRows(), 1);
  var linhas = aba.getMaxRows() - 1;
  for (var i = 0; i < COLUNAS_TEXTO.length; i++) {
    aba.getRange(2, COLUNAS.indexOf(COLUNAS_TEXTO[i]) + 1, linhas, 1).setNumberFormat('@');
  }
}

function aplicarFormatosRespostas_(aba) {
  if (aba.getMaxRows() < 2) aba.insertRowsAfter(aba.getMaxRows(), 1);
  var linhas = aba.getMaxRows() - 1;
  for (var i = 0; i < COLUNAS_TEXTO_RESPOSTAS.length; i++) {
    aba.getRange(2, COLUNAS_RESPOSTAS.indexOf(COLUNAS_TEXTO_RESPOSTAS[i]) + 1, linhas, 1).setNumberFormat('@');
  }
}

function aplicarValidacoes_(aba) {
  if (aba.getMaxRows() < 2) aba.insertRowsAfter(aba.getMaxRows(), 1);
  var linhas = aba.getMaxRows() - 1;
  var listas = [
    { coluna: 'estagio', valores: ESTAGIOS, ajuda: 'Estágio da lista fechada; só avança (planilha-sdr).' },
    { coluna: 'estado', valores: ESTADOS, ajuda: 'Estado da lista fechada; stand-by sempre com data_volta (planilha-sdr).' },
    { coluna: 'canal', valores: CANAIS, ajuda: 'Por onde foi o contato: telefone ou whatsapp.' }
  ];
  for (var i = 0; i < listas.length; i++) {
    var regra = SpreadsheetApp.newDataValidation()
      .requireValueInList(listas[i].valores, true)
      .setAllowInvalid(false)
      .setHelpText(listas[i].ajuda)
      .build();
    aba.getRange(2, COLUNAS.indexOf(listas[i].coluna) + 1, linhas, 1).setDataValidation(regra);
  }
}

function idsPresentes_(aba) {
  var presentes = {};
  var ultima = aba.getLastRow();
  if (ultima < 2) return presentes;
  var valores = aba.getRange(2, 1, ultima - 1, 1).getValues();
  for (var i = 0; i < valores.length; i++) {
    var id = String(valores[i][0]);
    if (id) presentes[id] = true;
  }
  return presentes;
}

function garantirGatilhoUnico_() {
  var gatilhos = ScriptApp.getProjectTriggers();
  var achados = 0;
  for (var i = 0; i < gatilhos.length; i++) {
    if (gatilhos[i].getHandlerFunction() !== FUNCAO_GATILHO) continue;
    achados++;
    if (achados > 1) ScriptApp.deleteTrigger(gatilhos[i]);   // sobra de instalação antiga: fica um só
  }
  if (achados > 0) return achados > 1 ? 'mantido (repetidos apagados)' : 'mantido';
  ScriptApp.newTrigger(FUNCAO_GATILHO).timeBased().everyMinutes(MINUTOS_GATILHO).create();
  return 'criado';
}

function conferirPropriedades_(propriedades) {
  var url = propriedades.getProperty(PROP_URL);
  var chave = propriedades.getProperty(PROP_CHAVE);
  if (!url || !chave) return 'sem-propriedades';
  if (!/^https:\/\/[^\s\/?#]+/.test(url) || /[?#\s]/.test(url)) return 'endereco-invalido';
  if (chave.length < CHAVE_MINIMO) return 'chave-curta';
  return null;
}

function lerCursor_(propriedades) {
  var gravadoEm = propriedades.getProperty(PROP_CURSOR_GRAVADO_EM);
  var idPessoa = propriedades.getProperty(PROP_CURSOR_ID_PESSOA);
  if (!gravadoEm || !idPessoa) return null;   // primeira vez (ou cursor pela metade: começa do início)
  return { depois_de_gravado_em: gravadoEm, depois_de_id_pessoa: idPessoa };
}


// ··· Pedido 27 (v7): a coluna "qualificado" e a recuperação ···
// atualizarPedido27() · o Otávio roda uma vez, logo depois de colar esta versão (APLICAR-27). Faz, nesta
// ordem, e depois roda a busca, como o gatilho:
//   1. o cabeçalho "qualificado" na coluna U (a 21ª) da aba fila, se a coluna estiver vazia; se tiver
//      qualquer coisa escrita, para sem mudar nada;
//   2. a coluna "qualificado" das linhas que já existem: copiada da aba respostas, pelo id_pessoa, só nas
//      células vazias; nenhuma outra coluna é tocada;
//   3. a recuperação (pedido 27, item 2): o cursor volta a 03/12/2026, 12h40 UTC (o corte da migração
//      007 v2: nada de antes dele que tinha ficado fora volta), e a hora de agora fica em
//      RECUPERACAO_ATE. Quem já tem linha nas duas abas é pulado, como sempre.
// Pode rodar de novo sem mal: o que já foi feito fica como está, e o cursor não volta outra vez.
function atualizarPedido27() {
  var feito = { cabecalho: '', preenchidas: 0, recuperacao: '' };
  var trava = LockService.getScriptLock();
  trava.waitLock(30000);
  try {
    var planilha = SpreadsheetApp.getActiveSpreadsheet();
    var aba = planilha.getSheetByName(NOME_ABA);
    var abaRespostas = planilha.getSheetByName(NOME_ABA_RESPOSTAS);
    if (!aba || !abaRespostas) {
      registrar_('pedido 27: sem-aba');
      throw new Error('Planilha do SDR: ' + MENSAGENS['sem-aba']);
    }
    if (!cabecalhoConfere_(abaRespostas, COLUNAS_RESPOSTAS)) {
      registrar_('pedido 27: cabecalho-diferente (' + NOME_ABA_RESPOSTAS + ')');
      throw new Error('Planilha do SDR: ' + MENSAGENS['cabecalho-diferente']);
    }
    if (cabecalhoConfere_(aba, COLUNAS)) {
      feito.cabecalho = 'ja estava';
    } else if (cabecalhoDaV6_(aba)) {
      conferirColunaQualificado_(aba);
      escreverColunaQualificado_(aba);
      feito.cabecalho = 'posto';
    } else {
      registrar_('pedido 27: cabecalho-diferente (' + NOME_ABA + ')');
      throw new Error('Planilha do SDR: ' + MENSAGENS['cabecalho-diferente']);
    }

    feito.preenchidas = preencherQualificado_(aba, abaRespostas);

    var propriedades = PropertiesService.getScriptProperties();
    if (propriedades.getProperty(PROP_RECUPERACAO_ATE)) {
      feito.recuperacao = 'ja feita';
    } else {
      var novo = {};
      novo[PROP_CURSOR_GRAVADO_EM] = RECUPERAR_DESDE;
      novo[PROP_CURSOR_ID_PESSOA] = ID_PESSOA_ZERO;
      novo[PROP_RECUPERACAO_ATE] = new Date().toISOString();
      propriedades.setProperties(novo);   // os três juntos, numa gravação só
      feito.recuperacao = 'feita, o cursor voltou a 03/12 12h40 UTC';
    }
    SpreadsheetApp.flush();
  } finally {
    trava.releaseLock();
  }
  registrar_('pedido 27: cabecalho ' + feito.cabecalho + '; qualificado preenchido em ' + feito.preenchidas +
    ' linha(s) antiga(s); recuperacao ' + feito.recuperacao);
  var busca = buscarLeadsNovos();
  feito.busca = { situacao: busca.situacao, acrescentadas: busca.acrescentadas, da_recuperacao: busca.recuperados.length,
    repetidas: busca.repetidas, testes_de_antes: busca.testes_de_antes, pode_ter_mais: busca.pode_ter_mais };
  return feito;
}

// A fila com o cabeçalho da v6: as 20 colunas de antes, sem a 21ª
function cabecalhoDaV6_(aba) {
  return cabecalhoConfere_(aba, COLUNAS_ATE_V6) && !cabecalhoConfere_(aba, COLUNAS);
}

// A coluna 21 (U) da fila precisa estar vazia para receber "qualificado"; se tiver qualquer coisa
// escrita, para com um erro, sem mudar nada.
function conferirColunaQualificado_(aba) {
  if (aba.getMaxColumns() < COLUNA_QUALIFICADO || aba.getLastRow() < 1) return;
  var valores = aba.getRange(1, COLUNA_QUALIFICADO, aba.getLastRow(), 1).getValues();
  var ocupadas = 0;
  for (var i = 0; i < valores.length; i++) if (valores[i][0] !== '' && valores[i][0] !== null) ocupadas++;
  if (ocupadas) {
    registrar_('pedido 27: coluna-ocupada (' + ocupadas + ')');
    throw new Error('Planilha do SDR: a coluna U da aba "fila" (a 21ª) já tem ' + ocupadas + ' célula(s) escrita(s). ' +
      'Nada foi mudado. Mova o que está nela para uma coluna mais à direita e rode de novo.');
  }
}

// O cabeçalho "qualificado" na linha 1 da coluna 21 (depois de conferirColunaQualificado_).
function escreverColunaQualificado_(aba) {
  garantirColunas_(aba, COLUNAS.length);
  aba.getRange(1, COLUNA_QUALIFICADO, 1, 1).setValues([['qualificado']]);
}

// A coluna "qualificado" das linhas que já existem, copiada da coluna qualificado da aba respostas
// ("sim" ou "não"), pelo id_pessoa, só nas células vazias. Devolve quantas preencheu.
function preencherQualificado_(aba, abaRespostas) {
  var ultima = ultimaLinhaPreenchida_(aba, COLUNAS.length);
  if (ultima < 2) return 0;
  var doId = {};
  var ultimaR = ultimaLinhaPreenchida_(abaRespostas, COLUNAS_RESPOSTAS.length);
  if (ultimaR >= 2) {
    var ids = abaRespostas.getRange(2, 1, ultimaR - 1, 1).getValues();
    var qs = abaRespostas.getRange(2, COLUNAS_RESPOSTAS.indexOf('qualificado') + 1, ultimaR - 1, 1).getValues();
    for (var i = 0; i < ids.length; i++) {
      var id = String(ids[i][0]), q = String(qs[i][0]).trim();
      if (id && (q === 'sim' || q === 'não') && !Object.prototype.hasOwnProperty.call(doId, id)) doId[id] = q;
    }
  }
  var idsFila = aba.getRange(2, 1, ultima - 1, 1).getValues();
  var atuais = aba.getRange(2, COLUNA_QUALIFICADO, ultima - 1, 1).getValues();
  var preenchidas = 0;
  for (var j = 0; j < idsFila.length; j++) {
    if (atuais[j][0] !== '' && atuais[j][0] !== null) continue;
    var idFila = String(idsFila[j][0]);
    if (!idFila || !Object.prototype.hasOwnProperty.call(doId, idFila)) continue;
    aba.getRange(j + 2, COLUNA_QUALIFICADO, 1, 1).setValues([[doId[idFila]]]);
    preenchidas++;
  }
  return preenchidas;
}

// Horário do banco ou das propriedades em milissegundos; null se vazio ou ilegível. Os microssegundos
// do banco (.123456) ficam em milissegundos (.123).
function instanteDe_(v) {
  if (vazio_(v)) return null;
  var t = new Date(String(v).replace(/(\.\d{3})\d+/, '$1')).getTime();
  return isNaN(t) ? null : t;
}

function gravadoAntes_(entrouEm, instante) {
  var t = instanteDe_(entrouEm);
  return t !== null && t < instante;
}

// Lead de teste com as duas marcas do #102, como na limpeza dos leads de teste: o nome começando
// por TESTE e o e-mail terminado em @teste.invalid.
function ehLeadDeTeste_(lead) {
  return /^TESTE/i.test(String(lead.nome || '').trim()) && /@teste\.invalid$/i.test(String(lead.email || '').trim());
}

// ··· Aviso no WhatsApp (v6) ···
// A cada lead novo na aba fila, a equipe recebe uma mensagem com a nota, o faturamento e o ticket
// médio, pelo mesmo número do script do Raio-X. Sem nome, telefone ou e-mail: o dado pessoal fica
// só na planilha (regra 4). Nada disso vai para o registro, que segue só com contagens e códigos.
var AVISO_EVOLUTION_URL = 'https://wa.soulstory.com.br';
var AVISO_INSTANCIA = 'soulstory-raiox';
var PROP_AVISO_CHAVE = 'EVOLUTION_KEY';
var PROP_AVISO_NUMEROS = 'AVISO_NUMEROS';
var AVISO_MAXIMO_INDIVIDUAL = 5;   // acima disso, uma mensagem só, com a contagem
var AVISO_PAUSA_MS = 1500;         // entre um envio e outro

// O que o aviso precisa de cada lead, tirado na hora em que a linha entra na fila.
function resumoDoLead_(lead) {
  var r = lead.respostas;
  if (!r || typeof r !== 'object' || Array.isArray(r)) r = {};
  return {
    qualificado: lead.qualificado,   // v7
    teste: /^TESTE/i.test(String(lead.nome || '').trim()),
    faixa: lead.lead_score_faixa,
    nota: lead.lead_score_nota,
    faturamento: r['faturamento'],
    ticket: r['valor-medio'],
    anuncio: lead.utm_content
  };
}

// Nunca derruba a busca: qualquer falha fica só no registro, sem dado de pessoa.
// v7: os recuperados (gravados antes da recuperação do pedido 27) vão numa mensagem só, com o total.
function avisarLeadsNovos_(novos, recuperados) {
  novos = novos || [];
  recuperados = recuperados || [];
  if (!novos.length && !recuperados.length) return;
  try {
    var props = PropertiesService.getScriptProperties();
    var chave = props.getProperty(PROP_AVISO_CHAVE);
    var numeros = numerosDoAviso_(props.getProperty(PROP_AVISO_NUMEROS));
    if (!chave || !numeros.length) {
      registrar_('aviso: sem EVOLUTION_KEY ou AVISO_NUMEROS; ' + (novos.length + recuperados.length) + ' lead(s) sem aviso');
      return;
    }
    var link = SpreadsheetApp.getActiveSpreadsheet().getUrl();
    var textos = [];
    if (recuperados.length) {
      textos.push(textoDoResumo_(recuperados, recuperados.length + (recuperados.length === 1 ? ' lead recuperado' : ' leads recuperados') +
        ' na planilha do SDR', 'Os que tinham ficado de fora desde 03/12, 9h40 de Brasília.', link));
    }
    if (novos.length > AVISO_MAXIMO_INDIVIDUAL) {
      textos.push(textoDoResumo_(novos, novos.length + ' leads novos na planilha do SDR', '', link));
    } else {
      for (var i = 0; i < novos.length; i++) textos.push(textoDoAviso_(novos[i], link));
    }
    var enviados = 0, falhas = 0;
    for (var t = 0; t < textos.length; t++) {
      for (var n = 0; n < numeros.length; n++) {
        if (enviarWhatsapp_(chave, numeros[n], textos[t])) enviados++; else falhas++;
        Utilities.sleep(AVISO_PAUSA_MS);
      }
    }
    registrar_('aviso: ' + enviados + ' envio(s), ' + falhas + ' falha(s)');
  } catch (e) {
    registrar_('aviso: erro inesperado');
  }
}

function textoDoAviso_(l, link) {
  var nota = (typeof l.nota === 'number' && isFinite(l.nota)) ? String(l.nota) : 'sem nota';
  var faixa = l.faixa ? ' (faixa ' + String(l.faixa).toUpperCase() + ')' : '';
  var linhas = [
    'Qualificado: ' + qualificadoDoAviso_(l.qualificado),   // v7 (#134): logo na primeira linha
    (l.teste ? '[TESTE] ' : '') + '*Caiu um lead na planilha do SDR*',
    '',
    'Lead score: ' + nota + faixa,
    'Faturamento: ' + valorDoAviso_(l.faturamento),
    'Ticket médio: ' + ticketDoAviso_(l.ticket)
  ];
  if (!vazio_(l.anuncio)) linhas.push('Anúncio: ' + String(l.anuncio));
  linhas.push('', link);
  return linhas.join('\n');
}

function qualificadoDoAviso_(v) {
  return v === true ? 'sim' : v === false ? 'não' : 'não informado';
}

// v7: a mensagem única (a rodada com mais de 5 leads novos, ou os recuperados), com a contagem do
// qualificado na primeira linha.
function textoDoResumo_(lista, titulo, nota, link) {
  var sim = 0, nao = 0;
  for (var i = 0; i < lista.length; i++) {
    if (lista[i].qualificado === true) sim++;
    else if (lista[i].qualificado === false) nao++;
  }
  var linhas = ['Qualificado: sim em ' + sim + ', não em ' + nao, '*' + titulo + '*'];
  if (nota) linhas.push(nota);
  linhas.push('', link);
  return linhas.join('\n');
}

function valorDoAviso_(v) {
  var texto = textoDaResposta_(v, ', ').trim();
  return texto === '' ? 'não informado' : texto;
}

// O valor médio vem como "R$ 15.000" (texto da página) ou como número.
function ticketDoAviso_(v) {
  if (typeof v === 'number' && isFinite(v)) {
    return 'R$ ' + String(Math.round(v)).replace(/\B(?=(\d{3})+(?!\d))/g, '.');
  }
  return valorDoAviso_(v);
}

// "11 99999-0000, +1 407 000 0000" vira ["5511999990000", "14070000000"].
// Sem +, número de 10 ou 11 dígitos ganha o 55 do Brasil.
function numerosDoAviso_(valor) {
  var lista = [];
  var partes = String(valor || '').split(',');
  for (var i = 0; i < partes.length; i++) {
    var bruto = partes[i].trim();
    var so = bruto.replace(/\D/g, '');
    if (!so) continue;
    if (bruto.charAt(0) !== '+' && (so.length === 10 || so.length === 11)) so = '55' + so;
    if (so.length < 11 || so.length > 15) continue;
    if (lista.indexOf(so) < 0) lista.push(so);
  }
  return lista;
}

function enviarWhatsapp_(chave, numero, texto) {
  try {
    var resposta = UrlFetchApp.fetch(AVISO_EVOLUTION_URL + '/message/sendText/' + AVISO_INSTANCIA, {
      method: 'post',
      contentType: 'application/json',
      headers: { 'apikey': chave },
      payload: JSON.stringify({ number: numero, text: texto }),
      muteHttpExceptions: true
    });
    var codigo = resposta.getResponseCode();
    if (codigo >= 200 && codigo < 300) return true;
    registrar_('aviso: a Evolution respondeu ' + codigo);
    return false;
  } catch (e) {
    registrar_('aviso: erro de rede com a Evolution');
    return false;
  }
}

// Rodar à mão: manda um aviso de exemplo para os números de AVISO_NUMEROS. Não mexe na planilha.
function testarAvisoWhatsapp() {
  avisarLeadsNovos_([{
    qualificado: true, teste: true, faixa: 'a', nota: 96,
    faturamento: 'exemplo de faixa de faturamento', ticket: 'R$ 15.000', anuncio: 'c01-v4'
  }]);
}
