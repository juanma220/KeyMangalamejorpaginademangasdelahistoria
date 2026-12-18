
const CATALOGO_DATOS = [
  ["HunterXHunter", "Hunter x Hunter", "Yoshihiro Togashi", "8.99", "Gon Freecss discovers his father is a famous Hunter and embarks on a dangerous journey to find him."],
  ["My Hero Academy", "My Hero Academia", "Kohei Horikoshi", "8.99", "Born without powers in a world of superheroes, Izuku Midoriya inherits a legendary power and trains to become the greatest hero."],
  ["Chainsaw-Man", "Chainsaw Man", "Tatsuki Fujimoto", "8.99", "Debt-ridden Denji merges with his chainsaw devil pet and becomes a devil hunter for a government agency."],
  ["Jujutsu Kaisen", "Jujutsu Kaisen", "Gege Akutami", "6.99", "Yuji Itadori swallows a cursed finger to save his friends and becomes wrapped up in a war of Jujutsu Sorcerers."],
  ["Attack on Titan", "Attack on Titan", "Hajime Isayama", "8.99", "Humanity lives behind giant walls to hide from man-eating Titans, until Eren Yeager vows to destroy them all."],
  ["Demon Slayer", "Demon Slayer", "Koyoharu Gotouge", "8.99", "Tanjiro Kamado becomes a demon slayer to avenge his family and find a cure for his sister Nezuko, who was turned into a demon."],
  ["Made in Abbys", "Made in Abyss", "Akihito Tsukushi", "8.99", "Orphan Riko and a robot boy named Reg descend into the Abyss, a vast and deadly pit full of mysteries, to find her mother."],
  ["Fullmetal Alchemist", "Fullmetal Alchemist", "Hiromu Arakawa", "4.99", "Two brothers use alchemy in search of the Philosopher's Stone to restore their damaged bodies."],
  ["One Piece", "One Piece", "Eiichiro Oda", "18.99", "Monkey D. Luffy sets sail with his pirate crew to find the ultimate treasure, the One Piece."],
  ["Solo Leveling", "Solo Leveling", "Chugong", "11.99", "The weakest hunter gains the unique ability to level up infinitely after surviving a deadly dungeon."],
  ["Bleach", "Bleach", "Tite Kubo", "2.99", "High schooler Ichigo Kurosaki gains the powers of a Soul Reaper to protect humans from evil spirits."],
  ["Naruto", "Naruto", "Masashi Kishimoto", "8.99", "Naruto Uzumaki, a young ninja shunned by his village, dreams of becoming the Hokage, the strongest ninja and leader of the village."],
  ["Boruto", "Boruto: Naruto Next Generations", "Masashi Kishimoto & Mikio Ikemoto", "0.01", "Naruto's son Boruto Uzumaki grows up in a peaceful ninja world and must forge his own path in the shadow of his famous father."],
  ["Dragon Ball", "Dragon Ball", "Akira Toriyama", "9.99", "Goku sets out on an epic quest to gather seven magical dragon balls while training to be the strongest."],
  ["Baki", "Baki", "Keisuke Itagaki", "10.99", "Baki Hanma trains relentlessly to surpass his father, the strongest creature on Earth."],
  ["Dandadan", "Dandadan", "Yukinobu Tatsu", "12.99", "A girl who believes in ghosts and a boy who believes in aliens team up when both turn out to be real."],
  ["Vinland Saga", "Vinland Saga", "Makoto Yukimura", "8.99", "Thorfinn pursues revenge against the mercenary leader who killed his father during the Viking era."],
  ["JoJo's Bizarre", "JoJo's Bizarre Adventure", "Hirohiko Araki", "19.99", "The multi-generational story of the Joestar family using supernatural abilities to defeat dangerous foes."],
  ["Frieren", "Frieren: Beyond Journey's End", "Kanehito Yamada & Tsukasa Abe", "8.99", "After the demon king is defeated, the elf mage Frieren sets out on a new journey to understand the humans she once traveled with."],
  ["Spy Family", "Spy x Family", "Tatsuya Endo", "8.99", "A spy, an assassin, and a telepath pose as a normal family while each hides their secret from the others."],
  ["Berserk", "Berserk", "Kentaro Miura", "8.99", "Guts, a lone mercenary, battles demons and fate in a dark medieval world after being betrayed by his closest friend."],
  ["Mushoku Tensei", "Mushoku Tensei: Jobless Reincarnation", "Rifujin na Magonote & Yuka Fujikawa", "8.99", "A jobless 34-year-old man is reincarnated in a world of magic and vows to live his new life without regrets."],
  ["One Punch Man", "One Punch Man", "ONE & Yusuke Murata", "8.99", "Saitama, a hero who can defeat any enemy with a single punch, searches for an opponent who can finally challenge him."],
  ["Tokyo Revengers", "Tokyo Revengers", "Ken Wakui", "8.99", "Takemichi Hanagaki travels twelve years back in time to save his ex-girlfriend by changing the history of a violent gang."],
  ["Evangelion", "Neon Genesis Evangelion", "Yoshiyuki Sadamoto", "8.99", "Teenager Shinji Ikari is forced to pilot a giant bio-machine to defend humanity from mysterious beings called Angels."],
  ["Konosuba", "Konosuba", "Natsume Akatsuki & Masahito Watari", "8.99", "After dying, shut-in Kazuma is reborn in a fantasy world with a useless goddess and a party of hopeless adventurers."],
  ["The Seven Deadly Sins", "The Seven Deadly Sins", "Nakaba Suzuki", "8.99", "Princess Elizabeth searches for the legendary Seven Deadly Sins, a band of knights, to save her kingdom from the Holy Knights."],
  ["Dr. Stone", "Dr. Stone", "Riichiro Inagaki & Boichi", "8.99", "Thousands of years after humanity is turned to stone, the genius Senku sets out to rebuild civilization using science."],
  ["Gachiakuta", "Gachiakuta", "Kei Urana", "8.99", "Rudo, falsely accused and thrown into a giant pit of trash, joins the Cleaners and wields a power that brings discarded things to life."],
  ["Tsubasa", "Captain Tsubasa", "Yoichi Takahashi", "8.99", "Tsubasa Ozora, a young football prodigy, chases his dream of becoming the best player in the world."],
  ["Adashi", "Ao Ashi", "Yugo Kobayashi", "8.99", "Ashito Aoi, a talented but rough football player, joins an elite youth club and fights to become a professional."],
  ["Slam Dunk", "Slam Dunk", "Takehiko Inoue", "8.99", "Delinquent Hanamichi Sakuragi joins his school's basketball team to impress a girl and discovers his love for the game."],
  ["Haikyu", "Haikyuu!!", "Haruichi Furudate", "8.99", "Shoyo Hinata strives to become a great volleyball player despite his short stature."],
  ["Blue Lock", "Blue Lock", "Muneyuki Kaneshiro & Yusuke Nomura", "8.99", "Three hundred young strikers enter a ruthless program to forge Japan's ultimate striker."],
  ["Yowamushi Pedal", "Yowamushi Pedal", "Wataru Watanabe", "8.99", "Shy otaku Sakamichi Onoda discovers his talent for cycling and joins his school's competitive racing club."],
  ["Ace of Diamond", "Ace of Diamond", "Yuji Terajima", "8.99", "Pitcher Eijun Sawamura leaves his small town to join an elite baseball team and fight for a spot on the mound."],
  ["Kuroko's Basket", "Kuroko's Basketball", "Tadatoshi Fujimaki", "8.99", "Tetsuya Kuroko, the invisible sixth man of a legendary team, vows to defeat his former teammates with a new partner."],
  ["Re:Zero", "Re:ZERO -Starting Life in Another World-", "Tappei Nagatsuki", "8.99", "Subaru Natsuki is pulled into another world, where every time he dies he returns to a fixed point in time."],
  ["Overlord", "Overlord", "Kugane Maruyama", "8.99", "Trapped in his favorite online game as a max-level skeleton sorcerer, Momonga sets out to rule the new world."],
  ["The Eminence in Shadow", "The Eminence in Shadow", "Daisuke Aizawa & Anri Sakano", "8.99", "A boy obsessed with being a hidden mastermind is reincarnated and secretly fights a real cult he once thought was imaginary."],
  ["Re:Life", "ReLIFE", "Sou Yayoi", "8.99", "A 27-year-old unemployed man takes a mysterious pill that makes him look 17 and is sent back to high school for a year."],
  ["The Rising of the Shield Hero", "The Rising of the Shield Hero", "Aneko Yusagi & Aiya Kyu", "8.99", "Naofumi is summoned to another world as the hero of the shield, then betrayed and branded a criminal, and must rebuild his life."],
  ["Sakamoto Days", "Sakamoto Days", "Yuto Suzuki", "8.99", "A legendary hitman retires to run a convenience store with his family, but his past keeps pulling him back into action."],
  ["Nichijou", "Nichijou", "Keiichi Arawi", "8.99", "The absurd and hilarious everyday lives of a group of high school girls and the odd people around them."],
  ["Komi-san wa, Komyushou desu", "Komi Can't Communicate", "Tomohito Oda", "8.99", "Shouko Komi, the most admired girl in school, struggles with extreme communication anxiety while her friend Tadano helps her make friends."],
  ["Gintama", "Gintama", "Hideaki Sorachi", "8.99", "Samurai Gintoki Sakata does odd jobs in an Edo overrun by aliens, mixing parody, comedy, and heartfelt action."],
  ["Saiki Kusuo no Psi-nan", "The Disastrous Life of Saiki K.", "Shuichi Asou", "8.99", "Psychic teenager Kusuo Saiki just wants a normal, quiet life, but his powers and eccentric classmates make it impossible."],
  ["Grand Blue", "Grand Blue Dreaming", "Kenji Inoue & Kimitake Yoshioka", "8.99", "College freshman Iori joins a diving club in a seaside town and gets swept up in endless drinking and chaos."],
  ["Pluto", "Pluto", "Naoki Urasawa & Osamu Tezuka", "8.99", "The world's greatest robots are being murdered, and the robot detective Gesicht investigates the mystery behind it."],
  ["Re:Monster", "Re:Monster", "Kogitsune Kanekiru", "8.99", "A man reincarnated as a weak goblin grows stronger by devouring his enemies in a harsh fantasy world."],
  ["Goblin Slayer", "Goblin Slayer", "Kumo Kagyu & Kousuke Kurose", "8.99", "A lone adventurer dedicates his life to exterminating goblins after witnessing their cruelty."],
  ["Blame!", "Blame!", "Tsutomu Nihei", "8.99", "In a boundless megastructure, the lone wanderer Killy searches for the Net Terminal Genes to save the remnants of humanity."],
  ["Akira", "Akira", "Katsuhiro Otomo", "8.99", "In post-apocalyptic Neo-Tokyo, a biker gang member gains terrifying psychic powers after a military experiment."],
  ["Gunnm", "Battle Angel Alita (Gunnm)", "Yukito Kishiro", "8.99", "A cyborg with no memory of her past discovers her fighting skills in a city built on a scrap heap."],
  ["Monster", "Monster", "Naoki Urasawa", "8.99", "Dr. Kenzo Tenma saves a young boy's life, only to find the child has grown into a cold-blooded killer, and hunts him down."],
  ["Parasyte", "Parasyte", "Hitoshi Iwaaki", "8.99", "When alien parasites take over human hosts, teenager Shinichi Izumi ends up sharing his body with one that took over his hand."],
  ["Kakeguru", "Kakegurui", "Homura Kawamoto & Toru Naomura", "8.99", "At an elite academy ruled by gambling, the mysterious transfer student Yumeko Jabami challenges the corrupt system."],
  ["Death Note", "Death Note", "Tsugumi Ohba & Takeshi Obata", "8.99", "Student Light Yagami finds a notebook that kills anyone whose name is written in it and begins a deadly game with the detective L."],
  ["That Time I Got Reincarnated as a Slime", "That Time I Got Reincarnated as a Slime", "Fuse & Taiki Kawakami", "8.99", "A man reborn as a slime in another world gains powerful abilities and builds a nation of monsters."],
  ["Detective Conan", "Detective Conan", "Gosho Aoyama", "8.99", "High school detective Shinichi Kudo is shrunk into a child and secretly solves cases while hunting the organization behind it."],
  ["The Promised Neverland", "The Promised Neverland", "Kaiu Shirai & Posuka Demizu", "8.99", "Orphans at a seemingly perfect home discover the horrifying truth behind their existence and plan a daring escape."],
  ["Tomodachi Game", "Tomodachi Game", "Mikoto Yamaguchi & Yuki Sato", "8.99", "Five close friends are forced into deadly games where betrayal and money tear their friendship apart."]
];

const PRECIO_POR_DEFECTO = "8.99";

// Para comparar títulos sin importar mayúsculas, espacios ni signos
function normalizar(texto) {
  return String(texto).toLowerCase().replace(/[^a-z0-9]/g, "");
}

const CATALOGO = {};
CATALOGO_DATOS.forEach(([clave, titulo, autor, precio, descripcion]) => {
  CATALOGO[normalizar(clave)] = { titulo, autor, precio: "$" + precio, descripcion };
});

function buscarManga(nombre) {
  return CATALOGO[normalizar(nombre)] || {
    titulo: nombre,
    autor: "Unknown",
    precio: "$" + PRECIO_POR_DEFECTO,
    descripcion: "No description available yet."
  };
}


/*VENTANAS Y CARRITO */
const HTML_COMUN = `
  <!-- Mini menú desplegable del carrito -->
  <div id="cartDropdown" class="cart-dropdown">
    <div class="cart-dropdown-header">
      <h3>Your Cart</h3>
      <span class="cerrar-cart" onclick="toggleCarrito()">&times;</span>
    </div>
    <div id="cartItemsLista" class="cart-items-lista">
      <p class="cart-vacio">Your cart is empty.</p>
    </div>
    <div id="cartFooter" class="cart-footer" style="display: none;">
      <div class="cart-total">
        <span>Total:</span>
        <span id="cartTotalPrecio">$0.00</span>
      </div>
      <button type="button" class="btn-carrito" onclick="finalizarCompra()">Finish Purchase</button>
    </div>
  </div>

  <!-- Ventana de detalle del manga -->
  <div id="modal-manga" class="modal" onclick="if(event.target===this) cerrarModal()">
    <div class="contenido-modal">
      <span class="cerrar-modal" onclick="cerrarModal()">&times;</span>
      <div class="modal-body">
        <img alt="Manga Cover" id="modal-img">
        <div class="modal-info">
          <h2 id="modal-titulo">Manga Title</h2>
          <p><strong>Author:</strong> <span id="modal-autor">Author Name</span></p>
          <p><strong>Price:</strong> <span id="modal-precio" class="precio">$15.00</span></p>
          <p><strong>Synopsis:</strong> <span id="modal-descripcion">Short summary of the story and details.</span></p>
          <button class="btn-carrito" onclick="agregarAlCarrito()">Add to Cart</button>
        </div>
      </div>
    </div>
  </div>

  <!-- Ventana de inicio de sesión / registro -->
  <div id="modal-auth" class="auth-modal" onclick="if(event.target===this) cerrarAuth()">
    <div class="auth-caja" role="dialog" aria-modal="true" aria-labelledby="auth-titulo">
      <span class="cerrar-modal" onclick="cerrarAuth()">&times;</span>

      <div class="auth-tabs">
        <button type="button" id="tab-login" class="auth-tab activo" onclick="cambiarAuth('login')">Log in</button>
        <button type="button" id="tab-registro" class="auth-tab" onclick="cambiarAuth('registro')">Sign up</button>
      </div>

      <div id="panel-login" class="auth-panel">
        <h2 id="auth-titulo">Log in</h2>
        <label for="login-email">Email</label>
        <input type="email" id="login-email" placeholder="youremail@example.com" autocomplete="email">
        <label for="login-pass">Password</label>
        <input type="password" id="login-pass" placeholder="Your password" autocomplete="current-password">
        <p class="auth-error" id="login-error"></p>
        <button type="button" class="btn-carrito" onclick="iniciarSesion()">Log in</button>
        <p class="auth-cambio">Don't have an account? <a href="#" onclick="cambiarAuth('registro'); return false;">Sign up</a></p>
      </div>

      <div id="panel-registro" class="auth-panel" style="display:none;">
        <h2>Create account</h2>
        <label for="reg-nombre">Username</label>
        <input type="text" id="reg-nombre" maxlength="70" placeholder="Your name" autocomplete="off">
        <label for="reg-email">Email</label>
        <input type="email" id="reg-email" maxlength="70" placeholder="youremail@example.com" autocomplete="off">
        <label for="reg-tel">Phone</label>
        <input type="tel" id="reg-tel" maxlength="20" placeholder="+54 223 123 4567" autocomplete="off">
        <label for="reg-pass">Password</label>
        <input type="password" id="reg-pass" placeholder="At least 6 characters" autocomplete="new-password">
        <label for="reg-pass2">Repeat password</label>
        <input type="password" id="reg-pass2" placeholder="Repeat your password" autocomplete="new-password">
        <p class="auth-error" id="reg-error"></p>
        <button type="button" class="btn-carrito" onclick="registrarse()">Create account</button>
        <p class="auth-cambio">Already have an account? <a href="#" onclick="cambiarAuth('login'); return false;">Log in</a></p>
      </div>
    </div>
  </div>
`;

// Solo se agregan si la página no los tiene ya
if (!document.getElementById("cartDropdown")) {
  document.body.insertAdjacentHTML("beforeend", HTML_COMUN);
}


/* ventana de detalle*/
function abrirModal(titulo, autor, precio, descripcion, imagenSrc) {
  document.getElementById("modal-titulo").innerText = titulo;
  document.getElementById("modal-autor").innerText = autor;
  document.getElementById("modal-precio").innerText = precio;
  document.getElementById("modal-descripcion").innerText = descripcion;
  document.getElementById("modal-img").src = imagenSrc;

  document.getElementById("modal-manga").style.display = "flex";
}

function cerrarModal() {
  document.getElementById("modal-manga").style.display = "none";
}

// Todas las portadas abren la ventana con los datos del catálogo
function configurarTarjetas() {
  document.querySelectorAll(".manga-card").forEach(card => {
    const img = card.querySelector("img");
    const tituloEl = card.querySelector(".manga-titulo");
    if (!img || !tituloEl) return;

    // Solo el texto del título (sin etiquetas como "80% OFF")
    const nombre = Array.from(tituloEl.childNodes)
      .filter(nodo => nodo.nodeType === Node.TEXT_NODE)
      .map(nodo => nodo.textContent)
      .join("")
      .trim();

    const datos = buscarManga(nombre);
    img.style.cursor = "pointer";
    img.addEventListener("click", () => {
      abrirModal(datos.titulo, datos.autor, datos.precio, datos.descripcion, img.src);
    });
  });
}


/* Buscador*/
function configurarBuscador() {
  const searchInput = document.getElementById("searchInput");
  if (!searchInput) return;

  searchInput.addEventListener("input", () => {
    const filtro = searchInput.value.toLowerCase().replace(/[\s\-_]/g, "");

    document.querySelectorAll(".manga-card").forEach(card => {
      const tituloEl = card.querySelector(".manga-titulo");
      if (!tituloEl) return;

      const titulo = tituloEl.textContent.toLowerCase().replace(/[\s\-_]/g, "");
      card.style.setProperty("display", titulo.includes(filtro) ? "flex" : "none", "important");
    });
  });
}


/* Carrito (se guarda en el navegador y se comparte con la página principal) */
let carrito = [];
try {
  carrito = JSON.parse(localStorage.getItem("keymanga_carrito")) || [];
} catch (e) {
  carrito = [];
}

function escaparHtml(texto) {
  return String(texto).replace(/[&<>"']/g, c => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
  }[c]));
}

function guardarCarrito() {
  try {
    localStorage.setItem("keymanga_carrito", JSON.stringify(carrito));
  } catch (e) { /* si el navegador no deja guardar, el carrito sigue funcionando en esta página */ }
  actualizarVistaCarrito();
}

function toggleCarrito() {
  document.getElementById("cartDropdown").classList.toggle("abierto");
}

function agregarAlCarrito() {
  const titulo = document.getElementById("modal-titulo").innerText;
  const precioTexto = document.getElementById("modal-precio").innerText;
  const imagen = document.getElementById("modal-img").src;
  const precioNumero = parseFloat(precioTexto.replace(/[^0-9.]/g, "")) || 0;

  carrito.push({ titulo, precioTexto, precioNumero, imagen });

  guardarCarrito();
  cerrarModal();
}

function quitarDelCarrito(index) {
  carrito.splice(index, 1);
  guardarCarrito();
}

function actualizarVistaCarrito() {
  const contador = document.getElementById("cartCount");
  const lista = document.getElementById("cartItemsLista");
  const footer = document.getElementById("cartFooter");
  const totalSpan = document.getElementById("cartTotalPrecio");

  if (contador) contador.innerText = carrito.length;

  if (carrito.length === 0) {
    lista.innerHTML = '<p class="cart-vacio">Your cart is empty.</p>';
    footer.style.display = "none";
    return;
  }

  let total = 0;
  let html = "";

  carrito.forEach((item, index) => {
    total += item.precioNumero;
    html += `
      <div class="cart-item">
        <img src="${escaparHtml(item.imagen)}" alt="${escaparHtml(item.titulo)}">
        <div class="cart-item-info">
          <p class="cart-item-titulo">${escaparHtml(item.titulo)}</p>
          <p class="cart-item-precio">${escaparHtml(item.precioTexto)}</p>
        </div>
        <button type="button" class="btn-quitar-item" title="Remove" onclick="quitarDelCarrito(${index})">X</button>
      </div>
    `;
  });

  lista.innerHTML = html;
  totalSpan.innerText = "$" + total.toFixed(2);
  footer.style.display = "block";
}

function finalizarCompra() {
  carrito = [];
  try { localStorage.removeItem("keymanga_carrito"); } catch (e) { /* nada */ }

  document.getElementById("cartCount").innerText = "0";
  document.getElementById("cartFooter").style.display = "none";
  document.getElementById("cartItemsLista").innerHTML =
    '<p class="cart-mensaje-gracias">Thank you for your purchase! 🎉</p>';

  setTimeout(() => {
    document.getElementById("cartDropdown").classList.remove("abierto");
    actualizarVistaCarrito();
  }, 2500);
}


/* ---------- Log in / Sign up (conectado al servidor con fetch) ---------- */
let usuarioSesion = null;

async function pedir(url, datos) {
  try {
    const r = await fetch(url, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(datos || {})
    });
    const d = await r.json();
    return { ok: r.ok, ...d };
  } catch (e) {
    return { ok: false, mensaje: "Could not connect to the server." };
  }
}

async function cargarSesion() {
  try {
    const r = await fetch("/sesion");
    const d = await r.json();
    usuarioSesion = d.usuario || null;
  } catch (e) {
    usuarioSesion = null;
  }
  actualizarBotonCuenta();
}

function actualizarBotonCuenta() {
  const btn = document.getElementById("btnCuenta");
  if (!btn) return;

  if (usuarioSesion) {
    btn.textContent = usuarioSesion.nombre + " (Log out)";
    btn.onclick = cerrarSesion;
  } else {
    btn.textContent = "Log in";
    btn.onclick = () => abrirAuth("login");
  }
}

function limpiarAuth() {
  ["reg-nombre", "reg-email", "reg-tel", "reg-pass", "reg-pass2", "login-email", "login-pass"]
    .forEach(id => { document.getElementById(id).value = ""; });
  document.getElementById("login-error").textContent = "";
  document.getElementById("reg-error").textContent = "";
}

function abrirAuth(modo) {
  limpiarAuth();
  cambiarAuth(modo || "login");
  document.getElementById("modal-auth").style.display = "flex";
}

function cerrarAuth() {
  document.getElementById("modal-auth").style.display = "none";
  document.getElementById("login-error").textContent = "";
  document.getElementById("reg-error").textContent = "";
}

function cambiarAuth(modo) {
  const login = modo === "login";
  document.getElementById("panel-login").style.display = login ? "block" : "none";
  document.getElementById("panel-registro").style.display = login ? "none" : "block";
  document.getElementById("tab-login").classList.toggle("activo", login);
  document.getElementById("tab-registro").classList.toggle("activo", !login);
}

async function registrarse() {
  const nombre = document.getElementById("reg-nombre").value.trim();
  const email = document.getElementById("reg-email").value.trim().toLowerCase();
  const telefono = document.getElementById("reg-tel").value.trim();
  const pass = document.getElementById("reg-pass").value;
  const pass2 = document.getElementById("reg-pass2").value;
  const error = document.getElementById("reg-error");
  const digitos = telefono.replace(/\D/g, "");

  if (!nombre || !email || !telefono || !pass) { error.textContent = "Please fill in all fields."; return; }
  if (!/^\S+@\S+\.\S+$/.test(email)) { error.textContent = "Please enter a valid email."; return; }
  if (!/^[0-9+()\s-]+$/.test(telefono) || digitos.length < 7 || digitos.length > 15) {
    error.textContent = "Please enter a valid phone number."; return;
  }
  if (pass.length < 6) { error.textContent = "Password must be at least 6 characters."; return; }
  if (pass !== pass2) { error.textContent = "Passwords do not match."; return; }

  const r = await pedir("/registro", { nombre, email, telefono, password: pass });
  if (!r.ok) { error.textContent = r.mensaje; return; }

  usuarioSesion = r.usuario;
  limpiarAuth();
  cerrarAuth();
  actualizarBotonCuenta();
}

async function iniciarSesion() {
  const email = document.getElementById("login-email").value.trim().toLowerCase();
  const pass = document.getElementById("login-pass").value;
  const error = document.getElementById("login-error");

  const r = await pedir("/login", { email, password: pass });
  if (!r.ok) { error.textContent = r.mensaje; return; }

  usuarioSesion = r.usuario;
  limpiarAuth();
  cerrarAuth();
  actualizarBotonCuenta();
}

async function cerrarSesion() {
  await pedir("/logout");
  usuarioSesion = null;
  limpiarAuth();
  actualizarBotonCuenta();
}


/*  ARRANQUE */
function iniciarPagina() {
  configurarBuscador();
  configurarTarjetas();
  actualizarVistaCarrito();
  cargarSesion();

  // Con Esc se cierran las ventanas
  document.addEventListener("keydown", evento => {
    if (evento.key === "Escape") {
      cerrarModal();
      cerrarAuth();
    }
  });
}

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", iniciarPagina);
} else {
  iniciarPagina();
}