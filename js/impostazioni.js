/* =====================================================================
   EUDORA · IMPOSTAZIONI GENERALI (valgono per tutte le pagine)
   Si possono cambiare i valori dopo i due punti.
   ===================================================================== */
window.EUDORA_IMPOSTAZIONI = {

  /* ---- voce sintetica ---- */
  voce_narratore_velocita: 0.95,   // 1 = normale
  voce_eudora_velocita: 0.85,
  voce_eudora_tono: 0.9,           // 1 = normale, più basso = più grave
  voce_preferita: '',              // parte del nome di una voce italiana, es. 'Elsa' o 'Google'. Vuoto = scelta automatica
  voce_locale: true,               // true = preferisce le voci installate sul computer (non si interrompono senza rete)

  /* ---- suoni ---- */
  volume_musica: 0.7,              // da 0 a 1
  volume_effetti: 0.9,

  /* ---- tempi di gioco ---- */
  secondi_dilemma: 60,             // tempo per ogni dilemma della stanza Regole
  minuti_stanza: 40,               // durata indicativa di una stanza (mostrata nel cronometro)
  mostra_cronometro: true,
  secondi_lettura_messaggi: 5,     // dopo uno sblocco, il pulsante per andare avanti si attiva dopo questi secondi (0 = subito)

  /* ---- indirizzi delle pagine ---- */
  pagine: {
    home: 'index.html',
    archivio: 'archivio.html',
    identita: 'stanza_identita.html',
    regole: 'stanza_regole.html',
    conoscenza: 'stanza_conoscenza.html',
    corale: 'corale.html',
    finale: 'finale.html',
    docente: 'docente.html'
  }
};
