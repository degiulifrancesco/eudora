/* =====================================================================
   EUDORA · MUSICA DI FONDO GENERATIVA
   Accordi lenti che cambiano, acqua della vasca, vento, note di vetro,
   uccelli quando Eudora torna attiva. Nessun file audio: tutto è sintetizzato.
   Uso: const amb = EudoraAmbiente(audioContext, nodoDiUscita); amb.set('spenta')
   Stati: spenta, risveglio1, risveglio2, risveglio3, viva,
          specchi, tribunale, laboratorio, archivio
   ===================================================================== */
window.EudoraAmbiente = function(ac, out){
  const hz = m => 440 * Math.pow(2, (m - 69) / 12);
  const R = (a, b) => a + Math.random() * (b - a);

  /* ---------- carattere di ogni stato ---------- */
  const S = {
    spenta:     { ch: [[45,52,57,60,64],[41,48,53,57,64],[38,45,53,57,62],[40,47,52,57,59]], cut: 650,  scala: [57,60,62,64,67,69],       note: .10, gocce: .25, vento: .55, uccelli: 0,   crepitio: .06, tempo: 16 },
    risveglio1: { ch: [[45,52,57,60,64],[41,48,53,57,64],[36,43,52,55,60],[43,50,55,59,62]], cut: 900,  scala: [60,62,64,67,69,72],       note: .16, gocce: .3,  vento: .45, uccelli: 0,   crepitio: .03, tempo: 15 },
    risveglio2: { ch: [[45,52,57,60,64,71],[41,48,57,60,64],[36,43,52,55,60,64],[43,50,55,59,62]], cut: 1250, scala: [60,62,64,67,69,72,74], note: .22, gocce: .3, vento: .35, uccelli: .02, crepitio: .015, tempo: 14 },
    risveglio3: { ch: [[48,55,60,64,67,71],[41,48,57,60,64,69],[45,52,57,60,64,67],[43,50,55,59,62,67]], cut: 1600, scala: [64,67,69,72,74,76,79], note: .28, gocce: .3, vento: .3, uccelli: .05, crepitio: 0, tempo: 13 },
    viva:       { ch: [[48,55,59,62,64,67],[41,48,57,60,64,67,71],[45,52,55,60,64,67],[43,50,55,59,62,64,69]], cut: 2300, scala: [72,74,76,79,81,84,86], note: .35, gocce: .35, vento: .2, uccelli: .12, crepitio: 0, tempo: 12 },
    specchi:    { ch: [[38,45,50,53,57],[34,41,46,50,57],[31,38,46,50,55],[33,40,45,49,52]], cut: 800,  scala: [62,64,65,67,69,72,74],    note: .14, gocce: .4,  vento: .3,  uccelli: 0,   crepitio: .02, tempo: 17 },
    tribunale:  { ch: [[38,45,50,53,57],[38,43,50,55,58],[37,45,49,52,57],[38,45,50,53,60]], cut: 600,  scala: [50,53,55,57,60,62],       note: .08, gocce: 0,   vento: .25, uccelli: 0,   crepitio: .02, tempo: 18, eco: 1 },
    laboratorio:{ ch: [[40,47,52,55,59,62],[36,43,52,55,59],[43,50,55,59,62,66],[38,45,54,57,62]], cut: 1500, scala: [64,66,67,69,71,74,76],  note: .22, gocce: .5,  vento: .1,  uccelli: 0,   crepitio: .01, tempo: 14 },
    archivio:   { ch: [[41,48,53,56,60],[37,44,49,53,56],[44,51,56,60,63],[39,46,51,55,58]], cut: 750,  scala: [60,63,65,68,70,72],       note: .1,  gocce: .1,  vento: .5,  uccelli: 0,   crepitio: .03, tempo: 17 }
  };
  S.corale = S.viva; S.alba = S.viva; S.notte = S.spenta;

  /* ---------- catena: riverbero e filtri ---------- */
  const comp = ac.createDynamicsCompressor(); comp.threshold.value = -26; comp.knee.value = 12; comp.ratio.value = 5; comp.attack.value = .05; comp.release.value = .6;
  const bus = ac.createGain(); bus.gain.value = 1; const mk = ac.createGain(); mk.gain.value = 1.6; bus.connect(comp); comp.connect(mk); mk.connect(out);
  const rev = ac.createConvolver(), revG = ac.createGain(); revG.gain.value = .55;
  (function(){ const len = ac.sampleRate * 4, b = ac.createBuffer(2, len, ac.sampleRate);
    for (let c = 0; c < 2; c++){ const d = b.getChannelData(c); for (let i = 0; i < len; i++) d[i] = (Math.random()*2 - 1) * Math.pow(1 - i/len, 2.6) } rev.buffer = b })();
  rev.connect(revG); revG.connect(bus);
  const padF = ac.createBiquadFilter(); padF.type = 'lowpass'; padF.frequency.value = 700; padF.Q.value = .4;
  const padG = ac.createGain(); padG.gain.value = .9; padF.connect(padG); padG.connect(bus); padG.connect(rev);

  /* rumore riutilizzabile */
  const noiseBuf = (() => { const n = ac.sampleRate * 4, b = ac.createBuffer(1, n, ac.sampleRate), d = b.getChannelData(0); let last = 0;
    for (let i = 0; i < n; i++){ const w = Math.random()*2 - 1; last = (last + .02*w) / 1.02; d[i] = last * 3.5 } return b })();
  function loopNoise(){ const s = ac.createBufferSource(); s.buffer = noiseBuf; s.loop = true; s.start(); return s }

  /* acqua: fruscio basso continuo */
  const water = loopNoise(), wF = ac.createBiquadFilter(), wG = ac.createGain();
  wF.type = 'lowpass'; wF.frequency.value = 420; wG.gain.value = .0; water.connect(wF); wF.connect(wG); wG.connect(bus);
  /* vento: rumore filtrato che respira */
  const wind = loopNoise(), vF = ac.createBiquadFilter(), vG = ac.createGain(), vL = ac.createOscillator(), vLG = ac.createGain();
  vF.type = 'bandpass'; vF.frequency.value = 500; vF.Q.value = .9; vL.frequency.value = .05; vLG.gain.value = 260; vL.connect(vLG); vLG.connect(vF.frequency); vL.start();
  vG.gain.value = 0; wind.connect(vF); vF.connect(vG); vG.connect(bus); vG.connect(rev);

  let st = S.spenta, voices = [], ci = 0, timer = null, alive = true;

  /* ---------- accordi ---------- */
  function chord(notes){
    const t = ac.currentTime, att = st.tempo * .35, now = [];
    notes.forEach((m, i) => {
      const g = ac.createGain(); g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime((i === 0 ? .045 : .02) * 5 / notes.length * (st.cut > 1500 ? .7 : 1), t + att);
      const p = ac.createStereoPanner(); p.pan.value = R(-.6, .6); g.connect(p); p.connect(padF);
      [[0,'triangle',1],[R(5,9),'sine',.7],[-R(5,9),'sawtooth',.12]].forEach(([det, type, k]) => {
        const o = ac.createOscillator(), og = ac.createGain(); o.type = type; o.frequency.value = hz(m); o.detune.value = det; og.gain.value = k;
        const l = ac.createOscillator(), lg = ac.createGain(); l.frequency.value = R(.05, .15); lg.gain.value = 4; l.connect(lg); lg.connect(o.detune);
        o.connect(og); og.connect(g); o.start(t); l.start(t); now.push(o, l);
      });
      now.g = (now.g || []).concat(g);
    });
    // spegne lentamente l'accordo precedente
    voices.forEach(v => { v.g.forEach(g => { g.gain.cancelScheduledValues(t); g.gain.setValueAtTime(g.gain.value, t); g.gain.linearRampToValueAtTime(0, t + st.tempo*.5) }); setTimeout(() => v.forEach(o => { try { o.stop() } catch(e){} }), st.tempo*600) });
    voices = [now];
  }
  function nextChord(){ if (!alive) return; chord(st.ch[ci++ % st.ch.length]); timer = setTimeout(nextChord, st.tempo * 1000) }

  /* ---------- note di vetro, gocce, uccelli, crepitii ---------- */
  function bell(m, vol){ const t = ac.currentTime, o = ac.createOscillator(), o2 = ac.createOscillator(), g = ac.createGain(), p = ac.createStereoPanner();
    o.type = 'sine'; o.frequency.value = hz(m); o2.type = 'sine'; o2.frequency.value = hz(m) * 2.76; const g2 = ac.createGain(); g2.gain.value = .25;
    g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(vol, t + .01); g.gain.exponentialRampToValueAtTime(.0001, t + 5);
    p.pan.value = R(-.7, .7); o.connect(g); o2.connect(g2); g2.connect(g); g.connect(p); p.connect(bus); p.connect(rev); o.start(t); o2.start(t); o.stop(t + 5.2); o2.stop(t + 5.2) }
  function drop(){ const t = ac.currentTime, o = ac.createOscillator(), g = ac.createGain(), p = ac.createStereoPanner(), f = R(900, 2200);
    o.frequency.setValueAtTime(f, t); o.frequency.exponentialRampToValueAtTime(f * 1.9, t + .06); g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(.05, t + .004); g.gain.exponentialRampToValueAtTime(.0001, t + .18);
    p.pan.value = R(-.8, .8); o.connect(g); g.connect(p); p.connect(bus); p.connect(rev); o.start(t); o.stop(t + .2) }
  function bird(){ const t = ac.currentTime, n = Math.floor(R(2, 6)), base = R(2600, 4200), p = ac.createStereoPanner(); p.pan.value = R(-.9, .9); p.connect(bus); p.connect(rev);
    for (let k = 0; k < n; k++){ const s = t + k*R(.08, .16), o = ac.createOscillator(), g = ac.createGain(); o.frequency.setValueAtTime(base*R(.9, 1.1), s); o.frequency.exponentialRampToValueAtTime(base*R(1.2, 1.6), s + .06);
      g.gain.setValueAtTime(0, s); g.gain.linearRampToValueAtTime(.018, s + .01); g.gain.exponentialRampToValueAtTime(.0001, s + .09); o.connect(g); g.connect(p); o.start(s); o.stop(s + .1) } }
  function crackle(){ const t = ac.currentTime, s = ac.createBufferSource(), f = ac.createBiquadFilter(), g = ac.createGain(); s.buffer = noiseBuf; f.type = 'highpass'; f.frequency.value = 3000;
    g.gain.setValueAtTime(0, t); for (let k = 0; k < 6; k++){ const u = t + k*R(.02, .07); g.gain.setValueAtTime(R(.02, .06), u); g.gain.setValueAtTime(0, u + .012) }
    s.connect(f); f.connect(g); g.connect(bus); s.start(t, R(0, 3)); s.stop(t + .6) }
  function tick(){
    if (!alive) return;
    if (Math.random() < st.note){ const m = st.scala[Math.floor(Math.random()*st.scala.length)]; bell(m, .035); if (Math.random() < .3) setTimeout(() => bell(m + (Math.random() < .5 ? 7 : 12), .02), R(300, 900)) }
    if (Math.random() < st.gocce) drop();
    if (Math.random() < st.uccelli) bird();
    if (Math.random() < st.crepitio) crackle();
    setTimeout(tick, R(450, 1100));
  }

  function set(name){
    const n = S[name] || S.spenta, t = ac.currentTime; if (n === st && voices.length) return;
    st = n;
    padF.frequency.setTargetAtTime(n.cut, t, 3);
    wG.gain.setTargetAtTime(n.gocce ? .05 : .015, t, 2);
    vG.gain.setTargetAtTime(n.vento * .06, t, 3);
    clearTimeout(timer); ci = 0; nextChord();
  }
  set('spenta'); tick();
  return { set, stop(){ alive = false; clearTimeout(timer) } };
};
