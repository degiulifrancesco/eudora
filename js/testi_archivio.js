/* =====================================================================
   EUDORA · ARCHIVIO DEI DOCUMENTI
   Ogni documento è un blocco tra parentesi graffe { }.
   - stanze: 'A' Identità, 'B' Regole, 'C' Conoscenza (anche più di una)
   - tipo: programma, ritaglio, scheda, dizionario, museo, post, forum,
           film, foto, registro, mito, legge
   - anno: serve per ordinare; data: come appare scritto
   - codice: tre caratteri da riportare negli enigmi per dimostrare la fonte
   - falso: true per le fonti inattendibili (non viene mostrato ai ragazzi:
            serve al docente, che lo vede nella pagina docente)
   Per aggiungere un documento copiate un blocco e cambiate i testi.
   ===================================================================== */
window.EUDORA_ARCHIVIO = [

/* ------------------------- IDENTITÀ ------------------------- */
{ id:'rur', codice:'D2J', immagine:'img/04_identita/specchio1_robot.jpg', stanze:['A'], tipo:'programma', anno:1921, data:'Praga, 25 gennaio 1921',
  titolo:'R.U.R. – Rossum\'s Universal Robots',
  fonte:'Programma di sala del Teatro Nazionale di Praga',
  testo:'Dramma in tre atti di <b>Karel Čapek</b>, scritto e pubblicato nel <b>1920</b>.<br><br>In una fabbrica si producono esseri artificiali che lavorano al posto degli esseri umani. L\'autore li chiama <b>robot</b>. Alla fine i robot, stanchi di servire, si ribellano.<br><br>È la prima volta che la parola «robot» compare in un\'opera.' },

{ id:'robota', codice:'H5E', stanze:['A'], tipo:'dizionario', anno:1920, data:'voce di dizionario',
  titolo:'robot',
  fonte:'Dizionario etimologico della lingua italiana',
  testo:'<b>robot</b> s. m. inv. — Dal ceco <i>robota</i>, «lavoro forzato, servitù della gleba».<br><br>La parola fu suggerita a Karel Čapek dal fratello, il pittore <b>Josef Čapek</b>, per il dramma <i>R.U.R.</i> (1920).<br><br>In origine, dunque, il robot è un <b>lavoratore costretto</b>: qualcuno che fatica al posto di un altro.' },

{ id:'forum_asimov', codice:'D3V', stanze:['A'], tipo:'forum', anno:2071, data:'forum «Tutto sui robot», 2071', falso:true,
  titolo:'Chi ha inventato la parola robot???',
  fonte:'Utente: robofan_99 · nessuna fonte citata',
  testo:'Ragazzi è semplicissimo, la parola ROBOT l\'ha inventata <b>Isaac Asimov nel 1950</b> nel libro Io, robot!!! Prima nessuno la usava. Fidatevi, l\'ho letto da qualche parte 😎<br><br><span class="mini">12 risposte · 340 «mi piace»</span>' },

{ id:'turing', codice:'P2A', immagine:'img/04_identita/specchio1_terminale.jpg', stanze:['A','C'], tipo:'scheda', anno:1950, data:'1950',
  titolo:'Alan Turing: «Le macchine possono pensare?»',
  fonte:'Scheda della biblioteca universitaria',
  testo:'Nel <b>1950</b> il matematico inglese <b>Alan Turing</b> pubblica l\'articolo <i>Computing Machinery and Intelligence</i>. Comincia con una domanda: <b>«Le macchine possono pensare?»</b><br><br>Per rispondere propone il «gioco dell\'imitazione»: se una persona, parlando per iscritto con una macchina, non riesce a capire che è una macchina, allora possiamo dire che la macchina «pensa»?' },

{ id:'dartmouth', codice:'C5H', immagine:'img/04_identita/specchio1_terminale.jpg', stanze:['A'], tipo:'ritaglio', anno:1956, data:'Hanover (USA), estate 1956',
  titolo:'A Dartmouth nasce un nome: «intelligenza artificiale»',
  fonte:'Ritaglio di giornale, archivio storico',
  testo:'Nell\'estate del <b>1956</b> un gruppo di scienziati si riunisce al Dartmouth College per studiare macchine capaci di imparare e di ragionare.<br><br>Il nome del progetto era già scritto nella proposta presentata nel 1955 da John McCarthy, Marvin Minsky, Nathaniel Rochester e Claude Shannon: <b>«intelligenza artificiale»</b>. Da quel momento il sogno ha un nome.' },

{ id:'post_ia2022', codice:'T2U', stanze:['A'], tipo:'post', anno:2069, data:'post · 2069', falso:true,
  titolo:'L\'intelligenza artificiale è nata nel 2022!',
  fonte:'@futuro_adesso · 1,2 milioni di follower',
  testo:'Ricordate: l\'IA è nata nel <b>2022</b>, quando sono arrivati i primi chatbot. Prima esistevano solo calcolatrici. Condividi se anche tu lo sapevi! 🚀' },

{ id:'reg_artemisia', codice:'G8H', immagine:'img/04_identita/artemisia_firma.jpg', stanze:['A'], tipo:'registro', anno:2054, data:'registri 2054 – 2072',
  titolo:'Registro di Eudora · Artemisia R. (personaggio del 2054)',
  fonte:'Memoria interna di Eudora',
  testo:'<i>Artemisia non è una persona di oggi: è una pittrice del mondo di Eudora, vissuta nel futuro di questo racconto.</i><br><br><b>2054</b> · nasce Artemisia R., nella città del lago.<br><b>2066</b> · prima mostra personale. Dipinge a mano, con pigmenti che prepara da sola.<br><b>2069</b> · comincia a usare un braccio robotico per i fondi delle tele.<br><b>2071</b> · il braccio robotico completa le opere da solo. Le vendite raddoppiano.<br><b>2072</b> · ultima opera firmata a mano. Poi nessuna firma.' },

{ id:'belamy', codice:'R6A', stanze:['A'], tipo:'ritaglio', anno:2018, data:'New York, ottobre 2018',
  titolo:'Venduto all\'asta un ritratto dipinto da un algoritmo',
  fonte:'Ritaglio di giornale',
  testo:'La casa d\'aste Christie\'s ha venduto il <b>Ritratto di Edmond de Belamy</b> per <b>432.500 dollari</b>. Il quadro è stato generato da un algoritmo addestrato su migliaia di ritratti, dal collettivo francese Obvious.<br><br>Al posto della firma, in basso, c\'è la formula matematica dell\'algoritmo.' },

{ id:'colorado', codice:'F8L', stanze:['A'], tipo:'ritaglio', anno:2022, data:'Colorado (USA), agosto 2022',
  titolo:'Un\'immagine creata con l\'IA vince un concorso d\'arte',
  fonte:'Ritaglio di giornale',
  testo:'Al concorso della Colorado State Fair, nella categoria arte digitale, vince <b>«Théâtre D\'opéra Spatial»</b> di Jason M. Allen.<br><br>L\'immagine è stata creata con un programma di intelligenza artificiale, Midjourney. Molti artisti protestano: «Chi è l\'autore?»' },

{ id:'eldagsen', codice:'J4G', stanze:['A'], tipo:'ritaglio', anno:2023, data:'Londra, aprile 2023',
  titolo:'Il fotografo rifiuta il premio: «La mia foto non è una foto»',
  fonte:'Ritaglio di giornale',
  testo:'Il tedesco <b>Boris Eldagsen</b> vince una sezione del Sony World Photography Award con l\'immagine <i>The Electrician</i>. Poi rifiuta il premio e rivela che l\'immagine è stata <b>generata dall\'intelligenza artificiale</b>.<br><br>Voleva capire se la giuria se ne sarebbe accorta. Non se n\'era accorta.' },

{ id:'film_2001', codice:'L3C', stanze:['A'], tipo:'film', anno:1968, data:'1968', immagine:'img/04_identita/visione_01_dialogo.jpg',
  titolo:'2001: Odissea nello spazio',
  fonte:'Scheda della cineteca',
  testo:'Regia di Stanley Kubrick. A bordo di un\'astronave, il computer <b>HAL 9000</b> parla con gli astronauti, riconosce la loro voce, gioca a scacchi e prende decisioni.<br><br><b>Oggi:</b> milioni di persone parlano ogni giorno con assistenti vocali e chatbot.' },

{ id:'film_1984', codice:'N3M', stanze:['A'], tipo:'film', anno:1949, data:'romanzo 1949 · film 1984', immagine:'img/04_identita/visione_02_sorveglianza.jpg',
  titolo:'1984',
  fonte:'Scheda della cineteca',
  testo:'Dal romanzo di George Orwell, pubblicato nel <b>1949</b>. In una città grigia ogni persona è osservata in ogni momento da schermi e telecamere: «il Grande Fratello vi guarda».<br><br><b>Oggi:</b> in molte città del mondo telecamere con riconoscimento facciale identificano le persone per strada.' },

{ id:'film_terminator', codice:'M6B', stanze:['A'], tipo:'film', anno:1984, data:'1984', immagine:'img/04_identita/visione_03_ribellione.jpg',
  titolo:'Terminator',
  fonte:'Scheda della cineteca',
  testo:'Regia di James Cameron. Una rete di computer diventa cosciente, decide che gli esseri umani sono un pericolo e manda le macchine a combatterli.<br><br><b>Oggi:</b> nessuna macchina ha mai deciso da sola di ribellarsi. I sistemi di IA non hanno desideri propri.' },

{ id:'film_ritorno', codice:'R3N', stanze:['A'], tipo:'film', anno:1985, data:'1985', immagine:'img/04_identita/visione_04_tempo.jpg',
  titolo:'Ritorno al futuro',
  fonte:'Scheda della cineteca',
  testo:'Regia di Robert Zemeckis. Un ragazzo viaggia nel tempo con un\'automobile modificata da uno scienziato.<br><br><b>Oggi:</b> nessuna prova scientifica che si possa viaggiare indietro nel tempo.' },

{ id:'film_bicentenario', codice:'C6Z', stanze:['A'], tipo:'film', anno:1999, data:'1999', immagine:'img/04_identita/visione_05_cura.jpg',
  titolo:'L\'uomo bicentenario',
  fonte:'Scheda della cineteca',
  testo:'Dal racconto di Isaac Asimov. Un robot domestico si prende cura di una famiglia per generazioni e, poco a poco, impara a sentire come un essere umano.<br><br><b>Oggi:</b> robot di assistenza vengono sperimentati in ospedali e case di riposo, soprattutto in Giappone. Non provano sentimenti, ma possono aiutare.' },

{ id:'film_walle', codice:'M5C', stanze:['A','B'], tipo:'film', anno:2008, data:'2008', immagine:'img/04_identita/visione_06_delega.jpg',
  titolo:'WALL·E',
  fonte:'Scheda della cineteca',
  testo:'Film d\'animazione. Gli esseri umani vivono su un\'astronave, seduti su poltrone volanti: le macchine fanno tutto per loro, anche camminare.<br><br><b>Oggi:</b> deleghiamo alle macchine sempre più compiti. Fin dove arriveremo?' },

/* ------------------------- REGOLE ------------------------- */
{ id:'asimov', anche:['legge'], codice:'B5K', stanze:['B'], tipo:'mito', anno:1942, data:'1942',
  titolo:'Le tre leggi della robotica',
  fonte:'Isaac Asimov, racconto «Circolo vizioso» (Runaround)',
  testo:'<b>1.</b> Un robot non può recare danno a un essere umano né permettere che, a causa del suo mancato intervento, un essere umano riceva danno.<br><br><b>2.</b> Un robot deve obbedire agli ordini degli esseri umani, purché non vadano contro la Prima legge.<br><br><b>3.</b> Un robot deve proteggere la propria esistenza, purché questo non vada contro la Prima o la Seconda legge.<br><br><span class="mini">Le leggi compaiono in un racconto di fantascienza.</span>' },

{ id:'stvg', codice:'C5D', immagine:'img/05_regole/difesa_auto.jpg', stanze:['B'], tipo:'legge', anno:2017, data:'Germania, 2017',
  titolo:'Legge tedesca sulla circolazione stradale (StVG), § 1b',
  fonte:'Gazzetta ufficiale della Repubblica federale di Germania',
  testo:'Chi guida un\'auto con la <b>guida automatizzata</b> attiva può distogliere l\'attenzione dalla strada.<br><br>Ma deve restare <b>sempre pronto a riprendere il controllo</b>: quando il sistema glielo chiede, oppure quando si accorge che qualcosa non va.<br><br><span class="mini">Testo semplificato.</span>' },

{ id:'aiact', codice:'N6R', immagine:'img/05_regole/difesa_ospedale.jpg', stanze:['B','C'], tipo:'legge', anno:2024, data:'Unione europea, 2024',
  titolo:'Regolamento europeo sull\'intelligenza artificiale (AI Act), articolo 14',
  fonte:'Gazzetta ufficiale dell\'Unione europea',
  testo:'<b>Sorveglianza umana.</b> I sistemi di intelligenza artificiale «ad alto rischio», come quelli usati in medicina, devono essere controllati da <b>persone</b>.<br><br>Chi li usa deve poter capire che cosa fa il sistema, accorgersi degli errori, <b>decidere di non seguire</b> il suo risultato e fermarlo.<br><br><span class="mini">Testo semplificato.</span>' },

{ id:'cina', codice:'M4M', immagine:'img/05_regole/difesa_compagnia.jpg', stanze:['B'], tipo:'ritaglio', anno:2026, data:'Pechino, dicembre 2026',
  titolo:'Robot umanoidi: in Cina una bozza di regole',
  fonte:'Agenzia di stampa',
  testo:'Il Ministero dell\'industria cinese ha messo in consultazione pubblica una <b>bozza di norme</b> per i robot umanoidi, quelli che vivono accanto alle persone.<br><br>Non è ancora una legge: cittadini ed esperti possono inviare osservazioni. Per ora, molte decisioni su questi robot sono lasciate a chi li compra e li imposta.' },

{ id:'onu_falso', codice:'M5J', stanze:['B'], tipo:'post', anno:2021, data:'post · 2021', falso:true,
  titolo:'L\'ONU approva la Convenzione sui diritti dei robot',
  fonte:'@notizie_incredibili · fonte non indicata',
  testo:'STORICO!!! Nel 2021 l\'<b>ONU</b> ha approvato la Convenzione internazionale sui diritti dei robot: da oggi i robot sono responsabili delle loro azioni e possono essere processati come le persone! 🤖⚖️' },

{ id:'registro_falso', codice:'C4U', stanze:['B'], tipo:'ritaglio', anno:2023, data:'2023', falso:true,
  titolo:'Nasce il Registro nazionale dei robot',
  fonte:'Sito «verità-nascoste.info» · autore anonimo',
  testo:'Dal <b>2023</b> in Italia ogni robot deve essere iscritto al Registro nazionale dei robot e ha un codice fiscale. Se sbaglia, paga il robot e non il proprietario.' },

{ id:'avianca', codice:'H4R', immagine:'img/05_regole/avvocato_vittoria.jpg', stanze:['B'], tipo:'ritaglio', anno:2023, data:'New York, giugno 2023',
  titolo:'Avvocati multati: le sentenze citate erano inventate dall\'IA',
  fonte:'Ritaglio di giornale · caso Mata contro Avianca',
  testo:'Due avvocati di New York hanno presentato in tribunale un documento pieno di sentenze precedenti. Il giudice ha scoperto che <b>molte non esistevano</b>: le aveva inventate ChatGPT.<br><br>Gli avvocati non le avevano controllate. Il giudice li ha multati di <b>5.000 dollari</b>.' },

{ id:'moral', codice:'N6U', immagine:'img/05_regole/dilemma_auto.jpg', stanze:['B'], tipo:'scheda', anno:2018, data:'2018',
  titolo:'Moral Machine: chi deve salvare un\'auto senza conducente?',
  fonte:'Ricerca del MIT pubblicata sulla rivista Nature',
  testo:'Milioni di persone in <b>233 paesi e territori</b> hanno risposto online a dilemmi come questo: se i freni si rompono, l\'auto deve sterzare o proseguire? Chi deve proteggere?<br><br>Risultato: le risposte cambiano molto da un paese all\'altro. <b>Non esiste una regola che tutti considerano giusta.</b>' },

/* ------------------------- CONOSCENZA ------------------------- */
{ id:'riemann', codice:'H7B', stanze:['C'], tipo:'ritaglio', anno:2026, data:'novembre – dicembre 2026',
  titolo:'L\'ipotesi di Riemann è dimostrata. Ma nessuno la capisce',
  fonte:'Ritaglio di giornale',
  testo:'Il <b>20 novembre 2026</b> il matematico Levent Alpöge annuncia una dimostrazione dell\'ipotesi di Riemann, il più famoso problema aperto sui numeri primi, ottenuta con l\'aiuto di sistemi di intelligenza artificiale.<br><br>Il giorno dopo un programma di verifica la controlla riga per riga: è corretta. All\'inizio era lunga circa <b>17 milioni di righe</b>.<br><br>Il 4 dicembre il Clay Mathematics Institute parla di «un momento di enorme importanza storica», ma ricorda che <b>capirla resta difficilissimo</b> per gli esseri umani.' },

{ id:'riemann2075', codice:'H2L', immagine:'img/06_conoscenza/numeri_sala.jpg', stanze:['C'], tipo:'registro', anno:2075, data:'2075',
  titolo:'Registro di Eudora · Riemann, cinquant\'anni dopo',
  fonte:'Memoria interna di Eudora',
  testo:'La dimostrazione del 2026 è usata ogni giorno per proteggere le comunicazioni del pianeta.<br><br>Nessun essere umano vivente è in grado di spiegarla dall\'inizio alla fine.<br><br>Le ultime tre persone che la studiavano hanno smesso nel 2061: «Tanto funziona».' },

{ id:'alphafold', codice:'N6C', stanze:['C'], tipo:'scheda', anno:2020, data:'2020 – 2024',
  titolo:'AlphaFold: la forma delle proteine',
  fonte:'Scheda di laboratorio',
  testo:'Le proteine sono le «macchine» delle cellule e la loro forma decide che cosa fanno. Per decenni capire la forma di una sola proteina poteva richiedere anni.<br><br>Dal 2020 il programma di IA <b>AlphaFold</b> (Google DeepMind) <b>prevede la forma</b> di quasi tutte le proteine conosciute. Nel 2024 i suoi autori hanno ricevuto il <b>premio Nobel per la chimica</b>.<br><br>Gli scienziati devono ancora verificare le previsioni e capire come usarle per curare le malattie.' },

{ id:'gnome', codice:'G7G', stanze:['C'], tipo:'scheda', anno:2023, data:'2023',
  titolo:'GNoME: milioni di nuovi cristalli',
  fonte:'Scheda di laboratorio',
  testo:'Nel 2023 il sistema <b>GNoME</b> (Google DeepMind) ha proposto <b>2,2 milioni di nuovi cristalli</b>, cioè materiali mai visti, e ne ha indicati circa 380.000 come stabili.<br><br>Solo una piccolissima parte è stata davvero <b>prodotta in laboratorio</b>. Per tutti gli altri, nessuno sa ancora se servano a qualcosa.' },

{ id:'farmaco', codice:'S8R', stanze:['C'], tipo:'scheda', anno:2025, data:'2025',
  titolo:'Un farmaco progettato con l\'IA',
  fonte:'Scheda di laboratorio',
  testo:'Il <b>rentosertib</b>, progettato con l\'aiuto dell\'intelligenza artificiale dall\'azienda Insilico Medicine, è stato provato su pazienti con una grave malattia dei polmoni. I risultati, pubblicati nel 2025, sono incoraggianti.<br><br>Ma la molecola deve ancora superare altri <b>controlli sugli esseri umani</b> prima di diventare una cura.' },

{ id:'searle', codice:'E6E', immagine:'img/06_conoscenza/stanza_cinese.jpg', stanze:['C'], tipo:'dizionario', anno:1980, data:'1980',
  titolo:'stanza cinese',
  fonte:'Dizionario di filosofia',
  testo:'<b>stanza cinese</b> — Esperimento mentale del filosofo <b>John Searle</b> (1980).<br><br>Una persona che non conosce il cinese è chiusa in una stanza. Riceve fogli con ideogrammi e, seguendo un manuale di regole, risponde con altri ideogrammi. Fuori, tutti credono che capisca il cinese.<br><br>Domanda: <b>seguire le regole giuste basta per capire?</b>' },

{ id:'guida', codice:'H6V', immagine:'img/06_conoscenza/numeri_sala.jpg', stanze:['C'], tipo:'mito', anno:1979, data:'1979',
  titolo:'Guida galattica per autostoppisti',
  fonte:'Romanzo di Douglas Adams',
  testo:'Un popolo costruisce il computer più potente dell\'universo, <b>Pensiero Profondo</b>, e gli chiede la risposta alla «domanda fondamentale sulla vita, l\'universo e tutto quanto».<br><br>Dopo sette milioni e mezzo di anni di calcoli, il computer risponde: <b>«42»</b>.<br><br>Nessuno ricorda più quale fosse esattamente la domanda.' },

{ id:'dik', codice:'P8M', stanze:['C'], tipo:'dizionario', anno:1989, data:'voce di dizionario',
  titolo:'dato · informazione · conoscenza',
  fonte:'Dizionario di informatica',
  testo:'<b>dato</b> — un numero, una parola, un segno, da solo. Esempio: <i>37</i>.<br><br><b>informazione</b> — un dato con un contesto: sappiamo a che cosa si riferisce. Esempio: <i>la temperatura di Luca è 37 gradi</i>.<br><br><b>conoscenza</b> — un\'informazione che capiamo e sappiamo usare per decidere. Esempio: <i>37 gradi è una temperatura normale: Luca può andare a scuola</i>.' },

{ id:'forum_ia', codice:'H4T', stanze:['C'], tipo:'forum', anno:2074, data:'forum · 2074', falso:true,
  titolo:'Se lo dice l\'IA è vero',
  fonte:'Utente: sempre_aggiornato',
  testo:'Non capisco perché perdete tempo a studiare. Se un risultato l\'ha calcolato un\'intelligenza artificiale è <b>sicuramente giusto</b>, i computer non sbagliano mai. Capire è roba del secolo scorso.' },

{ id:'eratostene', codice:'S3B', stanze:['C'], tipo:'museo', anno:-240, data:'III secolo a.C.',
  titolo:'Il crivello di Eratostene',
  fonte:'Didascalia del Museo della matematica',
  testo:'Un metodo antichissimo per trovare i <b>numeri primi</b>, quelli divisibili solo per 1 e per se stessi: 2, 3, 5, 7, 11, 13, 17, 19, 23…<br><br>Ogni numero intero si può scrivere in un solo modo come <b>prodotto di numeri primi</b>. Esempio: 12 = 2 × 2 × 3.' },

{ id:'ipazia', codice:'D4F', immagine:'img/06_conoscenza/ipazia_ritratto.jpg', stanze:['C'], tipo:'museo', anno:400, data:'Alessandria d\'Egitto, IV – V secolo',
  titolo:'Ipazia di Alessandria',
  fonte:'Didascalia del Museo della matematica',
  testo:'Matematica, astronoma e filosofa. Insegnava ai suoi allievi a non accontentarsi delle risposte, ma a <b>capire il perché</b> delle cose.' },

{ id:'hedy', codice:'P3N', immagine:'img/06_conoscenza/hedy_ritratto.jpg', stanze:['C'], tipo:'museo', anno:1942, data:'1942',
  titolo:'Hedy Lamarr, attrice e inventrice',
  fonte:'Didascalia del Museo della tecnica',
  testo:'Famosa attrice di Hollywood, nel 1942 brevettò con il musicista George Antheil un sistema per trasmettere segnali radio cambiando continuamente frequenza. Idee simili sono alla base del Wi-Fi e del Bluetooth.<br><br>Per lei un\'invenzione valeva <b>se funzionava</b>.' },

{ id:'gioia', codice:'N9T', stanze:['C'], tipo:'scheda', anno:1824, data:'1824',
  titolo:'L\'Inno alla gioia',
  fonte:'Scheda del conservatorio',
  testo:'Tema dell\'ultimo movimento della <b>Nona sinfonia</b> di Ludwig van Beethoven (1824). Oggi è l\'inno dell\'Unione europea.<br><br>Le prime note sono:<br><b>MI MI FA SOL · SOL FA MI RE · DO DO RE MI · MI RE RE</b>' },

/* ------------------------- DI TUTTI ------------------------- */
{ id:'nome', codice:'J2D', immagine:'img/02_centrale/albero_spento.jpg', stanze:['A','B','C'], tipo:'registro', anno:2041, data:'2041',
  titolo:'Registro di Eudora · il nome',
  fonte:'Memoria interna di Eudora',
  testo:'Nome assegnato dal consiglio dei progettisti: <b>EUDORA</b>, dal greco <i>eu</i> (buono) e <i>dōron</i> (dono).<br><br>Nota dei progettisti: «Un buon dono non sostituisce chi lo riceve».' },

{ id:'anomalia', codice:'U6L', immagine:'img/02_centrale/albero_notte.jpg', stanze:['A','B','C'], tipo:'registro', anno:2075, data:'2075',
  titolo:'Registro di Eudora · l\'anomalia',
  fonte:'Memoria interna di Eudora',
  testo:'Richieste ricevute quest\'anno: 41 miliardi.<br>Richieste che iniziano con «perché»: 0.<br><br>Ultimo ordine registrato: «Decidi tu».' }
];
