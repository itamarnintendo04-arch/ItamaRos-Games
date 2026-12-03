// =====================================================================
//  CONFIG
// =====================================================================
// URL of the signing server (signer-server/ in this repo), e.g.
// "https://itamaros-signer.onrender.com". Empty = page shows "not connected yet".
const SIGNER_API_URL = "";

// =====================================================================
//  Strings for this page (merged into the site's translations by script.js)
// =====================================================================
window.I18N_EXTRA = {
  en: {
    "signer.meta": "Sign the latest build of ItamaRos Games titles with your own certificate and install it on your iPhone.",
    "signer.eyebrow": "iOS only", "signer.title": "iOS Signer",
    "signer.lead": "Pick a game, add your certificate and profile, and get the latest build signed and ready to install on your iPhone.",
    "signer.notIos": "This signer is for iPhone and iPad. Open this page on your iOS device to install the signed app.",
    "signer.offline": "The signing server isn't connected yet. Please check back soon.",
    "signer.game": "Game", "signer.loading": "Loading games…", "signer.choose": "Choose a game",
    "signer.latest": "Latest build: {v}", "signer.unavailable": "(no build available)",
    "signer.p12": "Certificate (.p12)", "signer.prov": "Provisioning profile (.mobileprovision)",
    "signer.password": "Certificate password", "signer.show": "Show", "signer.hide": "Hide",
    "signer.submit": "Sign & install 🚀", "signer.working": "Fetching the latest build and signing… this can take a minute.",
    "signer.privacy": "🔒 Your certificate and password are sent over HTTPS only to sign this build, and are deleted right after. Nothing is stored.",
    "signer.ready": "Ready to install!", "signer.install": "Install on iPhone", "signer.download": "Download signed IPA",
    "signer.expires": "This link expires in {m} minutes.",
    "signer.trustHint": "After installing, if iOS asks, trust the developer in Settings → General → VPN & Device Management.",
    "signer.again": "Sign another",
    "err.missing": "Please choose a game and add both files.",
    "err.ext": "Check the files: the certificate must be .p12 and the profile .mobileprovision.",
    "err.bad_password": "Wrong password, or the .p12 file is invalid.",
    "err.bad_profile": "The provisioning profile is invalid or doesn't match the certificate.",
    "err.sign_failed": "Signing failed. Make sure the certificate and profile belong together and are still valid.",
    "err.rate_limited": "Too many attempts. Please wait a few minutes and try again.",
    "err.file_too_large": "One of the files is too large.",
    "err.release": "The latest build of this game isn't available right now. Try again later.",
    "err.generic": "Something went wrong. Please try again.",
    "err.network": "Couldn't reach the signing server. Check your connection and try again.",
  },
  es: {
    "signer.meta": "Firma la última versión de los juegos de ItamaRos Games con tu propio certificado e instálala en tu iPhone.",
    "signer.eyebrow": "Solo iOS", "signer.title": "Firmador iOS",
    "signer.lead": "Elige un juego, añade tu certificado y tu perfil, y obtén la última versión firmada y lista para instalar en tu iPhone.",
    "signer.notIos": "Este firmador es para iPhone y iPad. Abre esta página en tu dispositivo iOS para instalar la app firmada.",
    "signer.offline": "El servidor de firma aún no está conectado. Vuelve pronto.",
    "signer.game": "Juego", "signer.loading": "Cargando juegos…", "signer.choose": "Elige un juego",
    "signer.latest": "Última versión: {v}", "signer.unavailable": "(sin versión disponible)",
    "signer.p12": "Certificado (.p12)", "signer.prov": "Perfil de aprovisionamiento (.mobileprovision)",
    "signer.password": "Contraseña del certificado", "signer.show": "Mostrar", "signer.hide": "Ocultar",
    "signer.submit": "Firmar e instalar 🚀", "signer.working": "Descargando la última versión y firmando… puede tardar un minuto.",
    "signer.privacy": "🔒 Tu certificado y tu contraseña se envían por HTTPS solo para firmar esta versión y se eliminan justo después. No se guarda nada.",
    "signer.ready": "¡Listo para instalar!", "signer.install": "Instalar en iPhone", "signer.download": "Descargar IPA firmado",
    "signer.expires": "Este enlace caduca en {m} minutos.",
    "signer.trustHint": "Tras instalar, si iOS lo pide, confía en el desarrollador en Ajustes → General → VPN y gestión de dispositivos.",
    "signer.again": "Firmar otro",
    "err.missing": "Elige un juego y añade los dos archivos.",
    "err.ext": "Revisa los archivos: el certificado debe ser .p12 y el perfil .mobileprovision.",
    "err.bad_password": "Contraseña incorrecta o archivo .p12 no válido.",
    "err.bad_profile": "El perfil no es válido o no coincide con el certificado.",
    "err.sign_failed": "No se pudo firmar. Comprueba que el certificado y el perfil vayan juntos y sigan siendo válidos.",
    "err.rate_limited": "Demasiados intentos. Espera unos minutos y vuelve a intentarlo.",
    "err.file_too_large": "Uno de los archivos es demasiado grande.",
    "err.release": "La última versión de este juego no está disponible ahora. Inténtalo más tarde.",
    "err.generic": "Algo salió mal. Inténtalo de nuevo.",
    "err.network": "No se pudo conectar con el servidor de firma. Revisa tu conexión e inténtalo de nuevo.",
  },
  fr: {
    "signer.meta": "Signez la dernière version des jeux ItamaRos Games avec votre propre certificat et installez-la sur votre iPhone.",
    "signer.eyebrow": "iOS uniquement", "signer.title": "Signature iOS",
    "signer.lead": "Choisissez un jeu, ajoutez votre certificat et votre profil, et obtenez la dernière version signée, prête à installer sur votre iPhone.",
    "signer.notIos": "Cet outil est destiné à l'iPhone et à l'iPad. Ouvrez cette page sur votre appareil iOS pour installer l'app signée.",
    "signer.offline": "Le serveur de signature n'est pas encore connecté. Revenez bientôt.",
    "signer.game": "Jeu", "signer.loading": "Chargement des jeux…", "signer.choose": "Choisissez un jeu",
    "signer.latest": "Dernière version : {v}", "signer.unavailable": "(aucune version disponible)",
    "signer.p12": "Certificat (.p12)", "signer.prov": "Profil de provisionnement (.mobileprovision)",
    "signer.password": "Mot de passe du certificat", "signer.show": "Afficher", "signer.hide": "Masquer",
    "signer.submit": "Signer et installer 🚀", "signer.working": "Récupération de la dernière version et signature… cela peut prendre une minute.",
    "signer.privacy": "🔒 Votre certificat et votre mot de passe sont envoyés en HTTPS uniquement pour signer cette version, puis supprimés aussitôt. Rien n'est conservé.",
    "signer.ready": "Prêt à installer !", "signer.install": "Installer sur l'iPhone", "signer.download": "Télécharger l'IPA signé",
    "signer.expires": "Ce lien expire dans {m} minutes.",
    "signer.trustHint": "Après l'installation, si iOS le demande, faites confiance au développeur dans Réglages → Général → VPN et gestion de l'appareil.",
    "signer.again": "Signer un autre",
    "err.missing": "Choisissez un jeu et ajoutez les deux fichiers.",
    "err.ext": "Vérifiez les fichiers : le certificat doit être en .p12 et le profil en .mobileprovision.",
    "err.bad_password": "Mot de passe incorrect ou fichier .p12 invalide.",
    "err.bad_profile": "Le profil est invalide ou ne correspond pas au certificat.",
    "err.sign_failed": "La signature a échoué. Vérifiez que le certificat et le profil vont ensemble et sont encore valides.",
    "err.rate_limited": "Trop de tentatives. Patientez quelques minutes et réessayez.",
    "err.file_too_large": "Un des fichiers est trop volumineux.",
    "err.release": "La dernière version de ce jeu n'est pas disponible pour le moment. Réessayez plus tard.",
    "err.generic": "Une erreur est survenue. Veuillez réessayer.",
    "err.network": "Impossible de joindre le serveur de signature. Vérifiez votre connexion et réessayez.",
  },
  de: {
    "signer.meta": "Signiere die neueste Version der Spiele von ItamaRos Games mit deinem eigenen Zertifikat und installiere sie auf deinem iPhone.",
    "signer.eyebrow": "Nur iOS", "signer.title": "iOS-Signierer",
    "signer.lead": "Wähle ein Spiel, füge dein Zertifikat und Profil hinzu und erhalte die neueste Version signiert und bereit zur Installation auf deinem iPhone.",
    "signer.notIos": "Dieser Signierer ist für iPhone und iPad. Öffne diese Seite auf deinem iOS-Gerät, um die signierte App zu installieren.",
    "signer.offline": "Der Signier-Server ist noch nicht verbunden. Schau bald wieder vorbei.",
    "signer.game": "Spiel", "signer.loading": "Spiele werden geladen…", "signer.choose": "Spiel auswählen",
    "signer.latest": "Neueste Version: {v}", "signer.unavailable": "(keine Version verfügbar)",
    "signer.p12": "Zertifikat (.p12)", "signer.prov": "Bereitstellungsprofil (.mobileprovision)",
    "signer.password": "Zertifikatspasswort", "signer.show": "Anzeigen", "signer.hide": "Verbergen",
    "signer.submit": "Signieren & installieren 🚀", "signer.working": "Neueste Version wird geladen und signiert… das kann eine Minute dauern.",
    "signer.privacy": "🔒 Dein Zertifikat und Passwort werden nur per HTTPS zum Signieren dieser Version gesendet und danach sofort gelöscht. Nichts wird gespeichert.",
    "signer.ready": "Bereit zur Installation!", "signer.install": "Auf dem iPhone installieren", "signer.download": "Signierte IPA herunterladen",
    "signer.expires": "Dieser Link läuft in {m} Minuten ab.",
    "signer.trustHint": "Falls iOS nach der Installation fragt, vertraue dem Entwickler unter Einstellungen → Allgemein → VPN und Geräteverwaltung.",
    "signer.again": "Weitere signieren",
    "err.missing": "Bitte wähle ein Spiel und füge beide Dateien hinzu.",
    "err.ext": "Prüfe die Dateien: Das Zertifikat muss .p12 und das Profil .mobileprovision sein.",
    "err.bad_password": "Falsches Passwort oder ungültige .p12-Datei.",
    "err.bad_profile": "Das Profil ist ungültig oder passt nicht zum Zertifikat.",
    "err.sign_failed": "Signieren fehlgeschlagen. Prüfe, ob Zertifikat und Profil zusammengehören und noch gültig sind.",
    "err.rate_limited": "Zu viele Versuche. Bitte warte ein paar Minuten und versuche es erneut.",
    "err.file_too_large": "Eine der Dateien ist zu groß.",
    "err.release": "Die neueste Version dieses Spiels ist gerade nicht verfügbar. Versuche es später erneut.",
    "err.generic": "Etwas ist schiefgelaufen. Bitte versuche es erneut.",
    "err.network": "Der Signier-Server ist nicht erreichbar. Prüfe deine Verbindung und versuche es erneut.",
  },
  pt: {
    "signer.meta": "Assine a versão mais recente dos jogos da ItamaRos Games com seu próprio certificado e instale no seu iPhone.",
    "signer.eyebrow": "Somente iOS", "signer.title": "Assinador iOS",
    "signer.lead": "Escolha um jogo, adicione seu certificado e perfil e receba a versão mais recente assinada e pronta para instalar no seu iPhone.",
    "signer.notIos": "Este assinador é para iPhone e iPad. Abra esta página no seu dispositivo iOS para instalar o app assinado.",
    "signer.offline": "O servidor de assinatura ainda não está conectado. Volte em breve.",
    "signer.game": "Jogo", "signer.loading": "Carregando jogos…", "signer.choose": "Escolha um jogo",
    "signer.latest": "Versão mais recente: {v}", "signer.unavailable": "(nenhuma versão disponível)",
    "signer.p12": "Certificado (.p12)", "signer.prov": "Perfil de provisionamento (.mobileprovision)",
    "signer.password": "Senha do certificado", "signer.show": "Mostrar", "signer.hide": "Ocultar",
    "signer.submit": "Assinar e instalar 🚀", "signer.working": "Baixando a versão mais recente e assinando… isso pode levar um minuto.",
    "signer.privacy": "🔒 Seu certificado e sua senha são enviados por HTTPS apenas para assinar esta versão e apagados logo em seguida. Nada é guardado.",
    "signer.ready": "Pronto para instalar!", "signer.install": "Instalar no iPhone", "signer.download": "Baixar IPA assinado",
    "signer.expires": "Este link expira em {m} minutos.",
    "signer.trustHint": "Depois de instalar, se o iOS pedir, confie no desenvolvedor em Ajustes → Geral → VPN e Gerenciamento de Dispositivos.",
    "signer.again": "Assinar outro",
    "err.missing": "Escolha um jogo e adicione os dois arquivos.",
    "err.ext": "Verifique os arquivos: o certificado deve ser .p12 e o perfil .mobileprovision.",
    "err.bad_password": "Senha incorreta ou arquivo .p12 inválido.",
    "err.bad_profile": "O perfil é inválido ou não corresponde ao certificado.",
    "err.sign_failed": "Falha ao assinar. Verifique se o certificado e o perfil combinam e ainda são válidos.",
    "err.rate_limited": "Muitas tentativas. Aguarde alguns minutos e tente novamente.",
    "err.file_too_large": "Um dos arquivos é grande demais.",
    "err.release": "A versão mais recente deste jogo não está disponível agora. Tente mais tarde.",
    "err.generic": "Algo deu errado. Tente novamente.",
    "err.network": "Não foi possível conectar ao servidor de assinatura. Verifique sua conexão e tente novamente.",
  },
};

// =====================================================================
//  PAGE (runs after script.js has set up the language)
// =====================================================================
document.addEventListener("DOMContentLoaded", () => {
  const $ = (id) => document.getElementById(id);
  const tr = (k, vars = {}) => Object.entries(vars).reduce((s, [a, b]) => s.replace(`{${a}}`, b), t(k));
  const API = SIGNER_API_URL.replace(/\/+$/, "");
  const form = $("sign-form"), gameSel = $("game"), status = $("sign-status"), btn = $("sign-btn");
  let games = [];

  const isIOS = /iPad|iPhone|iPod/.test(navigator.userAgent) || (navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1);
  $("ios-note").hidden = isIOS;

  function setStatus(msg, isError) { status.textContent = msg || ""; status.classList.toggle("error", Boolean(isError)); }
  function errorText(code) {
    const map = { bad_password: "err.bad_password", bad_profile: "err.bad_profile", sign_failed: "err.sign_failed", rate_limited: "err.rate_limited",
      file_too_large: "err.file_too_large", release_unavailable: "err.release", no_ipa_in_release: "err.release", missing_files: "err.missing", network: "err.network" };
    return t(map[code] || "err.generic");
  }

  function renderGameOptions() {
    const current = gameSel.value;
    gameSel.innerHTML = "";
    if (!games.length) { const o = el("option", null, t("signer.loading")); o.value = ""; gameSel.append(o); return; }
    const ph = el("option", null, t("signer.choose")); ph.value = ""; gameSel.append(ph);
    for (const g of games) {
      const o = el("option", null, g.available === false ? `${g.name} ${t("signer.unavailable")}` : g.name);
      o.value = g.id; o.disabled = g.available === false; gameSel.append(o);
    }
    if (current) gameSel.value = current;
    else if (games.filter((g) => g.available !== false).length === 1) gameSel.value = games.find((g) => g.available !== false).id;
    renderGameInfo();
  }
  function renderGameInfo() {
    const g = games.find((x) => x.id === gameSel.value);
    $("game-info").textContent = g && g.version ? tr("signer.latest", { v: g.version }) : "";
  }
  gameSel.addEventListener("change", renderGameInfo);

  $("pw-toggle").addEventListener("click", () => {
    const pw = $("password"), show = pw.type === "password";
    pw.type = show ? "text" : "password";
    $("pw-toggle").textContent = t(show ? "signer.hide" : "signer.show");
    $("pw-toggle").dataset.i18n = show ? "signer.hide" : "signer.show";
  });

  document.addEventListener("langchange", () => {
    if (!gameSel.disabled) renderGameOptions();
    if (status.textContent && status.dataset.key) setStatus(status.dataset.key === "working" ? t("signer.working") : errorText(status.dataset.key), status.dataset.key !== "working");
    if (!$("result").hidden && $("result").dataset.minutes) $("result-expiry").textContent = tr("signer.expires", { m: $("result").dataset.minutes });
  });

  function offline() {
    $("offline-note").hidden = false; btn.disabled = true; gameSel.disabled = true;
    gameSel.innerHTML = ""; const o = el("option", null, "—"); o.value = ""; gameSel.append(o);
  }

  async function loadGames() {
    if (!API) return offline();
    try {
      const r = await fetch(`${API}/api/games`);
      if (!r.ok) throw new Error();
      games = (await r.json()).games || [];
      gameSel.disabled = false;
      renderGameOptions();
    } catch { offline(); }
  }

  form.addEventListener("submit", async (e) => {
    e.preventDefault();
    const p12 = $("p12").files[0], prov = $("prov").files[0];
    status.dataset.key = "";
    if (!gameSel.value || !p12 || !prov) { status.dataset.key = "missing_files"; return setStatus(t("err.missing"), true); }
    if (!/\.(p12|pfx)$/i.test(p12.name) || !/\.mobileprovision$/i.test(prov.name)) return setStatus(t("err.ext"), true);
    const fd = new FormData();
    fd.append("game", gameSel.value);
    fd.append("password", $("password").value);
    fd.append("p12", p12);
    fd.append("mobileprovision", prov);
    btn.disabled = true; status.dataset.key = "working"; setStatus(t("signer.working"));
    try {
      let r;
      try { r = await fetch(`${API}/api/sign`, { method: "POST", body: fd }); }
      catch { throw Object.assign(new Error(), { code: "network" }); }
      const data = await r.json().catch(() => ({}));
      if (!r.ok) throw Object.assign(new Error(), { code: data.error });
      $("password").value = "";
      showResult(data);
      setStatus(""); status.dataset.key = "";
    } catch (err) {
      status.dataset.key = err.code || "generic";
      setStatus(errorText(err.code), true);
    } finally { btn.disabled = false; }
  });

  function showResult(data) {
    $("result-app").textContent = `${data.app.name} ${data.app.version}`.trim();
    $("install-btn").href = data.installUrl;
    $("download-btn").href = data.ipaUrl;
    $("result").dataset.minutes = data.expiresInMinutes;
    $("result-expiry").textContent = tr("signer.expires", { m: data.expiresInMinutes });
    form.hidden = true; $("result").hidden = false;
    $("result").scrollIntoView({ behavior: "smooth", block: "start" });
  }
  $("again-btn").addEventListener("click", () => { $("result").hidden = true; form.hidden = false; });

  loadGames();
});
