<?php
/**
 * Endpoint GET /api/spaces.php
 * Restituisce gli spazi del Campus di Cesena con filtri opzionali.
 *
 * Passo 1: utilizza un elenco iniziale in PHP (stile guida del corso, pp. 14 e 18)
 * così il frontend è subito verificabile. Nel Passo 2 verrà collegato a MySQLi.
 */

header('Content-Type: application/json; charset=utf-8');

/**
 * Invia una risposta JSON con codice HTTP esplicito.
 */
function rispondi(int $status, array $dati): void {
    http_response_code($status);
    echo json_encode($dati, JSON_UNESCAPED_UNICODE);
}

// Accetta solo richieste GET in questo primo passo
if ($_SERVER['REQUEST_METHOD'] !== 'GET') {
    header('Allow: GET');
    rispondi(405, ['errore' => 'Metodo non consentito. Usa GET.']);
    exit;
}

// Lettura e validazione dei parametri GET opzionali
$categoria = $_GET['categoria'] ?? '';
$personeRaw = $_GET['persone'] ?? '';
$data = $_GET['data'] ?? '';
$orario = $_GET['orario'] ?? '';

if (!is_string($categoria) || !is_string($personeRaw) || !is_string($data) || !is_string($orario)) {
    rispondi(400, ['errore' => 'I parametri di ricerca devono essere stringhe.']);
    exit;
}

$categoria = trim($categoria);
$personeRaw = trim($personeRaw);
$data = trim($data);
$orario = trim($orario);

$categorieValide = ['', 'tutte', 'aula_studio', 'aula_libera', 'biblioteca'];
if (!in_array($categoria, $categorieValide, true)) {
    rispondi(400, ['errore' => 'Categoria non valida.']);
    exit;
}

$personeMinime = 1;
if ($personeRaw !== '') {
    if (!ctype_digit($personeRaw) || (int) $personeRaw < 1 || (int) $personeRaw > 100) {
        rispondi(400, ['errore' => 'Il numero di persone deve essere un intero tra 1 e 100.']);
        exit;
    }
    $personeMinime = (int) $personeRaw;
}

if ($data !== '' && !preg_match('/^\d{4}-\d{2}-\d{2}$/', $data)) {
    rispondi(400, ['errore' => 'Formato data non valido. Atteso YYYY-MM-DD.']);
    exit;
}

// Catalogo iniziale fedele al mockup "Campus Space — Cesena"
$spazi = [
    [
        'id' => 1,
        'nome' => 'Aula Studio A',
        'categoria' => 'aula_studio',
        'categoria_etichetta' => 'Aula studio',
        'ubicazione' => 'Campus, Piano Terra',
        'posti_totali' => 24,
        'posti_liberi' => 18,
        'stato' => 'disponibile'
    ],
    [
        'id' => 2,
        'nome' => 'Aula 2.4',
        'categoria' => 'aula_libera',
        'categoria_etichetta' => 'Aula libera',
        'ubicazione' => 'Blocco B, 2° Piano',
        'posti_totali' => 40,
        'posti_liberi' => 40,
        'stato' => 'disponibile'
    ],
    [
        'id' => 3,
        'nome' => 'Biblioteca Centrale',
        'categoria' => 'biblioteca',
        'categoria_etichetta' => 'Biblioteca',
        'ubicazione' => 'Piazza Aldo Moro, 90',
        'posti_totali' => 60,
        'posti_liberi' => 9,
        'stato' => 'disponibile'
    ],
    [
        'id' => 4,
        'nome' => 'Aula Studio B',
        'categoria' => 'aula_studio',
        'categoria_etichetta' => 'Aula studio',
        'ubicazione' => 'Campus, 1° Piano',
        'posti_totali' => 16,
        'posti_liberi' => 4,
        'stato' => 'disponibile'
    ],
    [
        'id' => 5,
        'nome' => 'Aula 3.1',
        'categoria' => 'aula_libera',
        'categoria_etichetta' => 'Aula libera',
        'ubicazione' => 'Blocco C, 3° Piano',
        'posti_totali' => 30,
        'posti_liberi' => 0,
        'stato' => 'esaurito'
    ],
    [
        'id' => 6,
        'nome' => 'Sala Lettura Silenziosa',
        'categoria' => 'biblioteca',
        'categoria_etichetta' => 'Biblioteca',
        'ubicazione' => 'Biblioteca, Ala Nord',
        'posti_totali' => 20,
        'posti_liberi' => 12,
        'stato' => 'disponibile'
    ]
];

// Filtro lato server con indici consecutivi ($risultati[] = ...)
$risultati = [];
foreach ($spazi as $spazio) {
    $matchCategoria = ($categoria === '' || $categoria === 'tutte' || $spazio['categoria'] === $categoria);
    $matchPosti = ($spazio['posti_liberi'] >= $personeMinime) || ($personeMinime === 1);

    if ($matchCategoria && $matchPosti) {
        $risultati[] = $spazio;
    }
}

rispondi(200, $risultati);
