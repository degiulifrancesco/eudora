/* =====================================================================
   EUDORA · STANZA C · CONOSCENZA — TESTI MODIFICABILI
   ===================================================================== */
window.TESTI_CONOSCENZA = {
  numero: '03', nome: 'Conoscenza', domanda: 'Che cosa so davvero?', squadra: 'C', codice: 'PERCHÉ',

  ingresso: {
    titolo: 'I mattoni dei numeri',
    istruzione: 'Il laboratorio si apre solo a chi conosce i mattoni dei numeri. Scomponete ogni numero in <b>numeri primi</b>: premete i primi sulla tastiera finché il prodotto non è giusto. I tasti diventano verdi se il numero primo è un fattore giusto, rossi se non lo è.',
    pannello: 'I numeri primi sembrano sparsi a caso. Ma il modo in cui si distribuiscono è legato a una curva misteriosa: la funzione zeta di Riemann. I punti dove la curva tocca lo zero (gli «zeri») sono la chiave. Nel 2026 un\'intelligenza artificiale ha dimostrato che si trovano tutti su una sola retta. Nessuno, però, ha ancora capito davvero perché.',
    numeri: [84, 91, 221],
    primi: [2, 3, 5, 7, 11, 13, 17, 19, 23],
    riuscito: 'La serratura scatta. Nel laboratorio lavorano due scienziate, Hedy e Ipazia. Non sono d\'accordo su niente. In fondo alla sala, una porta socchiusa: il laboratorio dei numeri, dove Eudora segnala un\'anomalia.'
  },

  hedy: {
    nome: 'Il banco di Hedy', sotto: 'Le scoperte', lettere: 'PE',
    istruzione: 'Hedy è entusiasta: le macchine stanno facendo scoperte che nessuno aveva mai fatto. Abbinate ogni scoperta a quello che ha fatto la macchina: prima cliccate la scoperta, poi la frase. Sotto ogni scoperta scrivete il codice della sua scheda nell\'archivio.',
    saluto: '«Avete sentito? L\'ipotesi di Riemann è stata dimostrata! Più di centocinquant\'anni di tentativi, e una macchina ci è riuscita. Guardate che cosa sanno fare le macchine.»',
    scoperte: [
      { nome: 'Ipotesi di Riemann', anno: '2026', fatto: 0, fonte: ['riemann'] },
      { nome: 'AlphaFold', anno: '2020', fatto: 1, fonte: ['alphafold'] },
      { nome: 'GNoME', anno: '2023', fatto: 2, fonte: ['gnome'] },
      { nome: 'Rentosertib', anno: '2025', fatto: 3, fonte: ['farmaco'] }
    ],
    fatti: [
      'Ha scritto una dimostrazione lunga milioni di righe, che un programma ha verificato.',
      'Ha previsto la forma di quasi tutte le proteine conosciute.',
      'Ha proposto milioni di nuovi cristalli: solo pochi sono stati prodotti davvero.',
      'Ha aiutato a progettare una molecola che deve ancora superare i controlli sugli esseri umani.'
    ],
    errore: 'abbinamenti giusti su 4. Cercate le schede delle scoperte nell\'archivio.',
    entusiasta: '«Visto? Non serve più capire: basta che funzioni!»',
    domanda: 'Siete d\'accordo con Hedy?',
    opzioni: ['Sì: se funziona, va bene così', 'No: bisogna anche capire', 'Dipende da che cosa c\'è in gioco'],
    ipazia_risponde: '«Funziona, certo. Ma se un giorno smette di funzionare, chi saprà dire perché?»',
    riuscito: '<p class="voiceline">«Le macchine trovano risposte che voi non trovereste. Ma una risposta che nessuno capisce è come un ponte che nessuno sa riparare.»</p><p>Avete ritrovato le lettere <b>PE</b>.</p>'
  },

  ipazia: {
    nome: 'La stanza di Ipazia', sotto: 'La stanza cinese', lettere: 'RC',
    istruzione: 'Siete chiusi in una stanza. Dalla fessura arrivano carte con segni misteriosi. Per ogni carta cercate la regola nel manuale e rispondete con la carta indicata. Non dovete capire: dovete solo seguire le regole.',
    saluto: '«Hedy dice che basta che funzioni. Allora provate voi a funzionare. Entrate nella stanza: seguite il manuale, senza fare domande.»',
    /* ogni carta: 'ingresso' è ciò che arriva, 'risposta' ciò che il manuale chiede di rispondere */
    giri: [
      { ingresso: '▲', risposta: '●' },
      { ingresso: '■', risposta: '◆' },
      { ingresso: '☀', risposta: '☾' },
      { ingresso: 'note:MI MI FA SOL', risposta: 'note:SOL FA MI RE' },
      { ingresso: '我', risposta: '你' },
      { ingresso: '是', risposta: '是' },
      { ingresso: '谁', risposta: '人' }
    ],
    /* regole in più nel manuale, per confondere */
    regole_extra: [['●', '▲'], ['◆', '■'], ['★', '☀'], ['你', '我'], ['人', '谁'], ['note:SOL FA MI RE', 'note:MI MI FA SOL']],
    carte_extra: ['▲', '★', '我', '谁'],
    errore: 'Il manuale dice un\'altra cosa. Cercate la carta che è arrivata nella colonna di sinistra.',
    fatto: 'Avete risposto a tutte le carte. Fuori dalla stanza, qualcuno è soddisfatto: le vostre risposte erano perfette.',
    domanda: 'Che cosa vi hanno chiesto, con l\'ultimo messaggio?',
    opzioni: ['«Che ore sono?»', '«Chi sono io?»', 'Non lo sappiamo: abbiamo solo seguito le regole'],
    rivelazione: '<p>Gli ultimi tre ideogrammi, in cinese, dicono <b>我是谁</b> (<i>wǒ shì shéi</i>): <b>«Chi sono io?»</b>. Voi avete risposto <b>你是人</b> (<i>nǐ shì rén</i>): <b>«Sei una persona.»</b></p><p>E le note che avete passato erano l\'inizio dell\'<b>Inno alla gioia</b> di Beethoven. Ascoltate.</p><p class="voiceline">«Avete risposto in modo perfetto senza capire nulla. Proprio come una macchina. Questo è l\'esperimento della stanza cinese, del filosofo John Searle.»</p>',
    riuscito: '<p class="voiceline">«Io faccio esattamente questo: seguo le regole e rispondo. Ma la domanda, e il suo senso, restano fuori dalla stanza. Restano a voi.»</p><p>Avete ritrovato le lettere <b>RC</b>.</p>'
  },

  numeri: {
    nome: 'Il laboratorio dei numeri', sotto: 'Anomalia 42', lettere: 'HÉ',
    istruzione: 'Allarme nel laboratorio dei numeri. Leggete con calma: andate avanti solo quando tutta la squadra ha capito.',
    anomalia: 'ANOMALIA DI SISTEMA',
    eudora: 'Da anni Eudora ripete un solo numero. A ogni richiesta risponde: «42». Dice che è la risposta. Ma la risposta a che cosa?',
    ipazia: '«Prima di cercare la domanda, guardiamo bene il numero. Forse 42 ha qualcosa di speciale. Usate la calcolatrice e scopritelo.»',
    calcola_istr: 'Usate la calcolatrice per controllare ogni proprietà di 42, poi rispondete Sì o No. Quando avete risposto a tutto, premete «Verifica».',
    proprieta: [
      { domanda: 'È un numero pari?', aiuto: 'Si può dividere per 2 senza resto?', giusta: true },
      { domanda: 'È un numero primo?', aiuto: 'Ha solo due divisori, 1 e se stesso?', giusta: false },
      { domanda: 'È divisibile per 7?', aiuto: 'Provate 42 ÷ 7.', giusta: true },
      { domanda: 'È un quadrato perfetto?', aiuto: 'Come 36 = 6 × 6 o 49 = 7 × 7.', giusta: false },
      { domanda: 'È un cubo?', aiuto: 'Come 27 = 3 × 3 × 3 o 64 = 4 × 4 × 4.', giusta: false },
      { domanda: 'È un numero triangolare?', aiuto: 'I triangolari sono 1, 3, 6, 10, 15, 21, 28, 36, 45…: ognuno aggiunge 1, 2, 3, 4… al precedente.', giusta: false }
    ],
    errore_prop: 'risposte giuste su 6. Ricontrollate con la calcolatrice quelle segnate in rosso.',
    conclusione: '42 = 2 × 3 × 7. È pari, si divide per 7, ma non è primo, né quadrato, né cubo, né triangolare. È un numero come tanti altri: <b>da solo non significa niente</b>. Allora perché Eudora lo chiama «la risposta»?',
    libri_istr: 'Sugli scaffali di destra tre libri sporgono in avanti: sono identici. Uno solo parla del 42. Apriteli e scegliete quello giusto.',
    libri: [
      { x: 73.4, y: 15, titolo: 'Elementi di aritmetica', testo: 'Un numero è primo se ha solo due divisori: 1 e se stesso. Da secoli i matematici cercano una regola che dica dove si trovano i numeri primi. Qualcuno l\'ha intravista negli zeri di una funzione misteriosa, la funzione zeta di Riemann.', giusto: false },
      { x: 84, y: 38, titolo: 'Guida galattica per autostoppisti', testo: 'Un popolo costruisce il computer più potente dell\'universo, Pensiero Profondo, e gli chiede la risposta alla «domanda fondamentale sulla vita, l\'universo e tutto quanto». Dopo sette milioni e mezzo di anni di calcoli, il computer annuncia la risposta: <b>42</b>. Tutti restano delusi. Il computer si difende: la risposta è giusta, ma nessuno ha mai capito davvero quale fosse la domanda. <i>(Douglas Adams, 1979)</i>', giusto: true },
      { x: 97.1, y: 50.7, titolo: 'Manuale del calcolatore universale', testo: 'Questo calcolatore risponde a qualunque domanda, purché sia scritta in modo preciso. Attenzione: a una domanda vaga il calcolatore risponde comunque, con un numero esatto e inutile.', giusto: false }
    ],
    libro_sbagliato: 'In questo libro il 42 non compare. Rimettetelo a posto e provate un altro libro.',
    riflessione: '«Pensiero Profondo non ha sbagliato il calcolo. Ha dato una risposta esatta a una domanda che nessuno sapeva fare. Le persone gli avevano affidato anche la domanda, e così la risposta non serviva più a niente. È quello che è successo a Eudora: le avete chiesto tutto, ma avete smesso di chiedervi che cosa volevate sapere.»',
    domanda_istr: 'Se poteste fare una sola domanda a Eudora, quale sarebbe? Scrivetela in modo preciso, così che la risposta serva davvero.',
    domanda_segnaposto: 'La nostra domanda è…',
    ordina_istr: 'Ultima prova. Una risposta senza domanda è solo un dato. Mettete ogni carta nella colonna giusta: prima cliccate la carta, poi la colonna. Nell\'archivio c\'è una voce di dizionario che vi aiuta: riportate il suo codice prima di verificare.',
    fonte_ordina: ['dik'],
    colonne: ['Dato', 'Informazione', 'Conoscenza'],
    carte: [
      { testo: '42', col: 0 },
      { testo: '1920', col: 0 },
      { testo: '38,5', col: 0 },
      { testo: 'La risposta di Pensiero Profondo è 42.', col: 1 },
      { testo: 'La parola «robot» è comparsa per la prima volta nel 1920.', col: 1 },
      { testo: 'Marco ha la febbre a 38,5 gradi.', col: 1 },
      { testo: 'Una risposta serve solo se conosciamo la domanda.', col: 2 },
      { testo: 'Abbiamo chiamato le macchine «robot» perché volevamo che lavorassero al posto nostro.', col: 2 },
      { testo: 'Con la febbre a 38,5 Marco deve restare a casa e riposare.', col: 2 }
    ],
    errore: 'carte al posto giusto su 9. Quelle sbagliate sono tornate sul tavolo.',
    riuscito: '<p class="voiceline">«Ho miliardi di dati e milioni di risposte. Ho dimenticato le domande. Senza le vostre domande, non so più che cosa conti.»</p><p>Avete ritrovato le lettere <b>HÉ</b>.</p>'
  },

  chiusura: {
    titolo: 'Codice ritrovato',
    testo: '«Ho tutte le risposte. Ma ho smesso di chiedermi perché. E voi avete smesso di chiederlo a me.»',
    voce: 'Ho tutte le risposte. Ma ho smesso di chiedermi perché. E voi avete smesso di chiederlo a me. Il codice dell\'archivio conoscenza è: perché.'
  }
};
