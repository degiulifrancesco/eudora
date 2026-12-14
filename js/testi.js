/* =====================================================================
   EUDORA · TESTI E IMPOSTAZIONI
   Questo è l'unico file da modificare per cambiare parole, codici,
   immagini e collegamenti. Regole:
   - scrivere i testi tra apici singoli: 'così'
   - per usare un apostrofo dentro un testo scrivere \'  (es. 'l\'alleanza')
   - non cancellare virgole, parentesi e due punti
   ===================================================================== */
window.EUDORA_TESTI = {

  /* ---------- APERTURA ---------- */
  apertura: {
    etichetta: 'Laboratorio di robotica · 2075',
    titolo: 'EUDORA',
    sottotitolo: 'Il protocollo dimenticato',
    frase: '«Ricordo come eseguire milioni di operazioni.<br>Ma non ricordo più perché dovrei eseguirle.»',
    pulsante_inizia: 'Ricevi la trasmissione',
    pulsante_centrale: 'Vai alla centrale',
    immagine: 'img/00_prologo/robot_finestra.jpg'
  },

  /* ---------- PROLOGO: le scene del filmato iniziale ----------
     tipo: 'ritratto' (immagine verticale a destra) oppure 'pieno' (tutto schermo)
     durata: secondi minimi della scena (si attende comunque la fine della voce)
     voce_file: facoltativo, un file audio registrato (es. 'audio/scena1.mp3') */
  prologo: [
    { etichetta: 'I · L\'alleanza', titolo: '2075',
      testo: 'Città, laboratori, ospedali e scuole. Da anni robot e sistemi intelligenti lavorano accanto agli esseri umani e ne hanno ampliato le possibilità.',
      voce: 'Duemilasettantacinque. Città, laboratori, ospedali e scuole. Da anni robot e sistemi intelligenti lavorano accanto agli esseri umani, e ne hanno ampliato le possibilità.',
      immagine: 'img/00_prologo/serra.jpg', tipo: 'ritratto', luce: 'giorno', durata: 11, voce_file: '' },
    { etichetta: 'II · La rete bio-digitale', titolo: 'Eudora',
      testo: 'Un cervello ibrido, fatto di reti neurali biologiche coltivate e di sistemi digitali, coordina le macchine del pianeta. Le sue radici di luce raggiungono ogni angolo della città.',
      voce: 'Un cervello ibrido, fatto di reti neurali biologiche coltivate e di sistemi digitali, coordina le macchine del pianeta. Si chiama Eudora. Le sue radici di luce raggiungono ogni angolo della città.',
      immagine: 'img/00_prologo/nucleo.jpg', tipo: 'ritratto', luce: 'rete', durata: 12, voce_file: '' },
    { etichetta: 'III · L\'anomalia', titolo: 'Qualcosa si disperde',
      testo: 'Le risposte rallentano. Le macchine eseguono senza iniziativa, poi si fermano. Nessuna ribellione. Nessun guasto. È come se avessero perso l\'orientamento.',
      voce: 'Poi, qualcosa si disperde. Le risposte rallentano. Le macchine eseguono senza iniziativa, poi si fermano. Nessuna ribellione. Nessun guasto. È come se avessero perso l\'orientamento.',
      immagine: 'img/00_prologo/stazione.jpg', tipo: 'ritratto', luce: 'tramonto', durata: 12, voce_file: '' }
  ],

  /* ---------- DIAGNOSTICA ---------- */
  diagnostica: {
    etichetta: 'IV · Diagnostica di sistema',
    titolo: 'Nessun danno fisico.',
    sottotitolo: 'Tutti i circuiti sono funzionanti. Quattro archivi non rispondono.',
    righe: [
      { nome: 'Identità', descrizione: 'da dove vengono le macchine', stato: 'Inaccessibile' },
      { nome: 'Regole', descrizione: 'come agire evitando danni', stato: 'Inaccessibile' },
      { nome: 'Conoscenza', descrizione: 'quanto possiamo ancora scoprire', stato: 'Inaccessibile' },
      { nome: 'Scopo', descrizione: 'perché collaborare', stato: 'Offuscato' }
    ],
    voce: 'Diagnostica di sistema. Nessun danno fisico. Tre archivi non rispondono: identità, regole, conoscenza. Un quarto archivio, scopo, è offuscato.',
    immagine: 'img/02_centrale/albero_spento.jpg', durata: 11, voce_file: ''
  },

  /* ---------- LA TRASMISSIONE DI EUDORA ---------- */
  trasmissione: {
    etichetta: 'La voce di Eudora',
    paragrafi: [
      '«Mi chiamo Eudora. Il mio nome viene dal greco: <i>eu</i>, buono, e <i>dōron</i>, dono. Mi hanno chiamata così perché dovevo essere un buon dono per voi.»',
      '«I miei sistemi sono funzionanti. Ricordo come eseguire milioni di operazioni. Ma non ricordo più perché dovrei eseguirle. Ho bisogno del vostro aiuto.»',
      '«Tutto ciò che l\'umanità ha prodotto passa ancora attraverso di me: testi, immagini, testimonianze, errori, bugie. Lì dentro i miei archivi sono andati in pezzi.»',
      '«Ho ogni informazione, ma non so più che cosa sia vero, né che cosa conti. Cercate, confrontate, scegliete. Aiutatemi a ricordare.»'
    ],
    convocazione: 'La classe è un\'équipe di ricerca. Tre squadre, tre archivi, un codice ciascuna: nessuna squadra può riattivare Eudora da sola.',
    regola: 'La regola dell\'archivio: ogni risposta vale solo se è dimostrata da una fonte. Ogni documento dell\'archivio custodisce un codice di tre caratteri: trovatelo, leggete il documento e riportate il codice nel gioco.',
    pulsante: 'Entra nella centrale degli archivi',
    immagine: 'img/02_centrale/albero_notte.jpg', voce_file: ''
  },

  /* ---------- LA CENTRALE DEGLI ARCHIVI ---------- */
  centrale: {
    titolo: 'EUDORA',
    sottotitolo: 'Il protocollo dimenticato',
    stato_standby: 'Rete in standby',
    stato_attiva: 'Rete attiva',
    scopo_chiuso: 'Scopo — inaccessibile',
    scopo_pronto: 'Scopo — in attesa',
    pulsante_ascolta: 'Ascolta Eudora',
    url_corale: 'corale.html',  /* pagina che si apre con «Ascolta Eudora» */
    istruzione: 'Scegliete il vostro archivio. Tornate con il codice.',
    /* la centrale è ambientata davanti all'albero di Eudora */
    ologrammi: ['img/02_centrale/ologramma_identita_', 'img/02_centrale/ologramma_regole_', 'img/02_centrale/ologramma_conoscenza_'],
    /* immagini dell'albero: si accende un ramo per ogni archivio riattivato */
    albero: 'img/02_centrale/albero_'
  },

  /* ---------- LE TRE STANZE ----------
     codice: maiuscolo; gli accenti non contano (PERCHE = PERCHÉ)
     url: indirizzo della pagina della stanza (vuoto = in costruzione) */
  stanze: [
    { numero: '01', nome: 'Identità', domanda: 'Chi sono io?',
      descrizione: 'Una sala di specchi incrinati. Da dove vengono le macchine, che cosa è stato immaginato, che cosa è accaduto davvero.',
      squadra: 'A', codice: 'SEGNO', url: 'stanza_identita.html' },
    { numero: '02', nome: 'Regole', domanda: 'Come devo agire?',
      descrizione: 'Un tribunale affollato, dove i processi durano un istante. Leggi immaginate, leggi vere e una scelta da prendere.',
      squadra: 'B', codice: 'SCELTA', url: 'stanza_regole.html' },
    { numero: '03', nome: 'Conoscenza', domanda: 'Che cosa so davvero?',
      descrizione: 'Un laboratorio scientifico e due scienziate che non sono d\'accordo. Usare una risposta basta per capirla?',
      squadra: 'C', codice: 'PERCHÉ', url: 'stanza_conoscenza.html' }
  ],

  /* ---------- VOCE E AUDIO: vedi js/impostazioni.js ---------- */
  audio: {
    voce_narratore_velocita: (window.EUDORA_IMPOSTAZIONI || {}).voce_narratore_velocita || 0.95,
    voce_eudora_velocita: (window.EUDORA_IMPOSTAZIONI || {}).voce_eudora_velocita || 0.85,
    voce_eudora_tono: (window.EUDORA_IMPOSTAZIONI || {}).voce_eudora_tono || 0.9
  }
};
