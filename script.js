// ===== Config =====
// Email that receives contact-form messages (opens the visitor's mail app).
// Leave empty to show a "coming soon" note instead.
const CONTACT_EMAIL = "";

// ===== News (newest first). Add new items at the top. =====
const NEWS = [
  {
    date: "2026-12-01",
    he: { title: "האתר של הסטודיו עלה לאוויר!", body: "ברוכים הבאים לבית החדש של ItamaRos Games. כאן תמצאו את כל המשחקים, העדכונים והחדשות שלנו." },
    en: { title: "Our studio site is live!", body: "Welcome to the new home of ItamaRos Games. This is where you'll find all our games, updates and news." },
  },
  {
    date: "2026-11-15",
    he: { title: "SpaceShip זמין לשחק", body: "המשחק הראשון שלנו מחכה לכם – נכנסים לאתר המשחק ומתחילים לטוס." },
    en: { title: "SpaceShip is ready to play", body: "Our first game is waiting for you – head to the game's site and start flying." },
  },
  {
    date: "2026-10-20",
    he: { title: "מה הלאה?", body: "אנחנו כבר עובדים על רעיונות חדשים. שווה לחזור לכאן מדי פעם." },
    en: { title: "What's next?", body: "We're already working on new ideas. Check back here from time to time." },
  },
];

// ===== Translations =====
const I18N = {
  he: {
    "nav.about": "מי אנחנו", "nav.games": "המשחקים", "nav.news": "חדשות", "nav.contact": "צור קשר",
    "hero.eyebrow": "סטודיו עצמאי למשחקים",
    "hero.lead": "אנחנו בונים משחקים שנולדים מתוך סקרנות, אהבה לחלל ורצון לשחק. ההרפתקה מתחילה כאן.",
    "hero.play": "לשחק ב-SpaceShip 🚀", "hero.more": "הכירו אותנו",
    "about.title": "מי אנחנו",
    "about.text": "ItamaRos Games הוא סטודיו עצמאי לפיתוח משחקים. אנחנו מאמינים שמשחק טוב מתחיל ברעיון פשוט, ממשיך בהמון ניסוי וטעייה ומסתיים בחוויה שרוצים לחזור אליה. SpaceShip הוא המשחק הראשון שלנו – ויש עוד הרבה בדרך.",
    "about.v1t": "כיף קודם כל", "about.v1": "כל החלטה עוברת את המבחן הפשוט: האם זה כיף לשחק?",
    "about.v2t": "בנוי באהבה", "about.v2": "מעצבים, מתכנתים ומשפרים כל פרט בעצמנו.",
    "about.v3t": "חולמים בגדול", "about.v3": "מתחילים בקטן, אבל השמיים הם לא הגבול.",
    "games.title": "המשחקים שלנו", "games.available": "זמין עכשיו",
    "games.spaceship": "המשחק הראשון של הסטודיו: קחו את ההגה של חללית, התחמקו מסכנות ותנו לכוכבים להוביל אתכם. נכנסים ומשחקים ישר מהדפדפן.",
    "games.cta": "לאתר המשחק ↗",
    "games.nextTitle": "המשחק הבא", "games.soon": "בקרוב",
    "games.next": "משהו חדש מתבשל במעבדה. עקבו אחרי החדשות כדי להיות הראשונים לשמוע.",
    "news.title": "חדשות",
    "contact.title": "צור קשר",
    "contact.lead": "יש לכם רעיון, שאלה, באג שמצאתם או סתם רוצים להגיד שלום? נשמח לשמוע מכם.",
    "contact.name": "שם", "contact.email": "אימייל", "contact.message": "הודעה", "contact.send": "שליחה",
    "contact.invalid": "נא למלא את כל השדות עם כתובת אימייל תקינה.",
    "contact.opening": "פותחים את תוכנת המייל שלכם… תודה! 🚀",
    "contact.unset": "טופס יצירת הקשר יופעל בקרוב. תודה על הסבלנות!",
    "footer.tag": "נבנה בין הכוכבים ✦",
    "meta.description": "ItamaRos Games – סטודיו עצמאי למשחקים, היוצרים של SpaceShip.",
  },
  en: {
    "nav.about": "About", "nav.games": "Games", "nav.news": "News", "nav.contact": "Contact",
    "hero.eyebrow": "Independent game studio",
    "hero.lead": "We build games born from curiosity, a love of space and the urge to play. The adventure starts here.",
    "hero.play": "Play SpaceShip 🚀", "hero.more": "Meet the studio",
    "about.title": "About us",
    "about.text": "ItamaRos Games is an independent game studio. We believe a great game starts with a simple idea, grows through lots of trial and error, and ends up as an experience you want to come back to. SpaceShip is our first game – and there's much more on the way.",
    "about.v1t": "Fun first", "about.v1": "Every decision passes one simple test: is it fun to play?",
    "about.v2t": "Made with love", "about.v2": "We design, code and polish every detail ourselves.",
    "about.v3t": "Dream big", "about.v3": "We start small, but the sky is not the limit.",
    "games.title": "Our games", "games.available": "Available now",
    "games.spaceship": "The studio's first game: take the helm of a spaceship, dodge danger and let the stars guide you. Jump in and play right in your browser.",
    "games.cta": "Visit the game site ↗",
    "games.nextTitle": "Next game", "games.soon": "Coming soon",
    "games.next": "Something new is brewing in the lab. Follow the news to be the first to know.",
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
};

let lang = "he";
const t = (key) => I18N[lang][key] ?? key;

function store(k, v) { try { localStorage.setItem(k, v); } catch (_) {} }
function load(k) { try { return localStorage.getItem(k); } catch (_) { return null; } }

function renderNews() {
  const list = document.getElementById("news-list");
  const fmt = new Intl.DateTimeFormat(lang === "he" ? "he-IL" : "en-US", { day: "numeric", month: "long", year: "numeric" });
  list.innerHTML = "";
  for (const item of NEWS) {
    const c = item[lang];
    const el = document.createElement("article");
    el.className = "news-card reveal visible";
    const time = document.createElement("time");
    time.dateTime = item.date;
    time.textContent = fmt.format(new Date(item.date + "T12:00:00"));
    const h = document.createElement("h3"); h.textContent = c.title;
    const p = document.createElement("p"); p.textContent = c.body;
    el.append(time, h, p);
    list.append(el);
  }
}

function setLang(next) {
  lang = next;
  const html = document.documentElement;
  html.lang = lang;
  html.dir = lang === "he" ? "rtl" : "ltr";
  document.querySelectorAll("[data-i18n]").forEach((el) => { el.textContent = t(el.dataset.i18n); });
  document.querySelector('meta[name="description"]').content = t("meta.description");
  document.getElementById("lang").textContent = lang === "he" ? "EN" : "עב";
  document.getElementById("form-status").textContent = "";
  renderNews();
  store("lang", lang);
}

// Language: saved choice → ?lang= → browser language → Hebrew
const urlLang = new URLSearchParams(location.search).get("lang");
const initial = ["he", "en"].includes(urlLang) ? urlLang
  : load("lang") || (navigator.language?.startsWith("he") ? "he" : (navigator.language ? "en" : "he"));
setLang(initial === "en" ? "en" : "he");
document.getElementById("lang").addEventListener("click", () => setLang(lang === "he" ? "en" : "he"));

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
document.querySelectorAll(".section-title, .about-grid, .game-card, .contact-wrap").forEach((el) => {
  if (io) { el.classList.add("reveal"); io.observe(el); }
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
