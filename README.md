# 🛒🧊 Spesa & Frigo

App privata per due persone: lista della spesa, "comprato" con la quantità, situazione di frigo, dispensa e casa
(🟢 c'è, 🟡 sta finendo, 🔴 finito) e ricette che mettono gli ingredienti in lista da sole. Si aggiorna in tempo reale su entrambi i telefoni.

- `spesa/` – l'app (HTML + JS, niente da installare)
- `spesa/config.js` – **l'unico file da modificare**
- `firestore.rules` – le regole che fanno entrare solo voi due
- `index.html` – la pagina di San Valentino (resta com'era)

## Come funziona la privacy
Login con Google + database Firebase. Le regole del database accettano **solo le vostre due email**:
chiunque altro apra il sito vede la pagina di login, e anche se entra con Google riceve "permesso negato"
e non vede né modifica nulla. Firebase è gratuito per questo uso.

## Setup (una volta sola, ~10 minuti)

### 1. Crea il progetto Firebase
1. Vai su https://console.firebase.google.com → **Aggiungi progetto** (Google Analytics: puoi disattivarlo).
2. Menu **Build → Authentication → Inizia → Google → Attiva** → Salva.
3. Menu **Build → Firestore Database → Crea database** → scegli `eur3 (europe-west)` → modalità **produzione**.
4. Sempre in Firestore, scheda **Regole**: incolla il contenuto di `firestore.rules`
   **con le vostre due email** (minuscolo) e premi **Pubblica**.

### 2. Collega l'app
1. Impostazioni progetto (⚙️) → **Le tue app** → icona **`</>`** (Web) → dai un nome → Registra.
2. Copia l'oggetto `firebaseConfig` che ti mostra e incollalo in `spesa/config.js`.
3. Nello stesso file metti le vostre due email in `ALLOWED_EMAILS` (e, se volete, un soprannome in `NICKNAMES`:
   è il nome con cui il sito vi saluta e con cui l'altra persona vi vede negli avvisi).

### 3. Pubblica il sito con GitHub Pages
1. Fai commit/push delle modifiche su `main`.
2. Su GitHub: **Settings → Pages → Source: Deploy from a branch → `main` / `(root)`** → Save.
3. Dopo un minuto il sito è su `https://stelioromagnoli1-oss.github.io/valentine/spesa/`
   (la pagina di San Valentino resta su `.../valentine/`).
4. Torna su Firebase → **Authentication → Impostazioni → Domini autorizzati → Aggiungi dominio** →
   `stelioromagnoli1-oss.github.io`.

### 4. Sul telefono
Apri il link, entra con Google, poi **Condividi → Aggiungi a Home** (iPhone) o
**⋮ → Aggiungi a schermata Home** (Android): sembrerà un'app vera.

## Uso
- **✍️ Scrivimi** (in alto in Spesa, Frigo, Dispensa e Casa): scrivi come a una persona, anche con errori, e premi
  **Invia** (o 🎤 per dettare). Esempi: «ho comprato 2 melanzne, un pacco di tortiglioni e 4 banane», «è finito il latte,
  sta finendo il caffè», «serve lo scottex e le buste della spazzatura», «ho usato 3 uova», «ho preso tutto».
  Ogni prodotto va da solo nel posto giusto: in **Frigo** quello che va in frigo e frutta e verdura, nel **Freezer**
  surgelati, gelati e ghiaccio, in **Dispensa** pasta, pane, scatolame…, in **Casa** pulizia, carta, bagno (se scrivi
  «in frigo» / «in freezer» / «congela il pane» / «in dispensa» / «in bagno» vale quello). Gli errori di battitura e le marche (scottex, fairy, nutella…) vengono ricondotti al
  prodotto giusto. Mentre scrivi vedi cosa ha capito; dopo l'invio c'è il riepilogo con **Annulla** e ✏️ per
  correggere. Se scrivi solo i nomi: in Spesa vanno in lista, nelle altre sezioni sono "comprati".
  Il riconoscimento è in `spesa/smart.js` (lì si possono aggiungere altre marche o modi di dire).
- **🛒 Spesa**: la lista di cosa comprare. **Scorri a destra = comprato**, **scorri a sinistra = togli**,
  oppure tocca il cerchio per scegliere quante ne hai prese. Quando la lista si svuota parte la festa 🎉.
- **🧊 Frigo / 🥫 Dispensa / 🏠 Casa**: in alto c'è il mobile in 3D. Le ante si aprono da sole e dentro vedi
  solo quello che c'è, diviso per ripiani (🟡 alone giallo = sta finendo). Sull'anta chiusa il post-it dice cosa manca.
  Sotto ci sono tre elenchi: 🔴 **Mancano**, 🟡 **Stanno finendo**, 🟢 **Ci sono**, con `+` / `−` e 🛒 per metterli
  in lista ("Tutti in lista" li aggiunge tutti insieme). Tocca un prodotto per modificarlo, il **+ rosa** per aggiungerne uno.
- **❄️ Freezer**: in Frigo, sopra il mobile, c'è l'interruttore **🧊 Frigo / ❄️ Freezer**. Il freezer ha il suo mobile
  ghiacciato a cassetti (gelati, piatti pronti, carne e pesce, verdure, altro). La prima volta surgelati, gelati e
  ghiaccio vengono spostati lì da soli.
- **Trascina per spostare**: tieni premuto un prodotto (nel mobile o negli elenchi) e trascinalo. In basso compare una
  barra con 🧊 Frigo, ❄️ Freezer, 🥫 Dispensa, 🏠 Casa e 🛒 In lista: lascialo lì e si sposta (con **Annulla**).
  Puoi anche lasciarlo sui pulsanti Frigo / Freezer in alto. Col mouse basta trascinare.
- **💡 Suggerimenti**: più di 400 ricette divise per categoria (colazione, primi, secondi, contorni, snack, dolci…),
  con dosi per 2 persone (si possono cambiare). Prima compaiono quelle per cui avete già gli ingredienti.
  Filtri: "Puoi farle ora", "Manca poco", "🌀 Friggitrice ad aria", "📱 Virali sui social", "Veloci", "Preferite"
  (❤️, condivise tra voi due). Il 🎲 chiede prima la categoria e poi pesca una ricetta; dentro la ricetta il 🎲
  ne pesca un'altra dello stesso tipo. Nella ricetta sono già spuntati gli ingredienti che mancano: **Metti in lista**
  li aggiunge alla spesa con le quantità (se un ingrediente è già in lista le quantità si sommano).
- Ogni sezione ha il suo colore: rosa Spesa, azzurro Frigo, caramello Dispensa, verde acqua Casa, lilla Suggerimenti.
- Quasi ogni azione ha **Annulla** nel messaggio in basso. Quando l'altra persona cambia qualcosa compare
  un avviso ("💕 Missi ha comprato il latte").
- L'elenco dei prodotti suggeriti è in `spesa/products.js`, le ricette in `spesa/recipes.js`
  (il formato è spiegato in cima al file: per aggiungerne una basta scriverla lì; `af` = friggitrice ad aria,
  `tt` = virale sui social).

> Nota: i valori in `config.js` non sono segreti (Firebase è fatto così), quindi va bene anche se
> il repository è pubblico. La sicurezza la fanno le regole di Firestore.

## Aggiornare il codice
Quando modifichi i file in `spesa/`, aumenta il numero `?v=` (in `index.html` e negli `import` in cima
a `app.js`): così i telefoni scaricano subito la versione nuova invece di usare quella in memoria.
I suggerimenti automatici dei prodotti sono in `spesa/products.js`.
