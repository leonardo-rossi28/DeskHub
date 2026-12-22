/**
 * Vista "Le mie prenotazioni" (scheletro Passo 1, verrà completata con API MySQL).
 */
export default {
  name: 'BookingsView',
  props: {
    utente: {
      type: Object,
      default: null
    }
  },
  template: `
    <section aria-labelledby="titolo-prenotazioni" class="space-y-6">
      <div class="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <p class="text-xs font-bold uppercase tracking-wider text-[#2438C8]">La tua agenda</p>
          <h1 id="titolo-prenotazioni" class="text-2xl sm:text-3xl font-extrabold text-[#141B2D] mt-0.5">
            Le mie prenotazioni
          </h1>
          <p class="text-sm text-slate-600 mt-1">
            Consulta e gestisci gli spazi che hai riservato.
          </p>
        </div>

        <router-link
          to="/"
          class="inline-flex items-center justify-center px-5 py-2.5 rounded-xl bg-[#2438C8] hover:bg-[#1C2DA6] text-white text-sm font-semibold shadow-sm transition-colors self-start sm:self-auto"
        >
          + Nuova prenotazione
        </router-link>
      </div>

      <div class="rounded-2xl bg-white border border-[#E2E5DC] p-6 space-y-2">
        <p class="text-base font-semibold text-[#141B2D]">Sezione in preparazione</p>
        <p class="text-sm text-slate-600">
          Nei prossimi passi collegheremo questa pagina al login PHP e al database MySQL per visualizzare e cancellare le tue prenotazioni reali.
        </p>
      </div>
    </section>
  `
};
