// Soso & Lala – monta os saquinhos, o granulado e a calda; com ?video na URL liga as animações.
//
// Os sabores ficam em sabores.js (carregar antes deste arquivo).

(function () {
  const fl = document.querySelector('.flyer');
  const mk = (cls, parent, tag) => { const e = document.createElement(tag || 'div'); e.className = cls; (parent || fl).appendChild(e); return e; };
  let seed = 11; const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647; // fixo: sai sempre igual

  // saquinhos: <div class="bag" data-f="morango"></div>
  document.querySelectorAll('.bag[data-f]').forEach(b => {
    const f = SABORES[b.dataset.f];
    b.style.setProperty('--fill', f.fill); b.style.setProperty('--fill2', f.fill2);
    if (f.dot) b.style.setProperty('--dot', f.dot);
    if (f.swirl) b.style.setProperty('--swirl', f.swirl);
    b.innerHTML = '<div class="tail"></div><div class="neck"></div><div class="knot"></div><div class="body"></div>' +
      '<div class="gloss"></div><div class="gloss2"></div>' +
      (b.hasAttribute('data-stk') ? '<div class="stk">S&amp;L<small>GOURMET</small></div>' : '');
  });
  // nome do sabor em elementos com data-nome
  document.querySelectorAll('[data-nome]').forEach(e => { e.textContent = SABORES[e.dataset.nome].nome; });

  // granulado espalhado
  const cores = ['#ffffff', '#7fe6c8', '#ffd84a', '#5a2a12', '#8fd3ff', '#ff2f7d'];
  document.querySelectorAll('.sprinkles').forEach(box => {
    const n = Number(box.dataset.n || 40);
    for (let i = 0; i < n; i++) {
      const s = mk('', box, 'i');
      s.style.cssText = `left:${rnd() * 100}%;top:${rnd() * 100}%;rotate:${rnd() * 180}deg;background:${cores[i % cores.length]};scale:${.7 + rnd() * .6}`;
    }
  });

  // calda de chocolate (SVG com gotas)
  document.querySelectorAll('.drip').forEach(d => {
    let p = 'M0,0 H1080 V70 ';
    const drops = [[1040, 120], [960, 60], [880, 150], [790, 80], [700, 128], [610, 62], [520, 170], [430, 86], [340, 132], [250, 66], [160, 150], [70, 92]];
    for (const [x, h] of drops) p += `L${x + 40},70 Q${x + 20},74 ${x + 18},${h - 14} A18,18 0 0 1 ${x - 18},${h - 14} Q${x - 20},74 ${x - 40},70 `;
    p += 'H0 Z';
    d.innerHTML = `<svg viewBox="0 0 1080 190" preserveAspectRatio="none">
      <defs><linearGradient id="cg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#2a0f04"/><stop offset=".55" stop-color="#5c2c14"/><stop offset="1" stop-color="#7a3d1c"/></linearGradient></defs>
      <path d="${p}" fill="url(#cg)"/>
    </svg>`;
  });

  // área segura dos Stories: o conteúdo vai para .safe; fundos ficam em tela cheia
  const BG = '.rays,.dots,.sprinkles,.drip,.sun';
  const safe = document.createElement('div'); safe.className = 'safe';
  [...fl.children].filter(c => !c.matches(BG)).forEach(c => safe.appendChild(c));
  fl.appendChild(safe);
  if (location.search.includes('guias')) {
    mk('guide').style.top = '0'; mk('guide').style.bottom = '0';
    fl.querySelectorAll('.guide').forEach(g => g.textContent = 'coberto pelo Instagram');
  }

  if (!location.search.includes('video')) return;

  // ---------- modo vídeo ----------
  document.documentElement.classList.add('video');
  const d = fl.dataset;
  if (d.slam) fl.style.setProperty('--slam', d.slam + 's');
  if (d.ringY) fl.style.setProperty('--ringY', d.ringY + 'px');
  if (d.sway) fl.style.setProperty('--sway', d.sway + 's');

  const content = [...fl.children].filter(c => !c.matches(BG));
  const cam = mk('cam'), shake = mk('shake', cam);
  content.forEach(c => shake.appendChild(c));

  // granulado e bolhas subindo
  const box = mk('particles');
  for (let i = 0; i < 44; i++) {
    const e = mk(i % 3 ? 'fall' : 'bubble', box), dur = 4 + rnd() * 5;
    e.style.cssText = `left:${rnd() * 100}%;--dx:${(rnd() - .5) * 240}px;--rot:${(rnd() - .5) * 900}deg;` +
      `animation-duration:${dur}s;animation-delay:${-rnd() * dur}s;` + (i % 3 ? `background:${cores[i % cores.length]}` : `--sz:${10 + rnd() * 22}px`);
  }
  mk('fx-ring'); mk('fx-ring r2'); mk('fx-flash');
  (d.sweeps || '').split(',').filter(Boolean).forEach(t => mk('fx-sweep').style.setProperty('--t', t + 's'));

  window.setT = t => document.getAnimations().forEach(a => { a.pause(); a.currentTime = t * 1000; });
})();
