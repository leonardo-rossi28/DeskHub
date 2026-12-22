# Stile e convenzioni del corso

Questo documento raccoglie esclusivamente le regole e le convenzioni presenti nei materiali allegati al progetto:
- `docs/specifiche/specifiche_progetto.pdf` (17 slide)
- `docs/specifiche/faq.md` (FAQ ufficiali del corso)
- `docs/slide/guida_corso_tecnologie_web.pdf` (19 pagine)
- Standard di riferimento indicato: HTML Living Standard (`https://html.spec.whatwg.org/multipage/`)

> Nota: le dispense complete citate a pag. 19 di `guida_corso_tecnologie_web.pdf` (`8_js_intro_sintassi.pdf`, `9_js_DOM_eventi.pdf`, `10_js_async_ajax.pdf`, `11_vue.pdf`, `12_php_sintassi_sicurezza.pdf`) non sono ancora state allegate.

---

## 1. Architettura, stack e organizzazione
- **Server**: obbligatorio **solo PHP**, senza framework di altri linguaggi (no Node.js, ASP.NET, Java). Framework PHP consentito ma sconsigliato se non già conosciuto (`specifiche_progetto.pdf`, slide 4, 12, 13).
- **Client**: obbligatorio **JavaScript + Vue.js** (no React, no Angular) (`specifiche_progetto.pdf`, slide 4, 13) e **Vue Router obbligatorio** (`faq.md`, sezione *Vue*).
- **Librerie JS di supporto**: ammesse librerie di supporto (es. icone) oltre a Vue e al framework CSS (`faq.md`, sezione *Librerie JavaScript di supporto*).
- **CSS**: **Tailwind** (consigliato) o altri framework CSS come Foundation, Skeleton, Bootstrap (`specifiche_progetto.pdf`, slide 4, 13).
- **Ruoli minimi e account**: *Utente gestore del servizio* e *Utenti fruitori del servizio* (`specifiche_progetto.pdf`, slide 3). La registrazione non è richiesta: sono sufficienti account di prova precaricati per ogni ruolo (`faq.md`, sezione *Funzionalità*).
- **Design e consegna mockup**: relazione di design in Markdown o PDF; i mockup vanno consegnati a parte come immagini o PDF (`specifiche_progetto.pdf`, slide 11; `faq.md`, sezione *Design della relazione e mockup*).
- **Verifica accessibilità**: conformità **WCAG 2.1 livello AA** verificata tramite **MAUVE++** (estensione browser sul DOM generato o DOM incollato nel validatore) (`faq.md`, sezione *Accessibilità*).
- **Stessa origine e avvio locale**: servire frontend e API PHP dalla stessa origine (es. `php -S 127.0.0.1:8000`) (`guida_corso_tecnologie_web.pdf`, pp. 9, 14).
- **Organizzazione file negli esempi della guida**: l'esempio minimo usa `index.html`, `stile.css` nella root e `api/corsi.php` in `api/` (`guida_corso_tecnologie_web.pdf`, pp. 3, 14, 18).

---

## 2. HTML e Accessibilità
- **Struttura base**: `<!doctype html>`, `<html lang="it">`, `<meta charset="utf-8">`, `<meta name="viewport" content="width=device-width, initial-scale=1">` (`guida_corso_tecnologie_web.pdf`, p. 3).
- **Semantica e landmark**: usare `<main>` per il contenuto principale, `<h1>` per il titolo della pagina, `<label for="...">` per ogni campo, `<ul>`/`<li>` per elenchi di risultati, `<article>` per singole schede (`guida_corso_tecnologie_web.pdf`, pp. 3, 11).
- **Pulsanti vs link**: usare `<button>` per eseguire azioni e `<a>` (o `<router-link>`) per navigare a una destinazione (`guida_corso_tecnologie_web.pdf`, pp. 3, 11). Dentro un `<form>`, un `<button>` senza `type` invia il form: usare `type="button"` per azioni secondarie (`guida_corso_tecnologie_web.pdf`, pp. 7, 17).
- **Form e validazione nativa**: collegare `<label for="...">` all'`id` dell'input, usare `name="..."` per identificare il campo e attributi HTML5 (`type`, `min`, `max`, `required`) (`guida_corso_tecnologie_web.pdf`, pp. 7, 12, 16).
- **Stati UI accessibili**: prevedere e distinguere graficamente e semanticamente tre stati: caricamento (`role="status"`), errore (`role="alert"`), elenco vuoto vs risultati (`role="status"`) (`guida_corso_tecnologie_web.pdf`, pp. 2, 7, 14, 17).
- **Posizione script**: con script esterno nell'`<head>` usare `defer`, oppure posizionare lo `<script>` dopo gli elementi HTML a cui accede (`guida_corso_tecnologie_web.pdf`, p. 6).

---

## 3. CSS e Design Responsive
- **Obiettivi di design**: Mobile First, User Centered, Accessibile, Responsivo per mobile e desktop (`specifiche_progetto.pdf`, slide 8, 11).
- **Box sizing e griglia mobile-first**: usare `* { box-sizing: border-box; }`; partire da 1 colonna su mobile e passare a più colonne con media query (es. `@media (min-width: 42rem)`) (`guida_corso_tecnologie_web.pdf`, p. 3).
- **Focus visibile**: garantire sempre un indicatore di focus evidente da tastiera, es. `:focus-visible { outline: 3px solid #075c9b; outline-offset: 2px; }` (`guida_corso_tecnologie_web.pdf`, p. 3).
- **Test e colore**: verificare navigazione con `Tab` e `Invio`, zoom e ridimensionamento; accompagnare sempre ogni colore di stato con testo esplicito (`guida_corso_tecnologie_web.pdf`, p. 3).

---

## 4. JavaScript
- **Dichiarazioni e scope**: usare `const` e `let` dichiarati vicino all'uso; rispettare lo scope di blocco (`guida_corso_tecnologie_web.pdf`, p. 4).
- **Confronti e valori nulli**: usare sempre `===` e `!==` (mai `==`/`!=` con coercizioni implicite); usare `??` per fallback solo su `null`/`undefined` quando `0` o `""` sono validi (`guida_corso_tecnologie_web.pdf`, pp. 4, 19).
- **Conversione numeri**: controllare stringa vuota prima di `Number(...)`; verificare con `Number.isFinite(n)` o usare `.valueAsNumber` (`guida_corso_tecnologie_web.pdf`, pp. 4, 7).
- **Array e funzioni**: preferire `filter`, `map`, `reduce`, `find`, `some`, `Array.isArray(...)` (`guida_corso_tecnologie_web.pdf`, pp. 4, 5, 16).
- **Metodi e `this`**: per metodi di oggetti/classi/Vue che usano `this`, usare la sintassi `metodo() { ... }` e non arrow function (`guida_corso_tecnologie_web.pdf`, p. 5).
- **DOM sicuro**: inserire testo proveniente da utenti o server con `textContent`, evitando `innerHTML` (`guida_corso_tecnologie_web.pdf`, p. 6).
- **Form ed eventi**: gestire invio sul `<form>` con `submit` + `e.preventDefault()`, validazione personalizzata con `setCustomValidity`/`reportValidity`, event delegation con `target.closest(...)`; ripetere sempre i controlli nel backend (`guida_corso_tecnologie_web.pdf`, p. 7).
- **Fetch e asincronia**: usare `async`/`await` con `try { ... } catch { ... } finally { ... }`; verificare sempre `if (!r.ok) throw new Error(...)` (404/500 non fanno fallire `fetch`); validare la forma del JSON ricevuto; per invii JSON specificare `method: "POST"`, `headers: { "Content-Type": "application/json" }` e `JSON.stringify(...)` (`guida_corso_tecnologie_web.pdf`, pp. 8, 9, 14, 19).

---

## 5. Vue.js e Vue Router
- **Inclusione Vue 3**: caricamento globale via CDN (`https://unpkg.com/vue@3/dist/vue.global.js`) o file locale (`guida_corso_tecnologie_web.pdf`, p. 17).
- **Options API**: usare `Vue.createApp({ data() { ... }, computed: { ... }, methods: { ... }, watch: { ... }, mounted() { ... }, unmounted() { ... } }).mount("#app")` (`guida_corso_tecnologie_web.pdf`, pp. 10, 11, 14, 17).
- **Stato vs valori derivati**: mettere in `data()` solo lo stato modificabile; mettere filtri, conteggi e somme in `computed` (senza duplicarli in `data()`) (`guida_corso_tecnologie_web.pdf`, pp. 10, 19).
- **Template e direttive**: usare `{{ }}`, `:attributo` (`v-bind`), `@evento` (`v-on`, es. `@submit.prevent`, `@click`), `v-model.trim`, `v-model.number`, `v-if`/`v-else-if`/`v-else`, `v-show`, `v-for` con `:key` stabile su ID, `<template>` per raggruppamenti senza wrapper (`guida_corso_tecnologie_web.pdf`, pp. 10, 14, 17).
- **Componenti**: registrarli prima di `.mount(...)` con `app.component("nome", { props: {...}, emits: [...], template: \`...\` })`; usare `props` e `<slot>` per passare dati/contenuto al figlio ed `$emit(...)` per comunicare eventi al padre (`guida_corso_tecnologie_web.pdf`, p. 11).
- **Vue Router 4**: inclusione globale `VueRouter.createRouter({ history: VueRouter.createWebHashHistory(), routes: [...] })`, `.use(router)`, `<router-link>`, `<router-view>`, `$route.params`, `this.$router.push(...)` (`guida_corso_tecnologie_web.pdf`, p. 11).

---

## 6. PHP, Database e Sicurezza
- **Endpoint JSON**: nessun output HTML prima di `<?php`; impostare `header('Content-Type: application/json; charset=utf-8');` e `http_response_code(...)` prima di stampare; usare `require_once` per le dipendenze (`guida_corso_tecnologie_web.pdf`, pp. 12, 18).
- **Metodo HTTP**: controllare `$_SERVER['REQUEST_METHOD']`; per metodi non supportati rispondere `405` con `header('Allow: ...')` ed `exit;` (`guida_corso_tecnologie_web.pdf`, pp. 12, 15, 18).
- **Lettura input**:
  - `GET`: `$_GET['chiave'] ?? ''`, controllando `is_string(...)` e `trim(...)` (`guida_corso_tecnologie_web.pdf`, pp. 12, 18).
  - `POST` da form: `$_POST['chiave']` (`guida_corso_tecnologie_web.pdf`, p. 12).
  - `POST`/richieste con JSON: `file_get_contents('php://input')` + `json_decode($testo, true, 512, JSON_THROW_ON_ERROR)`, gestendo `JsonException` con `400` e validando i dati (`guida_corso_tecnologie_web.pdf`, p. 12).
- **Codici di stato e serializzazione**: `200` (anche per ricerca valida con `[]`), `201` (creazione), `400` (input non valido), `401` (autenticazione necessaria), `403` (accesso vietato), `404` (risorsa assente), `405` (metodo non consentito), `500` (errore interno). Usare `json_encode($dati, JSON_UNESCAPED_UNICODE)` e indici sequenziali (`$risultati[] = ...` o `array_values(...)`) per evitare che liste diventino oggetti JSON. Terminare con `exit;` dopo ogni errore (`guida_corso_tecnologie_web.pdf`, pp. 12, 18).
- **Output HTML (se usato)**: usare `htmlspecialchars($valore, ENT_QUOTES | ENT_SUBSTITUTE, 'UTF-8')` (`guida_corso_tecnologie_web.pdf`, p. 12).
- **Database MySQLi**: connessione configurata con `utf8mb4`; usare sempre **prepared statements** (`$conn->prepare(...)`, `$stmt->bind_param(...)`, `$stmt->execute()`, `$stmt->get_result()->fetch_assoc()`). Tenere credenziali sul server, dare all'utente DB i soli permessi minimi, non esporre dettagli tecnici degli errori DB nel JSON (`guida_corso_tecnologie_web.pdf`, pp. 13, 19).
- **Autenticazione e sessioni**: `session_start()` prima dell'output; salvare password con `password_hash($password, PASSWORD_DEFAULT)` e verificarle con `password_verify(...)`; al login chiamare `session_regenerate_id(true)`. Impostare cookie con `HttpOnly`, `Secure` (su HTTPS) e `SameSite`; al logout svuotare `$_SESSION`, cancellare il cookie con gli stessi parametri e chiamare `session_destroy()` (`guida_corso_tecnologie_web.pdf`, p. 13).
- **Autorizzazione e CSRF**: prima di ogni modifica verificare identità e permesso sulla specifica risorsa; adottare protezione **CSRF** con token imprevedibile associato alla sessione per richieste autenticate con cookie (`guida_corso_tecnologie_web.pdf`, p. 13).
