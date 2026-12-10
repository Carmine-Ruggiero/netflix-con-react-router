# Se apri il progetto da ZIP

Lo ZIP di GitHub non contiene il file `.env`, perché contiene le chiavi personali ed è escluso da Git. Per far funzionare il progetto, dalla cartella che contiene `package.json` devi eseguire questi due passaggi:

1. **Crea il file `.env`** copiando l'esempio:
   ```
   copy .env.example .env
   ```
   Poi aprilo e inserisci i tuoi valori veri di `VITE_OMDB_KEY` e `VITE_STRIVE_TOKEN`, senza spazi attorno al `=` e senza virgolette.

2. **Avvia il progetto**:
   ```
   npm run dev
   ```
   Poi apri nel browser l'indirizzo che compare nel terminale (di solito `http://localhost:5173`).

Se usi Mac o Linux, al posto di `copy` scrivi `cp .env.example .env`.

Se la cartella `node_modules` non c'è, esegui prima `npm install`.








🎬 Netflix clone 

Clone in stile Netflix realizzato in React: una pagina "TV Shows" con righe di locandine divise per saga, ricerca, filtro per genere e una modale per leggere, aggiungere ed eliminare le recensioni di ogni film.

✨ Funzionalità
Navbar con logo, menu di navigazione e campo di ricerca
Titolo di pagina con menu a tendina Genres per filtrare i contenuti
Tre righe di locandine per saga: Harry Potter, Avengers, Star Wars
Footer con link e informazioni
Modale del film: si apre al clic su una locandina e mostra
l'elenco delle recensioni (stelle, testo, email dell'autore, cestino per eliminare)
un form per inserire una nuova recensione (voto da 1 a 5 + pulsante Invia)
Gestione del caricamento e degli errori durante le chiamate di rete.

# 🛠️ Tecnologie
- React (componenti a classe)
- JavaScript (ES6+)
-Bootstrap / React-Bootstrap
-Fetch API con AbortController
-API OMDb per i dati dei film
-API comments per le recensioni
-Vite

📁 Struttura del progetto
Progetto-settimana-9
├── src/
│   ├── api/
│   │   ├── comments.js    # getComments, postComment, deleteComment
│   │   └── omdb.js        # chiamate all'API OMDb per i film
│   ├── components/
│   │   ├── Gallery.jsx    # riga di locandine per saga
│   │   ├── MovieModal.jsx # modale con recensioni e form
│   │   ├── MyFooter.jsx   # footer con link
│   │   ├── MyNavbar.jsx   # barra di navigazione e ricerca
│   │   └── Stars.jsx      # visualizzazione del voto a stelle
│   ├── App.css            # stili globali
│   ├── App.jsx            # componente principale
│   └── main.jsx           # entry point
├── .env.example           # modello delle variabili d'ambiente
├── .gitignore
├── index.html
├── package.json
└── vite.config.js
🧠 Come funziona
# App.jsx #

Componente a classe che tiene lo state principale:

State	Descrizione
genre	genere selezionato nel menu Genres
search	testo digitato nella barra di ricerca
large	modalità di visualizzazione delle locandine
selectedMovie	film cliccato, da mostrare nella modale (o null)

Passa questi valori e le relative funzioni ai componenti figli tramite props.

Gallery
Riceve il nome della saga e scarica i film da OMDb (tramite api/omdb.js) con una fetch nel ciclo di vita del componente. Usa un AbortController per annullare la richiesta se il componente viene smontato, e setState per salvare film, stato di caricamento ed eventuali errori. Al clic su una locandina chiama la funzione che imposta selectedMovie.

MovieModal

Componente a classe con tre operazioni:

GET: all'apertura carica le recensioni del film
POST: all'invio del form salva la nuova recensione (voto 1-5 + testo)
DELETE: il cestino elimina la recensione corrispondente

Dopo ogni POST o DELETE la lista viene aggiornata.

api/omdb.js

Contiene le chiamate all'API OMDb per cercare i film di ogni saga, così Gallery non deve conoscere URL e chiave API.

api/comments.js

Raccoglie le chiamate per le recensioni in tre funzioni riutilizzabili:
- getComments(movieId)
- postComment(comment)
- deleteComment(commentId)

🚀 Installazione e avvio
bash
# 1. Clona il repository
git clone <URL-DEL-TUO-REPO>

# 2. Entra nella cartella
cd Progetto-settimana-9

# 3. Installa le dipendenze
npm install

# 4. Avvia il server di sviluppo
npm run dev

L'app sarà disponibile su http://localhost:5173.

Variabili d'ambiente

Copia il file di esempio e inserisci le tue chiavi (il file .env è nel .gitignore, non committarlo!):

bash
cp .env.example .env

Poi apri .env e compila i valori. Puoi ottenere una chiave gratuita su omdbapi.com.



🔮 Possibili sviluppi
Passare ai componenti funzionali con gli hook (useState, useEffect)
Aggiungere la modifica delle recensioni
Aggiungere routing con React Router
Salvare i film preferiti

👤 Autore
Carmine-Ruggiero GitHub [https://github.com/Carmine-Ruggiero/Progetto-settimana-9]