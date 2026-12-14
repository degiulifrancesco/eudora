/* EUDORA · STANZA C · CONOSCENZA — meccaniche di gioco (i testi sono in testi_conoscenza.js) */
(function(){
const T = window.TESTI_CONOSCENZA, { $, $$, h, esc, sfx, wait, shuffle, toast } = EU, I = 'img/06_conoscenza/';

/* pentagramma per le carte con le note */
const STEP = { DO: -2, RE: -1, MI: 0, FA: 1, SOL: 2, LA: 3, SI: 4 };
function staff(spec){
  const notes = spec.replace('note:', '').split(' ');
  const lines = [0,1,2,3,4].map(i => `<line x1="4" x2="96" y1="${30+i*8}" y2="${30+i*8}" stroke="currentColor" stroke-width=".8"/>`).join('');
  const heads = notes.map((n, i) => { const y = 62 - STEP[n]*4, x = 22 + i*20; const ledger = STEP[n] <= -2 ? `<line x1="${x-7}" x2="${x+7}" y1="70" y2="70" stroke="currentColor" stroke-width=".8"/>` : ''; return `${ledger}<ellipse cx="${x}" cy="${y}" rx="4.6" ry="3.4" transform="rotate(-20 ${x} ${y})" fill="currentColor"/><line x1="${x+4.2}" x2="${x+4.2}" y1="${y}" y2="${y-22}" stroke="currentColor" stroke-width="1"/>` }).join('');
  return `<svg class="staff" viewBox="0 0 100 80">${lines}${heads}</svg>`;
}
const glyph = s => s.startsWith('note:') ? staff(s) : `<span class="gl">${esc(s)}</span>`;

/* ---------------- INGRESSO: i numeri primi ---------------- */
/* disegno: in alto la "scala" dei numeri primi fino a 100, in basso la funzione Z(t) di Riemann-Siegel con i suoi zeri */
function drawZeta(cv){
  const g = cv.getContext('2d'), W = cv.width, H = cv.height;
  g.fillStyle = '#0a0e14'; g.fillRect(0, 0, W, H);
  const gold = '#e7b56a', ice = '#7fd3ff', dim = 'rgba(220,236,255,.25)';
  g.font = '500 15px Montserrat, sans-serif'; g.fillStyle = '#dcecff';
  // scala dei primi
  const isP = n => { if (n < 2) return false; for (let d = 2; d*d <= n; d++) if (n % d === 0) return false; return true };
  g.fillText('Quanti numeri primi ci sono fino a x', 20, 26);
  const x0 = 40, y0 = 230, sx = (W-70)/100, sy = 7.2; let c = 0;
  g.strokeStyle = dim; g.beginPath(); g.moveTo(x0, 40); g.lineTo(x0, y0); g.lineTo(W-20, y0); g.stroke();
  g.strokeStyle = gold; g.lineWidth = 2; g.beginPath(); g.moveTo(x0, y0);
  for (let n = 1; n <= 100; n++){ const x = x0 + n*sx; if (isP(n)){ g.lineTo(x, y0 - c*sy); c++; g.lineTo(x, y0 - c*sy) } else g.lineTo(x, y0 - c*sy) }
  g.stroke(); g.fillStyle = gold; c = 0;
  for (let n = 1; n <= 100; n++) if (isP(n)){ c++; g.beginPath(); g.arc(x0 + n*sx, y0 - c*sy, 2.6, 0, 7); g.fill() }
  g.fillStyle = '#9fb3c8'; g.font = '12px Montserrat, sans-serif'; [0,25,50,75,100].forEach(v => g.fillText(v, x0 + v*sx - 6, y0 + 16));
  // funzione Z(t)
  const theta = t => t/2*Math.log(t/(2*Math.PI)) - t/2 - Math.PI/8 + 1/(48*t) + 7/(5760*t*t*t);
  const Z = t => { const a = Math.sqrt(t/(2*Math.PI)), N = Math.floor(a), p = a - N, th = theta(t); let s = 0; for (let n = 1; n <= N; n++) s += Math.cos(th - t*Math.log(n))/Math.sqrt(n); const C0 = Math.cos(2*Math.PI*(p*p - p - 1/16))/Math.cos(2*Math.PI*p); return 2*s + (N % 2 ? 1 : -1)*Math.pow(a, -.5)*C0 };
  const ty = 420, tx0 = 40, t1 = 10, t2 = 52, stx = (W-70)/(t2-t1), sty = 28;
  g.fillStyle = '#dcecff'; g.font = '500 15px Montserrat, sans-serif'; g.fillText('La funzione zeta di Riemann e i suoi zeri', 20, 290);
  g.strokeStyle = dim; g.lineWidth = 1; g.beginPath(); g.moveTo(tx0, ty); g.lineTo(W-20, ty); g.stroke();
  g.strokeStyle = ice; g.lineWidth = 2; g.beginPath(); let prev = null; const zeros = [];
  for (let t = t1; t <= t2; t += .02){ const z = Z(t), x = tx0 + (t-t1)*stx, y = ty - Math.max(-4.5, Math.min(4.5, z))*sty; t === t1 ? g.moveTo(x, y) : g.lineTo(x, y); if (prev !== null && Math.sign(prev) !== Math.sign(z)) zeros.push(x); prev = z }
  g.stroke();
  zeros.forEach(x => { g.fillStyle = gold; g.shadowColor = gold; g.shadowBlur = 12; g.beginPath(); g.arc(x, ty, 5, 0, 7); g.fill(); g.shadowBlur = 0 });
  g.fillStyle = '#9fb3c8'; g.font = '12px Montserrat, sans-serif'; g.fillText('i punti dorati sono gli zeri: 14,13 · 21,02 · 25,01 · 30,42 · 32,94 …', 20, 545);
}

function ingresso(sc){
  const S = T.ingresso; let row = 0; const fact = S.numeri.map(() => []);
  const box = h(`<div class="primes">
    <div class="pr-panel">
      <div class="zeta"><canvas width="760" height="560"></canvas><p>${S.pannello}</p></div>
      <div class="pr-right">
        <div class="targets">${S.numeri.map((n, i) => `<div class="tg" data-i="${i}"><b>${n}</b><span class="eq">=</span><span class="fs"></span><em class="prod"></em></div>`).join('')}</div>
        <div class="keypad">${S.primi.map(p => `<button class="key" data-p="${p}">${p}</button>`).join('')}<button class="key fn" data-f="del">⌫</button><button class="key fn" data-f="clr">C</button></div>
      </div></div></div>`);
  sc.body.append(box);
  drawZeta($('.zeta canvas', box));
  function paint(){
    $$('.tg', box).forEach((t, i) => {
      const f = fact[i], prod = f.reduce((a, b) => a*b, 1);
      t.classList.toggle('cur', i === row); $('.fs', t).textContent = f.length ? f.join(' × ') : '…';
      $('.prod', t).textContent = f.length ? '= ' + prod : ''; t.classList.toggle('over', prod > S.numeri[i]);
      let r = $('.rest', t); if (!r){ r = document.createElement('span'); r.className = 'rest'; t.append(r) }
      r.textContent = prod < S.numeri[i] ? 'Resta da scomporre: ' + (S.numeri[i] / prod) : '';
    });
  }
  paint();
  $$('.tg', box).forEach(t => t.onclick = () => { if (!t.classList.contains('ok')){ row = +t.dataset.i; paint() } });
  $$('.key', box).forEach(k => k.onclick = async () => {
    if (row < 0) return; sfx('click');
    const f = fact[row];
    if (k.dataset.f === 'del') f.pop(); else if (k.dataset.f === 'clr') f.length = 0;
    else {
      // aiuto: si accetta solo un primo che divide davvero quello che resta da scomporre
      const p = +k.dataset.p, rest = S.numeri[row] / f.reduce((a, b) => a*b, 1);
      const flash = c => { k.classList.remove('yes', 'nope'); void k.offsetWidth; k.classList.add(c); setTimeout(() => k.classList.remove(c), 700) };
      if (rest % p === 0){ f.push(p); flash('yes'); sfx('tic') }
      else { flash('nope'); sfx('no'); toast(`${p} non divide ${rest}: provate un altro numero primo.`, 'err', 2600); return }
    }
    paint();
    const prod = f.reduce((a, b) => a*b, 1);
    if (prod === S.numeri[row] && f.length){
      const t = $$('.tg', box)[row]; t.classList.add('ok'); sfx('ok');
      const next = fact.findIndex((x, i) => !$$('.tg', box)[i].classList.contains('ok')); row = next; paint();
      if (next < 0){ await wait(700); sc.win(S.riuscito) }
    } else if (prod > S.numeri[row]){ sfx('no') }
  });
}

/* ---------------- HEDY: le scoperte ---------------- */
function hedy(sc){
  const S = T.hedy, link = {}; let picked = null;
  const box = h(`<div class="lab">
    <div class="portrait" style="background-image:url('${I}hedy_ritratto.jpg')"></div>
    <div class="pane dark quote-p"><h4>Hedy</h4><p class="voce">${S.saluto}</p></div>
    <div class="match">
      <div class="m-col">${S.scoperte.map((d, i) => `<div class="m-a" role="button" tabindex="0" data-i="${i}"><b>${esc(d.nome)}</b><i>${esc(d.anno)}</i><span class="mf"></span></div>`).join('')}</div>
      <div class="m-col">${S.fatti.map((f, j) => `<button class="m-b" data-j="${j}">${esc(f)}</button>`).join('')}</div>
      <svg class="cables" preserveAspectRatio="none"></svg>
      <div class="check"><button class="btn primary" id="verH"><span class="node"></span>Verifica</button></div>
    </div></div>`);
  sc.body.append(box);
  EU.say(S.saluto, 'narratore');
  const m = $('.match', box);
  const FH = S.scoperte.map((d, i) => { const f = EU.fonte({ accetta: d.fonte || [], etichetta: 'Scheda' }); $$('.mf', m)[i].append(f); f.addEventListener('click', e => e.stopPropagation()); return f });
  function draw(){
    const svg = $('.cables', m), r = m.getBoundingClientRect(); svg.setAttribute('viewBox', `0 0 ${r.width} ${r.height}`); svg.innerHTML = '';
    $$('.m-a', m).forEach(a => a.classList.toggle('linked', link[a.dataset.i] !== undefined));
    $$('.m-b', m).forEach(b => b.classList.toggle('linked', Object.values(link).includes(+b.dataset.j)));
    Object.entries(link).forEach(([i, j]) => { const a = $$('.m-a', m)[i].getBoundingClientRect(), b = $$('.m-b', m)[j].getBoundingClientRect();
      const x1 = a.right - r.left, y1 = a.top + a.height/2 - r.top, x2 = b.left - r.left, y2 = b.top + b.height/2 - r.top;
      svg.insertAdjacentHTML('beforeend', `<path d="M${x1} ${y1} C ${x1+60} ${y1}, ${x2-60} ${y2}, ${x2} ${y2}" stroke="#7fd3ff" stroke-width="2.2" fill="none" stroke-dasharray="6 5" filter="drop-shadow(0 0 4px #7fd3ff)"><animate attributeName="stroke-dashoffset" from="22" to="0" dur="1s" repeatCount="indefinite"/></path>`) });
  }
  $$('.m-a', m).forEach(a => a.onclick = () => { sfx('click'); $$('.m-a', m).forEach(x => x.classList.remove('picked')); a.classList.add('picked'); picked = +a.dataset.i });
  $$('.m-b', m).forEach(b => b.onclick = () => { if (picked === null) return toast('Prima cliccate una scoperta, poi la frase.'); for (const k in link) if (link[k] === +b.dataset.j) delete link[k]; link[picked] = +b.dataset.j; picked = null; sfx('spina'); $$('.m-a', m).forEach(x => x.classList.remove('picked')); draw() });
  const ro = new ResizeObserver(draw); ro.observe(m); sc.onClose = () => ro.disconnect();
  $('#verH', m).onclick = async () => {
    if (Object.keys(link).length < S.scoperte.length) return toast('Abbinate tutte le scoperte.', 'err');
    let ok = 0; S.scoperte.forEach((d, i) => { if (link[i] === d.fatto) ok++; else delete link[i] }); draw();
    if (ok < S.scoperte.length) return toast(ok + ' ' + S.errore, 'err', 4200);
    if (!EU.fonti(FH)) return;
    ro.disconnect(); sfx('ok'); m.remove();
    $('.portrait', box).style.backgroundImage = `url('${I}hedy_entusiasta.jpg')`; $('.portrait', box).classList.add('pop');
    $('.quote-p .voce', box).innerHTML = S.entusiasta; EU.say(S.entusiasta, 'narratore');
    const q = h('<div class="pane agree"></div>'); box.append(q);
    EU.scelta(q, { domanda: S.domanda, opzioni: S.opzioni, giusta: null, onOk: async i => {
      EU.progress.risposta('hedy', S.opzioni[i]);
      await wait(600);
      q.insertAdjacentHTML('beforeend', `<div class="ip-reply"><span class="mini-portrait" style="background-image:url('${I}ipazia_dubbiosa.jpg')"></span><p class="voce">${S.ipazia_risponde}</p></div>`);
      EU.say(S.ipazia_risponde, 'eudora'); await wait(4500); sc.win(S.riuscito);
    } });
  };
}

/* ---------------- IPAZIA: la stanza cinese ---------------- */
function ipazia(sc){
  const S = T.ipazia; let k = 0;
  const rules = shuffle([...S.giri.map(g => [g.ingresso, g.risposta]), ...S.regole_extra]);
  const hand = shuffle([...new Set([...S.giri.map(g => g.risposta), ...S.carte_extra])]);
  const box = h(`<div class="chinese">
    <div class="slotin"><p class="lbl">Dalla fessura arriva:</p><div class="card in"></div><p class="cnt"></p></div>
    <div class="manual"><h4>Manuale delle regole</h4><div class="rules">${rules.map(([a, b]) => `<div class="rule"><span>${glyph(a)}</span><em>→ rispondi →</em><span>${glyph(b)}</span></div>`).join('')}</div></div>
    <div class="hand">${hand.map((c, i) => `<button class="card out" data-c="${esc(c)}">${glyph(c)}</button>`).join('')}</div></div>`);
  sc.body.append(box);
  (async () => { await EU.dialog({ kicker: 'Ipazia', title: 'La stanza cinese', html: `<div class="dlg-portrait" style="background-image:url('${I}ipazia_ritratto.jpg')"></div><p class="voiceline">${S.saluto}</p>`, voce: S.saluto, buttons: [{ label: 'Entriamo', primary: true }] }); deal() })();
  function deal(){ const c = $('.card.in', box); c.classList.remove('arrive'); void c.offsetWidth; c.innerHTML = glyph(S.giri[k].ingresso); c.classList.add('arrive'); sfx('carta'); $('.cnt', box).textContent = 'Carta ' + (k+1) + ' di ' + S.giri.length }
  $$('.card.out', box).forEach(b => b.onclick = async () => {
    if (k >= S.giri.length) return;
    if (b.dataset.c !== S.giri[k].risposta){ b.classList.add('wrong'); setTimeout(() => b.classList.remove('wrong'), 600); return toast(S.errore, 'err') }
    sfx('carta'); b.classList.add('sent'); setTimeout(() => b.classList.remove('sent'), 900);
    k++;
    if (k < S.giri.length) return setTimeout(deal, 700);
    $('.card.in', box).innerHTML = ''; await wait(800);
    const q = h(`<div class="pane after-chinese"><p>${S.fatto}</p></div>`); box.append(q);
    EU.scelta(q, { domanda: S.domanda, opzioni: S.opzioni, giusta: null, onOk: async i => {
      EU.progress.risposta('stanza_cinese', S.opzioni[i]);
      await wait(500);
      const dur = EU.melody([[329.6,1],[329.6,1],[349.2,1],[392,1],[392,1],[349.2,1],[329.6,1],[293.7,1],[261.6,1],[261.6,1],[293.7,1],[329.6,1],[329.6,1.5],[293.7,.5],[293.7,2]], 112);
      await EU.dialog({ kicker: 'Ipazia', title: 'Che cosa avete fatto?', wide: true, html: `<div class="dlg-portrait" style="background-image:url('${I}ipazia_dubbiosa.jpg')"></div>${S.rivelazione}`, buttons: [{ label: 'Continua', primary: true }] });
      sc.win(S.riuscito);
    } });
  });
}

/* ---------------- NUMERI: anomalia 42 ---------------- */
function calcolatrice(){
  const c = h(`<div class="calc pane dark"><h4>Calcolatrice</h4><div class="c-disp"><span class="c-expr"></span><b class="c-res">0</b></div>
    <div class="c-keys">${['7','8','9','÷','4','5','6','×','1','2','3','−','0',',','=','+','C','x²','√','⌫'].map(k => `<button data-k="${k}">${k}</button>`).join('')}</div></div>`);
  let e = '';
  const show = r => { $('.c-expr', c).textContent = e; $('.c-res', c).textContent = r ?? (e || '0') };
  const ev = () => { try { const v = Function('return (' + e.replace(/×/g,'*').replace(/÷/g,'/').replace(/−/g,'-').replace(/,/g,'.') + ')')(); return Number.isFinite(v) ? +v.toFixed(6) : null } catch(x){ return null } };
  $$('button', c).forEach(b => b.onclick = () => {
    const k = b.dataset.k; sfx('digita');
    if (k === 'C'){ e = ''; return show() }
    if (k === '⌫'){ e = e.slice(0, -1); return show() }
    if (k === '='){ const v = ev(); if (v === null) return show('errore'); const r = String(v).replace('.', ','); $('.c-expr', c).textContent = e + ' ='; e = r; $('.c-res', c).textContent = r; return }
    if (k === 'x²' || k === '√'){ const v = ev(); if (v === null) return show('errore'); const r = k === 'x²' ? v*v : Math.sqrt(v); const t = String(+r.toFixed(6)).replace('.', ','); $('.c-expr', c).textContent = (k === 'x²' ? '(' + e + ')²' : '√' + e) + ' ='; e = t; $('.c-res', c).textContent = t; return }
    e += k; show();
  });
  return c;
}
function numeri(sc){
  const S = T.numeri;
  const box = h(`<div class="numbers"><div class="alarm"><img src="${I}anomalia_42.png" alt=""><div><b>${S.anomalia}</b><span class="typed"></span></div></div></div>`);
  sc.body.append(box);
  const step = (html, label = 'Avanti') => new Promise(r => { const p = h(`<div class="pane dark story"><p class="voce"></p><div class="check"><button class="btn primary"><span class="node"></span>${label}</button></div></div>`); box.append(p); const v = $('.voce', p); EU.say(html, 'eudora'); EU.typewrite(v, html, 28); $('button', p).onclick = () => { EU.shutUp(); v._stop = true; v.innerHTML = html; p.remove(); r() } });
  (async () => {
    sfx('allarme'); await wait(1800); await EU.typewrite($('.typed', box), '&gt; 42', 260); await wait(1200);
    await step(S.eudora);
    await step(S.ipazia, 'Indaghiamo');
    $('.alarm', box).classList.add('small');
    proprieta();
  })();
  function proprieta(){
    sc.setIstr(S.calcola_istr);
    const ans = S.proprieta.map(() => null);
    const w = h(`<div class="props-wrap"><div class="pane props"><h4>Le proprietà di 42</h4>${S.proprieta.map((q, i) => `<div class="prop" data-i="${i}"><div><b>${esc(q.domanda)}</b><i>${esc(q.aiuto)}</i></div><span class="yn"><button class="chip" data-v="1">Sì</button><button class="chip" data-v="0">No</button></span></div>`).join('')}
      <div class="check"><button class="btn primary" id="verP"><span class="node"></span>Verifica</button></div></div></div>`);
    w.append(calcolatrice()); box.append(w);
    $$('.prop', w).forEach(pr => $$('.chip', pr).forEach(c => c.onclick = () => { sfx('click'); ans[+pr.dataset.i] = c.dataset.v === '1'; $$('.chip', pr).forEach(x => x.classList.remove('sel', 'wrong', 'right')); c.classList.add('sel') }));
    $('#verP', w).onclick = async () => {
      if (ans.includes(null)) return toast('Rispondete a tutte le domande.', 'err');
      let ok = 0; S.proprieta.forEach((q, i) => { const pr = $$('.prop', w)[i], c = $('.chip.sel', pr); if (ans[i] === q.giusta){ ok++; c.classList.add('right') } else c.classList.add('wrong') });
      if (ok < S.proprieta.length) return toast(ok + ' ' + S.errore_prop, 'err', 4500);
      sfx('ok'); await wait(900); w.remove();
      await EU.dialog({ kicker: 'Ipazia', title: 'Un numero come tanti', html: `<div class="dlg-portrait" style="background-image:url('${I}ipazia_dubbiosa.jpg')"></div><p>${S.conclusione}</p>`, buttons: [{ label: 'Cerchiamo nella biblioteca', primary: true }] });
      libri();
    };
  }
  function libri(){
    sc.setIstr(S.libri_istr); $('.alarm', box) && $('.alarm', box).remove();
    S.libri.forEach((L, i) => {
      const b = h(`<button class="shelfbook" style="left:${L.x}%;top:${L.y}%" aria-label="Un libro sullo scaffale"></button>`); box.append(b);
      b.onclick = async () => {
        sfx('carta'); EU.burst(L.x, L.y, 20);
        const v = await EU.dialog({ kicker: 'Libro ' + (i+1), title: L.titolo, wide: true, html: `<div class="bookrow"><img src="${I}libro_guida.png" alt=""><p>${L.testo}</p></div>`, buttons: [{ label: 'Rimetti a posto', value: 0 }, { label: 'È questo il libro', primary: true, value: 1 }] });
        if (!v) return;
        if (!L.giusto){ b.classList.add('wrong'); return toast(S.libro_sbagliato, 'err', 4000) }
        sfx('vetro'); b.classList.add('found'); EU.burst(L.x, L.y, 60); $$('.shelfbook', box).forEach(x => { if (x !== b) x.remove() });
        await wait(2200); b.remove(); riflessione();
      };
    });
  }
  async function riflessione(){
    await EU.dialog({ kicker: 'Ipazia', title: 'La risposta e la domanda', wide: true, html: `<div class="dlg-portrait" style="background-image:url('${I}ipazia_ritratto.jpg')"></div><p class="voiceline">${S.riflessione}</p>`, voce: S.riflessione, buttons: [{ label: 'Continua', primary: true }] });
    const q = h(`<div class="pane ask42"><h4>La vostra domanda</h4><p>${esc(S.domanda_istr)}</p><textarea rows="3" maxlength="300" placeholder="${esc(S.domanda_segnaposto)}"></textarea><div class="check"><button class="btn primary"><span class="node"></span>Consegna la domanda</button></div></div>`);
    box.append(q);
    $('button', q).onclick = () => { const v = $('textarea', q).value.trim(); if (v.length < 10) return toast('Scrivete una domanda completa.', 'err'); EU.progress.risposta('domanda_eudora', v); sfx('ok'); q.remove(); sortGame() };
  }
  function sortGame(){
    sc.setIstr(S.ordina_istr);
    const place = {}; let picked = null; const cards = shuffle(S.carte.map((c, i) => ({ ...c, i })));
    const g = h(`<div class="sorter"><div class="pool">${cards.map(c => `<button class="sc" data-i="${c.i}">${esc(c.testo)}</button>`).join('')}</div>
      <div class="cols">${S.colonne.map((c, j) => `<div class="col" data-j="${j}"><h4>${esc(c)}</h4><div class="drop"></div></div>`).join('')}</div>
      <div class="check"><span class="nfonte"></span><button class="btn primary" id="verN"><span class="node"></span>Verifica</button></div></div>`);
    box.append(g);
    const FN = EU.fonte({ accetta: S.fonte_ordina || [], etichetta: 'Dizionario · codice' }); $('.nfonte', g).append(FN);
    const pick = b => { sfx('click'); $$('.sc', g).forEach(x => x.classList.remove('picked')); b.classList.add('picked'); picked = b };
    $$('.sc', g).forEach(b => b.onclick = () => pick(b));
    $$('.col', g).forEach(c => c.onclick = e => { if (!picked || e.target.closest('.sc')) return; $('.drop', c).append(picked); place[picked.dataset.i] = +c.dataset.j; picked.classList.remove('picked'); picked = null; sfx('carta') });
    $('#verN', g).onclick = async () => {
      if (Object.keys(place).length < S.carte.length) return toast('Mettete tutte le carte in una colonna.', 'err');
      if (!EU.fonti([FN])) return;
      let ok = 0; S.carte.forEach((c, i) => { if (place[i] === c.col) ok++; else { delete place[i]; $('.pool', g).append($(`.sc[data-i="${i}"]`, g)) } });
      if (ok < S.carte.length) return toast(ok + ' ' + S.errore, 'err', 4200);
      sfx('ok'); $$('.col', g).forEach(c => c.classList.add('lit')); await wait(1200); sc.win(S.riuscito);
    };
  }
}

EU.Stanza({
  id: 'C', numero: T.numero, nome: T.nome, domanda: T.domanda, squadra: T.squadra, codice: T.codice,
  sfondo: I + 'laboratorio_sfondo.jpg', mood: 'laboratorio',
  ingresso: { titolo: T.ingresso.titolo, istruzione: T.ingresso.istruzione, sfondo: I + 'laboratorio_sfondo.jpg', apri: ingresso },
  stazioni: [
    { id: 'hedy', nome: T.hedy.nome, sotto: T.hedy.sotto, lettere: T.hedy.lettere, istruzione: T.hedy.istruzione, x: 20, y: 58, sfondo: I + 'laboratorio_sfondo.jpg', cls: 'dark blurbg', apri: hedy },
    { id: 'ipazia', nome: T.ipazia.nome, sotto: T.ipazia.sotto, lettere: T.ipazia.lettere, istruzione: T.ipazia.istruzione, x: 84, y: 52, sfondo: I + 'stanza_cinese.jpg', cls: 'dark', apri: ipazia },
    { id: 'numeri', nome: T.numeri.nome, sotto: T.numeri.sotto, lettere: T.numeri.lettere, istruzione: T.numeri.istruzione, x: 55, y: 38, sfondo: I + 'numeri_sala_tre_libri.jpg', cls: 'clear', apri: numeri }
  ],
  chiusura: T.chiusura
});
})();
