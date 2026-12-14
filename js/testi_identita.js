/* =====================================================================
   EUDORA · STANZA A · IDENTITÀ — TESTI MODIFICABILI
   Per le regole di scrittura vedi le note all'inizio di testi.js
   ===================================================================== */
window.TESTI_IDENTITA = {
  numero: '01', nome: 'Identità', domanda: 'Chi sono io?', squadra: 'A', codice: 'SEGNO',

  ingresso: {
    titolo: 'Tre nascite',
    istruzione: 'La porta della sala degli specchi è bloccata. Alzate le tre leve <b>nell\'ordine in cui sono avvenuti i fatti</b>, dal più antico al più recente. Sotto ogni leva scrivete il <b>codice del documento</b> dell\'archivio che riporta la data. Poi premete «Apri la porta».',
    leve: [ /* l'ordine qui è quello in cui compaiono sul pannello; "ordine" è la posizione giusta */
      { testo: 'Nasce il nome «intelligenza artificiale»', ordine: 2, fonte: ['dartmouth'] },
      { testo: 'Nasce Artemisia, pittrice del mondo di Eudora', ordine: 3, fonte: ['reg_artemisia'] },
      { testo: 'Nasce la parola «robot»', ordine: 1, fonte: ['rur', 'robota'] }
    ],
    errore: 'Le leve ricadono. L\'ordine non è giusto: controllate le date nell\'archivio.',
    riuscito: 'La porta si apre. Davanti a voi, tre specchi incrinati. Ognuno custodisce un pezzo della memoria di Eudora: da dove vengono le macchine, che cosa abbiamo immaginato, che cosa è accaduto davvero.'
  },

  specchio1: {
    nome: 'Primo specchio', sotto: 'Le parole', lettere: 'SE',
    istruzione: 'Lo specchio mostra immagini antiche, ma le frasi sono incomplete. Scegliete la parola giusta per ogni frase e accanto scrivete il codice del documento dell\'archivio che lo dimostra. Poi premete «Verifica». Attenzione alle fonti false.',
    frasi: [
      { prima: 'Nel 1920 lo scrittore ceco Karel Čapek porta in scena esseri artificiali che lavorano al posto degli uomini e li chiama', dopo: '.', opzioni: ['androidi','robot','automi'], giusta: 1, fonte: ['rur','robota'] },
      { prima: 'La parola viene dal ceco <i>robota</i>, che significa', dopo: '.', opzioni: ['macchina','lavoro forzato','intelligenza'], giusta: 1, fonte: ['robota'] },
      { prima: 'Nel 1950 il matematico Alan Turing si chiede: «Le macchine possono', dopo: '?»', opzioni: ['ribellarsi','parlare','pensare'], giusta: 2, fonte: ['turing'] },
      { prima: 'Nel 1956, a Dartmouth, un gruppo di scienziati dà un nome a questo sogno:', dopo: '.', opzioni: ['robotica','intelligenza artificiale','informatica'], giusta: 1, fonte: ['dartmouth'] }
    ],
    errore: 'Alcune parole non sono giuste: lo specchio resta incrinato. Avete controllato chi ha scritto i documenti che avete usato?',
    riuscito: '<p class="voiceline">«All\'inizio mi avete immaginata come una serva: <i>robota</i>, lavoro forzato. Qualcuno che fatica al posto vostro. Poi vi siete chiesti se potevo pensare.»</p><p>Lo specchio si ricompone. Avete ritrovato le lettere <b>SE</b>.</p>'
  },

  specchio2: {
    nome: 'Secondo specchio', sotto: 'Le visioni', lettere: 'G',
    istruzione: 'Sei visioni del futuro, immaginate dal cinema e dai libri. Collegate ognuna al nodo giusto: prima cliccate una visione, poi un nodo. Su ogni carta scrivete il codice della scheda del film che trovate nell\'archivio. Poi premete «Verifica».',
    nodi: [
      { nome: 'Avverato', spiegazione: 'oggi è già realtà', colore: 'oro' },
      { nome: 'Immaginato', spiegazione: 'finora solo fantasia', colore: 'viola' },
      { nome: 'Futuro possibile', spiegazione: 'non ancora, ma ci stiamo avvicinando', colore: 'azzurro' }
    ],
    /* fotogramma: se mettete nella cartella img/04_identita/fotogrammi un file con quel nome
       (per esempio un fotogramma del film), comparirà al posto dell'illustrazione */
    visioni: [
      { titolo: 'Il computer che parla', opera: '2001: Odissea nello spazio, 1968', immagine: 'img/04_identita/visione_01_dialogo.jpg', fotogramma: 'img/04_identita/fotogrammi/visione_01.jpg', nodo: 0, fonte: ['film_2001'] },
      { titolo: 'La città che osserva', opera: '1984, romanzo del 1949', immagine: 'img/04_identita/visione_02_sorveglianza.jpg', fotogramma: 'img/04_identita/fotogrammi/visione_02.jpg', nodo: 0, fonte: ['film_1984'] },
      { titolo: 'Le macchine si ribellano', opera: 'Terminator, 1984', immagine: 'img/04_identita/visione_03_ribellione.jpg', fotogramma: 'img/04_identita/fotogrammi/visione_03.jpg', nodo: 1, fonte: ['film_terminator'] },
      { titolo: 'Il viaggio nel tempo', opera: 'Ritorno al futuro, 1985', immagine: 'img/04_identita/visione_04_tempo.jpg', fotogramma: 'img/04_identita/fotogrammi/visione_04.jpg', nodo: 1, fonte: ['film_ritorno'] },
      { titolo: 'Il robot che si prende cura', opera: 'L\'uomo bicentenario, 1999', immagine: 'img/04_identita/visione_05_cura.jpg', fotogramma: 'img/04_identita/fotogrammi/visione_05.jpg', nodo: 2, fonte: ['film_bicentenario'] },
      { titolo: 'Gli umani che non fanno più nulla', opera: 'WALL·E, 2008', immagine: 'img/04_identita/visione_06_delega.jpg', fotogramma: 'img/04_identita/fotogrammi/visione_06.jpg', nodo: 2, fonte: ['film_walle'] }
    ],
    manca: 'Collegate tutte e sei le visioni prima di verificare.',
    errore: 'collegamenti giusti su 6. I cavi sbagliati si sono staccati: riprovate.',
    riuscito: '<p class="voiceline">«Avete sognato macchine che parlano, che osservano, che curano. Avete temuto che si ribellassero. Ma nessuno aveva immaginato che sareste stati voi a smettere di fare le cose.»</p><p>Avete ritrovato la lettera <b>G</b>.</p>'
  },

  specchio3: {
    nome: 'Terzo specchio', sotto: 'Artemisia', lettere: 'NO',
    istruzione: 'Questo specchio è andato in pezzi. Ricomponete l\'immagine: cliccate due frammenti per scambiarli di posto.',
    chi: '<p><b>Chi è Artemisia?</b> Artemisia <b>non è mai esistita</b>: è un personaggio inventato, una pittrice che vive nel mondo di Eudora, tra il 2054 e il 2072. La sua storia è nel registro di Eudora, nell\'archivio.</p><p>Le notizie che troverete dopo, invece, sono <b>vere</b>: sono successe tra il 2018 e il 2023. Il racconto di Artemisia immagina dove potrebbero portare.</p>',
    parole: ['Le', 'mie', 'opere', 'sono', 'perfette,', 'ma', 'non', 'portano', 'più', 'il', 'mio', 'segno.'],   /* 12 parole, una per frammento */
    dopo_immagine: 'L\'immagine è ricomposta. Sul retro dei frammenti c\'è una frase: è di Artemisia.',
    notizie_domanda: 'Nell\'archivio ci sono tre notizie vere: un ritratto venduto all\'asta nel 2018, un concorso d\'arte vinto nel 2022, un premio di fotografia rifiutato nel 2023. Che cosa hanno in comune con la storia di Artemisia?',
    notizie_opzioni: [
      'Le macchine hanno smesso di creare immagini',
      'Opere fatte da una macchina sono state premiate o vendute come opere d\'arte',
      'Gli artisti hanno vietato l\'uso dei computer'
    ],
    notizie_giusta: 1,
    notizie_fonti: [['belamy'], ['colorado'], ['eldagsen']],   /* un codice per ciascuna delle tre notizie */
    notizie_istr: 'Prima riportate i codici delle tre notizie vere (2018, 2022, 2023), poi rispondete.',
    errore: 'Rileggete le tre notizie nell\'archivio: che cosa è successo, in tutti e tre i casi?',
    riuscito: '<p class="voiceline">«Le mie opere sono perfette, ma non portano più il mio segno.»</p><p>Artemisia ha lasciato fare tutto al braccio robotico. Le opere erano più belle e più veloci. Ma non erano più sue. Avete ritrovato le lettere <b>NO</b>.</p>'
  },

  chiusura: {
    titolo: 'Codice ritrovato',
    testo: '«Ti ho creato per sollevarmi dalla fatica. Poi ti ho chiesto di pensare per me. E poi?»',
    voce: 'Ti ho creato per sollevarmi dalla fatica. Poi ti ho chiesto di pensare per me. E poi? Il codice dell\'archivio identità è: segno.'
  }
};
