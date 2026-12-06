// Medição com o Google nas páginas do protótipo do funil-01: o aceite no clique e o Tag Manager · Node, sem dependências
// id: prototipo-funil-01 · versao 27 · rascunho · otavio: pendente (ver README.md desta pasta)
// v27 (#135, 06/12/2026; prompts/29-quiz-versao-b.md): o aviso de cookies sai. O consentimento é dado no clique num botão que
// leva ao quiz ("Fazer a Análise" e as chamadas da landing), marcado pela página com data-aceite, com a frase do bloco
// consentimento de entregas/documentos/aviso-de-cookies.md (v5) logo abaixo, desenhada pela própria página. O clique conta como
// "aceito": guarda a escolha como o "Aceitar" guardava e só então carrega o Tag Manager, do mesmo jeito. Não há recusa nem link
// "Cookies"; uma escolha "recusado" guardada antes da v27 só não carrega nada até o próximo clique, que a troca por "aceito".
// Até a v26, o bloco tinha o aviso com "Aceitar" e "Recusar", o link "Cookies" para reabrir e, na troca para "Recusar", a
// análise negada, os cookies _ga, _fbp e _fbc apagados e fbq('consent', 'revoke') (v19, #122).
// Usado pela montagem (montar-site.mjs, nos HTML montados, nunca nas entregas) e pelos testes do quiz e da landing
// (nucleo/ferramentas/prints/testar-quiz-01.js, que serve a página da entrega com o mesmo bloco, e testar-landing-02.js).
//
// O que faz (decisões #116, #122 e #135):
//   acrescentarMedicao(html) devolve o HTML com um bloco logo depois da <meta charset="utf-8">, entre os comentários
//   <!-- medicao: inicio --> e <!-- medicao: fim -->, nesta ordem:
//   1. o padrão de consentimento do Google com tudo negado (análise e os três de anúncio), antes de qualquer outro programa;
//   2. o programa do aceite: com "aceito" guardado, carrega o Tag Manager quando a página fica montada (DOMContentLoaded); sem
//      isso, nada. No clique em qualquer elemento com data-aceite (pego na fase de captura, antes do programa da página): guarda
//      "aceito", muda só a análise para concedida, tira o id_sessao do endereço da barra (a página já o leu), põe pagina_limpa e
//      origem_limpa (sem id_sessao e sem #) na camada de dados e só então carrega o gtm.js, uma vez.
// A frase do aceite vem do bloco ```consentimento de aviso-de-cookies.md; aqui ela só é lida e exportada, para a montagem e os
// testes conferirem a frase de cada página. O código do contêiner e o nome da chave vêm de medicao.json.
// O navegador guarda só a escolha, no localStorage; sem clique, nada. Nada do Google nem da Meta carrega antes do clique.

import { readFileSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const AQUI = dirname(fileURLToPath(import.meta.url));
const RAIZ = resolve(AQUI, '../..');
const CONFIG = JSON.parse(readFileSync(join(AQUI, 'medicao.json'), 'utf8'));
const DOC_AVISO = 'entregas/documentos/aviso-de-cookies.md';

export const CODIGO_GTM = CONFIG.codigo_gtm;
export const CHAVE_ESCOLHA = CONFIG.chave_do_navegador;
if (!/^GTM-[A-Z0-9]{4,12}$/.test(CODIGO_GTM || '')) throw new Error('medicao.json: codigo_gtm fora do formato GTM-XXXX');
if (!/^[a-z0-9_]{1,40}$/.test(CHAVE_ESCOLHA || '')) throw new Error('medicao.json: chave_do_navegador fora do formato');
// O carregador padrão do Google, sem o <noscript> (que carregaria sem consentimento). É o único endereço de fora permitido
// numa página montada, e só dentro do bloco (a conferência fica em montar-site.mjs).
export const CARREGADOR_GTM = 'https://www.googletagmanager.com/gtm.js?id=';
export const ENDERECO_GTM = CARREGADOR_GTM + CODIGO_GTM;
export const MARCA_INICIO = '<!-- medicao: inicio -->';
export const MARCA_FIM = '<!-- medicao: fim -->';
// "recusado" não é mais gravado desde a v27; fica aqui porque pode estar guardado num navegador de antes
export const ESCOLHAS = { aceitar: 'aceito', recusar: 'recusado' };
// A marca que a página põe em cada botão cujo clique é o aceite (#135)
export const MARCA_DO_ACEITE = 'data-aceite';

// ··· A frase do aceite, do documento (uma chave só, "frase: valor") ···
function lerConsentimento() {
  const md = readFileSync(join(RAIZ, DOC_AVISO), 'utf8').replace(/\r\n/g, '\n');
  const versao = (md.match(/^versao:\s*(\d+)\s*$/m) || [])[1];
  const bloco = md.match(/^```consentimento\n([\s\S]*?)^```\s*$/m);
  if (!bloco) throw new Error(DOC_AVISO + ': sem o bloco ```consentimento');
  const linhas = bloco[1].split('\n').filter(l => l.trim());
  if (linhas.length !== 1 || !linhas[0].startsWith('frase: ')) throw new Error(DOC_AVISO + ': o bloco consentimento tem de ter só a linha "frase: ..."');
  const frase = linhas[0].slice('frase: '.length).trim();
  if (!frase || /\{\{/.test(frase)) throw new Error(DOC_AVISO + ': frase vazia ou com marcador no bloco consentimento');
  const links = [...frase.matchAll(/\[([^\[\]]+)\]\(([^()\s]*)\)/g)];
  if (links.length !== 1) throw new Error(DOC_AVISO + ': a frase tem de ter um link só, no formato [texto](/caminho/)');
  const [inteiro, texto, endereco] = links[0];
  if (!/^\/[a-z0-9][a-z0-9\-\/]*$/.test(endereco)) throw new Error(DOC_AVISO + ': link para fora do site na frase (' + endereco + ')');
  const i = frase.indexOf(inteiro);
  return { versao: versao ? Number(versao) : null, antes: frase.slice(0, i), link: { texto, endereco }, depois: frase.slice(i + inteiro.length) };
}
const LIDO = lerConsentimento();
export const VERSAO_DO_AVISO = LIDO.versao;
// A frase em partes (o texto antes do link, o link e o texto depois) e o texto visível inteiro, para a montagem e os testes
export const FRASE_DO_ACEITE = { antes: LIDO.antes, link: LIDO.link, depois: LIDO.depois };
export const TEXTO_DO_ACEITE = LIDO.antes + LIDO.link.texto + LIDO.depois;

// ··· O bloco ···
// 1. O padrão de consentimento, antes de tudo: anúncio e análise negados. Anúncio nunca recebe update (#116).
const CONSENTIMENTO_PADRAO = `window.dataLayer = window.dataLayer || [];
function gtag(){dataLayer.push(arguments);}
gtag('consent', 'default', {ad_storage: 'denied', ad_user_data: 'denied', ad_personalization: 'denied', analytics_storage: 'denied'});`;

// 2. O programa do aceite. Sem comentário com endereço: a conferência da montagem só aceita o carregador dentro do bloco.
const PROGRAMA = `(function () {
  'use strict';
  var CHAVE = ${JSON.stringify(CHAVE_ESCOLHA)};
  var CODIGO = ${JSON.stringify(CODIGO_GTM)};
  var ACEITO = ${JSON.stringify(ESCOLHAS.aceitar)};
  var carregou = false;
  /* A escolha fica só no localStorage; o modo privado pode recusar, e aí a página só não lembra a escolha */
  function aceitoGuardado() {
    try { return window.localStorage.getItem(CHAVE) === ACEITO; } catch (e) { return false; }
  }
  function guardarAceite() {
    try { window.localStorage.setItem(CHAVE, ACEITO); } catch (e) {}
  }
  /* A busca sem o parâmetro id_sessao; os outros parâmetros ficam como estão */
  function semIdSessao(busca) {
    if (!busca || busca.charAt(0) !== '?') return '';
    var resto = busca.slice(1).split('&').filter(function (parte) {
      var nome = parte.split('=')[0];
      try { nome = decodeURIComponent(nome.replace(/\\+/g, ' ')); } catch (e) {}
      return nome !== 'id_sessao';
    }).join('&');
    return resto ? '?' + resto : '';
  }
  function paginaLimpa() { return location.origin + location.pathname + semIdSessao(location.search); }
  function origemLimpa() {
    var r = (document.referrer || '').split('#')[0], q = r.indexOf('?');
    return q < 0 ? r : r.slice(0, q) + semIdSessao(r.slice(q));
  }
  /* Tira o id_sessao do endereço da barra, com o mesmo # (a página já leu o código ao abrir e o guarda na memória da aba) */
  function limparEndereco() {
    var busca = semIdSessao(location.search);
    if (busca === location.search) return;
    try { history.replaceState(history.state, '', location.pathname + busca + location.hash); } catch (e) {}
  }
  /* O carregador padrão do Tag Manager, sem o noscript, uma vez só */
  function carregarTagManager() {
    if (carregou) return;
    carregou = true;
    (function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src='${CARREGADOR_GTM}'+i+dl;f.parentNode.insertBefore(j,f);})(window,document,'script','dataLayer',CODIGO);
  }
  function ligarMedicao() {
    if (carregou) return;
    window.gtag('consent', 'update', {analytics_storage: 'granted'});
    limparEndereco();
    window.dataLayer.push({pagina_limpa: paginaLimpa(), origem_limpa: origemLimpa()});
    carregarTagManager();
  }
  /* O aceite (#135): o clique num botão marcado com data-aceite, pego na captura, antes do programa da página (que pode levar
     a outra página logo em seguida). Guarda a escolha antes de carregar, para a página seguinte já abrir com ela */
  document.addEventListener('click', function (e) {
    var alvo = e.target && e.target.closest ? e.target.closest('[${MARCA_DO_ACEITE}]') : null;
    if (!alvo) return;
    guardarAceite();
    ligarMedicao();
  }, true);
  function iniciar() { if (aceitoGuardado()) ligarMedicao(); }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', iniciar);
  else iniciar();
})();`;

export function blocoDaMedicao() {
  return [
    MARCA_INICIO,
    '<script>\n' + CONSENTIMENTO_PADRAO + '\n</script>',
    '<script>\n' + PROGRAMA + '\n</script>',
    MARCA_FIM
  ].join('\n');
}

// Acrescenta o bloco logo depois da <meta charset="utf-8">. Erro se não houver a meta ou se o bloco já existir.
const META_CHARSET = /<meta\s+charset=["']?utf-8["']?\s*\/?>/i;
export function acrescentarMedicao(html) {
  if (html.includes(MARCA_INICIO) || html.includes(MARCA_FIM)) throw new Error('o bloco da medição já existe na página');
  const m = html.match(META_CHARSET);
  if (!m) throw new Error('sem <meta charset="utf-8"> para pôr o bloco da medição depois');
  const fim = m.index + m[0].length;
  return html.slice(0, fim) + '\n' + blocoDaMedicao() + html.slice(fim);
}
