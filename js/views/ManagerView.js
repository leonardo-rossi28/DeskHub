/**
 * Vista "Area Gestore" (scheletro Passo 1, verrà protetta e collegata alle API CRUD).
 */
export default {
  name: 'ManagerView',
  props: {
    utente: {
      type: Object,
      default: null
    }
  },
  template: `
    <section aria-labelledby="titolo-gestione" class="space-y-6">
      <div>
        <p class="text-xs font-bold uppercase tracking-wider text-[#2438C8]">Amministrazione campus</p>
        <h1 id="titolo-gestione" class="text-2xl sm:text-3xl font-extrabold text-[#141B2D] mt-0.5">
          Area Gestore
        </h1>
        <p class="text-sm text-slate-600 mt-1">
          Gestisci spazi, capienze e prenotazioni del Campus di Cesena.
        </p>
      </div>

      <div class="rounded-2xl bg-white border border-[#E2E5DC] p-6 space-y-2">
        <p class="text-base font-semibold text-[#141B2D]">Accesso riservato al gestore</p>
        <p class="text-sm text-slate-600">
          Questa sezione sarà protetta dal controllo ruolo su sessione PHP e permetterà di creare/modificare gli spazi e annullare le prenotazioni.
        </p>
      </div>
    </section>
  `
};
