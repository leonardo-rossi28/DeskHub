/**
 * Intestazione principale (Mobile First + barra navigazione Desktop).
 * Riprende logo, voci e pillola utente del mockup "Campus Space — Cesena".
 */
export default {
  name: 'AppHeader',
  props: {
    utente: {
      type: Object,
      default: null
    }
  },
  computed: {
    etichettaRuolo() {
      if (!this.utente) {
        return 'Accedi';
      }
      const etichette = {
        studente: 'Studente',
        docente: 'Docente',
        gestore: 'Gestore'
      };
      return etichette[this.utente.ruolo] ?? 'Account';
    }
  },
  template: `
    <header class="sticky top-0 z-40 bg-white/95 backdrop-blur border-b border-slate-200">
      <div class="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-4">
        <!-- Logo e nome campus (non è h1: h1 appartiene a ciascuna vista) -->
        <router-link
          to="/"
          class="flex items-center gap-3 rounded-xl py-1 pr-2 text-left no-underline"
        >
          <span class="w-10 h-10 rounded-xl bg-[#2438C8] text-white flex items-center justify-center shrink-0 shadow-sm" aria-hidden="true">
            <svg class="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" focusable="false">
              <path d="M4 21h16" />
              <path d="M6 21V7l6-4 6 4v14" />
              <path d="M10 11h4" />
              <path d="M10 15h4" />
              <path d="M10 21v-3h4v3" />
            </svg>
          </span>
          <span class="flex flex-col leading-tight">
            <span class="text-base font-bold text-[#141B2D]">Campus Space</span>
            <span class="text-xs font-medium text-slate-600">Cesena</span>
          </span>
        </router-link>

        <!-- Navigazione Desktop (visibile da md in su) -->
        <nav aria-label="Navigazione principale" class="hidden md:flex items-center gap-2">
          <router-link
            to="/"
            class="inline-flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-semibold transition-colors"
            :class="$route.path === '/' ? 'bg-indigo-50 text-[#1E31B3]' : 'text-slate-700 hover:bg-slate-100'"
          >
            <svg class="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true" focusable="false">
              <circle cx="11" cy="11" r="7" />
              <path d="m20 20-3.5-3.5" />
            </svg>
            <span>Cerca spazi</span>
          </router-link>

          <router-link
            to="/prenotazioni"
            class="inline-flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-semibold transition-colors"
            :class="$route.path === '/prenotazioni' ? 'bg-indigo-50 text-[#1E31B3]' : 'text-slate-700 hover:bg-slate-100'"
          >
            <svg class="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true" focusable="false">
              <rect x="3" y="4" width="18" height="18" rx="2" />
              <path d="M16 2v4M8 2v4M3 10h18" />
            </svg>
            <span>Le mie prenotazioni</span>
          </router-link>

          <router-link
            v-if="utente && utente.ruolo === 'gestore'"
            to="/gestione"
            class="inline-flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-semibold transition-colors"
            :class="$route.path === '/gestione' ? 'bg-indigo-50 text-[#1E31B3]' : 'text-slate-700 hover:bg-slate-100'"
          >
            <svg class="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true" focusable="false">
              <path d="M12 3l8 4v6c0 5-3.5 7.5-8 8-4.5-.5-8-3-8-8V7l8-4z" />
            </svg>
            <span>Area Gestore</span>
          </router-link>
        </nav>

        <!-- Stato ruolo e collegamento unico al Profilo / Accesso (evita tab stop duplicati) -->
        <router-link
          to="/profilo"
          class="inline-flex items-center gap-2 rounded-full p-1 pl-3 border border-slate-300 bg-white text-sm font-semibold text-slate-800 hover:bg-slate-50 transition-colors shrink-0"
          :aria-label="'Profilo e accesso (' + etichettaRuolo + ')'"
        >
          <span>{{ etichettaRuolo }}</span>
          <span class="w-8 h-8 rounded-full bg-indigo-50 border border-indigo-200 text-[#1E31B3] flex items-center justify-center" aria-hidden="true">
            <svg class="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" focusable="false">
              <circle cx="12" cy="8" r="4" />
              <path d="M4 20c1.5-3.5 4.5-5 8-5s6.5 1.5 8 5" />
            </svg>
          </span>
        </router-link>
      </div>
    </header>
  `
};
