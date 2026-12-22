/**
 * Barra di navigazione inferiore fissa per dispositivi mobili (Mobile First).
 * Visibile sotto il breakpoint md (768px), come nelle pagine 2-3 del mockup.
 */
export default {
  name: 'MobileNav',
  props: {
    utente: {
      type: Object,
      default: null
    }
  },
  computed: {
    mostraGestione() {
      return Boolean(this.utente && this.utente.ruolo === 'gestore');
    }
  },
  template: `
    <nav
      aria-label="Navigazione mobile"
      class="md:hidden fixed bottom-0 inset-x-0 z-40 bg-white border-t border-slate-200 shadow-lg"
    >
      <ul
        class="grid list-none m-0 p-1.5 gap-1"
        :class="mostraGestione ? 'grid-cols-4' : 'grid-cols-3'"
      >
        <li>
          <router-link
            to="/"
            class="flex flex-col items-center justify-center gap-1 py-2 px-1 rounded-xl text-xs font-semibold transition-colors"
            :class="$route.path === '/' ? 'bg-indigo-50 text-[#1E31B3]' : 'text-slate-700 hover:bg-slate-50'"
          >
            <svg class="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true" focusable="false">
              <circle cx="11" cy="11" r="7" />
              <path d="m20 20-3.5-3.5" />
            </svg>
            <span>Cerca</span>
          </router-link>
        </li>

        <li>
          <router-link
            to="/prenotazioni"
            class="flex flex-col items-center justify-center gap-1 py-2 px-1 rounded-xl text-xs font-semibold transition-colors"
            :class="$route.path === '/prenotazioni' ? 'bg-indigo-50 text-[#1E31B3]' : 'text-slate-700 hover:bg-slate-50'"
          >
            <svg class="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true" focusable="false">
              <rect x="3" y="4" width="18" height="18" rx="2" />
              <path d="M16 2v4M8 2v4M3 10h18" />
            </svg>
            <span>Prenotazioni</span>
          </router-link>
        </li>

        <li v-if="mostraGestione">
          <router-link
            to="/gestione"
            class="flex flex-col items-center justify-center gap-1 py-2 px-1 rounded-xl text-xs font-semibold transition-colors"
            :class="$route.path === '/gestione' ? 'bg-indigo-50 text-[#1E31B3]' : 'text-slate-700 hover:bg-slate-50'"
          >
            <svg class="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true" focusable="false">
              <path d="M12 3l8 4v6c0 5-3.5 7.5-8 8-4.5-.5-8-3-8-8V7l8-4z" />
            </svg>
            <span>Gestione</span>
          </router-link>
        </li>

        <li>
          <router-link
            to="/profilo"
            class="flex flex-col items-center justify-center gap-1 py-2 px-1 rounded-xl text-xs font-semibold transition-colors"
            :class="$route.path === '/profilo' ? 'bg-indigo-50 text-[#1E31B3]' : 'text-slate-700 hover:bg-slate-50'"
          >
            <svg class="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true" focusable="false">
              <circle cx="12" cy="8" r="4" />
              <path d="M4 20c1.5-3.5 4.5-5 8-5s6.5 1.5 8 5" />
            </svg>
            <span>Profilo</span>
          </router-link>
        </li>
      </ul>
    </nav>
  `
};
