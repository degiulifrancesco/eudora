/* EUDORA · PARTE CORALE — i ricordi e le tre simulazioni (testi in testi_corale.js) */
(function(){
const T = window.TESTI_CORALE, { $, $$, h, esc, sfx, wait, shuffle, toast, store } = EU, stage = $('#stage');
EU.setStage(stage); EU.setMood('corale');
stage.innerHTML = `<div class="bgs"><div class="bgl a"></div><div class="bgl b"></div></div><div class="room-veil soft"></div>
  <header class="roomhead"><p class="kicker">Centrale degli archivi · tutta la classe</p><h1>Eudora</h1><p class="q" id="hq">«Che cosa è giusto delegare?»</p></header>
  <section class="cbody" id="cb"></section>
  <nav class="roomnav"><a class="btn small ghost" href="${EU.IMP.pagine.home}#centrale">${EU.ICON.indietro}<span>Centrale</span></a></nav>
  <nav class="cnav" aria-label="Avanzamento"><button class="icon-btn" id="cPrev" aria-label="Indietro">${EU.ICON.indietro}</button><button class="skip" id="cSkip">Salta la voce</button><button class="icon-btn" id="cNext" aria-label="Avanti" style="transform:scaleX(-1)">${EU.ICON.indietro}</button></nav>`;
EU.initFx(stage); EU.toolbar(stage); EU.fx.dust(.15);
const cb = $('#cb'); let side = 'a';
const st = store.get('eudora-corale', { fatte: {}, scelte: {} });
const save = () => store.set('eudora-corale', st);
function bg(u){ const n = side === 'a' ? 'b' : 'a'; const el = $('.bgl.' + n, stage); el.style.backgroundImage = `url('${u}')`; el.classList.add('on'); $('.bgl.' + side, stage).classList.remove('on'); side = n }
function clear(){ EU.salta(); cb.innerHTML = '' }
/* navigazione: 0 risveglio · 1-3 ricordi · 4 dopo i ricordi · 5 luoghi */
let pos = 0;
const STEPS = [() => risveglio(), () => ricordo(0), () => ricordo(1), () => ricordo(2), () => dopo(), () => menu()];
function setPos(n){ pos = n; $('#cPrev').disabled = n <= 0; $('#cNext').hidden = n >= 5; $('#cPrev').hidden = n > 5 }
$('#cPrev').onclick = () => { EU.sfx('click'); if (pos > 0) STEPS[Math.min(pos, 6) - 1]() };
$('#cNext').onclick = () => { EU.sfx('click'); if (pos < 5) STEPS[pos + 1]() };
$('#cSkip').onclick = () => { EU.sfx('click'); EU.salta() };

/* ------------- 1. il risveglio e i ricordi ------------- */
async function risveglio(){
  clear(); setPos(0); bg('img/02_centrale/albero_acceso.jpg');
  const p = h(`<div class="speech-l"><p class="kicker">${esc(T.risveglio.etichetta)}</p><p class="voce big"></p><div class="actions later"><button class="btn primary"><span class="node"></span>Guarda i ricordi</button><button class="btn" id="skipR">Vai alle simulazioni</button></div></div>`);
  cb.append(p); EU.say(T.risveglio.testo, 'eudora');
  await EU.typewrite($('.voce', p), T.risveglio.testo, 30); $('.later', p).classList.add('in');
  $('.btn.primary', p).onclick = () => ricordo(0); $('#skipR', p).onclick = menu;
}
async function ricordo(i){
  clear(); setPos(i + 1); const R = T.ricordi[i]; bg(R.immagine); sfx('sussurro');
  const p = h(`<div class="memory"><p class="kicker">${esc(R.etichetta)}</p><p class="voce big">${esc(R.testo)}</p><button class="btn small">Avanti ›</button></div>`); cb.append(p);
  if (R.numero){ const n = h(`<div class="memnum" style="left:${R.numero_x}%;top:${R.numero_y}%">${esc(R.numero)}</div>`); cb.append(n); setTimeout(() => { n.classList.add('on'); sfx('codice') }, 1600) }
  const go = () => i < T.ricordi.length - 1 ? ricordo(i+1) : dopo();
  $('button', p).onclick = go;
  await EU.say(R.testo, 'eudora');
}
async function dopo(){
  clear(); setPos(4); bg('img/02_centrale/albero_acceso.jpg');
  const p = h(`<div class="speech-l"><p class="voce big"></p><div class="actions later"><button class="btn primary"><span class="node"></span>Mettiamoci alla prova</button></div></div>`); cb.append(p);
  EU.say(T.dopo_ricordi, 'eudora'); await EU.typewrite($('.voce', p), T.dopo_ricordi, 28); $('.later', p).classList.add('in');
  $('button', p).onclick = menu;
}

/* ------------- 2. il menu delle simulazioni ------------- */
const SIM = ['scuola', 'ospedale', 'citta'];
function menu(){
  clear(); setPos(5); bg('img/02_centrale/albero_acceso.jpg'); $('#hq').textContent = '«' + T.simulazioni_titolo + '»';
  const all = SIM.every(k => st.fatte[k]);
  const p = h(`<div class="simmenu"><p class="istr-c">${esc(T.simulazioni_istruzione)}</p><div class="simcards">${SIM.map(k => `<button class="simcard ${st.fatte[k] ? 'done' : ''}" data-k="${k}" style="background-image:url('${T[k].immagine}')"><span><b>${esc(T[k].nome)}</b><i>${st.fatte[k] ? 'Fatto · rivedi' : 'Entra'}</i></span></button>`).join('')}</div>
    ${all ? `<div class="actions"><button class="btn primary" id="toQ"><span class="node"></span>La domanda finale</button></div>` : ''}</div>`);
  cb.append(p);
  $$('.simcard', p).forEach(c => c.onclick = () => { sfx('click'); const k = c.dataset.k; k === 'citta' ? citta() : delega(k) });
  if (all) $('#toQ', p).onclick = domanda;
}

/* ------------- scuola e ospedale: a chi affidare i compiti ------------- */
function delega(k){
  const S = T[k]; clear(); setPos(6); bg(S.immagine);
  const COL = ['Alla macchina', 'Insieme', 'Solo alle persone'];
  const p = h(`<div class="sim">
    <div class="pane dark sim-intro"><h4>${esc(S.nome)}</h4><p>${esc(S.intro)}</p><button class="btn small primary" id="toBoard"><span class="node"></span>Decidiamo</button> <button class="btn small" id="backM">Torna ai luoghi</button></div>
    ${S.oggetti.map((o, i) => `<button class="clue" style="left:${o.x}%;top:${o.y}%" data-i="${i}"><span>?</span></button>`).join('')}
    <div class="cluecard pane dark"></div></div>`);
  cb.append(p);
  $$('.clue', p).forEach(c => c.onclick = () => { const o = S.oggetti[+c.dataset.i]; sfx('carta'); c.classList.add('seen'); const cc = $('.cluecard', p); cc.innerHTML = `<h4>${esc(o.titolo)}</h4><p>${esc(o.testo)}</p>`; cc.className = 'cluecard pane dark on ' + (o.x > 50 ? 'onleft' : 'onright') });
  $('#backM', p).onclick = menu;
  $('#toBoard', p).onclick = () => {
    p.classList.add('boarding'); const place = {}; let picked = null;
    const b = h(`<div class="board pane dark"><h4>A chi affidiamo questi compiti?</h4><p class="small-i">Cliccate un compito, poi la colonna. Non ci sono risposte giuste: discutete in classe.</p>
      <div class="pool">${S.compiti.map((t, i) => `<button class="sc" data-i="${i}">${esc(t)}</button>`).join('')}</div>
      <div class="cols">${COL.map((c, j) => `<div class="col" data-j="${j}"><h4>${c}</h4><div class="drop"></div></div>`).join('')}</div>
      <div class="actions"><button class="btn primary" id="fatto"><span class="node"></span>Abbiamo deciso</button></div></div>`);
    p.append(b);
    $$('.sc', b).forEach(x => x.onclick = () => { sfx('click'); $$('.sc', b).forEach(y => y.classList.remove('picked')); x.classList.add('picked'); picked = x });
    $$('.col', b).forEach(c => c.onclick = e => { if (!picked || e.target.closest('.sc')) return; $('.drop', c).append(picked); place[picked.dataset.i] = +c.dataset.j; picked.classList.remove('picked'); picked = null; sfx('carta') });
    $('#fatto', b).onclick = async () => {
      if (Object.keys(place).length < S.compiti.length) return toast('Mettete ogni compito in una colonna.', 'err');
      st.fatte[k] = true; st.scelte[k] = S.compiti.map((t, i) => ({ compito: t, a: COL[place[i]] })); save();
      sfx('ok'); EU.burst(50, 50, 50);
      await EU.dialog({ kicker: S.nome, title: 'Eudora', html: `<p class="voiceline">${esc(S.commento)}</p><ul>${st.scelte[k].map(s => `<li><b>${esc(s.compito)}</b> → ${esc(s.a)}</li>`).join('')}</ul>`, voce: S.commento, buttons: [{ label: 'Torna ai luoghi', primary: true }], wide: true });
      menu();
    };
  };
}

/* ------------- città: lo scanner dei volti ------------- */
function citta(){
  const S = T.citta; clear(); setPos(6); bg(S.immagine); const res = [];
  const p = h(`<div class="sim"><div class="pane dark sim-intro"><h4>${esc(S.nome)}</h4><p>${esc(S.intro)}</p><button class="btn small primary" id="inizia"><span class="node"></span>Inizia il turno</button> <button class="btn small" id="backM">Torna ai luoghi</button></div></div>`);
  cb.append(p); $('#backM', p).onclick = menu;
  $('#inizia', p).onclick = () => passante(0);
  async function passante(i){
    const P = S.passanti[i]; clear(); bg(P.immagine);
    const q = h(`<div class="scan">
      <div class="wanted pane"><h4>Foto segnaletica</h4><img src="${S.foto}" alt=""><p>${esc(S.descrizione)}</p></div>
      <div class="scanline"></div>
      <div class="scanres"><b>${esc(P.nome)}</b><span>${esc(S.scanner)}</span></div>
      <div class="pane dark officer"><h4>Voi siete l'agente</h4><div class="ch-opts">${S.azioni.map((a, j) => `<button class="chip" data-j="${j}">${esc(a)}</button>`).join('')}</div><p class="outcome"></p></div></div>`);
    cb.append(q); sfx('scanner');
    await wait(1100); q.classList.add('scanned'); sfx('ok'); EU.sfx('applauso');
    $$('.officer .chip', q).forEach(c => c.onclick = async () => {
      const j = +c.dataset.j; $$('.officer .chip', q).forEach(x => x.disabled = true); c.classList.add('sel');
      let msg = P.esito, good;
      if (P.giusta === 0) good = j !== 2; else good = j !== 0;
      if (!good) msg = (j === 0 ? S.errore_ferma : S.errore_passa) + ' ' + P.esito;
      res.push({ passante: P.nome, azione: S.azioni[j], corretto: good });
      c.classList.add(good ? 'right' : 'wrong'); sfx(good ? 'ok' : 'no');
      $('.outcome', q).innerHTML = msg; $('.outcome', q).insertAdjacentHTML('afterend', `<button class="btn small primary" id="nx"><span class="node"></span>${i < S.passanti.length - 1 ? 'Prossimo passante' : 'Fine del turno'}</button>`);
      $('#nx', q).onclick = () => i < S.passanti.length - 1 ? passante(i+1) : fine();
    });
  }
  async function fine(){
    st.fatte.citta = true; st.scelte.citta = res; save();
    await EU.dialog({ kicker: 'La città', title: 'Fine del turno', html: `<p class="voiceline">${esc(S.riflessione)}</p><ul>${res.map(r => `<li><b>${esc(r.passante)}:</b> ${esc(r.azione)} ${r.corretto ? '✓' : '✗'}</li>`).join('')}</ul>`, voce: S.riflessione, buttons: [{ label: 'Torna ai luoghi', primary: true }], wide: true });
    menu();
  }
}

/* ------------- 3. la domanda finale ------------- */
function domanda(){
  const D = T.domanda_finale; clear(); setPos(6); bg('img/02_centrale/albero_acceso.jpg');
  const p = h(`<div class="pane final-ask"><h4>Tutta la classe</h4><h3>${esc(D.titolo)}</h3><p>${esc(D.istruzione)}</p><textarea rows="4" maxlength="500" placeholder="${esc(D.segnaposto)}">${esc(st.risposta || '')}</textarea>
    <div class="actions"><button class="btn primary" id="toF"><span class="node"></span>${esc(D.pulsante)}</button><button class="btn" id="backM">Torna ai luoghi</button></div></div>`);
  cb.append(p); EU.say(D.titolo, 'eudora');
  $('#backM', p).onclick = menu;
  $('#toF', p).onclick = () => { const v = $('textarea', p).value.trim(); if (v.length < 10) return toast('Scrivete la vostra risposta, anche breve.', 'err'); st.risposta = v; save(); EU.progress.risposta('regola_classe', v); sfx('codice'); setTimeout(() => location.href = EU.IMP.pagine.finale, 900) };
}

if (location.hash === '#simulazioni') menu(); else risveglio();
})();
