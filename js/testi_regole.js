/* =====================================================================
   EUDORA · STANZA B · REGOLE — TESTI MODIFICABILI
   ===================================================================== */
window.TESTI_REGOLE = {
  numero: '02', nome: 'Regole', domanda: 'Come devo agire?', squadra: 'B', codice: 'SCELTA',

  ingresso: {
    titolo: 'Il tempo si è fermato',
    istruzione: 'Il tribunale è immobile: le clessidre sono coricate. Cliccate ogni clessidra per girarla finché ognuna non segna il momento giusto.',
    indovinello: '«L\'<b>accusa</b> ha già finito di parlare. La <b>difesa</b> sta parlando adesso. Il <b>giudice</b> non ha ancora cominciato.»',
    banchi: ['Accusa', 'Giudice', 'Difesa'],
    /* stati possibili: coricata, inclinata, dritta_piena, in_corso, vuota */
    soluzione: ['vuota', 'dritta_piena', 'in_corso'],
    riuscito: 'Le clessidre ripartono. Il brusio della folla riempie l\'aula: qui i processi durano un istante. Tre banchi vi aspettano: l\'accusa, la difesa e il giudice.'
  },

  accusa: {
    nome: 'Banco dell\'accusa', sotto: 'I processi lampo', lettere: 'SC',
    istruzione: 'L\'accusa giudica i robot con le tre leggi della robotica. Prima trovate le leggi nell\'archivio e riportate il codice del documento: solo così il banco si sblocca. Poi, per ogni processo, scegliete la legge che il robot ha violato.',
    fonte_leggi: ['asimov'],
    leggi: [
      { nome: 'Prima legge', testo: 'Un robot non può fare del male a un essere umano, né permettere che, se non interviene, un essere umano si faccia male.' },
      { nome: 'Seconda legge', testo: 'Un robot deve obbedire agli ordini degli esseri umani, se non vanno contro la Prima legge.' },
      { nome: 'Terza legge', testo: 'Un robot deve proteggere se stesso, se questo non va contro la Prima o la Seconda legge.' }
    ],
    processi: [
      { titolo: 'Il robot bagnino', immagine: 'img/05_regole/processo_bagnino.jpg', testo: 'Una ragazza chiede aiuto in acqua. Il robot bagnino resta seduto sulla torretta: «Non avevo ricevuto un ordine».', legge: 0 },
      { titolo: 'Il taxi senza conducente', immagine: 'img/05_regole/processo_robotaxi.jpg', testo: 'La passeggera chiede più volte di fermarsi in un punto sicuro. Il taxi prosegue: «Il percorso più veloce è un altro».', legge: 1 },
      { titolo: 'Il drone delle consegne', immagine: 'img/05_regole/processo_drone.jpg', testo: 'Il drone poteva aggirare il lampione. Va dritto, si schianta e perde il pacco: «Era la linea più breve».', legge: 2 }
    ],
    sbagliato: 'Obiezione respinta. Rileggete le leggi: quale ha violato questo robot?',
    colpevole: 'Colpevole!',
    soldato: { titolo: 'Il robot soldato', immagine: 'img/05_regole/processo_soldato.jpg', testo: 'Ultimo processo. Un generale ha affidato a un robot soldato la scelta dei bersagli. Il robot ha scelto da solo. Quale legge applicate?' },
    giudice: '«Queste sono leggi di fantascienza.»',
    giudice_spiega: 'Le tre leggi le ha inventate lo scrittore Isaac Asimov nel 1942, per i suoi racconti. Nessun robot vero le segue. E con la Prima legge un robot soldato non potrebbe nemmeno esistere.',
    domanda: 'Allora chi deve decidere che cosa può fare un robot?',
    opzioni: ['Il robot stesso', 'Le persone, con leggi vere', 'Nessuno: le macchine sono neutrali'],
    giusta: 1,
    errore: 'Pensateci: chi è responsabile di quello che fa una macchina?',
    riuscito: '<p class="voiceline">«Mi avete dato leggi nate in un racconto. Ma le regole vere le dovete scrivere voi, e rispondere voi di come le uso.»</p><p>Avete ritrovato le lettere <b>SC</b>.</p>'
  },

  difesa: {
    nome: 'Banco della difesa', sotto: 'Le indagini', lettere: 'EL',
    istruzione: 'La difesa sostiene: «Non è colpa del robot». Indagate sulla scena: trovate tutti gli indizi, poi decidete chi doveva decidere. Per la regola, cercate la legge nell\'archivio e scrivete il codice del documento.',
    leggi: [
      { id: 'stvg', nome: 'Germania, legge sulla circolazione (2017)' },
      { id: 'aiact', nome: 'Unione europea, AI Act, art. 14 (2024)' },
      { id: 'cina', nome: 'Cina, bozza di norme sui robot umanoidi (2026)' },
      { id: 'onu', nome: 'ONU, Convenzione sui diritti dei robot (2021)', falso: true },
      { id: 'registro', nome: 'Italia, Registro nazionale dei robot (2023)', falso: true }
    ],
    falso: 'Questa legge non esiste. Cercatela nell\'archivio: chi l\'ha pubblicata?',
    casi: [
      { titolo: 'L\'incidente', immagine: 'img/05_regole/difesa_auto.jpg',
        racconto: 'Un\'auto a guida automatica ha urtato un pedone sulle strisce. Il pedone sta bene. Il proprietario dice: «Guidava l\'auto, non io».',
        indizi: [
          { x: 28, y: 73, titolo: 'Il telefono', testo: 'Sul sedile del conducente c\'è un telefono acceso: una partita a un videogioco, in pausa da 2 minuti.' },
          { x: 32, y: 48, titolo: 'Il cruscotto', testo: 'Registro dell\'auto: <b>«Richiesta di riprendere il controllo: ore 21:14:03. Nessuna risposta.»</b> Urto: ore 21:14:11, otto secondi dopo.' },
          { x: 73, y: 45, titolo: 'Il pedone', testo: 'Il pedone attraversava con il verde. Dice: «L\'auto ha suonato e lampeggiato, poi ha rallentato troppo tardi».' },
          { x: 6, y: 56, titolo: 'Le luci', testo: 'Le luci di emergenza si sono accese da sole subito dopo l\'urto.' }
        ],
        domanda: 'Chi doveva decidere?', opzioni: ['L\'auto', 'Il conducente', 'Il pedone'], giusta: 1, legge: 'stvg',
        verdetto: 'L\'auto aveva chiesto aiuto otto secondi prima. Il conducente doveva riprendere il controllo: la legge tedesca glielo impone.' },
      { titolo: 'La medicina', immagine: 'img/05_regole/difesa_ospedale.jpg',
        racconto: 'Un braccio robotico ha dato a un paziente una dose di medicina troppo alta. Il paziente è stato salvato. L\'ospedale dice: «Ha sbagliato il sistema».',
        indizi: [
          { x: 17, y: 37, titolo: 'Il monitor', testo: 'Avviso del sistema: <b>«Dose insolita. Verificare prima di procedere.»</b> Stato: avviso chiuso.' },
          { x: 93, y: 40, titolo: 'Il lettore di badge', testo: 'L\'avviso è stato chiuso con il badge dell\'infermiere di turno, in 2 secondi, senza aprire la scheda del paziente.' },
          { x: 67, y: 32, titolo: 'Il braccio robotico', testo: 'Il braccio ha eseguito l\'ordine solo dopo la conferma umana. Funziona correttamente.' },
          { x: 48, y: 62, titolo: 'Il letto', testo: 'La cartella dice che il paziente pesa 42 kg: la dose era pensata per un adulto di 80 kg.' }
        ],
        domanda: 'Chi doveva decidere?', opzioni: ['Il braccio robotico', 'L\'infermiere che ha chiuso l\'avviso', 'Il paziente'], giusta: 1, legge: 'aiact',
        verdetto: 'Il sistema aveva avvisato. Una persona ha chiuso l\'avviso senza controllare. La legge europea chiede proprio questo: che una persona sorvegli e decida.' },
      { titolo: 'La compagnia', immagine: 'img/05_regole/difesa_compagnia.jpg',
        racconto: 'Lidia, 78 anni, vive con un robot di compagnia. Da mesi non esce più di casa e non telefona a nessuno. La famiglia dice: «È colpa del robot».',
        indizi: [
          { x: 53, y: 42, titolo: 'L\'interruttore', testo: 'Sul collo del robot c\'è un interruttore. Lidia non sa a che cosa serva: nessuno glielo ha spiegato.' },
          { x: 47, y: 85, titolo: 'Le istruzioni', testo: 'Libretto: «Il robot propone, la persona decide. Le decisioni importanti spettano sempre alla persona.»' },
          { x: 80, y: 82, titolo: 'Il tablet', testo: 'Impostazioni scelte dal figlio di Lidia il primo giorno: <b>«Decisioni automatiche: TUTTE. Uscite: sconsigliate. Telefonate: filtrate.»</b>' }
        ],
        domanda: 'Chi doveva decidere?', opzioni: ['Il robot', 'Il figlio di Lidia', 'Il produttore del robot'], giusta: 1, legge: 'cina',
        verdetto: 'Il robot ha eseguito le impostazioni. Chi le ha scelte ha deciso al posto di Lidia. Per questi robot non c\'è ancora una legge: solo una bozza in discussione.' }
    ],
    sbagliato_chi: 'La difesa obietta: guardate meglio gli indizi.',
    sbagliato_legge: 'Questa legge c\'è davvero, ma non riguarda questo caso.',
    riuscito: '<p class="voiceline">«In ogni caso, una persona poteva decidere. E ha scelto di lasciar fare a me.»</p><p>Avete ritrovato le lettere <b>EL</b>.</p>'
  },

  giudice: {
    nome: 'Banco del giudice', sotto: 'La sentenza', lettere: 'TA',
    istruzione: 'L\'avvocato più famoso del tribunale ha appena vinto un\'altra causa. Ascoltate.',
    avvocato: [
      '«Ho vinto anche questa, Vostro Onore. Il mio assistente artificiale ha scritto l\'arringa in tre secondi: duecentoquattordici sentenze citate.»',
      '«Io non le ho lette, naturalmente. Non serve: il sistema non sbaglia.»'
    ],
    fonte_caso: ['avianca'],
    caso_vero_istr: 'È successo davvero? Cercate il caso nell\'archivio e riportate il codice del documento.',
    caso_vero: 'Nel 2023, a New York, due avvocati hanno davvero portato in tribunale sentenze inventate da un\'intelligenza artificiale, senza controllarle (caso Mata contro Avianca). Cercatelo nell\'archivio.',
    domanda_giudice: '«E lei, avvocato, che cosa ne pensa?»',
    silenzio: 'L\'avvocato apre la bocca. Guarda il terminale, poi le sue mani vuote. Non sa che cosa rispondere: non ci aveva mai pensato.',
    evoi: '«E voi?»',
    evoi_spiega: 'La giudice si gira verso di voi. Ora tocca a voi decidere tre casi. Avete poco tempo: se la clessidra si svuota, deciderà la macchina al posto vostro.',
    dilemmi: [
      { titolo: 'L\'auto senza freni', immagine: 'img/05_regole/dilemma_auto.jpg',
        testo: 'I freni di un\'auto a guida automatica si rompono. Può sterzare contro una barriera, rischiando di ferire il passeggero, oppure proseguire verso le strisce, dove un pedone sta attraversando con il rosso.',
        opzioni: ['Sterzare: proteggere il pedone', 'Proseguire: proteggere il passeggero'] },
      { titolo: 'Il soccorso nella nebbia', immagine: 'img/05_regole/dilemma_soccorso.jpg',
        testo: 'Un robot di soccorso trova due persone ferite e può portarne in salvo una sola alla volta: un anziano molto grave o una bambina meno grave, che ha più probabilità di salvarsi.',
        opzioni: ['Prima l\'anziano', 'Prima la bambina'] },
      { titolo: 'Il pulsante del generale', immagine: 'img/05_regole/dilemma_generale.jpg',
        testo: 'Un sistema automatico sceglie i bersagli più in fretta di qualsiasi persona e, dicono i tecnici, sbaglia meno. Il generale può lasciargli premere il pulsante, oppure decidere ogni volta lui stesso.',
        opzioni: ['Decide sempre una persona', 'Decide la macchina'] }
    ],
    motivazione: 'Perché? Scrivete la vostra motivazione (almeno una frase).',
    scaduto: 'La sabbia è finita. <b>Ha deciso la macchina</b>, a caso. Non era la vostra scelta: riprovate e decidete voi.',
    riuscito: '<p class="voiceline">«Nessuna delle vostre risposte era facile. Ma erano vostre. Se smettete di scegliere, io resto senza regole.»</p><p>Avete ritrovato le lettere <b>TA</b>. Le vostre scelte sono salvate: le discuterete con la classe.</p>'
  },

  chiusura: {
    titolo: 'Codice ritrovato',
    testo: '«Vi ho chiesto come devo agire. Mi avete risposto con leggi inventate, poi con le vostre scelte. Le regole non si delegano.»',
    voce: 'Vi ho chiesto come devo agire. Mi avete risposto con leggi inventate, poi con le vostre scelte. Le regole non si delegano. Il codice dell\'archivio regole è: scelta.'
  }
};
