/*
 * render.js — transforma as páginas HTML dos flyers em imagem PNG ou vídeo MP4.
 *
 * Uso (de dentro da pasta do projeto):
 *   node video-render/render.js png arquivo.html saida.png            -> flyer estático (1080x1920)
 *   node video-render/render.js preview "arquivo.html?video" 1 2.2 5  -> PNGs desses instantes (em segundos)
 *   node video-render/render.js video "arquivo.html?video" saida.mp4 15 -> vídeo MP4 de 15 s
 *
 * Como o vídeo é feito (sem ffmpeg):
 *   1. Um Chrome sem janela (Puppeteer) abre o flyer com ?video, que liga as animações.
 *   2. Para cada quadro, a página é "congelada" no instante exato com window.setT(t)
 *      (definido em anim.js / soso.js / hm.js) e é tirada uma captura em JPEG.
 *   3. Um segundo Chrome abre encoder.html, que codifica os quadros em H.264 com a
 *      API WebCodecs e monta o arquivo .mp4 com a biblioteca mp4-muxer.
 * Assim o vídeo sai perfeito em 30 fps, mesmo que o computador seja lento.
 */
const puppeteer = require('puppeteer-core');
const fs = require('fs'), path = require('path');

const ROOT = path.resolve(__dirname, '..');            // pasta do projeto (onde estão os flyers)
const CHROME = 'C:/Program Files/Google/Chrome/Application/chrome.exe';  // usa o Chrome já instalado
const W = 1080, H = 1920, FPS = 30;                    // formato stories do Instagram, 30 quadros/s

// Converte "pagina.html?video" em uma URL file:/// absoluta, mantendo o ?parâmetro
const fileUrl = f => { const [p, q] = f.split('?'); return 'file:///' + path.resolve(ROOT, p).replace(/\\/g, '/') + (q ? '?' + q : ''); };

(async () => {
  const [mode, ...args] = process.argv.slice(2);

  // Navegador que mostra o flyer
  const browser = await puppeteer.launch({ executablePath: CHROME, headless: 'new',
    args: ['--hide-scrollbars', '--allow-file-access-from-files'] });
  const page = await browser.newPage();
  await page.setViewport({ width: W, height: H, deviceScaleFactor: 1 });
  const html = args.shift() || 'video.html';
  await page.goto(fileUrl(html), { waitUntil: 'networkidle0' });   // espera imagens e fontes
  await page.evaluate(() => document.fonts.ready);

  // Posiciona todas as animações no instante t e espera 2 quadros para a tela atualizar
  const shot = async t => { await page.evaluate(t => window.setT(t), t);
    await page.evaluate(() => new Promise(r => requestAnimationFrame(() => requestAnimationFrame(r)))); };

  if (mode === 'png') {
    // Flyer estático: uma captura só
    await new Promise(r => setTimeout(r, 300));
    await page.screenshot({ path: path.resolve(ROOT, args[0]) }); console.log('OK ->', args[0]);
  } else if (mode === 'preview') {
    // Prévia: capturas em alguns instantes para conferir a animação sem gerar o vídeo inteiro
    for (const t of args.map(Number)) {
      await shot(t);
      await page.screenshot({ path: path.join(__dirname, `preview-${t}s.png`) });
      console.log('preview', t);
    }
  } else {
    // Vídeo: captura quadro a quadro e manda para o codificador
    const out = path.resolve(ROOT, args[0] || 'video.mp4');
    const secs = Number(args[1] || 15), N = Math.round(secs * FPS);   // total de quadros

    // Segundo navegador: página codificadora (WebCodecs H.264 + mp4-muxer)
    const encBrowser = await puppeteer.launch({ executablePath: CHROME, headless: 'new', protocolTimeout: 600000,
      args: ['--allow-file-access-from-files'] });
    const enc = await encBrowser.newPage();
    await enc.goto(fileUrl('video-render/encoder.html'));
    await enc.evaluate((W, H, FPS) => window.startEncoder(W, H, FPS), W, H, FPS);

    const t0 = Date.now();
    for (let i = 0; i < N; i++) {
      await shot(i / FPS);
      // JPEG em base64: é o jeito de passar a imagem de um navegador para o outro
      const b64 = await page.screenshot({ type: 'jpeg', quality: 93, encoding: 'base64' });
      await enc.evaluate((b64, i) => window.addFrame(b64, i), b64, i);
      if (i % 30 === 0) console.log(`quadro ${i}/${N}  (${((Date.now()-t0)/1000).toFixed(0)}s)`);
    }

    // Finaliza o MP4 e grava no disco
    const mp4 = await enc.evaluate(() => window.finish());
    fs.writeFileSync(out, Buffer.from(mp4, 'base64'));
    await encBrowser.close();
    console.log('OK ->', out, (fs.statSync(out).size / 1e6).toFixed(1) + ' MB');
  }
  await browser.close();
})().catch(e => { console.error(e); process.exit(1); });
