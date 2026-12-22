/**
 * Modulo centralizzato per le chiamate Fetch verso gli endpoint PHP.
 * Segue le convenzioni del corso: controllo r.ok, parsing JSON e gestione errori esplicita.
 */

export async function caricaSpazi(filtri = {}) {
  const params = new URLSearchParams();

  if (filtri.data) {
    params.set('data', filtri.data);
  }
  if (filtri.orario && filtri.orario !== 'tutti') {
    params.set('orario', filtri.orario);
  }
  if (filtri.persone) {
    params.set('persone', String(filtri.persone));
  }
  if (filtri.categoria && filtri.categoria !== 'tutte') {
    params.set('categoria', filtri.categoria);
  }

  const query = params.toString();
  const url = query ? `./api/spaces.php?${query}` : './api/spaces.php';

  const risposta = await fetch(url, {
    headers: { Accept: 'application/json' }
  });

  if (!risposta.ok) {
    let messaggio = `Errore HTTP ${risposta.status}`;
    try {
      const dettaglio = await risposta.json();
      if (dettaglio && typeof dettaglio.errore === 'string') {
        messaggio = dettaglio.errore;
      }
    } catch {
      // Mantiene il messaggio HTTP generico se il corpo non è JSON
    }
    throw new Error(messaggio);
  }

  const dati = await risposta.json();
  if (!Array.isArray(dati)) {
    throw new Error('Formato risposta non valido: atteso un elenco di spazi.');
  }

  return dati;
}
