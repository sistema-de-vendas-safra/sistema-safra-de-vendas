// Teste da landing-page-02 v13 no site montado, sem rede de verdade (respostas do Otávio ao pedido 24, 25/11/2026; #126 a #131;
// v2 deste teste: pedido 29, 06/12/2026, #135; v3: o nome novo da Análise, #137, 07/12/2026; v4: a visita com a origem completa
// e o fbclid, pedido 30, #140, 07/12/2026; v5: a visita só com a página à vista, pedido 31, #144, 09/12/2026)
// id: testar-landing-02 · versao 5 · rascunho · otavio: pendente
// Uso, da raiz do repositório: node nucleo/ferramentas/prints/testar-landing-02.js
// Monta o site (entregas/prototipo-funil-01/montar-site.mjs) e serve a pasta site/ num servidorzinho em 127.0.0.1, só durante o
// teste. Todo pedido para fora de 127.0.0.1 é recusado e anotado. Nos itens 1 a 4, um "recusado" guardado antes (como no aviso de
// antes da v9) e nenhum clique em chamada: nada do Google carrega.
// Em 1440, 375 e 360 pixels:
//   1. #129 · o logo do Safra não aparece: as cinco peças "Logo Safra" do programa (cabeçalho e rodapé, nas duas versões, e a
//      janela da demonstração) escondidas, nenhuma imagem do logo à vista, o rodapé (que só tinha o logo) fora, e o "Fazer a
//      Análise" do cabeçalho no mesmo lugar, à direita;
//   2. #126 · o R$ 497 riscado de volta no cartão da oferta, ao lado de "Gratuita"; e os textos aprovados (#124), sem promoção,
//      prazo, barra de escassez ou porcentagem de resgate à vista;
//   3. #127 e #137 · o nome da Análise igual em tudo: as chamadas dizem "Faça uma Análise Estratégica do Funil" (v3 deste teste;
//      até a v2, "do Sistema de Vendas"), o título pequeno do alto da seção da oferta (08) traz o nome
//      "Análise Estratégica do Funil", e nenhum texto à vista diz
//      "Análise Estratégica do seu" nem o nome de antes, "Análise Estratégica do Sistema de Vendas";
//   4. #131 · a contagem do mês com os números de verdade: com a hora do navegador presa em datas escolhidas (e em três fusos), o
//      texto é o da conta feita aqui, à parte, pela hora de Brasília; com o programa lento (3 segundos de espera), nenhum texto
//      com os marcadores de antes aparece em momento nenhum; com o JavaScript desligado, a página não mostra os marcadores (nem
//      nada: a landing é um programa React e, sem JavaScript, fica em branco, como sempre ficou).
//   5. #135 (v2 deste teste, pedido 29) · o aceite no clique: sem aviso de cookies; embaixo de cada chamada à vista que leva ao quiz,
//      a frase "Ao clicar, você aceita a nossa Política de Privacidade." (o texto do bloco consentimento do aviso-de-cookies v5, lido
//      por medicao.mjs), com o link para /politica-de-privacidade/ numa aba nova, logo abaixo da chamada, na tela, em letra pequena,
//      sem nada por cima e numa linha só, no máximo da largura da chamada; sem clique, nada guardado e nada para fora; o link da frase abre a política e não aceita nem leva ao quiz;
//      o clique na chamada guarda "aceito", o primeiro pedido para fora é o gtm.js e a página vai ao quiz, que já abre com o
//      Tag Manager; e a página da política, mesmo com "aceito" guardado, fica sem medição (sem o bloco e sem pedido para fora).
//   6. #140 (v4 deste teste, pedido 30, só em 375) · a visita (POST /api/evento, pego aqui, sem ir a lugar nenhum): uma por
//      abertura, com as cinco utm (as três de texto livre saneadas como no quiz) e o fbclid do endereço, como veio, nas
//      conferências do garçom v9; o fbclid fora do formato, ou sem ele, não vai.
//   7. #144 (v5 deste teste, pedido 31, só em 375) · a visita só com a página à vista. O navegador do teste, sem janela, mostra
//      toda página como visível; por isso o estado da página (visibilityState, hidden e prerendering) é posto antes do programa
//      dela rodar, e a mudança é avisada como o navegador avisa (visibilitychange e prerenderingchange). Os quatro casos do
//      pedido (visível ao abrir: uma visita, na hora; escondida ao abrir: nenhum pedido ao garçom; escondida e depois visível:
//      uma visita, no instante em que apareceu, com o fbclid que vira a marca; escondida até fechar: nada) e a pré-renderização
//      (visível, mas em pré-renderização: nada até o prerenderingchange; depois, uma visita).
// Prints (só em 375 e 1440, como os do pedido 20, com 2 pixels por ponto e a hora presa em 25/11/2026, 15h, de Brasília):
// topo e oferta, em entregas/landings/landing-page-02/prints/. Nenhum dado de pessoa.
const { chromium } = require('playwright-core');
const path = require('path');
const fs = require('fs');
const http = require('http');
const { execFileSync } = require('child_process');
const { pathToFileURL } = require('url');
const { acharChromium } = require('./print.js');

const RAIZ = path.resolve(__dirname, '../../..');
const SITE = path.join(RAIZ, 'entregas/prototipo-funil-01/site');
const PRINTS = path.join(RAIZ, 'entregas/landings/landing-page-02/prints');
const CHAVE_ESCOLHA = JSON.parse(fs.readFileSync(path.join(RAIZ, 'entregas/prototipo-funil-01/medicao.json'), 'utf8')).chave_do_navegador;
const ALTURA = { 1440: 900, 375: 812, 360: 640 };
const PRINT_ALTURA = { topo: { 1440: 1100, 375: 1400 }, oferta: { 1440: 900, 375: 812 } };
const NOME = 'Faça uma Análise Estratégica do Funil';   // #137 (07/12/2026); até a v2 deste teste, "do Sistema de Vendas" (#127)
const ESCASSEZ = /resgatadas|Restam|pouco tempo|promoção|por enquanto/;
const HORA_DOS_PRINTS = '2026-11-25T15:00:00-03:00';

let falhas = 0;
const conferir = (ok, texto) => { console.log((ok ? 'OK    ' : 'FALHOU') + ' · ' + texto); if (!ok) falhas++; };

// A conta à parte, sem olhar o programa: quanto falta até a 0h do dia 1 do mês seguinte, na hora de Brasília (UTC-3)
function contaAParte(iso) {
  const agora = Date.parse(iso), z = 3 * 3600e3;
  const b = new Date(agora - z);
  const vira = Date.UTC(b.getUTCFullYear(), b.getUTCMonth() + 1, 1) + z;
  const falta = vira - agora, d = Math.floor(falta / 864e5), h = Math.floor((falta % 864e5) / 36e5);
  const D = d + (d === 1 ? ' dia' : ' dias'), H = h + (h === 1 ? ' hora' : ' horas');
  return 'O seu mês vira em ' + (d > 0 ? (h > 0 ? D + ' e ' + H : D) : (h > 0 ? H : 'menos de 1 hora')) + '.';
}
// As datas da conta: um dia comum, a véspera da virada, a última hora, a virada do ano, o dia 1, um fevereiro
const DATAS = [
  ['2026-11-25T15:00:00-03:00', 'O seu mês vira em 5 dias e 9 horas.'],
  ['2026-11-29T23:00:00-03:00', 'O seu mês vira em 1 dia e 1 hora.'],
  ['2026-11-30T23:30:00-03:00', 'O seu mês vira em menos de 1 hora.'],
  ['2026-12-31T10:00:00-03:00', 'O seu mês vira em 14 horas.'],
  ['2026-12-01T00:00:00-03:00', 'O seu mês vira em 31 dias.'],
  ['2027-02-27T12:00:00-03:00', 'O seu mês vira em 1 dia e 12 horas.']
];

function servir() {
  const tipos = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript', '.css': 'text/css', '.woff2': 'font/woff2', '.png': 'image/png', '.svg': 'image/svg+xml', '.jpg': 'image/jpeg', '.webp': 'image/webp' };
  const srv = http.createServer((q, r) => {
    let u = decodeURIComponent(q.url.split('?')[0]); if (u.endsWith('/')) u += 'index.html';
    const f = path.normalize(path.join(SITE, u));
    if (!f.startsWith(SITE + path.sep) || !fs.existsSync(f) || fs.statSync(f).isDirectory()) { r.writeHead(404); return r.end(); }
    r.writeHead(200, { 'content-type': tipos[path.extname(f)] || 'application/octet-stream' });
    fs.createReadStream(f).pipe(r);
  });
  return new Promise(ok => srv.listen(0, '127.0.0.1', () => ok(srv)));
}

(async () => {
  const saida = execFileSync(process.execPath, [path.join(RAIZ, 'entregas/prototipo-funil-01/montar-site.mjs')], { cwd: RAIZ }).toString();
  conferir(/Tudo certo/.test(saida), 'montar-site.mjs: site montado, com as conferências da montagem (inclusive a regra do logo e a contagem sem marcadores)');
  const srv = await servir();
  const BASE = 'http://127.0.0.1:' + srv.address().port + '/';
  const browser = await chromium.launch({ executablePath: acharChromium() });
  const fora = [];
  // v2 (#135): a frase e o endereço do Tag Manager vêm do mesmo medicao.mjs da montagem
  const medicao = await import(pathToFileURL(path.join(RAIZ, 'entregas/prototipo-funil-01/medicao.mjs')).href);
  async function contexto(largura, opcoes = {}) {
    const ctx = await browser.newContext(Object.assign({ viewport: { width: largura, height: ALTURA[largura] }, isMobile: largura < 900, hasTouch: largura < 900 }, opcoes));
    await ctx.addInitScript(([k]) => { try { localStorage.setItem(k, 'recusado'); } catch (e) {} }, [CHAVE_ESCOLHA]);
    await ctx.route('**/*', r => { const u = r.request().url(); if (u.startsWith(BASE) || u.startsWith('data:')) return r.continue(); fora.push(u); return r.abort(); });
    return ctx;
  }
  // As seções entram com a rolagem: rola a página inteira devagar antes de ler
  const rolarTudo = async page => { const alto = await page.evaluate(() => document.documentElement.scrollHeight); for (let y = 0; y <= alto + 900; y += 900) { await page.evaluate(v => window.scrollTo(0, v), y); await page.waitForTimeout(40); } };
  // A contagem que está na página (nas duas versões, a de computador e a de celular, as duas no código da página): só a frase da contagem
  const contagens = page => page.evaluate(() => document.body.textContent.match(/O seu mês vira em [^.]*\./g) || []);
  const ler = page => page.evaluate(() => {
    const vis = e => { const r = e.getBoundingClientRect(), c = getComputedStyle(e); return r.width > 0 && r.height > 0 && c.visibility !== 'hidden' && c.display !== 'none' && c.opacity !== '0'; };
    const folhas = [...document.querySelectorAll('p,span,button,h1,h2,h3')].filter(vis).map(e => e.textContent.trim());
    const logos = [...document.querySelectorAll('[data-name="Logo Safra"]')];
    const cab = document.querySelector('[data-node-id="405:6"]') && vis(document.querySelector('[data-node-id="405:6"]')) ? document.querySelector('[data-node-id="405:6"]') : document.querySelector('[data-node-id="473:3"]');
    // O "Fazer a Análise" do cabeçalho: no computador é um botão; no celular, um bloco com o texto. Vale o filho do cabeçalho que o contém
    const botao = cab && [...cab.children].find(e => vis(e) && /Fazer a Análise/.test(e.textContent));
    const rb = botao && botao.getBoundingClientRect(), rc = cab && cab.getBoundingClientRect();
    const riscado = [...document.querySelectorAll('p,span')].filter(e => e.textContent.trim() === 'R$ 497' && vis(e))
      .map(e => [e, e.parentElement].some(x => getComputedStyle(x).textDecorationLine.includes('line-through')));
    return {
      logos: logos.length, logosVisiveis: logos.filter(vis).length,
      imagensDoLogo: [...document.querySelectorAll('[data-name="Logo Safra"] img')].filter(vis).length,
      rodapes: ['412:204', '473:5588'].map(id => document.querySelector('[data-node-id="' + id + '"]')).filter(e => e && vis(e)).length,
      botaoADireita: !!(rb && rc && Math.abs(rc.right - rb.right) < 2),
      riscado, mes: [...new Set(folhas.filter(t => /^O seu mês vira em/.test(t)).map(t => t.match(/O seu mês vira em [^.]*\./)[0]))],
      // #143 (07/12/2026): o selo diz "Gratuito por pouco tempo", como o quiz, e a frase fica "A Análise não tem custo."; fora o selo, nada de prazo
      escassez: folhas.filter(t => t !== 'Gratuito por pouco tempo' && /resgatadas|Restam|pouco tempo|promoção|por enquanto/.test(t)),
      textos: ['Gratuito por pouco tempo', 'Gratuita', 'agora e depois.', 'A Análise não tem custo.'].filter(x => folhas.includes(x)),
      chamadas: folhas.filter(t => t === 'Faça uma Análise Estratégica do Funil').length,
      nomeNaOferta: folhas.filter(t => t === 'Análise Estratégica do Funil').length,
      doSeu: folhas.filter(t => /Análise Estratégica do seu/i.test(t)),
      nomeAntes: folhas.filter(t => /Análise Estratégica do Sistema de Vendas/i.test(t)),
      marcadores: /\[X\]|\[Y\]|vira em \[/.test(document.body.innerText)
    };
  });

  for (const largura of [1440, 375, 360]) {
    console.log('\n· ' + largura + ' pixels');
    let ctx = await contexto(largura);
    let page = await ctx.newPage();
    await page.clock.setFixedTime(new Date(DATAS[0][0]));
    await page.goto(BASE, { waitUntil: 'networkidle' });
    await page.waitForTimeout(800);
    await rolarTudo(page);
    const v = await ler(page);
    conferir(v.logos === 5 && v.logosVisiveis === 0 && v.imagensDoLogo === 0, '#129 · o logo do Safra não aparece: as ' + v.logos + ' peças "Logo Safra" do programa escondidas, nenhuma imagem dele à vista');
    conferir(v.rodapes === 0, '#129 · o rodapé, que só tinha o logo, não aparece');
    conferir(v.botaoADireita, '#129 · sem o logo, o "Fazer a Análise" do cabeçalho fica à direita, onde estava');
    conferir(v.riscado.length === 1 && v.riscado[0] === true, '#126 · o R$ 497 riscado de volta no cartão da oferta (' + v.riscado.length + ' à vista, riscado: ' + v.riscado.join(', ') + ')');
    conferir(v.textos.length === 4 && v.escassez.length === 0, '#126 e #143 · os textos aprovados no cartão da oferta (' + v.textos.join(' | ') + '), sem promoção, prazo nem resgate à vista' + (v.escassez.length ? ' (sobrou: ' + v.escassez.join(' | ') + ')' : ''));
    conferir(v.chamadas >= 1 && v.nomeNaOferta === 1 && v.doSeu.length === 0 && v.nomeAntes.length === 0, '#127 e #137 · as chamadas dizem "' + NOME + '" (' + v.chamadas + ' à vista), o título do alto da seção da oferta diz "Análise Estratégica do Funil" (' + v.nomeNaOferta + '), e nenhum texto diz "Análise Estratégica do seu" nem "Análise Estratégica do Sistema de Vendas"' + (v.nomeAntes.length ? ' (sobrou: ' + v.nomeAntes.length + ')' : ''));
    conferir(v.mes.length === 1 && v.mes[0] === DATAS[0][1] && v.mes[0] === contaAParte(DATAS[0][0]) && !v.marcadores, '#131 · com a hora em 25/11/2026, 15h, a contagem diz "' + v.mes[0] + '", a mesma da conta à parte, e nenhum marcador na página' + (v.mes.length !== 1 || v.marcadores ? ' (contagens à vista: ' + v.mes.length + '; marcador: ' + v.marcadores + ')' : ''));
    await ctx.close();

    // 5. #135 (pedido 29): o aceite no clique. Contexto sem o "recusado" de antes; o pedido ao Google é recusado aqui e anotado à parte
    {
      const doGoogle = [];
      const ctxA = await browser.newContext({ viewport: { width: largura, height: ALTURA[largura] }, isMobile: largura < 900, hasTouch: largura < 900 });
      await ctxA.route('**/*', r => { const u = r.request().url(); if (u.startsWith(BASE) || u.startsWith('data:')) return r.continue(); doGoogle.push(u); return r.abort(); });
      const pg = await ctxA.newPage();
      await pg.clock.setFixedTime(new Date(DATAS[0][0]));
      await pg.goto(BASE, { waitUntil: 'networkidle' });
      await pg.evaluate(() => document.fonts.ready);
      await pg.waitForTimeout(800);
      await rolarTudo(pg);
      await pg.evaluate(() => window.scrollTo(0, 0));
      const estado = () => pg.evaluate(k => ({ escolha: localStorage.getItem(k), guardados: localStorage.length, cookies: document.cookie,
        aviso: !!document.querySelector('#aviso-cookies, #aviso-cookies-reabrir') || [...document.querySelectorAll('button')].some(b => /^(Aceitar|Recusar|Cookies)$/.test(b.textContent.trim())),
        carregou: (window.dataLayer || []).some(x => x && (x.event === 'gtm.js' || 'pagina_limpa' in x)) }), CHAVE_ESCOLHA);
      let e = await estado();
      conferir(!e.aviso && e.escolha === null && e.guardados === 0 && e.cookies === '' && !e.carregou && doGoogle.length === 0,
        '#135 · sem clique: nenhum aviso de cookies, nada guardado, nada carregado e nada para fora');
      // Cada chamada à vista (botão ou bloco "Botão/Primário" com o texto de uma das chamadas) e a frase logo abaixo dela
      const chamadas = await pg.evaluate(async () => {
        const CHAMADAS = /^(Fazer a Análise|Faça uma Análise)/;
        const vis = e => { const r = e.getBoundingClientRect(), c = getComputedStyle(e); return r.width > 0 && r.height > 0 && c.visibility !== 'hidden' && c.display !== 'none'; };
        const quadro = () => new Promise(ok => requestAnimationFrame(() => requestAnimationFrame(ok)));
        const livre = el => { const r = el.getBoundingClientRect(), x = document.elementFromPoint(r.left + r.width / 2, r.top + r.height / 2); return !!x && el.contains(x); };
        const todas = [...document.querySelectorAll('button, [data-name="Botão/Primário"]')].filter(b => vis(b) && CHAMADAS.test(b.textContent.replace(/\s+/g, ' ').trim()))
          .filter(b => !(b.parentElement && b.parentElement.closest('button, [data-name="Botão/Primário"]') && CHAMADAS.test(b.parentElement.closest('button, [data-name="Botão/Primário"]').textContent.replace(/\s+/g, ' ').trim())));
        const saida = [];
        for (const b of todas) {
          b.scrollIntoView({ block: 'center', behavior: 'instant' });
          await quadro();
          const p = b.nextElementSibling, a = p && p.querySelectorAll('a');
          if (!p || !p.matches('p.safra-aceite')) { saida.push({ marca: b.hasAttribute('data-aceite'), semFrase: true, texto: b.textContent.trim().slice(0, 40) }); continue; }
          const rb = b.getBoundingClientRect(), rp = p.getBoundingClientRect();
          // O texto em si: numa linha só e dentro da largura da chamada (pedido 29)
          const rg = document.createRange(); rg.selectNodeContents(p);
          const rt = rg.getBoundingClientRect(), topos = [...rg.getClientRects()].filter(x => x.width > 0).map(x => x.top);
          saida.push({ umaLinha: topos.length > 0 && Math.max(...topos) - Math.min(...topos) <= 2, dentro: rt.left >= rb.left - 1 && rt.right <= rb.right + 1,
            larguras: Math.round(rt.width) + '/' + Math.round(rb.width), justa: !p.style.fontSize || rt.width >= rb.width * 0.9, marca: b.hasAttribute('data-aceite'), texto: p.textContent, links: a.length, linkTexto: a[0] && a[0].textContent, href: a[0] && a[0].getAttribute('href'),
            alvo: a[0] && a[0].getAttribute('target'), rel: a[0] && a[0].getAttribute('rel'), letra: parseFloat(getComputedStyle(p).fontSize),
            abaixo: rp.top >= rb.bottom - 1 && rp.top - rb.bottom <= 16, junto: rp.left < rb.right && rb.left < rp.right,
            naTela: rp.top >= 0 && rp.bottom <= innerHeight && rp.left >= 0 && rp.right <= innerWidth, livre: livre(p) && livre(a[0]) });
        }
        window.scrollTo(0, 0);
        return { saida, frasesAVista: [...document.querySelectorAll('p.safra-aceite')].filter(vis).length };
      });
      const F = medicao.FRASE_DO_ACEITE;
      const certas = chamadas.saida.filter(c => c.marca && !c.semFrase && c.texto === medicao.TEXTO_DO_ACEITE && c.links === 1 && c.linkTexto === F.link.texto &&
        c.href === F.link.endereco && c.alvo === '_blank' && /\bnoopener\b/.test(c.rel || ''));
      conferir(chamadas.saida.length >= 3 && certas.length === chamadas.saida.length && chamadas.frasesAVista === chamadas.saida.length,
        '#135 · cada uma das ' + chamadas.saida.length + ' chamadas à vista que levam ao quiz tem a marca do aceite e, embaixo, a frase "' + medicao.TEXTO_DO_ACEITE + '", com o link para ' + F.link.endereco + ' numa aba nova (' + certas.length + ' certas; ' + chamadas.frasesAVista + ' frases à vista)' +
        (certas.length !== chamadas.saida.length ? ' (erradas: ' + JSON.stringify(chamadas.saida.filter(c => !certas.includes(c))) + ')' : ''));
      const posicao = chamadas.saida.filter(c => !c.semFrase && c.abaixo && c.junto && c.naTela && c.livre && c.letra <= 12);
      conferir(posicao.length === chamadas.saida.length,
        '#135 · cada frase fica logo abaixo da chamada, na tela, em letra pequena (até 12 px) e sem nada por cima' + (posicao.length !== chamadas.saida.length ? ' (fora: ' + JSON.stringify(chamadas.saida.filter(c => !posicao.includes(c))) + ')' : ''));
      const linha = chamadas.saida.filter(c => !c.semFrase && c.umaLinha && c.dentro && c.justa);
      const letras = [...new Set(chamadas.saida.map(c => c.letra))].sort((x, y) => x - y);
      conferir(linha.length === chamadas.saida.length,
        '#135 · cada frase fica numa linha só, no máximo da largura da chamada, e a letra só diminui o que precisa (pedido 29; letras: ' + letras.join(', ') + ' px)' + (linha.length !== chamadas.saida.length ? ' (fora: ' + JSON.stringify(chamadas.saida.filter(c => !linha.includes(c))) + ')' : ''));
      // O link da primeira frase (a do cabeçalho) abre a política numa aba nova e não aceita nem leva ao quiz
      const antesDoLink = pg.url();
      const [aba] = await Promise.all([ctxA.waitForEvent('page', { timeout: 10000 }).catch(() => null), pg.locator('p.safra-aceite a:visible').first().click()]);
      let abriu = 'nenhuma';
      if (aba) { await aba.waitForLoadState().catch(() => {}); abriu = new URL(aba.url()).pathname; await aba.close(); }
      await pg.waitForTimeout(300);
      e = await estado();
      conferir(abriu === F.link.endereco && pg.url() === antesDoLink && e.escolha === null && !e.carregou && doGoogle.length === 0,
        '#135 · o link da frase abre ' + abriu + ' numa aba nova; a landing fica onde estava, nada guardado, nada carregado, nada para fora');
      // O clique na chamada do cabeçalho: guarda "aceito", pede o gtm.js e vai ao quiz, que abre já com o Tag Manager
      const chamada = pg.locator('[data-aceite]:visible').first();
      await Promise.all([pg.waitForURL(u => u.pathname === '/analise/', { timeout: 15000 }), chamada.click()]);
      await pg.waitForTimeout(1200);
      const noQuiz = await pg.evaluate(k => ({ escolha: localStorage.getItem(k), carregou: (window.dataLayer || []).some(x => x && x.event === 'gtm.js') }), CHAVE_ESCOLHA);
      conferir(noQuiz.escolha === medicao.ESCOLHAS.aceitar && doGoogle[0] === medicao.ENDERECO_GTM && doGoogle.every(u => u === medicao.ENDERECO_GTM) && noQuiz.carregou,
        '#135 · o clique na chamada guarda "aceito", o primeiro pedido para fora é o gtm.js (e só ele: ' + doGoogle.length + '), e o quiz abre já com o Tag Manager');
      // A página da política, com "aceito" guardado: sem o bloco da medição e sem pedido para fora
      const antesDaPolitica = doGoogle.length;
      await pg.goto(BASE + 'politica-de-privacidade/', { waitUntil: 'networkidle' });
      await pg.waitForTimeout(500);
      const pol = await pg.evaluate(() => ({ html: document.documentElement.outerHTML, camada: typeof window.dataLayer }));
      conferir(!/googletagmanager|medicao: inicio|gtag\(/.test(pol.html) && pol.camada === 'undefined' && doGoogle.length === antesDaPolitica,
        '#135 · a página da política, mesmo com "aceito" guardado, fica sem medição: sem o bloco, sem camada de dados e sem pedido para fora');
      await ctxA.close();
    }


    // A contagem nas outras datas e em três fusos do navegador (a conta é pela hora de Brasília, não pelo fuso de quem abre)
    const erradas = [];
    for (const [iso, esperado] of DATAS.slice(1)) {
      for (const fuso of ['America/Sao_Paulo', 'Asia/Tokyo', 'UTC']) {
        if (largura !== 1440 && fuso !== 'America/Sao_Paulo') continue;
        ctx = await contexto(largura, { timezoneId: fuso });
        page = await ctx.newPage();
        await page.clock.setFixedTime(new Date(iso));
        await page.goto(BASE, { waitUntil: 'networkidle' });
        const m = await contagens(page);
        if (!(m.length >= 1 && m.every(x => x === esperado) && esperado === contaAParte(iso))) erradas.push(iso + ' em ' + fuso + ': ' + (m.join(' | ') || 'nada'));
        await ctx.close();
      }
    }
    conferir(erradas.length === 0, '#131 · a contagem em 5 outras datas (véspera, última meia hora, virada do ano, dia 1, fevereiro)' + (largura === 1440 ? ', em 3 fusos do navegador' : '') + ', igual à conta à parte pela hora de Brasília' + (erradas.length ? ' (erradas: ' + erradas.join(' | ') + ')' : ''));

    // Programa lento: o programa da página só chega depois de 3 segundos; um vigia anota todo texto que aparecer na página
    ctx = await contexto(largura);
    await ctx.addInitScript(() => {
      window.__marcadores = 0; window.__mesVisto = [];
      // Olha cada pedaço de texto que entra ou muda na página (barato: só o que mudou, sem medir a página inteira)
      const olhar = t => { if (!t) return; if (/\[X\]|\[Y\]|vira em \[/.test(t)) window.__marcadores++; const m = t.match(/O seu mês vira em [^.]*\./g); if (m) window.__mesVisto.push(...m); };
      new MutationObserver(lista => {
        for (const r of lista) {
          if (r.type === 'characterData') olhar(r.target.data);
          else for (const n of r.addedNodes) olhar(n.textContent);
        }
      }).observe(document, { childList: true, subtree: true, characterData: true });
    });
    await ctx.route('**/assets/*.js', async r => { await new Promise(ok => setTimeout(ok, 3000)); return r.continue(); });
    page = await ctx.newPage();
    await page.clock.setFixedTime(new Date(DATAS[0][0]));
    const t0 = Date.now();
    await page.goto(BASE, { waitUntil: 'domcontentloaded' });
    const antes = await page.evaluate(() => document.body.textContent);
    await page.waitForFunction(() => /O seu mês vira em/.test(document.body.textContent), null, { timeout: 30000 });
    const espera = Date.now() - t0;
    await rolarTudo(page);
    const vigia = await page.evaluate(() => ({ marcadores: window.__marcadores, mes: [...new Set(window.__mesVisto)] }));
    conferir(!/\[X\]|\[Y\]/.test(antes) && vigia.marcadores === 0 && vigia.mes.length === 1 && vigia.mes[0] === DATAS[0][1] && espera >= 3000,
      '#131 · com o programa chegando 3 segundos depois (' + Math.round(espera / 100) / 10 + ' s até a contagem), nenhum marcador apareceu em momento nenhum, e o único texto da contagem foi "' + (vigia.mes[0] || 'nenhum') + '"');
    await ctx.close();

    // JavaScript desligado
    ctx = await browser.newContext({ viewport: { width: largura, height: ALTURA[largura] }, javaScriptEnabled: false });
    page = await ctx.newPage();
    await page.goto(BASE, { waitUntil: 'load' });
    const html = await page.content();
    const corpo = (await page.locator('body').innerText()).trim();
    conferir(!/\[X\]|\[Y\]/.test(html) && !/O seu mês vira em/.test(corpo), '#131 · com o JavaScript desligado, nenhum marcador: a landing não aparece (é um programa React e fica em branco sem JavaScript, como sempre ficou; texto à vista: ' + (corpo.length ? '"' + corpo.slice(0, 60) + '"' : 'nenhum') + ')');
    await ctx.close();

    // Prints, só em 375 e 1440, com 2 pixels por ponto e a hora presa
    if (largura !== 360) {
      for (const nome of ['topo', 'oferta']) {
        ctx = await contexto(largura, { viewport: { width: largura, height: PRINT_ALTURA[nome][largura] }, deviceScaleFactor: 2 });
        page = await ctx.newPage();
        await page.clock.setFixedTime(new Date(HORA_DOS_PRINTS));
        await page.goto(BASE, { waitUntil: 'networkidle' });
        await page.evaluate(() => document.fonts.ready);
        await page.waitForTimeout(1200);
        if (nome === 'oferta') {
          await rolarTudo(page);
          await page.evaluate(() => {
            const alvo = [...document.querySelectorAll('p,span')].filter(e => e.children.length === 0 && /Gratuito por pouco tempo/.test(e.textContent) && e.getBoundingClientRect().height > 0).pop();
            if (alvo) window.scrollTo(0, Math.max(0, alvo.getBoundingClientRect().top + scrollY - 200));
          });
          await page.waitForTimeout(1200);
        }
        await page.screenshot({ path: path.join(PRINTS, nome + '-' + largura + '.png') });
        await ctx.close();
      }
    }
  }
  // 6. (v4 deste teste; pedido 30, #140) A visita com a origem completa e o fbclid, em 375
  {
    console.log('\n· a visita (v11; #140), em 375 pixels');
    const garcom = await import(pathToFileURL(path.join(RAIZ, 'entregas/garcom/garcom.mjs')).href);
    const visitaDe = async busca => {
      const ctx = await contexto(375);
      const page = await ctx.newPage();
      const visitas = [];
      await page.route('**/api/evento', async r => {
        let pacote = null;
        try { pacote = JSON.parse(r.request().postData()); } catch (e) {}
        visitas.push({ metodo: r.request().method(), tipo: r.request().headers()['content-type'], pacote });
        await r.fulfill({ status: 201, contentType: 'application/json', body: '{"ok":true}' });
      });
      await page.goto(BASE + busca, { waitUntil: 'networkidle' });
      await page.waitForTimeout(600);
      await ctx.close();
      return { visitas };
    };
    const CODIGO = 'IwAR0abc_DEF-123';
    let v = await visitaDe('?utm_source=meta-ads&utm_campaign=funil-01&utm_medium=Paid_Social&utm_content=video-01&utm_term=' + encodeURIComponent('<b>x</b>') + '&fbclid=' + CODIGO);
    let e = v.visitas[0] && v.visitas[0].pacote && v.visitas[0].pacote.evento;
    conferir(v.visitas.length === 1 && v.visitas[0].metodo === 'POST' && /application\/json/.test(v.visitas[0].tipo) && Object.keys(v.visitas[0].pacote).join() === 'evento',
      'visita (v11): uma só por abertura, por POST, application/json, só com o evento (' + v.visitas.length + ')');
    conferir(!!e && e.tipo === 'visita' && e.entrega === 'landing-page-02' && e.versao_entrega === 1 && e.utm_source === 'meta-ads' && e.utm_campaign === 'funil-01'
      && e.utm_medium === 'paid_social' && e.utm_content === 'video-01' && e.utm_term === '' && e.fbclid === CODIGO,
      'visita (v11): a origem completa (utm_medium em minúsculas, utm_term fora do formato vazia) e o fbclid como veio (' + (e ? [e.utm_source, e.utm_campaign, e.utm_medium, e.utm_content, e.utm_term, e.fbclid].join(' | ') : 'sem visita') + ')');
    conferir(!!e && garcom.conferirEvento(v.visitas[0].pacote) === null, 'visita (v11): passa nas conferências do garçom v9 (' + (e && garcom.conferirEvento(v.visitas[0].pacote)) + ')');
    if (e) {
      const marcado = structuredClone(v.visitas[0].pacote);
      await garcom.sanearEvento(marcado, { CHAVE_MARCA_DO_CLIQUE: 'chave-de-mentira-so-para-o-teste-da-landing-0123456789' });
      conferir(/^[0-9a-f]{32}$/.test(marcado.evento.fbclid) && !JSON.stringify(marcado).includes(CODIGO), 'visita (v11): pelo garçom v9, com uma chave de mentira, o código vira a marca de 32 caracteres');
    }
    for (const [nome, busca] of [['com espaço', 'IwAR0%20abc'], ['com ponto', 'IwAR0.abc'], ['de 501 caracteres', 'a'.repeat(501)], ['vazio', '']]) {
      v = await visitaDe('?utm_source=meta-ads&utm_campaign=funil-01&fbclid=' + busca);
      e = v.visitas[0] && v.visitas[0].pacote.evento;
      conferir(v.visitas.length === 1 && !!e && !('fbclid' in e) && garcom.conferirEvento(v.visitas[0].pacote) === null, 'visita (v11): fbclid ' + nome + ' não vai, e a visita vai assim mesmo');
    }
    v = await visitaDe('');
    e = v.visitas[0] && v.visitas[0].pacote.evento;
    conferir(v.visitas.length === 1 && !!e && !('fbclid' in e) && ['utm_source', 'utm_campaign', 'utm_medium', 'utm_content', 'utm_term'].every(k => e[k] === ''),
      'visita (v11): sem nada no endereço, as cinco utm vão vazias (10.8) e o fbclid não vai');
  }

  // 7. (v5 deste teste; pedido 31, #144) A visita só com a página à vista, em 375
  {
    console.log('\n· a visita só com a página à vista (v13; #144), em 375 pixels');
    const garcom = await import(pathToFileURL(path.join(RAIZ, 'entregas/garcom/garcom.mjs')).href);
    // O estado da página, posto antes do programa dela; __visibilidade(estado, pre) muda e avisa como o navegador
    const SIMULAR = ({ estado, pre }) => {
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
    const CODIGO = 'IwAR0abc_DEF-123';
    const BUSCA = '?utm_source=meta-ads&utm_campaign=funil-01&utm_medium=paid&utm_content=video-01&fbclid=' + CODIGO;
    const abrirComo = async vis => {
      const ctx = await contexto(375);
      const page = await ctx.newPage();
      const l = { ctx, page, visitas: [], api: [] };
      page.on('request', r => { if (new URL(r.url()).pathname.startsWith('/api/')) l.api.push(r.url()); });
      await page.route('**/api/evento', async r => {
        let pacote = null;
        try { pacote = JSON.parse(r.request().postData()); } catch (e) {}
        l.visitas.push(pacote);
        await r.fulfill({ status: 201, contentType: 'application/json', body: '{"ok":true}' });
      });
      if (vis) await page.addInitScript(SIMULAR, vis);
      l.abertaEm = Date.now();
      await page.goto(BASE + BUSCA, { waitUntil: 'networkidle' });
      return l;
    };
    const ev = l => l.visitas[0] && l.visitas[0].evento;
    const nascida = e => parseInt(((e && e.id_sessao) || '').split('-')[1] || 'zz', 36);
    // Caso 1: visível ao abrir (o navegador do teste, sem simulação): uma visita, na hora, como até a v12
    let l = await abrirComo(null);
    await l.page.waitForTimeout(600);
    let e = ev(l);
    conferir(l.visitas.length === 1 && !!e && e.fbclid === CODIGO && Date.parse(e.ocorrido_em) - l.abertaEm < 5000 && garcom.conferirEvento(l.visitas[0]) === null,
      'à vista (v13), caso 1: visível ao abrir, uma visita, na hora, com o fbclid e a origem (' + l.visitas.length + ')');
    await l.ctx.close();
    // Casos 2 e 3: escondida ao abrir, nenhum pedido ao garçom; depois visível, uma visita, no instante em que apareceu
    l = await abrirComo({ estado: 'hidden', pre: false });
    await l.page.waitForTimeout(1500);
    conferir(l.api.length === 0 && await l.page.evaluate(() => document.querySelectorAll('[data-aceite]').length > 0),
      'à vista (v13), caso 2: escondida ao abrir, nenhum pedido ao garçom, e a página se monta como sempre (' + l.api.length + ' pedidos)');
    const apareceu = Date.now();
    await l.page.evaluate(() => window.__visibilidade('visible', false));
    await l.page.waitForTimeout(600);
    e = ev(l);
    conferir(l.visitas.length === 1 && !!e && e.tipo === 'visita' && e.fbclid === CODIGO && e.utm_source === 'meta-ads' && e.utm_medium === 'paid' && e.utm_content === 'video-01'
      && garcom.conferirEvento(l.visitas[0]) === null,
      'à vista (v13), caso 3: escondida e depois visível, uma visita, com o fbclid e a origem lidos ao abrir, nas conferências do garçom v9');
    conferir(!!e && Date.parse(e.ocorrido_em) >= apareceu - 50 && Date.parse(e.ocorrido_em) - l.abertaEm >= 1400,
      'à vista (v13), caso 3: o ocorrido_em é o instante em que a página apareceu, e não o da abertura (' + (e ? (Date.parse(e.ocorrido_em) - l.abertaEm) + ' ms depois de abrir' : 'sem visita') + ')');
    conferir(!!e && nascida(e) <= apareceu, 'à vista (v13), caso 3: o código de sessão continua nascendo ao abrir, antes de a página aparecer');
    if (e) {
      const marcado = structuredClone(l.visitas[0]);
      await garcom.sanearEvento(marcado, { CHAVE_MARCA_DO_CLIQUE: 'chave-de-mentira-so-para-o-teste-da-landing-0123456789' });
      conferir(/^[0-9a-f]{32}$/.test(marcado.evento.fbclid) && !JSON.stringify(marcado).includes(CODIGO), 'à vista (v13), caso 3: pelo garçom v9, o código vira a marca de 32 caracteres');
    }
    await l.page.evaluate(() => { for (const x of ['hidden', 'visible', 'hidden', 'visible']) window.__visibilidade(x, false); });
    await l.page.waitForTimeout(600);
    conferir(l.visitas.length === 1, 'à vista (v13), caso 3: esconder e mostrar de novo não manda outra visita (' + l.visitas.length + ')');
    await l.ctx.close();
    // Caso 4: escondida até fechar, nada
    l = await abrirComo({ estado: 'hidden', pre: false });
    await l.page.waitForTimeout(1500);
    await l.page.evaluate(() => window.dispatchEvent(new Event('pagehide')));
    await l.page.close({ runBeforeUnload: true });
    await new Promise(ok => setTimeout(ok, 600));
    conferir(l.api.length === 0 && l.visitas.length === 0, 'à vista (v13), caso 4: escondida até fechar, nada vai ao garçom (' + l.api.length + ' pedidos)');
    await l.ctx.close();
    // Pré-renderização: visível, mas em pré-renderização, nada; ao sair dela (prerenderingchange), uma visita
    l = await abrirComo({ estado: 'visible', pre: true });
    await l.page.waitForTimeout(1500);
    const nadaAntes = l.api.length === 0;
    const ativou = Date.now();
    await l.page.evaluate(() => window.__visibilidade('visible', false));
    await l.page.waitForTimeout(600);
    e = ev(l);
    conferir(nadaAntes && l.visitas.length === 1 && !!e && e.fbclid === CODIGO && Date.parse(e.ocorrido_em) >= ativou - 50,
      'à vista (v13), pré-renderização: nada enquanto document.prerendering é true; ao sair dela, uma visita, nesse instante');
    await l.ctx.close();
  }

  conferir(fora.length === 0, 'nenhum pedido para fora de 127.0.0.1' + (fora.length ? ' (' + [...new Set(fora)].join(', ') + ')' : ''));
  await browser.close();
  srv.close();
  console.log('\n' + (falhas ? falhas + ' conferência(s) falharam' : 'Tudo certo: todas as conferências passaram'));
  process.exit(falhas ? 1 : 0);
})().catch(e => { console.error(e); process.exit(1); });
