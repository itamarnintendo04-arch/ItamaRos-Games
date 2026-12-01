// =====================================================================
//  CONFIG – everything you normally edit lives in this block
// =====================================================================

// Email that receives contact-form messages (opens the visitor's mail app).
// Leave empty to show a "coming soon" note instead.
const CONTACT_EMAIL = "";

// Games. The hero "Play" button always points at the released game with
// the newest `released` date. Clicking any game card opens its `url`.
// To add a game: add an object here (any order). Use `released: null`
// for a game that's announced but not out yet (shown as "Coming soon").
const GAMES = [
  {
    name: "SpaceShip",
    url: "https://spaceship-site.vercel.app",
    released: "2026-11-15", // YYYY-MM-DD – set to the real release date
    art: "ship",
    desc: {
      en: "Take the helm of a spaceship, dodge danger and let the stars guide you. Jump in and play right in your browser.",
      es: "Toma el timón de una nave espacial, esquiva los peligros y deja que las estrellas te guíen. Juega directamente en tu navegador.",
      fr: "Prenez les commandes d'un vaisseau spatial, esquivez les dangers et laissez les étoiles vous guider. Jouez directement dans votre navigateur.",
      de: "Übernimm das Steuer eines Raumschiffs, weiche Gefahren aus und lass dich von den Sternen leiten. Spiele direkt im Browser.",
      pt: "Assuma o comando de uma nave espacial, desvie dos perigos e deixe as estrelas guiarem você. Jogue direto no navegador.",
    },
  },
];

// News (newest first). Add new items at the top.
const NEWS = [
  {
    date: "2026-12-01",
    en: ["Our studio site is live!", "Welcome to the new home of ItamaRos Games. This is where you'll find all our games, updates and news."],
    es: ["¡Nuestro sitio ya está en línea!", "Bienvenidos al nuevo hogar de ItamaRos Games. Aquí encontrarás todos nuestros juegos, novedades y noticias."],
    fr: ["Notre site est en ligne !", "Bienvenue dans la nouvelle maison d'ItamaRos Games. Vous y trouverez tous nos jeux, mises à jour et actualités."],
    de: ["Unsere Studio-Website ist online!", "Willkommen im neuen Zuhause von ItamaRos Games. Hier findest du all unsere Spiele, Updates und News."],
    pt: ["Nosso site está no ar!", "Bem-vindo à nova casa da ItamaRos Games. Aqui você encontra todos os nossos jogos, atualizações e notícias."],
  },
  {
    date: "2026-11-15",
    en: ["SpaceShip is ready to play", "Our first game is waiting for you – head to the game's site and start flying."],
    es: ["SpaceShip ya se puede jugar", "Nuestro primer juego te espera: entra en su sitio y empieza a volar."],
    fr: ["SpaceShip est jouable", "Notre premier jeu vous attend : rendez-vous sur son site et décollez."],
    de: ["SpaceShip ist spielbar", "Unser erstes Spiel wartet auf dich – besuche die Spielseite und heb ab."],
    pt: ["SpaceShip já está disponível", "Nosso primeiro jogo está esperando por você – acesse o site do jogo e comece a voar."],
  },
];

// =====================================================================
//  TRANSLATIONS – to add a language, add a block with every key below
// =====================================================================
const LANGS = { en: "English", es: "Español", fr: "Français", de: "Deutsch", pt: "Português" };

const I18N = {
  en: {
    "lang.label": "Language",
    "nav.about": "About", "nav.games": "Games", "nav.news": "News", "nav.contact": "Contact",
    "hero.eyebrow": "Independent game studio",
    "hero.lead": "We build games born from curiosity, a love of space and the urge to play. The adventure starts here.",
    "hero.play": "Play {game} 🚀", "hero.latest": "Our latest release", "hero.more": "Meet the studio",
    "about.title": "About us",
    "about.text": "ItamaRos Games is an independent game studio. We believe a great game starts with a simple idea, grows through lots of trial and error, and ends up as an experience you want to come back to. SpaceShip is our first game – and there's much more on the way.",
    "about.v1t": "Fun first", "about.v1": "Every decision passes one simple test: is it fun to play?",
    "about.v2t": "Made with love", "about.v2": "We design, code and polish every detail ourselves.",
    "about.v3t": "Dream big", "about.v3": "We start small, but the sky is not the limit.",
    "games.title": "Our games", "games.latest": "Latest", "games.available": "Available now", "games.soon": "Coming soon",
    "games.cta": "Visit the game site ↗",
    "games.nextTitle": "Next game", "games.next": "Something new is brewing in the lab. Follow the news to be the first to know.",
    "news.title": "News",
    "contact.title": "Contact",
    "contact.lead": "Got an idea, a question, a bug you found, or just want to say hi? We'd love to hear from you.",
    "contact.name": "Name", "contact.email": "Email", "contact.message": "Message", "contact.send": "Send",
    "contact.invalid": "Please fill in all fields with a valid email address.",
    "contact.opening": "Opening your email app… thank you! 🚀",
    "contact.unset": "The contact form is coming soon. Thanks for your patience!",
    "footer.tag": "Built among the stars ✦",
    "meta.description": "ItamaRos Games – an independent game studio, the makers of SpaceShip.",
  },
  es: {
    "lang.label": "Idioma",
    "nav.about": "Nosotros", "nav.games": "Juegos", "nav.news": "Noticias", "nav.contact": "Contacto",
    "hero.eyebrow": "Estudio de juegos independiente",
    "hero.lead": "Creamos juegos nacidos de la curiosidad, el amor por el espacio y las ganas de jugar. La aventura empieza aquí.",
    "hero.play": "Jugar {game} 🚀", "hero.latest": "Nuestro último lanzamiento", "hero.more": "Conoce el estudio",
    "about.title": "Quiénes somos",
    "about.text": "ItamaRos Games es un estudio de videojuegos independiente. Creemos que un gran juego empieza con una idea sencilla, crece a base de mucho ensayo y error, y termina siendo una experiencia a la que quieres volver. SpaceShip es nuestro primer juego, y vienen muchos más.",
    "about.v1t": "Diversión ante todo", "about.v1": "Cada decisión pasa una prueba sencilla: ¿es divertido jugarlo?",
    "about.v2t": "Hecho con cariño", "about.v2": "Diseñamos, programamos y pulimos cada detalle nosotros mismos.",
    "about.v3t": "Soñar en grande", "about.v3": "Empezamos poco a poco, pero el cielo no es el límite.",
    "games.title": "Nuestros juegos", "games.latest": "Lo último", "games.available": "Disponible", "games.soon": "Próximamente",
    "games.cta": "Ir al sitio del juego ↗",
    "games.nextTitle": "Próximo juego", "games.next": "Algo nuevo se está cocinando en el laboratorio. Sigue las noticias para enterarte primero.",
    "news.title": "Noticias",
    "contact.title": "Contacto",
    "contact.lead": "¿Tienes una idea, una pregunta, encontraste un bug o solo quieres saludar? Nos encantaría saber de ti.",
    "contact.name": "Nombre", "contact.email": "Correo electrónico", "contact.message": "Mensaje", "contact.send": "Enviar",
    "contact.invalid": "Completa todos los campos con un correo válido.",
    "contact.opening": "Abriendo tu aplicación de correo… ¡gracias! 🚀",
    "contact.unset": "El formulario de contacto estará disponible pronto. ¡Gracias por tu paciencia!",
    "footer.tag": "Hecho entre las estrellas ✦",
    "meta.description": "ItamaRos Games – estudio de videojuegos independiente, creadores de SpaceShip.",
  },
  fr: {
    "lang.label": "Langue",
    "nav.about": "À propos", "nav.games": "Jeux", "nav.news": "Actus", "nav.contact": "Contact",
    "hero.eyebrow": "Studio de jeux indépendant",
    "hero.lead": "Nous créons des jeux nés de la curiosité, de l'amour de l'espace et de l'envie de jouer. L'aventure commence ici.",
    "hero.play": "Jouer à {game} 🚀", "hero.latest": "Notre dernière sortie", "hero.more": "Découvrir le studio",
    "about.title": "Qui sommes-nous",
    "about.text": "ItamaRos Games est un studio de jeux vidéo indépendant. Nous pensons qu'un bon jeu commence par une idée simple, grandit à force d'essais et d'erreurs, et devient une expérience à laquelle on a envie de revenir. SpaceShip est notre premier jeu – et beaucoup d'autres arrivent.",
    "about.v1t": "Le fun avant tout", "about.v1": "Chaque décision passe un test simple : est-ce amusant à jouer ?",
    "about.v2t": "Fait avec passion", "about.v2": "Nous concevons, codons et peaufinons chaque détail nous-mêmes.",
    "about.v3t": "Voir grand", "about.v3": "On commence petit, mais le ciel n'est pas la limite.",
    "games.title": "Nos jeux", "games.latest": "Nouveau", "games.available": "Disponible", "games.soon": "Bientôt",
    "games.cta": "Voir le site du jeu ↗",
    "games.nextTitle": "Prochain jeu", "games.next": "Quelque chose de nouveau se prépare au labo. Suivez les actus pour être les premiers informés.",
    "news.title": "Actualités",
    "contact.title": "Contact",
    "contact.lead": "Une idée, une question, un bug repéré, ou juste envie de dire bonjour ? Écrivez-nous.",
    "contact.name": "Nom", "contact.email": "E-mail", "contact.message": "Message", "contact.send": "Envoyer",
    "contact.invalid": "Veuillez remplir tous les champs avec une adresse e-mail valide.",
    "contact.opening": "Ouverture de votre messagerie… merci ! 🚀",
    "contact.unset": "Le formulaire de contact arrive bientôt. Merci de votre patience !",
    "footer.tag": "Conçu parmi les étoiles ✦",
    "meta.description": "ItamaRos Games – studio de jeux vidéo indépendant, créateur de SpaceShip.",
  },
  de: {
    "lang.label": "Sprache",
    "nav.about": "Über uns", "nav.games": "Spiele", "nav.news": "News", "nav.contact": "Kontakt",
    "hero.eyebrow": "Unabhängiges Spielestudio",
    "hero.lead": "Wir entwickeln Spiele aus Neugier, Liebe zum Weltall und Lust am Spielen. Das Abenteuer beginnt hier.",
    "hero.play": "{game} spielen 🚀", "hero.latest": "Unser neuestes Spiel", "hero.more": "Das Studio kennenlernen",
    "about.title": "Über uns",
    "about.text": "ItamaRos Games ist ein unabhängiges Spielestudio. Wir glauben, dass ein gutes Spiel mit einer einfachen Idee beginnt, durch viel Ausprobieren wächst und am Ende ein Erlebnis wird, zu dem man gerne zurückkehrt. SpaceShip ist unser erstes Spiel – und es kommt noch viel mehr.",
    "about.v1t": "Spaß zuerst", "about.v1": "Jede Entscheidung besteht einen einfachen Test: Macht es Spaß?",
    "about.v2t": "Mit Liebe gemacht", "about.v2": "Wir gestalten, programmieren und verfeinern jedes Detail selbst.",
    "about.v3t": "Groß träumen", "about.v3": "Wir fangen klein an, aber der Himmel ist nicht die Grenze.",
    "games.title": "Unsere Spiele", "games.latest": "Neu", "games.available": "Jetzt verfügbar", "games.soon": "Demnächst",
    "games.cta": "Zur Spielseite ↗",
    "games.nextTitle": "Nächstes Spiel", "games.next": "Im Labor entsteht gerade etwas Neues. Folge den News, um es als Erste:r zu erfahren.",
    "news.title": "News",
    "contact.title": "Kontakt",
    "contact.lead": "Eine Idee, eine Frage, einen Bug gefunden oder einfach Hallo sagen? Wir freuen uns auf deine Nachricht.",
    "contact.name": "Name", "contact.email": "E-Mail", "contact.message": "Nachricht", "contact.send": "Senden",
    "contact.invalid": "Bitte fülle alle Felder mit einer gültigen E-Mail-Adresse aus.",
    "contact.opening": "Dein E-Mail-Programm wird geöffnet… danke! 🚀",
    "contact.unset": "Das Kontaktformular kommt bald. Danke für deine Geduld!",
    "footer.tag": "Zwischen den Sternen gebaut ✦",
    "meta.description": "ItamaRos Games – ein unabhängiges Spielestudio, die Macher von SpaceShip.",
  },
  pt: {
    "lang.label": "Idioma",
    "nav.about": "Sobre", "nav.games": "Jogos", "nav.news": "Notícias", "nav.contact": "Contato",
    "hero.eyebrow": "Estúdio de jogos independente",
    "hero.lead": "Criamos jogos nascidos da curiosidade, do amor pelo espaço e da vontade de jogar. A aventura começa aqui.",
    "hero.play": "Jogar {game} 🚀", "hero.latest": "Nosso lançamento mais recente", "hero.more": "Conheça o estúdio",
    "about.title": "Quem somos",
    "about.text": "A ItamaRos Games é um estúdio de jogos independente. Acreditamos que um ótimo jogo começa com uma ideia simples, cresce com muita tentativa e erro e vira uma experiência à qual você quer voltar. SpaceShip é o nosso primeiro jogo – e há muito mais a caminho.",
    "about.v1t": "Diversão em primeiro lugar", "about.v1": "Cada decisão passa por um teste simples: é divertido de jogar?",
    "about.v2t": "Feito com carinho", "about.v2": "Projetamos, programamos e polimos cada detalhe nós mesmos.",
    "about.v3t": "Sonhar grande", "about.v3": "Começamos pequenos, mas o céu não é o limite.",
    "games.title": "Nossos jogos", "games.latest": "Novo", "games.available": "Disponível", "games.soon": "Em breve",
    "games.cta": "Ir para o site do jogo ↗",
    "games.nextTitle": "Próximo jogo", "games.next": "Algo novo está sendo preparado no laboratório. Acompanhe as notícias para saber primeiro.",
    "news.title": "Notícias",
    "contact.title": "Contato",
    "contact.lead": "Tem uma ideia, uma pergunta, achou um bug ou só quer dizer oi? Adoraríamos ouvir você.",
    "contact.name": "Nome", "contact.email": "E-mail", "contact.message": "Mensagem", "contact.send": "Enviar",
    "contact.invalid": "Preencha todos os campos com um e-mail válido.",
    "contact.opening": "Abrindo seu aplicativo de e-mail… obrigado! 🚀",
    "contact.unset": "O formulário de contato estará disponível em breve. Obrigado pela paciência!",
    "footer.tag": "Feito entre as estrelas ✦",
    "meta.description": "ItamaRos Games – estúdio de jogos independente, criadores de SpaceShip.",
  },
};

// =====================================================================
//  APP
// =====================================================================
const DEFAULT_LANG = "en";
let lang = DEFAULT_LANG;
const t = (key) => I18N[lang][key] ?? I18N[DEFAULT_LANG][key] ?? key;

function store(k, v) { try { localStorage.setItem(k, v); } catch (_) {} }
function load(k) { try { return localStorage.getItem(k); } catch (_) { return null; } }
const el = (tag, cls, text) => { const e = document.createElement(tag); if (cls) e.className = cls; if (text != null) e.textContent = text; return e; };

const released = GAMES.filter((g) => g.released && g.url)
  .sort((a, b) => b.released.localeCompare(a.released));
const latest = released[0] || null;
const upcoming = GAMES.filter((g) => !g.released);

function gameArt(game) {
  const art = el("div", "game-art");
  art.setAttribute("aria-hidden", "true");
  if (game && game.image) {
    const img = el("img", "game-art-img"); img.src = game.image; img.alt = ""; art.append(img);
  } else if (game) {
    art.append(el("div", "game-art-stars"));
    art.insertAdjacentHTML("beforeend", '<svg class="game-art-ship" viewBox="0 0 64 64"><use href="#ship"/></svg>');
  } else {
    art.classList.add("game-art--soon"); art.append(el("span", null, "?"));
  }
  return art;
}

function renderGames() {
  const list = document.getElementById("games-list");
  list.innerHTML = "";
  for (const g of [...released, ...upcoming]) {
    const isOut = Boolean(g.released);
    const card = el(isOut ? "a" : "article", "game-card reveal visible");
    if (isOut) { card.href = g.url; card.target = "_blank"; card.rel = "noopener"; }
    if (g === latest) card.classList.add("is-latest");
    const body = el("div", "game-body");
    const head = el("div", "game-head");
    head.append(el("h3", null, g.name));
    head.append(el("span", isOut ? "badge" : "badge badge--muted",
      g === latest ? t("games.latest") : isOut ? t("games.available") : t("games.soon")));
    body.append(head, el("p", null, g.desc[lang] || g.desc[DEFAULT_LANG]));
    if (isOut) body.append(el("span", "game-link", t("games.cta")));
    card.append(gameArt(g), body);
    list.append(card);
  }
  // Teaser for the next game when nothing upcoming is listed
  if (!upcoming.length) {
    const card = el("article", "game-card reveal visible");
    const body = el("div", "game-body");
    const head = el("div", "game-head");
    head.append(el("h3", null, t("games.nextTitle")), el("span", "badge badge--muted", t("games.soon")));
    body.append(head, el("p", null, t("games.next")));
    card.append(gameArt(null), body);
    list.append(card);
  }
}

function renderHero() {
  const btn = document.getElementById("play-latest");
  const note = document.getElementById("latest-note");
  if (latest) {
    btn.href = latest.url;
    btn.textContent = t("hero.play").replace("{game}", latest.name);
    note.textContent = `${t("hero.latest")}: ${latest.name}`;
    btn.hidden = false;
  } else {
    btn.hidden = true; note.textContent = "";
  }
}

function renderNews() {
  const list = document.getElementById("news-list");
  const fmt = new Intl.DateTimeFormat(lang, { day: "numeric", month: "long", year: "numeric" });
  list.innerHTML = "";
  for (const item of NEWS) {
    const [title, body] = item[lang] || item[DEFAULT_LANG];
    const card = el("article", "news-card reveal visible");
    const time = el("time", null, fmt.format(new Date(item.date + "T12:00:00")));
    time.dateTime = item.date;
    card.append(time, el("h3", null, title), el("p", null, body));
    list.append(card);
  }
}

function setLang(next) {
  lang = I18N[next] ? next : DEFAULT_LANG;
  document.documentElement.lang = lang;
  document.querySelectorAll("[data-i18n]").forEach((e) => { e.textContent = t(e.dataset.i18n); });
  document.querySelector('meta[name="description"]').content = t("meta.description");
  document.getElementById("lang").value = lang;
  document.getElementById("form-status").textContent = "";
  renderHero(); renderGames(); renderNews();
  store("lang", lang);
}

// Language picker
const select = document.getElementById("lang");
for (const [code, label] of Object.entries(LANGS)) {
  const o = el("option", null, label); o.value = code; select.append(o);
}
select.addEventListener("change", () => setLang(select.value));

// Initial language: ?lang= → saved choice → browser language → English
const pick = (code) => (code && I18N[code.slice(0, 2).toLowerCase()] ? code.slice(0, 2).toLowerCase() : null);
const fromBrowser = (navigator.languages || [navigator.language]).map(pick).find(Boolean);
setLang(pick(new URLSearchParams(location.search).get("lang")) || pick(load("lang")) || fromBrowser || DEFAULT_LANG);

// Mobile menu
const menuBtn = document.getElementById("menu");
const nav = document.getElementById("nav");
menuBtn.addEventListener("click", () => {
  const open = nav.classList.toggle("open");
  menuBtn.setAttribute("aria-expanded", String(open));
});
nav.addEventListener("click", (e) => {
  if (e.target.tagName === "A") { nav.classList.remove("open"); menuBtn.setAttribute("aria-expanded", "false"); }
});

// Contact form
document.getElementById("contact-form").addEventListener("submit", (e) => {
  e.preventDefault();
  const form = e.target;
  const status = document.getElementById("form-status");
  const data = Object.fromEntries(new FormData(form));
  status.classList.remove("error");
  if (!form.checkValidity() || !data.name.trim() || !data.message.trim()) {
    status.textContent = t("contact.invalid"); status.classList.add("error"); return;
  }
  if (!CONTACT_EMAIL) { status.textContent = t("contact.unset"); return; }
  const subject = encodeURIComponent(`ItamaRos Games – ${data.name}`);
  const body = encodeURIComponent(`${data.message}\n\n— ${data.name} <${data.email}>`);
  location.href = `mailto:${CONTACT_EMAIL}?subject=${subject}&body=${body}`;
  status.textContent = t("contact.opening");
  form.reset();
});

document.getElementById("year").textContent = new Date().getFullYear();

// Reveal on scroll
const io = "IntersectionObserver" in window ? new IntersectionObserver((entries) => {
  entries.forEach((en) => { if (en.isIntersecting) { en.target.classList.add("visible"); io.unobserve(en.target); } });
}, { threshold: 0.12 }) : null;
document.querySelectorAll(".section-title, .about-grid, .contact-wrap").forEach((e) => {
  if (io) { e.classList.add("reveal"); io.observe(e); }
});

// Starfield
(function stars() {
  const canvas = document.getElementById("stars");
  const ctx = canvas.getContext("2d");
  const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
  let w, h, pts = [];
  function resize() {
    const dpr = Math.min(devicePixelRatio || 1, 2);
    w = innerWidth; h = innerHeight;
    canvas.width = w * dpr; canvas.height = h * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    const n = Math.round((w * h) / 5000);
    pts = Array.from({ length: n }, () => ({ x: Math.random() * w, y: Math.random() * h, z: Math.random() * 0.8 + 0.2, p: Math.random() * Math.PI * 2 }));
  }
  function frame(time) {
    ctx.clearRect(0, 0, w, h);
    for (const s of pts) {
      if (!reduce) { s.y += s.z * 0.25; if (s.y > h) { s.y = 0; s.x = Math.random() * w; } }
      const a = 0.35 + 0.65 * s.z * (0.75 + 0.25 * Math.sin(time / 700 + s.p));
      ctx.fillStyle = `rgba(220,228,255,${a})`;
      ctx.fillRect(s.x, s.y, s.z * 1.8, s.z * 1.8);
    }
    if (!reduce) requestAnimationFrame(frame);
  }
  addEventListener("resize", resize);
  resize();
  requestAnimationFrame(frame);
})();
