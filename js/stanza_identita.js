/* EUDORA · STANZA A · IDENTITÀ — meccaniche di gioco (i testi sono in testi_identita.js) */
(function(){
const T = window.TESTI_IDENTITA, { $, $$, h, esc, sfx, wait, shuffle, toast } = EU, I = 'img/04_identita/';

/* ---------------- INGRESSO: le tre leve ---------------- */
function ingresso(sc){
  const L = T.ingresso.leve; let seq = [];
  const p = h(`<div class="levers">
     <div class="lv-panel">${L.map((l, i) => `<button class="lever" data-i="${i}" aria-label="Leva: ${esc(l.testo)}"><img src="${I}leva_giu.png" alt=""><span class="lv-n"></span></button>`).join('')}
       ${L.map(l => `<p class="lv-t">${esc(l.testo)}</p>`).join('')}<div class="lv-f"></div><div class="lv-f"></div><div class="lv-f"></div></div>
     <div class="lv-actions"><button class="pushreset" title="Abbassa tutte le leve"><img src="${I}pulsante_non_premuto.png" alt=""><span>Ricomincia</span></button><button class="btn primary" id="apri"><span class="node"></span>Apri la porta</button></div></div>`);
  sc.body.append(p);
  const F = L.map((l, i) => { const f = EU.fonte({ accetta: l.fonte || [] }); $$('.lv-f', p)[i].append(f); return f });
  const levers = $$('.lever', p);
  function reset(){ seq = []; levers.forEach(l => { l.classList.remove('up'); $('img', l).src = I + 'leva_giu.png'; $('.lv-n', l).textContent = '' }) }
  levers.forEach(l => l.onclick = async () => {
    const i = +l.dataset.i; if (seq.includes(i)) return;
    seq.push(i); sfx('leva'); l.classList.add('up'); $('img', l).src = I + 'leva_su.png'; $('.lv-n', l).textContent = seq.length;
  });
  $('#apri', p).onclick = async () => {
    if (seq.length < L.length) return toast('Alzate tutte e tre le leve.', 'err');
    if (!seq.every((x, k) => L[x].ordine === k+1)){ toast(T.ingresso.errore, 'err', 4200); p.classList.add('shake'); await wait(500); p.classList.remove('shake'); return reset() }
    if (!EU.fonti(F)) return;
    p.classList.add('ok'); sc.win(T.ingresso.riuscito);
  };
  $('.pushreset', p).onclick = e => { const im = $('img', e.currentTarget); im.src = I + 'pulsante_premuto.png'; sfx('click'); setTimeout(() => im.src = I + 'pulsante_non_premuto.png', 200); reset() };
}

/* ---------------- SPECCHIO 1: le parole ---------------- */
function specchio1(sc){
  const S = T.specchio1, sel = S.frasi.map(() => -1);
  const m = h(`<div class="mirror left"><div class="mirror-img" style="background-image:url('${I}specchio1_robot.jpg')"></div><img class="crepe" src="${I}crepe_overlay.png" alt=""><img class="frame" src="${I}specchio_cornice_incrinato.png" alt=""></div>`);
  const pane = h(`<div class="pane words">${S.frasi.map((f, i) => `<div class="fr" data-i="${i}"><p>${f.prima} <span class="blank">______</span>${f.dopo}</p><div class="ch-opts">${f.opzioni.map((o, j) => `<button class="chip" data-j="${j}">${esc(o)}</button>`).join('')}<span class="fslot"></span></div></div>`).join('')}
     <div class="check"><button class="btn primary" id="ver1"><span class="node"></span>Verifica</button></div></div>`);
  sc.body.append(m, pane);
  const F1 = S.frasi.map((f, i) => { const x = EU.fonte({ accetta: f.fonte || [] }); $$('.fslot', pane)[i].append(x); return x });
  let alt = 0; const flick = setInterval(() => { $('.mirror-img', m).style.backgroundImage = `url('${I}${(alt = 1 - alt) ? 'specchio1_terminale' : 'specchio1_robot'}.jpg')` }, 6000);
  sc.onClose = () => clearInterval(flick);
  $$('.fr', pane).forEach(fr => { const i = +fr.dataset.i; $$('.chip', fr).forEach(c => c.onclick = () => { sfx('click'); sel[i] = +c.dataset.j; $$('.chip', fr).forEach(x => x.classList.remove('sel', 'wrong')); c.classList.add('sel'); $('.blank', fr).textContent = c.textContent; $('.blank', fr).classList.add('filled') }) });
  $('#ver1').onclick = async () => {
    if (sel.includes(-1)) return toast('Completate tutte le frasi.', 'err');
    let ok = 0; S.frasi.forEach((f, i) => { const fr = $$('.fr', pane)[i], c = $$('.chip', fr)[sel[i]]; if (sel[i] === f.giusta){ ok++; c.classList.add('right') } else { c.classList.add('wrong') } });
    if (ok < S.frasi.length){ sfx('crepa'); return toast(S.errore, 'err', 4500) }
    if (!EU.fonti(F1)) return;
    clearInterval(flick); sfx('vetro'); m.classList.add('healed'); $('.frame', m).src = I + 'specchio_cornice_ricomposto.png';
    await wait(1600); sc.win(S.riuscito);
  };
}

/* ---------------- SPECCHIO 2: le visioni ---------------- */
function specchio2(sc){
  const S = T.specchio2, V = shuffle(S.visioni.map((v, i) => ({ ...v, k: i }))), link = {}; let picked = null;
  const box = h(`<div class="visions">
     <div class="v-grid">${V.map(v => `<div class="vcard" role="button" tabindex="0" data-k="${v.k}"><span class="v-img" style="background-image:${v.fotogramma ? `url('${v.fotogramma}'),` : ''}url('${v.immagine}')"></span><b>${esc(v.titolo)}</b><i>${esc(v.opera)}</i><span class="vf" data-k="${v.k}"></span><img class="plug" src="${I}spina_connettore_spento.png" alt=""></div>`).join('')}</div>
     <div class="v-nodes">${S.nodi.map((n, i) => `<button class="vnode c-${n.colore}" data-n="${i}"><img src="${I}nodo_${n.colore}_spento.png" alt=""><b>${esc(n.nome)}</b><i>${esc(n.spiegazione)}</i><span class="cnt">0</span></button>`).join('')}</div>
     <svg class="cables" preserveAspectRatio="none"></svg>
     <div class="check"><button class="btn primary" id="ver2"><span class="node"></span>Verifica</button></div></div>`);
  sc.body.append(box);
  const F2 = {}; $$('.vf', box).forEach(sp => { const k = +sp.dataset.k, f = EU.fonte({ accetta: S.visioni[k].fonte || [], etichetta: 'Scheda' }); F2[k] = f; sp.append(f); f.addEventListener('click', e => e.stopPropagation()) });
  const COL = { oro: '#e7b56a', viola: '#a998ff', azzurro: '#7fd3ff' };
  function draw(){
    const svg = $('.cables', box), r = box.getBoundingClientRect(); svg.setAttribute('viewBox', `0 0 ${r.width} ${r.height}`); svg.innerHTML = '';
    $$('.vnode', box).forEach(n => $('.cnt', n).textContent = Object.values(link).filter(x => x === +n.dataset.n).length);
    $$('.vcard', box).forEach(c => {
      const k = +c.dataset.k, n = link[k]; c.classList.toggle('linked', n !== undefined); $('.plug', c).src = I + 'spina_connettore_' + (n !== undefined ? 'acceso' : 'spento') + '.png';
      c.style.setProperty('--c', n !== undefined ? COL[S.nodi[n].colore] : 'transparent');
      if (n === undefined) return;
      const a = $('.plug', c).getBoundingClientRect(), b = $(`.vnode[data-n="${n}"] img`, box).getBoundingClientRect();
      const x1 = a.right - r.left, y1 = a.top + a.height/2 - r.top, x2 = b.left - r.left + b.width*.2, y2 = b.top + b.height*.18 - r.top;
      svg.insertAdjacentHTML('beforeend', `<path d="M${x1} ${y1} C ${x1 + 120} ${y1}, ${x2 - 160} ${y2}, ${x2} ${y2}" stroke="${COL[S.nodi[n].colore]}" stroke-width="2.4" fill="none" opacity=".85" filter="drop-shadow(0 0 4px ${COL[S.nodi[n].colore]})" stroke-dasharray="6 5"><animate attributeName="stroke-dashoffset" from="22" to="0" dur="1s" repeatCount="indefinite"/></path>`);
    });
  }
  $$('.vcard', box).forEach(c => c.onclick = () => { sfx('click'); $$('.vcard', box).forEach(x => x.classList.remove('picked')); picked = +c.dataset.k; c.classList.add('picked') });
  $$('.vnode', box).forEach(n => n.onclick = () => { if (picked === null) return toast('Prima cliccate una visione, poi il nodo.'); link[picked] = +n.dataset.n; sfx('spina'); $$('.vcard', box).forEach(x => x.classList.remove('picked')); picked = null; draw() });
  const ro = new ResizeObserver(draw); ro.observe(box); sc.onClose = () => ro.disconnect();
  $('#ver2').onclick = async () => {
    if (Object.keys(link).length < V.length) return toast(S.manca, 'err');
    let ok = 0; S.visioni.forEach((v, k) => { if (link[k] === v.nodo) ok++; else { delete link[k]; const c = $(`.vcard[data-k="${k}"]`, box); c.classList.add('shake'); setTimeout(() => c.classList.remove('shake'), 500) } });
    draw();
    if (ok < V.length) return toast(ok + ' ' + S.errore, 'err', 4200);
    if (!EU.fonti(S.visioni.map((v, k) => F2[k]))) return;
    $$('.vnode', box).forEach((n, i) => { $('img', n).src = I + 'nodo_' + S.nodi[i].colore + '_acceso.png'; n.classList.add('lit') }); sfx('vetro');
    await wait(1400); ro.disconnect(); sc.win(S.riuscito);
  };
}

/* ---------------- SPECCHIO 3: Artemisia ---------------- */
function specchio3(sc){
  EU.dialog({ kicker: 'Prima di cominciare', title: 'Artemisia, un personaggio inventato', html: `<div class="dlg-portrait" style="background-image:url('img/01_personaggi/char_artemisia.jpg')"></div>${T.specchio3.chi}`, buttons: [{ label: 'Ho capito', primary: true }] });
  const S = T.specchio3, C = 4, R = 3, N = C*R; let order = shuffle([...Array(N).keys()]), first = null;
  while (order.every((v, i) => v === i)) order = shuffle(order);
  const box = h(`<div class="shards"><div class="sh-grid">${order.map((v, pos) => `<button class="shard" data-pos="${pos}"><span class="face front"></span><span class="face back" style="background-image:url('${I}frammento_retro.jpg')"><em></em></span></button>`).join('')}</div><div class="sh-after"></div></div>`);
  sc.body.append(box);
  function paint(){ $$('.shard', box).forEach((s, pos) => { const v = order[pos], f = $('.front', s); f.style.backgroundImage = `url('${I}specchio3_artemisia.jpg')`; f.style.backgroundSize = `${C*100}% ${R*100}%`; f.style.backgroundPosition = `${(v % C)/(C-1)*100}% ${Math.floor(v/C)/(R-1)*100}%`; s.classList.toggle('inplace', v === pos) }) }
  paint();
  $$('.shard', box).forEach(s => s.onclick = async () => {
    if (box.classList.contains('solved')) return;
    const pos = +s.dataset.pos;
    if (first === null){ first = pos; s.classList.add('picked'); sfx('click'); return }
    $$('.shard', box).forEach(x => x.classList.remove('picked'));
    if (first !== pos){ [order[first], order[pos]] = [order[pos], order[first]]; sfx('vetro'); paint() }
    first = null;
    if (order.every((v, i) => v === i)){
      box.classList.add('solved'); sfx('ok'); await wait(1200);
      sc.setIstr(S.dopo_immagine);
      for (const [i, s2] of $$('.shard', box).entries()){ $('.back em', s2).textContent = S.parole[i]; s2.classList.add('flip'); sfx('carta'); await wait(450) }
      await wait(800);
      const after = $('.sh-after', box); after.classList.add('pane', 'on');
      after.insertAdjacentHTML('beforeend', `<p class="ch-q small-f">${esc(S.notizie_istr)}</p><div class="nf-row"></div>`);
      const F3 = S.notizie_fonti.map(a => { const f = EU.fonte({ accetta: a, etichetta: 'Notizia' }); $('.nf-row', after).append(f); return f });
      const q = h(`<div class="choice"><p class="ch-q">${esc(S.notizie_domanda)}</p><div class="ch-opts">${S.notizie_opzioni.map((o, i) => `<button class="chip" data-i="${i}">${esc(o)}</button>`).join('')}</div></div>`); after.append(q);
      $$('.chip', q).forEach(c => c.onclick = async () => {
        if (!EU.fonti(F3)) return;
        if (+c.dataset.i !== S.notizie_giusta){ c.classList.add('wrong'); setTimeout(() => c.classList.remove('wrong'), 700); return toast(S.errore, 'err', 4200) }
        c.classList.add('right'); sfx('ok'); $$('.chip', q).forEach(x => x.disabled = true); await wait(900); sc.win(S.riuscito, { voce: S.parole.join(' ') });
      });
    }
  });
}

EU.Stanza({
  id: 'A', numero: T.numero, nome: T.nome, domanda: T.domanda, squadra: T.squadra, codice: T.codice,
  sfondo: I + 'identita_sala.jpg', mood: 'specchi',
  ingresso: { titolo: T.ingresso.titolo, istruzione: T.ingresso.istruzione, sfondo: I + 'identita_sala.jpg', apri: ingresso },
  stazioni: [
    { id: 's1', nome: T.specchio1.nome, sotto: T.specchio1.sotto, lettere: T.specchio1.lettere, istruzione: T.specchio1.istruzione, x: 27.5, y: 44, sfondo: I + 'specchio1_terminale.jpg', cls: 'dark', apri: specchio1 },
    { id: 's2', nome: T.specchio2.nome, sotto: T.specchio2.sotto, lettere: T.specchio2.lettere, istruzione: T.specchio2.istruzione, x: 50, y: 40, sfondo: I + 'visioni_sala.jpg', cls: 'dark', apri: specchio2 },
    { id: 's3', nome: T.specchio3.nome, sotto: T.specchio3.sotto, lettere: T.specchio3.lettere, istruzione: T.specchio3.istruzione, x: 72.5, y: 44, sfondo: I + 'specchio3_artemisia.jpg', cls: 'dark blurbg', apri: specchio3 }
  ],
  chiusura: T.chiusura
});
})();
