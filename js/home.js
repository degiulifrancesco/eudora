/* =====================================================================
   EUDORA · HOME, PROLOGO E CENTRALE DEGLI ARCHIVI
   Non serve modificare questo file per cambiare i testi: vedi js/testi.js
   ===================================================================== */
(function(){
const T=window.EUDORA_TESTI, $=id=>document.getElementById(id), stage=$('stage');
const esc=s=>String(s??'').replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const norm=s=>String(s||'').normalize('NFD').replace(/[̀-ͯ]/g,'').toUpperCase().replace(/[^A-Z]/g,'');
const store={get(k,d){try{return JSON.parse(localStorage.getItem(k))??d}catch(e){return d}},set(k,v){try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}}};
const NP=T.prologo.length, I_DIAG=NP+1, I_TX=NP+2, I_CEN=NP+3;
let solved=store.get('eudora-centrale',{});

/* ---------------- costruzione delle immagini ---------------- */
const shots=$('shots'),SH=[];
function shot(html,cls=''){const d=document.createElement('div');d.className='shot '+cls;d.innerHTML=html;shots.append(d);SH.push(d);return d}
shot(`<div class="full" style="background-image:url('${T.apertura.immagine}')"></div>`);
T.prologo.forEach(s=>s.tipo==='pieno'
 ? shot(`<div class="full" style="background-image:url('${s.immagine}')"></div>`,s.luce)
 : shot(`<div class="blur" style="background-image:url('${s.immagine}')"></div><div class="portrait" style="background-image:url('${s.immagine}')"></div>`,s.luce));
shot(`<div class="full" style="background-image:url('${T.diagnostica.immagine}');filter:brightness(.85)"></div>`);
shot(`<div class="full" style="background-image:url('${T.trasmissione.immagine}')"></div>`);
const HX=[12,26.5,41];   // posizione orizzontale (%) dei tre ologrammi sull'acqua davanti all'albero
const treeImg=set=>T.centrale.albero+(set.length?set.join('').toLowerCase():'spento')+'.jpg';
const keys=()=>['A','B','C'].filter((k,i)=>solved[i]);
const cen=shot(`<div class="full" id="treeA" style="background-image:url('${treeImg(keys())}');transform:none"></div>
 <div class="dayer" id="treeB" style="transform:none"></div>`);

/* ---------------- costruzione delle schermate ---------------- */
const sc=$('screens'),SC=[];
function screen(html,mood){const d=document.createElement('section');d.className='screen';d.dataset.mood=mood;d.innerHTML=html;sc.append(d);SC.push(d);return d}
const A=T.apertura;
screen(`<div class="left">
 <p class="kicker">${esc(A.etichetta)}</p>
 <h1 class="wordmark">${esc(A.titolo)}</h1>
 <p class="subtitle">${esc(A.sottotitolo)}</p>
 <p class="quote">${A.frase}</p>
 <div class="actions"><button class="btn primary" id="start"><span class="node"></span>${esc(A.pulsante_inizia)}</button><button class="btn" id="direct">${esc(A.pulsante_centrale)}</button></div></div>`,'apertura');
T.prologo.forEach(s=>screen(`<div class="caption"><p class="kicker">${esc(s.etichetta)}</p><h2>${esc(s.titolo)}</h2><p class="txt">${esc(s.testo)}</p><div class="line"></div></div>`,s.luce));
const D=T.diagnostica;
screen(`<div class="diag glass" aria-live="polite"><p class="kicker">${esc(D.etichetta)}</p><h2>${esc(D.titolo)}</h2><p class="sub">${esc(D.sottotitolo)}</p>
 ${D.righe.map((r,i)=>`<div class="row${i===D.righe.length-1?' fog':''}"><div><b>${esc(r.nome)}</b><span>${esc(r.descrizione)}</span></div><em>${esc(r.stato)}</em></div>`).join('')}</div>`,'crisi');
const X=T.trasmissione;
screen(`<div class="left tx" id="tx"><p class="kicker">${esc(X.etichetta)}</p><div class="voice" id="txVoice" aria-live="polite"></div>
 <p class="brief later">${esc(X.convocazione)}</p>${X.regola?`<p class="brief later rule">${esc(X.regola)}</p>`:''}
 <div class="actions later"><button class="btn primary" id="toCen"><span class="node"></span>${esc(X.pulsante)}</button><button class="btn" id="again">Rivedi</button></div></div>`,'crisi');
const C=T.centrale;
screen(`<div class="brand"><h1 class="wordmark">${esc(C.titolo)}</h1><p class="subtitle">${esc(C.sottotitolo)}</p></div>
 <p class="hint">${esc(C.istruzione)}</p>
 ${T.stanze.map((s,i)=>`<button class="holo" style="left:${HX[i]}%" data-i="${i}" data-q="${esc(s.domanda)}" aria-label="Archivio ${esc(s.numero)}, ${esc(s.nome)}"><img class="hg-off" src="${C.ologrammi[i]}spento.png" alt=""><img class="hg-on" src="${C.ologrammi[i]}acceso.png" alt=""><img class="bs-off" src="img/02_centrale/basamento_spento.png" alt=""><img class="bs-on" src="img/02_centrale/basamento_acceso.png" alt=""></button>`).join('')}
 <div class="panels" id="panels"></div>
 <div class="scope" id="scope">${esc(C.scopo_chiuso)}</div>
 <button class="btn primary listen" id="listen" hidden><span class="node"></span>${esc(C.pulsante_ascolta)}</button>
 <button class="reset" id="reset">Azzera la centrale</button>
 <a class="reset" style="left:14cqw;text-decoration:none" href="${(window.EUDORA_IMPOSTAZIONI||{pagine:{}}).pagine.docente||'docente.html'}">Pagina del docente</a>
 <button class="back" id="back">‹ Prologo</button>`,'centrale');

/* ---------------- l'albero che si accende (sullo sfondo della centrale) ---------------- */
const cap=document.createElement('p');cap.className='treecap';stage.append(cap);
function lightTree(url,txt){
 const A=$('treeA'),B=$('treeB');B.style.backgroundImage=`url('${url}')`;B.style.transition='none';B.style.opacity=0;void B.offsetWidth;B.style.transition='opacity 3s ease';B.style.opacity=1;
 setTimeout(()=>{A.style.backgroundImage=B.style.backgroundImage;B.style.transition='none';B.style.opacity=0},3200);
 if(txt){cap.textContent=txt;cap.classList.add('on');setTimeout(()=>cap.classList.remove('on'),6000)}
}
// precarica le immagini dell'albero
['spento','a','b','c','ab','ac','bc','abc'].forEach(k=>{const im=new Image();im.src=T.centrale.albero+k+'.jpg'});

/* ---------------- navigazione ---------------- */
const DUR=[0,...T.prologo.map(s=>s.durata*1000),D.durata*1000,0,0];
let cur=0,paused=false,timer=null,t0=0,elapsed=0,typing=null;
const dots=$('dots');
for(let i=1;i<=I_DIAG;i++){const b=document.createElement('button');b.setAttribute('aria-label','Scena '+i);b.onclick=()=>go(i);dots.append(b)}
function go(n){
 n=Math.max(0,Math.min(I_CEN,n));clearTimeout(timer);cur=n;elapsed=0;
 SC.forEach((s,i)=>s.classList.toggle('on',i===n));SH.forEach((s,i)=>s.classList.toggle('on',i===n));
 stage.dataset.mood=SC[n].dataset.mood;
 stage.classList.toggle('playing',n>0&&n<=I_TX);stage.classList.toggle('attx',n===I_TX);
 $('veil').style.opacity=n===I_CEN?0:1;
 [...dots.children].forEach((d,i)=>{d.className=i+1<n?'past':i+1===n?'cur':'';d.style.setProperty('--p',0)});
 hud();
 if(n===I_DIAG)[...SC[n].querySelectorAll('.row')].forEach((r,i)=>{r.classList.remove('in');setTimeout(()=>cur===I_DIAG&&r.classList.add('in'),1100+i*1500)});
 shutUp();stopTyping();
 if(n>=1&&n<=NP)say(T.prologo[n-1].voce,'narratore',T.prologo[n-1].voce_file);
 if(n===I_DIAG)say(D.voce,'narratore',D.voce_file);
 if(n===I_TX)transmit();
 if(n===I_CEN)renderPanels();
 if(playing)tone(n);
 schedule();
}
function hud(){
 const n=cur,all=Object.keys(solved).length===T.stanze.length;
 $('hudTxt').textContent=n===I_CEN?(all?C.stato_attiva:C.stato_standby):(n>=1&&n<NP?'Eudora · rete attiva':n===NP?'Eudora · anomalia':'Eudora · orientamento perduto');
 stage.classList.toggle('alive',(n>=1&&n<NP)||(n===I_CEN&&all));
}
function schedule(){clearTimeout(timer);if(paused||!DUR[cur])return;t0=performance.now();timer=setTimeout(()=>{if(talking)waitVoice=true;else go(cur+1)},DUR[cur]-elapsed)}
(function prog(){requestAnimationFrame(prog);const d=dots.children[cur-1];if(!d||!DUR[cur])return;d.style.setProperty('--p',Math.min(1,(paused?elapsed:elapsed+performance.now()-t0)/DUR[cur]))})();
function setPause(p){if(p&&!paused){elapsed+=performance.now()-t0;clearTimeout(timer)}paused=p;if(p)pauseVoice();else resumeVoice();
 $('pauseIco').setAttribute('d',p?'M8 5v14l11-7z':'M9 6v12M15 6v12');$('pause').setAttribute('aria-label',p?'Riprendi':'Pausa');if(!p)schedule()}

/* ---------------- trasmissione: testo che si scrive ---------------- */
function stopTyping(){clearTimeout(typing);$('tx').classList.remove('done')}
function transmit(){
 const box=$('txVoice');box.innerHTML='';let p=0,i=0;
 if(voiceOn)setTimeout(()=>cur===I_TX&&say(X.paragrafi.join(' ').replace(/<[^>]+>/g,'').replace(/[«»]/g,'').replace(/ō/g,'o'),'eudora',X.voce_file),800);
 const car=document.createElement('span');car.className='caret';
 function para(){if(cur!==I_TX)return;if(p>=X.paragrafi.length){car.remove();$('tx').classList.add('done');return}
  const el=document.createElement('p'),txt=document.createTextNode('');el.append(txt,car);box.append(el);i=0;const s=X.paragrafi[p].replace(/<[^>]+>/g,'');
  (function step(){if(cur!==I_TX)return;if(paused){typing=setTimeout(step,200);return}
   txt.data=s.slice(0,++i);const c=s[i-1];
   if(i<s.length)typing=setTimeout(step,c==='.'?560:c===','?240:38+Math.random()*30);
   else{el.innerHTML=X.paragrafi[p];el.append(car);p++;typing=setTimeout(para,900)}})()}
 typing=setTimeout(para,600);
}

/* ---------------- centrale ---------------- */
function renderPanels(){
 const box=$('panels');box.innerHTML='';const lock='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><rect x="5" y="11" width="14" height="9" rx="1.5"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/></svg>';
 T.stanze.forEach((s,i)=>{const ok=!!solved[i],p=document.createElement('div');p.className='panel'+(ok?' done':'');p.style.left=HX[i]+'%';
  p.innerHTML=`<button class="head" aria-label="Apri l'archivio ${esc(s.nome)}"><span class="num">${esc(s.numero)}</span><span class="sep"></span><span class="name">${esc(s.nome)}</span></button>
   <form class="slot"><input aria-label="Codice dell'archivio ${esc(s.nome)}" placeholder="${'_ '.repeat(norm(s.codice).length).trim()}" maxlength="10" autocomplete="off" spellcheck="false"><button type="submit" class="go" aria-label="Verifica il codice">${lock}</button></form>
   <div class="word">${esc(s.codice)}</div>`;
  p.querySelector('.head').onclick=()=>openRoom(i);
  // il codice si controlla da solo appena è completo (anche senza premere Invio)
  const inp=p.querySelector('input');inp.addEventListener('input',()=>{if(norm(inp.value).length>=norm(s.codice).length)p.querySelector('form').requestSubmit()});
  p.querySelector('form').onsubmit=e=>{e.preventDefault();const v=norm(e.target.elements[0].value);
   if(v&&v===norm(s.codice)){solved[i]=true;store.set('eudora-centrale',solved);if(playing)tone(9);renderPanels();
    const all=Object.keys(solved).length===T.stanze.length;
    lightTree(treeImg(keys()),all?'Tutti e tre i rami sono accesi. Eudora vi sta chiamando.':'Archivio «'+s.nome+'» riattivato: un ramo di Eudora si riaccende.')}
   else{p.classList.remove('err');void p.offsetWidth;p.classList.add('err');setTimeout(()=>{e.target.elements[0].value='';e.target.elements[0].focus()},700)}};
  box.append(p);document.querySelector(`.holo[data-i="${i}"]`).classList.toggle('on',ok)});
 const n=Object.keys(solved).length,all=n===T.stanze.length;
 $('scope').textContent=all?C.scopo_pronto:C.scopo_chiuso;$('scope').hidden=false;
 $('listen').hidden=!all;if(all)$('scope').hidden=true;
 hud();
}
function openRoom(i){const s=T.stanze[i],m=$('modal');
 $('mKicker').textContent=`Archivio ${s.numero} · Squadra ${s.squadra}`;$('mTitle').textContent=s.nome;$('mQ').textContent='«'+s.domanda+'»';$('mDesc').textContent=s.descrizione;
 const a=$('mEnter');if(s.url){a.href=s.url;a.removeAttribute('aria-disabled');a.style.opacity=1}else{a.removeAttribute('href');a.setAttribute('aria-disabled','true');a.style.opacity=.45;a.title='Stanza in costruzione'}
 m.classList.add('on');$('mClose').focus()}
$('mClose').onclick=()=>$('modal').classList.remove('on');
$('modal').onclick=e=>{if(e.target.id==='modal')$('modal').classList.remove('on')};
SC[I_CEN].querySelectorAll('.holo').forEach(b=>b.onclick=()=>openRoom(+b.dataset.i));
$('listen').onclick=()=>{if(!C.url_corale){$('scope').hidden=false;$('scope').textContent='Pagina corale in costruzione';return}
 shutUp();lightTree('img/02_centrale/albero_acceso.jpg','');document.querySelector('.screen.on')&&document.querySelector('.screen.on').classList.add('fadeout');
 if(playing)[392,493.9,587.3,784].forEach((f,i)=>chime(f,ac.currentTime+.3+i*.3,3.5,.05));
 setTimeout(()=>location.href=C.url_corale,4200)};
let arm=false;$('reset').onclick=()=>{if(!arm){arm=true;$('reset').textContent='Confermi? Clicca di nuovo';setTimeout(()=>{arm=false;$('reset').textContent='Azzera la centrale'},3000);return}
 solved={};store.set('eudora-centrale',solved);arm=false;lightTree(treeImg([]),'');$('reset').textContent='Azzera la centrale';renderPanels()};

/* ---------------- voce ---------------- */
let voiceOn=false,talking=false,waitVoice=false,clip=null;const synth=window.speechSynthesis;
const itV=()=>synth?synth.getVoices().filter(x=>/^it/i.test(x.lang)):[];
function pick(kind){const v=itV();if(!v.length)return null;
 const f=v.filter(x=>/elsa|isabella|alice|federica|paola|google|female/i.test(x.name)),m=v.filter(x=>/diego|cosimo|luca|giuseppe|male/i.test(x.name));
 const IMP=window.EUDORA_IMPOSTAZIONI||{};if(IMP.voce_preferita){const p=v.find(x=>x.name.toLowerCase().includes(IMP.voce_preferita.toLowerCase()));if(p)return p}
 const L=IMP.voce_locale===false?v:(v.filter(x=>x.localService).length?v.filter(x=>x.localService):v),fl=L.filter(x=>/elsa|isabella|alice|federica|paola|female/i.test(x.name)),ml=L.filter(x=>/diego|cosimo|luca|giuseppe|male/i.test(x.name));
 const eu=fl[0]||L[0];return kind==='eudora'?eu:(ml[0]||L.find(x=>x!==eu)||L[0])}
function finished(){talking=false;if(waitVoice&&!paused){waitVoice=false;setTimeout(()=>go(cur+1),900)}}
function say(text,kind,file){
 if(!voiceOn||!text)return;const scene=cur;talking=true;waitVoice=false;
 if(file){clip=new Audio(file);clip.onended=clip.onerror=()=>{if(cur===scene)finished()};clip.play().catch(()=>{talking=false});return}
 if(!synth){talking=false;return}
 const parts=[];let acc='';(text.match(/[^.:!?;]+[.:!?;]*/g)||[]).map(x=>x.trim()).filter(Boolean).forEach(p=>{if(acc&&(acc+' '+p).length>210){parts.push(acc);acc=p}else acc=acc?acc+' '+p:p});if(acc)parts.push(acc);
 parts.forEach((p,k)=>{const u=new SpeechSynthesisUtterance(p);u.lang='it-IT';const v=pick(kind);if(v)u.voice=v;
  if(kind==='eudora'){u.rate=T.audio.voce_eudora_velocita;u.pitch=T.audio.voce_eudora_tono}else{u.rate=T.audio.voce_narratore_velocita;u.pitch=1}
  if(k===parts.length-1)u.onend=u.onerror=()=>{if(cur===scene)finished()};synth.speak(u)});
}
function shutUp(){talking=false;waitVoice=false;if(synth)synth.cancel();if(clip){clip.pause();clip=null}}
function pauseVoice(){if(clip)clip.pause();else if(synth&&synth.speaking)synth.pause()}
function resumeVoice(){if(clip)clip.play().catch(()=>{});else if(synth)synth.resume();if(waitVoice&&!talking)finished()}
function setVoice(on){voiceOn=on;$('voiceBtn').setAttribute('aria-pressed',String(on));$('voiceOff').style.display=on?'none':'';
 if(on){if(synth){synth.cancel();synth.speak(new SpeechSynthesisUtterance(''))}}else shutUp()}
$('voiceBtn').onclick=()=>{setVoice(!voiceOn);if(voiceOn&&cur>=1&&cur<=NP)say(T.prologo[cur-1].voce,'narratore');if(voiceOn&&cur===I_DIAG)say(D.voce,'narratore')};
if(synth){synth.getVoices();synth.onvoiceschanged=()=>synth.getVoices()}

/* ---------------- musica (Web Audio, nessun file) ---------------- */
let ac,master,pad=[],playing=false,echo,amb=null;
function initAudio(){ac=new (window.AudioContext||window.webkitAudioContext)();master=ac.createGain();master.gain.value=0;master.connect(ac.destination);
 echo=ac.createDelay();const fb=ac.createGain();echo.delayTime.value=.41;fb.gain.value=.3;echo.connect(fb);fb.connect(echo);fb.connect(master);
 const lp=ac.createBiquadFilter();lp.type='lowpass';lp.frequency.value=900;lp.connect(master);
 if(window.EudoraAmbiente){amb=EudoraAmbiente(ac,master);amb.set(ambState())}
 else for(const [hz,vol,p] of [[110,.05,-.3],[164.8,.026,.4],[220,.016,-.5],[277.2,.01,.3]]){const o=ac.createOscillator(),g=ac.createGain(),s=ac.createStereoPanner(),l=ac.createOscillator(),lg=ac.createGain();
  o.type='triangle';o.frequency.value=hz;g.gain.value=vol;s.pan.value=p;l.frequency.value=.03+Math.random()*.05;lg.gain.value=vol*.8;l.connect(lg);lg.connect(g.gain);l.start();o.connect(g);g.connect(s);s.connect(lp);o.start();pad.push(o)}}
function chime(hz,at,len,peak,end=hz){const o=ac.createOscillator(),g=ac.createGain();o.frequency.setValueAtTime(hz,at);o.frequency.exponentialRampToValueAtTime(end,at+len*.7);
 g.gain.setValueAtTime(0,at);g.gain.linearRampToValueAtTime(peak,at+.02);g.gain.exponentialRampToValueAtTime(.00001,at+len);o.connect(g);g.connect(echo);g.connect(master);o.start(at);o.stop(at+len+.05)}
/* stato della musica di fondo: il mondo di prima è vivo, Eudora spenta; ogni codice la risveglia */
function ambState(){const n=Object.keys(solved).length;if(cur>=1&&cur<NP)return 'viva';if(cur>=I_CEN)return ['spenta','risveglio1','risveglio2','viva'][n];return 'spenta'}
function tone(n){if(amb)amb.set(ambState());const t=ac.currentTime,warm=n>=1&&n<NP;pad.forEach((o,i)=>o.detune.setTargetAtTime(warm?0:(i%2?-38:27),t,1.2));
 if(warm)[293.66,369.99,440,554.37].forEach((f,i)=>chime(f,t+.2+i*.22,3,.045));
 else if(n===NP)[440,415,392,349].forEach((f,i)=>chime(f,t+.2+i*.5,2.6,.04,f*.97));
 else if(n===I_DIAG)for(let k=0;k<4;k++)chime(1320,t+1+k*1.5,.18,.03,1250);
 else if(n===I_TX)chime(196,t+.1,5,.05,190);
 else if(n===9)[440,554.37,659.26].forEach((f,i)=>chime(f,t+i*.18,2.4,.05))}
$('sound').onclick=async()=>{if(!ac)initAudio();await ac.resume();playing=!playing;master.gain.setTargetAtTime(playing?.8:0,ac.currentTime,playing?.4:.08);if(playing)tone(cur);
 $('sound').setAttribute('aria-pressed',String(playing));$('soundWave').setAttribute('d',playing?'M15 8a6 6 0 0 1 0 8m3-11a10 10 0 0 1 0 14':'m16 9 5 6m0-6-5 6')};

/* ---------------- comandi ---------------- */
$('start').onclick=()=>{if(!playing)$('sound').click();if(!voiceOn)setVoice(true);go(1)};
$('direct').onclick=()=>go(I_CEN);$('toCen').onclick=()=>go(I_CEN);$('again').onclick=()=>go(1);$('back').onclick=()=>go(0);
$('next').onclick=()=>go(cur+1);$('prev').onclick=()=>go(cur-1);$('pause').onclick=()=>setPause(!paused);$('skip').onclick=()=>go(I_TX);
/* «Salta la voce»: ferma la voce; nella trasmissione mostra subito tutto il testo; nel prologo passa alla scena seguente */
$('skipVoice').onclick=()=>{shutUp();if(cur===I_TX){clearTimeout(typing);const box=$('txVoice');box.innerHTML=X.paragrafi.map(p=>`<p>${p}</p>`).join('');$('tx').classList.add('done')}else if(cur>0&&cur<I_TX)go(cur+1)};
document.addEventListener('keydown',e=>{if(e.target.closest('input'))return;
 if(e.key==='Escape')$('modal').classList.remove('on');
 else if(cur>0&&cur<I_TX&&(e.key==='ArrowRight'||e.key==='PageDown')){e.preventDefault();go(cur+1)}
 else if(cur>0&&cur<=I_TX&&(e.key==='ArrowLeft'||e.key==='PageUp')){e.preventDefault();go(cur-1)}
 else if(e.key===' '&&cur>0&&cur<I_TX){e.preventDefault();setPause(!paused)}});
$('full').onclick=async()=>{try{if(document.fullscreenElement)await document.exitFullscreen();else await document.documentElement.requestFullscreen()}catch(e){}};

/* ================= RADICI DI LUCE (canvas) =================
   Coordinate in pixel delle immagini originali (1672 × 941).
   Nelle scene notturne gli impulsi si spengono a metà strada;
   nella centrale ogni archivio riattivato ricollega la sua radice. */
const cv=$('fx'),ctx=cv.getContext('2d'),W=1672,H=941;
let seed=11;const rnd=()=>((seed=Math.imul(seed^seed>>>15,2246822507)^Math.imul(seed^seed>>>13,3266489909),(seed>>>0)/4294967296));
function spr(c){const s=document.createElement('canvas');s.width=s.height=64;const g=s.getContext('2d'),r=g.createRadialGradient(32,32,0,32,32,32);
 r.addColorStop(0,'rgba(255,250,235,1)');r.addColorStop(.2,`rgba(${c},.75)`);r.addColorStop(.55,`rgba(${c},.15)`);r.addColorStop(1,`rgba(${c},0)`);g.fillStyle=r;g.fillRect(0,0,64,64);return s}
const GOLD=spr('255,196,110'),RED=spr('255,140,110');
function curve(o,t,bend){const dx=t[0]-o[0],dy=t[1]-o[1];return{o,t,c1:[o[0]+dx*.25+bend[0],o[1]+dy*.25+bend[1]],c2:[o[0]+dx*.75+bend[2],o[1]+dy*.75+bend[3]],brk:.35+rnd()*.3,sp:.1+rnd()*.08,ph:rnd(),h:rnd()}}
const bp=(a,u)=>{const v=1-u;return[0,1].map(k=>v*v*v*a.o[k]+3*v*v*u*a.c1[k]+3*v*u*u*a.c2[k]+u*u*u*a.t[k])};
// pilastro con persone (diagnostica e trasmissione)
const PB=[1150,567],ROOTS=[];for(let i=0;i<22;i++){const ang=Math.PI*(.04+rnd()*.92),r=200+rnd()*420;ROOTS.push(curve(PB,[PB[0]+Math.cos(ang)*r*1.7*(rnd()<.5?-1:1),PB[1]+Math.sin(ang)*r*.45],[(rnd()-.5)*60,10+rnd()*20,(rnd()-.5)*80,(rnd()-.5)*30]))}
// centrale: radici verso i tre basamenti
const CB=[1150,567],PED=HX.map(x=>[x*16.72,722]);
const ARCH=PED.map((p,i)=>curve(CB,p,[i===1?0:(p[0]-CB[0])*.15,60,i===1?0:(p[0]-CB[0])*.1,-40]));
const CDEC=[];for(let i=0;i<14;i++){const ang=Math.PI*(.05+rnd()*.9),r=180+rnd()*380;CDEC.push(curve(CB,[CB[0]+Math.cos(ang)*r*1.8*(rnd()<.5?-1:1),CB[1]+Math.sin(ang)*r*.4],[(rnd()-.5)*60,10,(rnd()-.5)*60,0]))}
let scale=1,last=-100;
function resize(){const r=stage.getBoundingClientRect(),d=Math.min(2,devicePixelRatio||1);cv.width=Math.round(r.width*d);cv.height=Math.round(r.height*d);scale=cv.width/W}
new ResizeObserver(resize).observe(stage);resize();
function glow(x,y,r,a,s=GOLD){if(a<.004)return;ctx.globalAlpha=Math.min(1,a);ctx.drawImage(s,x-r,y-r,2*r,2*r)}
function line(a,f,t,alpha,dash){ctx.globalAlpha=1;ctx.strokeStyle=`rgba(255,200,120,${alpha})`;ctx.setLineDash(dash||[]);ctx.beginPath();for(let u=f;u<=t+.001;u+=.025){const[x,y]=bp(a,Math.min(u,t));u===f?ctx.moveTo(x,y):ctx.lineTo(x,y)}ctx.stroke();ctx.setLineDash([])}
function pulses(a,ok,t,energy,big){const u=(t*a.sp+a.ph)%1,end=ok?1:a.brk;
 if(u<=end)for(let i=0;i<6;i++){const uu=u-i*.012;if(uu<0)break;const[x,y]=bp(a,uu);glow(x,y,i?5:big||10,(i?.22:.8)*energy*(1-i/6)*(ok?1:Math.max(0,1-(u/end)**6)))}
 if(!ok&&u>end*.85&&u<=end)glow(...bp(a,end),9,.6*(1-u/end)*8,RED);
 if(ok){const arr=Math.max(0,1-Math.abs(u-1)*10);glow(a.t[0],a.t[1],big?30:8,(.1+.6*arr)*energy)}}
function draw(ms){requestAnimationFrame(draw);if(ms-last<33)return;last=ms;const t=ms/1000;
 ctx.setTransform(1,0,0,1,0,0);ctx.clearRect(0,0,cv.width,cv.height);ctx.setTransform(scale,0,0,scale,0,0);ctx.lineCap='round';
 const night=cur===I_DIAG||cur===I_TX,flick=Math.random()<.08?.3:1;
 if(night){ctx.globalCompositeOperation='source-over';ctx.lineWidth=.9;ROOTS.forEach(a=>{line(a,0,a.brk,.2);line(a,a.brk+.12,1,.07,[2,8])});
  ctx.globalCompositeOperation='lighter';ROOTS.forEach(a=>pulses(a,false,t,.7*flick));
  for(let i=0;i<3;i++){const u=(t*.12+i/3)%1;glow(1150,560-u*330,10,.4*flick*Math.sin(Math.PI*u))}}
 else if(cur===I_CEN){const all=Object.keys(solved).length===3;
  ctx.globalCompositeOperation='source-over';ctx.lineWidth=.9;
  CDEC.forEach(a=>all?line(a,0,1,.22):(line(a,0,a.brk,.16),line(a,a.brk+.12,1,.06,[2,8])));
  ctx.lineWidth=2;ARCH.forEach((a,i)=>solved[i]?line(a,0,1,.55):(line(a,0,a.brk,.4),line(a,a.brk+.12,1,.18,[3,8])));
  ctx.globalCompositeOperation='lighter';
  CDEC.forEach(a=>pulses(a,all,t,all?.9:.5*flick));ARCH.forEach((a,i)=>pulses(a,!!solved[i],t*1.4,1,18));
  glow(CB[0],CB[1]-10,60,(.25+.1*Math.sin(t*2))*(.5+Object.keys(solved).length*.2));
  // ologrammi: tremolio e particelle che salgono dai basamenti (ripreso dalla pagina delle missioni)
  PED.forEach(([x],j)=>{const on=!!solved[j],z=t+j*3.47,fl=.48+.22*Math.sin(z*7.7)+.13*Math.sin(z*18.8)+.11*Math.sin(z*27.3),k=on?1:.35*fl;
   glow(x,722,40+12*Math.sin(t*2+j),(.35+.2*Math.sin(t*2+j))*k);glow(x,620,130,(on?.12:.05)*(1-fl*.6));
   for(let q=0;q<(on?17:7);q++){const pp=(t*.22+q*.618+j*.3)%1;glow(x+Math.sin(q*37+j)*pp*110,715-pp*230,2.5+q%4,.5*Math.sin(Math.PI*pp)*k)}});
  // cerchi sull'acqua
  ctx.globalCompositeOperation='source-over';
  [[420,700],[880,640],[1350,720],[1560,640]].forEach(([x,y],j)=>{const u=(t*.3+j*.33)%1;ctx.globalAlpha=1;ctx.lineWidth=1.3;ctx.strokeStyle=`rgba(255,222,170,${.3*Math.sin(Math.PI*u)})`;ctx.beginPath();ctx.ellipse(x,y,6+u*80,1+u*12,0,0,Math.PI*2);ctx.stroke()});
  // uccelli in volo
  for(let j=0;j<5;j++){const u=(t*.06+.2)%1,x=960+u*560-j*20,y=250-35*Math.sin(Math.PI*u)+j*6+Math.sin(t*1.6+j)*5,w=7+Math.sin(j)*2,h=Math.sin(t*10+j*.7)*4;
   ctx.globalAlpha=Math.min(1,u*7,(1-u)*7)*.7;ctx.strokeStyle='#1c2633';ctx.lineWidth=1.6;ctx.beginPath();ctx.moveTo(x-w,y-h);ctx.quadraticCurveTo(x-w*.4,y-3,x,y);ctx.quadraticCurveTo(x+w*.4,y-3,x+w,y-h);ctx.stroke()}}
 ctx.globalAlpha=1;ctx.globalCompositeOperation='source-over'}
requestAnimationFrame(draw);

go(location.hash==='#centrale'?I_CEN:0);
window.addEventListener('hashchange',()=>{if(location.hash==='#centrale')go(I_CEN)});
})();
