/* EUDORA · FINALE — il discorso, il motto, il segno (testi in testi_corale.js) */
(function(){
const F = window.TESTI_CORALE.finale, { $, $$, h, esc, sfx, wait, store } = EU, stage = $('#stage');
EU.setStage(stage); EU.setMood('alba');
stage.innerHTML = `<div class="room-bg fin-bg" style="background-image:url('img/08_finale/albero_finale.jpg')"></div><div class="fin-veil"></div>
  <div class="fin-speech" id="sp"></div>
  <div class="motto" id="motto"></div>
  <button class="frame-seg" id="frame" aria-label="${esc(F.cornice)}"><img id="segImg" alt=""><span>${esc(F.cornice)}</span></button>
  <canvas class="rootfx" id="rf"></canvas>
  <div class="regola" id="regola"></div>
  <nav class="roomnav"><a class="btn small ghost" href="${EU.IMP.pagine.home}">${EU.ICON.indietro}<span>${esc(F.ricomincia)}</span></a></nav>
  <input type="file" id="file" accept="image/*" hidden>`;
EU.initFx(stage); EU.toolbar(stage); EU.fx.dust(.25);

const regola = EU.progress.risposta('regola_classe');
if (regola) $('#regola').innerHTML = `<b>La regola della classe</b>${esc(regola)}`;
const saved = store.get('eudora-segno', null); if (saved){ $('#segImg').src = saved; $('#frame').classList.add('has') }

/* radice di luce che corre dallo zoccolo alla cornice */
const cv = $('#rf'), g = cv.getContext('2d'); let W, H, t0 = 0, run = false;
const fit = () => { const r = stage.getBoundingClientRect(), d = Math.min(2, devicePixelRatio || 1); W = cv.width = r.width*d; H = cv.height = r.height*d };
new ResizeObserver(fit).observe(stage); fit();
const P0 = [.66, .66], P3 = [.40, .72], C1 = [.58, .74], C2 = [.47, .70];
const bez = u => [0,1].map(k => { const v = 1-u; return v*v*v*P0[k] + 3*v*v*u*C1[k] + 3*v*u*u*C2[k] + u*u*u*P3[k] });
(function loop(ms){ requestAnimationFrame(loop); if (!run) return; if (!t0) t0 = ms; const u = Math.min(1, (ms - t0)/2600);
  g.clearRect(0, 0, W, H); g.lineCap = 'round'; g.strokeStyle = 'rgba(255,214,150,.9)'; g.lineWidth = W/600; g.shadowColor = '#ffcc80'; g.shadowBlur = W/80; g.beginPath();
  for (let s = 0; s <= u; s += .01){ const [x, y] = bez(s); s === 0 ? g.moveTo(x*W, y*H) : g.lineTo(x*W, y*H) } g.stroke();
  const [x, y] = bez(u); g.fillStyle = '#fff'; g.beginPath(); g.arc(x*W, y*H, W/220, 0, 7); g.fill();
  if (u >= 1 && !cv.dataset.done){ cv.dataset.done = 1; $('#frame').classList.add('on'); sfx('lettera'); EU.burst(25, 72, 80) }
})();

async function discorso(){
  const sp = $('#sp');
  for (const line of F.discorso){
    const p = h('<p class="voce"></p>'); sp.append(p); const said = EU.say(line, 'eudora');
    await EU.typewrite(p, line, 30); await said; await wait(EU.isVoiceOn() ? 500 : 1400);
  }
  await wait(600); sp.classList.add('dim');
  $('#motto').innerHTML = `<span>${esc(F.motto)}</span>`; $('#motto').classList.add('on'); sfx('codice'); EU.burst(50, 40, 120);
  await wait(2600); run = true;
  await wait(3200); $('#frame').classList.add('pulse');
}
$('#frame').onclick = async () => {
  sfx('click');
  const v = await EU.dialog({ kicker: 'La sfida', title: F.sfida_titolo, html: F.sfida, wide: true, buttons: [{ label: F.carica, value: 'up' }, { label: 'Chiudi', primary: true, value: null }] });
  if (v === 'up') $('#file').click();
};
$('#file').onchange = e => {
  const f = e.target.files[0]; if (!f) return; const r = new FileReader();
  r.onload = () => { const im = new Image(); im.onload = () => { const c = document.createElement('canvas'), s = Math.min(1, 1200/Math.max(im.width, im.height)); c.width = im.width*s; c.height = im.height*s; c.getContext('2d').drawImage(im, 0, 0, c.width, c.height); const url = c.toDataURL('image/jpeg', .82); $('#segImg').src = url; $('#frame').classList.add('has'); store.set('eudora-segno', url); sfx('lettera'); EU.burst(25, 72, 60) }; im.src = r.result };
  r.readAsDataURL(f);
};
// avvio: serve un clic per la voce e la musica
const start = h(`<button class="btn primary startfin"><span class="node"></span>Ascolta Eudora</button>`); stage.append(start);
start.onclick = async () => { await EU.unlockAudio(); start.remove(); discorso() };
})();
