# Registro sull'uso di strumenti GenAI

Questo file documenta fedelmente l'utilizzo di strumenti di Intelligenza Artificiale Generativa durante la progettazione e l'implementazione dell'elaborato, come richiesto dalle specifiche del corso (`docs/specifiche/specifiche_progetto.pdf`, slide 15).

- **Strumento utilizzato**: Antigravity (assistente AI in IDE).
- **Ambiti d'uso**: analisi dei requisiti/slide del corso, impostazione della struttura del progetto, supporto a design (personas, scenari, traccia focus group, relazione) e sviluppo guidato a piccoli passi (PHP, SQL, Vue.js, Tailwind CSS, accessibilità).

---

## Passo 0 — Impostazione cartella di progetto e analisi delle slide

### Prompt / Input principali forniti all'AI
1. Condivisione delle specifiche ufficiali (`specifiche_progetto.pdf`), della guida al corso (`guida_corso_tecnologie_web.pdf`), del riferimento all'HTML Living Standard (`https://html.spec.whatwg.org/multipage/`) e delle istruzioni operative per il progetto (struttura cartelle, regole di accessibilità WCAG 2.1 AA, flusso di lavoro incrementale).
2. Richiesta di creare l'albero delle directory del progetto, archiviare i documenti allegati in `docs/specifiche/` e `docs/slide/`, estrarre le convenzioni del corso in `docs/stile-del-corso.md`, segnalare materiali mancanti o punti scoperti e attendere conferma prima di scrivere codice.

### Output / Azioni prodotte con l'AI
- Creata la struttura di cartelle richiesta (`docs/`, `api/`, `config/`, `database/`, `assets/`, `js/`).
- Copiati senza modifiche `specifiche_progetto.pdf` in `docs/specifiche/` e `guida_corso_tecnologie_web.pdf` in `docs/slide/`.
- Redatto `docs/stile-del-corso.md` con citazione esatta di file e slide/pagine di origine.
- Segnalate le dispense mancanti citate a pag. 19 della guida e le scelte tecniche/funzionali da confermare prima di iniziare design e codice.

### Modifiche / Decisioni dell'utente
- L'utente ha condiviso il link Google Docs del mockup iniziale (*Campus Space — Cesena*, 3 pagine: desktop e mobile per *Cerca spazi* e *Le mie prenotazioni*), salvato in `docs/mockup/mockup_v1.pdf`.
- L'utente ha confermato l'approccio **Mobile First**, scelto l'**Opzione A** per i ruoli (**Gestore** + **Fruitori: Studente e Docente**), confermato il gruppo da **3 persone** e fornito le **FAQ ufficiali** (salvate in `docs/specifiche/faq.md` e integrate in `docs/stile-del-corso.md`).
- L'utente ha chiesto di iniziare subito la programmazione partendo dal mockup.

---

## Passo 1 — Shell Mobile First, Vue Router, vista "Cerca spazi" e primo endpoint PHP

### Prompt / Input principali forniti all'AI
- *"inizia a programmare il sito partendo da quel mockup"*

### Output / Azioni prodotte con l'AI
- Creata la shell HTML5 accessibile `index.html` con Tailwind CSS, Vue 3 e Vue Router 4 via CDN, skip link, landmark semantici (`header`, `nav`, `main`) e `assets/css/style.css` con `:focus-visible`.
- Configurato `js/router/index.js` (Vue Router 4 Hash History `#/...`) con aggiornamento automatico di `document.title` e gestione del focus su `#contenuto-principale` al cambio rotta.
- Implementati i componenti modulari Mobile First (`js/components/AppHeader.js`, `js/components/MobileNav.js`, `js/components/SpaceCard.js`), la vista completa `js/views/SearchView.js` fedele al mockup *Campus Space — Cesena* (hero, barra di ricerca, filtri categoria, 3 stati UI caricamento/errore/vuoto), il modulo `js/services/api.js` e gli scheletri delle viste secondarie (`BookingsView.js`, `ManagerView.js`, `ProfileView.js`).
- Implementato il primo endpoint `api/spaces.php` (GET con validazione parametri, codici `200`/`400`/`405` + header `Allow: GET` e catalogo iniziale del Campus di Cesena, pronto per il collegamento a MySQLi nel passo successivo).
- Verificati sintassi PHP, risposte HTTP (`200`, `400`, `405`) e MIME type `.js` con PHP CLI di XAMPP.

### Modifiche / Decisioni dell'utente
- *(In attesa di verifica locale, test MAUVE++ e conferma per passare al Passo 2: Database MySQL + connessione MySQLi.)*
