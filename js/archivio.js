/* EUDORA · logica dell'archivio dei documenti (i testi sono in testi_archivio.js) */
(function(){
const { $, $$, h, esc, sfx } = EU, D = window.EUDORA_ARCHIVIO, stage = $('#stage');
EU.setStage(stage); EU.setMood('archivio'); EU.initFx(stage); EU.toolbar(stage); EU.fx.dust(.12);
const TIPI = { programma:['Programma di sala','testo'], ritaglio:['Giornale','testo'], scheda:['Scheda','testo'], dizionario:['Dizionario','testo'], museo:['Museo','museo'],
  post:['Social','rete'], forum:['Forum','rete'], film:['Film','film'], foto:['Fotografia','immagine'], registro:['Registro di Eudora','registro'], mito:['Racconto e libro','testo'], legge:['Legge','legge'] };
const TPL = t => t === 'legge' ? 'scheda' : t;
const DARK = ['film','museo','registro'];
const q = new URLSearchParams(location.search);
let fS = q.get('stanza') || '', fT = '', ord = 'asc', open = []; const revealed = new Set();
if (q.get('scheda')){ const b = $('#back'); b.href = '#'; b.lastElementChild.textContent = 'Chiudi l\'archivio e torna al gioco'; b.onclick = e => { e.preventDefault(); window.close(); setTimeout(() => EU.toast('Chiudete questa scheda del browser per tornare al gioco.'), 300) } }
else if (q.get('da')){ const b = $('#back'); b.href = q.get('da'); b.lastElementChild.textContent = 'Torna alla stanza' }
$$('#fStanza .chip').forEach(c => c.classList.toggle('sel', c.dataset.v === fS));

const tipiUsati = [...new Set(D.map(d => d.tipo))];
$('#fTipo').innerHTML = `<button class="chip sel" data-v="">Tutti</button>` + tipiUsati.map(t => `<button class="chip" data-v="${t}"><img src="img/03_archivio/icona_${TIPI[t][1]}.png" alt="">${TIPI[t][0]}</button>`).join('');
function group(sel, cb){ $$(sel + ' .chip').forEach(c => c.onclick = () => { sfx('click'); $$(sel + ' .chip').forEach(x => x.classList.remove('sel')); c.classList.add('sel'); cb(c.dataset.v); render() }) }
group('#fStanza', v => fS = v); group('#fTipo', v => fT = v); group('#fOrd', v => ord = v);
$('#q').oninput = render;

function plain(s){ return String(s).replace(/<[^>]+>/g, ' ').normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase() }
function render(){
  // ricerca per parole: «legge» trova anche «leggi», «robot» anche «robotica»
  const toks = plain($('#q').value.trim()).split(/\s+/).filter(Boolean).map(t => t.length >= 5 ? t.replace(/[aeiou]$/, '') : t);
  const L = D.filter(d => { const txt = plain(d.titolo + ' ' + d.testo + ' ' + d.fonte + ' ' + d.data + ' ' + d.anno + ' ' + TIPI[d.tipo][0] + ' ' + (d.anche || []).join(' '));
    return (!fS || d.stanze.includes(fS)) && (!fT || d.tipo === fT || (d.anche || []).includes(fT)) && toks.every(t => txt.includes(t)) })
    .sort((a, b) => ord === 'asc' ? a.anno - b.anno : b.anno - a.anno);
  $('#count').textContent = L.length + (L.length === 1 ? ' documento' : ' documenti');
  const box = $('#docs'); box.innerHTML = '';
  L.forEach((d, i) => {
    const c = h(`<button class="doccard t-${d.tipo}" style="animation-delay:${i*25}ms"><img src="img/03_archivio/icona_${TIPI[d.tipo][1]}.png" alt=""><span class="dc-t">${esc(d.titolo)}</span><span class="dc-d">${esc(d.data)}</span><span class="dc-k">${TIPI[d.tipo][0]}</span></button>`);
    c.onclick = () => openDoc(d); c.onmouseenter = () => sfx('hover'); box.append(c);
  });
  if (!L.length) box.innerHTML = '<p class="empty">Nessun documento. Provate a togliere qualche filtro.</p>';
}
function sheet(d){
  return `<article class="sheet tpl-${TPL(d.tipo)} ${DARK.includes(d.tipo) ? 'darkdoc' : ''}" style="background-image:url('img/03_archivio/doc_${TPL(d.tipo)}.png')">
    <p class="s-k">${TIPI[d.tipo][0]} · ${esc(d.data)}</p><h3>${esc(d.titolo)}</h3>
    ${d.immagine ? `<img class="s-img" src="${d.immagine}" alt="">` : ''}
    <div class="s-t">${d.testo}</div><p class="s-f">Fonte: ${esc(d.fonte)}</p>
    <div class="s-seal" aria-live="polite"><span>Codice di questa fonte</span><b>${esc(d.codice)}</b><i>Memorizzatelo e riportatelo nel gioco</i></div>
    <button class="s-x" aria-label="Chiudi questo documento">×</button></article>`;
}
function openDoc(d){
  sfx('carta');
  if (open.find(x => x.id === d.id)) return;
  if (open.length >= 2) open.shift();
  open.push(d); drawSheets(); $('#reader').classList.add('on');
}
function drawSheets(){
  const sh = $('#sheets'); $('#rMore').hidden = open.length >= 2; sh.className = 'sheets n' + open.length; sh.innerHTML = open.map(sheet).join('');
  // il codice compare dopo 2 secondi, con un suono e un lampo: intanto si comincia a leggere
  $$('.sheet', sh).forEach(a => { if (a.dataset.shown) return; const id = open[[...sh.children].indexOf(a)].id;
    if (revealed.has(id)) { $('.s-seal', a).classList.add('on'); return }
    setTimeout(() => { const seal = $('.s-seal', a); if (!seal || !document.body.contains(seal)) return; seal.classList.add('on'); revealed.add(id); EU.sfx('sblocca'); seal.scrollIntoView({ behavior: 'smooth', block: 'end' });
      const r = seal.getBoundingClientRect(), s = stage.getBoundingClientRect(); EU.burst((r.left + r.width/2 - s.left)/s.width*100, (r.top + r.height/2 - s.top)/s.height*100, 45) }, 2000) });
  $$('.s-x', sh).forEach((b, i) => b.onclick = () => { sfx('carta'); open.splice(i, 1); if (!open.length) $('#reader').classList.remove('on'); else drawSheets() });
}
$('#rMore').onclick = () => { sfx('click'); $('#reader').classList.remove('on'); EU.toast('Scegliete il documento da mettere accanto.') };
$('#rClose').onclick = () => { sfx('click'); open = []; $('#reader').classList.remove('on') };
document.addEventListener('keydown', e => { if (e.key === 'Escape') $('#rClose').click() });
render();
})();
