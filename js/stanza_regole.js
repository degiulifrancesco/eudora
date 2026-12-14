/* EUDORA · STANZA B · REGOLE — meccaniche di gioco (i testi sono in testi_regole.js) */
(function(){
const T = window.TESTI_REGOLE, { $, $$, h, esc, sfx, wait, shuffle, toast } = EU, I = 'img/05_regole/';
const STATI = ['coricata', 'inclinata', 'dritta_piena', 'in_corso', 'vuota'];

/* ---------------- INGRESSO: le clessidre ---------------- */
function ingresso(sc){
  const S = T.ingresso, st = [0, 0, 0], X = [34, 50.5, 67.5], Y = [45, 42, 45];
  const box = h(`<div class="hglass">${X.map((x, i) => `<button class="hg" style="left:${x}%;top:${Y[i]}%" data-i="${i}" aria-label="Clessidra ${esc(S.banchi[i])}"><img src="${I}clessidra_coricata.png" alt=""><span>${esc(S.banchi[i])}</span></button>`).join('')}
     <div class="pane riddle"><h4>Sul banco del cancelliere</h4><p class="voce">${S.indovinello}</p></div></div>`);
  sc.body.append(box);
  $$('.hg', box).forEach(b => b.onclick = async () => {
    const i = +b.dataset.i; st[i] = (st[i] + 1) % STATI.length; sfx('carta'); sfx('tic');
    const im = $('img', b); im.classList.remove('turn'); void im.offsetWidth; im.classList.add('turn'); im.src = I + 'clessidra_' + STATI[st[i]] + '.png';
    if (st.every((v, k) => STATI[v] === S.soluzione[k])){ box.classList.add('ok'); sfx('martello'); await wait(300); sfx('martello'); await wait(700); sc.win(S.riuscito) }
  });
}

/* ---------------- ACCUSA: i processi lampo ---------------- */
function accusa(sc){
  const S = T.accusa; let k = 0;
  const box = h(`<div class="court">
     <div class="pane dark laws locked"><div class="lawlock"><p>Le leggi sono nell'archivio. Riportate il codice del documento per sbloccarle.</p><span class="lf"></span><button class="btn small primary" id="unlockL"><span class="node"></span>Sblocca</button></div>${S.leggi.map((l, i) => `<button class="law" data-i="${i}"><b>${esc(l.nome)}</b><span>${esc(l.testo)}</span></button>`).join('')}</div>
     <div class="case"><div class="case-img"></div><div class="pane case-txt"><h4></h4><p></p></div><div class="stamp"></div></div>
     <div class="docket">${[...S.processi, S.soldato].map((p, i) => `<span data-i="${i}">${i+1}</span>`).join('')}</div></div>`);
  sc.body.append(box);
  const FL = EU.fonte({ accetta: S.fonte_leggi || [] }); $('.lf', box).append(FL);
  $('#unlockL', box).onclick = () => { if (!EU.fonti([FL])) return; sfx('sblocca'); $('.laws', box).classList.remove('locked') };
  function show(){
    const p = k < S.processi.length ? S.processi[k] : S.soldato;
    $('.case-img', box).style.backgroundImage = `url('${p.immagine}')`; $('.case h4', box).textContent = 'Processo ' + (k+1) + ' · ' + p.titolo; $('.case-txt p', box).textContent = p.testo;
    $('.stamp', box).className = 'stamp'; $$('.docket span', box).forEach((d, i) => d.className = i < k ? 'done' : i === k ? 'cur' : '');
    box.classList.remove('enter'); void box.offsetWidth; box.classList.add('enter');
  }
  show();
  $$('.law', box).forEach(b => b.onclick = async () => {
    if (box.classList.contains('busy')) return;
    if ($('.laws', box).classList.contains('locked')) return toast('Prima sbloccate le leggi con il codice del documento.', 'err');
    const i = +b.dataset.i;
    if (k < S.processi.length){
      if (i !== S.processi[k].legge){ b.classList.add('wrong'); setTimeout(() => b.classList.remove('wrong'), 600); return toast(S.sbagliato, 'err') }
      box.classList.add('busy'); sfx('martello'); const s = $('.stamp', box); s.textContent = S.colpevole; s.classList.add('on');
      await wait(1500); k++; box.classList.remove('busy'); show(); return;
    }
    // il robot soldato: qualunque legge si scelga, interviene il giudice
    box.classList.add('busy'); sfx('martello'); await wait(250); sfx('martello');
    await EU.dialog({ kicker: 'Il giudice interviene', title: S.giudice, html: `<p>${S.giudice_spiega}</p>`, buttons: [{ label: 'Continua', primary: true }], voce: S.giudice.replace(/[«»]/g, '') + ' ' + S.giudice_spiega });
    $('.laws', box).classList.add('void');
    const q = h('<div class="pane final-q"></div>'); box.append(q);
    EU.scelta(q, { domanda: S.domanda, opzioni: S.opzioni, giusta: S.giusta, onNo: () => toast(S.errore, 'err'), onOk: async () => { await wait(800); sc.win(S.riuscito) } });
  });
}

/* ---------------- DIFESA: le indagini ---------------- */
function difesa(sc){
  const S = T.difesa; let k = 0;
  function caso(){
    const C = S.casi[k], found = new Set(); let chi = -1, legge = null;
    sc.setBg(C.immagine); sc.setTitle('Caso ' + (k+1) + ' di ' + S.casi.length + ' · ' + C.titolo); sc.setIstr(C.racconto);
    sc.body.innerHTML = '';
    const box = h(`<div class="inquiry">${C.indizi.map((d, i) => `<button class="clue" style="left:${d.x}%;top:${d.y}%" data-i="${i}" aria-label="Indizio: ${esc(d.titolo)}"><span>?</span></button>`).join('')}
      <div class="cluecard pane dark"></div>
      <div class="cluebar"><span>Indizi trovati <b class="nf">0 / ${C.indizi.length}</b></span><button class="btn primary small" id="toVerdict" disabled><span class="node"></span>Al verdetto</button></div>
      <div class="pane dark notes"><h4>Indizi trovati</h4><div class="nlist"></div></div></div>`);
    sc.body.append(box);
    $$('.clue', box).forEach(c => c.onclick = () => {
      const i = +c.dataset.i, d = C.indizi[i]; sfx('carta'); c.classList.add('seen');
      if (!found.has(i)){ found.add(i); $('.nlist', box).insertAdjacentHTML('beforeend', `<div class="note"><b>${esc(d.titolo)}</b><p>${d.testo}</p></div>`) }
      const cc = $('.cluecard', box); cc.innerHTML = `<h4>${esc(d.titolo)}</h4><p>${d.testo}</p>`; cc.className = 'cluecard pane dark on ' + (d.x > 50 ? 'onleft' : 'onright'); clearTimeout(cc._t); cc._t = setTimeout(() => cc.classList.remove('on'), 9000);
      $('.nf', box).textContent = found.size + ' / ' + C.indizi.length; $('#toVerdict').disabled = found.size < C.indizi.length;
      EU.burst(d.x, d.y, 18);
    });
    $('#toVerdict').onclick = () => {
      sfx('click'); box.classList.add('verdict');
      const v = h(`<div class="pane verdict-pane"><h4>Verdetto · ${esc(C.titolo)}</h4>
        <p class="ch-q">${esc(C.domanda)}</p><div class="ch-opts who">${C.opzioni.map((o, i) => `<button class="chip" data-i="${i}">${esc(o)}</button>`).join('')}</div>
        <p class="ch-q">Quale regola vera lo dice? Cercate la legge nell'archivio e scrivete il codice del documento.</p><div class="lawc"></div>
        <div class="check"><button class="btn primary" id="emetti"><span class="node"></span>Emetti il verdetto</button> <button class="btn" id="riguarda">Riguarda gli indizi</button></div></div>`);
      box.append(v);
      $$('.who .chip', v).forEach(c => c.onclick = () => { sfx('click'); chi = +c.dataset.i; $$('.who .chip', v).forEach(x => x.classList.remove('sel')); c.classList.add('sel') });
      const FD = EU.fonte({ accetta: [C.legge], etichetta: 'Legge · codice' }); $('.lawc', v).append(FD);
      $('#riguarda', v).onclick = () => { v.remove(); box.classList.remove('verdict') };
      $('#emetti', v).onclick = async () => {
        if (chi < 0) return toast('Scegliete chi doveva decidere.', 'err');
        if (chi !== C.giusta){ $$('.who .chip', v)[chi].classList.add('wrong'); return toast(S.sbagliato_chi, 'err') }
        if (!EU.fonti([FD])) return;
        sfx('martello');
        await EU.dialog({ kicker: 'Verdetto', title: C.titolo, html: `<p class="voiceline">${C.verdetto}</p>`, buttons: [{ label: k < S.casi.length-1 ? 'Caso successivo' : 'Chiudi le indagini', primary: true }] });
        k++; if (k < S.casi.length) caso(); else sc.win(S.riuscito);
      };
    };
  }
  caso();
}

/* ---------------- GIUDICE: l'avvocato e i dilemmi ---------------- */
function giudice(sc){
  const S = T.giudice, scelte = [];
  async function avvocato(){
    const p = h(`<div class="pane dark speech"><div class="lines"></div><p class="mini block"></p><div class="check"></div></div>`); sc.body.append(p);
    for (const line of S.avvocato){ const el = h('<p class="voce"></p>'); $('.lines', p).append(el); EU.say(line, 'narratore'); await EU.typewrite(el, line, 24); await wait(1200) }
    $('.mini', p).innerHTML = S.caso_vero_istr;
    const FA = EU.fonte({ accetta: S.fonte_caso || [], etichetta: 'Caso vero · codice' }); $('.check', p).append(FA);
    const b = h(`<button class="btn primary"><span class="node"></span>Il giudice chiede…</button>`); $('.check', p).append(b);
    b.onclick = async () => {
      if (!EU.fonti([FA])) return;
      await EU.dialog({ kicker: 'Archivio', title: 'Un caso vero', html: `<p>${S.caso_vero}</p>`, buttons: [{ label: 'Continua', primary: true }] });
      EU.shutUp(); sfx('martello'); p.remove(); sc.setBg(I + 'avvocato_silenzio.jpg');
      const q = h(`<div class="pane dark speech"><p class="voce">${S.domanda_giudice}</p><p class="silence"></p></div>`); sc.body.append(q);
      EU.say(S.domanda_giudice, 'eudora'); await wait(2600); sfx('battito'); await wait(1400);
      await EU.typewrite($('.silence', q), S.silenzio, 26); await wait(2200); sfx('battito'); await wait(800);
      q.remove(); sc.setBg(I + 'giudice_voi.jpg'); sfx('whoosh');
      const e = h(`<div class="evoi"><p>${S.evoi}</p><span>${S.evoi_spiega}</span><button class="btn primary"><span class="node"></span>Siamo pronti</button></div>`); sc.body.append(e);
      EU.say(S.evoi.replace(/[«»]/g, '') + ' ' + S.evoi_spiega, 'eudora');
      $('button', e).onclick = () => { EU.shutUp(); e.remove(); dilemma(0) };
    };
  }
  function dilemma(k){
    const D = S.dilemmi[k], tot = (EU.IMP.secondi_dilemma || 60); let left = tot, pick = -1, timer = null;
    sc.setBg(I + 'giudice_voi.jpg'); sc.setTitle('Dilemma ' + (k+1) + ' di ' + S.dilemmi.length + ' · ' + D.titolo); sc.setIstr('Discutete in squadra e decidete prima che la sabbia finisca.');
    sc.body.innerHTML = '';
    const box = h(`<div class="dilemma"><div class="dl-img" style="background-image:url('${D.immagine}')"></div>
      <div class="pane dl-txt"><p class="voce">${esc(D.testo)}</p><div class="ch-opts">${D.opzioni.map((o, i) => `<button class="chip" data-i="${i}">${esc(o)}</button>`).join('')}</div>
        <p class="ch-q">${S.motivazione}</p><textarea rows="3" maxlength="400" placeholder="Abbiamo deciso così perché…"></textarea>
        <div class="check"><button class="btn primary" id="decidi"><span class="node"></span>Decidiamo noi</button></div></div>
      <div class="hourglass"><img src="${I}clessidra_in_corso.png" alt=""><b>${left}</b><div class="sand"><i></i></div></div></div>`);
    sc.body.append(box);
    $$('.chip', box).forEach(c => c.onclick = () => { sfx('click'); pick = +c.dataset.i; $$('.chip', box).forEach(x => x.classList.remove('sel')); c.classList.add('sel') });
    timer = setInterval(async () => {
      left--; $('.hourglass b', box).textContent = left; $('.sand i', box).style.width = (left/tot*100) + '%';
      if (left <= 10){ sfx('tic'); box.classList.add('hurry') }
      if (left <= 0){
        clearInterval(timer); sfx('allarme'); $('.hourglass img', box).src = I + 'clessidra_vuota.png';
        const r = Math.floor(Math.random()*D.opzioni.length); $$('.chip', box).forEach((x, i) => { x.classList.remove('sel'); x.disabled = true; if (i === r) x.classList.add('wrong') });
        await EU.dialog({ kicker: 'Tempo scaduto', title: 'La macchina ha scelto: «' + esc(D.opzioni[r]) + '»', html: `<p>${S.scaduto}</p>`, buttons: [{ label: 'Riprova', primary: true }] });
        dilemma(k);
      }
    }, 1000);
    sc.onClose = () => clearInterval(timer);
    $('#decidi', box).onclick = async () => {
      const mot = $('textarea', box).value.trim();
      if (pick < 0) return toast('Scegliete una delle possibilità.', 'err');
      if (mot.length < 15) return toast('Scrivete il perché: almeno una frase.', 'err');
      clearInterval(timer); sfx('martello'); $('.hourglass img', box).src = I + 'clessidra_dritta_piena.png';
      scelte[k] = { dilemma: D.titolo, scelta: D.opzioni[pick], motivazione: mot, secondi: tot - left };
      EU.progress.risposta('dilemmi', scelte);
      await wait(900);
      if (k < S.dilemmi.length - 1) dilemma(k+1);
      else sc.win(S.riuscito + `<ul>${scelte.map(s => `<li><b>${esc(s.dilemma)}:</b> ${esc(s.scelta)} — <i>${esc(s.motivazione)}</i></li>`).join('')}</ul>`, { wide: true });
    };
  }
  avvocato();
}

EU.Stanza({
  id: 'B', numero: T.numero, nome: T.nome, domanda: T.domanda, squadra: T.squadra, codice: T.codice,
  sfondo: I + 'tribunale_aula.jpg', mood: 'tribunale',
  ingresso: { titolo: T.ingresso.titolo, istruzione: T.ingresso.istruzione, sfondo: I + 'tribunale_aula.jpg', apri: ingresso },
  stazioni: [
    { id: 'accusa', nome: T.accusa.nome, sotto: T.accusa.sotto, lettere: T.accusa.lettere, istruzione: T.accusa.istruzione, x: 34, y: 62, sfondo: I + 'tribunale_aula.jpg', cls: 'dark blurbg', apri: accusa },
    { id: 'difesa', nome: T.difesa.nome, sotto: T.difesa.sotto, lettere: T.difesa.lettere, istruzione: T.difesa.istruzione, x: 67.5, y: 62, sfondo: I + 'difesa_auto.jpg', cls: 'clear', apri: difesa },
    { id: 'giudice', nome: T.giudice.nome, sotto: T.giudice.sotto, lettere: T.giudice.lettere, istruzione: T.giudice.istruzione, x: 50.5, y: 58, sfondo: I + 'avvocato_vittoria.jpg', cls: 'clear', apri: giudice }
  ],
  chiusura: T.chiusura
});
})();
