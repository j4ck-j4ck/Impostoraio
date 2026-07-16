/* =========================================================================
   L'IMPOSTORE - logica di gioco
   Struttura: STATO GLOBALE -> RENDER FUNCTIONS -> EVENT HANDLERS
   La UI (CSS) è volutamente minimale: le classi sono pensate per essere
   ri-stilizzate facilmente da style.css.
   ========================================================================= */

/* =========================================================================
   1. BANCA DELLE PAROLE
   Ogni voce è [parola, indizio]. L'indizio è ciò che vede l'impostore:
   una parola vicina per tema ma diversa, per creare ambiguità nel gioco.
   Aggiungi/modifica liberamente le categorie e le parole qui sotto.
   ========================================================================= */
const CATEGORIES = {
  "Oggetti": [
    ["Ombrello", "Impermeabile"],
    ["Chitarra", "Violino"],
    ["Orologio", "Legale"],
    ["Zaino", "tasche"],
    ["Occhiali", "Lenti"],
    ["Bicicletta", "Monopattino"],
    ["Chiave", "Lucchetto"],
    ["Specchio", "Finestra"],
    ["Candela", "olio"],
    ["Forbici", "Coltello"],
    ["Ombrellone", "Sdraio"],
    ["Telefono", "Tablet"],
    ["Cuscino", "Coperta"],
    ["Sedia", "Panchina"],
    ["Libro", "Rivista"],
    ["Martello", "Chiodo"],
    ["Cacciavite", "Vite"],
    ["Spazzolino", "Dentifricio"],
    ["Dentifricio", "Menta"],
    ["Frigorifero", "Freddo"],
    ["Forno", "Calore"],
    ["Pentola", "Coperchio"],
    ["Padella", "Frittura"],
    ["Caffè", "Tazzina"],
    ["Pizza", "Mozzarella"],
    ["Gelato", "Cono"],
    ["Valigia", "Viaggio"],
    ["Passaporto", "Frontiera"],
    ["Aereo", "Pista"],
    ["Treno", "Binario"],
    ["Nave", "Porto"],
    ["Automobile", "Volante"],
    ["Semaforo", "Incrocio"],
    ["Casco", "Protezione"],
    ["Torcia", "Luce"],
    ["Batteria", "Energia"],
    ["Telecomando", "Televisore"],
    ["Computer", "Tastiera"],
    ["Mouse", "Cavo"],
    ["Fotocamera", "Obiettivo"],
    ["Microfono", "Voce"],
    ["Albero", "Foglie"],
    ["Fiore", "Petali"],
    ["Montagna", "Fonte d'acqua"],
    ["Spiaggia", "Sabbia"],
    ["Luna", "Notte"],
    ["Sole", "Raggi"],
    ["Neve", "Fiocco"],
    ["Fulmine", "Temporale"],
    ["Arcobaleno", "Colori"]
  ],
  "Luoghi": [
    ["Spiaggia", "Piscina"],
    ["Montagna", "Collina"],
    ["Aeroporto", "Stazione"],
    ["Ospedale", "Farmacia"],
    ["Biblioteca", "Libreria"],
    ["Cinema", "Teatro"],
    ["Ristorante", "Bar"],
    ["Supermercato", "Mercato"],
    ["Scuola", "Università"],
    ["Chiesa", "Museo"],
    ["Parco", "Giardino"],
    ["Deserto", "Savana"],
    ["Isola", "Penisola"],
    ["Castello", "Palazzo"],
    ["Stadio", "Palestra"],
    ["Fiume", "Sponda"],
    ["Mare", "Oceano"],
    ["Bosco", "Foresta"],
    ["Giungla", "Foresta"],
    ["Città", "Piazza"],
    ["Villaggio", "Vacanze"],
    ["Piazzale", "Cortile"],
    ["Strada", "Viale"],
    ["Ponte", "Stretto"],
    ["Porto", "Molo"],
    ["Cascata", "Montagna"],
    ["Fattoria", "Cascina"],
    ["Zoo", "Acquario"],
    ["Campeggio", "Villaggio turistico"],
    ["Hotel", "Soggiorno"],
    ["Appartamento", "Soggiorno"],
    ["Attico", "Mansarda"],
    ["Balcone", "Vista"],
    ["Corridoio", "Quadri"],
    ["Cucina", "Soggiorno"],
    ["Camera da letto", "Camera d’albergo"],
    ["Bagno", "Fila"],
    ["Negozio", "Boutique"],
    ["Centro commerciale", "Supermercato"],
    ["Edicola", "Tabaccheria"],
    ["Panetteria", "Pasticceria"],
    ["Macelleria", "Salumeria"],
    ["Gelateria", "Granita"],
    ["Pizzeria", "Trattoria"],
    ["Bar", "Caffetteria"],
    ["Discoteca", "Pub"],
    ["Palestra", "Sauna"],
    ["Campo da tennis", "Terra"],
    ["Luna park", "Parco acquatico"],
    ["Planetario", "Osservatorio"]
  ],
  "Personaggi Famosi": [
    ["Leonardo da Vinci", "Genio"],
    ["Michelangelo", "Scultura"],
    ["Albert Einstein", "Fisica"],
    ["Isaac Newton", "Scienza"],
    ["Napoleone Bonaparte", "Conquista"],
    ["Giulio Cesare", "Impero"],
    ["Cristoforo Colombo", "Oceano"],
    ["Marco Polo", "Viaggio"],
    ["William Shakespeare", "Teatro"],
    ["Dante Alighieri", "Poesia"],
    ["Michael Jordan", "Ventitre"],
    ["Kobe Bryant", "NBA"],
    ["Elvis Presley", "Rock"],
    ["Freddie Mercury", "Voce"],
    ["Cleopatra", "Regina"],
    ["Nefertiti", "Egitto"],
    ["Nelson Mandela", "Libertà"],
    ["Martin Luther King", "Diritti civili"],
    ["Steve Jobs", "Tecnologia"],
    ["Bill Gates", "Informatica"],
    ["Pablo Picasso", "Arte"],
    ["Salvador Dalí", "Surrealismo"],
    ["Vincent van Gogh", "Pittura"],
    ["Frida Kahlo", "Ritratti"],
    ["Claude Monet", "Impressionismo"],
    ["Andy Warhol", "Popolo"],
    ["Wolfgang Amadeus Mozart", "Musica"],
    ["Ludwig van Beethoven", "Compositore"],
    ["Johann Sebastian Bach", "Barocco"],
    ["Antonio Vivaldi", "Violino"],
    ["Galileo Galilei", "Astronomia"],
    ["Niccolò Copernico", "Sole"],
    ["Charles Darwin", "Natura"],
    ["Marie Curie", "Chimica"],
    ["Nikola Tesla", "Elettricità"],
    ["Thomas Edison", "Invenzioni"],
    ["Stephen Hawking", "Cosmo"],
    ["Mahatma Gandhi", "Pace"],
    ["Madre Teresa", "Carità"],
    ["Che Guevara", "Rivoluzione"],
    ["Giovanna d'Arco", "Coraggio"],
    ["Usain Bolt", "Velocità"],
    ["Carl Lewis", "Atletica"],
    ["Pelé", "Calcio"],
    ["Diego Maradona", "Argentina"],
    ["Lionel Messi", "Barcellona"],
    ["Cristiano Ronaldo", "Juventus"],
    ["Muhammad Ali", "Boxe"],
    ["Bruce Lee", "Arti marziali"],
  ],
  "Animali": [
    ["Leone", "Felino"],
    ["Tigre", "Predatore"],
    ["Elefante", "Zanne"],
    ["Rinoceronte", "Corno"],
    ["Delfino", "Pinna"],
    ["Squalo", "Oceano"],
    ["Aquila", "Ali"],
    ["Falco", "Caccia"],
    ["Pinguino", "Antartide"],
    ["Foca", "Ghiaccio"],
    ["Serpente", "Denti"],
    ["Lucertola", "Squame"],
    ["Gorilla", "Foresta"],
    ["Scimpanzé", "Intelligenza"],
    ["Canguro", "Tasca"],
    ["Koala", "Eucalipto"],
    ["Lupo", "Branco"],
    ["Volpe", "Campagna"],
    ["Orso", "Russia"],
    ["Panda", "Cina"],
    ["Cavallo", "Salto"],
    ["Zebra", "Zoccoli"],
    ["Tartaruga", "Carapace"],
    ["Coccodrillo", "Palude"],
    ["Farfalla", "Ore"],
    ["Libellula", "Palude"],
    ["Gufo", "Notte"],
    ["Pipistrello", "Notte"],
    ["Polpo", "Astuzia"],
    ["Medusa", "Tentacoli"],
    ["Ghepardo", "Velocità"],
    ["Leopardo", "Macchie"],
    ["Iena", "Carogna"],
    ["Cammello", "Deserto"],
    ["Dromedario", "Sella"],
    ["Bisonte", "Sbuffare"],
    ["Alce", "Foresta"],
    ["Cervo", "Palchi"],
    ["Scoiattolo", "Nocciola"],
    ["Riccio", "Bosco"],
    ["Castoro", "Fiume"],
    ["Lontra", "Fiume"],
    ["Fenicottero", "Laguna"],
    ["Pavone", "Coda"],
    ["Pappagallo", "Cenere"],
    ["Cigno", "Morte"],
    ["Gabbiano", "Becco"],
    ["Camaleonte", "Mimetismo"],
    ["Ippopotamo", "Fiume"],
    ["Bufalo", "Mandria"]
  ],
  "Cibo": [
    ["Pizza", "Legna"],
    ["Sushi", "Taglio"],
    ["Gelato", "Sorbetto"],
    ["Hamburger", "Patatine"],
    ["Tiramisù", "Teglia"],
    ["Lasagne", "Strati"],
    ["Croissant", "Burro"],
    ["Paella", "Risotto"],
    ["Taco", "Messico"],
    ["Cioccolato", "Nutella"],
    ["Formaggio", "Fori"],
    ["Popcorn", "Caramello"],
    ["Miele", "Acacia"],
    ["Insalata", "Pirofila"],
    ["Panino", "Toast"],
    ["Pizza", "Cornice"],
    ["Pasta", "Primo"],
    ["Sushi", "Riso"],
    ["Ramen", "Brodo"],
    ["Gelato", "Ghiaccio"],
    ["Sorbetto", "Frutta"],
    ["Hamburger", "Cetriolo"],
    ["Hot dog", "Senape"],
    ["Tiramisù", "Dessert"],
    ["Panna cotta", "Cucchiaio"],
    ["Lasagne", "Strati"],
    ["Cannelloni", "Ripieno"],
    ["Croissant", "Sfoglia"],
    ["Brioche", "Colazione"],
    ["Paella", "Zafferano"],
    ["Risotto", "Cremoso"],
    ["Taco", "Messico"],
    ["Burrito", "Tortilla"],
    ["Cioccolato", "Cacao"],
    ["Nutella", "Crema"],
    ["Formaggio", "Latticino"],
    ["Yogurt", "Fermenti"],
    ["Popcorn", "Mais"],
    ["Patatine", "Croccante"],
    ["Miele", "Api"],
    ["Marmellata", "Confettura"],
    ["Insalata", "Verdure"],
    ["Minestrone", "Zuppa"],
    ["Panino", "Farcito"],
    ["Toast", "Pane"],
    ["Gnocchi", "Patate"],
    ["Ravioli", "Ripieno"],
    ["Carbonara", "Guanciale"],
    ["Amatriciana", "Pomodoro"],
    ["Pesto", "Basilico"],
    ["Mozzarella", "Latte"],
    ["Parmigiano", "Stagionato"],
    ["Prosciutto", "Salume"],
    ["Salame", "Affettato"],
    ["Salsiccia", "Griglia"],
    ["Focaccia", "Lievitata"],
    ["Kebab", "Spiedo"],
    ["Falafel", "Ceci"],
    ["Couscous", "Granelli"],
    ["Crepes", "Padella"],
    ["Waffle", "Colazione"],
    ["Cheesecake", "Formaggio"],
    ["Brownie", "Dolce"],
    ["Donut", "Glassa"],
    ["Muffin", "Pirottino"]
  ],
  "Sport": [
    ["Calcio", "Squadra"],
    ["Rugby", "Contatto"],
    ["Tennis", "Racchetta"],
    ["Badminton", "Volano"],
    ["Nuoto", "Corsia"],
    ["Tuffi", "Trampolino"],
    ["Basket", "Canestro"],
    ["Pallavolo", "Rete"],
    ["Sci", "Neve"],
    ["Snowboard", "Pista"],
    ["Boxe", "Guantoni"],
    ["Judo", "Tatami"],
    ["Ciclismo", "Pedali"],
    ["Maratona", "Resistenza"],
    ["Golf", "Buca"],
    ["Bowling", "Birilli"],
    ["Pattinaggio", "Ghiaccio"],
    ["Danza", "Coreografia"],
    ["Scherma", "Fioretto"],
    ["Karate", "Kimono"],
    ["Vela", "Vento"],
    ["Canottaggio", "Remi"],
    ["Arrampicata", "Parete"],
    ["Trekking", "Sentiero"],
    ["Formula 1", "Circuito"],
    ["MotoGP", "Moto"],
    ["Baseball", "Mazza"],
    ["Cricket", "Lancio"],
    ["Surf", "Onda"],
    ["Windsurf", "Vela"],
    ["Pallanuoto", "Piscina"],
    ["Hockey", "Stick"],
    ["Curling", "Pietra"],
    ["Equitazione", "Frustino"],
    ["Taekwondo", "Calci"],
    ["Lotta", "Tappeto"],
    ["Triathlon", "Disciplina"],
    ["Pesistica", "Bilanciere"],
    ["Bodybuilding", "Muscoli"],
    ["Parkour", "Tetti"],
    ["Biliardo", "Stecca"],
    ["Freccette", "Bersaglio"],
    ["Skateboard", "Rampa"],
    ["BMX", "Acrobazie"],
    ["Paracadutismo", "Caduta"],
    ["Parapendio", "Volo"],
    ["Ping-Pong", "Tavolo"],
    ["Softball", "Diamante"],
    ["Pugilato", "Ring"],
    ["Biathlon", "Bersaglio"]
]
};

/* =========================================================================
   2. STATO GLOBALE
   ========================================================================= */
let state = null;

// Evita che la stessa parola esca due volte di fila nella stessa sessione
// del browser (si resetta se il mazzo si esaurisce, o al reload pagina).
let usedWords = new Set();

function createInitialState() {
  return {
    screen: "setup", // setup | reveal | discussion | voting | results | guess | reveal-word
    players: [], // [{id, name}]  ordine di iscrizione = ordine di turno
    numImpostors: 1,
    selectedCategories: Object.keys(CATEGORIES), // tutte selezionate di default
    turnOrder: [], // array di id giocatori, ordine di iscrizione
    assignments: {}, // id -> { role: 'crew'|'impostor', display: string }
    secretWord: null, // { word, clue, category }
    currentRevealIndex: 0,
    votes: {}, // voterId -> votedForId
    currentVoterIndex: 0,
    pendingVote: null, // id del giocatore selezionato in attesa di conferma
    guesses: {}, // impostorId -> stringa scritta come tentativo
    currentGuessIndex: 0,
  };
}

state = createInitialState();

/* =========================================================================
   3. UTILITY
   ========================================================================= */
function uid() {
  return "p" + Math.random().toString(36).slice(2, 9);
}

function shuffle(array) {
  const a = [...array];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

function escapeHtml(str) {
  const div = document.createElement("div");
  div.textContent = str;
  return div.innerHTML;
}

function maxImpostorsFor(playerCount) {
  // Garantisce almeno 2 "innocenti" in gioco
  return Math.max(1, playerCount - 2);
}

/* =========================================================================
   3bis. MODULO AVATAR
   Flusso: scatta foto (o salta) -> "genera personaggio" -> anteprima -> salva.

   NOTA IMPORTANTE:
   generateRandomAvatar() qui sotto è un generatore PROCEDURALE locale
   (disegna un personaggio casuale su <canvas>, senza usare i pixel della
   foto). Non chiama nessuna AI esterna: farlo richiederebbe una tua API key
   (es. OpenAI Images, Stability AI...) gestita da un piccolo backend, dato
   che non è sicuro tenere chiavi API nel codice JS del browser.
   Per collegare un servizio reale, sostituisci il corpo di
   generateRandomAvatar() con una fetch al tuo endpoint, passandogli
   `photoDataUrl` e restituendo l'URL/dataURL dell'immagine generata.
   ========================================================================= */

const AVATAR_GALLERY_KEY = "impostore_avatar_gallery";

function getAvatarGallery() {
  try {
    return JSON.parse(localStorage.getItem(AVATAR_GALLERY_KEY) || "[]");
  } catch (e) {
    return [];
  }
}

function saveAvatarToGallery(dataUrl) {
  const gallery = getAvatarGallery();
  gallery.unshift(dataUrl);
  const trimmed = gallery.slice(0, 24); // limite per non riempire lo storage
  try {
    localStorage.setItem(AVATAR_GALLERY_KEY, JSON.stringify(trimmed));
  } catch (e) {
    // storage pieno o non disponibile: si ignora silenziosamente
  }
}

// Genera un personaggio cartoon casuale su canvas. Ignora photoDataUrl
// (è il punto in cui collegare una vera generazione AI, vedi nota sopra).
function generateRandomAvatar(photoDataUrl) {
  const size = 240;
  const canvas = document.createElement("canvas");
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext("2d");

  const rand = (arr) => arr[Math.floor(Math.random() * arr.length)];
  const randRange = (min, max) => min + Math.random() * (max - min);

  const bgColors = ["#F6C453", "#7FB3D5", "#F1948A", "#82E0AA", "#BB8FCE", "#F5B7B1", "#85C1E9"];
  const skinColors = ["#F2C29B", "#E0AC79", "#C68863", "#8D5524", "#FFDBAC"];
  const hairColors = ["#2C1B10", "#6B3E26", "#B55239", "#DDBB55", "#1B1B1B", "#8B4513"];
  const hairStyles = ["short", "curly", "bald", "mohawk", "long"];

  // sfondo
  ctx.fillStyle = rand(bgColors);
  ctx.fillRect(0, 0, size, size);

  // viso
  const skin = rand(skinColors);
  ctx.fillStyle = skin;
  ctx.beginPath();
  ctx.ellipse(size / 2, size / 2 + 10, 70, 85, 0, 0, Math.PI * 2);
  ctx.fill();

  // occhi
  ctx.fillStyle = "#2b2b2b";
  const eyeY = size / 2 - 5;
  const eyeSpacing = randRange(28, 38);
  [-1, 1].forEach((dir) => {
    ctx.beginPath();
    ctx.ellipse(size / 2 + dir * eyeSpacing, eyeY, 7, 10, 0, 0, Math.PI * 2);
    ctx.fill();
  });

  // guance
  ctx.fillStyle = "rgba(255,120,120,0.25)";
  [-1, 1].forEach((dir) => {
    ctx.beginPath();
    ctx.ellipse(size / 2 + dir * 45, size / 2 + 20, 10, 7, 0, 0, Math.PI * 2);
    ctx.fill();
  });

  // bocca
  ctx.strokeStyle = "#7a3b2e";
  ctx.lineWidth = 5;
  ctx.lineCap = "round";
  const smile = Math.random() > 0.5;
  ctx.beginPath();
  ctx.arc(size / 2, size / 2 + 30, 22, 0.15 * Math.PI, 0.85 * Math.PI, !smile);
  ctx.stroke();

  // capelli
  const hairColor = rand(hairColors);
  const hairStyle = rand(hairStyles);
  ctx.fillStyle = hairColor;
  if (hairStyle === "short") {
    ctx.beginPath();
    ctx.ellipse(size / 2, size / 2 - 55, 72, 40, 0, Math.PI, 0);
    ctx.fill();
  } else if (hairStyle === "curly") {
    for (let i = 0; i < 10; i++) {
      const angle = (i / 10) * Math.PI - Math.PI;
      const x = size / 2 + Math.cos(angle) * 70;
      const y = size / 2 - 40 + Math.sin(angle) * 30;
      ctx.beginPath();
      ctx.arc(x, y, 14, 0, Math.PI * 2);
      ctx.fill();
    }
  } else if (hairStyle === "mohawk") {
    ctx.beginPath();
    ctx.moveTo(size / 2 - 10, size / 2 - 80);
    ctx.lineTo(size / 2 + 10, size / 2 - 80);
    ctx.lineTo(size / 2 + 16, size / 2 - 30);
    ctx.lineTo(size / 2 - 16, size / 2 - 30);
    ctx.closePath();
    ctx.fill();
  } else if (hairStyle === "long") {
    ctx.beginPath();
    ctx.ellipse(size / 2, size / 2 - 40, 78, 60, 0, Math.PI, 0);
    ctx.fill();
    ctx.fillRect(size / 2 - 78, size / 2 - 40, 20, 100);
    ctx.fillRect(size / 2 + 58, size / 2 - 40, 20, 100);
  }
  // "bald": nessun capello da disegnare

  // occhiali (a volte)
  if (Math.random() > 0.6) {
    ctx.strokeStyle = "#222";
    ctx.lineWidth = 4;
    [-1, 1].forEach((dir) => {
      ctx.beginPath();
      ctx.rect(size / 2 + dir * eyeSpacing - 14, eyeY - 12, 28, 22);
      ctx.stroke();
    });
    ctx.beginPath();
    ctx.moveTo(size / 2 - eyeSpacing + 14, eyeY);
    ctx.lineTo(size / 2 + eyeSpacing - 14, eyeY);
    ctx.stroke();
  }

  return canvas.toDataURL("image/png");
}

function avatarThumbHtml(player, extraClass) {
  if (player && player.avatar) {
    return `<img class="avatar-thumb ${extraClass || ""}" src="${player.avatar}" alt="Avatar di ${escapeHtml(player.name)}" />`;
  }
  return "";
}

// Apre la modale di creazione avatar per un giocatore. Gestisce il proprio
// DOM in autonomia (fuori dal ciclo di render principale) per poter tenere
// aperto lo stream della fotocamera senza che venga distrutto ad ogni
// re-render.
function openAvatarModal(playerId) {
  const player = state.players.find((p) => p.id === playerId);
  if (!player) return;

  let mediaStream = null;
  let capturedPhoto = null;
  let generatedAvatar = null;

  const overlay = document.createElement("div");
  overlay.className = "avatar-modal-overlay";
  overlay.innerHTML = `
    <div class="avatar-modal">
      <button type="button" class="avatar-modal-close" aria-label="Chiudi">×</button>
      <h2>Avatar di ${escapeHtml(player.name)}</h2>
      <div id="avatar-modal-body" class="avatar-modal-body"></div>
    </div>
  `;
  document.body.appendChild(overlay);
  const body = overlay.querySelector("#avatar-modal-body");

  function stopStream() {
    if (mediaStream) {
      mediaStream.getTracks().forEach((t) => t.stop());
      mediaStream = null;
    }
  }

  function closeModal() {
    stopStream();
    overlay.remove();
  }

  overlay.querySelector(".avatar-modal-close").addEventListener("click", closeModal);
  overlay.addEventListener("click", (e) => {
    if (e.target === overlay) closeModal();
  });

  function showEntryStep() {
    const gallery = getAvatarGallery();
    const galleryHtml = gallery.length
      ? `
        <p class="section-hint">Oppure scegli un avatar salvato in precedenza:</p>
        <div class="avatar-gallery-grid">
          ${gallery
            .map(
              (src, i) =>
                `<button type="button" class="avatar-gallery-item" data-gallery-index="${i}">
                   <img src="${src}" alt="Avatar salvato ${i + 1}" />
                 </button>`
            )
            .join("")}
        </div>`
      : "";

    body.innerHTML = `
      <p class="section-hint">Scatta una foto: verrà usata come base per generare un personaggio casuale.</p>
      <button id="start-camera-btn" class="btn btn-primary btn-large">Scatta una foto</button>
      ${galleryHtml}
    `;

    body.querySelector("#start-camera-btn").addEventListener("click", showCameraStep);
    body.querySelectorAll("[data-gallery-index]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const idx = Number(btn.getAttribute("data-gallery-index"));
        player.avatar = gallery[idx];
        closeModal();
        render();
      });
    });
  }

  async function showCameraStep() {
    body.innerHTML = `
      <div class="camera-wrapper">
        <video id="avatar-video" class="avatar-video" autoplay playsinline muted></video>
      </div>
      <p id="camera-error" class="setup-error"></p>
      <button id="capture-btn" class="btn btn-primary btn-large">Scatta foto</button>
      <button id="skip-camera-btn" class="btn btn-secondary">Salta, genera senza foto</button>
    `;
    const video = body.querySelector("#avatar-video");
    const errorEl = body.querySelector("#camera-error");

    try {
      mediaStream = await navigator.mediaDevices.getUserMedia({
        video: { facingMode: "user" },
        audio: false,
      });
      video.srcObject = mediaStream;
    } catch (err) {
      errorEl.textContent =
        "Impossibile accedere alla fotocamera (permesso negato o non disponibile). Puoi comunque generare un personaggio casuale.";
    }

    body.querySelector("#capture-btn").addEventListener("click", () => {
      if (!mediaStream) return;
      const canvas = document.createElement("canvas");
      canvas.width = video.videoWidth || 480;
      canvas.height = video.videoHeight || 480;
      canvas.getContext("2d").drawImage(video, 0, 0, canvas.width, canvas.height);
      capturedPhoto = canvas.toDataURL("image/png");
      stopStream();
      showGenerateStep();
    });

    body.querySelector("#skip-camera-btn").addEventListener("click", () => {
      capturedPhoto = null;
      stopStream();
      showGenerateStep();
    });
  }

  function showGenerateStep() {
    body.innerHTML = `
      ${capturedPhoto ? `<img src="${capturedPhoto}" class="captured-photo-preview" alt="Foto scattata" />` : ""}
      <button id="generate-btn" class="btn btn-primary btn-large">Genera personaggio casuale</button>
      ${capturedPhoto ? `<button id="use-photo-btn" class="btn btn-secondary">Usa questa foto così com'è</button>` : ""}
    `;
    body.querySelector("#generate-btn").addEventListener("click", runGeneration);

    const usePhotoBtn = body.querySelector("#use-photo-btn");
    if (usePhotoBtn) {
      usePhotoBtn.addEventListener("click", () => {
        player.avatar = capturedPhoto;
        saveAvatarToGallery(capturedPhoto);
        closeModal();
        render();
      });
    }
  }

  function runGeneration() {
    body.innerHTML = `<p class="generating-label">Generazione del personaggio in corso…</p>`;
    // Piccolo ritardo simulato: se colleghi una AI reale, qui ci sarà una
    // vera chiamata di rete asincrona al posto del setTimeout.
    setTimeout(() => {
      generatedAvatar = generateRandomAvatar(capturedPhoto);
      showPreviewStep();
    }, 600);
  }

  function showPreviewStep() {
    body.innerHTML = `
      <img src="${generatedAvatar}" class="generated-avatar-preview" alt="Personaggio generato" />
      <div class="avatar-preview-actions">
        <button id="regenerate-btn" class="btn btn-secondary">Non mi piace, rigenera</button>
        <button id="save-avatar-btn" class="btn btn-primary btn-large">Salva questo avatar</button>
        ${capturedPhoto ? `<button id="use-photo-instead-btn" class="btn btn-secondary">Usa invece la foto originale</button>` : ""}
      </div>
    `;
    body.querySelector("#regenerate-btn").addEventListener("click", runGeneration);
    body.querySelector("#save-avatar-btn").addEventListener("click", () => {
      player.avatar = generatedAvatar;
      saveAvatarToGallery(generatedAvatar);
      closeModal();
      render();
    });

    const usePhotoInsteadBtn = body.querySelector("#use-photo-instead-btn");
    if (usePhotoInsteadBtn) {
      usePhotoInsteadBtn.addEventListener("click", () => {
        player.avatar = capturedPhoto;
        saveAvatarToGallery(capturedPhoto);
        closeModal();
        render();
      });
    }
  }

  showEntryStep();
}

/* =========================================================================
   4. LOGICA DI GIOCO: scelta parola + assegnazione ruoli
   ========================================================================= */
function pickWord(selectedCategories) {
  const pool = [];
  selectedCategories.forEach((cat) => {
    (CATEGORIES[cat] || []).forEach(([word, clue]) => {
      pool.push({ word, clue, category: cat });
    });
  });

  let available = pool.filter((w) => !usedWords.has(w.word));
  if (available.length === 0) {
    // mazzo esaurito: si ricomincia
    usedWords.clear();
    available = pool;
  }

  const chosen = available[Math.floor(Math.random() * available.length)];
  usedWords.add(chosen.word);
  return chosen;
}

function assignRoles() {
  const shuffledIds = shuffle(state.players.map((p) => p.id));
  const impostorIds = new Set(shuffledIds.slice(0, state.numImpostors));

  const chosen = pickWord(state.selectedCategories);
  state.secretWord = chosen;

  state.assignments = {};
  state.players.forEach((p) => {
    if (impostorIds.has(p.id)) {
      state.assignments[p.id] = { role: "impostor", display: chosen.clue };
    } else {
      state.assignments[p.id] = { role: "crew", display: chosen.word };
    }
  });

  // L'ordine di turno è l'ordine in cui i giocatori sono stati inseriti
  state.turnOrder = state.players.map((p) => p.id);
  state.currentRevealIndex = 0;
  state.votes = {};
  state.currentVoterIndex = 0;
  state.pendingVote = null;
  state.guesses = {};
  state.currentGuessIndex = 0;
}

function normalizeGuess(str) {
  return str
    .trim()
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "");
}

function impostorsInOrder() {
  return state.turnOrder.filter((id) => state.assignments[id].role === "impostor");
}

function tallyVotes() {
  const counts = {};
  state.players.forEach((p) => (counts[p.id] = 0));
  Object.values(state.votes).forEach((votedId) => {
    counts[votedId] = (counts[votedId] || 0) + 1;
  });
  return state.players
    .map((p) => ({ id: p.id, name: p.name, votes: counts[p.id] || 0 }))
    .sort((a, b) => b.votes - a.votes);
}

/* =========================================================================
   5. RENDER: SETUP
   ========================================================================= */
function renderSetup() {
  const playerItems = state.players
    .map(
      (p, i) => `
      <li class="player-chip" data-player-id="${p.id}">
        <span class="player-avatar-wrap">
          ${p.avatar ? avatarThumbHtml(p) : `<span class="player-order">${i + 1}</span>`}
        </span>
        <span class="player-name">${escapeHtml(p.name)}</span>
        <button type="button" class="avatar-btn" data-avatar-id="${p.id}" title="Crea avatar" aria-label="Crea avatar per ${escapeHtml(p.name)}">
          <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
            <path d="M23 19a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4l2-3h6l2 3h4a2 2 0 0 1 2 2z"></path>
            <circle cx="12" cy="13" r="4"></circle>
          </svg>
        </button>
        <button type="button" class="remove-player-btn" data-remove-id="${p.id}" aria-label="Rimuovi ${escapeHtml(p.name)}">×</button>
      </li>`
    )
    .join("");

  const categoryCards = Object.keys(CATEGORIES)
    .map((cat) => {
      const checked = state.selectedCategories.includes(cat) ? "checked" : "";
      return `
        <label class="category-card">
          <input type="checkbox" class="category-checkbox" value="${escapeHtml(cat)}" ${checked} />
          <span class="category-name">${escapeHtml(cat)}</span>
          <span class="category-count">${CATEGORIES[cat].length} parole</span>
        </label>`;
    })
    .join("");

  const maxImp = maxImpostorsFor(Math.max(state.players.length, 3));

  return `
    <div class="screen screen-setup">
      <h1 class="app-title"></h1>

      <section class="setup-section">
        <h2>Giocatori <span class="section-hint">(l'ordine di inserimento sarà l'ordine dei turni)</span></h2>
        <form id="add-player-form" class="add-player-form">
          <input
            type="text"
            id="player-name-input"
            class="player-name-input"
            placeholder="Nome giocatore"
            autocomplete="off"
            maxlength="24"
          />
          <button type="submit" class="btn btn-secondary">Aggiungi</button>
        </form>
        <ol id="player-list" class="player-list">${playerItems}</ol>
        <p class="player-count-hint">${state.players.length} giocatori aggiunti (minimo 3)</p>
      </section>

      <section class="setup-section">
        <h2>Numero di impostori</h2>
        <div class="impostor-stepper">
          <button type="button" id="impostor-minus" class="btn btn-icon">−</button>
          <span id="impostor-count" class="impostor-count">${state.numImpostors}</span>
          <button type="button" id="impostor-plus" class="btn btn-icon">+</button>
        </div>
        <p class="section-hint">Massimo consigliato: ${maxImp}</p>
      </section>

      <section class="setup-section">
        <h2>Categorie di parole</h2>
        <div id="category-grid" class="category-grid">${categoryCards}</div>
      </section>

      <p id="setup-error" class="setup-error"></p>

      <button id="start-game-btn" class="btn btn-primary btn-large">Inizia partita</button>
    </div>
  `;
}

function attachSetupListeners() {
  const form = document.getElementById("add-player-form");
  const input = document.getElementById("player-name-input");
  const list = document.getElementById("player-list");
  const minusBtn = document.getElementById("impostor-minus");
  const plusBtn = document.getElementById("impostor-plus");
  const startBtn = document.getElementById("start-game-btn");
  const errorEl = document.getElementById("setup-error");

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const name = input.value.trim();
    if (!name) return;
    state.players.push({ id: uid(), name, avatar: null });
    // clamp impostori se necessario
    state.numImpostors = Math.min(
      state.numImpostors,
      maxImpostorsFor(Math.max(state.players.length, 3))
    );
    render();
  });

  list.addEventListener("click", (e) => {
    const removeBtn = e.target.closest("[data-remove-id]");
    if (removeBtn) {
      const id = removeBtn.getAttribute("data-remove-id");
      state.players = state.players.filter((p) => p.id !== id);
      state.numImpostors = Math.min(
        state.numImpostors,
        maxImpostorsFor(Math.max(state.players.length, 3))
      );
      render();
      return;
    }

    const avatarBtn = e.target.closest("[data-avatar-id]");
    if (avatarBtn) {
      openAvatarModal(avatarBtn.getAttribute("data-avatar-id"));
    }
  });

  minusBtn.addEventListener("click", () => {
    state.numImpostors = Math.max(1, state.numImpostors - 1);
    render();
  });

  plusBtn.addEventListener("click", () => {
    const max = maxImpostorsFor(Math.max(state.players.length, 3));
    state.numImpostors = Math.min(max, state.numImpostors + 1);
    render();
  });

  document.getElementById("category-grid").addEventListener("change", (e) => {
    const checkbox = e.target.closest(".category-checkbox");
    if (!checkbox) return;
    const cat = checkbox.value;
    if (checkbox.checked) {
      if (!state.selectedCategories.includes(cat)) {
        state.selectedCategories.push(cat);
      }
    } else {
      state.selectedCategories = state.selectedCategories.filter((c) => c !== cat);
    }
  });

  startBtn.addEventListener("click", () => {
    errorEl.textContent = "";

    if (state.players.length < 3) {
      errorEl.textContent = "Servono almeno 3 giocatori.";
      return;
    }
    if (state.selectedCategories.length === 0) {
      errorEl.textContent = "Seleziona almeno una categoria di parole.";
      return;
    }
    const max = maxImpostorsFor(state.players.length);
    if (state.numImpostors < 1 || state.numImpostors > max) {
      errorEl.textContent = `Il numero di impostori deve essere tra 1 e ${max}.`;
      return;
    }

    assignRoles();
    state.screen = "reveal";
    render();
  });
}

/* =========================================================================
   6. RENDER: REVEAL (passa il telefono)
   ========================================================================= */
function renderReveal() {
  const playerId = state.turnOrder[state.currentRevealIndex];
  const player = state.players.find((p) => p.id === playerId);

  return `
    <div class="screen screen-reveal">
      <p class="progress-indicator">Giocatore ${state.currentRevealIndex + 1} di ${state.turnOrder.length}</p>
      <h2>Passa il telefono a</h2>
      ${avatarThumbHtml(player, "avatar-thumb-large")}
      <p class="current-player-name">${escapeHtml(player.name)}</p>

      <div class="reveal-card">
        <button id="show-word-btn" class="btn btn-primary btn-large">Mostra la mia parola</button>
      </div>
    </div>
  `;
}

function attachRevealListeners() {
  const playerId = state.turnOrder[state.currentRevealIndex];
  const player = state.players.find((p) => p.id === playerId);
  const assignment = state.assignments[playerId];
  const showBtn = document.getElementById("show-word-btn");

  showBtn.addEventListener("click", () => {
    const overlay = document.createElement("div");
    overlay.className = "reveal-fullscreen";
    if (player.avatar) {
      overlay.style.backgroundImage = `url('${player.avatar}')`;
    }

    const roleHtml =
      assignment.role === "impostor"
        ? `<p class="role-label-fs">Sei l'IMPOSTORE</p>`
        : "";
    const labelText = assignment.role === "impostor" ? "Il tuo indizio:" : "La parola è:";

    overlay.innerHTML = `
      <div class="reveal-fullscreen-content">
        ${roleHtml}
        <p class="word-hint-label-fs">${labelText}</p>
        <p class="word-display-fs">${escapeHtml(assignment.display)}</p>
        <button id="next-player-btn" class="btn btn-primary btn-large" type="button">
          Giocatore successivo
        </button>
      </div>
    `;

    document.body.appendChild(overlay);

    overlay.querySelector("#next-player-btn").addEventListener("click", () => {
      overlay.remove();
      state.currentRevealIndex++;
      if (state.currentRevealIndex >= state.turnOrder.length) {
        state.screen = "discussion";
      }
      render();
    });
  });
}

// Calcola la luminosità media (0 = nero, 1 = bianco) di un'immagine dataURL,
// campionandola su un piccolo canvas. Usata per scegliere testo bianco o
// nero leggibile sopra la foto/avatar di sfondo.
function computeImageBrightness(dataUrl, callback) {
  const img = new Image();
  img.onload = () => {
    try {
      const sampleSize = 40;
      const canvas = document.createElement("canvas");
      canvas.width = sampleSize;
      canvas.height = sampleSize;
      const ctx = canvas.getContext("2d");
      ctx.drawImage(img, 0, 0, sampleSize, sampleSize);
      const data = ctx.getImageData(0, 0, sampleSize, sampleSize).data;
      let total = 0;
      let count = 0;
      for (let i = 0; i < data.length; i += 4) {
        const r = data[i];
        const g = data[i + 1];
        const b = data[i + 2];
        total += (0.299 * r + 0.587 * g + 0.114 * b) / 255;
        count++;
      }
      callback(count ? total / count : 0.5);
    } catch (e) {
      callback(0.5);
    }
  };
  img.onerror = () => callback(0.5);
  img.src = dataUrl;
}

/* =========================================================================
   7. RENDER: DISCUSSION (ordine dei turni per parlare)
   ========================================================================= */
function renderDiscussion() {
  const orderItems = state.turnOrder
    .map((id, i) => {
      const p = state.players.find((pl) => pl.id === id);
      return `<li class="turn-order-item"><span class="player-order">${i + 1}</span> ${avatarThumbHtml(p, "avatar-thumb-small")} ${escapeHtml(p.name)}</li>`;
    })
    .join("");

  return `
    <div class="screen screen-discussion">
      <h2>Tutti hanno visto la propria parola</h2>
      <p class="section-hint">Ordine dei turni per parlare/dare indizi:</p>
      <ol class="turn-order-list">${orderItems}</ol>
      <button id="go-to-voting-btn" class="btn btn-primary btn-large">Vai alla votazione</button>
    </div>
  `;
}

function attachDiscussionListeners() {
  document.getElementById("go-to-voting-btn").addEventListener("click", () => {
    state.screen = "voting";
    render();
  });
}

/* =========================================================================
   8. RENDER: VOTING
   ========================================================================= */
function renderVoting() {
  const voterId = state.turnOrder[state.currentVoterIndex];
  const voter = state.players.find((p) => p.id === voterId);

  // Fase di conferma: il votante ha già scelto un nome, deve confermarlo
  if (state.pendingVote) {
    const candidate = state.players.find((p) => p.id === state.pendingVote);
    return `
      <div class="screen screen-voting">
        ${avatarThumbHtml(voter, "avatar-thumb-large")}
        <p class="voter-label">${escapeHtml(voter.name)}</p>
        <div class="vote-confirm">
          <p class="confirm-question">Sei sicuro di votare</p>
          <p class="confirm-name">${escapeHtml(candidate.name)}</p>
          <p class="confirm-question">?</p>
          <div class="confirm-actions">
            <button id="confirm-vote-btn" class="btn btn-primary btn-large">Conferma</button>
            <button id="cancel-vote-btn" class="btn btn-secondary">Annulla</button>
          </div>
        </div>
      </div>
    `;
  }

  // Fase di scelta: elenco dei partecipanti incolonnati
  const options = state.players
    .map((p) => {
      const isSelf = p.id === voterId;
      return `
        <button
          class="vote-btn ${isSelf ? "vote-btn-disabled" : ""}"
          data-vote-for="${p.id}"
          ${isSelf ? "disabled" : ""}
        >
          ${avatarThumbHtml(p, "avatar-thumb-small")}
          <span>${escapeHtml(p.name)}</span>
        </button>`;
    })
    .join("");

  return `
    <div class="screen screen-voting">
      ${avatarThumbHtml(voter, "avatar-thumb-large")}
      <p class="voter-label">${escapeHtml(voter.name)}</p>
      <p class="section-hint">Chi pensi sia l'impostore?</p>
      <div class="vote-grid">${options}</div>
      <p class="progress-indicator">Voto ${state.currentVoterIndex + 1} di ${state.turnOrder.length}</p>
    </div>
  `;
}

function attachVotingListeners() {
  const voterId = state.turnOrder[state.currentVoterIndex];

  if (state.pendingVote) {
    document.getElementById("confirm-vote-btn").addEventListener("click", () => {
      state.votes[voterId] = state.pendingVote;
      state.pendingVote = null;
      state.currentVoterIndex++;
      if (state.currentVoterIndex >= state.turnOrder.length) {
        state.screen = "results";
      }
      render();
    });

    document.getElementById("cancel-vote-btn").addEventListener("click", () => {
      state.pendingVote = null;
      render();
    });
    return;
  }

  document.querySelectorAll("[data-vote-for]").forEach((btn) => {
    btn.addEventListener("click", () => {
      state.pendingVote = btn.getAttribute("data-vote-for");
      render();
    });
  });
}

/* =========================================================================
   9. RENDER: RESULTS
   ========================================================================= */
function renderResults() {
  const results = tallyVotes();
  const maxVotes = results.length ? results[0].votes : 0;

  const resultRows = results
    .map((r) => {
      const isTop = r.votes === maxVotes && maxVotes > 0;
      return `
        <li class="result-row ${isTop ? "result-row-top" : ""}">
          <span class="result-name">${escapeHtml(r.name)}</span>
          <span class="result-votes">${r.votes} voti</span>
        </li>`;
    })
    .join("");

  const impostors = state.players.filter(
    (p) => state.assignments[p.id].role === "impostor"
  );
  const impostorNames = impostors.map((p) => escapeHtml(p.name)).join(", ");

  return `
    <div class="screen screen-results">
      <h2>Risultati della votazione</h2>
      <ol class="results-list">${resultRows}</ol>

      <div class="reveal-truth">
        <p class="section-hint">L'impostore${impostors.length > 1 ? "i erano" : " era"}:</p>
        <p class="impostor-reveal">${impostorNames}</p>
      </div>

      <button id="continue-to-guess-btn" class="btn btn-primary btn-large">Continua</button>
    </div>
  `;
}

function attachResultsListeners() {
  document.getElementById("continue-to-guess-btn").addEventListener("click", () => {
    state.currentGuessIndex = 0;
    state.screen = "guess";
    render();
  });
}

/* =========================================================================
   9bis. RENDER: GUESS (l'impostore prova a indovinare la parola)
   ========================================================================= */
function renderGuess() {
  const impostorIds = impostorsInOrder();
  const impostorId = impostorIds[state.currentGuessIndex];
  const impostor = state.players.find((p) => p.id === impostorId);

  return `
    <div class="screen screen-guess">
      <p class="progress-indicator">Tentativo ${state.currentGuessIndex + 1} di ${impostorIds.length}</p>
      <h2>Tocca a <span class="current-player-name">${escapeHtml(impostor.name)}</span></h2>
      <p class="section-hint">Prova a indovinare la parola segreta:</p>
      <form id="guess-form" class="guess-form">
        <input
          type="text"
          id="guess-input"
          class="guess-input"
          placeholder="Scrivi la tua risposta"
          autocomplete="off"
          maxlength="40"
        />
        <button type="submit" class="btn btn-primary btn-large">Conferma risposta</button>
      </form>
    </div>
  `;
}

function attachGuessListeners() {
  const impostorIds = impostorsInOrder();
  const impostorId = impostorIds[state.currentGuessIndex];
  const form = document.getElementById("guess-form");
  const input = document.getElementById("guess-input");
  input.focus();

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    state.guesses[impostorId] = input.value.trim();
    state.currentGuessIndex++;
    if (state.currentGuessIndex >= impostorIds.length) {
      state.screen = "reveal-word";
    }
    render();
  });
}

/* =========================================================================
   9ter. RENDER: REVEAL-WORD (la parola vera + verdetto sui tentativi)
   ========================================================================= */
function renderRevealWord() {
  const impostorIds = impostorsInOrder();
  const correctAnswer = normalizeGuess(state.secretWord.word);

  const guessRows = impostorIds
    .map((id) => {
      const p = state.players.find((pl) => pl.id === id);
      const guess = state.guesses[id] || "";
      const isCorrect = guess !== "" && normalizeGuess(guess) === correctAnswer;
      return `
        <li class="guess-row ${isCorrect ? "guess-row-correct" : "guess-row-wrong"}">
          <span class="result-name">${escapeHtml(p.name)}</span>
          <span class="guess-answer">${escapeHtml(guess) || "(nessuna risposta)"}</span>
          <span class="guess-verdict">${isCorrect ? "✓ Corretto" : "✗ Sbagliato"}</span>
        </li>`;
    })
    .join("");

  return `
    <div class="screen screen-reveal-word">
      <h2>La parola segreta era</h2>
      <p class="word-display">${escapeHtml(state.secretWord.word)}</p>

      <p class="section-hint">Tentativi dell'impostore:</p>
      <ol class="guess-results-list">${guessRows}</ol>

      <div class="results-actions">
        <button id="new-round-btn" class="btn btn-primary btn-large">Nuova partita (stessi giocatori)</button>
        <button id="edit-settings-btn" class="btn btn-secondary">Modifica impostazioni</button>
      </div>
    </div>
  `;
}

function attachRevealWordListeners() {
  document.getElementById("new-round-btn").addEventListener("click", () => {
    assignRoles();
    state.screen = "reveal";
    render();
  });

  document.getElementById("edit-settings-btn").addEventListener("click", () => {
    state.screen = "setup";
    render();
  });
}

/* =========================================================================
   10. RENDER DISPATCH
   ========================================================================= */
function resetToHome() {
  const confirmed = window.confirm("Tornare alla home? La partita corrente verrà annullata.");
  if (!confirmed) return;

  state = createInitialState();
  usedWords = new Set();
  render();
}

function ensureGlobalHomeButton() {
  let btn = document.getElementById("global-home-btn");
  if (btn) return;

  btn = document.createElement("button");
  btn.id = "global-home-btn";
  btn.type = "button";
  btn.className = "btn btn-icon home-reset-btn";
  btn.setAttribute("aria-label", "Torna alla home");
  btn.textContent = "×";
  btn.addEventListener("click", resetToHome);
  document.body.appendChild(btn);
}

function render() {
  const app = document.getElementById("app");
  switch (state.screen) {
    case "setup":
      app.innerHTML = renderSetup();
      attachSetupListeners();
      break;
    case "reveal":
      app.innerHTML = renderReveal();
      attachRevealListeners();
      break;
    case "discussion":
      app.innerHTML = renderDiscussion();
      attachDiscussionListeners();
      break;
    case "voting":
      app.innerHTML = renderVoting();
      attachVotingListeners();
      break;
    case "results":
      app.innerHTML = renderResults();
      attachResultsListeners();
      break;
    case "guess":
      app.innerHTML = renderGuess();
      attachGuessListeners();
      break;
    case "reveal-word":
      app.innerHTML = renderRevealWord();
      attachRevealWordListeners();
      break;
  }

  ensureGlobalHomeButton();
}

render();
