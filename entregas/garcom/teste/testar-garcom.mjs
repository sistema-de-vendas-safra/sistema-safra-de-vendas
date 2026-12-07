// Teste local do garçom v9 · não toca nenhum serviço real
// Rodar da raiz do repositório:  node entregas/garcom/teste/testar-garcom.mjs
//
// Importa o handler de entregas/garcom/garcom.mjs e o chama nas quatro partes do Worker:
//   · porta pública POST /api/fim-quiz, com o pacote do exemplo do README do quiz-01
//     (entregas/quizzes/quiz-01/pagina/README.md, "pacote do exemplo") e casos inválidos;
//   · porta pública POST /api/evento (v4), com a visita, o início do quiz e o clique no fim do
//     quiz no formato da planta (dados/planta/planta.md v4) e casos inválidos;
//   · porta privada GET /api/planilha/leads-novos, com chave, cursor e limite;
//   · arquivos do protótipo, com um ASSETS falso;
//   · endereço antigo e caminho novo (v5; decisão #120): no endereço antigo, a página leva (302) ao
//     novo, com /quiz virando /analise e a consulta inteira; no novo, /quiz leva a /analise/; as rotas
//     /api/ nunca são redirecionadas; sem a variável do endereço antigo, nada muda de endereço.
// O fetch é falso: só registra o que seria chamado e nunca sai da máquina.
// Os valores do env são de mentira e não apontam para lugar nenhum (domínio .invalid).
// Leads de teste com nome começando por TESTE e e-mail @teste.invalid (decisão #102).
// v7 (pedido 24): a proteção do fim do quiz (o bloco protecao: armadilha e tempo mínimo), o limite de pedidos por IP
// (limitadores falsos no env) e a contagem das recusas (registrar_recusa, conferida à parte das gravações), seção 26.
// v8 (pedido 25): a porta da medição do quiz, POST /api/medicao (a etapa vista, a barreira do contato e a escolha nos
// cookies), seção 29. A lista das etapas é lida da migração 006, para o garçom e o banco nunca divergirem.
// v9 (pedido 30, #140): a marca do clique na visita, seção 30. A chave da marca é sorteada a cada rodada, aqui na
// memória (randomBytes), e nunca é escrita em arquivo; a marca esperada é refeita à parte, com o createHmac do Node.

import { readFileSync } from 'node:fs';
import { randomBytes, createHmac } from 'node:crypto';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';
import garcom, { comCharset, caminhoNovo, contarRecusa, conferirMedicao, sanearMedicao } from '../garcom.mjs';

const aqui = dirname(fileURLToPath(import.meta.url));
const raiz = join(aqui, '..', '..', '..');

// ··· Pacote do exemplo, lido do README do quiz-01 (dados fictícios), marcado como teste (#102) ···
const readmeQuiz = readFileSync(join(raiz, 'entregas/quizzes/quiz-01/pagina/README.md'), 'utf8');
const linha = readmeQuiz.split('\n').find(l => l.trim().startsWith('pacote do exemplo:'));
const PACOTE_EXEMPLO = JSON.parse(linha.slice(linha.indexOf('{')));
// o exemplo do README já vem marcado como teste (22.9); v3 tirou a troca que o teste fazia (23.4)
if (!PACOTE_EXEMPLO.pessoa.nome.startsWith('TESTE ') || !PACOTE_EXEMPLO.pessoa.email.endsWith('@teste.invalid')) throw new Error('o exemplo do README do quiz não está marcado como teste (#102)');
// v7 (pedido 24; corrigido nas respostas do Otávio, 25/11/2026): o pacote do README é o de um teste de antes da página v14 e não
// traz o bloco protecao, que a página manda desde a v14; sem ele, o garçom v7 recusa o exemplo (protecao-faltando) e o teste parava
// logo no começo. O teste põe o bloco como uma pessoa o mandaria: armadilha vazia e 312 segundos entre abrir a página e mandar.
if (!PACOTE_EXEMPLO.protecao) PACOTE_EXEMPLO.protecao = { armadilha: '', duracao_s: 312 };
const copia = () => structuredClone(PACOTE_EXEMPLO);

// ··· Ambiente de mentira ···
const ORIGEM = 'https://prototipo.exemplo.invalid';
const PUBLICAVEL = 'chave-publicavel-de-mentira';
const SECRETA = 'chave-secreta-de-mentira';
const CHAVE_PLANILHA = 'chave-da-planilha-de-mentira-com-mais-de-32-letras';
const ENV = {
  SUPABASE_URL: 'https://banco.exemplo.invalid',
  SUPABASE_CHAVE_PUBLICAVEL: PUBLICAVEL,
  SUPABASE_CHAVE_SECRETA: SECRETA,
  CHAVE_PLANILHA,
  ORIGEM_PERMITIDA: ORIGEM
};

// ··· Leads de mentira que o banco falso devolve à porta privada (#102) ···
const LEADS_FALSOS = [
  { id_pessoa: '11111111-1111-4111-8111-111111111111', nome: 'TESTE Ana', telefone: '+55 (00) 90000-0001', email: 'ana@teste.invalid',
    empresa: '', consentimento_whatsapp: 'sim', consentimento_email: 'sim', lead_score_faixa: 'a', lead_score_nota: 96,
    respostas_a_confirmar: null, entrou_em: '2026-11-08T12:00:00.123456+00:00', tentativas_feitas: 0,
    estagio: null, estado: null, data_volta: null, cursor_gravado_em: '2026-11-08T12:00:00.123456+00:00' },
  { id_pessoa: '22222222-2222-4222-8222-222222222222', nome: 'TESTE Bruno', telefone: '+55 (00) 90000-0002', email: 'bruno@teste.invalid',
    empresa: 'TESTE Empresa', consentimento_whatsapp: 'sim', consentimento_email: 'nao', lead_score_faixa: 'b', lead_score_nota: 70,
    respostas_a_confirmar: { 'valor-medio': 'x', vendedores: 'y' }, entrou_em: '2026-11-08T12:00:00.654321+00:00', tentativas_feitas: 0,
    estagio: null, estado: null, data_volta: null, cursor_gravado_em: '2026-11-08T12:00:00.654321+00:00' }
];

// ··· Fetch falso: registra e responde como o banco responderia ···
let chamadas = [];
let todasAsChamadas = [];
// v7: as chamadas à contagem das recusas (registrar_recusa) ficam à parte: não são gravação de lead nem de evento
let recusasContadas = [];
let todasAsRecusas = [];
let respostaDoBanco = { status: 204 };
globalThis.fetch = async (endereco, opcoes) => {
  if (!String(endereco).startsWith(ENV.SUPABASE_URL)) throw new Error('teste tentou sair para fora: ' + endereco);
  const c = { endereco: String(endereco), funcao: String(endereco).split('/rpc/')[1], metodo: opcoes.method, cabecalhos: { ...opcoes.headers }, corpo: JSON.parse(opcoes.body) };
  if (c.funcao === 'registrar_recusa') { recusasContadas.push(c); todasAsRecusas.push(c); }
  else { chamadas.push(c); todasAsChamadas.push(c); }
  if (respostaDoBanco.falha) throw new Error('banco fora do ar (simulado)');
  if (respostaDoBanco.corpo !== undefined) {
    return new Response(typeof respostaDoBanco.corpo === 'string' ? respostaDoBanco.corpo : JSON.stringify(respostaDoBanco.corpo),
      { status: respostaDoBanco.status, headers: { 'Content-Type': 'application/json' } });
  }
  return new Response(respostaDoBanco.status === 204 ? null : '{"code":"23503","message":"detalhe interno do banco"}', { status: respostaDoBanco.status });
};

// ··· ASSETS falso: responde como o binding de arquivos da Cloudflare ···
let pedidosAosArquivos = [];
const ASSETS = {
  async fetch(req) {
    pedidosAosArquivos.push(new URL(req.url).pathname);
    return new Response('<!doctype html><title>pagina de mentira</title>', { status: 200, headers: { 'Content-Type': 'text/html; charset=utf-8', ETag: '"mentira"' } });
  }
};

// Silencia o registro do garçom no console, mas guarda para conferir que não leva dado pessoal
const registros = [];
const logOriginal = console.log;
console.log = (...a) => registros.push(a.join(' '));

function pedido({ metodo = 'POST', origem = ORIGEM, corpo, tipo = 'application/json', caminho = '/api/fim-quiz' } = {}) {
  const cabecalhos = {};
  if (origem) cabecalhos.Origin = origem;
  if (tipo) cabecalhos['Content-Type'] = tipo;
  const init = { method: metodo, headers: cabecalhos };
  if (corpo !== undefined) init.body = typeof corpo === 'string' ? corpo : JSON.stringify(corpo);
  return new Request(ORIGEM + caminho, init);
}
function pedidoPlanilha({ chave = CHAVE_PLANILHA, busca = '', metodo = 'GET' } = {}) {
  const cabecalhos = {};
  if (chave !== null) cabecalhos['X-Chave-Planilha'] = chave;
  return new Request(ORIGEM + '/api/planilha/leads-novos' + busca, { method: metodo, headers: cabecalhos });
}

const resultados = [];
const marcar = (ok, texto) => resultados.push({ ok, linha: (ok ? 'OK    ' : 'FALHOU') + ' · ' + texto });
const semNoindex = [];
const comCors = [];
const VAZAMENTO = /supabase|exemplo\.invalid|23503|detalhe interno|de-mentira|teste\.invalid|TESTE/i;

// Chama o Worker e confere status, número de chamadas ao banco, noindex e que a resposta não vaza nada.
// Devolve { r, texto, chamadas }.
async function caso(nome, req, esperado, chamadasEsperadas, { env = ENV, podeTerLeads = false } = {}) {
  chamadas = [];
  recusasContadas = [];
  const r = await garcom.fetch(req, env);
  const texto = await r.text();
  const noindex = r.headers.get('X-Robots-Tag') === 'noindex';
  if (!noindex) semNoindex.push(nome);
  // v4: nenhuma resposta do garçom leva cabeçalho de CORS (22.2)
  if ([...r.headers.keys()].some(k => k.toLowerCase().startsWith('access-control-'))) comCors.push(nome);
  // resposta com leads pode ter dado de teste; nunca segredo nem detalhe interno do banco
  const vazou = podeTerLeads
    ? /de-mentira|23503|detalhe interno|banco\.exemplo/.test(texto)
    : VAZAMENTO.test(texto);
  const ok = r.status === esperado && chamadas.length === chamadasEsperadas && noindex && !vazou;
  const mostrar = podeTerLeads ? '(com leads)' : texto;
  marcar(ok, nome + ' (status ' + r.status + ', chamadas ao banco ' + chamadas.length + (mostrar ? ', resposta ' + mostrar : '') + ')');
  return { r, texto, chamadas: chamadas.slice() };
}

// v7: um início do quiz no formato da planta, com campos a mais quando pedido
const ev26 = (extra = {}) => ({ evento: { tipo: 'inicio_quiz', funil: 'funil-01', entrega: 'quiz-01', versao_entrega: 2, utm_source: 'meta-ads',
  utm_campaign: 'funil-01', id_sessao: 'sessao-teste-v7', ocorrido_em: new Date().toISOString(), ...extra } });

// ════════ Porta pública: POST /api/fim-quiz (todos os casos da v1) ════════

// 1. Pacote do exemplo: aceito e gravado uma vez
const { chamadas: g } = await caso('pacote do exemplo do quiz-01', pedido({ corpo: copia() }), 201, 1);
const gravacaoExemplo = g[0];

// 2. Inválidos: recusados, nada gravado
{ const p = copia(); p.pessoa.consentimento_whatsapp = 'nao'; p.pessoa.consentimento_email = 'nao';
  await caso('sem consentimento (nenhum canal aceito)', pedido({ corpo: p }), 422, 0); }
{ const p = copia(); p.pessoa.consentimento_texto = '';
  await caso('consentimento sem texto', pedido({ corpo: p }), 422, 0); }
{ const p = copia(); delete p.pessoa.consentimento_em;
  await caso('consentimento sem data', pedido({ corpo: p }), 422, 0); }
{ const p = copia(); delete p.evento.funil;
  await caso('etiqueta faltando (funil)', pedido({ corpo: p }), 422, 0); }
{ const p = copia(); delete p.evento.versao_entrega;
  await caso('etiqueta faltando (versao_entrega)', pedido({ corpo: p }), 422, 0); }
{ const p = copia(); delete p.evento.utm_campaign;
  await caso('etiqueta faltando (utm_campaign)', pedido({ corpo: p }), 422, 0); }
{ const p = copia(); p.evento.utm_source = 7;
  await caso('utm_source que não é texto', pedido({ corpo: p }), 422, 0); }
{ const p = copia(); p.evento.funil = 'funil-99';
  await caso('funil fora da lista', pedido({ corpo: p }), 422, 0); }
// v4: o clique no fim do quiz foi ligado, mas só pela porta /api/evento; aqui continua recusado
{ const p = copia(); p.evento.tipo = 'interesse_pos_relatorio';
  await caso('clique no fim do quiz pela porta do fim do quiz (interesse_pos_relatorio; vai por /api/evento)', pedido({ corpo: p }), 422, 0); }
{ const p = copia(); p.evento.tipo = 'visita';
  await caso('visita pela porta do fim do quiz (vai por /api/evento)', pedido({ corpo: p }), 422, 0); }
{ const p = copia(); p.evento.lead_score_faixa = 'z';
  await caso('faixa fora da lista', pedido({ corpo: p }), 422, 0); }
{ const p = copia(); p.pessoa.cpf = '000';
  await caso('campo que a planta não tem (cpf)', pedido({ corpo: p }), 422, 0); }
// novo na v2: a mesma regra do banco v2, de 8 a 15 dígitos no telefone
{ const p = copia(); p.pessoa.telefone = '+55 (00) 9-00';
  await caso('telefone com menos de 8 dígitos', pedido({ corpo: p }), 422, 0); }
{ const p = copia(); p.pessoa.telefone = '+55 00 90000 0000 0000';
  await caso('telefone com mais de 15 dígitos', pedido({ corpo: p }), 422, 0); }
{ const p = copia(); p.pessoa.telefone = '+() -- -- () --';
  await caso('telefone só com sinais', pedido({ corpo: p }), 422, 0); }
{ const p = copia(); p.pessoa.telefone = '+5500900000';
  await caso('telefone com 10 dígitos', pedido({ corpo: p }), 201, 1); }

// 2b. Utm fora da lista: o pacote entra e a utm é gravada vazia (planta, 5.5; 18.7)
async function utmVazia(nome, mexer, parte, campo) {
  const p = copia(); mexer(p);
  const antes = registros.length;
  const { chamadas: gv } = await caso(nome, pedido({ corpo: p }), 201, 1);
  const gravado = gv[0] && gv[0].corpo.pacote[parte][campo];
  const anotado = registros.slice(antes).some(r => r.includes('utm-fora-da-lista') && r.includes(campo));
  marcar(gravado === '' && anotado, nome + ': gravada vazia e anotada no registro do garçom');
}
await utmVazia('utm_source fora da lista (tiktok)', p => { p.evento.utm_source = 'tiktok'; }, 'evento', 'utm_source');
// v6 (#121): meta-ads saiu da reserva e é gravada como veio
{ const p = copia(); p.evento.utm_source = 'meta-ads'; p.pessoa.primeira_utm_source = 'meta-ads';
  const { chamadas: gm } = await caso('utm_source meta-ads (fora da reserva desde a v6)', pedido({ corpo: p }), 201, 1);
  marcar(gm[0] && gm[0].corpo.pacote.evento.utm_source === 'meta-ads' && gm[0].corpo.pacote.pessoa.primeira_utm_source === 'meta-ads',
    'meta-ads: gravada como veio, no evento e na pessoa'); }

// 2c. v6 (#121): os campos opcionais do fim do quiz. O pacote de antes continua passando igual
//     (o caso 1, o do exemplo, não tem nenhum deles); os campos novos são saneados e nunca recusam.
{
  const ID_L = 'lead-1763500000000-abc123', ID_Q = 'qualificado-1763500000000-abc123';
  const novo = (extra) => { const p = copia(); Object.assign(p.evento, extra); return p; };
  const gravadoCom = async (nome, extra) => {
    const antes = registros.length;
    const { chamadas: gv } = await caso(nome, pedido({ corpo: novo(extra) }), 201, 1);
    return { e: gv[0] && gv[0].corpo.pacote.evento, registro: registros.slice(antes).join(' | ') };
  };
  marcar(!['utm_medium', 'fbclid', 'id_lead', 'qualificado'].some(k => k in gravacaoExemplo.corpo.pacote.evento),
    'pacote de antes (sem os campos novos): vai ao banco sem eles, como antes');

  let r = await gravadoCom('pacote novo qualificado, completo', { utm_source: 'meta-ads', utm_medium: 'cpc', utm_content: 'teste',
    utm_term: '', fbclid: 'IwAR0abc_DEF-123', id_lead: ID_L, id_qualificado: ID_Q, qualificado: true });
  marcar(r.e && r.e.utm_medium === 'cpc' && r.e.utm_content === 'teste' && r.e.utm_term === '' && r.e.fbclid === 'IwAR0abc_DEF-123' &&
      r.e.id_lead === ID_L && r.e.id_qualificado === ID_Q && r.e.qualificado === true && !r.registro.includes('saneado'),
    'qualificado: os campos vão ao banco como vieram, sem nada saneado');

  r = await gravadoCom('pacote novo não qualificado', { id_lead: ID_L, qualificado: false, id_qualificado: '' });
  marcar(r.e && r.e.id_lead === ID_L && r.e.qualificado === false && !('id_qualificado' in r.e),
    'não qualificado: id_qualificado vazio sai do pacote; id_lead e qualificado = false vão');

  r = await gravadoCom('utm de texto livre com maiúsculas e espaços nas pontas', { utm_medium: ' CPC ', utm_content: 'Anuncio_01', utm_term: 'Termo-A' });
  marcar(r.e && r.e.utm_medium === 'cpc' && r.e.utm_content === 'anuncio_01' && r.e.utm_term === 'termo-a',
    'utm de texto livre: vai em minúsculas e sem espaço nas pontas');

  r = await gravadoCom('utm de texto livre fora do formato', { utm_medium: 'com espaço', utm_content: 'x'.repeat(101), utm_term: 7 });
  marcar(r.e && r.e.utm_medium === '' && r.e.utm_content === '' && r.e.utm_term === '' && /saneado: utm_medium, utm_content, utm_term/.test(r.registro) &&
      !r.registro.includes('com espaço'),
    'utm de texto livre fora do formato: vazia, e o registro anota só os nomes, nunca o valor');

  r = await gravadoCom('fbclid fora do formato', { fbclid: 'abc def<script>' });
  marcar(r.e && r.e.fbclid === '' && r.registro.includes('saneado: fbclid'), 'fbclid fora do formato: vazio');

  r = await gravadoCom('fbp e fbc', { fbp: 'fb.1.1596403881668.1116446470', fbc: 'qualquer-coisa' });
  marcar(r.e && r.e.fbp === 'fb.1.1596403881668.1116446470' && !('fbc' in r.e) && r.registro.includes('saneado: fbc'),
    'fbp no formato vai; fbc fora do formato sai do pacote');

  for (const [nome, extra] of [
    ['id_lead fora do formato', { id_lead: 'lead-x', qualificado: false }],
    ['qualificado verdadeiro sem id_qualificado', { id_lead: ID_L, qualificado: true }],
    ['id_qualificado com qualificado falso', { id_lead: ID_L, id_qualificado: ID_Q, qualificado: false }],
    ['qualificado que não é verdadeiro nem falso', { id_lead: ID_L, qualificado: 'sim' }],
    ['id_qualificado sem id_lead', { id_qualificado: ID_Q, qualificado: true }]
  ]) {
    r = await gravadoCom('ids incoerentes: ' + nome, extra);
    marcar(r.e && !('id_lead' in r.e) && !('id_qualificado' in r.e) && !('qualificado' in r.e) && r.registro.includes('saneado'),
      'ids incoerentes (' + nome + '): os três saem, e o lead é gravado sem eles');
  }

  // a visita, o início do quiz e o clique continuam sem os campos do fim do quiz
  const ev = { evento: { tipo: 'inicio_quiz', funil: 'funil-01', entrega: 'quiz-01', versao_entrega: 2, utm_source: 'meta-ads',
    utm_campaign: 'funil-01', id_sessao: 'sessao-teste-v6', ocorrido_em: new Date().toISOString() } };
  await caso('início do quiz com utm_source meta-ads (v6)', pedido({ corpo: ev, caminho: '/api/evento' }), 201, 1);
  await caso('início do quiz com id_lead: campo desconhecido nessa porta', pedido({ corpo: { evento: { ...ev.evento, id_lead: ID_L } }, caminho: '/api/evento' }), 422, 0);
  // v7 (pedido 24): utm_medium, utm_content e utm_term passam a valer em /api/evento (seção 26); o fbclid continua de fora
  await caso('início do quiz com fbclid: campo desconhecido nessa porta (v7)', pedido({ corpo: { evento: { ...ev.evento, fbclid: 'IwAR0abc' } }, caminho: '/api/evento' }), 422, 0);
}
await utmVazia('primeira_utm_campaign fora da lista', p => { p.pessoa.primeira_utm_campaign = 'outra-campanha'; }, 'pessoa', 'primeira_utm_campaign');

// 3. Portaria: método, origem, tipo do corpo, tamanho, JSON
await caso('método GET', pedido({ metodo: 'GET', tipo: null }), 405, 0);
await caso('outra origem', pedido({ origem: 'https://outro.exemplo.invalid', corpo: copia() }), 403, 0);
await caso('sem origem', pedido({ origem: null, corpo: copia() }), 403, 0);
// v4 (22.2): o pré-voo saiu. Até a v3, OPTIONS da própria origem dava 204 com
// Access-Control-Allow-Origin; agora cai na conferência de método, como qualquer outro, e dá 405.
{ const { r } = await caso('pré-voo do navegador (OPTIONS): não é mais atendido', pedido({ metodo: 'OPTIONS', tipo: null }), 405, 0);
  marcar(r.headers.get('Allow') === 'POST' && r.headers.get('Access-Control-Allow-Origin') === null && r.headers.get('Access-Control-Allow-Methods') === null,
    'OPTIONS: 405 com Allow: POST e sem nenhum cabeçalho de CORS'); }
await caso('pré-voo de outra origem (OPTIONS)', pedido({ metodo: 'OPTIONS', tipo: null, origem: 'https://outro.exemplo.invalid' }), 403, 0);
await caso('corpo que não é JSON declarado', pedido({ corpo: 'a=1', tipo: 'text/plain' }), 415, 0);
await caso('JSON quebrado', pedido({ corpo: '{"pessoa":' }), 400, 0);
{ const p = copia(); p.evento.respostas.extra = 'x'.repeat(20000);
  await caso('pacote grande demais', pedido({ corpo: p }), 413, 0); }
// novo na v2: corpo grande sem Content-Length, mandado em partes; a leitura para ao passar de 16 KB
{ let partesLidas = 0;
  const parte = new TextEncoder().encode('x'.repeat(4096));
  const fluxo = new ReadableStream({ pull(c) { partesLidas++; if (partesLidas > 100) c.close(); else c.enqueue(parte); } });
  const req = new Request(ORIGEM + '/api/fim-quiz', { method: 'POST', headers: { Origin: ORIGEM, 'Content-Type': 'application/json' }, body: fluxo, duplex: 'half' });
  await caso('corpo grande sem Content-Length (em partes)', req, 413, 0);
  marcar(partesLidas <= 7, 'corpo grande sem Content-Length: a leitura parou logo depois de 16 KB (' + partesLidas + ' partes de 4 KB lidas, de 100)'); }
await caso('Content-Type application/jsonx', pedido({ corpo: copia(), tipo: 'application/jsonx' }), 415, 0);
await caso('Content-Type application/json; charset=utf-8', pedido({ corpo: copia(), tipo: 'application/json; charset=utf-8' }), 201, 1);
await caso('Content-Type em maiúsculas com espaço (APPLICATION/JSON ;charset=utf-8)', pedido({ corpo: copia(), tipo: 'APPLICATION/JSON ;charset=utf-8' }), 201, 1);
await caso('ORIGEM_PERMITIDA com barra no fim: a barra é ignorada', pedido({ corpo: copia() }), 201, 1, { env: { ...ENV, ORIGEM_PERMITIDA: ORIGEM + '/' } });
await caso('Origin com barra no fim não é a mesma origem', pedido({ origem: ORIGEM + '/', corpo: copia() }), 403, 0);

// 4. Banco: recusa e falha não vazam detalhe
respostaDoBanco = { status: 409 };
await caso('banco recusa (entrega fora do catálogo, simulado)', pedido({ corpo: copia() }), 422, 1);
respostaDoBanco = { status: 401 };
await caso('banco recusa a chave (simulado)', pedido({ corpo: copia() }), 502, 1);
respostaDoBanco = { falha: true };
await caso('banco fora do ar (simulado)', pedido({ corpo: copia() }), 502, 1);
respostaDoBanco = { status: 204 };
await caso('cofre vazio (sem SUPABASE_CHAVE_PUBLICAVEL)', pedido({ corpo: copia() }), 503, 0, { env: { ...ENV, SUPABASE_CHAVE_PUBLICAVEL: '' } });
await caso('cofre sem a publicável e com a secreta: não usa a secreta', pedido({ corpo: copia() }), 503, 0, { env: { ...ENV, SUPABASE_CHAVE_PUBLICAVEL: undefined } });
await caso('sem ORIGEM_PERMITIDA', pedido({ corpo: copia() }), 503, 0, { env: { ...ENV, ORIGEM_PERMITIDA: '' } });

// 5. Chave usada na porta pública: a publicável, só no apikey (não é JWT), nunca a secreta
{ const h = gravacaoExemplo.cabecalhos;
  marcar(gravacaoExemplo.funcao === 'registrar_fim_quiz' && h.apikey === PUBLICAVEL && !('Authorization' in h),
    'porta pública chama registrar_fim_quiz com a chave publicável, só no apikey'); }
{ const publicas = todasAsChamadas.filter(c => c.funcao === 'registrar_fim_quiz');
  const usouSecreta = publicas.some(c => Object.values(c.cabecalhos).some(v => String(v).includes(SECRETA)));
  marcar(publicas.length > 0 && !usouSecreta, 'porta pública nunca usou a chave secreta (' + publicas.length + ' gravações conferidas)'); }
{ chamadas = [];
  const jwtDeMentira = 'mentira.de.jwt';
  await garcom.fetch(pedido({ corpo: copia() }), { ...ENV, SUPABASE_CHAVE_PUBLICAVEL: jwtDeMentira });
  const h = chamadas[0] && chamadas[0].cabecalhos;
  marcar(!!h && h.apikey === jwtDeMentira && h.Authorization === 'Bearer ' + jwtDeMentira, 'chave antiga em formato JWT (mentira) vai também no Authorization, como na v1'); }

// ════════ Porta pública: POST /api/evento (v4) ════════
// Visita, início do quiz e clique no fim do quiz, no formato da planta v4 e de registrar_evento
// (dados/banco/migracoes/001-v3.sql). Sem pessoa e sem aceite. Sessão de teste fictícia.

const EVENTOS = {
  visita: { evento: { tipo: 'visita', funil: 'funil-01', entrega: 'landing-page-01', versao_entrega: 1,
    utm_source: 'bio', utm_campaign: 'funil-01', id_sessao: 'sessao-teste-0001', ocorrido_em: '2026-11-09T12:00:00Z' } },
  inicio_quiz: { evento: { tipo: 'inicio_quiz', funil: 'funil-01', entrega: 'quiz-01', versao_entrega: 1,
    utm_source: 'bio', utm_campaign: 'funil-01', id_sessao: 'sessao-teste-0001', ocorrido_em: '2026-11-09T12:01:00.123Z' } },
  interesse_pos_relatorio: { evento: { tipo: 'interesse_pos_relatorio', funil: 'funil-01', entrega: 'quiz-01', versao_entrega: 1,
    utm_source: 'bio', utm_campaign: 'funil-01', id_sessao: 'sessao-teste-0001', ocorrido_em: '2026-11-09T12:09:00-03:00',
    clique_fim_quiz: 'quero-conversa' } }
};
const evento = tipo => structuredClone(EVENTOS[tipo]);
const pedidoEvento = (o = {}) => pedido({ caminho: '/api/evento', ...o });
let gravacaoEvento = null;

for (const tipo of Object.keys(EVENTOS)) {
  // 12. Aceito: uma chamada a registrar_evento, com a chave publicável e o pacote como veio
  { const { chamadas: c } = await caso(tipo + ': aceito, sem pessoa e sem aceite', pedidoEvento({ corpo: evento(tipo) }), 201, 1);
    const ch = c[0];
    marcar(!!ch && ch.funcao === 'registrar_evento' && ch.metodo === 'POST' && ch.cabecalhos.apikey === PUBLICAVEL && !('Authorization' in ch.cabecalhos)
      && JSON.stringify(ch.corpo) === JSON.stringify({ pacote: EVENTOS[tipo] }),
      tipo + ': chama registrar_evento com a chave publicável, só no apikey, e o pacote exatamente como veio');
    if (tipo === 'visita') gravacaoEvento = ch; }

  // 13. Portaria: origem, método, tamanho, formato
  await caso(tipo + ': outra origem', pedidoEvento({ origem: 'https://outro.exemplo.invalid', corpo: evento(tipo) }), 403, 0);
  await caso(tipo + ': sem origem', pedidoEvento({ origem: null, corpo: evento(tipo) }), 403, 0);
  await caso(tipo + ': método GET', pedidoEvento({ metodo: 'GET', tipo: null }), 405, 0);
  await caso(tipo + ': método PUT com o pacote', pedidoEvento({ metodo: 'PUT', corpo: evento(tipo) }), 405, 0);
  { const p = evento(tipo); p.evento.id_sessao = 'sessao-' + 'x'.repeat(3000);
    await caso(tipo + ': pacote grande demais (mais de 2 KB)', pedidoEvento({ corpo: p }), 413, 0); }
  await caso(tipo + ': corpo que não é JSON declarado', pedidoEvento({ corpo: JSON.stringify(evento(tipo)), tipo: 'text/plain' }), 415, 0);
  await caso(tipo + ': JSON quebrado', pedidoEvento({ corpo: '{"evento":' }), 400, 0);
  await caso(tipo + ': pacote que é lista', pedidoEvento({ corpo: [evento(tipo)] }), 422, 0);
  { const p = evento(tipo); p.outra = 1;
    await caso(tipo + ': pacote com outra chave além de evento', pedidoEvento({ corpo: p }), 422, 0); }
  { const p = evento(tipo); p.evento.extra = 'x';
    await caso(tipo + ': campo que a planta não tem (extra)', pedidoEvento({ corpo: p }), 422, 0); }

  // 14. Dado de pessoa no pacote: recusado, nada gravado, e o registro diz por quê (sem o dado)
  const antesPessoa = registros.length;
  { const p = evento(tipo); p.pessoa = { nome: 'TESTE Ana', email: 'ana@teste.invalid', telefone: '+55 (00) 90000-0001' };
    await caso(tipo + ': pacote com pessoa', pedidoEvento({ corpo: p }), 422, 0); }
  { const p = evento(tipo); p.evento.email = 'ana@teste.invalid';
    await caso(tipo + ': e-mail dentro do evento', pedidoEvento({ corpo: p }), 422, 0); }
  { const p = evento(tipo); p.evento.respostas = { faturamento: 'x' };
    await caso(tipo + ': respostas do quiz dentro do evento', pedidoEvento({ corpo: p }), 422, 0); }
  marcar(registros.slice(antesPessoa).filter(r => r === '[garcom] evento: recusado: dado-de-pessoa').length === 3,
    tipo + ': os três pacotes com dado de pessoa recusados pelo motivo dado-de-pessoa');


  // 15. Etiqueta ausente: cada uma das cinco, recusado
  const antesEtiqueta = registros.length;
  for (const etiqueta of ['funil', 'entrega', 'versao_entrega', 'utm_source', 'utm_campaign']) {
    const p = evento(tipo); delete p.evento[etiqueta];
    await caso(tipo + ': etiqueta ausente (' + etiqueta + ')', pedidoEvento({ corpo: p }), 422, 0);
  }
  marcar(registros.slice(antesEtiqueta).filter(r => r === '[garcom] evento: recusado: etiqueta-faltando').length === 5,
    tipo + ': as cinco etiquetas ausentes recusadas pelo motivo etiqueta-faltando (a chave tem de vir, mesmo vazia; 10.8)');

  // 16. Etiqueta presente e vazia conta como etiqueta (10.8): entra, com a origem vazia
  { const p = evento(tipo); p.evento.utm_source = ''; p.evento.utm_campaign = '';
    const { chamadas: c } = await caso(tipo + ': etiquetas utm presentes e vazias', pedidoEvento({ corpo: p }), 201, 1);
    const e = c[0] && c[0].corpo.pacote.evento;
    marcar(!!e && e.utm_source === '' && e.utm_campaign === '', tipo + ': utm vazias gravadas vazias (10.8)'); }

  // 17. Utm fora da lista: grava vazia e anota só o nome do campo (5.5)
  { const p = evento(tipo); p.evento.utm_source = 'tiktok';
    const antes = registros.length;
    const { chamadas: c } = await caso(tipo + ': utm_source fora da lista (tiktok)', pedidoEvento({ corpo: p }), 201, 1);
    const anotado = registros.slice(antes).some(r => r.includes('evento: utm-fora-da-lista') && r.includes('utm_source'));
    marcar(!!c[0] && c[0].corpo.pacote.evento.utm_source === '' && anotado, tipo + ': utm_source fora da lista gravada vazia e anotada no registro'); }
}

// 18. Tipo fora da lista desta porta
for (const t of ['fim_quiz', 'contato_sdr', 'venda', 'qualquer', '']) {
  const p = evento('visita'); p.evento.tipo = t;
  await caso('evento com tipo fora desta porta (' + (t || 'vazio') + ')', pedidoEvento({ corpo: p }), 422, 0);
}
{ const p = evento('visita'); delete p.evento.tipo;
  await caso('evento sem tipo', pedidoEvento({ corpo: p }), 422, 0); }
// o pacote inteiro do fim do quiz, mandado para /api/evento: recusado (tem pessoa)
await caso('pacote do fim do quiz mandado para /api/evento', pedidoEvento({ corpo: copia() }), 422, 0);

// 19. Sessão, data e etiquetas fora do formato
{ const p = evento('visita'); delete p.evento.id_sessao;
  await caso('evento sem sessão', pedidoEvento({ corpo: p }), 422, 0); }
{ const p = evento('visita'); p.evento.id_sessao = 'abc';
  await caso('evento com sessão fora do formato', pedidoEvento({ corpo: p }), 422, 0); }
{ const p = evento('visita'); p.evento.ocorrido_em = 'ontem';
  await caso('evento com data inválida', pedidoEvento({ corpo: p }), 422, 0); }
{ const p = evento('visita'); delete p.evento.ocorrido_em;
  await caso('evento sem data', pedidoEvento({ corpo: p }), 422, 0); }
{ const p = evento('visita'); p.evento.funil = 'funil-99';
  await caso('evento com funil fora da lista', pedidoEvento({ corpo: p }), 422, 0); }
{ const p = evento('visita'); p.evento.versao_entrega = '1';
  await caso('evento com versao_entrega em texto', pedidoEvento({ corpo: p }), 422, 0); }
{ const p = evento('visita'); p.evento.utm_source = null;
  await caso('evento com utm_source nula (não é texto)', pedidoEvento({ corpo: p }), 422, 0); }

// 20. O clique no fim do quiz: valor da lista proposta (31.15), só no tipo dele
for (const v of ['quero-conversa', 'chamar-whatsapp', 'tenho-interesse', 'agora-nao']) {
  const p = evento('interesse_pos_relatorio'); p.evento.clique_fim_quiz = v;
  await caso('clique no fim do quiz com o valor ' + v, pedidoEvento({ corpo: p }), 201, 1);
}
{ const p = evento('interesse_pos_relatorio'); delete p.evento.clique_fim_quiz;
  await caso('clique no fim do quiz sem dizer o que foi clicado', pedidoEvento({ corpo: p }), 422, 0); }
{ const p = evento('interesse_pos_relatorio'); p.evento.clique_fim_quiz = 'outro-botao';
  await caso('clique no fim do quiz com valor fora da lista', pedidoEvento({ corpo: p }), 422, 0); }
{ const p = evento('visita'); p.evento.clique_fim_quiz = 'quero-conversa';
  await caso('visita com clique_fim_quiz', pedidoEvento({ corpo: p }), 422, 0); }
{ const p = evento('inicio_quiz'); p.evento.clique_fim_quiz = 'quero-conversa';
  await caso('início do quiz com clique_fim_quiz', pedidoEvento({ corpo: p }), 422, 0); }

// 21. Mais portaria: tamanho sem Content-Length, OPTIONS, rota com barra
{ let partesLidas = 0;
  const parte = new TextEncoder().encode('x'.repeat(1024));
  const fluxo = new ReadableStream({ pull(c) { partesLidas++; if (partesLidas > 100) c.close(); else c.enqueue(parte); } });
  const req = new Request(ORIGEM + '/api/evento', { method: 'POST', headers: { Origin: ORIGEM, 'Content-Type': 'application/json' }, body: fluxo, duplex: 'half' });
  await caso('evento: corpo grande sem Content-Length (em partes)', req, 413, 0);
  marcar(partesLidas <= 4, 'evento: a leitura parou logo depois de 2 KB (' + partesLidas + ' partes de 1 KB lidas, de 100)'); }
{ const p = evento('visita'); p.evento.id_sessao = 'sessao-' + 'a'.repeat(60);
  const tamanho = new TextEncoder().encode(JSON.stringify(p)).length;
  await caso('evento de ' + tamanho + ' bytes, abaixo de 2 KB, com sessão no tamanho máximo', pedidoEvento({ corpo: p }), 201, 1); }
{ const { r } = await caso('evento: pré-voo (OPTIONS) não é atendido', pedidoEvento({ metodo: 'OPTIONS', tipo: null }), 405, 0);
  marcar(r.headers.get('Allow') === 'POST', 'evento: OPTIONS dá 405 com Allow: POST'); }
await caso('rota /api/evento/ com barra no fim', pedidoEvento({ corpo: evento('visita'), caminho: '/api/evento/' }), 404, 0);

// 22. Banco: recusa e falha não vazam detalhe
respostaDoBanco = { status: 400, corpo: { code: '22023', message: 'clique sem fim do quiz de uma pessoa nesta sessao' } };
await caso('clique recusado pelo banco (sessão sem fim do quiz, simulado; 32.2)', pedidoEvento({ corpo: evento('interesse_pos_relatorio') }), 422, 1);
respostaDoBanco = { status: 409 };
await caso('visita recusada pelo banco (entrega fora do catálogo, simulado; 32.4)', pedidoEvento({ corpo: evento('visita') }), 422, 1);
respostaDoBanco = { status: 401 };
await caso('evento: banco recusa a chave (simulado)', pedidoEvento({ corpo: evento('visita') }), 502, 1);
respostaDoBanco = { status: 404 };
await caso('evento: função registrar_evento ainda não existe no banco (migração não rodou, simulado)', pedidoEvento({ corpo: evento('visita') }), 502, 1);
respostaDoBanco = { falha: true };
await caso('evento: banco fora do ar (simulado)', pedidoEvento({ corpo: evento('visita') }), 502, 1);
respostaDoBanco = { status: 204 };
await caso('evento: cofre sem a publicável e com a secreta: não usa a secreta', pedidoEvento({ corpo: evento('visita') }), 503, 0, { env: { ...ENV, SUPABASE_CHAVE_PUBLICAVEL: '' } });
await caso('evento: sem ORIGEM_PERMITIDA', pedidoEvento({ corpo: evento('visita') }), 503, 0, { env: { ...ENV, ORIGEM_PERMITIDA: '' } });
await caso('evento: sem SUPABASE_URL', pedidoEvento({ corpo: evento('visita') }), 503, 0, { env: { ...ENV, SUPABASE_URL: '' } });

// 23. As duas portas públicas só chamam a sua função, e só com a publicável
{ const eventos = todasAsChamadas.filter(c => c.funcao === 'registrar_evento');
  const fins = todasAsChamadas.filter(c => c.funcao === 'registrar_fim_quiz');
  marcar(eventos.length > 0 && eventos.every(c => 'pacote' in c.corpo && !('pessoa' in c.corpo.pacote) && c.corpo.pacote.evento.tipo !== 'fim_quiz'),
    '/api/evento só chamou registrar_evento, nunca com pessoa nem com fim_quiz (' + eventos.length + ' gravações)');
  marcar(fins.every(c => c.corpo.pacote.evento.tipo === 'fim_quiz'), '/api/fim-quiz só chamou registrar_fim_quiz com fim_quiz (' + fins.length + ' gravações)'); }

// ════════ Porta privada: GET /api/planilha/leads-novos ════════

respostaDoBanco = { status: 200, corpo: LEADS_FALSOS };

// 6. Chave
await caso('planilha sem chave', pedidoPlanilha({ chave: null }), 401, 0);
await caso('planilha com chave vazia', pedidoPlanilha({ chave: '' }), 401, 0);
await caso('planilha com chave errada (mesmo tamanho)', pedidoPlanilha({ chave: CHAVE_PLANILHA.slice(0, -1) + 'X' }), 401, 0);
await caso('planilha com chave de tamanho diferente', pedidoPlanilha({ chave: CHAVE_PLANILHA + 'a' }), 401, 0);
await caso('planilha com chave curta', pedidoPlanilha({ chave: 'x' }), 401, 0);
await caso('planilha com a chave publicável no lugar', pedidoPlanilha({ chave: PUBLICAVEL }), 401, 0);
await caso('segredo vazio no cofre (CHAVE_PLANILHA vazia), pedido com chave vazia', pedidoPlanilha({ chave: '' }), 401, 0, { env: { ...ENV, CHAVE_PLANILHA: '' } });
await caso('segredo vazio no cofre, pedido sem chave', pedidoPlanilha({ chave: null }), 401, 0, { env: { ...ENV, CHAVE_PLANILHA: '' } });
await caso('segredo ausente no cofre', pedidoPlanilha(), 401, 0, { env: { ...ENV, CHAVE_PLANILHA: undefined } });
await caso('segredo curto demais no cofre (menos de 32), pedido com o mesmo valor', pedidoPlanilha({ chave: 'curta' }), 401, 0, { env: { ...ENV, CHAVE_PLANILHA: 'curta' } });
await caso('planilha sem chave e com método POST', pedidoPlanilha({ chave: null, metodo: 'POST' }), 401, 0);

// 6b. O caminho do Workers: crypto.subtle.timingSafeEqual (no Node não existe; aqui, um de mentira
// feito com o timingSafeEqual do próprio Node) é usado quando existe
{ const { timingSafeEqual } = await import('node:crypto');
  let usado = 0;
  Object.defineProperty(crypto.subtle, 'timingSafeEqual', { configurable: true, value: (a, b) => { usado++; return timingSafeEqual(a, b); } });
  await caso('planilha com chave certa, pelo timingSafeEqual do Workers', pedidoPlanilha(), 200, 1, { podeTerLeads: true });
  await caso('planilha com chave errada, pelo timingSafeEqual do Workers', pedidoPlanilha({ chave: CHAVE_PLANILHA.slice(0, -1) + 'X' }), 401, 0);
  delete crypto.subtle.timingSafeEqual;
  marcar(usado === 2 && typeof crypto.subtle.timingSafeEqual === 'undefined', 'timingSafeEqual usado quando existe (2 vezes) e retirado depois do teste'); }

// 7. Método e cofre
await caso('planilha com chave e método POST', pedidoPlanilha({ metodo: 'POST' }), 405, 0);
await caso('planilha com chave e cofre sem SUPABASE_CHAVE_SECRETA', pedidoPlanilha(), 503, 0, { env: { ...ENV, SUPABASE_CHAVE_SECRETA: '' } });
await caso('planilha com chave e sem SUPABASE_URL', pedidoPlanilha(), 503, 0, { env: { ...ENV, SUPABASE_URL: '' } });

// 8. Primeira vez, sem cursor: corpo certo, chave secreta, cursor seguinte da última linha
{ const { r, texto, chamadas: c } = await caso('planilha primeira vez, sem cursor', pedidoPlanilha(), 200, 1, { podeTerLeads: true });
  const ch = c[0];
  const corpoCerto = ch && JSON.stringify(ch.corpo) === JSON.stringify({ apos_gravado_em: null, apos_id_pessoa: null, quantos: 200 });
  marcar(corpoCerto && ch.funcao === 'leads_para_planilha' && ch.metodo === 'POST',
    'planilha chama leads_para_planilha por POST com {apos_gravado_em: null, apos_id_pessoa: null, quantos: 200}');
  marcar(ch && ch.cabecalhos.apikey === SECRETA && !('Authorization' in ch.cabecalhos) && !Object.values(ch.cabecalhos).some(v => String(v).includes(PUBLICAVEL)),
    'porta privada usa a chave secreta, só no apikey, e nunca a publicável');
  const corpo = JSON.parse(texto);
  marcar(corpo.leads.length === 2 && corpo.cursor_seguinte
    && corpo.cursor_seguinte.depois_de_gravado_em === '2026-11-08T12:00:00.654321Z'
    && corpo.cursor_seguinte.depois_de_id_pessoa === LEADS_FALSOS[1].id_pessoa
    && corpo.pode_ter_mais === false,
    'resposta com cursor_seguinte da última linha, microssegundos mantidos, fuso em Z, pode_ter_mais false');
  marcar(r.headers.get('Cache-Control') === 'no-store' && !r.headers.get('Access-Control-Allow-Origin'),
    'porta privada responde com Cache-Control: no-store e sem cabeçalho de CORS'); }

// 9. Cursor válido nas formas aceitas: vai ao banco exatamente como veio
async function cursorValido(nome, busca, horarioEsperado) {
  const { chamadas: c } = await caso(nome, pedidoPlanilha({ busca }), 200, 1, { podeTerLeads: true });
  const b = c[0] && c[0].corpo;
  marcar(!!b && b.apos_gravado_em === horarioEsperado && b.apos_id_pessoa === LEADS_FALSOS[0].id_pessoa && b.quantos === 200,
    nome + ': chega ao banco como ' + horarioEsperado);
}
const ID0 = LEADS_FALSOS[0].id_pessoa;
await cursorValido('cursor com o "+" codificado (%2B)', '?depois_de_gravado_em=2026-11-08T12%3A00%3A00.123456%2B00%3A00&depois_de_id_pessoa=' + ID0, '2026-11-08T12:00:00.123456+00:00');
await cursorValido('cursor com o fuso em Z', '?depois_de_gravado_em=2026-11-08T12:00:00.123456Z&depois_de_id_pessoa=' + ID0, '2026-11-08T12:00:00.123456Z');
await cursorValido('cursor sem fração de segundo', '?depois_de_gravado_em=2026-11-08T12:00:00Z&depois_de_id_pessoa=' + ID0, '2026-11-08T12:00:00Z');
{ const { chamadas: c } = await caso('limite 50', pedidoPlanilha({ busca: '?limite=50' }), 200, 1, { podeTerLeads: true });
  marcar(c[0] && c[0].corpo.quantos === 50, 'limite 50 chega ao banco como quantos 50'); }
{ const { texto } = await caso('limite 2 com 2 leads (página cheia)', pedidoPlanilha({ busca: '?limite=2' }), 200, 1, { podeTerLeads: true });
  marcar(JSON.parse(texto).pode_ter_mais === true, 'página cheia: pode_ter_mais true'); }
await caso('limite 200 (o teto)', pedidoPlanilha({ busca: '?limite=200' }), 200, 1, { podeTerLeads: true });

// 10. Cursor e limite inválidos: 400, banco não é chamado
await caso('cursor com o "+" sem codificar (vira espaço)', pedidoPlanilha({ busca: '?depois_de_gravado_em=2026-11-08T12:00:00.123456+00:00&depois_de_id_pessoa=' + ID0 }), 400, 0);
await caso('cursor com horário inválido', pedidoPlanilha({ busca: '?depois_de_gravado_em=ontem&depois_de_id_pessoa=' + ID0 }), 400, 0);
await caso('cursor com data impossível (mês 13, dia 45)', pedidoPlanilha({ busca: '?depois_de_gravado_em=2026-13-45T12:00:00Z&depois_de_id_pessoa=' + ID0 }), 400, 0);
await caso('cursor com data impossível (30 de fevereiro)', pedidoPlanilha({ busca: '?depois_de_gravado_em=2026-02-30T12:00:00.123456Z&depois_de_id_pessoa=' + ID0 }), 400, 0);
await caso('cursor com 29 de fevereiro fora de ano bissexto', pedidoPlanilha({ busca: '?depois_de_gravado_em=2026-02-29T12:00:00Z&depois_de_id_pessoa=' + ID0 }), 400, 0);
await caso('cursor com hora 24', pedidoPlanilha({ busca: '?depois_de_gravado_em=2026-11-08T24:00:00Z&depois_de_id_pessoa=' + ID0 }), 400, 0);
await caso('cursor com 29 de fevereiro em ano bissexto', pedidoPlanilha({ busca: '?depois_de_gravado_em=2028-02-29T12:00:00Z&depois_de_id_pessoa=' + ID0 }), 200, 1, { podeTerLeads: true });
await caso('cursor com id_pessoa inválido', pedidoPlanilha({ busca: '?depois_de_gravado_em=2026-11-08T12:00:00Z&depois_de_id_pessoa=nao-e-uuid' }), 400, 0);
await caso('cursor com mais de 6 casas de fração', pedidoPlanilha({ busca: '?depois_de_gravado_em=2026-11-08T12:00:00.1234567Z&depois_de_id_pessoa=' + ID0 }), 400, 0);
await caso('cursor pela metade (só o horário)', pedidoPlanilha({ busca: '?depois_de_gravado_em=2026-11-08T12:00:00Z' }), 400, 0);
await caso('cursor pela metade (só o id_pessoa)', pedidoPlanilha({ busca: '?depois_de_id_pessoa=' + ID0 }), 400, 0);
await caso('cursor repetido', pedidoPlanilha({ busca: '?depois_de_gravado_em=2026-11-08T12:00:00Z&depois_de_gravado_em=2026-11-08T12:00:01Z&depois_de_id_pessoa=' + ID0 }), 400, 0);
await caso('parâmetro desconhecido', pedidoPlanilha({ busca: '?select=*' }), 400, 0);
await caso('limite acima de 200 (201): recusado, não cortado', pedidoPlanilha({ busca: '?limite=201' }), 400, 0);
await caso('limite 1000', pedidoPlanilha({ busca: '?limite=1000' }), 400, 0);
await caso('limite 0', pedidoPlanilha({ busca: '?limite=0' }), 400, 0);
await caso('limite negativo', pedidoPlanilha({ busca: '?limite=-1' }), 400, 0);
await caso('limite com fração', pedidoPlanilha({ busca: '?limite=1.5' }), 400, 0);
await caso('limite que não é número', pedidoPlanilha({ busca: '?limite=abc' }), 400, 0);
await caso('limite vazio', pedidoPlanilha({ busca: '?limite=' }), 400, 0);

// 11. Lista vazia e banco fora
respostaDoBanco = { status: 200, corpo: [] };
{ const { texto } = await caso('lista vazia', pedidoPlanilha(), 200, 1);
  const corpo = JSON.parse(texto);
  marcar(Array.isArray(corpo.leads) && corpo.leads.length === 0 && corpo.cursor_seguinte === null && corpo.pode_ter_mais === false,
    'lista vazia: leads [], cursor_seguinte null, pode_ter_mais false'); }
respostaDoBanco = { falha: true };
await caso('planilha com banco fora do ar (simulado)', pedidoPlanilha(), 502, 1);
respostaDoBanco = { status: 401 };
await caso('planilha com banco recusando a chave (simulado)', pedidoPlanilha(), 502, 1);
respostaDoBanco = { status: 500 };
await caso('planilha com banco em erro (simulado)', pedidoPlanilha(), 502, 1);
respostaDoBanco = { status: 400, corpo: { code: '22023', message: 'detalhe interno do banco' } };
await caso('planilha com banco recusando o cursor (simulado)', pedidoPlanilha(), 400, 1);
respostaDoBanco = { status: 200, corpo: 'isto nao e json' };
await caso('planilha com resposta ilegível do banco', pedidoPlanilha(), 502, 1);
respostaDoBanco = { status: 200, corpo: { nao: 'lista' } };
await caso('planilha com resposta do banco que não é lista', pedidoPlanilha(), 502, 1);
respostaDoBanco = { status: 200, corpo: [{ ...LEADS_FALSOS[0], cursor_gravado_em: 'quebrado' }] };
await caso('planilha com cursor do banco fora do formato', pedidoPlanilha(), 502, 1);
respostaDoBanco = { status: 204 };

// ════════ Rotas e arquivos ════════

await caso('rota /api/ desconhecida', pedido({ metodo: 'GET', tipo: null, caminho: '/api/outra-coisa' }), 404, 0);
await caso('rota /api sozinha', pedido({ metodo: 'GET', tipo: null, caminho: '/api' }), 404, 0);
await caso('rota /api/fim-quiz/ com barra no fim', pedido({ corpo: copia(), caminho: '/api/fim-quiz/' }), 404, 0);
{ pedidosAosArquivos = [];
  const env = { ...ENV, ASSETS };
  // v5 (#120): o quiz mora em /analise/; /quiz/ agora é redirecionado e tem os seus casos mais abaixo
  for (const caminho of ['/', '/b/', '/analise/']) {
    chamadas = [];
    const r = await garcom.fetch(new Request(ORIGEM + caminho), env);
    const texto = await r.text();
    const ok = r.status === 200 && r.headers.get('X-Robots-Tag') === 'noindex' && r.headers.get('ETag') === '"mentira"'
      && texto.includes('pagina de mentira') && chamadas.length === 0;
    if (r.headers.get('X-Robots-Tag') !== 'noindex') semNoindex.push('arquivo ' + caminho);
    marcar(ok, 'arquivo ' + caminho + ' vai para ASSETS e ganha noindex, mantendo os outros cabeçalhos (status ' + r.status + ')');
  }
  marcar(JSON.stringify(pedidosAosArquivos) === JSON.stringify(['/', '/b/', '/analise/']), 'ASSETS recebeu só os pedidos de arquivo, nunca os de /api/'); }
{ chamadas = [];
  pedidosAosArquivos = [];
  const r = await garcom.fetch(pedido({ corpo: copia() }), { ...ENV, ASSETS });
  marcar(r.status === 201 && pedidosAosArquivos.length === 0 && chamadas.length === 1, '/api/fim-quiz com ASSETS ligado é atendido pelo garçom, antes dos arquivos'); }
// novo na v3: charset nos arquivos de texto (pedido 09). Na Cloudflare, o HTML chega sem charset.
{ const ACENTOS = '<title>nome público da Análise</title><p>está, diagnóstico</p>';
  const assetsCom = (tipo) => ({ async fetch() {
    const h = tipo === null ? {} : { 'Content-Type': tipo };
    const r = new Response(new TextEncoder().encode(ACENTOS), { status: 200, headers: h });
    if (tipo === null) r.headers.delete('Content-Type');
    return r;
  } });
  const casos = [
    ['text/html', 'text/html; charset=utf-8'],
    ['text/css', 'text/css; charset=utf-8'],
    ['application/javascript', 'application/javascript; charset=utf-8'],
    ['text/javascript', 'text/javascript; charset=utf-8'],
    ['TEXT/HTML', 'TEXT/HTML; charset=utf-8'],
    ['text/html; charset=utf-8', 'text/html; charset=utf-8'],
    ['text/html;charset=UTF-8', 'text/html;charset=UTF-8'],
    ['text/html; charset=iso-8859-1', 'text/html; charset=iso-8859-1'],
    ['image/jpeg', 'image/jpeg'],
    ['application/json', 'application/json']
  ];
  for (const [veio, esperado] of casos) {
    const r = await garcom.fetch(new Request(ORIGEM + '/analise/'), { ...ENV, ASSETS: assetsCom(veio) });
    const bytes = new Uint8Array(await r.arrayBuffer());
    const corpoIgual = new TextDecoder('utf-8').decode(bytes) === ACENTOS;
    if (r.headers.get('X-Robots-Tag') !== 'noindex') semNoindex.push('charset ' + veio);
    marcar(r.status === 200 && r.headers.get('Content-Type') === esperado && corpoIgual,
      'arquivo com Content-Type "' + veio + '" sai como "' + r.headers.get('Content-Type') + '", corpo com acentos intacto');
  }
  const r = await garcom.fetch(new Request(ORIGEM + '/analise/'), { ...ENV, ASSETS: assetsCom(null) });
  marcar(r.status === 200 && r.headers.get('Content-Type') === null, 'arquivo sem Content-Type continua sem (o garçom não inventa tipo)');
  marcar(comCharset('text/html;') === 'text/html; charset=utf-8' && comCharset('text/css ') === 'text/css; charset=utf-8' && comCharset('') === '' && comCharset(null) === null,
    'comCharset: ";" ou espaço no fim, vazio e nulo');
}
await caso('arquivo sem ASSETS (teste): 404 simples', new Request(ORIGEM + '/'), 404, 0);
await caso('ASSETS com falha: 502 simples', new Request(ORIGEM + '/analise/'), 502, 0, { env: { ...ENV, ASSETS: { fetch: async () => { throw new Error('falha de mentira'); } } } });

// ════════ Endereço antigo e caminho novo (v5; decisão #120) ════════
// O endereço novo é o da ORIGEM_PERMITIDA; o antigo chega pela variável ENDERECO_ANTIGO. Os dois são
// de mentira (domínio .invalid). Nenhum caso daqui chama o banco, salvo os da porta privada e os
// da porta pública aceita.

const ANTIGO = 'https://antigo.exemplo.invalid';
const ENV_V5 = { ...ENV, ASSETS, ENDERECO_ANTIGO: ANTIGO };
const UTM = '?utm_source=bio&utm_campaign=funil-01&id_sessao=sessao-teste-0001';
// Um pedido que tem de ser levado (302) ao destino, sem pedir arquivo e sem corpo
async function leva(nome, req, destino, env = ENV_V5) {
  pedidosAosArquivos = [];
  const { r, texto } = await caso(nome, req, 302, 0, { env });
  marcar(r.headers.get('Location') === destino && pedidosAosArquivos.length === 0 && texto === '' && r.headers.get('Cache-Control') === 'no-store',
    nome + ': Location ' + String(r.headers.get('Location')).replace(ORIGEM, '{endereço novo}') + ', sem pedir arquivo, sem corpo e sem guardar');
}
// Um pedido de página que tem de ir para os arquivos, sem redirecionar
async function ficaNosArquivos(nome, req, caminhoEsperado, env = ENV_V5) {
  pedidosAosArquivos = [];
  const { r } = await caso(nome, req, 200, 0, { env });
  marcar(r.headers.get('Location') === null && JSON.stringify(pedidosAosArquivos) === JSON.stringify([caminhoEsperado]),
    nome + ': sem Location, e o ASSETS recebeu ' + JSON.stringify(pedidosAosArquivos));
}

// 24. No endereço antigo, pedido de página leva ao novo, no mesmo caminho, com a consulta inteira
await leva('endereço antigo: / leva ao novo', new Request(ANTIGO + '/'), ORIGEM + '/');
await leva('endereço antigo: / com as utm e o id_sessao', new Request(ANTIGO + '/' + UTM), ORIGEM + '/' + UTM);
await leva('endereço antigo: /quiz/ com as utm e o id_sessao vira /analise/', new Request(ANTIGO + '/quiz/' + UTM), ORIGEM + '/analise/' + UTM);
await leva('endereço antigo: /quiz sem a barra vira /analise/', new Request(ANTIGO + '/quiz'), ORIGEM + '/analise/');
await leva('endereço antigo: /quiz/fontes/arquivo vira /analise/fontes/arquivo', new Request(ANTIGO + '/quiz/fontes/inter.woff2?v=1'), ORIGEM + '/analise/fontes/inter.woff2?v=1');
await leva('endereço antigo: /analise/ com consulta', new Request(ANTIGO + '/analise/?a=1&b=2'), ORIGEM + '/analise/?a=1&b=2');
await leva('endereço antigo: /politica-de-privacidade/', new Request(ANTIGO + '/politica-de-privacidade/'), ORIGEM + '/politica-de-privacidade/');
await leva('endereço antigo: arquivo do programa (/assets/...)', new Request(ANTIGO + '/assets/index.js'), ORIGEM + '/assets/index.js');
await leva('endereço antigo: caminho que não existe', new Request(ANTIGO + '/nao-existe'), ORIGEM + '/nao-existe');
{ const consulta = '?a=1&b=2&c=%C3%A1+x&vazio=&a=3&utm_source=bio';
  await leva('endereço antigo: consulta com repetido, vazio, acento codificado e "+", preservada inteira', new Request(ANTIGO + '/quiz/' + consulta), ORIGEM + '/analise/' + consulta); }
await leva('endereço antigo com maiúsculas no pedido e na variável', new Request('https://ANTIGO.Exemplo.INVALID/quiz/?a=1'), ORIGEM + '/analise/?a=1',
  { ...ENV_V5, ENDERECO_ANTIGO: 'https://Antigo.EXEMPLO.invalid' });
await leva('endereço antigo com porta no pedido (como no wrangler dev local)', new Request('http://antigo.exemplo.invalid:8787/quiz/?a=1'), ORIGEM + '/analise/?a=1');
await leva('endereço antigo com ponto no fim do nome', new Request('https://antigo.exemplo.invalid./quiz/?a=1'), ORIGEM + '/analise/?a=1');
await ficaNosArquivos('ORIGEM_PERMITIDA que não é texto: a página abre, sem exceção', new Request(ORIGEM + '/analise/'), '/analise/', { ...ENV_V5, ORIGEM_PERMITIDA: 12345 });
await leva('ENDERECO_ANTIGO com barra no fim', new Request(ANTIGO + '/quiz/'), ORIGEM + '/analise/', { ...ENV_V5, ENDERECO_ANTIGO: ANTIGO + '/' });
await leva('ORIGEM_PERMITIDA com barra no fim: o destino não ganha barra dobrada', new Request(ANTIGO + '/quiz/?a=1'), ORIGEM + '/analise/?a=1', { ...ENV_V5, ORIGEM_PERMITIDA: ORIGEM + '/' });
await leva('endereço antigo: página pedida por POST também é levada', new Request(ANTIGO + '/', { method: 'POST', body: 'a=1' }), ORIGEM + '/');
await leva('endereço antigo: página pedida por HEAD também é levada', new Request(ANTIGO + '/quiz/', { method: 'HEAD' }), ORIGEM + '/analise/');

// 25. As rotas /api/ nunca são redirecionadas, em nenhum dos dois endereços
const pedidoEm = (base, caminho, { metodo = 'POST', origem = ORIGEM, corpo } = {}) => {
  const cabecalhos = { 'Content-Type': 'application/json' };
  if (origem) cabecalhos.Origin = origem;
  return new Request(base + caminho, { method: metodo, headers: cabecalhos, body: corpo === undefined ? undefined : JSON.stringify(corpo) });
};
const planilhaEm = (base, chave) => new Request(base + '/api/planilha/leads-novos', { headers: chave ? { 'X-Chave-Planilha': chave } : {} });
respostaDoBanco = { status: 200, corpo: LEADS_FALSOS };
{ const { r, texto } = await caso('endereço antigo: /api/planilha responde com a chave (a planilha do SDR chama por ele)', planilhaEm(ANTIGO, CHAVE_PLANILHA), 200, 1, { env: ENV_V5, podeTerLeads: true });
  marcar(r.headers.get('Location') === null && JSON.parse(texto).leads.length === 2, 'endereço antigo: /api/planilha devolve os leads, sem Location'); }
await caso('endereço antigo: /api/planilha sem a chave dá 401, não 302', planilhaEm(ANTIGO, null), 401, 0, { env: ENV_V5 });
{ const { r, texto } = await caso('endereço novo, com a variável do antigo: /api/planilha responde com a chave', planilhaEm(ORIGEM, CHAVE_PLANILHA), 200, 1, { env: ENV_V5, podeTerLeads: true });
  marcar(r.headers.get('Location') === null && JSON.parse(texto).leads.length === 2, 'endereço novo: /api/planilha devolve os leads, sem Location'); }
await caso('endereço novo, com a variável do antigo: /api/planilha sem a chave dá 401', planilhaEm(ORIGEM, null), 401, 0, { env: ENV_V5 });
respostaDoBanco = { status: 204 };
for (const [rota, corpo] of [['/api/fim-quiz', copia], ['/api/evento', () => evento('visita')]]) {
  // origem nova aceita, nos dois endereços; origem antiga recusada, nos dois; nunca 302
  await caso('endereço novo: ' + rota + ' com a origem nova é aceito', pedidoEm(ORIGEM, rota, { corpo: corpo() }), 201, 1, { env: ENV_V5 });
  await caso('endereço novo: ' + rota + ' com a origem antiga é recusado', pedidoEm(ORIGEM, rota, { origem: ANTIGO, corpo: corpo() }), 403, 0, { env: ENV_V5 });
  await caso('endereço antigo: ' + rota + ' com a origem antiga é recusado, não redirecionado', pedidoEm(ANTIGO, rota, { origem: ANTIGO, corpo: corpo() }), 403, 0, { env: ENV_V5 });
  await caso('endereço antigo: ' + rota + ' com a origem nova responde como no novo, sem redirecionar', pedidoEm(ANTIGO, rota, { corpo: corpo() }), 201, 1, { env: ENV_V5 });
  await caso('endereço antigo: ' + rota + ' sem origem é recusado, não redirecionado', pedidoEm(ANTIGO, rota, { origem: null, corpo: corpo() }), 403, 0, { env: ENV_V5 });
  await caso('endereço antigo: GET em ' + rota + ' dá 405, não 302', new Request(ANTIGO + rota, { headers: { Origin: ORIGEM } }), 405, 0, { env: ENV_V5 });
}
await caso('endereço antigo: rota /api/ desconhecida dá 404, não 302', new Request(ANTIGO + '/api/outra-coisa'), 404, 0, { env: ENV_V5 });
await caso('endereço antigo: /api sozinha dá 404, não 302', new Request(ANTIGO + '/api'), 404, 0, { env: ENV_V5 });
await caso('endereço antigo: /api/quiz dá 404, não 302', new Request(ANTIGO + '/api/quiz/'), 404, 0, { env: ENV_V5 });

// 26. No endereço novo, /quiz e /quiz/ levam a /analise/, com a consulta inteira; o resto não muda
await leva('endereço novo: /quiz leva a /analise/', new Request(ORIGEM + '/quiz'), '/analise/');
await leva('endereço novo: /quiz/ leva a /analise/', new Request(ORIGEM + '/quiz/'), '/analise/');
await leva('endereço novo: /quiz/?a=1&b=2 leva a /analise/?a=1&b=2', new Request(ORIGEM + '/quiz/?a=1&b=2'), '/analise/?a=1&b=2');
await leva('endereço novo: /quiz com as utm e o id_sessao', new Request(ORIGEM + '/quiz' + UTM), '/analise/' + UTM);
await leva('endereço novo: /quiz/poster-junior.jpg leva a /analise/poster-junior.jpg (o prefixo é trocado)', new Request(ORIGEM + '/quiz/poster-junior.jpg'), '/analise/poster-junior.jpg');
await leva('endereço novo: /quiz//outro.exemplo.invalid não sai do site', new Request(ORIGEM + '/quiz//outro.exemplo.invalid'), '/analise//outro.exemplo.invalid');
await ficaNosArquivos('endereço novo: /analise/ com consulta vai para os arquivos', new Request(ORIGEM + '/analise/?a=1&b=2'), '/analise/');
await ficaNosArquivos('endereço novo: /analise sem a barra vai para os arquivos (o binding de assets acerta a barra)', new Request(ORIGEM + '/analise?a=1'), '/analise');
await ficaNosArquivos('endereço novo: / vai para os arquivos', new Request(ORIGEM + '/' + UTM), '/');
for (const caminho of ['/quizzes/', '/quiz-01/', '/QUIZ/', '/a/quiz/', '/quiz.html']) {
  await ficaNosArquivos('endereço novo: ' + caminho + ' não é o caminho antigo do quiz', new Request(ORIGEM + caminho), caminho);
}
marcar(caminhoNovo('/quiz') === '/analise/' && caminhoNovo('/quiz/') === '/analise/' && caminhoNovo('/quiz/a/b') === '/analise/a/b'
  && caminhoNovo('/') === '/' && caminhoNovo('/analise/') === '/analise/' && caminhoNovo('/analise') === '/analise' && caminhoNovo('/quizzes') === '/quizzes',
  'caminhoNovo: /quiz, /quiz/ e /quiz/a/b trocam o prefixo; os outros caminhos ficam como vieram');

// 27. Sem a variável do endereço antigo (ou com ela igual ao novo, vazia ou ilegível), nada muda de endereço
const ENV_SEM_ANTIGO = { ...ENV, ASSETS };
await ficaNosArquivos('sem ENDERECO_ANTIGO: página pedida pelo nome antigo não é levada a lugar nenhum', new Request(ANTIGO + '/' + UTM), '/', ENV_SEM_ANTIGO);
await leva('sem ENDERECO_ANTIGO: /quiz/ pelo nome antigo só troca o caminho, no mesmo endereço', new Request(ANTIGO + '/quiz/?a=1'), '/analise/?a=1', ENV_SEM_ANTIGO);
await ficaNosArquivos('ENDERECO_ANTIGO vazio: nada muda de endereço', new Request(ANTIGO + '/'), '/', { ...ENV_V5, ENDERECO_ANTIGO: '' });
await ficaNosArquivos('ENDERECO_ANTIGO que não é endereço: nada muda de endereço', new Request(ANTIGO + '/'), '/', { ...ENV_V5, ENDERECO_ANTIGO: 'antigo.exemplo.invalid' });
await ficaNosArquivos('ENDERECO_ANTIGO igual ao endereço novo: nada muda de endereço (sem laço)', new Request(ORIGEM + '/'), '/', { ...ENV_V5, ENDERECO_ANTIGO: ORIGEM });
await ficaNosArquivos('ENDERECO_ANTIGO igual ao novo, com maiúsculas e barra: nada muda de endereço', new Request(ORIGEM + '/analise/'), '/analise/', { ...ENV_V5, ENDERECO_ANTIGO: ORIGEM.toUpperCase().replace('HTTPS', 'https') + '/' });
await ficaNosArquivos('sem ORIGEM_PERMITIDA: a página do nome antigo não tem para onde ser levada', new Request(ANTIGO + '/'), '/', { ...ENV_V5, ORIGEM_PERMITIDA: '' });
await ficaNosArquivos('endereço novo, com a variável do antigo: a página não é levada ao antigo', new Request(ORIGEM + '/politica-de-privacidade/'), '/politica-de-privacidade/');
await ficaNosArquivos('outro nome qualquer (o 127.0.0.1 do ensaio), com a variável do antigo: página servida', new Request('http://127.0.0.1:8787/analise/?a=1'), '/analise/');

// 28. Sem laço: seguindo o Location, um salto só, e a chegada é uma página (200)
async function seguir(inicio, env = ENV_V5) {
  let endereco = inicio, saltos = 0, r;
  for (;;) {
    r = await garcom.fetch(new Request(endereco), env);
    if (r.status !== 302 || saltos > 5) break;
    endereco = new URL(r.headers.get('Location'), endereco).href;
    saltos++;
  }
  return { endereco, saltos, status: r.status };
}
{ const a = await seguir(ANTIGO + '/quiz' + UTM);
  marcar(a.saltos === 1 && a.status === 200 && a.endereco === ORIGEM + '/analise/' + UTM, 'sem laço: do endereço antigo em /quiz ao novo em /analise/ num salto só, com a consulta inteira (' + a.saltos + ' salto, status ' + a.status + ')');
  const b = await seguir(ORIGEM + '/quiz/' + UTM);
  marcar(b.saltos === 1 && b.status === 200 && b.endereco === ORIGEM + '/analise/' + UTM, 'sem laço: no endereço novo, de /quiz/ a /analise/ num salto só (' + b.saltos + ' salto, status ' + b.status + ')');
  const c = await seguir(ANTIGO + '/');
  marcar(c.saltos === 1 && c.status === 200 && c.endereco === ORIGEM + '/', 'sem laço: do endereço antigo em / ao novo em / num salto só (' + c.saltos + ' salto, status ' + c.status + ')'); }

// ════════ v7 (pedido 24): proteção, limite de pedidos, contagem das recusas e utm na abertura ════════

// 26. A proteção do fim do quiz, o limite por IP, a contagem das recusas e as utm de texto livre em /api/evento
{
  const ultimaRecusa = () => recusasContadas.length === 1 ? recusasContadas[0].corpo : null;
  const contada = (porta, motivo) => { const c = ultimaRecusa(); return !!c && c.porta === porta && c.motivo === motivo && Object.keys(c).join() === 'porta,motivo'; };

  // a proteção é obrigatória e tem formato fechado
  let p = copia(); delete p.protecao;
  await caso('fim do quiz sem o bloco protecao (v7)', pedido({ corpo: p }), 422, 0);
  marcar(contada('fim-quiz', 'protecao-faltando'), 'recusa sem protecao contada no banco: fim-quiz, protecao-faltando, só porta e motivo');
  for (const [nome, mexer] of [
    ['duracao_s em texto', x => { x.protecao.duracao_s = '312'; }],
    ['duracao_s negativa', x => { x.protecao.duracao_s = -1; }],
    ['duracao_s com fração', x => { x.protecao.duracao_s = 30.5; }],
    ['armadilha que não é texto', x => { x.protecao.armadilha = 1; }],
    ['armadilha longa demais', x => { x.protecao.armadilha = 'x'.repeat(201); }],
    ['campo a mais na protecao', x => { x.protecao.ip = '127.0.0.1'; }],
    ['protecao que não é objeto', x => { x.protecao = 'ok'; }]
  ]) {
    p = copia(); mexer(p);
    await caso('protecao fora do formato: ' + nome, pedido({ corpo: p }), 422, 0);
    marcar(contada('fim-quiz', 'protecao-formato'), 'recusa contada: protecao-formato (' + nome + ')');
  }
  // a armadilha preenchida e o envio rápido demais: recusa visível (422) e contada, nada gravado
  p = copia(); p.protecao.armadilha = 'https://robo.exemplo.invalid';
  await caso('armadilha preenchida', pedido({ corpo: p }), 422, 0);
  marcar(contada('fim-quiz', 'armadilha'), 'recusa contada: armadilha');
  p = copia(); p.protecao.armadilha = '   ';
  await caso('armadilha só com espaços conta como vazia', pedido({ corpo: p }), 201, 1);
  p = copia(); p.protecao.duracao_s = 19;
  await caso('19 segundos entre abrir e enviar: rápido demais', pedido({ corpo: p }), 422, 0);
  marcar(contada('fim-quiz', 'rapido-demais'), 'recusa contada: rapido-demais');
  p = copia(); p.protecao.duracao_s = 20;
  const { chamadas: g20 } = await caso('20 segundos: passa', pedido({ corpo: p }), 201, 1);
  marcar(g20.length === 1 && !('protecao' in g20[0].corpo.pacote) && Object.keys(g20[0].corpo.pacote).join() === 'pessoa,evento' && recusasContadas.length === 0,
    'o bloco protecao sai do pacote antes de gravar: o banco recebe só pessoa e evento, e nada é contado como recusa');

  // o limite por IP: o limitador falso diz não, o garçom responde 429 com Retry-After e conta a recusa
  const pedidosAoLimitador = [];
  const limitador = (passa) => ({ async limit(o) { pedidosAoLimitador.push(o); return { success: passa }; } });
  const comIp = (req, ip) => { const h = new Headers(req.headers); h.set('CF-Connecting-IP', ip); return new Request(req, { headers: h }); };
  let r = await caso('limite por IP estourado no fim do quiz', comIp(pedido({ corpo: copia() }), '203.0.113.7'), 429, 0, { env: { ...ENV, LIMITE_FIM_QUIZ: limitador(false) } });
  marcar(r.r.headers.get('Retry-After') === '60' && contada('fim-quiz', 'limite'), '429 com Retry-After: 60, e a recusa contada como limite');
  marcar(pedidosAoLimitador.length === 1 && pedidosAoLimitador[0].key === '203.0.113.7' && Object.keys(pedidosAoLimitador[0]).join() === 'key',
    'a chave do limitador é o IP do cabeçalho CF-Connecting-IP, e só ela');
  r = await caso('limite por IP estourado no evento', comIp(pedido({ corpo: ev26(), caminho: '/api/evento' }), '203.0.113.8'), 429, 0, { env: { ...ENV, LIMITE_EVENTO: limitador(false) } });
  marcar(contada('evento', 'limite'), 'recusa contada: evento, limite');
  await caso('dentro do limite: grava', comIp(pedido({ corpo: copia() }), '203.0.113.9'), 201, 1, { env: { ...ENV, LIMITE_FIM_QUIZ: limitador(true) } });
  await caso('limitador em falha: na dúvida, o lead passa', pedido({ corpo: copia() }), 201, 1, { env: { ...ENV, LIMITE_FIM_QUIZ: { async limit() { throw new Error('fora'); } } } });
  await caso('limitador do evento não vale para o fim do quiz', pedido({ corpo: copia() }), 201, 1, { env: { ...ENV, LIMITE_EVENTO: limitador(false) } });
  marcar(!registros.some(l => l.includes('203.0.113.')), 'o IP não vai ao registro do garçom');

  // a contagem das recusas: só com a chave publicável, só porta e motivo; segurada pelo LIMITE_REGISTRO
  const recusasDaSecao = todasAsRecusas.slice();
  marcar(recusasDaSecao.length > 0 && recusasDaSecao.every(c => c.cabecalhos.apikey === PUBLICAVEL && !Object.values(c.cabecalhos).some(v => String(v).includes(SECRETA))
    && Object.keys(c.corpo).join() === 'porta,motivo' && /^[a-z]+(-[a-z]+)*$/.test(c.corpo.motivo)),
    'a contagem vai só a registrar_recusa, com a chave publicável, só com porta e motivo (' + recusasDaSecao.length + ' contagens)');
  const pedidosAoRegistro = [];
  await caso('LIMITE_REGISTRO cheio: a recusa não vai ao banco', pedido({ corpo: (() => { const x = copia(); x.protecao.armadilha = 'robo'; return x; })() }), 422, 0,
    { env: { ...ENV, LIMITE_REGISTRO: { async limit(o) { pedidosAoRegistro.push(o); return { success: false }; } } } });
  marcar(recusasContadas.length === 0 && pedidosAoRegistro.length === 1 && pedidosAoRegistro[0].key === 'fim-quiz:armadilha' && registros.some(l => l === '[garcom] fim-quiz: recusa-nao-contada: armadilha'),
    'com o LIMITE_REGISTRO cheio, a recusa fica só no registro da Cloudflare (recusa-nao-contada), pela chave porta:motivo');
  respostaDoBanco = { falha: true };
  await caso('banco fora do ar na contagem: a resposta não muda', pedido({ corpo: (() => { const x = copia(); x.protecao.duracao_s = 1; return x; })() }), 422, 0);
  respostaDoBanco = { status: 204 };
  marcar(registros.some(l => l === '[garcom] fim-quiz: recusa-nao-contada: banco-sem-resposta'), 'banco fora do ar: a recusa fica no registro como não contada');
  // com o ctx do Worker, a contagem roda depois da resposta (waitUntil)
  const agendadas = [];
  recusasContadas = [];
  const rCtx = await garcom.fetch(pedido({ corpo: (() => { const x = copia(); x.protecao.armadilha = 'robo'; return x; })() }), ENV, { waitUntil: t => agendadas.push(t) });
  await Promise.all(agendadas);
  marcar(rCtx.status === 422 && agendadas.length === 1 && recusasContadas.length === 1 && recusasContadas[0].corpo.motivo === 'armadilha',
    'com o ctx do Worker, a contagem vai por waitUntil e não segura a resposta');
  recusasContadas = [];
  await contarRecusa(ENV, null, 'fim-quiz', 'fulano@exemplo');
  marcar(recusasContadas.length === 1 && recusasContadas[0].corpo.motivo === 'outro', 'motivo fora do formato vira "outro" antes de ir ao banco');
  // a recusa do banco e a falha do banco também são contadas (nenhum lead perdido sem rastro)
  respostaDoBanco = { status: 400 };
  await caso('banco recusou o fim do quiz', pedido({ corpo: copia() }), 422, 1);
  marcar(recusasContadas.length === 1 && recusasContadas[0].corpo.motivo === 'banco-recusou', 'recusa do banco contada: banco-recusou');
  respostaDoBanco = { status: 500 };
  await caso('banco falhou no fim do quiz', pedido({ corpo: copia() }), 502, 1);
  marcar(recusasContadas.length === 1 && recusasContadas[0].corpo.motivo === 'banco-falhou', 'falha do banco contada: banco-falhou');
  respostaDoBanco = { status: 204 };
  await caso('origem errada no evento', pedido({ corpo: ev26(), caminho: '/api/evento', origem: 'https://outro.exemplo.invalid' }), 403, 0);
  marcar(contada('evento', 'origem'), 'recusa de origem contada: evento, origem');

  // as utm de texto livre na abertura do quiz (item 4)
  let { chamadas: ge } = await caso('início do quiz com utm_medium, utm_content e utm_term (v7)',
    pedido({ corpo: ev26({ utm_medium: 'cpc', utm_content: 'criativo-07', utm_term: 'donos_de_agencia' }), caminho: '/api/evento' }), 201, 1);
  let e26 = ge[0] && ge[0].corpo.pacote.evento;
  marcar(!!e26 && e26.utm_medium === 'cpc' && e26.utm_content === 'criativo-07' && e26.utm_term === 'donos_de_agencia', 'as três utm de texto livre chegam ao registrar_evento como vieram');
  ({ chamadas: ge } = await caso('início do quiz com utm fora do formato: grava vazia', pedido({ corpo: ev26({ utm_medium: ' CPC ', utm_content: 'com espaço', utm_term: 7 }), caminho: '/api/evento' }), 201, 1));
  e26 = ge[0] && ge[0].corpo.pacote.evento;
  marcar(!!e26 && e26.utm_medium === 'cpc' && e26.utm_content === '' && e26.utm_term === '' && registros.some(l => l === '[garcom] evento: saneado: utm_medium, utm_content, utm_term'),
    'utm do evento saneadas como no fim do quiz: minúsculas, e fora do formato vira vazio, só os nomes no registro');
  ({ chamadas: ge } = await caso('início do quiz sem as três utm: como antes', pedido({ corpo: ev26(), caminho: '/api/evento' }), 201, 1));
  marcar(!!ge[0] && !['utm_medium', 'utm_content', 'utm_term'].some(k => k in ge[0].corpo.pacote.evento), 'sem as três, o pacote vai como antes (o banco grava vazio)');
}

// ════════ v8 (pedido 25): a porta da medição do quiz ════════
let gravacaoMedicao = null;

// 29. POST /api/medicao: a etapa vista, a barreira do contato e a escolha nos cookies, sem dado de pessoa
{
  const ultimaRecusa = () => recusasContadas.length === 1 ? recusasContadas[0].corpo : null;
  const contada = motivo => { const c = ultimaRecusa(); return !!c && c.porta === 'medicao' && c.motivo === motivo && Object.keys(c).join() === 'porta,motivo'; };
  const pedidoMedicao = (o = {}) => pedido({ caminho: '/api/medicao', ...o });
  const SESSAO = 'sessao-teste-v8-0001';
  const DURACAO_SEMANA = 7 * 24 * 3600;
  const etapa = (extra = {}) => ({ medicao: { tipo: 'etapa', id_sessao: SESSAO, etapa: 'faturamento', ordem: 3, segundos: 41,
    utm_source: 'meta-ads', utm_campaign: 'funil-01', utm_medium: 'cpc', utm_content: 'criativo-07', utm_term: 'donos_de_agencia', ...extra } });
  const barreira = (extra = {}) => ({ medicao: { tipo: 'barreira', id_sessao: SESSAO, campo: 'email', motivo: 'formato', ...extra } });
  const cookies = (extra = {}) => ({ medicao: { tipo: 'cookies', id_sessao: SESSAO, escolha: 'aceitou', ...extra } });

  // a lista das etapas, lida da migração 006: o garçom aceita cada uma com a sua ordem, e só ela
  const migracao006 = readFileSync(join(raiz, 'dados/banco/migracoes/006-etapas-do-quiz.sql'), 'utf8');
  const blocoDaLista = migracao006.split('insert into public.etapas_do_quiz (etapa, ordem, descricao) values')[1].split('on conflict')[0];
  const ETAPAS_DO_BANCO = [...blocoDaLista.matchAll(/\('([a-z0-9_]+)',\s*(\d+),/g)].map(x => [x[1], Number(x[2])]);
  marcar(ETAPAS_DO_BANCO.length === 19, 'v8: a migração 006 tem as 19 etapas (' + ETAPAS_DO_BANCO.map(([e, o]) => o + ' ' + e).join(', ') + ')');
  let todasAceitas = true, todasComOrdemErradaRecusadas = true;
  for (const [nome, ordem] of ETAPAS_DO_BANCO) {
    if (conferirMedicao(etapa({ etapa: nome, ordem })) !== null) todasAceitas = false;
    if (conferirMedicao(etapa({ etapa: nome, ordem: ordem + 1 })) !== 'ordem') todasComOrdemErradaRecusadas = false;
  }
  marcar(todasAceitas, 'v8: cada etapa da migração 006 passa no garçom com a sua ordem');
  marcar(todasComOrdemErradaRecusadas, 'v8: cada etapa com a ordem errada é recusada (ordem)');

  // a etapa: aceita, gravada pela função nova, com a publicável e o pacote como veio
  { const { chamadas: c } = await caso('medição: etapa aceita, sem pessoa e sem aceite', pedidoMedicao({ corpo: etapa() }), 201, 1);
    const ch = c[0];
    marcar(!!ch && ch.funcao === 'registrar_medicao' && ch.metodo === 'POST' && ch.cabecalhos.apikey === PUBLICAVEL && !('Authorization' in ch.cabecalhos)
      && JSON.stringify(ch.corpo) === JSON.stringify({ pacote: etapa() }) && recusasContadas.length === 0,
      'medição: chama registrar_medicao com a chave publicável, só no apikey, e o pacote exatamente como veio');
    gravacaoMedicao = ch; }
  { const { chamadas: c } = await caso('medição: etapa da equipe (equipe: true)', pedidoMedicao({ corpo: etapa({ equipe: true }) }), 201, 1);
    marcar(!!c[0] && c[0].corpo.pacote.medicao.equipe === true, 'medição: a marca da equipe chega ao banco'); }
  { const { chamadas: c } = await caso('medição: etapa sem as utm', pedidoMedicao({ corpo: { medicao: { tipo: 'etapa', id_sessao: SESSAO, etapa: 'nome', ordem: 1, segundos: 0 } } }), 201, 1);
    marcar(!!c[0] && Object.keys(c[0].corpo.pacote.medicao).join() === 'tipo,id_sessao,etapa,ordem,segundos', 'medição: sem as utm, o pacote vai sem elas (o banco grava vazio)'); }
  await caso('medição: chute (ordem 11, como numeros)', pedidoMedicao({ corpo: etapa({ etapa: 'chute', ordem: 11 }) }), 201, 1);
  await caso('medição: relatório (ordem 18)', pedidoMedicao({ corpo: etapa({ etapa: 'relatorio', ordem: 18, segundos: DURACAO_SEMANA }) }), 201, 1);
  await caso('medição: barreira aceita', pedidoMedicao({ corpo: barreira() }), 201, 1);
  for (const campo of ['nome', 'email', 'telefone']) for (const motivo of ['vazio', 'curto', 'formato', 'incompleto']) {
    if (conferirMedicao(barreira({ campo, motivo })) !== null) marcar(false, 'medição: barreira ' + campo + ' · ' + motivo + ' devia passar');
  }
  await caso('medição: cookies aceitou', pedidoMedicao({ corpo: cookies() }), 201, 1);
  await caso('medição: cookies recusou, da equipe', pedidoMedicao({ corpo: cookies({ escolha: 'recusou', equipe: false }) }), 201, 1);

  // as utm: nunca recusam; fora da lista ou do formato, vazias, e só os nomes no registro
  { const antes = registros.length;
    const { chamadas: c } = await caso('medição: utm fora da lista e do formato: grava vazias',
      pedidoMedicao({ corpo: etapa({ utm_source: 'tiktok', utm_campaign: 7, utm_medium: ' CPC ', utm_content: 'com espaço', utm_term: null }) }), 201, 1);
    const m = c[0] && c[0].corpo.pacote.medicao;
    marcar(!!m && m.utm_source === '' && m.utm_campaign === '' && m.utm_medium === 'cpc' && m.utm_content === '' && m.utm_term === ''
      && registros.slice(antes).includes('[garcom] medicao: saneado: utm_source, utm_campaign, utm_medium, utm_content, utm_term'),
      'medição: utm saneadas como no evento (fora da lista, vazia; texto livre em minúsculas ou vazio), só os nomes no registro'); }
  { const p = barreira(); const antes = JSON.stringify(p); sanearMedicao(p);
    marcar(JSON.stringify(p) === antes, 'medição: a barreira e os cookies não passam pelo saneamento das utm'); }

  // portaria: origem, método, tamanho (1 KB), formato
  await caso('medição: outra origem', pedidoMedicao({ origem: 'https://outro.exemplo.invalid', corpo: etapa() }), 403, 0);
  marcar(contada('origem'), 'medição: recusa de origem contada (medicao, origem)');
  await caso('medição: método GET', pedidoMedicao({ metodo: 'GET', tipo: null }), 405, 0);
  await caso('medição: corpo que não é JSON declarado (o sendBeacon de texto)', pedidoMedicao({ corpo: JSON.stringify(etapa()), tipo: 'text/plain' }), 415, 0);
  await caso('medição: JSON quebrado', pedidoMedicao({ corpo: '{"medicao":' }), 400, 0);
  { const p = etapa({ utm_term: 'x'.repeat(100), utm_content: 'y'.repeat(100), utm_medium: 'z'.repeat(100) });
    marcar(JSON.stringify(p).length < 1024, 'medição: a maior etapa válida (três utm livres de 100) cabe em 1 KB (' + JSON.stringify(p).length + ' bytes)');
    await caso('medição: a maior etapa válida passa', pedidoMedicao({ corpo: p }), 201, 1); }
  { const p = etapa(); p.medicao.id_sessao = 'sessao-' + 'x'.repeat(1100);
    await caso('medição: pacote grande demais (mais de 1 KB)', pedidoMedicao({ corpo: p }), 413, 0);
    marcar(contada('tamanho'), 'medição: recusa por tamanho contada'); }

  // o pacote: lista fechada, sessão no formato, campos só da lista, nunca dado de pessoa
  const recusados = [
    ['pacote que é lista', [etapa()], 'formato'],
    ['outra chave além de medicao', { ...etapa(), outra: 1 }, 'formato'],
    ['medicao que não é objeto', { medicao: 'etapa' }, 'formato'],
    ['pacote com pessoa', { ...etapa(), pessoa: { nome: 'TESTE Ana' } }, 'dado-de-pessoa'],
    ['nome dentro da medição', etapa({ nome: 'TESTE Ana' }), 'dado-de-pessoa'],
    ['e-mail dentro da medição', barreira({ email: 'ana@teste.invalid' }), 'dado-de-pessoa'],
    ['telefone dentro da medição', barreira({ telefone: '+55 (00) 90000-0001' }), 'dado-de-pessoa'],
    ['empresa dentro da medição', etapa({ empresa: 'TESTE Empresa' }), 'dado-de-pessoa'],
    ['valor da resposta dentro da medição', etapa({ valor: '50-a-100-mil' }), 'dado-de-pessoa'],
    ['resposta dentro da medição', etapa({ resposta: 'x' }), 'dado-de-pessoa'],
    ['faturamento dentro da medição', etapa({ faturamento: 'x' }), 'dado-de-pessoa'],
    ['respostas do quiz dentro da medição', etapa({ respostas: {} }), 'dado-de-pessoa'],
    ['tipo fora da lista (inicio_quiz)', etapa({ tipo: 'inicio_quiz' }), 'tipo'],
    ['tipo fora da lista (perda)', etapa({ tipo: 'perda' }), 'tipo'],
    ['sem tipo', { medicao: { id_sessao: SESSAO, etapa: 'nome', ordem: 1, segundos: 1 } }, 'tipo'],
    ['campo que a etapa não tem (ocorrido_em)', etapa({ ocorrido_em: '2026-12-04T12:00:00Z' }), 'campo-desconhecido'],
    ['campo da etapa na barreira (segundos)', barreira({ segundos: 3 }), 'campo-desconhecido'],
    ['utm nos cookies', cookies({ utm_source: 'meta-ads' }), 'campo-desconhecido'],
    ['sem sessão', { medicao: { tipo: 'cookies', escolha: 'aceitou' } }, 'sessao'],
    ['sessão fora do formato', etapa({ id_sessao: 'abc' }), 'sessao'],
    ['sessão com maiúsculas', etapa({ id_sessao: 'sessao-ABC' }), 'sessao'],
    ['sessão que não é texto', cookies({ id_sessao: 7 }), 'sessao'],
    ['equipe em texto', etapa({ equipe: 'true' }), 'equipe'],
    ['equipe nula', cookies({ equipe: null }), 'equipe'],
    ['etapa fora da lista (abertura)', etapa({ etapa: 'abertura', ordem: 0 }), 'etapa'],
    ['etapa fora da lista (erro)', etapa({ etapa: 'erro', ordem: 19 }), 'etapa'],
    ['etapa fora da lista (relatorio-nao)', etapa({ etapa: 'relatorio-nao', ordem: 18 }), 'etapa'],
    ['etapa com hífen (quem-marca, o nome da tela)', etapa({ etapa: 'quem-marca', ordem: 5 }), 'etapa'],
    ['etapa que é nome de propriedade (constructor)', etapa({ etapa: 'constructor', ordem: 1 }), 'etapa'],
    ['etapa que não é texto', etapa({ etapa: 3, ordem: 3 }), 'etapa'],
    ['ordem em texto', etapa({ ordem: '3' }), 'ordem'],
    ['sem ordem', (() => { const p = etapa(); delete p.medicao.ordem; return p; })(), 'ordem'],
    ['segundos negativos', etapa({ segundos: -1 }), 'segundos'],
    ['segundos com fração', etapa({ segundos: 4.5 }), 'segundos'],
    ['segundos em texto', etapa({ segundos: '41' }), 'segundos'],
    ['segundos acima de uma semana', etapa({ segundos: DURACAO_SEMANA + 1 }), 'segundos'],
    ['campo barrado fora da lista (empresa)', barreira({ campo: 'empresa' }), 'barreira'],
    ['campo barrado fora da lista (tel)', barreira({ campo: 'tel' }), 'barreira'],
    ['motivo da barreira fora da lista', barreira({ motivo: 'invalido' }), 'barreira'],
    ['barreira sem motivo', (() => { const p = barreira(); delete p.medicao.motivo; return p; })(), 'barreira'],
    ['escolha fora da lista (aceito)', cookies({ escolha: 'aceito' }), 'escolha'],
    ['cookies sem escolha', { medicao: { tipo: 'cookies', id_sessao: SESSAO } }, 'escolha']
  ];
  for (const [nome, corpo, motivo] of recusados) {
    const antes = registros.length;
    await caso('medição recusada: ' + nome, pedidoMedicao({ corpo }), 422, 0);
    marcar(contada(motivo) && registros.slice(antes).includes('[garcom] medicao: recusado: ' + motivo),
      'medição recusada (' + nome + '): motivo ' + motivo + ', contado no banco só com porta e motivo');
  }

  // o limite por IP: o limitador do evento, com a chave "medicao:" e o IP (uma conta à parte da do evento)
  const pedidosAoLimitador = [];
  const limitador = passa => ({ async limit(o) { pedidosAoLimitador.push(o); return { success: passa }; } });
  const comIp = (req, ip) => { const h = new Headers(req.headers); h.set('CF-Connecting-IP', ip); return new Request(req, { headers: h }); };
  const r = await caso('medição: limite por IP estourado', comIp(pedidoMedicao({ corpo: etapa() }), '203.0.113.21'), 429, 0, { env: { ...ENV, LIMITE_EVENTO: limitador(false) } });
  marcar(r.r.headers.get('Retry-After') === '60' && contada('limite'), 'medição: 429 com Retry-After: 60, e a recusa contada como limite');
  marcar(pedidosAoLimitador.length === 1 && pedidosAoLimitador[0].key === 'medicao:203.0.113.21',
    'medição: a chave do limitador é "medicao:" e o IP, separada da do evento');
  pedidosAoLimitador.length = 0;
  await caso('evento: o mesmo limitador, a chave continua só o IP', comIp(pedido({ corpo: ev26(), caminho: '/api/evento' }), '203.0.113.22'), 201, 1, { env: { ...ENV, LIMITE_EVENTO: limitador(true) } });
  marcar(pedidosAoLimitador.length === 1 && pedidosAoLimitador[0].key === '203.0.113.22', 'evento: a chave do limitador não mudou (só o IP)');
  await caso('medição: o limitador do fim do quiz não vale para ela', pedidoMedicao({ corpo: etapa() }), 201, 1, { env: { ...ENV, LIMITE_FIM_QUIZ: limitador(false) } });
  await caso('medição: limitador em falha, a medição passa', pedidoMedicao({ corpo: etapa() }), 201, 1, { env: { ...ENV, LIMITE_EVENTO: { async limit() { throw new Error('fora'); } } } });
  marcar(!registros.some(l => l.includes('203.0.113.')), 'medição: o IP não vai ao registro do garçom');

  // o banco: recusa (400, 409) e falha, sem vazar detalhe; cada uma contada
  respostaDoBanco = { status: 400 };
  await caso('medição: banco recusou (400)', pedidoMedicao({ corpo: etapa() }), 422, 1);
  marcar(contada('banco-recusou'), 'medição: recusa do banco contada: banco-recusou');
  respostaDoBanco = { status: 409 };
  await caso('medição: banco recusou (409)', pedidoMedicao({ corpo: etapa() }), 422, 1);
  respostaDoBanco = { status: 500 };
  await caso('medição: banco falhou', pedidoMedicao({ corpo: etapa() }), 502, 1);
  marcar(contada('banco-falhou'), 'medição: falha do banco contada: banco-falhou');
  respostaDoBanco = { falha: true };
  await caso('medição: banco fora do ar', pedidoMedicao({ corpo: barreira() }), 502, 1);
  respostaDoBanco = { status: 204 };
  // a cota do dia cheia: o banco aceita e não grava (204), o garçom responde 201 como sempre
  await caso('medição: com a cota do dia cheia, o banco responde 204 e o garçom 201', pedidoMedicao({ corpo: cookies() }), 201, 1);

  // as outras portas não aceitam a medição, e a medição não aceita o evento
  await caso('medição mandada para /api/evento', pedido({ corpo: etapa(), caminho: '/api/evento' }), 422, 0);
  await caso('evento mandado para /api/medicao', pedidoMedicao({ corpo: ev26() }), 422, 0);
  marcar(contada('formato'), 'evento mandado à medição: recusado por formato');
  await caso('medição mandada para /api/fim-quiz', pedido({ corpo: etapa() }), 422, 0);
  await caso('rota parecida (/api/medicao/)', pedido({ corpo: etapa(), caminho: '/api/medicao/' }), 404, 0);
  await caso('rota parecida (/api/medicoes)', pedido({ corpo: etapa(), caminho: '/api/medicoes' }), 404, 0);
}

// ════════ v9 (pedido 30, #140): a marca do clique da Meta na visita ════════

// 30. A visita manda o fbclid inteiro; o garçom grava a marca (HMAC-SHA256 com a chave, 32 caracteres hexadecimais)
let gravacaoMarca = null;
const CHAVE_MARCA = randomBytes(32).toString('hex');  // sorteada agora, só na memória
{
  const ENV_MARCA = { ...ENV, CHAVE_MARCA_DO_CLIQUE: CHAVE_MARCA };
  const marcaEsperada = (codigo, chave = CHAVE_MARCA) => createHmac('sha256', chave).update(codigo).digest('hex').slice(0, 32);
  const MARCA = /^[0-9a-f]{32}$/;
  const ultimaRecusa = () => recusasContadas.length === 1 ? recusasContadas[0].corpo : null;
  const contada = motivo => { const c = ultimaRecusa(); return !!c && c.porta === 'evento' && c.motivo === motivo && Object.keys(c).join() === 'porta,motivo'; };
  const visita = (extra = {}) => ({ evento: { tipo: 'visita', funil: 'funil-01', entrega: 'landing-page-02', versao_entrega: 1,
    utm_source: 'meta-ads', utm_campaign: 'funil-01', id_sessao: 'sessao-teste-v9', ocorrido_em: new Date().toISOString(), ...extra } });
  const gravado = c => c[0] && c[0].corpo.pacote.evento;
  const CODIGOS = ['IwAR0abc_DEF-123', 'IwAR0abc_DEF-124', 'IwZXh0bgNhZW0BMABhZGlkAasdf_GHJ-kl'];
  const brutosUsados = [...CODIGOS];

  // a marca no lugar do código: o formato, o valor refeito à parte e nunca o código
  let { chamadas: c } = await caso('v9: visita com o fbclid, com a chave no cofre', pedidoEvento({ corpo: visita({ fbclid: CODIGOS[0] }) }), 201, 1, { env: ENV_MARCA });
  gravacaoMarca = c[0];
  let e = gravado(c);
  marcar(!!e && MARCA.test(e.fbclid) && e.fbclid === marcaEsperada(CODIGOS[0]) && e.fbclid !== CODIGOS[0] && !JSON.stringify(c[0].corpo).includes(CODIGOS[0]),
    'v9: a visita grava a marca (32 caracteres hexadecimais, o HMAC-SHA256 do código com a chave), nunca o código');
  marcar(recusasContadas.length === 0, 'v9: a visita com a marca não conta recusa');
  const m1 = e && e.fbclid;
  // o mesmo clique dá a mesma marca; cada clique, uma marca diferente
  ({ chamadas: c } = await caso('v9: o mesmo clique de novo (outra página)', pedidoEvento({ corpo: visita({ fbclid: CODIGOS[0], entrega: 'quiz-01', versao_entrega: 3 }) }), 201, 1, { env: ENV_MARCA }));
  marcar(gravado(c) && gravado(c).fbclid === m1, 'v9: o mesmo código dá a mesma marca, em qualquer página');
  ({ chamadas: c } = await caso('v9: outro clique, código quase igual', pedidoEvento({ corpo: visita({ fbclid: CODIGOS[1] }) }), 201, 1, { env: ENV_MARCA }));
  const m2 = gravado(c) && gravado(c).fbclid;
  ({ chamadas: c } = await caso('v9: outro clique, código longo', pedidoEvento({ corpo: visita({ fbclid: CODIGOS[2] }) }), 201, 1, { env: ENV_MARCA }));
  const m3 = gravado(c) && gravado(c).fbclid;
  marcar(MARCA.test(m2) && MARCA.test(m3) && new Set([m1, m2, m3]).size === 3 && m2 === marcaEsperada(CODIGOS[1]) && m3 === marcaEsperada(CODIGOS[2]),
    'v9: cada clique dá uma marca diferente (três códigos, três marcas)');
  // com outra chave, o mesmo código dá outra marca: sem a chave, ninguém refaz a marca a partir do código
  const outraChave = randomBytes(32).toString('hex');
  ({ chamadas: c } = await caso('v9: o mesmo código com outra chave no cofre', pedidoEvento({ corpo: visita({ fbclid: CODIGOS[0] }) }), 201, 1, { env: { ...ENV, CHAVE_MARCA_DO_CLIQUE: outraChave } }));
  marcar(gravado(c) && MARCA.test(gravado(c).fbclid) && gravado(c).fbclid !== m1 && gravado(c).fbclid === marcaEsperada(CODIGOS[0], outraChave),
    'v9: com outra chave, o mesmo código dá outra marca');
  ({ chamadas: c } = await caso('v9: de volta à primeira chave', pedidoEvento({ corpo: visita({ fbclid: CODIGOS[0] }) }), 201, 1, { env: ENV_MARCA }));
  marcar(gravado(c) && gravado(c).fbclid === m1, 'v9: a chave guardada na memória do Worker acompanha a troca da chave no cofre');
  // espaços em volta saem antes da marca
  ({ chamadas: c } = await caso('v9: fbclid com espaços em volta', pedidoEvento({ corpo: visita({ fbclid: '  ' + CODIGOS[0] + ' ' }) }), 201, 1, { env: ENV_MARCA }));
  marcar(gravado(c) && gravado(c).fbclid === m1, 'v9: os espaços em volta saem antes da marca (a mesma marca)');
  // a landing com a origem completa e a marca: as cinco utm e o fbclid passam juntos
  ({ chamadas: c } = await caso('v9: visita da landing com as cinco utm e o fbclid', pedidoEvento({ corpo: visita({ utm_medium: 'Paid_Social', utm_content: 'video-01', utm_term: 'donos de empresa', fbclid: CODIGOS[1] }) }), 201, 1, { env: ENV_MARCA }));
  e = gravado(c);
  marcar(!!e && e.utm_source === 'meta-ads' && e.utm_campaign === 'funil-01' && e.utm_medium === 'paid_social' && e.utm_content === 'video-01' && e.utm_term === '' && e.fbclid === m2,
    'v9: a visita grava a origem completa (utm_medium em minúsculas, utm_term fora do formato vazia) e a marca');

  // sem a chave, ou com uma chave curta: a visita grava, sem o fbclid, e o registro diz só o motivo
  for (const [nome, envSem] of [['sem a chave no cofre', ENV], ['com a chave vazia', { ...ENV, CHAVE_MARCA_DO_CLIQUE: '' }],
    ['com a chave curta (31)', { ...ENV, CHAVE_MARCA_DO_CLIQUE: CHAVE_MARCA.slice(0, 31) }], ['com a chave que não é texto', { ...ENV, CHAVE_MARCA_DO_CLIQUE: 12345 }]]) {
    const antes = registros.length;
    ({ chamadas: c } = await caso('v9: visita com o fbclid, ' + nome, pedidoEvento({ corpo: visita({ fbclid: CODIGOS[0] }) }), 201, 1, { env: envSem }));
    marcar(gravado(c) && !('fbclid' in gravado(c)) && recusasContadas.length === 0 && registros.slice(antes).includes('[garcom] evento: saneado: fbclid: sem-chave'),
      'v9: ' + nome + ', a visita grava sem o fbclid (o banco grava vazio), sem recusa, e o registro diz "fbclid: sem-chave"');
  }
  // com a chave de 32 caracteres exatos, a marca sai
  ({ chamadas: c } = await caso('v9: visita com o fbclid, chave de 32 caracteres', pedidoEvento({ corpo: visita({ fbclid: CODIGOS[0] }) }), 201, 1, { env: { ...ENV, CHAVE_MARCA_DO_CLIQUE: CHAVE_MARCA.slice(0, 32) } }));
  marcar(gravado(c) && gravado(c).fbclid === marcaEsperada(CODIGOS[0], CHAVE_MARCA.slice(0, 32)), 'v9: com a chave de 32 caracteres, a marca sai');

  // o código fora do formato: a visita grava sem o fbclid, sem recusa
  for (const [nome, v] of [['com espaço no meio', 'IwAR0 abc'], ['com acento', 'IwAR0abcé'], ['com ponto', 'IwAR0.abc'], ['de 501 caracteres', 'a'.repeat(501)],
    ['número', 123456], ['nulo', null], ['lista', ['IwAR0abc']], ['objeto', { v: 'IwAR0abc' }], ['só espaços', '   ']]) {
    if (typeof v === 'string' && v.trim() !== '') brutosUsados.push(v.trim());
    const antes = registros.length;
    ({ chamadas: c } = await caso('v9: fbclid fora do formato (' + nome + ')', pedidoEvento({ corpo: visita({ fbclid: v }) }), 201, 1, { env: ENV_MARCA }));
    marcar(gravado(c) && !('fbclid' in gravado(c)) && recusasContadas.length === 0 && registros.slice(antes).includes('[garcom] evento: saneado: fbclid: formato'),
      'v9: fbclid fora do formato (' + nome + '): a visita grava sem ele, sem recusa, e o registro diz "fbclid: formato"');
  }
  // o fbclid de 500 caracteres ainda é aceito e vira marca
  ({ chamadas: c } = await caso('v9: fbclid de 500 caracteres', pedidoEvento({ corpo: visita({ fbclid: 'b'.repeat(500) }) }), 201, 1, { env: ENV_MARCA }));
  brutosUsados.push('b'.repeat(500));
  marcar(gravado(c) && gravado(c).fbclid === marcaEsperada('b'.repeat(500)), 'v9: fbclid de 500 caracteres vira marca');
  // vazio: nada para marcar, nada no registro
  { const antes = registros.length;
    ({ chamadas: c } = await caso('v9: fbclid vazio', pedidoEvento({ corpo: visita({ fbclid: '' }) }), 201, 1, { env: ENV_MARCA }));
    marcar(gravado(c) && !('fbclid' in gravado(c)) && !registros.slice(antes).some(r => r.includes('fbclid')), 'v9: fbclid vazio: a visita grava sem ele, e o registro não diz nada'); }
  // sem o campo: a visita de antes, igual
  { const semCodigo = visita();
    ({ chamadas: c } = await caso('v9: visita sem o fbclid, com a chave', pedidoEvento({ corpo: semCodigo }), 201, 1, { env: ENV_MARCA }));
    marcar(gravado(c) && JSON.stringify(c[0].corpo) === JSON.stringify({ pacote: semCodigo }), 'v9: a visita sem fbclid vai ao banco exatamente como veio'); }

  // se a conta falhar, a visita grava sem o fbclid
  { const original = crypto.subtle.sign;
    crypto.subtle.sign = async () => { throw new Error('falha simulada'); };
    const antes = registros.length;
    try {
      ({ chamadas: c } = await caso('v9: a conta da marca falha (simulado)', pedidoEvento({ corpo: visita({ fbclid: CODIGOS[0] }) }), 201, 1, { env: ENV_MARCA }));
    } finally { crypto.subtle.sign = original; }
    marcar(gravado(c) && !('fbclid' in gravado(c)) && registros.slice(antes).includes('[garcom] evento: saneado: fbclid: falhou'),
      'v9: se a conta falhar, a visita grava sem o fbclid, e o registro diz "fbclid: falhou"'); }

  // o início do quiz e o clique no fim do quiz continuam sem fbclid: recusa visível e contada
  for (const tipo of ['inicio_quiz', 'interesse_pos_relatorio']) {
    const p = evento(tipo); p.evento.fbclid = CODIGOS[0];
    const antes = registros.length;
    await caso('v9: ' + tipo + ' com fbclid', pedidoEvento({ corpo: p }), 422, 0, { env: ENV_MARCA });
    marcar(contada('fbclid-fora-do-tipo') && registros.slice(antes).includes('[garcom] evento: recusado: fbclid-fora-do-tipo'),
      'v9: ' + tipo + ' com fbclid recusado e contado: fbclid-fora-do-tipo');
    const q = evento(tipo); q.evento.fbclid = '';
    await caso('v9: ' + tipo + ' com fbclid vazio', pedidoEvento({ corpo: q }), 422, 0, { env: ENV_MARCA });
  }

  // o fim do quiz não muda: grava o código inteiro, mesmo com a chave no cofre (#121)
  { const p = copia(); p.evento.fbclid = CODIGOS[2];
    ({ chamadas: c } = await caso('v9: fim do quiz com o fbclid, com a chave no cofre', pedido({ corpo: p }), 201, 1, { env: ENV_MARCA }));
    marcar(c[0] && c[0].funcao === 'registrar_fim_quiz' && c[0].corpo.pacote.evento.fbclid === CODIGOS[2], 'v9: o fim do quiz continua gravando o código inteiro (#121)'); }

  // o código inteiro nunca foi a registrar_evento, e nem ele nem a chave foram ao registro
  const visitas = todasAsChamadas.filter(x => x.funcao === 'registrar_evento');
  marcar(visitas.length > 0 && visitas.every(x => brutosUsados.every(b => !JSON.stringify(x.corpo).includes(b))),
    'v9: nenhum código inteiro chegou a registrar_evento (' + visitas.length + ' gravações de evento conferidas)');
  marcar(visitas.every(x => !('fbclid' in x.corpo.pacote.evento) || (x.corpo.pacote.evento.tipo === 'visita' && MARCA.test(x.corpo.pacote.evento.fbclid))),
    'v9: todo fbclid que foi a registrar_evento é uma marca, e só na visita');
  marcar(registros.every(r => brutosUsados.every(b => !r.includes(b)) && !r.includes(CHAVE_MARCA) && !r.includes(outraChave)),
    'v9: o registro do garçom nunca leva o código inteiro nem a chave da marca');
  marcar(todasAsChamadas.every(x => !JSON.stringify(x).includes(CHAVE_MARCA) && !JSON.stringify(x).includes(outraChave)),
    'v9: a chave da marca nunca sai do garçom (nenhuma chamada ao banco a leva)');
}

// ════════ Conferências gerais ════════

marcar(semNoindex.length === 0, 'X-Robots-Tag: noindex em toda resposta' + (semNoindex.length ? ' (faltou em: ' + semNoindex.join('; ') + ')' : ''));
marcar(comCors.length === 0, 'nenhuma resposta com cabeçalho de CORS (v4; 22.2)' + (comCors.length ? ' (veio em: ' + comCors.join('; ') + ')' : ''));
{ const publicas = todasAsChamadas.filter(c => ['registrar_fim_quiz', 'registrar_evento', 'registrar_medicao'].includes(c.funcao));
  const usouSecreta = publicas.some(c => Object.values(c.cabecalhos).some(v => String(v).includes(SECRETA)));
  const soAsQuatro = todasAsChamadas.every(c => ['registrar_fim_quiz', 'registrar_evento', 'registrar_medicao', 'leads_para_planilha'].includes(c.funcao));
  marcar(publicas.length > 0 && publicas.some(c => c.funcao === 'registrar_medicao') && !usouSecreta && soAsQuatro,
    'as três portas públicas nunca usaram a chave secreta, e o garçom só chamou as quatro funções (' + todasAsChamadas.length + ' chamadas)');
  marcar(todasAsRecusas.every(c => c.funcao === 'registrar_recusa' && c.cabecalhos.apikey === PUBLICAVEL), 'v7: a contagem das recusas só chamou registrar_recusa, com a publicável (' + todasAsRecusas.length + ' contagens)'); }

// O registro do garçom não leva dado pessoal, cursor nem segredo
const pessoais = [PACOTE_EXEMPLO.pessoa.nome, PACOTE_EXEMPLO.pessoa.email, PACOTE_EXEMPLO.pessoa.telefone, 'TESTE', 'teste.invalid'];
for (const l of LEADS_FALSOS) pessoais.push(l.nome, l.email, l.telefone, l.id_pessoa, l.cursor_gravado_em);
const segredos = [PUBLICAVEL, SECRETA, CHAVE_PLANILHA, CHAVE_MARCA];
const registroLimpo = registros.every(r => pessoais.every(d => !r.includes(d)) && segredos.every(s => !r.includes(s)) && !/2026-11-08T/.test(r));
marcar(registroLimpo, 'registro do garçom sem dado pessoal, sem cursor e sem segredo (' + registros.length + ' linhas)');
marcar(registros.length > 0 && registros.every(r => /^\[garcom\] [a-z0-9 :,_-]+$/.test(r)), 'registro do garçom só com códigos e contagens');

console.log = logOriginal;
for (const r of resultados) console.log(r.linha);
console.log('');
console.log('O que seria gravado no caso do exemplo (fetch falso, nada saiu da máquina):');
console.log('  endereço: ' + gravacaoExemplo.endereco.replace(ENV.SUPABASE_URL, '{SUPABASE_URL}'));
console.log('  método: ' + gravacaoExemplo.metodo + ' · cabeçalhos: ' + Object.keys(gravacaoExemplo.cabecalhos).join(', '));
console.log('  pessoa: ' + Object.keys(gravacaoExemplo.corpo.pacote.pessoa).join(', '));
console.log('  evento: ' + Object.keys(gravacaoExemplo.corpo.pacote.evento).join(', '));
const e = gravacaoExemplo.corpo.pacote.evento;
console.log('  etiquetas: ' + [e.funil, e.entrega, 'v' + e.versao_entrega, e.utm_source, e.utm_campaign].join(', ') + ' · lead score ' + e.lead_score_nota + ', faixa ' + e.lead_score_faixa);
console.log('O que seria gravado na visita (fetch falso):');
console.log('  endereço: ' + gravacaoEvento.endereco.replace(ENV.SUPABASE_URL, '{SUPABASE_URL}'));
console.log('  método: ' + gravacaoEvento.metodo + ' · cabeçalhos: ' + Object.keys(gravacaoEvento.cabecalhos).join(', '));
console.log('  pacote: ' + Object.keys(gravacaoEvento.corpo.pacote).join(', ') + ' · evento: ' + Object.keys(gravacaoEvento.corpo.pacote.evento).join(', '));
console.log('O que seria gravado numa visita com o fbclid (v9, fetch falso; a marca muda a cada rodada, com a chave sorteada):');
console.log('  evento: ' + Object.keys(gravacaoMarca.corpo.pacote.evento).join(', ') + ' · fbclid: ' + gravacaoMarca.corpo.pacote.evento.fbclid.length + ' caracteres hexadecimais');
console.log('O que seria gravado numa etapa vista (v8, fetch falso):');
console.log('  endereço: ' + gravacaoMedicao.endereco.replace(ENV.SUPABASE_URL, '{SUPABASE_URL}'));
console.log('  método: ' + gravacaoMedicao.metodo + ' · cabeçalhos: ' + Object.keys(gravacaoMedicao.cabecalhos).join(', '));
console.log('  corpo: ' + JSON.stringify(gravacaoMedicao.corpo));
const leitura = todasAsChamadas.find(c => c.funcao === 'leads_para_planilha');
console.log('O que seria pedido pela porta privada (fetch falso):');
console.log('  endereço: ' + leitura.endereco.replace(ENV.SUPABASE_URL, '{SUPABASE_URL}'));
console.log('  método: ' + leitura.metodo + ' · cabeçalhos: ' + Object.keys(leitura.cabecalhos).join(', ') + ' · corpo: ' + Object.keys(leitura.corpo).join(', '));
const falhas = resultados.filter(r => !r.ok).length;
console.log('');
console.log(falhas ? 'Falharam ' + falhas + ' de ' + resultados.length : 'Tudo certo: ' + resultados.length + ' de ' + resultados.length + ' conferências passaram');
process.exit(falhas ? 1 : 0);
