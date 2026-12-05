// Teste local de Codigo.gs (planilha do SDR do funil-01), sem Google e sem rede.
// Parte de entregas/planilha-sdr-funil-01/ (id planilha-sdr-funil-01, v7, rascunho; ver README.md).
// v7 (#134, pedido 27): parte da v6 que roda na planilha (a do aviso no WhatsApp). Todo lead que o banco
// manda entra, de qualquer faixa; a fila ganha a coluna 21, "qualificado"; o aviso sai para todo lead
// novo com "Qualificado: sim" ou "Qualificado: não" na primeira linha; atualizarPedido27() faz o
// cabeçalho, preenche o qualificado das linhas antigas e a recuperação desde 03/12/2026 12h40 UTC.
// Os casos novos estão em "pedido 27" e "aviso no WhatsApp", antes do caso do registro.
// v4 (#121): a aba respostas ganha onze colunas no fim, com a origem e os ids do lead (migração 003).
// v3: os casos da aba respostas (a segunda aba, com as respostas completas do quiz) estão no fim,
// em "aba respostas". Os casos de antes continuam; só o de "instalar duas vezes" passou a contar
// as duas abas.
//
//   node entregas/planilha-sdr-funil-01/teste/testar-planilha.mjs
//
// Só leads de mentira (#102: nome começando por TESTE, e-mail @teste.invalid), endereço do garçom
// em .invalid e chave de mentira montada em tempo de execução. A única conexão de verdade é a do
// último caso, com um servidorzinho em 127.0.0.1 que só existe durante o teste.

import { Worker } from 'node:worker_threads';
import { criarFalsos, carregarCodigo, garcomFalso, criarUrlFetchSincrono, evolutionFalsa, URL_EVOLUTION, URL_DA_PLANILHA } from './falsos.mjs';

const URL_GARCOM = 'https://garcom.teste.invalid';
const CHAVE = ['mentira', 'planilha', '0123456789abcdef'.repeat(3)].join('-');     // 66 caracteres, de mentira
const CHAVE_ERRADA = ['mentira', 'errada', 'fedcba9876543210'.repeat(3)].join('-');
const CHAVE_EVOLUTION = ['mentira', 'evolution', '0123456789abcdef'.repeat(2)].join('-');   // de mentira
// v6: as propriedades do aviso (números de mentira)
const AVISO = { EVOLUTION_KEY: CHAVE_EVOLUTION, AVISO_NUMEROS: '11 90000-0001, +1 407 000 0002' };
const NUMEROS_DO_AVISO = ['5511900000001', '14070000002'];

const COLUNAS = ['id_pessoa', 'nome', 'telefone', 'email', 'empresa', 'consentimento_whatsapp', 'consentimento_email',
  'lead_score_faixa', 'lead_score_nota', 'respostas_a_confirmar', 'entrou_em', 'tentativas_feitas', 'clique_fim_quiz',
  'estagio', 'estado', 'data_volta', 'canal', 'contato_em', 'reuniao_em', 'produto',
  'qualificado'];   // v7
const COL = Object.fromEntries(COLUNAS.map((c, i) => [c, i + 1]));
const COLUNAS_RESPOSTAS = ['id_pessoa', 'nome', 'entrou_em', 'lead_score_faixa', 'lead_score_nota',
  'ramo', 'faturamento', 'vendedores', 'quem marca a conversa', 'valor médio da venda',
  'origem dos leads', 'CRM', 'cargo', 'lembra dos números',
  'leads por mês', 'pré-qualificados', 'agendados', 'conversas realizadas', 'vendas fechadas',
  'chute de comparecimento', 'causa · primeiro contato', 'causa · tentativas', 'causa · lead sem contato',
  'outras respostas',
  'utm_source', 'utm_medium', 'utm_campaign', 'utm_content', 'utm_term',
  'fbclid', 'fbp', 'fbc', 'id_lead', 'id_qualificado', 'qualificado'];
const CR = Object.fromEntries(COLUNAS_RESPOSTAS.map((c, i) => [c, i + 1]));

// Respostas no formato de respostasDoQuiz() da página (entregas/quizzes/quiz-01/pagina/index.html), de mentira
const RESP_NUMEROS = {
  ramo: 'Serviços para empresas', faturamento: 'R$ 150 mil a R$ 500 mil', vendedores: '2 ou 3',
  'quem-marca': 'Sim. O vendedor faz tudo', 'valor-medio': 'R$ 15.000',
  origem: ['Anúncios pagos (Meta, Google)', 'Indicação de clientes'], crm: 'Sim, mas pouca gente atualiza',
  cargo: 'Dono(a) ou sócio(a)', lembra: 'Sim',
  numeros: [
    { linha: 'Leads por mês', valor: '1.200', unidade: 'nº' },
    { linha: 'Pré-qualificados', valor: '50', unidade: '%' },
    { linha: 'Agendados', valor: '300', unidade: 'nº' },
    { linha: 'Conversas realizadas', valor: '12,5', unidade: '%' },
    { linha: 'Vendas fechadas', valor: '40', unidade: 'nº' }
  ],
  causa: 'No mesmo dia', causa2: 'Depende do vendedor', causa3: 'Alguns'
};
const RESP_CHUTE = {
  ramo: 'Outro', faturamento: 'R$ 500 mil a R$ 1,5 milhão', vendedores: '1', 'quem-marca': 'Depende do vendedor',
  'valor-medio': 'R$ 8.000', origem: ['Prospecção ativa'], crm: 'Usamos planilha', cargo: 'Gestor(a) de vendas',
  lembra: 'Não', chute: 'Menos de 75%', causa: 'Em até 10 minutos', causa2: '6 ou mais, com roteiro definido', causa3: 'Não'
};

// ··· leads de mentira ···
function horario(n) {
  // um por segundo a partir de 08/11/2026 12:00:00 UTC (09:00 em Brasília), com microssegundos
  const d = new Date(Date.UTC(2026, 10, 8, 12, 0, 0) + n * 1000);
  return d.toISOString().replace(/\.\d{3}Z$/, '.123456+00:00');
}
function lead(n, extra = {}) {
  const faixa = n % 2 ? 'a' : 'b';
  const g = horario(n);
  return {
    id_pessoa: '00000000-0000-4000-8000-' + String(n).padStart(12, '0'),
    nome: 'TESTE Pessoa ' + n,
    telefone: '+55 00 00000-' + String(n).padStart(4, '0'),
    email: 'pessoa' + n + '@teste.invalid',
    empresa: 'TESTE Empresa ' + n,
    consentimento_whatsapp: 'sim',
    consentimento_email: n % 3 ? 'sim' : 'nao',
    lead_score_faixa: faixa,
    lead_score_nota: faixa === 'a' ? 96 : 55,
    respostas_a_confirmar: faixa === 'b' ? { 'valor-medio': 'de-10-a-50-mil', vendedores: '2-a-5' } : null,
    entrou_em: g,
    tentativas_feitas: 0,
    clique_fim_quiz: n === 2 ? 'quero-conversa' : null,
    estagio: null,
    estado: null,
    data_volta: null,
    cursor_gravado_em: g,
    ...extra
  };
}
const leads = (de, ate) => Array.from({ length: ate - de + 1 }, (_, i) => lead(de + i));

// ··· montagem ···
// v7: o urlFetch manda o que é da Evolution para a Evolution de mentira (se o caso tiver uma) e o
// resto para o garçom de mentira
function montar({ propriedades = { GARCOM_URL: URL_GARCOM, CHAVE_PLANILHA: CHAVE }, base = leads(1, 3), instalar = true, evolution = null } = {}) {
  const m = { garcom: garcomFalso({ chave: CHAVE, leads: base }), evolution };
  m.rotear = (url, opcoes) => {
    if (String(url).startsWith(URL_EVOLUTION + '/')) {
      if (!m.evolution) throw new Error('Address unavailable');
      return m.evolution.atender(url, opcoes);
    }
    return m.garcom.atender(url, opcoes);
  };
  m.falsos = criarFalsos({ propriedades, urlFetch: m.rotear });
  m.gs = carregarCodigo(m.falsos);
  if (instalar) m.gs.instalar();
  m.aba = () => m.falsos.estado.abas.find(a => a.nome === 'fila');
  m.estado = m.falsos.estado;
  return m;
}
function trocarBase(m, base) {
  m.garcom = garcomFalso({ chave: CHAVE, leads: base });
  m.falsos.trocarUrlFetch(m.rotear);
}

// ··· conferências ···
const resultados = [];
const todosOsRegistros = [];
const todosOsErros = [];
async function caso(nome, fn) {
  try {
    const detalhe = await fn();
    resultados.push({ ok: true, nome, detalhe });
  } catch (e) {
    resultados.push({ ok: false, nome, detalhe: e.message });
  }
}
function igual(a, b, oque) {
  const ja = JSON.stringify(a), jb = JSON.stringify(b);
  if (ja !== jb) throw new Error((oque || 'valor') + ': esperado ' + jb + ', veio ' + ja);
}
function certo(cond, oque) { if (!cond) throw new Error(oque); }
function erroDe(fn) {
  try { fn(); } catch (e) { todosOsErros.push(e.message); return e.message; }
  throw new Error('esperava erro, não veio');
}
function guardarRegistros(m) { todosOsRegistros.push(...m.estado.registros); }
function linhasDeDados(aba) { return aba.getLastRow() - 1; }
const abaR = (m) => m.estado.abas.find(a => a.nome === 'respostas');
function cursorSalvo(m) { return [m.estado.propriedades.CURSOR_GRAVADO_EM || null, m.estado.propriedades.CURSOR_ID_PESSOA || null]; }

// ························· instalação ·························
await caso('instalar sem propriedades: cria a aba, não cria gatilho e avisa em português', () => {
  const m = montar({ propriedades: {}, instalar: false });
  const msg = erroDe(() => m.gs.instalar());
  certo(/GARCOM_URL/.test(msg) && /CHAVE_PLANILHA/.test(msg) && /gatilho não foi criado/.test(msg), 'mensagem: ' + msg);
  certo(m.aba(), 'aba não criada');
  igual(m.aba().linha(1, 21), COLUNAS, 'cabeçalho');
  igual(m.estado.gatilhos.length, 0, 'gatilhos');
  guardarRegistros(m);
  return 'gatilhos 0; mensagem com os nomes das propriedades';
});

await caso('instalar com só uma propriedade: também não cria gatilho', () => {
  const m = montar({ propriedades: { GARCOM_URL: URL_GARCOM }, instalar: false });
  erroDe(() => m.gs.instalar());
  igual(m.estado.gatilhos.length, 0, 'gatilhos');
  guardarRegistros(m);
  return 'gatilhos 0';
});

await caso('instalar com GARCOM_URL sem https: recusa e não cria gatilho', () => {
  const m = montar({ propriedades: { GARCOM_URL: 'http://garcom.teste.invalid', CHAVE_PLANILHA: CHAVE }, instalar: false });
  const msg = erroDe(() => m.gs.instalar());
  certo(/https:\/\//.test(msg), msg);
  igual(m.estado.gatilhos.length, 0, 'gatilhos');
  guardarRegistros(m);
  return 'gatilhos 0';
});

await caso('instalar com CHAVE_PLANILHA curta (menos de 32): recusa e não cria gatilho', () => {
  const m = montar({ propriedades: { GARCOM_URL: URL_GARCOM, CHAVE_PLANILHA: 'curta' }, instalar: false });
  const msg = erroDe(() => m.gs.instalar());
  certo(/32 caracteres/.test(msg), msg);
  igual(m.estado.gatilhos.length, 0, 'gatilhos');
  guardarRegistros(m);
  return 'gatilhos 0';
});

await caso('instalar: aba "fila", 21 cabeçalhos (os 20 de planilha-sdr.md e "qualificado" no fim, v7), primeira linha congelada', () => {
  const m = montar();
  const aba = m.aba();
  igual(aba.linha(1, 21), COLUNAS, 'cabeçalho');
  igual(aba.valor(1, 22), '', 'nada depois da 21');
  igual(aba.getFrozenRows(), 1, 'linhas congeladas');
  igual(linhasDeDados(aba), 0, 'linhas de dados');
  guardarRegistros(m);
  return '21 colunas, congelada 1';
});

await caso('instalar: lista fechada em estagio, estado e canal, com os valores exatos e sem aceitar valor de fora', () => {
  const m = montar();
  const aba = m.aba();
  const esperado = {
    estagio: ['captado', 'pré-qualificado', 'agendado', 'realizado', 'venda'],
    estado: ['conversando', 'tentativa', 'abandonado', 'stand-by', 'perdido'],
    canal: ['telefone', 'whatsapp']
  };
  for (const [coluna, valores] of Object.entries(esperado)) {
    const v = aba.validacaoDaColuna(COL[coluna]);
    igual(v.length, 1, 'validações em ' + coluna);
    igual(v[0].regra.valores, valores, 'valores de ' + coluna);
    igual(v[0].regra.permiteInvalido, false, 'aceita inválido em ' + coluna);
    igual(v[0].regra.lista, true, 'lista suspensa em ' + coluna);
    igual([v[0].linha, v[0].linhas], [2, aba.getMaxRows() - 1], 'linhas cobertas em ' + coluna);
  }
  for (const c of ['id_pessoa', 'nome', 'data_volta', 'contato_em', 'reuniao_em', 'produto']) {
    igual(aba.validacaoDaColuna(COL[c]).length, 0, 'validação inesperada em ' + c);
  }
  guardarRegistros(m);
  return 'estagio 5, estado 5, canal 2; produto sem lista (5.3)';
});

await caso('instalar: um gatilho de tempo, a cada 5 minutos, para buscarLeadsNovos', () => {
  const m = montar();
  igual(m.estado.gatilhos.map(g => [g.funcao, g.minutos]), [['buscarLeadsNovos', 5]], 'gatilhos');
  guardarRegistros(m);
  return '1 gatilho';
});

await caso('instalar duas vezes (e três): continua um gatilho só, aba e linhas intactas', () => {
  const m = montar();
  m.gs.buscarLeadsNovos();
  m.aba().escreverAMao(2, COL.canal, 'telefone');
  const antes = JSON.stringify([...m.aba().celulas]);
  const r2 = m.gs.instalar();
  const r3 = m.gs.instalar();
  igual(m.estado.gatilhos.length, 1, 'gatilhos');
  igual([r2.aba, r2.gatilho, r3.gatilho], ['mantida', 'mantido', 'mantido'], 'resultado');
  igual(JSON.stringify([...m.aba().celulas]), antes, 'células');
  igual(m.estado.abas.map(a => a.nome), ['fila', 'respostas'], 'abas (v3: a fila e a respostas)');
  guardarRegistros(m);
  return 'gatilhos 1; células iguais';
});

await caso('instalar com gatilhos repetidos de antes: fica um só', () => {
  const m = montar({ instalar: false });
  for (let i = 0; i < 3; i++) m.falsos.globais.ScriptApp.newTrigger('buscarLeadsNovos').timeBased().everyMinutes(5).create();
  m.falsos.globais.ScriptApp.newTrigger('outraFuncao').timeBased().everyMinutes(30).create();
  m.gs.instalar();
  igual(m.estado.gatilhos.map(g => g.funcao).sort(), ['buscarLeadsNovos', 'outraFuncao'], 'gatilhos');
  guardarRegistros(m);
  return 'buscarLeadsNovos 1; gatilho de outra função não foi tocado';
});

await caso('instalar com uma aba "fila" de outro cabeçalho: não mexe em nada e avisa', () => {
  const m = montar({ instalar: false });
  const aba = m.falsos.globais.SpreadsheetApp.getActiveSpreadsheet().insertSheet('fila');
  aba.escreverAMao(1, 1, 'outra coisa');
  aba.escreverAMao(2, 1, 'linha antiga');
  const antes = JSON.stringify([...aba.celulas]);
  const msg = erroDe(() => m.gs.instalar());
  certo(/outro cabeçalho/.test(msg), msg);
  igual(JSON.stringify([...aba.celulas]), antes, 'células');
  igual(m.estado.gatilhos.length, 0, 'gatilhos');
  guardarRegistros(m);
  return 'nada mudou';
});

await caso('desligar: apaga o gatilho e não mexe na aba nem nas propriedades', () => {
  const m = montar();
  m.gs.buscarLeadsNovos();
  const props = JSON.stringify(m.estado.propriedades);
  const linhas = linhasDeDados(m.aba());
  igual(m.gs.desligar().apagados, 1, 'apagados');
  igual(m.estado.gatilhos.length, 0, 'gatilhos');
  igual(JSON.stringify(m.estado.propriedades), props, 'propriedades');
  igual(linhasDeDados(m.aba()), linhas, 'linhas');
  guardarRegistros(m);
  return 'gatilhos 0';
});

await caso('instalar: texto simples (@) em nome, telefone, email, empresa e respostas_a_confirmar, e em nenhuma outra', () => {
  const m = montar();
  const aba = m.aba();
  const comTexto = ['nome', 'telefone', 'email', 'empresa', 'respostas_a_confirmar'];
  for (const c of COLUNAS) {
    const f = aba.formatos.filter(x => x.coluna === COL[c]);
    if (comTexto.includes(c)) {
      igual(f.map(x => [x.formato, x.linha, x.linhas]), [['@', 2, aba.getMaxRows() - 1]], 'formato de ' + c);
    } else igual(f.length, 0, 'formato inesperado em ' + c);
  }
  guardarRegistros(m);
  return '5 colunas com @';
});

await caso('aba renomeada e instalar de novo: a aba nova recebe os leads desde o início, sem duplicar', () => {
  const m = montar();
  m.gs.buscarLeadsNovos();
  certo(m.estado.propriedades.CURSOR_ID_PESSOA, 'cursor não salvo');
  m.falsos.globais.SpreadsheetApp.getActiveSpreadsheet().renomearAba('fila', 'fila antiga');
  const r = m.gs.instalar();
  igual(r.aba, 'criada', 'aba');
  igual(cursorSalvo(m), [null, null], 'cursor apagado');
  igual(m.estado.gatilhos.length, 1, 'gatilhos');
  m.gs.buscarLeadsNovos();
  m.gs.buscarLeadsNovos();
  const nova = m.aba();
  igual(linhasDeDados(nova), 3, 'linhas na aba nova');
  igual([2, 3, 4].map(n => nova.valor(n, 1)), leads(1, 3).map(l => l.id_pessoa), 'ordem');
  igual(linhasDeDados(m.estado.abas.find(a => a.nome === 'fila antiga')), 3, 'aba antiga intacta');
  guardarRegistros(m);
  return 'linhas 3 na aba nova; aba antiga com 3';
});

await caso('instalar com a aba já existente não apaga o cursor', () => {
  const m = montar();
  m.gs.buscarLeadsNovos();
  const antes = cursorSalvo(m);
  m.gs.instalar();
  igual(cursorSalvo(m), antes, 'cursor');
  guardarRegistros(m);
  return 'cursor igual';
});

// ························· busca ·························
await caso('primeira busca: acrescenta os 3 leads na ordem, só nas colunas do banco (1 a 16 e, desde a v7, a 21)', () => {
  const m = montar();
  const r = m.gs.buscarLeadsNovos();
  const aba = m.aba();
  igual([r.situacao, r.acrescentadas, r.voltas], ['ok', 3, 1], 'resultado');
  igual(linhasDeDados(aba), 3, 'linhas');
  igual([2, 3, 4].map(n => aba.valor(n, COL.id_pessoa)), leads(1, 3).map(l => l.id_pessoa), 'ordem');
  const escritasDoScript = aba.escritas.filter(e => e.quem === 'script' && e.linha > 1);
  igual(escritasDoScript.map(e => [e.linha, e.coluna, e.linhas, e.colunas]), [[2, 1, 3, 16], [2, 21, 3, 1]], 'escritas');
  for (let n = 2; n <= 4; n++) for (let c = COL.canal; c <= COL.produto; c++) igual(aba.valor(n, c), '', 'coluna do SDR ' + c);
  guardarRegistros(m);
  return 'linhas 3; duas escritas, colunas 1 a 16 e 21';
});

await caso('valores da linha: captado no estágio vazio, não com acento, horário de Brasília, respostas da faixa b', () => {
  const m = montar();
  m.gs.buscarLeadsNovos();
  const aba = m.aba();
  const l1 = aba.linha(2, 20), l2 = aba.linha(3, 20), l3 = aba.linha(4, 20);
  igual(l1.slice(0, 16), [lead(1).id_pessoa, 'TESTE Pessoa 1', '+55 00 00000-0001', 'pessoa1@teste.invalid', 'TESTE Empresa 1',
    'sim', 'sim', 'a', 96, '', '2026-11-08 09:00:01', 0, '', 'captado', '', ''], 'linha 1');
  igual(l2.slice(5, 13), ['sim', 'sim', 'b', 55, 'valor-medio: de-10-a-50-mil; vendedores: 2-a-5', '2026-11-08 09:00:02', 0, 'quero-conversa'], 'linha 2');
  igual(l3[COL.consentimento_email - 1], 'não', 'nao vira não');
  igual(aba.celula(2, COL.telefone).texto, true, 'telefone com + vai como texto');
  guardarRegistros(m);
  return 'estagio captado; entrou_em 09:00:01; clique quero-conversa';
});

await caso('cursor salvo nas propriedades depois de gravar, igual ao cursor_seguinte (com Z)', () => {
  const m = montar();
  m.gs.buscarLeadsNovos();
  igual(cursorSalvo(m), [horario(3).replace('+00:00', 'Z'), lead(3).id_pessoa], 'cursor');
  igual(Object.keys(m.estado.propriedades).sort(), ['CHAVE_PLANILHA', 'CURSOR_GRAVADO_EM', 'CURSOR_ID_PESSOA', 'GARCOM_URL'], 'propriedades');
  guardarRegistros(m);
  return 'cursor do lead 3';
});

await caso('pedido: endereço e chave das propriedades, chave no cabeçalho, limite 200, sem seguir redirecionamento', () => {
  const m = montar();
  m.gs.buscarLeadsNovos();
  const c = m.estado.chamadas[0];
  igual(c.url, URL_GARCOM + '/api/planilha/leads-novos?limite=200', 'endereço');
  igual(c.opcoes.headers, { 'X-Chave-Planilha': CHAVE }, 'cabeçalhos');
  igual([c.opcoes.method, c.opcoes.muteHttpExceptions, c.opcoes.followRedirects], ['get', true, false], 'opções');
  certo(!c.url.includes(CHAVE), 'chave no endereço');
  guardarRegistros(m);
  return 'chamadas 1';
});

await caso('GARCOM_URL com barra no fim: a barra sai', () => {
  const m = montar({ propriedades: { GARCOM_URL: URL_GARCOM + '/', CHAVE_PLANILHA: CHAVE } });
  m.gs.buscarLeadsNovos();
  igual(m.estado.chamadas[0].url, URL_GARCOM + '/api/planilha/leads-novos?limite=200', 'endereço');
  guardarRegistros(m);
  return 'sem barra dupla';
});

await caso('segunda busca: manda o cursor codificado e não duplica', () => {
  const m = montar();
  m.gs.buscarLeadsNovos();
  const r = m.gs.buscarLeadsNovos();
  igual([r.situacao, r.acrescentadas], ['ok', 0], 'resultado');
  igual(linhasDeDados(m.aba()), 3, 'linhas');
  const g = horario(3).replace('+00:00', 'Z');
  igual(m.estado.chamadas[1].url, URL_GARCOM + '/api/planilha/leads-novos?depois_de_gravado_em=' + encodeURIComponent(g) +
    '&depois_de_id_pessoa=' + lead(3).id_pessoa + '&limite=200', 'endereço');
  igual(cursorSalvo(m), [g, lead(3).id_pessoa], 'cursor continua');
  guardarRegistros(m);
  return 'linhas 3; cursor igual';
});

await caso('cursor com +00:00 (como o banco escreve): vai como %2B', () => {
  const m = montar();
  m.estado.propriedades.CURSOR_GRAVADO_EM = horario(1);
  m.estado.propriedades.CURSOR_ID_PESSOA = lead(1).id_pessoa;
  m.gs.buscarLeadsNovos();
  certo(m.estado.chamadas[0].url.includes('%2B00%3A00'), m.estado.chamadas[0].url);
  igual(linhasDeDados(m.aba()), 2, 'linhas (leads 2 e 3)');
  guardarRegistros(m);
  return 'linhas 2';
});

await caso('leads novos no garçom: entram no fim, depois dos que já estavam', () => {
  const m = montar();
  m.gs.buscarLeadsNovos();
  trocarBase(m, leads(1, 5));
  const r = m.gs.buscarLeadsNovos();
  igual(r.acrescentadas, 2, 'acrescentadas');
  igual([2, 3, 4, 5, 6].map(n => m.aba().valor(n, 1)), leads(1, 5).map(l => l.id_pessoa), 'ordem');
  guardarRegistros(m);
  return 'linhas 5';
});

await caso('cursor perdido (propriedades apagadas): pede desde o início e não duplica, pela conferência do id_pessoa', () => {
  const m = montar();
  m.gs.buscarLeadsNovos();
  delete m.estado.propriedades.CURSOR_GRAVADO_EM;
  delete m.estado.propriedades.CURSOR_ID_PESSOA;
  const r = m.gs.buscarLeadsNovos();
  igual([r.acrescentadas, r.repetidas], [0, 3], 'resultado');
  igual(linhasDeDados(m.aba()), 3, 'linhas');
  igual(cursorSalvo(m)[1], lead(3).id_pessoa, 'cursor de volta');
  guardarRegistros(m);
  return 'repetidas 3; linhas 3';
});

await caso('cursor pela metade: começa do início, sem duplicar', () => {
  const m = montar();
  m.gs.buscarLeadsNovos();
  delete m.estado.propriedades.CURSOR_ID_PESSOA;
  m.gs.buscarLeadsNovos();
  igual(m.estado.chamadas[1].url, URL_GARCOM + '/api/planilha/leads-novos?limite=200', 'endereço');
  igual(linhasDeDados(m.aba()), 3, 'linhas');
  guardarRegistros(m);
  return 'linhas 3';
});

await caso('mesmo lead duas vezes na mesma página: entra uma vez', () => {
  const m = montar({ base: [] });
  const repetida = { leads: [lead(1), lead(1)], cursor_seguinte: { depois_de_gravado_em: horario(1).replace('+00:00', 'Z'), depois_de_id_pessoa: lead(1).id_pessoa }, pode_ter_mais: false };
  m.falsos.trocarUrlFetch(() => ({ codigo: 200, corpo: JSON.stringify(repetida) }));
  const r = m.gs.buscarLeadsNovos();
  igual([r.acrescentadas, r.repetidas, linhasDeDados(m.aba())], [1, 1, 1], 'resultado');
  guardarRegistros(m);
  return 'linhas 1';
});

await caso('paginação: 450 leads numa execução, em 3 voltas (200, 200, 50), na ordem', () => {
  const base = leads(1, 450);
  const m = montar({ base });
  const r = m.gs.buscarLeadsNovos();
  igual([r.acrescentadas, r.voltas, r.pode_ter_mais], [450, 3, false], 'resultado');
  igual(m.estado.chamadas.length, 3, 'chamadas');
  const ids = [];
  for (let n = 2; n <= 451; n++) ids.push(m.aba().valor(n, 1));
  igual(ids, base.map(l => l.id_pessoa), 'ordem');
  igual(cursorSalvo(m)[1], lead(450).id_pessoa, 'cursor');
  guardarRegistros(m);
  return 'linhas 450; chamadas 3';
});

await caso('paginação: página cheia exata (200) pede mais uma e para na lista vazia', () => {
  const m = montar({ base: leads(1, 200) });
  const r = m.gs.buscarLeadsNovos();
  igual([r.acrescentadas, r.voltas, m.estado.chamadas.length], [200, 2, 2], 'resultado');
  igual(cursorSalvo(m)[1], lead(200).id_pessoa, 'cursor mantido na lista vazia');
  guardarRegistros(m);
  return 'chamadas 2';
});

await caso('limite de voltas: 2050 leads entram em duas execuções (2000 e 50), a aba cresce e a validação acompanha', () => {
  const m = montar({ base: leads(1, 2050) });
  const r1 = m.gs.buscarLeadsNovos();
  igual([r1.acrescentadas, r1.voltas, r1.pode_ter_mais], [2000, 10, true], 'primeira');
  const r2 = m.gs.buscarLeadsNovos();
  igual([r2.acrescentadas, r2.pode_ter_mais], [50, false], 'segunda');
  const aba = m.aba();
  igual(linhasDeDados(aba), 2050, 'linhas');
  certo(aba.getMaxRows() >= 2051, 'aba não cresceu');
  const ultimas = aba.validacaoDaColuna(COL.estagio).at(-1);
  igual(ultimas.linha + ultimas.linhas - 1, aba.getMaxRows(), 'validação até a última linha');
  guardarRegistros(m);
  return 'linhas 2050; voltas 10 + 1';
});

// ························· erros ·························
function casoDeErro(nome, urlFetch, situacao, codigo) {
  return caso(nome, () => {
    const m = montar();
    m.gs.buscarLeadsNovos();
    const cursorAntes = cursorSalvo(m);
    const celulasAntes = JSON.stringify([...m.aba().celulas]);
    m.falsos.trocarUrlFetch(urlFetch);
    const r = m.gs.buscar_();
    igual([r.situacao, r.acrescentadas], [situacao, 0], 'resultado');
    if (codigo !== undefined) igual(r.codigo, codigo, 'código');
    igual(cursorSalvo(m), cursorAntes, 'cursor');
    igual(JSON.stringify([...m.aba().celulas]), celulasAntes, 'células');
    const msg = erroDe(() => m.gs.buscarLeadsNovos());
    certo(/^Planilha do SDR: /.test(msg), msg);
    guardarRegistros(m);
    return 'linhas 3; cursor igual; erro: ' + msg.replace(/^Planilha do SDR: /, '').slice(0, 60);
  });
}

await casoDeErro('401 do garçom: nada acrescentado, cursor não perdido, erro para o aviso do Google', () => ({ codigo: 401, corpo: '{"ok":false,"erro":"nao autorizado"}' }), 'nao-autorizado', 401);
await caso('chave errada nas propriedades: 401 de verdade do garçom falso, nada acrescentado', () => {
  const m = montar({ propriedades: { GARCOM_URL: URL_GARCOM, CHAVE_PLANILHA: CHAVE_ERRADA } });
  const r = m.gs.buscar_();
  igual([r.situacao, r.codigo, linhasDeDados(m.aba())], ['nao-autorizado', 401, 0], 'resultado');
  igual(cursorSalvo(m), [null, null], 'cursor');
  guardarRegistros(m);
  return 'linhas 0';
});
await casoDeErro('502 do garçom', () => ({ codigo: 502, corpo: '{"ok":false,"erro":"servico indisponivel"}' }), 'erro-garcom', 502);
await casoDeErro('400 do garçom', () => ({ codigo: 400, corpo: '{"ok":false,"erro":"pedido recusado"}' }), 'erro-garcom', 400);
await casoDeErro('302 (redirecionamento) não é seguido', () => ({ codigo: 302, corpo: '' }), 'erro-garcom', 302);
await casoDeErro('erro de rede (o fetch lança)', () => { throw new Error('Address unavailable'); }, 'erro-rede', null);
await casoDeErro('resposta ilegível (HTML no lugar de JSON)', () => ({ codigo: 200, corpo: '<html>erro</html>' }), 'resposta-ilegivel', 200);
await casoDeErro('fora do formato: leads não é lista', () => ({ codigo: 200, corpo: '{"leads":{},"cursor_seguinte":null,"pode_ter_mais":false}' }), 'resposta-fora-do-formato');
await casoDeErro('fora do formato: lead sem id_pessoa', () => ({ codigo: 200, corpo: JSON.stringify({ leads: [{ ...lead(9), id_pessoa: undefined }], cursor_seguinte: { depois_de_gravado_em: 'x', depois_de_id_pessoa: 'y' }, pode_ter_mais: false }) }), 'resposta-fora-do-formato');
await casoDeErro('fora do formato: leads sem cursor_seguinte', () => ({ codigo: 200, corpo: JSON.stringify({ leads: [lead(9)], cursor_seguinte: null, pode_ter_mais: false }) }), 'resposta-fora-do-formato');
await casoDeErro('fora do formato: sem pode_ter_mais', () => ({ codigo: 200, corpo: JSON.stringify({ leads: [], cursor_seguinte: null }) }), 'resposta-fora-do-formato');
await casoDeErro('fora do formato: mais de 200 leads', () => ({ codigo: 200, corpo: JSON.stringify({ leads: leads(10, 210), cursor_seguinte: { depois_de_gravado_em: 'x', depois_de_id_pessoa: 'y' }, pode_ter_mais: true }) }), 'resposta-fora-do-formato');
await casoDeErro('fora do formato: JSON que é lista', () => ({ codigo: 200, corpo: '[]' }), 'resposta-fora-do-formato');

await caso('erro na segunda página: a primeira fica gravada com o cursor dela, a segunda não', () => {
  const m = montar({ base: leads(1, 250) });
  let n = 0;
  const original = m.garcom.atender;
  m.falsos.trocarUrlFetch((u, o) => (++n === 2 ? { codigo: 502, corpo: '{}' } : original(u, o)));
  const r = m.gs.buscar_();
  igual([r.situacao, r.acrescentadas, linhasDeDados(m.aba())], ['erro-garcom', 200, 200], 'resultado');
  igual(cursorSalvo(m)[1], lead(200).id_pessoa, 'cursor da primeira página');
  m.falsos.trocarUrlFetch(original);
  m.gs.buscarLeadsNovos();
  igual(linhasDeDados(m.aba()), 250, 'depois, as 50 que faltavam');
  guardarRegistros(m);
  return 'linhas 200, depois 250';
});

await caso('sem propriedades na busca: não chama o garçom', () => {
  const m = montar();
  delete m.estado.propriedades.CHAVE_PLANILHA;
  igual(m.gs.buscar_().situacao, 'sem-propriedades', 'situação');
  igual(m.estado.chamadas.length, 0, 'chamadas');
  erroDe(() => m.gs.buscarLeadsNovos());
  guardarRegistros(m);
  return 'chamadas 0';
});

await caso('sem a aba "fila": não chama o garçom', () => {
  const m = montar({ instalar: false });
  igual(m.gs.buscar_().situacao, 'sem-aba', 'situação');
  igual(m.estado.chamadas.length, 0, 'chamadas');
  guardarRegistros(m);
  return 'chamadas 0';
});

await caso('cabeçalho mexido na aba: não grava nada', () => {
  const m = montar();
  m.aba().escreverAMao(1, COL.estagio, 'etapa');
  const r = m.gs.buscar_();
  igual([r.situacao, linhasDeDados(m.aba()), m.estado.chamadas.length], ['cabecalho-diferente', 0, 0], 'resultado');
  guardarRegistros(m);
  return 'linhas 0';
});

await caso('outra execução com a trava: sai sem fazer nada e sem erro', () => {
  const m = montar();
  m.estado.travaDeOutro = true;
  const r = m.gs.buscarLeadsNovos();
  igual([r.situacao, m.estado.chamadas.length, linhasDeDados(m.aba())], ['ocupado', 0, 0], 'resultado');
  guardarRegistros(m);
  return 'chamadas 0';
});

await caso('a trava é solta depois da busca, mesmo com erro', () => {
  const m = montar();
  m.falsos.trocarUrlFetch(() => { throw new Error('x'); });
  erroDe(() => m.gs.buscarLeadsNovos());
  igual(m.estado.travaPresa, false, 'trava presa');
  guardarRegistros(m);
  return 'trava solta';
});

// ························· SDR e fórmulas ·························
await caso('colunas do SDR preenchidas à mão não são tocadas; linhas antigas não são reescritas', () => {
  const m = montar();
  m.gs.buscarLeadsNovos();
  const aba = m.aba();
  aba.escreverAMao(2, COL.estagio, 'agendado');
  aba.escreverAMao(2, COL.estado, 'conversando');
  aba.escreverAMao(2, COL.canal, 'telefone');
  aba.escreverAMao(2, COL.contato_em, '2026-11-08 10:00');
  aba.escreverAMao(2, COL.reuniao_em, '2026-11-10 10:00');
  aba.escreverAMao(3, COL.data_volta, '2026-11-20');
  aba.escreverAMao(3, COL.estado, 'stand-by');
  const antes = [2, 3, 4].map(n => aba.linha(n, 21));
  const escritasAntes = aba.escritas.length;
  trocarBase(m, leads(1, 6));
  m.gs.buscarLeadsNovos();
  igual([2, 3, 4].map(n => aba.linha(n, 21)), antes, 'linhas antigas');
  const novas = aba.escritas.slice(escritasAntes).filter(e => e.quem === 'script');
  // v7: as 16 do banco e, à parte, a 21 (qualificado); as do SDR (17 a 20) não
  igual(novas.map(e => [e.linha, e.coluna, e.linhas, e.colunas]), [[5, 1, 3, 16], [5, 21, 3, 1]], 'escritas novas');
  for (let n = 5; n <= 7; n++) for (let c = COL.canal; c <= COL.produto; c++) igual(aba.valor(n, c), '', 'coluna do SDR na linha nova');
  guardarRegistros(m);
  return 'linhas 2 a 4 iguais; escrita só em 5 a 7, colunas 1 a 16 e 21';
});

await caso('anotação à direita das 21 colunas não empurra os leads para baixo', () => {
  const m = montar();
  m.gs.buscarLeadsNovos();
  const aba = m.aba();
  aba.escreverAMao(40, 22, 'anotacao');
  trocarBase(m, leads(1, 5));
  m.gs.buscarLeadsNovos();
  igual([5, 6].map(n => aba.valor(n, 1)), leads(4, 5).map(l => l.id_pessoa), 'linhas 5 e 6');
  igual(aba.valor(41, 1), '', 'nada depois da anotação');
  igual(aba.valor(40, 22), 'anotacao', 'anotação intacta');
  guardarRegistros(m);
  return 'leads nas linhas 5 e 6';
});

await caso('fórmula injetada pelo quiz vira texto (= + - @), nada vira fórmula', () => {
  const perigosos = [
    lead(1, { empresa: '=IMPORTXML("https://x.teste.invalid";"//a")' }),
    lead(2, { empresa: '+1+1', respostas_a_confirmar: { 'valor-medio': '=1+1' } }),
    lead(3, { empresa: '-2+3', nome: 'TESTE =HYPERLINK("https://x.teste.invalid")' }),
    lead(4, { empresa: '@SOMA(1)' }),
    lead(5, { empresa: '\t=1' }),
    lead(6, { empresa: "'=1" })
  ];
  const m = montar({ base: perigosos });
  m.gs.buscarLeadsNovos();
  const aba = m.aba();
  let formulas = 0;
  for (const [, c] of aba.celulas) if (c.formula) formulas++;
  igual(formulas, 0, 'células com fórmula');
  for (let i = 0; i < perigosos.length; i++) {
    igual(aba.valor(i + 2, COL.empresa), perigosos[i].empresa, 'empresa ' + (i + 1));
    igual(aba.celula(i + 2, COL.empresa).texto, true, 'empresa como texto ' + (i + 1));
  }
  igual(aba.valor(3, COL.respostas_a_confirmar), 'valor-medio: =1+1', 'respostas');
  igual(aba.valor(4, COL.nome), perigosos[2].nome, 'nome que não começa com fórmula fica igual');
  guardarRegistros(m);
  return 'fórmulas 0; 6 empresas como texto';
});

await caso('estágio e estado do banco: pre-qualificado vira pré-qualificado; valor fora da lista fica vazio', () => {
  const base = [
    lead(1, { estagio: 'pre-qualificado', estado: 'stand-by', data_volta: '2026-11-20' }),
    lead(2, { estagio: 'inventado', estado: 'sumiu' }),
    lead(3, { estagio: '', estado: '' })
  ];
  const m = montar({ base });
  m.gs.buscarLeadsNovos();
  const aba = m.aba();
  igual([aba.valor(2, COL.estagio), aba.valor(2, COL.estado), aba.valor(2, COL.data_volta)], ['pré-qualificado', 'stand-by', '2026-11-20'], 'lead 1');
  igual([aba.valor(3, COL.estagio), aba.valor(3, COL.estado)], ['', ''], 'lead 2');
  igual([aba.valor(4, COL.estagio), aba.valor(4, COL.estado)], ['captado', ''], 'lead 3');
  guardarRegistros(m);
  return 'mapa conferido';
});

await caso('v7 (#134): todo lead que o banco manda entra, de qualquer faixa; a coluna qualificado em sim, não ou vazia', () => {
  const m = montar({ base: [
    lead(1, { qualificado: true }),                                                         // faixa a, qualificado
    lead(2, { lead_score_faixa: 'c', lead_score_nota: 24, qualificado: false }),            // faixa c, não qualificado
    lead(3, { lead_score_faixa: 'eliminatorio', lead_score_nota: 66, qualificado: false }), // eliminatório
    lead(4, { lead_score_faixa: 'c', lead_score_nota: 30, qualificado: true }),             // faixa c, qualificado pelo critério novo
    lead(5)                                                                                 // sem o campo (antes de 18/11/2026)
  ] });
  const r = m.gs.buscarLeadsNovos();
  const aba = m.aba();
  igual([r.acrescentadas, r.respostas_acrescentadas, r.testes_de_antes, r.recuperados.length, linhasDeDados(aba)], [5, 5, 0, 0, 5], 'resultado');
  certo(!('fora_da_faixa' in r), 'o "fora da faixa" saiu');
  igual([2, 3, 4, 5, 6].map(l => aba.valor(l, COL.id_pessoa)), leads(1, 5).map(l => l.id_pessoa), 'todos, na ordem');
  igual([2, 3, 4, 5, 6].map(l => aba.valor(l, COL.lead_score_faixa)), ['a', 'c', 'eliminatorio', 'c', 'a'], 'a faixa como veio');
  igual([2, 3, 4, 5, 6].map(l => aba.valor(l, COL.qualificado)), ['sim', 'não', 'não', 'sim', ''], 'coluna qualificado');
  igual([2, 3, 4, 5, 6].map(l => abaR(m).valor(l, CR.qualificado)), ['sim', 'não', 'não', 'sim', ''], 'a mesma da aba respostas');
  igual(cursorSalvo(m)[1], lead(5).id_pessoa, 'cursor');
  guardarRegistros(m);
  return 'linhas 5 (a, c, eliminatório, c qualificado e sem o campo); qualificado sim, não, não, sim e vazio';
});

// ························· HTTP local síncrono (o caminho do ensaio da etapa 25) ·························
await caso('urlFetch síncrono por HTTP local: a busca inteira contra um servidorzinho em 127.0.0.1, sem duplicar', async () => {
  const servidor = new Worker(`
    const { parentPort, workerData } = require('node:worker_threads');
    const http = require('node:http');
    import(workerData.falsos).then(({ garcomFalso }) => {
      const g = garcomFalso({ chave: workerData.chave, leads: workerData.leads });
      const s = http.createServer((req, res) => {
        const r = g.atender('https://garcom.teste.invalid' + req.url, { headers: { 'X-Chave-Planilha': req.headers['x-chave-planilha'] } });
        res.writeHead(r.codigo, { 'Content-Type': 'application/json' });
        res.end(r.corpo);
      });
      s.listen(0, '127.0.0.1', () => parentPort.postMessage(s.address().port));
    });
  `, { eval: true, workerData: { falsos: new URL('./falsos.mjs', import.meta.url).href, chave: CHAVE, leads: leads(1, 230) } });
  const porta = await new Promise((ok, falha) => { servidor.once('message', ok); servidor.once('error', falha); });
  const http = criarUrlFetchSincrono({ traduzir: (u) => u.replace(URL_GARCOM, 'http://127.0.0.1:' + porta) });
  try {
    const falsos = criarFalsos({ propriedades: { GARCOM_URL: URL_GARCOM, CHAVE_PLANILHA: CHAVE }, urlFetch: http.urlFetch });
    const gs = carregarCodigo(falsos);
    gs.instalar();
    const r1 = gs.buscarLeadsNovos();
    const r2 = gs.buscarLeadsNovos();
    const aba = falsos.estado.abas[0];
    igual([r1.acrescentadas, r1.voltas, r2.acrescentadas, linhasDeDados(aba)], [230, 2, 0, 230], 'resultado');
    falsos.estado.propriedades.CHAVE_PLANILHA = CHAVE_ERRADA;
    igual(gs.buscar_().situacao, 'nao-autorizado', 'chave errada');
    todosOsRegistros.push(...falsos.estado.registros);
    return 'linhas 230 em 2 voltas; segunda busca 0; chave errada 401';
  } finally {
    http.fechar();
    await servidor.terminate();
  }
});


// ························· aba respostas (v3) ·························
// abaR está lá em cima, com as conferências (o caso v7 da busca também usa)

await caso('aba respostas · instalar: as duas abas na ordem (fila 1ª, respostas 2ª), mesmo com outra aba antes', () => {
  const m = montar({ instalar: false });
  m.falsos.globais.SpreadsheetApp.getActiveSpreadsheet().insertSheet('Página1');
  const r = m.gs.instalar();
  igual(m.estado.abas.map(a => a.nome), ['fila', 'respostas', 'Página1'], 'ordem das abas');
  igual([r.aba, r.aba_respostas, r.gatilho], ['criada', 'criada', 'criado'], 'resultado');
  igual([m.aba().getIndex(), abaR(m).getIndex()], [1, 2], 'posições');
  guardarRegistros(m);
  return 'fila 1, respostas 2, Página1 3';
});

await caso('aba respostas · instalar: os 35 cabeçalhos (os 24 do quiz e os 11 da origem e dos ids, no fim), primeira linha congelada, texto simples só nas colunas de texto, sem lista', () => {
  const m = montar();
  const aba = abaR(m);
  igual(aba.linha(1, 35), COLUNAS_RESPOSTAS, 'cabeçalho');
  igual(aba.getFrozenRows(), 1, 'congelada');
  igual(linhasDeDados(aba), 0, 'linhas');
  const comTexto = ['nome', 'ramo', 'faturamento', 'vendedores', 'quem marca a conversa', 'origem dos leads', 'CRM', 'cargo',
    'lembra dos números', 'chute de comparecimento', 'causa · primeiro contato', 'causa · tentativas', 'causa · lead sem contato', 'outras respostas',
    'utm_source', 'utm_medium', 'utm_campaign', 'utm_content', 'utm_term', 'fbclid', 'fbp', 'fbc', 'id_lead', 'id_qualificado', 'qualificado'];
  for (const c of COLUNAS_RESPOSTAS) {
    const f = aba.formatos.filter(x => x.coluna === CR[c]);
    if (comTexto.includes(c)) igual(f.map(x => [x.formato, x.linha, x.linhas]), [['@', 2, aba.getMaxRows() - 1]], 'formato de ' + c);
    else igual(f.length, 0, 'formato inesperado em ' + c);
  }
  igual(aba.validacoes.length, 0, 'validações');
  guardarRegistros(m);
  return '35 colunas; 25 com @; números sem formato';
});

await caso('aba respostas · primeira busca: os mesmos leads da fila, na mesma ordem, na mesma rodada, numa escrita só', () => {
  const base = [lead(1, { respostas: RESP_NUMEROS }), lead(2, { respostas: RESP_CHUTE }), lead(3, { respostas: RESP_NUMEROS })];
  const m = montar({ base });
  const r = m.gs.buscarLeadsNovos();
  igual([r.acrescentadas, r.respostas_acrescentadas, m.estado.chamadas.length], [3, 3, 1], 'resultado');
  igual([2, 3, 4].map(n => abaR(m).valor(n, 1)), [2, 3, 4].map(n => m.aba().valor(n, 1)), 'mesmas pessoas, mesma ordem');
  igual(abaR(m).escritas.filter(e => e.quem === 'script' && e.linha > 1).map(e => [e.linha, e.coluna, e.linhas, e.colunas]), [[2, 1, 3, 35]], 'escritas');
  certo(m.estado.registros.some(t => /respostas: 3 linha\(s\) nova\(s\)/.test(t)), 'registro sem a contagem da aba respostas');
  guardarRegistros(m);
  return 'fila 3, respostas 3, uma chamada';
});

await caso('aba respostas · a linha com cada coluna (modo números): lista com "; ", números como número, porcentagem como texto', () => {
  const m = montar({ base: [lead(1, { respostas: RESP_NUMEROS })] });
  m.gs.buscarLeadsNovos();
  const aba = abaR(m);
  igual(aba.linha(2, 24), [lead(1).id_pessoa, 'TESTE Pessoa 1', '2026-11-08 09:00:01', 'a', 96,
    'Serviços para empresas', 'R$ 150 mil a R$ 500 mil', '2 ou 3', 'Sim. O vendedor faz tudo', 15000,
    'Anúncios pagos (Meta, Google); Indicação de clientes', 'Sim, mas pouca gente atualiza', 'Dono(a) ou sócio(a)', 'Sim',
    1200, '50%', 300, '12,5%', 40, '', 'No mesmo dia', 'Depende do vendedor', 'Alguns', ''], 'linha');
  igual(aba.linha(2, 35).slice(24), Array(11).fill(''), 'origem e ids vazios (lead sem eles)');
  igual([aba.celula(2, CR['pré-qualificados']).texto, aba.celula(2, CR['conversas realizadas']).texto], [true, true], 'porcentagem como texto');
  igual(['leads por mês', 'agendados', 'vendas fechadas', 'valor médio da venda', 'lead_score_nota'].map(c => typeof aba.valor(2, CR[c])), ['number', 'number', 'number', 'number', 'number'], 'números');
  guardarRegistros(m);
  return 'leads 1200, pré-qualificados 50%, valor médio 15000';
});

await caso('aba respostas · a linha no modo chute: o chute na coluna dele, os números do funil vazios', () => {
  const m = montar({ base: [lead(2, { respostas: RESP_CHUTE })] });
  m.gs.buscarLeadsNovos();
  const l = abaR(m).linha(2, 24);
  igual(l.slice(3, 24), ['b', 55, 'Outro', 'R$ 500 mil a R$ 1,5 milhão', '1', 'Depende do vendedor', 8000, 'Prospecção ativa',
    'Usamos planilha', 'Gestor(a) de vendas', 'Não', '', '', '', '', '', 'Menos de 75%', 'Em até 10 minutos',
    '6 ou mais, com roteiro definido', 'Não', ''], 'linha');
  guardarRegistros(m);
  return 'chute Menos de 75%; vendedores "1" como texto';
});

await caso('aba respostas · resposta sem coluna vai para "outras respostas" e não quebra a rodada', () => {
  const estranhas = {
    ramo: 'Outro', 'pergunta-nova': 'Sim', 'lista-nova': ['x', 'y'], objeto: { a: 1 }, numero: 7, vazia: null, vazio: '',
    numeros: [{ linha: 'Leads por mês', valor: '10', unidade: 'nº' }, { linha: 'Linha nova', valor: '3', unidade: 'nº' }, 'solto'],
    constructor: 'x', crm: ['Usamos planilha', 'Sim, e o time atualiza todo dia']
  };
  const m = montar({ base: [lead(1, { respostas: estranhas }), lead(2, { respostas: 'texto solto' }), lead(3, { respostas: [1, 2] })] });
  const r = m.gs.buscarLeadsNovos();
  igual([r.situacao, r.acrescentadas, r.respostas_acrescentadas], ['ok', 3, 3], 'resultado');
  const aba = abaR(m);
  igual(aba.valor(2, CR['outras respostas']),
    'pergunta-nova: Sim; lista-nova: x, y; objeto: {"a":1}; numero: 7; numeros: {"linha":"Linha nova","valor":"3","unidade":"nº"}; numeros: solto; constructor: x', 'outras respostas');
  igual([aba.valor(2, CR.ramo), aba.valor(2, CR['leads por mês']), aba.valor(2, CR.CRM)], ['Outro', 10, 'Usamos planilha; Sim, e o time atualiza todo dia'], 'as que têm coluna');
  igual([aba.valor(3, CR['outras respostas']), aba.valor(4, CR['outras respostas'])], ['texto solto', '1, 2'], 'respostas que não são objeto');
  guardarRegistros(m);
  return '7 respostas sem coluna numa célula; a rodada inteira entrou';
});

await caso('aba respostas · sem a coluna respostas (migração 002 não rodada): a linha entra com o que houver, as respostas vazias, sem erro', () => {
  const m = montar({ base: [lead(1), lead(2, { respostas: null })] });
  const r = m.gs.buscarLeadsNovos();
  igual([r.situacao, r.acrescentadas, r.respostas_acrescentadas], ['ok', 2, 2], 'resultado');
  igual(abaR(m).linha(2, 35), [lead(1).id_pessoa, 'TESTE Pessoa 1', '2026-11-08 09:00:01', 'a', 96, ...Array(30).fill('')], 'linha 1');
  igual(abaR(m).linha(3, 24).slice(5), Array(19).fill(''), 'linha 2');
  igual(m.aba().linha(2, 16), (() => { const x = montar({ base: [lead(1)] }); x.gs.buscarLeadsNovos(); return x.aba().linha(2, 16); })(), 'fila igual à de sempre');
  guardarRegistros(m);
  return 'linhas 2; 19 colunas de respostas vazias';
});

await caso('aba respostas · v4: a origem e os ids do lead nas onze colunas do fim, como vieram; qualificado em sim ou não', () => {
  const origem = { utm_source: 'meta-ads', utm_medium: 'cpc', utm_campaign: 'funil-01', utm_content: 'teste', utm_term: '',
    fbclid: 'IwAR0abc_DEF-123', fbp: null, fbc: null, id_lead: 'lead-1763500000000-abc123', id_qualificado: 'qualificado-1763500000000-abc123', qualificado: true };
  const m = montar({ base: [lead(1, { respostas: RESP_NUMEROS, ...origem }),
    lead(3, { respostas: RESP_NUMEROS, ...origem, id_lead: 'lead-1763500000001-def456', id_qualificado: null, qualificado: false })] });
  const r = m.gs.buscarLeadsNovos();
  igual([r.situacao, r.acrescentadas, r.respostas_acrescentadas], ['ok', 2, 2], 'resultado');
  const aba = abaR(m);
  igual(aba.linha(2, 35).slice(24), ['meta-ads', 'cpc', 'funil-01', 'teste', '', 'IwAR0abc_DEF-123', '', '', 'lead-1763500000000-abc123',
    'qualificado-1763500000000-abc123', 'sim'], 'linha qualificada');
  igual(aba.linha(3, 35).slice(32), ['lead-1763500000001-def456', '', 'não'], 'linha não qualificada');
  igual(aba.linha(2, 24).slice(0, 5), [lead(1).id_pessoa, 'TESTE Pessoa 1', '2026-11-08 09:00:01', 'a', 96], 'as colunas de antes no mesmo lugar');
  igual(m.aba().linha(2, 16), (() => { const x = montar({ base: [lead(1)] }); x.gs.buscarLeadsNovos(); return x.aba().linha(2, 16); })(), 'fila igual à de sempre');
  guardarRegistros(m);
  return 'meta-ads, cpc, teste, fbclid e ids nas colunas 25 a 35';
});

await caso('aba respostas · sem duplicar: segunda busca e cursor perdido não repetem na aba respostas', () => {
  const m = montar({ base: leads(1, 3).map(l => ({ ...l, respostas: RESP_NUMEROS })) });
  m.gs.buscarLeadsNovos();
  let r = m.gs.buscarLeadsNovos();
  igual([r.acrescentadas, r.respostas_acrescentadas], [0, 0], 'segunda busca');
  delete m.estado.propriedades.CURSOR_GRAVADO_EM;
  delete m.estado.propriedades.CURSOR_ID_PESSOA;
  r = m.gs.buscarLeadsNovos();
  igual([r.acrescentadas, r.respostas_acrescentadas, r.repetidas, linhasDeDados(abaR(m))], [0, 0, 3, 3], 'cursor perdido');
  trocarBase(m, leads(1, 5).map(l => ({ ...l, respostas: RESP_NUMEROS })));
  r = m.gs.buscarLeadsNovos();
  igual([r.respostas_acrescentadas, [2, 3, 4, 5, 6].map(n => abaR(m).valor(n, 1))], [2, leads(1, 5).map(l => l.id_pessoa)], 'novos no fim');
  guardarRegistros(m);
  return 'respostas 3, depois 5, sem repetir';
});

await caso('aba respostas · recriar as duas abas (renomear as antigas e instalar): o cursor sai e as duas recebem tudo de novo', () => {
  const m = montar({ base: leads(1, 3).map(l => ({ ...l, respostas: RESP_NUMEROS })) });
  m.gs.buscarLeadsNovos();
  const planilha = m.falsos.globais.SpreadsheetApp.getActiveSpreadsheet();
  planilha.renomearAba('fila', 'fila antiga');
  planilha.renomearAba('respostas', 'respostas antiga');
  const r = m.gs.instalar();
  igual([r.aba, r.aba_respostas], ['criada', 'criada'], 'abas');
  igual(cursorSalvo(m), [null, null], 'cursor apagado');
  igual(m.estado.abas.map(a => a.nome), ['fila', 'respostas', 'fila antiga', 'respostas antiga'], 'ordem');
  // a base mudou (como depois do SQL de limpeza): a busca traz o que o banco tem hoje
  trocarBase(m, [lead(2, { respostas: RESP_NUMEROS }), lead(4, { respostas: RESP_CHUTE })]);
  const b = m.gs.buscarLeadsNovos();
  igual([b.acrescentadas, b.respostas_acrescentadas], [2, 2], 'busca');
  igual([[2, 3].map(n => m.aba().valor(n, 1)), [2, 3].map(n => abaR(m).valor(n, 1))], [[lead(2).id_pessoa, lead(4).id_pessoa], [lead(2).id_pessoa, lead(4).id_pessoa]], 'as duas com tudo do banco');
  igual([linhasDeDados(m.estado.abas[2]), linhasDeDados(m.estado.abas[3])], [3, 3], 'antigas intactas');
  guardarRegistros(m);
  return 'fila 2 e respostas 2 com o banco de hoje; antigas com 3';
});

await caso('aba respostas · apagar as duas abas e instalar: as duas nascem de novo e recebem tudo', () => {
  const m = montar({ base: leads(1, 3) });
  m.gs.buscarLeadsNovos();
  const planilha = m.falsos.globais.SpreadsheetApp.getActiveSpreadsheet();
  planilha.insertSheet('Página1', 0);
  planilha.apagarAba('fila');
  planilha.apagarAba('respostas');
  m.gs.instalar();
  igual(m.estado.abas.map(a => a.nome), ['fila', 'respostas', 'Página1'], 'ordem');
  const r = m.gs.buscarLeadsNovos();
  igual([r.acrescentadas, r.respostas_acrescentadas, linhasDeDados(m.aba()), linhasDeDados(abaR(m))], [3, 3, 3, 3], 'resultado');
  guardarRegistros(m);
  return 'fila 3, respostas 3';
});

await caso('aba respostas · vindo da v2 (a fila já existe com os leads, sem a aba respostas): instalar cria só a respostas, que recebe todos, e a fila não repete', () => {
  const m = montar({ base: leads(1, 3) });
  m.gs.buscarLeadsNovos();
  m.falsos.globais.SpreadsheetApp.getActiveSpreadsheet().apagarAba('respostas');
  const antes = JSON.stringify([...m.aba().celulas]);
  const i = m.gs.instalar();
  igual([i.aba, i.aba_respostas, cursorSalvo(m)], ['mantida', 'criada', [null, null]], 'instalar');
  igual(m.estado.abas.map(a => a.nome), ['fila', 'respostas'], 'ordem');
  const r = m.gs.buscarLeadsNovos();
  igual([r.acrescentadas, r.respostas_acrescentadas, linhasDeDados(abaR(m))], [0, 3, 3], 'resultado');
  igual(JSON.stringify([...m.aba().celulas]), antes, 'fila intacta');
  guardarRegistros(m);
  return 'fila 0 nova; respostas 3';
});

await caso('aba respostas · sem a aba respostas ou com o cabeçalho dela mexido: a busca não chama o garçom e não grava nada, nem na fila', () => {
  const m = montar();
  m.falsos.globais.SpreadsheetApp.getActiveSpreadsheet().apagarAba('respostas');
  igual([m.gs.buscar_().situacao, m.estado.chamadas.length], ['sem-aba', 0], 'sem a aba');
  const msg = erroDe(() => m.gs.buscarLeadsNovos());
  certo(/respostas/.test(msg), msg);
  const m2 = montar();
  abaR(m2).escreverAMao(1, CR.ramo, 'setor');
  const r = m2.gs.buscar_();
  igual([r.situacao, m2.estado.chamadas.length, linhasDeDados(m2.aba())], ['cabecalho-diferente', 0, 0], 'cabeçalho mexido');
  guardarRegistros(m); guardarRegistros(m2);
  return 'sem-aba e cabecalho-diferente; chamadas 0';
});

await caso('aba respostas · instalar com uma aba "respostas" de outro cabeçalho: não mexe em nada, nem cria a fila', () => {
  const m = montar({ instalar: false });
  const aba = m.falsos.globais.SpreadsheetApp.getActiveSpreadsheet().insertSheet('respostas');
  aba.escreverAMao(1, 1, 'outra coisa');
  const antes = JSON.stringify([...aba.celulas]);
  const msg = erroDe(() => m.gs.instalar());
  certo(/"respostas" já existe com outro cabeçalho/.test(msg), msg);
  igual([JSON.stringify([...aba.celulas]), m.estado.abas.map(a => a.nome), m.estado.gatilhos.length], [antes, ['respostas'], 0], 'nada mudou');
  guardarRegistros(m);
  return 'nada mudou';
});

await caso('aba respostas · fórmula injetada pelas respostas vira texto, nada vira fórmula', () => {
  const m = montar({ base: [lead(1, { nome: '=1+1', respostas: { ramo: '=IMPORTXML("https://x.teste.invalid";"//a")', origem: ['+1', '@x'], 'valor-medio': '=2', 'pergunta-nova': '-3', numeros: [{ linha: 'Agendados', valor: '=4', unidade: 'nº' }] } })] });
  m.gs.buscarLeadsNovos();
  const aba = abaR(m);
  let formulas = 0;
  for (const [, c] of aba.celulas) if (c.formula) formulas++;
  igual(formulas, 0, 'fórmulas');
  igual([aba.valor(2, CR.nome), aba.valor(2, CR.ramo), aba.valor(2, CR['origem dos leads']), aba.valor(2, CR['valor médio da venda']), aba.valor(2, CR.agendados), aba.valor(2, CR['outras respostas'])],
    ['=1+1', '=IMPORTXML("https://x.teste.invalid";"//a")', '+1; @x', '=2', '=4', 'pergunta-nova: -3'], 'valores como texto');
  guardarRegistros(m);
  return 'fórmulas 0';
});

await caso('aba respostas · muitos leads: 1200 numa rodada, a aba cresce e o texto simples acompanha', () => {
  const m = montar({ base: leads(1, 1200).map(l => ({ ...l, respostas: RESP_CHUTE })) });
  const r = m.gs.buscarLeadsNovos();
  const aba = abaR(m);
  igual([r.acrescentadas, r.respostas_acrescentadas, linhasDeDados(aba)], [1200, 1200, 1200], 'resultado');
  const f = aba.formatos.filter(x => x.coluna === CR.ramo).at(-1);
  igual(f.linha + f.linhas - 1, aba.getMaxRows(), 'formato até a última linha');
  igual(aba.valor(1201, 1), lead(1200).id_pessoa, 'último');
  guardarRegistros(m);
  return 'respostas 1200 em ' + r.voltas + ' voltas';
});

// ························· pedido 27 (v7) ·························
// "Lead real" de mentira: sem as duas marcas do #102 juntas (nome sem TESTE e e-mail fora de
// @teste.invalid), para o caminho dos leads reais. Continua de mentira: domínio .invalid, telefone zerado.
function leadReal(n, extra = {}) {
  return lead(n, { nome: 'Pessoa de mentira ' + n, email: 'pessoa' + n + '@real.invalid', ...extra });
}
// fim de quiz gravado num horário dado (o mesmo no entrou_em e no cursor, como no banco)
const em = (iso) => ({ entrou_em: iso, cursor_gravado_em: iso });
const todosOsAvisos = [];   // os textos de todo aviso, para a conferência do fim (sem dado pessoal)
function guardarAvisos(evolution) { if (evolution) todosOsAvisos.push(...evolution.mensagens.map(x => x.texto)); }
// textos distintos, na ordem (cada texto vai para os dois números)
function textosDoAviso(evolution) {
  const r = [];
  for (const x of evolution.mensagens) if (!r.includes(x.texto)) r.push(x.texto);
  return r;
}
// a fila como ficou na v6: as 20 colunas, sem a 21 (nem o cabeçalho, nem os valores)
function comoNaV6(aba) { for (const k of [...aba.celulas.keys()]) if (k.endsWith(',21')) aba.celulas.delete(k); }
function contar(aba, id) { let n = 0; for (let l = 2; l <= aba.getLastRow(); l++) if (aba.valor(l, 1) === id) n++; return n; }

// A planilha de hoje (05/12/2026), com a v6 e o que se sabe dela:
//   L1 e L2: de antes do corte (03/12 12h40 UTC), na planilha; L2 de antes de 18/11, sem o campo qualificado
//   R2: real, faixa a, depois do corte, entrou pela v6
//   J1 e J2: depois do corte, já nas duas abas, com o id_pessoa na coluna A (faixa c e
//            eliminatório, não qualificados)
//   o cursor da v6 já passou de R1, R3 e T1, que ela pulou como "fora da faixa"
// e o banco com a 007 v2, que manda, depois do cursor:
//   P1: de antes do corte, faixa b (a 007 v2 manda a e b de antes do corte), que não está na planilha:
//       o cursor da recuperação, no corte, não o traz (o resto de antes do corte o banco nem manda)
//   R1 e R3: reais, depois do corte, não qualificados, nunca entraram: são recuperados
//   T1: de teste (#102), depois do corte e antes da recuperação: fica fora
const P27 = {
  L1: lead(101, { ...em('2026-12-03T10:00:00.123456+00:00'), qualificado: true }),
  L2: lead(102, { ...em('2026-12-03T11:00:00.123456+00:00') }),
  P1: leadReal(103, { ...em('2026-12-03T12:39:59.999999+00:00'), lead_score_faixa: 'b', lead_score_nota: 55, qualificado: false }),
  R1: leadReal(104, { ...em('2026-12-03T13:10:00.123456+00:00'), lead_score_faixa: 'c', lead_score_nota: 31, qualificado: false }),
  R2: leadReal(105, { ...em('2026-12-04T09:00:00.123456+00:00'), lead_score_faixa: 'a', lead_score_nota: 92, qualificado: true }),
  J1: leadReal(106, { ...em('2026-12-04T15:00:00.123456+00:00'), lead_score_faixa: 'c', lead_score_nota: 28, qualificado: false }),
  T1: lead(107, { ...em('2026-12-04T18:00:00.123456+00:00'), lead_score_faixa: 'c', lead_score_nota: 25, qualificado: false }),
  J2: leadReal(108, { ...em('2026-12-05T13:00:00.123456+00:00'), lead_score_faixa: 'eliminatorio', lead_score_nota: 60, qualificado: false }),
  R3: leadReal(109, { ...em('2026-12-05T14:00:00.123456+00:00'), lead_score_faixa: 'eliminatorio', lead_score_nota: 70, qualificado: false })
};
const P27_BANCO = Object.values(P27);
function planilhaDeHoje({ evolution = evolutionFalsa(), propriedades = {} } = {}) {
  const ja = [P27.L1, P27.L2, P27.R2, P27.J1, P27.J2];
  const m = montar({ base: ja, evolution: null, propriedades: { GARCOM_URL: URL_GARCOM, CHAVE_PLANILHA: CHAVE, ...propriedades } });
  m.gs.buscarLeadsNovos();                 // as duas abas com as linhas de hoje
  comoNaV6(m.aba());                       // a fila sem a coluna 21, como na v6
  m.estado.propriedades.CURSOR_GRAVADO_EM = '2026-12-05T14:30:00.000000Z';   // a v6 já tinha passado de R1, T1 e R3
  m.estado.propriedades.CURSOR_ID_PESSOA = '00000000-0000-4000-8000-ffffffffffff';
  m.estado.registros.length = 0;
  m.evolution = evolution;
  Object.assign(m.estado.propriedades, AVISO);
  trocarBase(m, P27_BANCO);
  return m;
}

await caso('pedido 27 · instalar numa fila da v6 (20 colunas, com leads): põe "qualificado" na coluna 21 e não mexe nas linhas', () => {
  const m = planilhaDeHoje();
  const aba = m.aba();
  const antes = [2, 3, 4, 5, 6].map(n => aba.linha(n, 20));
  const r = m.gs.instalar();
  igual(r.aba, 'mantida', 'aba');
  igual(aba.linha(1, 21), COLUNAS, 'cabeçalho');
  igual([2, 3, 4, 5, 6].map(n => aba.linha(n, 21)), antes.map(l => [...l, '']), 'linhas iguais, a 21 vazia');
  igual(cursorSalvo(m)[0], '2026-12-05T14:30:00.000000Z', 'cursor não muda');
  certo(!m.estado.propriedades.RECUPERACAO_ATE, 'instalar não faz a recuperação');
  m.gs.instalar();
  igual(aba.linha(1, 22), [...COLUNAS, ''], 'instalar de novo não mexe');
  guardarRegistros(m);
  return 'cabeçalho com 21; linhas 2 a 6 iguais';
});

await caso('pedido 27 · instalar com algo escrito na coluna 21 da fila da v6: para sem mudar nada', () => {
  const m = planilhaDeHoje();
  const aba = m.aba();
  aba.escreverAMao(4, 21, 'nota do SDR');
  const celulas = JSON.stringify([...aba.celulas]);
  const gatilhos = m.estado.gatilhos.length;
  const msg = erroDe(() => m.gs.instalar());
  certo(/coluna U da aba "fila" \(a 21ª\) já tem 1 célula/.test(msg) && /Nada foi mudado/.test(msg), msg);
  igual(JSON.stringify([...aba.celulas]), celulas, 'células');
  igual(m.estado.gatilhos.length, gatilhos, 'gatilhos');
  guardarRegistros(m);
  return 'erro: coluna ocupada; nada mudou';
});

await caso('pedido 27 · entre colar a v7 e rodar atualizarPedido27, o gatilho falha sem chamar o garçom nem mexer no cursor', () => {
  const m = planilhaDeHoje();
  const cursor = cursorSalvo(m);
  const celulas = JSON.stringify([...m.aba().celulas]);
  const msg = erroDe(() => m.gs.buscarLeadsNovos());
  certo(/^Planilha do SDR: /.test(msg), msg);
  igual([m.garcom.pedidos.length, m.evolution.mensagens.length], [0, 0], 'chamadas ao garçom e à Evolution');
  igual(cursorSalvo(m), cursor, 'cursor');
  igual(JSON.stringify([...m.aba().celulas]), celulas, 'células');
  guardarRegistros(m);
  return 'cabecalho-diferente; chamadas 0; nada mudou';
});

await caso('pedido 27 · atualizarPedido27: cabeçalho, qualificado das linhas antigas pela aba respostas, recuperação desde 03/12 12h40 UTC', () => {
  const m = planilhaDeHoje();
  const aba = m.aba();
  // uma linha que o SDR digitou à mão, sem par na aba respostas: o qualificado dela fica vazio
  aba.escreverAMao(7, 1, 'linha-do-sdr');
  const antes = Date.now();
  const r = m.gs.atualizarPedido27();
  igual([r.cabecalho, r.preenchidas, r.recuperacao], ['posto', 4, 'feita, o cursor voltou a 03/12 12h40 UTC'], 'feito');
  igual(r.busca, { situacao: 'ok', acrescentadas: 2, da_recuperacao: 2, repetidas: 3, testes_de_antes: 1, pode_ter_mais: false }, 'busca');
  igual(aba.valor(1, 21), 'qualificado', 'cabeçalho');
  // L1 sim, L2 vazio (sem o campo), R2 sim, J1 e J2 não, a linha do SDR vazia; R1 e R3 (recuperados) não
  igual([2, 3, 4, 5, 6, 7].map(n => aba.valor(n, 21)), ['sim', '', 'sim', 'não', 'não', ''], 'qualificado das linhas antigas');
  igual([8, 9].map(n => aba.valor(n, 1)), [P27.R1.id_pessoa, P27.R3.id_pessoa], 'os recuperados, no fim, na ordem');
  igual([8, 9].map(n => aba.valor(n, 21)), ['não', 'não'], 'qualificado dos recuperados');
  igual(aba.valor(10, 1), '', 'só eles');
  // o primeiro pedido ao garçom: o corte da 007 v2, com o menor id_pessoa possível
  const p = new URLSearchParams(m.garcom.pedidos[0].busca);
  igual([p.get('depois_de_gravado_em'), p.get('depois_de_id_pessoa')], ['2026-12-03T12:40:00Z', '00000000-0000-0000-0000-000000000000'], 'cursor da recuperação');
  // fora: P1 (antes do corte) e T1 (teste, antes da recuperação), nas duas abas
  for (const x of [P27.P1, P27.T1]) igual([contar(aba, x.id_pessoa), contar(abaR(m), x.id_pessoa)], [0, 0], 'fora: ' + x.id_pessoa.slice(-3));
  const ate = Date.parse(m.estado.propriedades.RECUPERACAO_ATE);
  certo(ate >= antes - 1000 && ate <= Date.now() + 1000, 'RECUPERACAO_ATE é a hora em que rodou: ' + m.estado.propriedades.RECUPERACAO_ATE);
  igual(cursorSalvo(m), ['2026-12-05T14:00:00.123456Z', P27.R3.id_pessoa], 'cursor no fim');
  // o aviso: uma mensagem só, com o total, para cada número
  const textos = textosDoAviso(m.evolution);
  igual(textos, ['Qualificado: sim em 0, não em 2\n*2 leads recuperados na planilha do SDR*\nOs que tinham ficado de fora desde 03/12, 9h40 de Brasília.\n\n' + URL_DA_PLANILHA], 'texto do aviso');
  igual(m.evolution.mensagens.map(x => x.numero), NUMEROS_DO_AVISO, 'um por número');
  guardarRegistros(m); guardarAvisos(m.evolution);
  return 'cabeçalho posto; 4 preenchidas; 2 recuperados; 3 repetidos; 1 teste fora; 1 aviso com o total';
});

await caso('pedido 27 · quem já está nas duas abas (id_pessoa na coluna A) não duplica nem gera aviso', () => {
  const m = planilhaDeHoje();
  m.gs.atualizarPedido27();
  // e nem com o cursor perdido, que pede tudo desde o início (sem P1, para o caso olhar só J1 e J2)
  trocarBase(m, P27_BANCO.filter(x => x !== P27.P1));
  delete m.estado.propriedades.CURSOR_GRAVADO_EM;
  delete m.estado.propriedades.CURSOR_ID_PESSOA;
  const r = m.gs.buscarLeadsNovos();
  igual([r.acrescentadas, r.repetidas, r.testes_de_antes], [0, 7, 1], 'segunda busca');
  for (const x of [P27.J1, P27.J2]) {
    igual([contar(m.aba(), x.id_pessoa), contar(abaR(m), x.id_pessoa)], [1, 1], 'uma linha em cada aba: ' + x.id_pessoa.slice(-3));
  }
  const textos = textosDoAviso(m.evolution);
  igual(textos.length, 1, 'só o aviso dos recuperados');
  certo(textos[0].includes('*2 leads recuperados'), 'R1 e R3, não J1 e J2');
  guardarRegistros(m); guardarAvisos(m.evolution);
  return 'J1 e J2: 1 linha em cada aba; nenhum aviso deles';
});

await caso('pedido 27 · rodar atualizarPedido27 de novo: o cursor não volta, nada é reescrito, nenhum aviso', () => {
  const m = planilhaDeHoje();
  m.gs.atualizarPedido27();
  const aba = m.aba();
  aba.escreverAMao(3, 21, 'sim');       // o SDR preencheu a de L2 (estava vazia)
  aba.escreverAMao(4, 21, 'revisar');   // e mudou a de R2
  const ate = m.estado.propriedades.RECUPERACAO_ATE;
  const cursor = cursorSalvo(m);
  const avisos = m.evolution.mensagens.length;
  const pedidos = m.garcom.pedidos.length;
  const r = m.gs.atualizarPedido27();
  igual([r.cabecalho, r.preenchidas, r.recuperacao, r.busca.acrescentadas], ['ja estava', 0, 'ja feita', 0], 'feito');
  igual([aba.valor(3, 21), aba.valor(4, 21)], ['sim', 'revisar'], 'o que o SDR escreveu fica');
  igual(m.estado.propriedades.RECUPERACAO_ATE, ate, 'RECUPERACAO_ATE igual');
  igual(cursorSalvo(m), cursor, 'cursor igual');
  igual(new URLSearchParams(m.garcom.pedidos[pedidos].busca).get('depois_de_id_pessoa'), cursor[1], 'pede depois do cursor salvo');
  igual(m.evolution.mensagens.length, avisos, 'nenhum aviso novo');
  guardarRegistros(m);
  return 'ja estava; 0 preenchidas; ja feita; 0 novas';
});

await caso('pedido 27 · atualizarPedido27 com algo na coluna 21: para sem mudar nada e sem chamar o garçom', () => {
  const m = planilhaDeHoje();
  const aba = m.aba();
  aba.escreverAMao(1, 21, 'faixa');
  aba.escreverAMao(5, 21, 'x');
  const celulas = JSON.stringify([...aba.celulas]);
  const props = JSON.stringify(m.estado.propriedades);
  const msg = erroDe(() => m.gs.atualizarPedido27());
  certo(/já tem 2 célula/.test(msg) && /Nada foi mudado/.test(msg), msg);
  igual(JSON.stringify([...aba.celulas]), celulas, 'células');
  igual(JSON.stringify(m.estado.propriedades), props, 'propriedades (cursor e RECUPERACAO_ATE)');
  igual([m.garcom.pedidos.length, m.evolution.mensagens.length, m.estado.travaPresa], [0, 0, false], 'chamadas e trava');
  guardarRegistros(m);
  return 'erro: coluna ocupada; nada mudou';
});

await caso('pedido 27 · depois da recuperação: lead novo de qualquer faixa entra com aviso um por um; o de teste entra, com [TESTE]', () => {
  const m = planilhaDeHoje();
  m.gs.atualizarPedido27();
  const depois = Date.parse(m.estado.propriedades.RECUPERACAO_ATE);
  const quando = (s) => new Date(depois + s * 1000).toISOString().replace('Z', '123+00:00');
  const N1 = lead(201, { ...em(quando(60)), lead_score_faixa: 'a', lead_score_nota: 96, qualificado: true, utm_content: 'c01-v4',
    respostas: { faturamento: 'R$ 150 mil a R$ 500 mil', 'valor-medio': 'R$ 15.000' } });
  const N2 = leadReal(202, { ...em(quando(120)), lead_score_faixa: 'c', lead_score_nota: 22, qualificado: false,
    respostas: { faturamento: 'Até R$ 50 mil', 'valor-medio': 8000 } });
  const N3 = leadReal(203, { ...em(quando(180)), lead_score_faixa: 'b', lead_score_nota: 50 });   // sem o campo
  const avisos = m.evolution.mensagens.length;
  trocarBase(m, [...P27_BANCO, N1, N2, N3]);
  const r = m.gs.buscarLeadsNovos();
  igual([r.acrescentadas, r.recuperados.length, r.testes_de_antes], [3, 0, 0], 'resultado');
  igual([9, 10, 11].map(n => [m.aba().valor(n, 1), m.aba().valor(n, 21)]), [[N1.id_pessoa, 'sim'], [N2.id_pessoa, 'não'], [N3.id_pessoa, '']], 'linhas novas');
  const novos = m.evolution.mensagens.slice(avisos);
  const textos = [];
  for (const x of novos) if (!textos.includes(x.texto)) textos.push(x.texto);
  igual(novos.length, 6, 'três avisos, cada um para os dois números');
  igual(textos[0], ['Qualificado: sim', '[TESTE] *Caiu um lead na planilha do SDR*', '', 'Lead score: 96 (faixa A)',
    'Faturamento: R$ 150 mil a R$ 500 mil', 'Ticket médio: R$ 15.000', 'Anúncio: c01-v4', '', URL_DA_PLANILHA].join('\n'), 'aviso do lead de teste');
  igual(textos[1], ['Qualificado: não', '*Caiu um lead na planilha do SDR*', '', 'Lead score: 22 (faixa C)',
    'Faturamento: Até R$ 50 mil', 'Ticket médio: R$ 8.000', '', URL_DA_PLANILHA].join('\n'), 'aviso do não qualificado');
  igual(textos[2].split('\n')[0], 'Qualificado: não informado', 'sem o campo');
  guardarRegistros(m); guardarAvisos(m.evolution);
  return 'linhas 3; avisos com Qualificado: sim, não e não informado na primeira linha';
});

// ························· aviso no WhatsApp (v6, com a primeira linha da v7) ·························
await caso('aviso · o envio: Evolution, instância soulstory-raiox, chave no cabeçalho apikey, um por número, pausa entre envios', () => {
  const evolution = evolutionFalsa();
  const m = montar({ base: [lead(1, { qualificado: true })], evolution, propriedades: { GARCOM_URL: URL_GARCOM, CHAVE_PLANILHA: CHAVE, ...AVISO } });
  m.gs.buscarLeadsNovos();
  igual(evolution.mensagens.map(x => [x.url, x.metodo, x.apikey, x.numero]), NUMEROS_DO_AVISO.map(n =>
    [URL_EVOLUTION + '/message/sendText/soulstory-raiox', 'post', CHAVE_EVOLUTION, n]), 'envios');
  igual(m.estado.pausas, [1500, 1500], 'pausas');
  certo(m.estado.registros.some(t => t === 'Planilha do SDR · aviso: 2 envio(s), 0 falha(s)' || /aviso: 2 envio\(s\), 0 falha\(s\)/.test(t)), 'registro do aviso');
  guardarRegistros(m); guardarAvisos(evolution);
  return 'envios 2; pausas 2';
});

await caso('aviso · mais de 5 leads novos numa rodada: uma mensagem só, com a contagem do qualificado na primeira linha', () => {
  const evolution = evolutionFalsa();
  const base = leads(1, 7).map((l, i) => ({ ...l, qualificado: i < 3 }));
  base[6] = { ...base[6], qualificado: undefined };
  const m = montar({ base, evolution, propriedades: { GARCOM_URL: URL_GARCOM, CHAVE_PLANILHA: CHAVE, ...AVISO } });
  m.gs.buscarLeadsNovos();
  igual(textosDoAviso(evolution), ['Qualificado: sim em 3, não em 3\n*7 leads novos na planilha do SDR*\n\n' + URL_DA_PLANILHA], 'texto');
  igual(evolution.mensagens.length, 2, 'um por número');
  guardarRegistros(m); guardarAvisos(evolution);
  return '1 mensagem para 7 leads';
});

await caso('aviso · sem EVOLUTION_KEY ou sem AVISO_NUMEROS: a busca segue e nada vai para a Evolution', () => {
  for (const props of [{ AVISO_NUMEROS: AVISO.AVISO_NUMEROS }, { EVOLUTION_KEY: CHAVE_EVOLUTION }, { EVOLUTION_KEY: CHAVE_EVOLUTION, AVISO_NUMEROS: 'abc, 12' }]) {
    const evolution = evolutionFalsa();
    const m = montar({ evolution, propriedades: { GARCOM_URL: URL_GARCOM, CHAVE_PLANILHA: CHAVE, ...props } });
    const r = m.gs.buscarLeadsNovos();
    igual([r.situacao, r.acrescentadas, evolution.mensagens.length], ['ok', 3, 0], 'resultado');
    certo(m.estado.registros.some(t => /aviso: sem EVOLUTION_KEY ou AVISO_NUMEROS; 3 lead\(s\) sem aviso/.test(t)), 'registro');
    guardarRegistros(m);
  }
  return '3 jeitos; linhas 3; envios 0';
});

await caso('aviso · Evolution fora (500 ou rede): a busca não cai, as linhas e o cursor ficam', () => {
  for (const codigo of [500, 'rede']) {
    const evolution = evolutionFalsa({ codigo });
    const m = montar({ evolution, propriedades: { GARCOM_URL: URL_GARCOM, CHAVE_PLANILHA: CHAVE, ...AVISO } });
    const r = m.gs.buscarLeadsNovos();
    igual([r.situacao, r.acrescentadas, linhasDeDados(m.aba()), cursorSalvo(m)[1]], ['ok', 3, 3, lead(3).id_pessoa], 'busca com ' + codigo);
    certo(m.estado.registros.some(t => /aviso: 0 envio\(s\), 6 falha\(s\)/.test(t)), 'registro das falhas com ' + codigo);
    guardarRegistros(m);
  }
  return '500 e rede; linhas 3; 6 falhas no registro';
});

await caso('aviso · nenhum lead novo: nada vai para a Evolution', () => {
  const evolution = evolutionFalsa();
  const m = montar({ evolution, propriedades: { GARCOM_URL: URL_GARCOM, CHAVE_PLANILHA: CHAVE, ...AVISO } });
  m.gs.buscarLeadsNovos();
  const n = evolution.mensagens.length;
  m.gs.buscarLeadsNovos();
  igual(evolution.mensagens.length, n, 'segunda busca sem envio');
  guardarRegistros(m);
  return 'segunda busca: envios 0';
});

await caso('aviso · testarAvisoWhatsapp(): o exemplo, com "Qualificado: sim" na primeira linha e [TESTE], sem mexer na planilha', () => {
  const evolution = evolutionFalsa();
  const m = montar({ evolution, propriedades: { GARCOM_URL: URL_GARCOM, CHAVE_PLANILHA: CHAVE, ...AVISO } });
  const celulas = JSON.stringify([...m.aba().celulas]);
  m.gs.testarAvisoWhatsapp();
  const textos = textosDoAviso(evolution);
  igual(textos.length, 1, 'um texto');
  igual(textos[0].split('\n').slice(0, 2), ['Qualificado: sim', '[TESTE] *Caiu um lead na planilha do SDR*'], 'primeiras linhas');
  igual(JSON.stringify([...m.aba().celulas]), celulas, 'planilha igual');
  igual(m.garcom.pedidos.length, 0, 'garçom não chamado');
  guardarRegistros(m); guardarAvisos(evolution);
  return 'exemplo enviado aos 2 números';
});

await caso('aviso · nenhum nome, telefone, e-mail, empresa ou id_pessoa nos textos do aviso', () => {
  const proibidos = ['TESTE Pessoa', 'Pessoa de mentira', 'TESTE Empresa', '@', '+55', '00000-', '00000000-0000-4000'];
  certo(todosOsAvisos.length >= 10, 'poucos avisos capturados: ' + todosOsAvisos.length);
  for (const t of todosOsAvisos) for (const p of proibidos) if (t.includes(p)) throw new Error('achado no aviso: ' + JSON.stringify(t).slice(0, 80));
  return 'avisos ' + todosOsAvisos.length + ', nenhum achado';
});

// ························· registro sem dado pessoal ·························
await caso('nenhum dado pessoal, cursor, endereço ou chave no registro nem nas mensagens de erro', () => {
  const proibidos = [CHAVE, CHAVE_ERRADA, CHAVE_EVOLUTION, 'teste.invalid', 'real.invalid', 'garcom.teste', '127.0.0.1', 'TESTE',
    'Pessoa de mentira', '+55', '00000-', '00000000-0000-4000', '2026-11-08T', '2026-12-0', '5511900000001', '14070000002',
    'soulstory', '@'];
  const textos = [...todosOsRegistros, ...todosOsErros];
  certo(todosOsRegistros.length > 50, 'poucos registros capturados: ' + todosOsRegistros.length);
  for (const t of textos) for (const p of proibidos) if (t.includes(p)) throw new Error('achado no registro: ' + JSON.stringify(t).slice(0, 80));
  return 'registros ' + todosOsRegistros.length + ', mensagens de erro ' + todosOsErros.length + ', nenhum achado';
});

// ························· saída ·························
let ok = 0;
for (const r of resultados) {
  if (r.ok) ok++;
  console.log((r.ok ? 'OK    ' : 'FALHOU') + ' · ' + r.nome + (r.detalhe ? ' (' + r.detalhe + ')' : ''));
}
console.log('\n' + ok + ' de ' + resultados.length + ' casos passaram.');
process.exit(ok === resultados.length ? 0 : 1);
