import SpaceCard from '../components/SpaceCard.js';
import { caricaSpazi } from '../services/api.js';

/**
 * Restituisce la data odierna in formato locale YYYY-MM-DD (evita scarti UTC).
 */
function ottieniDataLocaleOggi() {
  const oggi = new Date();
  const anno = oggi.getFullYear();
  const mese = String(oggi.getMonth() + 1).padStart(2, '0');
  const giorno = String(oggi.getDate()).padStart(2, '0');
  return `${anno}-${mese}-${giorno}`;
}

/**
 * Vista Home: Cerca spazi (Mobile First, fedele al mockup "Campus Space — Cesena").
 */
export default {
  name: 'SearchView',
  components: {
    SpaceCard
  },
  props: {
    utente: {
      type: Object,
      default: null
    }
  },
  data() {
    const oggi = ottieniDataLocaleOggi();
    return {
      dataOggi: oggi,
      filtri: {
        data: oggi,
        orario: '09:00-11:00',
        persone: 1
      },
      categoriaAttiva: 'tutte',
      categorie: [
        { valore: 'tutte', etichetta: 'Tutte' },
        { valore: 'aula_studio', etichetta: 'Aula studio' },
        { valore: 'aula_libera', etichetta: 'Aula libera' },
        { valore: 'biblioteca', etichetta: 'Biblioteca' }
      ],
      fasceOrarie: [
        { valore: 'tutti', etichetta: 'Tutti gli orari' },
        { valore: '09:00-11:00', etichetta: '09:00 — 11:00' },
        { valore: '11:00-13:00', etichetta: '11:00 — 13:00' },
        { valore: '14:00-16:00', etichetta: '14:00 — 16:00' },
        { valore: '16:00-18:00', etichetta: '16:00 — 18:00' },
        { valore: '18:00-20:00', etichetta: '18:00 — 20:00' }
      ],
      spazi: [],
      carica: true,
      errore: '',
      messaggioAzione: ''
    };
  },
  computed: {
    /**
     * Filtra istantaneamente per categoria e posti liberi sul set caricato da PHP.
     */
    spaziVisibili() {
      return this.spazi.filter(spazio => {
        const matchCategoria =
          this.categoriaAttiva === 'tutte' || spazio.categoria === this.categoriaAttiva;
        const matchPersone =
          this.filtri.persone <= 1 || spazio.posti_liberi >= this.filtri.persone;
        return matchCategoria && matchPersone;
      });
    },
    postiLiberiTotali() {
      return this.spaziVisibili.reduce((somma, spazio) => somma + spazio.posti_liberi, 0);
    },
    etichettaOrarioSelezionato() {
      const trovata = this.fasceOrarie.find(f => f.valore === this.filtri.orario);
      return trovata ? trovata.etichetta : this.filtri.orario;
    }
  },
  async mounted() {
    await this.aggiornaSpazi();
  },
  methods: {
    async aggiornaSpazi() {
      this.carica = true;
      this.errore = '';
      try {
        this.spazi = await caricaSpazi({
          data: this.filtri.data,
          orario: this.filtri.orario
        });
      } catch (err) {
        this.errore = err instanceof Error
          ? `Impossibile caricare gli spazi: ${err.message}`
          : 'Impossibile caricare gli spazi disponibili.';
      } finally {
        this.carica = false;
      }
    },
    async eseguiRicerca() {
      this.messaggioAzione = '';
      await this.aggiornaSpazi();
    },
    selezionaCategoria(valore) {
      this.categoriaAttiva = valore;
    },
    async azzeraFiltri() {
      this.filtri.data = this.dataOggi;
      this.filtri.orario = 'tutti';
      this.filtri.persone = 1;
      this.categoriaAttiva = 'tutte';
      this.messaggioAzione = '';
      await this.aggiornaSpazi();
    },
    gestisciPrenota(spazio) {
      const etichettaPersone = this.filtri.persone === 1
        ? '1 persona'
        : `${this.filtri.persone} persone`;
      this.messaggioAzione =
        `Hai selezionato ${spazio.nome} (${spazio.ubicazione}) per il ${this.filtri.data}, ` +
        `fascia ${this.etichettaOrarioSelezionato} (${etichettaPersone}). ` +
        `La conferma reale su database MySQL verrà attivata nei prossimi passi.`;
    }
  },
  template: `
    <div class="space-y-8">
      <!-- Sezione Hero + Barra di ricerca Mobile First -->
      <section aria-labelledby="titolo-hero">
        <div class="rounded-3xl bg-gradient-to-br from-[#2235C4] via-[#2A40D6] to-[#3B4FE0] text-white px-5 pt-7 pb-14 sm:px-8 sm:pt-9 sm:pb-16 shadow-md">
          <p class="inline-block px-3 py-1 rounded-full bg-[#192894] text-white text-xs font-bold tracking-wider uppercase mb-4">
            Università di Bologna · Campus di Cesena
          </p>
          <h1 id="titolo-hero" class="text-3xl sm:text-4xl font-extrabold tracking-tight leading-tight max-w-xl">
            Il tuo spazio per studiare, quando ti serve.
          </h1>
          <p class="mt-3 text-sm sm:text-base text-indigo-100 max-w-xl">
            Trova e prenota aule studio, spazi liberi e posti in biblioteca nel campus.
          </p>
        </div>

        <!-- Modulo di ricerca sovrapposto alla base della hero -->
        <form
          @submit.prevent="eseguiRicerca"
          aria-label="Ricerca spazi disponibili"
          class="-mt-8 mx-1 sm:mx-5 bg-white rounded-2xl border border-slate-200 shadow-lg p-4 sm:p-5"
        >
          <div class="grid grid-cols-2 md:grid-cols-[1fr_1fr_1fr_auto] gap-3 sm:gap-4 items-end">
            <!-- Data (tutta larghezza su mobile) -->
            <div class="col-span-2 md:col-span-1">
              <label for="filtro-data" class="block text-xs font-bold uppercase tracking-wider text-slate-600 mb-1.5">
                Data
              </label>
              <input
                id="filtro-data"
                name="data"
                type="date"
                v-model="filtri.data"
                :min="dataOggi"
                required
                class="w-full rounded-xl border border-slate-300 bg-white px-3 py-2.5 text-sm font-medium text-[#141B2D]"
              >
            </div>

            <!-- Orario (affiancato a Persone su mobile) -->
            <div class="col-span-1">
              <label for="filtro-orario" class="block text-xs font-bold uppercase tracking-wider text-slate-600 mb-1.5">
                Orario
              </label>
              <select
                id="filtro-orario"
                name="orario"
                v-model="filtri.orario"
                class="w-full rounded-xl border border-slate-300 bg-white px-3 py-2.5 text-sm font-medium text-[#141B2D]"
              >
                <option v-for="fascia in fasceOrarie" :key="fascia.valore" :value="fascia.valore">
                  {{ fascia.etichetta }}
                </option>
              </select>
            </div>

            <!-- Persone -->
            <div class="col-span-1">
              <label for="filtro-persone" class="block text-xs font-bold uppercase tracking-wider text-slate-600 mb-1.5">
                Persone
              </label>
              <select
                id="filtro-persone"
                name="persone"
                v-model.number="filtri.persone"
                class="w-full rounded-xl border border-slate-300 bg-white px-3 py-2.5 text-sm font-medium text-[#141B2D]"
              >
                <option :value="1">1 persona</option>
                <option :value="2">2 persone</option>
                <option :value="3">3 persone</option>
                <option :value="4">4 persone</option>
                <option :value="6">6 persone</option>
                <option :value="10">10 persone</option>
              </select>
            </div>

            <!-- Pulsante Cerca -->
            <div class="col-span-2 md:col-span-1">
              <button
                type="submit"
                :disabled="carica"
                class="w-full md:w-auto inline-flex items-center justify-center gap-2 px-6 py-2.5 rounded-xl bg-[#2438C8] hover:bg-[#1C2DA6] disabled:opacity-60 text-white text-sm font-semibold shadow-sm transition-colors"
              >
                <svg class="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true" focusable="false">
                  <circle cx="11" cy="11" r="7" />
                  <path d="m20 20-3.5-3.5" />
                </svg>
                <span>Cerca</span>
              </button>
            </div>
          </div>
        </form>
      </section>

      <!-- Sezione elenco spazi disponibili -->
      <section aria-labelledby="titolo-spazi" class="space-y-4">
        <div>
          <p class="text-xs font-bold uppercase tracking-wider text-[#2438C8]">
            Spazi disponibili
          </p>
          <h2 id="titolo-spazi" class="text-2xl font-bold text-[#141B2D] mt-0.5">
            Dove vuoi studiare?
          </h2>
        </div>

        <!-- Filtri rapidi per categoria -->
        <div role="group" aria-label="Filtra per tipologia di spazio" class="flex flex-wrap gap-2">
          <button
            v-for="cat in categorie"
            :key="cat.valore"
            type="button"
            :aria-pressed="categoriaAttiva === cat.valore"
            @click="selezionaCategoria(cat.valore)"
            class="px-4 py-2 rounded-full text-sm font-semibold border transition-colors"
            :class="categoriaAttiva === cat.valore
              ? 'bg-[#2438C8] text-white border-[#2438C8] shadow-sm'
              : 'bg-white text-slate-700 border-slate-300 hover:bg-slate-50'"
          >
            {{ cat.etichetta }}
          </button>
        </div>

        <!-- Feedback temporaneo al click su Prenota -->
        <div
          v-if="messaggioAzione"
          role="status"
          class="rounded-2xl bg-indigo-50 border border-indigo-200 px-4 py-3 text-sm text-[#1E31B3] flex items-start justify-between gap-3"
        >
          <p>{{ messaggioAzione }}</p>
          <button
            type="button"
            @click="messaggioAzione = ''"
            aria-label="Chiudi avviso"
            class="text-xs font-bold underline shrink-0"
          >
            Chiudi
          </button>
        </div>

        <!-- Stato 1: caricamento -->
        <p v-if="carica" role="status" class="rounded-2xl bg-white border border-slate-200 p-6 text-sm font-medium text-slate-700">
          Caricamento spazi disponibili in corso…
        </p>

        <!-- Stato 2: errore di rete o server -->
        <div v-else-if="errore" role="alert" class="rounded-2xl bg-rose-50 border border-rose-200 p-5 space-y-3">
          <p class="text-sm font-semibold text-rose-900">{{ errore }}</p>
          <button
            type="button"
            @click="aggiornaSpazi"
            class="px-4 py-2 rounded-xl bg-rose-700 hover:bg-rose-800 text-white text-sm font-semibold"
          >
            Riprova
          </button>
        </div>

        <!-- Stato 3: dati caricati (riepilogo + griglia oppure elenco vuoto) -->
        <template v-else>
          <p role="status" class="text-sm text-slate-700">
            <strong>{{ spaziVisibili.length }}</strong>
            {{ spaziVisibili.length === 1 ? 'spazio trovato' : 'spazi trovati' }}
            · <strong>{{ postiLiberiTotali }}</strong> posti liberi complessivi
          </p>

          <ul
            v-if="spaziVisibili.length > 0"
            class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 list-none p-0 m-0"
          >
            <li v-for="spazio in spaziVisibili" :key="spazio.id">
              <space-card :spazio="spazio" @prenota="gestisciPrenota"></space-card>
            </li>
          </ul>

          <div v-else class="rounded-2xl bg-white border border-slate-200 p-6 text-center space-y-3">
            <p class="text-base font-semibold text-[#141B2D]">
              Nessuno spazio disponibile con i filtri selezionati.
            </p>
            <p class="text-sm text-slate-600">
              Prova a cambiare categoria o a ridurre il numero di persone richieste.
            </p>
            <button
              type="button"
              @click="azzeraFiltri"
              class="px-4 py-2 rounded-xl bg-[#2438C8] hover:bg-[#1C2DA6] text-white text-sm font-semibold"
            >
              Azzera filtri
            </button>
          </div>
        </template>
      </section>
    </div>
  `
};
