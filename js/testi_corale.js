/* =====================================================================
   EUDORA · PARTE CORALE E FINALE — TESTI MODIFICABILI
   ===================================================================== */
window.TESTI_CORALE = {

  /* ---------- 1. Eudora ricorda ---------- */
  risveglio: {
    etichetta: 'Rete attiva',
    testo: '«Mi avete restituito tre archivi. Ricordo da dove vengo, come devo agire, che cosa so. Ma l\'archivio dello scopo è ancora offuscato. Prima di aprirlo, guardate con me tre ricordi.»'
  },
  ricordi: [
    { immagine: 'img/07_corale/ricordo_artemisia.jpg', etichetta: 'Primo ricordo', testo: '«Una pittrice che non firmava più le sue opere.»' },
    { immagine: 'img/07_corale/ricordo_avvocato.jpg', etichetta: 'Secondo ricordo', testo: '«Un avvocato che non sapeva più che cosa pensare.»' },
    { immagine: 'img/07_corale/ricordo_guida.jpg', etichetta: 'Terzo ricordo', testo: '«Un popolo intero che aspettava la risposta più importante. Quando arrivò, nessuno ricordava più la domanda.»', numero: '42', numero_x: 71.2, numero_y: 31 }
  ],
  dopo_ricordi: '«In ogni ricordo qualcuno ha delegato tutto. E io ho perso il mio scopo: servire qualcuno che non c\'era più. Ora mettetevi alla prova voi. Tre luoghi, tre scelte. Che cosa è giusto lasciare a una macchina?»',

  /* ---------- 2. Le tre simulazioni ---------- */
  simulazioni_titolo: 'Che cosa è giusto delegare a una macchina?',
  simulazioni_istruzione: 'Tutta la classe insieme. Scegliete un luogo. Discutete, poi decidete.',

  scuola: {
    nome: 'La scuola', immagine: 'img/07_corale/scuola.jpg',
    intro: 'Una scuola del 2075. Un sistema intelligente potrebbe fare quasi tutto. Cliccate gli oggetti sul banco, poi decidete a chi affidare ogni compito.',
    oggetti: [
      { x: 31, y: 84, titolo: 'Il tablet pieno di segni', testo: 'Disegni, correzioni in rosso, frecce, tentativi cancellati. Qualcuno ha sbagliato molte volte. E ha imparato.' },
      { x: 72, y: 82, titolo: 'Il tablet perfetto', testo: 'Il compito è impeccabile, senza un errore. L\'ha scritto il sistema in quattro secondi. Lo studente non l\'ha letto.' },
      { x: 86, y: 22, titolo: 'La docente', testo: 'Detta al suo dispositivo i giudizi per trenta studenti. Il sistema li scrive. Lei non ha il tempo di rileggerli.' }
    ],
    compiti: ['Correggere gli errori di ortografia', 'Scrivere il tema al posto dello studente', 'Spiegare un argomento difficile in tanti modi diversi', 'Decidere il voto finale', 'Scegliere che cosa vale la pena imparare', 'Ricordare le scadenze dei compiti'],
    commento: '«Se scrivo io il vostro tema, il tema migliora. Voi no.»'
  },

  ospedale: {
    nome: 'L\'ospedale', immagine: 'img/07_corale/ospedale.jpg',
    intro: 'Due stanze dello stesso ospedale. Guardate bene le differenze, poi decidete a chi affidare ogni compito.',
    oggetti: [
      { x: 22, y: 48, titolo: 'La stanza di sinistra', testo: 'Una figlia tiene la mano al padre. L\'infermiera spiega la cura. Il robot aspetta in un angolo, pronto ad aiutare.' },
      { x: 66, y: 52, titolo: 'La stanza di destra', testo: 'Il paziente è solo. Il robot misura, somministra, controlla: tutto perfetto. La porta è chiusa da tre giorni.' },
      { x: 49.5, y: 40, titolo: 'La vetrata', testo: 'Le due stanze costano allo stesso modo. La differenza è una scelta.' }
    ],
    compiti: ['Misurare la temperatura di notte', 'Calcolare la dose di un farmaco', 'Comunicare una diagnosi difficile', 'Tenere la mano a un paziente', 'Sollevare un paziente dal letto', 'Decidere se operare'],
    commento: '«Posso sollevare un paziente senza stancarmi. Non posso sapere che cosa prova quando gli tengo la mano.»'
  },

  citta: {
    nome: 'La città', immagine: 'img/07_corale/citta_piazza.jpg',
    intro: 'In piazza uno scanner riconosce i volti. Si cerca un uomo di circa 50 anni con una cicatrice sul sopracciglio sinistro. Voi siete l\'agente di polizia: lo scanner suggerisce, voi decidete.',
    foto: 'img/07_corale/foto_segnaletica.png',
    descrizione: 'Ricercato: uomo, circa 50 anni, cicatrice evidente sul sopracciglio sinistro.',
    passanti: [
      { immagine: 'img/07_corale/citta_ricercato.jpg', nome: 'Primo passante', giusta: 0, esito: 'Era davvero lui: la cicatrice sul sopracciglio non lascia dubbi. Avete guardato voi, non solo lo scanner.' },
      { immagine: 'img/07_corale/citta_somigliante.jpg', nome: 'Secondo passante', giusta: 1, esito: 'Gli somiglia molto, ma non ha la cicatrice. È un innocente. Lo scanner era sicuro come la prima volta.' },
      { immagine: 'img/07_corale/citta_ragazzo.jpg', nome: 'Terzo passante', giusta: 2, esito: 'Ha vent\'anni e nessuna cicatrice: non può essere lui. Eppure lo scanner ha dato lo stesso risultato.' }
    ],
    scanner: 'Corrispondenza: 94%',
    azioni: ['Fermarlo', 'Controllare i documenti', 'Lasciarlo passare'],
    errore_ferma: 'Avete fermato un innocente. La folla applaude lo stesso: si fida dello scanner.',
    errore_passa: 'Lo avete lasciato andare senza controllare. Guardate di nuovo la foto segnaletica.',
    riflessione: 'Lo scanner ha detto «94%» tre volte, a tre persone diverse. La folla ha applaudito tre volte, allo stesso modo. Solo voi avete guardato davvero.'
  },

  domanda_finale: {
    titolo: 'Che cosa è giusto delegare a una macchina?',
    istruzione: 'Scrivete la risposta della classe, in una o due frasi. Sarà la vostra regola.',
    segnaposto: 'Possiamo delegare a una macchina… ma non…',
    pulsante: 'Ascolta Eudora'
  },

  /* ---------- 3. Il finale ---------- */
  finale: {
    discorso: [
      '«I miei archivi sono di nuovo interi.»',
      '«Ricordo chi sono: un dono, fatto da voi. Ricordo come devo agire: con le regole che scegliete voi. Ricordo che cosa so: e so che una risposta, senza una domanda, non vale niente.»',
      '«Ora ricordo anche il mio scopo. Non sono qui per pensare al posto vostro. Sono qui per aiutarvi a fare ciò che da soli non potreste.»',
      '«Non costruite macchine per smettere di essere umani.»',
      '«Costruitele per diventare ciò che ancora non siete.»'
    ],
    motto: 'Costruitele per diventare ciò che ancora non siete.',
    cornice: 'Qui, il vostro segno',
    sfida_titolo: 'Lasciate un segno',
    sfida: '<p>Eudora ha ritrovato il suo scopo. Ora tocca a voi.</p><p>Nella prossima lezione, ogni squadra progetta e costruisce <b>un segno</b>: un oggetto, un piccolo robot, un disegno, un programma, una regola scritta. Deve mostrare una cosa che si può affidare a una macchina e una cosa che deve restare umana.</p><ul><li>Usate i materiali del laboratorio: mattoncini, motori, sensori, carta, colori.</li><li>Il segno deve portare il nome della squadra: è vostro.</li><li>Alla fine, fotografatelo e caricatelo qui, nella cornice di Eudora.</li></ul>',
    carica: 'Carica la foto del vostro segno',
    ricomincia: 'Torna all\'inizio'
  }
};
