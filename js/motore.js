/* =====================================================================
   EUDORA · MOTORE COMUNE
   Suoni, voce, effetti, finestre di dialogo, salvataggi e motore delle
   stanze. Non contiene testi da modificare: i testi sono nei file testi_*.js
   ===================================================================== */
(function(){
const IMP = window.EUDORA_IMPOSTAZIONI || {};
const $ = (s, r=document) => r.querySelector(s);
const $$ = (s, r=document) => [...r.querySelectorAll(s)];
const esc = s => String(s ?? '').replace(/[&<>"]/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const norm = s => String(s||'').normalize('NFD').replace(/[̀-ͯ]/g,'').toUpperCase().replace(/[^A-Z0-9]/g,'');
const wait = ms => new Promise(r => setTimeout(r, ms));
const store = {
  get(k, d){ try { const v = JSON.parse(localStorage.getItem(k)); return v ?? d } catch(e){ return d } },
  set(k, v){ try { localStorage.setItem(k, JSON.stringify(v)) } catch(e){} },
  del(k){ try { localStorage.removeItem(k) } catch(e){} }
};
function h(html){ const t = document.createElement('template'); t.innerHTML = html.trim(); return t.content.firstElementChild }
const shuffle = a => { a = [...a]; for (let i = a.length-1; i > 0; i--){ const j = Math.floor(Math.random()*(i+1)); [a[i],a[j]] = [a[j],a[i]] } return a };

/* =================== AUDIO =================== */
const MOODS = {
  notte:       [[110,.05],[164.8,.026],[220,.016],[277.2,.01]],
  specchi:     [[98,.05],[146.8,.03],[196,.016],[246.9,.012],[293.7,.006]],
  tribunale:   [[73.4,.06],[110,.03],[146.8,.014],[174.6,.01]],
  laboratorio: [[130.8,.045],[196,.024],[261.6,.014],[329.6,.01]],
  archivio:    [[87.3,.05],[130.8,.026],[174.6,.014],[220,.008]],
  corale:      [[146.8,.045],[220,.026],[293.7,.016],[370,.01]],
  alba:        [[130.8,.045],[196,.03],[261.6,.02],[329.6,.014],[392,.008]]
};
let ac = null, master = null, fxBus = null, musicBus = null, echo = null, padNodes = [], mood = 'notte', amb = null;
const AMB = { notte: 'spenta', specchi: 'specchi', tribunale: 'tribunale', laboratorio: 'laboratorio', archivio: 'archivio', corale: 'viva', alba: 'viva' };
let musicOn = store.get('eudora-musica', true), unlocked = false;
function initAudio(){
  if (ac) return;
  ac = new (window.AudioContext || window.webkitAudioContext)();
  master = ac.createGain(); master.connect(ac.destination);
  musicBus = ac.createGain(); musicBus.gain.value = 0; musicBus.connect(master);
  fxBus = ac.createGain(); fxBus.gain.value = IMP.volume_effetti ?? .9; fxBus.connect(master);
  echo = ac.createDelay(); const fb = ac.createGain(); echo.delayTime.value = .38; fb.gain.value = .28;
  echo.connect(fb); fb.connect(echo); fb.connect(fxBus);
  if (window.EudoraAmbiente){ amb = window.EudoraAmbiente(ac, musicBus); amb.set(AMB[mood] || mood) } else buildPad();
}
function buildPad(){
  padNodes.forEach(n => { try { n.stop() } catch(e){} }); padNodes = [];
  const lp = ac.createBiquadFilter(); lp.type = 'lowpass'; lp.frequency.value = 950; lp.connect(musicBus);
  (MOODS[mood] || MOODS.notte).forEach(([hz, vol], i) => {
    const o = ac.createOscillator(), g = ac.createGain(), p = ac.createStereoPanner(), l = ac.createOscillator(), lg = ac.createGain();
    o.type = 'triangle'; o.frequency.value = hz; g.gain.value = vol; p.pan.value = (i % 2 ? .4 : -.4);
    l.frequency.value = .03 + Math.random()*.05; lg.gain.value = vol*.8; l.connect(lg); lg.connect(g.gain);
    o.connect(g); g.connect(p); p.connect(lp); o.start(); l.start(); padNodes.push(o, l);
  });
}
function setMood(m){ mood = m; if (!ac) return; if (amb) amb.set(AMB[m] || m); else buildPad() }
function applyMusic(){
  if (!ac) return;
  musicBus.gain.setTargetAtTime(musicOn ? (IMP.volume_musica ?? .7) : 0, ac.currentTime, musicOn ? .6 : .1);
  $$('[data-eu="musica"]').forEach(b => { b.setAttribute('aria-pressed', String(musicOn)); const w = $('.wave', b); if (w) w.setAttribute('d', musicOn ? 'M15 8a6 6 0 0 1 0 8m3-11a10 10 0 0 1 0 14' : 'm16 9 5 6m0-6-5 6') });
}
async function unlockAudio(){ initAudio(); try { await ac.resume() } catch(e){} unlocked = true; applyMusic() }
['pointerdown','keydown'].forEach(ev => document.addEventListener(ev, () => { if (!unlocked) unlockAudio() }, {capture:true}));

function tone(hz, at, len, peak, end = hz, type = 'sine', wet = true){
  const o = ac.createOscillator(), g = ac.createGain();
  o.type = type; o.frequency.setValueAtTime(hz, at); if (end !== hz) o.frequency.exponentialRampToValueAtTime(end, at + len*.8);
  g.gain.setValueAtTime(0, at); g.gain.linearRampToValueAtTime(peak, at + .015); g.gain.exponentialRampToValueAtTime(.00001, at + len);
  o.connect(g); g.connect(fxBus); if (wet) g.connect(echo); o.start(at); o.stop(at + len + .05);
}
function noise(at, len, peak, freq = 1200, q = .8, type = 'bandpass'){
  const n = Math.floor(ac.sampleRate*len), b = ac.createBuffer(1, n, ac.sampleRate), d = b.getChannelData(0);
  for (let i = 0; i < n; i++) d[i] = (Math.random()*2-1) * (1 - i/n);
  const s = ac.createBufferSource(), f = ac.createBiquadFilter(), g = ac.createGain();
  s.buffer = b; f.type = type; f.frequency.value = freq; f.Q.value = q; g.gain.value = peak;
  s.connect(f); f.connect(g); g.connect(fxBus); s.start(at);
}
const SFX = {
  click(t){ tone(1800, t, .05, .05, 1500, 'square', false) },
  hover(t){ tone(2400, t, .04, .015, 2200, 'sine', false) },
  ok(t){ [659.3, 987.8].forEach((f,i) => tone(f, t+i*.09, .5, .06)) },
  no(t){ tone(196, t, .28, .08, 150, 'sawtooth', false); tone(185, t+.12, .3, .06, 140, 'sawtooth', false) },
  lettera(t){ [523.3, 659.3, 784, 1046.5].forEach((f,i) => tone(f, t+i*.12, 1.6, .05)) },
  codice(t){ [440, 554.4, 659.3, 880, 1108.7].forEach((f,i) => tone(f, t+i*.16, 2.6, .05)); noise(t, 1.4, .05, 4000, .5, 'highpass') },
  sblocca(t){ tone(110, t, .5, .12, 70, 'triangle', false); noise(t, .25, .2, 600); tone(880, t+.35, 1.4, .05) },
  porta(t){ noise(t, 1.6, .14, 220, .6, 'lowpass'); tone(65, t, 1.6, .1, 55, 'triangle', false) },
  leva(t){ noise(t, .08, .25, 2500, 2); tone(320, t, .12, .06, 180, 'square', false) },
  spina(t){ noise(t, .05, .3, 3000, 3); tone(1320, t+.04, .3, .04) },
  carta(t){ noise(t, .18, .12, 3500, .7, 'highpass') },
  vetro(t){ [2093, 2637, 3136].forEach((f,i) => tone(f, t+i*.05, 1.2, .025)) },
  crepa(t){ for (let i = 0; i < 6; i++) noise(t+i*.03, .05, .2, 4000+i*500, 4) },
  tic(t){ tone(2200, t, .03, .05, 2000, 'square', false) },
  martello(t){ noise(t, .12, .5, 300, .7, 'lowpass'); tone(90, t, .3, .2, 60, 'sine', false) },
  sussurro(t){ noise(t, 1.2, .05, 900, .4) },
  allarme(t){ for (let i = 0; i < 3; i++){ tone(880, t+i*.5, .22, .05, 860, 'square', false); tone(660, t+i*.5+.22, .22, .05, 640, 'square', false) } },
  applauso(t){ for (let i = 0; i < 70; i++) noise(t + Math.random()*2.2, .03, .18*Math.random()+.05, 1500+Math.random()*2500, 1.5) },
  scanner(t){ tone(600, t, .9, .04, 1800, 'sine', false); tone(1800, t+.9, .2, .04) },
  battito(t){ tone(60, t, .2, .25, 45, 'sine', false); tone(60, t+.28, .2, .18, 45, 'sine', false) },
  digita(t){ tone(1200 + Math.random()*300, t, .03, .02, 900, 'square', false) },
  whoosh(t){ noise(t, .8, .08, 500, .4) }
};
function sfx(name){ if (!unlocked) return; try { SFX[name] && SFX[name](ac.currentTime + .01) } catch(e){} }
/* melodia (per esempio l'Inno alla gioia) — note in Hz, durate in battiti */
function melody(notes, bpm = 100){
  if (!unlocked) return; const t0 = ac.currentTime + .05, beat = 60/bpm; let t = t0;
  notes.forEach(([hz, b]) => { if (hz) { tone(hz, t, b*beat*1.6, .07, hz, 'triangle'); tone(hz*2, t, b*beat, .015) } t += b*beat });
  return (t - t0) * 1000;
}

/* =================== VOCE =================== */
const synth = window.speechSynthesis;
let voiceOn = store.get('eudora-voce', true), clip = null;
if (synth){ synth.getVoices(); synth.onvoiceschanged = () => synth.getVoices() }
function pickVoice(kind){
  if (!synth) return null;
  let v = synth.getVoices().filter(x => /^it/i.test(x.lang)); if (!v.length) return null;
  if (IMP.voce_preferita){ const p = v.find(x => x.name.toLowerCase().includes(IMP.voce_preferita.toLowerCase())); if (p) return p }
  if (IMP.voce_locale !== false){ const loc = v.filter(x => x.localService); if (loc.length) v = loc }
  const f = v.filter(x => /elsa|isabella|alice|federica|paola|female|donna/i.test(x.name)), m = v.filter(x => /diego|cosimo|luca|giuseppe|male|uomo/i.test(x.name));
  const eu = f[0] || v[0];
  return kind === 'eudora' ? eu : (m[0] || v.find(x => x !== eu) || v[0]);
}
function chunks(text){
  const s = String(text).replace(/<[^>]+>/g,'').replace(/[«»"]/g,'').replace(/ō/g,'o').match(/[^.!?;:]+[.!?;:]*/g) || [];
  const out = []; let cur = '';
  s.forEach(p => { p = p.trim(); if (!p) return; if ((cur + ' ' + p).length > 210 && cur){ out.push(cur); cur = p } else cur = cur ? cur + ' ' + p : p });
  if (cur) out.push(cur); return out;
}
function say(text, kind = 'eudora', file){
  return new Promise(res => {
    shutUp();
    if (!voiceOn || !text) return res();
    if (file){ clip = new Audio(file); clip.onended = clip.onerror = () => res(); clip.play().catch(() => res()); return }
    if (!synth) return res();
    const parts = chunks(text); if (!parts.length) return res();
    parts.forEach((p, k) => {
      const u = new SpeechSynthesisUtterance(p); u.lang = 'it-IT'; const v = pickVoice(kind); if (v) u.voice = v;
      if (kind === 'eudora'){ u.rate = IMP.voce_eudora_velocita ?? .85; u.pitch = IMP.voce_eudora_tono ?? .9 } else { u.rate = IMP.voce_narratore_velocita ?? .95 }
      if (k === parts.length-1) u.onend = u.onerror = () => res();
      synth.speak(u);
    });
  });
}
function shutUp(){ if (synth) synth.cancel(); if (clip){ clip.pause(); clip = null } }
function setVoice(on){
  voiceOn = on; store.set('eudora-voce', on); if (!on) shutUp();
  $$('[data-eu="voce"]').forEach(b => { b.setAttribute('aria-pressed', String(on)); const x = $('.off', b); if (x) x.style.display = on ? 'none' : '' });
}

/* =================== BARRA DEI COMANDI =================== */
const ICON = {
  musica: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M11 5 6 9H3v6h3l5 4z"/><path class="wave" d="m16 9 5 6m0-6-5 6"/></svg>',
  voce: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3a3 3 0 0 0-3 3v6a3 3 0 0 0 6 0V6a3 3 0 0 0-3-3z"/><path d="M19 11a7 7 0 0 1-14 0M12 18v3"/><path class="off" d="M4 4l16 16"/></svg>',
  schermo: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M9 3H3v6m12-6h6v6M3 15v6h6m12-6v6h-6"/></svg>',
  lucchetto: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><rect x="5" y="11" width="14" height="9" rx="1.5"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/></svg>',
  aperto: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><rect x="5" y="11" width="14" height="9" rx="1.5"/><path d="M8 11V8a4 4 0 0 1 7.5-1.8"/></svg>',
  spunta: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m5 12 5 5 9-10"/></svg>',
  archivio: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="4" width="18" height="5" rx="1"/><path d="M5 9v10a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1V9M10 13h4"/></svg>',
  indietro: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="m15 6-6 6 6 6"/></svg>'
};
function toolbar(stage){
  const t = h(`<div class="toolbar">
    <button class="icon-btn" data-eu="musica" aria-label="Musica e suoni" title="Musica">${ICON.musica}</button>
    <button class="icon-btn" data-eu="voce" aria-label="Voce di Eudora" title="Voce">${ICON.voce}</button>
    <button class="icon-btn" data-eu="schermo" aria-label="Schermo intero" title="Schermo intero">${ICON.schermo}</button></div>`);
  stage.append(t);
  $('[data-eu="musica"]', t).onclick = async () => { await unlockAudio(); musicOn = !musicOn; store.set('eudora-musica', musicOn); applyMusic() };
  $('[data-eu="voce"]', t).onclick = () => setVoice(!voiceOn);
  $('[data-eu="schermo"]', t).onclick = async () => { try { if (document.fullscreenElement) await document.exitFullscreen(); else await document.documentElement.requestFullscreen() } catch(e){} };
  setVoice(voiceOn); applyMusic();
  $$('[data-eu="musica"]').forEach(b => b.setAttribute('aria-pressed', String(musicOn)));
  return t;
}

/* =================== PARTICELLE =================== */
let fx = null;
function initFx(stage){
  const cv = h('<canvas class="fxlayer" aria-hidden="true"></canvas>'); stage.append(cv);
  const g = cv.getContext('2d'); const P = []; let W = 0, H = 0, dust = 0;
  const resize = () => { const r = stage.getBoundingClientRect(), d = Math.min(2, devicePixelRatio || 1); W = cv.width = Math.round(r.width*d); H = cv.height = Math.round(r.height*d) };
  new ResizeObserver(resize).observe(stage); resize();
  function spark(x, y, o = {}){ P.push({ x, y, vx: (o.vx ?? (Math.random()-.5)*6), vy: (o.vy ?? (Math.random()-.5)*6 - 2), life: 1, dec: o.dec ?? (.008 + Math.random()*.015), r: o.r ?? (2 + Math.random()*4), c: o.c || '255,205,130', g: o.g ?? .04 }) }
  (function loop(){
    requestAnimationFrame(loop);
    g.clearRect(0, 0, W, H); g.globalCompositeOperation = 'lighter';
    if (dust > 0 && Math.random() < dust) spark(Math.random()*W, H*(.4 + Math.random()*.6), { vx: (Math.random()-.5)*.3, vy: -.3 - Math.random()*.5, dec: .003 + Math.random()*.004, r: 1 + Math.random()*2.2, g: 0, c: '255,215,150' });
    for (let i = P.length-1; i >= 0; i--){
      const p = P[i]; p.x += p.vx; p.y += p.vy; p.vy += p.g; p.vx *= .985; p.life -= p.dec;
      if (p.life <= 0){ P.splice(i, 1); continue }
      const r = p.r * (W/1600) * (1 + (1-p.life));
      const gr = g.createRadialGradient(p.x, p.y, 0, p.x, p.y, r*3);
      gr.addColorStop(0, `rgba(255,250,235,${p.life})`); gr.addColorStop(.3, `rgba(${p.c},${p.life*.6})`); gr.addColorStop(1, `rgba(${p.c},0)`);
      g.fillStyle = gr; g.beginPath(); g.arc(p.x, p.y, r*3, 0, 7); g.fill();
    }
  })();
  fx = {
    burst(xp, yp, n = 40, c){ for (let i = 0; i < n; i++) spark(xp/100*W, yp/100*H, { c, vx: Math.cos(i)*(1+Math.random()*7), vy: Math.sin(i)*(1+Math.random()*7)-2 }) },
    rise(xp, yp, n = 20){ for (let i = 0; i < n; i++) spark(xp/100*W + (Math.random()-.5)*W*.05, yp/100*H, { vx: (Math.random()-.5)*.8, vy: -1 - Math.random()*3, g: 0, dec: .006 + Math.random()*.01 }) },
    dust(v){ dust = v }
  };
  return fx;
}
function burst(x, y, n, c){ fx && fx.burst(x, y, n, c) }

/* =================== FINESTRE, MESSAGGI =================== */
let stageEl = null;
function toast(text, kind = 'info', ms = 3200){
  const t = h(`<div class="toast ${kind}" role="status">${text}</div>`); (stageEl || document.body).append(t);
  requestAnimationFrame(() => t.classList.add('on'));
  setTimeout(() => { t.classList.remove('on'); setTimeout(() => t.remove(), 500) }, ms);
  if (kind === 'err') sfx('no'); else if (kind === 'ok') sfx('ok');
}
function dialog({ kicker = '', title = '', html = '', buttons = [{ label: 'Continua', primary: true, value: true }], wide = false, voce = null, chiudibile = false, attesa = 0 }){
  return new Promise(res => {
    const d = h(`<div class="modal on dlg" role="dialog" aria-modal="true"><div class="glass ${wide ? 'wide' : ''}">
      ${kicker ? `<p class="kicker">${kicker}</p>` : ''}${title ? `<h3>${title}</h3>` : ''}<div class="dlg-body">${html}</div>
      <div class="actions">${buttons.map((b, i) => `<button class="btn ${b.primary ? 'primary' : ''}" data-i="${i}">${b.primary ? '<span class="node"></span>' : ''}${b.label}</button>`).join('')}</div></div></div>`);
    (stageEl || document.body).append(d);
    const close = v => { shutUp(); d.classList.remove('on'); setTimeout(() => d.remove(), 400); res(v) };
    $$('.actions .btn', d).forEach(b => b.onclick = () => { if (b.disabled) return; sfx('click'); close(buttons[+b.dataset.i].value) });
    /* attesa: i pulsanti si attivano solo dopo qualche secondo, con una barra che si riempie: intanto si legge */
    if (attesa > 0){ d.classList.add('wait'); d.style.setProperty('--attesa', attesa + 'ms'); $$('.actions .btn', d).forEach(b => b.disabled = true);
      setTimeout(() => { d.classList.remove('wait'); $$('.actions .btn', d).forEach(b => b.disabled = false); const b = $('.actions .btn.primary', d); b && b.focus() }, attesa) }
    if (chiudibile) d.onclick = e => { if (e.target === d) close(null) };
    setTimeout(() => { const b = $('.actions .btn.primary', d) || $('.actions .btn', d); b && b.focus() }, 50);
    if (voce) say(voce, 'eudora');
  });
}
const typingEls = new Set();
/* «Salta»: ferma la voce e completa subito i testi che si stanno scrivendo */
function salta(){ shutUp(); typingEls.forEach(el => el._stop = true) }
async function typewrite(el, html, speed = 32){
  el._stop = false; typingEls.add(el);
  const plain = html.replace(/<[^>]+>/g, ''); el.textContent = ''; const car = h('<span class="caret"></span>');
  const txt = document.createTextNode(''); el.append(txt, car);
  for (let i = 1; i <= plain.length; i++){
    if (el._stop) break;
    txt.data = plain.slice(0, i); const c = plain[i-1];
    if (i % 3 === 0) sfx('digita');
    await wait(c === '.' ? speed*12 : c === ',' ? speed*5 : speed + Math.random()*speed*.6);
  }
  el.innerHTML = html; typingEls.delete(el);
}

/* =================== AVANZAMENTO =================== */
const roomKey = id => 'eudora-stanza-' + id;
const progress = {
  room(id){ return store.get(roomKey(id), { entrato: false, fatte: {}, inizio: 0, risposte: {} }) },
  saveRoom(id, p){ store.set(roomKey(id), p) },
  centrale(){ return store.get('eudora-centrale', {}) },
  saveCentrale(v){ store.set('eudora-centrale', v) },
  risposta(k, v){ const r = store.get('eudora-risposte', {}); if (v === undefined) return r[k]; r[k] = v; store.set('eudora-risposte', r) },
  tutte(){ return store.get('eudora-risposte', {}) },
  azzera(){ ['A','B','C'].forEach(i => store.del(roomKey(i))); ['eudora-centrale','eudora-risposte','eudora-corale','eudora-segno'].forEach(store.del) }
};

/* =================== MOTORE DELLE STANZE ===================
   cfg = { id, numero, nome, domanda, squadra, codice, sfondo, mood,
           ingresso: { titolo, apri(scene) },
           stazioni: [ { id, nome, sotto, x, y, lettere, apri(scene) } ],
           chiusura: { titolo, testo, voce } }
   ============================================================= */
function Stanza(cfg){
  const stage = $('#stage'); stageEl = stage; setMood(cfg.mood || 'notte');
  const P = IMP.pagine || {};
  let prog = progress.room(cfg.id);
  if (!prog.inizio){ prog.inizio = Date.now(); progress.saveRoom(cfg.id, prog) }
  const code = [...cfg.codice];            // lettere del codice, accenti compresi
  // posizione delle lettere di ogni stazione nel codice
  let k = 0; const slotsOf = {}; cfg.stazioni.forEach(s => { slotsOf[s.id] = [...s.lettere].map(() => k++) });
  const retUrl = location.pathname.split('/').pop() || '';

  stage.innerHTML = `
    <div class="room-bg" style="background-image:url('${cfg.sfondo}')"></div>
    <div class="room-veil"></div>
    <header class="roomhead"><p class="kicker">Archivio ${esc(cfg.numero)} · Squadra ${esc(cfg.squadra)}</p><h1>${esc(cfg.nome)}</h1><p class="q">«${esc(cfg.domanda)}»</p></header>
    <div class="clock" ${IMP.mostra_cronometro === false ? 'hidden' : ''}><span class="cl-t">00:00</span><span class="cl-l">/ ${IMP.minuti_stanza || 40} min</span></div>
    <div class="pins"></div>
    <div class="terminal"><p class="kicker">Codice dell'archivio</p><div class="slots">${code.map((c, i) => `<span class="slot-l" data-i="${i}"></span>`).join('')}</div></div>
    <nav class="roomnav">
      <a class="btn small" href="${P.archivio || 'archivio.html'}?stanza=${cfg.id}&da=${encodeURIComponent(retUrl)}">${ICON.archivio}<span>Archivio documenti</span></a>
      <a class="btn small ghost" href="${P.home || 'index.html'}#centrale">${ICON.indietro}<span>Centrale</span></a>
    </nav>
    <button class="reset" id="roomReset">Azzera la stanza</button>
    <section class="scene" id="scene" aria-live="polite"></section>`;
  initFx(stage); toolbar(stage);
  fx.dust(.08);

  // cronometro
  const clk = $('.cl-t', stage);
  setInterval(() => { const s = Math.floor((Date.now() - prog.inizio)/1000), m = Math.floor(s/60); clk.textContent = String(m).padStart(2,'0') + ':' + String(s%60).padStart(2,'0'); clk.parentElement.classList.toggle('late', m >= (IMP.minuti_stanza || 40)) }, 1000);

  // azzera
  let arm = false; $('#roomReset').onclick = e => { if (!arm){ arm = true; e.target.textContent = 'Confermi? Clicca di nuovo'; setTimeout(() => { arm = false; e.target.textContent = 'Azzera la stanza' }, 3000); return } progress.saveRoom(cfg.id, { entrato: false, fatte: {}, inizio: 0, risposte: {} }); location.reload() };

  function renderSlots(){
    $$('.slot-l', stage).forEach(sl => { const i = +sl.dataset.i; const st = cfg.stazioni.find(s => slotsOf[s.id].includes(i)); const on = st && prog.fatte[st.id]; sl.textContent = on ? code[i] : ''; sl.classList.toggle('on', !!on) });
  }
  function renderPins(){
    const box = $('.pins', stage); box.innerHTML = '';
    const done = cfg.stazioni.filter(s => prog.fatte[s.id]).length;
    stage.style.setProperty('--luce', (.42 + done*.17).toFixed(2));
    cfg.stazioni.forEach((s, i) => {
      const ok = !!prog.fatte[s.id], open = prog.entrato;
      const b = h(`<button class="pin ${ok ? 'done' : ''} ${open ? '' : 'locked'}" style="left:${s.x}%;top:${s.y}%" aria-label="${esc(s.nome)}">
        <span class="ring"></span><span class="core">${ok ? ICON.spunta : open ? (i+1) : ICON.lucchetto}</span>
        <span class="lbl"><b>${esc(s.nome)}</b><i>${esc(s.sotto || '')}</i></span></button>`);
      b.onmouseenter = () => sfx('hover');
      b.onclick = () => { sfx('click'); if (!prog.entrato) return apriIngresso(); if (ok) return toast('Questa parte è già risolta: avete ottenuto «' + s.lettere + '».'); apriStazione(s) };
      box.append(b);
    });
    renderSlots();
    if (done === cfg.stazioni.length) $('.terminal', stage).classList.add('complete');
  }

  /* ---- scena ---- */
  function openScene({ bg = '', kicker = '', title = '', istr = '', cls = '', bgFit = 'cover' } = {}){
    const sc = $('#scene'); sc.className = 'scene ' + cls; sc.innerHTML = `
      <div class="scene-bg" style="background-image:url('${bg}');background-size:${bgFit}"></div><div class="scene-veil"></div>
      <div class="scene-head"><p class="kicker">${kicker}</p><h2>${title}</h2><p class="istr">${istr}</p></div>
      <div class="scene-body"></div>
      <button class="scene-close">${ICON.indietro}<span>Sala</span></button>
      <a class="scene-arch" target="_blank" href="${P.archivio || 'archivio.html'}?stanza=${cfg.id}&scheda=1">${ICON.archivio}<span>Archivio</span></a>`;
    requestAnimationFrame(() => sc.classList.add('on')); sfx('whoosh');
    const api = {
      el: sc, body: $('.scene-body', sc),
      setBg(u){ $('.scene-bg', sc).style.backgroundImage = `url('${u}')` },
      setIstr(t){ const p = $('.istr', sc); p.style.opacity = 0; setTimeout(() => { p.innerHTML = t; p.style.opacity = 1 }, 250) },
      setTitle(t){ $('.scene-head h2', sc).innerHTML = t },
      close(){ shutUp(); sc.classList.remove('on'); setTimeout(() => { if (!sc.classList.contains('on')) sc.innerHTML = '' }, 700) },
      onClose: null
    };
    $('.scene-close', sc).onclick = () => { sfx('click'); api.onClose && api.onClose(); api.close() };
    return api;
  }

  async function apriIngresso(){
    const sc = openScene({ bg: cfg.ingresso.sfondo || cfg.sfondo, kicker: 'Ingresso · Archivio ' + cfg.numero, title: cfg.ingresso.titolo, istr: cfg.ingresso.istruzione || '', cls: 'ingresso' });
    $('.scene-close', sc.el).hidden = true;
    sc.win = async (msg) => {
      sfx('sblocca'); burst(50, 50, 60);
      prog.entrato = true; prog.inizio = prog.inizio || Date.now(); progress.saveRoom(cfg.id, prog);
      await wait(900);
      if (msg) await dialog({ kicker: 'Accesso consentito', title: cfg.nome, html: `<p>${msg}</p>`, buttons: [{ label: 'Entra', primary: true }], voce: cfg.ingresso.voce || null, attesa: IMP.secondi_lettura_messaggi === undefined ? 5000 : IMP.secondi_lettura_messaggi*1000 });
      sc.close(); sfx('porta'); renderPins();
    };
    cfg.ingresso.apri(sc);
  }

  function apriStazione(s){
    const sc = openScene({ bg: s.sfondo || cfg.sfondo, kicker: s.nome, title: s.sotto || s.nome, istr: s.istruzione || '', cls: s.cls || '' });
    sc.win = async (testo, opz = {}) => {
      // le lettere compaiono, la scena si chiude, le lettere volano al terminale
      sfx('lettera'); burst(50, 45, 70);
      const fly = h(`<div class="fly">${esc(s.lettere)}</div>`); stage.append(fly);
      prog.fatte[s.id] = true; progress.saveRoom(cfg.id, prog);
      await wait(1400); sc.close(); await wait(500);
      const tgt = $(`.slot-l[data-i="${slotsOf[s.id][0]}"]`, stage).getBoundingClientRect(), st = stage.getBoundingClientRect();
      fly.style.left = (tgt.left - st.left + tgt.width*s.lettere.length/2 + (s.lettere.length-1)*3)/st.width*100 + '%'; fly.style.top = (tgt.top - st.top + tgt.height/2)/st.height*100 + '%'; fly.classList.add('go');
      await wait(900); fly.remove(); renderPins(); sfx('ok'); burst((tgt.left - st.left + tgt.width)/st.width*100, (tgt.top - st.top)/st.height*100, 30);
      if (testo) await dialog({ kicker: s.nome + ' · risolto', title: 'Lettere ritrovate: ' + esc(s.lettere), html: testo, buttons: [{ label: 'Torna alla sala', primary: true }], voce: opz.voce || null, wide: !!opz.wide, attesa: IMP.secondi_lettura_messaggi === undefined ? 5000 : IMP.secondi_lettura_messaggi*1000 });
      if (cfg.stazioni.every(x => prog.fatte[x.id])) setTimeout(chiusura, 700);
    };
    s.apri(sc);
  }

  async function chiusura(){
    const C = cfg.chiusura; sfx('codice'); burst(50, 82, 90); fx.dust(.3);
    $('.terminal', stage).classList.add('complete');
    await wait(1200);
    await dialog({ kicker: 'Archivio ' + cfg.numero + ' · ricomposto', title: C.titolo || 'Codice ritrovato', wide: true, attesa: IMP.secondi_lettura_messaggi === undefined ? 5000 : IMP.secondi_lettura_messaggi*1000,
      html: `<div class="bigcode">${esc(cfg.codice)}</div><p class="voiceline">${C.testo}</p><p class="small">Tornate alla centrale degli archivi e inserite il codice nel pannello «${esc(cfg.nome)}».</p>`,
      buttons: [{ label: 'Resto nella sala', value: 0 }, { label: 'Vai alla centrale', primary: true, value: 1 }], voce: C.voce || C.testo })
      .then(v => { if (v) location.href = (P.home || 'index.html') + '#centrale' });
  }

  /* prova guidata: la regola delle fonti, la prima volta che si entra nella stanza */
  function tutorial(){
    const TU = window.EUDORA_TUTORIAL || {};
    const sc = openScene({ bg: cfg.sfondo, kicker: TU.kicker || 'Prima di cominciare', title: TU.titolo || 'La regola dell\'archivio', istr: '', cls: 'dark blurbg' });
    $('.scene-close', sc.el).hidden = true;
    const p = h(`<div class="pane tutor"><h4>${TU.etichetta || 'Come si dimostra una risposta'}</h4>${TU.testo || ''}
      <ol class="tsteps">${(TU.passi || []).map(x => `<li>${x}</li>`).join('')}</ol>
      <div class="check"><span class="tf"></span><button class="btn primary" id="tuOk"><span class="node"></span>${TU.pulsante || 'Abbiamo capito'}</button></div></div>`);
    sc.body.append(p);
    const f = fonte({ accetta: TU.documento ? [TU.documento] : ['nome'], etichetta: 'Codice' }); $('.tf', p).append(f);
    $('#tuOk', p).onclick = async () => {
      if (!fonti([f])) return;
      sfx('lettera'); burst(50, 60, 50); prog.tutorial = true; progress.saveRoom(cfg.id, prog);
      await dialog({ kicker: 'Fonte verificata', title: TU.ok_titolo || 'Ecco come funziona', html: `<p>${TU.ok || ''}</p>`, buttons: [{ label: 'Entriamo', primary: true }] });
      sc.close(); setTimeout(apriIngresso, 700);
    };
  }

  renderPins();
  if (!prog.entrato) setTimeout(() => prog.tutorial ? apriIngresso() : tutorial(), 500);
  else if (cfg.stazioni.every(x => prog.fatte[x.id])) $('.terminal', stage).classList.add('complete');
  // ingresso alternativo per il docente: ?prova=1 apre tutto
  if (/[?&]prova=1/.test(location.search)){ prog.entrato = true; renderPins() }
  return { prog: () => prog, save: () => progress.saveRoom(cfg.id, prog), openScene };
}

/* =================== STRUMENTI PER GLI ENIGMI =================== */
/* campo «fonte»: il codice del documento dell'archivio che dimostra una risposta.
   accetta = elenco di id di documenti validi (testi_archivio.js) */
function fonte({ accetta = [], etichetta = 'Fonte' } = {}){
  const el = h(`<label class="fonte"><span>${esc(etichetta)}</span><input maxlength="3" placeholder="···" autocomplete="off" spellcheck="false" aria-label="Codice del documento"></label>`);
  const inp = $('input', el);
  inp.addEventListener('input', () => { inp.value = inp.value.toUpperCase().replace(/[^A-Z0-9]/g, ''); el.classList.remove('ok', 'bad') });
  el.check = () => {
    const v = inp.value.trim().toUpperCase(), D = window.EUDORA_ARCHIVIO || [];
    if (!v) return { ok: false, msg: 'Manca il codice della fonte. Cercate il documento nell\'archivio e riportate il suo codice.' };
    const d = D.find(x => (x.codice || '').toUpperCase() === v);
    let r;
    if (!d) r = { ok: false, msg: 'Il codice «' + v + '» non esiste nell\'archivio. Controllate di averlo copiato bene.' };
    else if (d.falso) r = { ok: false, msg: 'Il documento ' + v + ' è una fonte falsa o inattendibile: chi l\'ha scritto? Cercatene uno affidabile.' };
    else if (!accetta.includes(d.id)) r = { ok: false, msg: 'Il documento ' + v + ' («' + d.titolo + '») non dimostra questa risposta.' };
    else r = { ok: true };
    el.classList.toggle('ok', r.ok); el.classList.toggle('bad', !r.ok); return r;
  };
  el.set = ok => { el.classList.toggle('ok', ok); inp.disabled = ok };
  return el;
}
/* controlla più campi fonte: restituisce true se sono tutti giusti, altrimenti mostra il primo errore */
function fonti(list){ for (const f of list){ const r = f.check(); if (!r.ok){ toast(r.msg, 'err', 5200); f.querySelector('input').focus(); return false } } list.forEach(f => f.set(true)); return true }

/* scelta multipla con verifica */
function scelta(container, { domanda, opzioni, giusta, onOk, onNo, layout = '' }){
  const box = h(`<div class="choice ${layout}"><p class="ch-q">${domanda}</p><div class="ch-opts">${opzioni.map((o, i) => `<button class="chip" data-i="${i}">${o}</button>`).join('')}</div></div>`);
  container.append(box);
  $$('.chip', box).forEach(b => b.onclick = () => {
    const i = +b.dataset.i;
    if (giusta === null || giusta === undefined || i === giusta || (Array.isArray(giusta) && giusta.includes(i))){ $$('.chip', box).forEach(x => x.disabled = true); b.classList.add('right'); sfx('ok'); onOk && onOk(i) }
    else { b.classList.add('wrong'); sfx('no'); setTimeout(() => b.classList.remove('wrong'), 700); onNo && onNo(i) }
  });
  return box;
}

window.EU = { $, $$, h, esc, norm, wait, shuffle, store, sfx, melody, say, shutUp, setVoice, setMood, toolbar, initFx, burst,
  get fx(){ return fx }, toast, dialog, typewrite, salta, progress, Stanza, scelta, fonte, fonti, ICON, IMP,
  setStage(s){ stageEl = s }, unlockAudio, isVoiceOn: () => voiceOn };
})();
