// A planilha do SDR no ensaio geral (etapa 25): roda entregas/planilha-sdr-funil-01/Codigo.gs com o
// Google de mentira (teste/falsos.mjs) contra o garçom que está rodando em 127.0.0.1.
// Parte de nucleo/ferramentas/ensaio/ (id ensaio-prototipo-funil-01, v20, rascunho; ver README.md).
// v12: o estado traz também a aba respostas (planilha do SDR v3) e a ordem das abas.
// v20 (Codigo.gs v7; pedido 27): a fila com 21 colunas (qualificado na 21) e o aviso no WhatsApp, com a Evolution API de
// mentira aqui mesmo, neste processo (evolutionFalsa, de teste/falsos.mjs): o pedido à Evolution nem sai do processo, e a
// chave e o número do aviso são de mentira, gerados aqui. O estado traz os avisos mandados (o texto, e se a chave e o número
// eram os certos, sem mostrar nenhum dos dois).
//
// Roda em outro processo, chamado por ensaio.mjs: o UrlFetchApp do Google é síncrono, e o de
// mentira também (a linha principal deste processo fica parada esperando a resposta). Assim o
// processo do ensaio, onde moram o banco e o Supabase de mentira, continua livre para atender.
//
// Recebe pelo ambiente: ENSAIO_PORTA_GARCOM e ENSAIO_CHAVE_PLANILHA (de mentira, gerada pelo ensaio).
// Lê um comando por linha na entrada (instalar, buscar, esquecer-cursor, estado, sair) e responde
// uma linha JSON na saída para cada um. Nada sai de 127.0.0.1.

import { createInterface } from 'node:readline';
import { randomBytes } from 'node:crypto';
import { criarFalsos, carregarCodigo, criarUrlFetchSincrono, evolutionFalsa, URL_EVOLUTION } from '../../../entregas/planilha-sdr-funil-01/teste/falsos.mjs';

const URL_DE_MENTIRA = 'https://garcom.teste.invalid';
const PORTA = process.env.ENSAIO_PORTA_GARCOM;
const CHAVE = process.env.ENSAIO_CHAVE_PLANILHA;
if (!/^[0-9]+$/.test(PORTA || '') || !CHAVE) {
  console.log(JSON.stringify({ erro: 'faltou ENSAIO_PORTA_GARCOM ou ENSAIO_CHAVE_PLANILHA' }));
  process.exit(1);
}

const http = criarUrlFetchSincrono({
  traduzir: (u) => {
    if (!u.startsWith(URL_DE_MENTIRA + '/')) throw new Error('endereco fora do ensaio');
    return 'http://127.0.0.1:' + PORTA + u.slice(URL_DE_MENTIRA.length);
  }
});
// v20: a Evolution de mentira atende o endereço da Evolution do Codigo.gs; todo o resto vai ao garçom local, como antes
const evolution = evolutionFalsa();
const CHAVE_EVOLUTION = 'evolution-de-mentira-' + randomBytes(12).toString('hex');
const NUMERO_DO_AVISO = '5500900000099';
const urlFetch = (u, opcoes) => String(u).startsWith(URL_EVOLUTION + '/') ? evolution.atender(u, opcoes) : http.urlFetch(u, opcoes);
const falsos = criarFalsos({
  propriedades: { GARCOM_URL: URL_DE_MENTIRA, CHAVE_PLANILHA: CHAVE, EVOLUTION_KEY: CHAVE_EVOLUTION, AVISO_NUMEROS: NUMERO_DO_AVISO },
  urlFetch
});
const gs = carregarCodigo(falsos);
const copia = (v) => JSON.parse(JSON.stringify(v));

function estado() {
  const aba = falsos.estado.abas.find(a => a.getName() === 'fila');
  const ultima = aba ? aba.getLastRow() : 0;
  const linhas = [];
  for (let n = 2; n <= ultima; n++) linhas.push(aba.linha(n, 21));
  const abaR = falsos.estado.abas.find(a => a.getName() === 'respostas');
  const ultimaR = abaR ? abaR.getLastRow() : 0;
  const linhasRespostas = [];
  for (let n = 2; n <= ultimaR; n++) linhasRespostas.push(abaR.linha(n, 24));
  return {
    cabecalho: aba ? aba.linha(1, 21) : null,
    linhas,
    abas: falsos.estado.abas.map(a => a.getName()),
    cabecalho_respostas: abaR ? abaR.linha(1, 24) : null,
    linhas_respostas: linhasRespostas,
    registros: falsos.estado.registros.slice(),
    gatilhos: falsos.estado.gatilhos.map(g => ({ funcao: g.funcao, minutos: g.minutos })),
    tem_cursor: !!falsos.estado.propriedades.CURSOR_GRAVADO_EM && !!falsos.estado.propriedades.CURSOR_ID_PESSOA,
    chamadas: falsos.estado.chamadas.length,
    // v20: os avisos no WhatsApp que a planilha mandou à Evolution de mentira, na ordem
    avisos: evolution.mensagens.map(m => ({ caminho: new URL(m.url).origin === URL_EVOLUTION ? new URL(m.url).pathname : 'fora da Evolution',
      metodo: String(m.metodo || ''), chave_certa: m.apikey === CHAVE_EVOLUTION, numero_certo: m.numero === NUMERO_DO_AVISO, texto: m.texto })),
    chave_evolution_fora_do_lugar: falsos.estado.registros.some(t => t.includes(CHAVE_EVOLUTION)) || evolution.mensagens.some(m => String(m.texto).includes(CHAVE_EVOLUTION))
  };
}

const COMANDOS = {
  instalar: () => copia(gs.instalar()),
  // v20: como o buscarLeadsNovos do gatilho (a busca e depois o aviso no WhatsApp), mas sem lançar o erro no fim, para o ensaio
  // ler a situação (nao-autorizado, erro-garcom...) no resultado
  buscar: () => { const r = gs.buscar_(); gs.avisarLeadsNovos_(r.novos, r.recuperados); return copia(r); },
  'esquecer-cursor': () => {
    delete falsos.estado.propriedades.CURSOR_GRAVADO_EM;
    delete falsos.estado.propriedades.CURSOR_ID_PESSOA;
    return { ok: true };
  },
  estado
};

const leitor = createInterface({ input: process.stdin });
leitor.on('line', (linha) => {
  const comando = linha.trim();
  if (comando === 'sair') { http.fechar(); process.exit(0); }
  let saida;
  try {
    saida = COMANDOS[comando] ? { ok: true, resultado: COMANDOS[comando]() } : { ok: false, erro: 'comando desconhecido' };
  } catch (e) {
    saida = { ok: false, erro: String(e && e.message || e) };
  }
  process.stdout.write(JSON.stringify(saida) + '\n');
});
leitor.on('close', () => { http.fechar(); process.exit(0); });
