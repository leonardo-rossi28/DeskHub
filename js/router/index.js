import SearchView from '../views/SearchView.js';
import BookingsView from '../views/BookingsView.js';
import ManagerView from '../views/ManagerView.js';
import ProfileView from '../views/ProfileView.js';

/**
 * Configurazione Vue Router 4 (obbligatorio, cronologia Hash come da guida del corso p. 11).
 * Aggiorna il titolo della pagina e sposta il focus sul contenuto principale a ogni cambio rotta.
 */
const routes = [
  {
    path: '/',
    name: 'cerca',
    component: SearchView,
    meta: { title: 'Cerca spazi' }
  },
  {
    path: '/prenotazioni',
    name: 'prenotazioni',
    component: BookingsView,
    meta: { title: 'Le mie prenotazioni' }
  },
  {
    path: '/gestione',
    name: 'gestione',
    component: ManagerView,
    meta: { title: 'Area Gestore' }
  },
  {
    path: '/profilo',
    name: 'profilo',
    component: ProfileView,
    meta: { title: 'Profilo e accesso' }
  },
  {
    path: '/:pathMatch(.*)*',
    redirect: '/'
  }
];

const router = VueRouter.createRouter({
  history: VueRouter.createWebHashHistory(),
  routes
});

let primaNavigazione = true;

router.afterEach(to => {
  const titoloPagina = to.meta && to.meta.title ? to.meta.title : 'Campus Space';
  document.title = `${titoloPagina} — Campus Space Cesena`;

  // Su navigazioni successive alla prima, porta il focus su <main> per screen reader e tastiera
  if (primaNavigazione) {
    primaNavigazione = false;
    return;
  }

  Vue.nextTick(() => {
    const main = document.getElementById('contenuto-principale');
    if (main) {
      main.focus();
    }
  });
});

export default router;
