/**
 * Vista "Profilo / Accedi" (scheletro Passo 1, verrà collegata ad api/auth.php).
 */
export default {
  name: 'ProfileView',
  props: {
    utente: {
      type: Object,
      default: null
    }
  },
  template: `
    <section aria-labelledby="titolo-profilo" class="space-y-6 max-w-xl">
      <div>
        <p class="text-xs font-bold uppercase tracking-wider text-[#2438C8]">Account campus</p>
        <h1 id="titolo-profilo" class="text-2xl sm:text-3xl font-extrabold text-[#141B2D] mt-0.5">
          Profilo e accesso
        </h1>
        <p class="text-sm text-slate-600 mt-1">
          Accedi con uno degli account di prova (Studente, Docente o Gestore).
        </p>
      </div>

      <div class="rounded-2xl bg-white border border-[#E2E5DC] p-6 space-y-2">
        <p class="text-base font-semibold text-[#141B2D]">Autenticazione in arrivo al prossimo passo</p>
        <p class="text-sm text-slate-600">
          Qui inseriremo il form di login collegato a sessioni PHP con <code>password_verify</code> e protezione CSRF.
        </p>
      </div>
    </section>
  `
};
