/**
 * Scheda singolo spazio del Campus di Cesena.
 * Riceve i dati via props ed emette l'evento "prenota" verso il padre (guida del corso, p. 11).
 */
export default {
  name: 'SpaceCard',
  props: {
    spazio: {
      type: Object,
      required: true
    }
  },
  emits: ['prenota'],
  computed: {
    prenotabile() {
      return this.spazio.stato === 'disponibile' && this.spazio.posti_liberi > 0;
    },
    etichettaStato() {
      if (this.spazio.stato === 'non_disponibile') {
        return 'Non disponibile';
      }
      if (!this.prenotabile) {
        return 'Esaurito';
      }
      return 'Disponibile';
    },
    classiBadgeStato() {
      if (this.spazio.stato === 'non_disponibile') {
        return 'bg-rose-50 text-rose-800 border-rose-200';
      }
      if (!this.prenotabile) {
        return 'bg-amber-50 text-amber-900 border-amber-200';
      }
      return 'bg-emerald-50 text-emerald-800 border-emerald-200';
    },
    classiPallinoStato() {
      if (this.spazio.stato === 'non_disponibile') {
        return 'bg-rose-700';
      }
      if (!this.prenotabile) {
        return 'bg-amber-700';
      }
      return 'bg-emerald-700';
    }
  },
  template: `
    <article class="bg-white rounded-2xl border border-[#E2E5DC] shadow-sm p-5 h-full flex flex-col justify-between gap-5">
      <div>
        <!-- Riga superiore: categoria + badge stato (colore sempre accompagnato da testo) -->
        <div class="flex items-start justify-between gap-2 mb-2.5">
          <p class="text-xs font-bold uppercase tracking-wider text-slate-600">
            {{ spazio.categoria_etichetta }}
          </p>
          <span
            class="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-xs font-semibold border shrink-0"
            :class="classiBadgeStato"
          >
            <span class="w-2 h-2 rounded-full" :class="classiPallinoStato" aria-hidden="true"></span>
            <span>{{ etichettaStato }}</span>
          </span>
        </div>

        <!-- Nome spazio e ubicazione -->
        <h3 class="text-lg font-bold text-[#141B2D] leading-snug">
          {{ spazio.nome }}
        </h3>
        <p class="mt-1.5 flex items-center gap-1.5 text-sm text-slate-600">
          <svg class="w-4 h-4 shrink-0 text-slate-500" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true" focusable="false">
            <path d="M9 18l-6 3V6l6-3 6 3 6-3v15l-6 3-6-3z" />
            <path d="M9 3v15M15 6v15" />
          </svg>
          <span>{{ spazio.ubicazione }}</span>
        </p>
      </div>

      <!-- Riga inferiore: posti liberi + azione Prenota -->
      <div class="pt-4 border-t border-slate-100 flex items-end justify-between gap-3">
        <div>
          <p class="text-xs font-medium text-slate-600">Posti liberi</p>
          <p class="text-base text-slate-700">
            <strong class="font-bold text-[#141B2D]">{{ spazio.posti_liberi }}</strong>
            <span> / {{ spazio.posti_totali }}</span>
          </p>
        </div>

        <button
          type="button"
          :disabled="!prenotabile"
          :aria-label="'Prenota ' + spazio.nome"
          @click="$emit('prenota', spazio)"
          class="px-4 py-2 rounded-xl text-sm font-semibold border transition-colors"
          :class="prenotabile
            ? 'bg-indigo-50 text-[#1E31B3] border-indigo-200 hover:bg-indigo-100'
            : 'bg-slate-100 text-slate-500 border-slate-200 cursor-not-allowed'"
        >
          {{ prenotabile ? 'Prenota' : 'Non prenotabile' }}
        </button>
      </div>
    </article>
  `
};
