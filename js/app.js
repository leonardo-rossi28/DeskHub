import router from './router/index.js';
import AppHeader from './components/AppHeader.js';
import MobileNav from './components/MobileNav.js';

/**
 * Istanza principale Vue 3 con Options API (stile guida del corso, pp. 10-11 e 17).
 */
const app = Vue.createApp({
  data() {
    return {
      // Nel Passo 3 verrà popolato dalla sessione PHP (/api/auth.php)
      utenteCorrente: null
    };
  }
});

// Registrazione globale dei componenti di layout prima di mount()
app.component('app-header', AppHeader);
app.component('mobile-nav', MobileNav);

app.use(router);
app.mount('#app');
