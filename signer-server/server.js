// ItamaRos Games – iOS signer server
// Pulls the latest IPA of a configured game from GitHub Releases, re-signs it
// with the visitor's .p12 + .mobileprovision (zsign), and serves an
// itms-services install link. Certificates and passwords are only written to a
// private temp folder for the few seconds signing takes, then deleted. They are
// never logged or kept.
"use strict";

const http = require("http");
const fs = require("fs");
const fsp = fs.promises;
const path = require("path");
const os = require("os");
const crypto = require("crypto");
const { execFile } = require("child_process");
const { pipeline } = require("stream/promises");
const { Readable } = require("stream");
const Busboy = require("busboy");

// ---------- config (env) ----------
const PORT = +process.env.PORT || 8080;
const PUBLIC_URL = (process.env.PUBLIC_URL || "").replace(/\/+$/, ""); // https://signer.example.com (required for install links)
const ALLOWED_ORIGINS = (process.env.ALLOWED_ORIGINS || "").split(",").map((s) => s.trim()).filter(Boolean);
const GITHUB_TOKEN = process.env.GITHUB_TOKEN || ""; // only needed for private repos / higher rate limits
const GITHUB_API = (process.env.GITHUB_API || "https://api.github.com").replace(/\/+$/, "");
const ZSIGN = process.env.ZSIGN_PATH || "zsign";
const DATA_DIR = process.env.DATA_DIR || path.join(os.tmpdir(), "itamaros-signer");
const LINK_TTL_MIN = +process.env.LINK_TTL_MIN || 60;
const MAX_CONCURRENT = +process.env.MAX_CONCURRENT || 2;
const RATE_LIMIT = +process.env.RATE_LIMIT_PER_10MIN || 10;
const GAMES = JSON.parse(fs.readFileSync(process.env.GAMES_FILE || path.join(__dirname, "games.json"), "utf8"));

const LIMITS = { p12: 256 * 1024, mobileprovision: 1024 * 1024, password: 1024 };
const CACHE_DIR = path.join(DATA_DIR, "cache");
const OUT_DIR = path.join(DATA_DIR, "signed");
const WORK_DIR = path.join(DATA_DIR, "work");

// ---------- helpers ----------
const log = (...a) => console.log(new Date().toISOString(), ...a);
const newId = () => crypto.randomBytes(16).toString("hex");
const isId = (s) => /^[a-f0-9]{32}$/.test(s);

function run(cmd, args, opts = {}) {
  return new Promise((resolve, reject) => {
    execFile(cmd, args, { maxBuffer: 16 * 1024 * 1024, timeout: opts.timeout || 10 * 60 * 1000, ...opts }, (err, stdout, stderr) => {
      if (err) { err.stdout = stdout; err.stderr = stderr; reject(err); } else resolve({ stdout, stderr });
    });
  });
}

class HttpError extends Error { constructor(status, code, message) { super(message || code); this.status = status; this.code = code; } }

function send(res, status, body, headers = {}) {
  const isJson = typeof body !== "string" && !Buffer.isBuffer(body);
  res.writeHead(status, { "Content-Type": isJson ? "application/json; charset=utf-8" : "text/plain; charset=utf-8", ...headers });
  res.end(isJson ? JSON.stringify(body) : body);
}

function cors(req, res) {
  const origin = req.headers.origin;
  if (origin && (ALLOWED_ORIGINS.includes("*") || ALLOWED_ORIGINS.includes(origin))) {
    res.setHeader("Access-Control-Allow-Origin", origin);
    res.setHeader("Vary", "Origin");
    res.setHeader("Access-Control-Allow-Methods", "GET, POST, OPTIONS");
    res.setHeader("Access-Control-Allow-Headers", "Content-Type");
    res.setHeader("Access-Control-Max-Age", "600");
  }
}

const xmlEscape = (s) => String(s).replace(/[<>&'"]/g, (c) => ({ "<": "&lt;", ">": "&gt;", "&": "&amp;", "'": "&apos;", '"': "&quot;" }[c]));

// ---------- rate limit + concurrency ----------
const hits = new Map();
function rateLimited(ip) {
  const now = Date.now(), win = 10 * 60 * 1000;
  const list = (hits.get(ip) || []).filter((t) => now - t < win);
  list.push(now); hits.set(ip, list);
  return list.length > RATE_LIMIT;
}
let active = 0; const waiting = [];
async function slot(fn) {
  if (active >= MAX_CONCURRENT) await new Promise((r) => waiting.push(r));
  active++;
  try { return await fn(); } finally { active--; const next = waiting.shift(); if (next) next(); }
}

// ---------- GitHub releases ----------
const releaseCache = new Map(); // gameId -> { at, info }
async function gh(url, accept = "application/vnd.github+json") {
  const headers = { Accept: accept, "User-Agent": "itamaros-signer", "X-GitHub-Api-Version": "2022-11-28" };
  if (GITHUB_TOKEN) headers.Authorization = `Bearer ${GITHUB_TOKEN}`;
  const r = await fetch(url, { headers, redirect: "follow" });
  if (!r.ok) throw new HttpError(502, "release_unavailable", `GitHub ${r.status} for ${url}`);
  return r;
}

async function latestRelease(game) {
  const c = releaseCache.get(game.id);
  if (c && Date.now() - c.at < 5 * 60 * 1000) return c.info;
  const rel = await (await gh(`${GITHUB_API}/repos/${game.repo}/releases/latest`)).json();
  const pattern = new RegExp(game.asset || "\\.ipa$", "i");
  const asset = (rel.assets || []).find((a) => pattern.test(a.name));
  if (!asset) throw new HttpError(502, "no_ipa_in_release", `No IPA asset in latest release of ${game.repo}`);
  const info = { tag: rel.tag_name, published: rel.published_at, assetId: asset.id, assetName: asset.name, size: asset.size, apiUrl: asset.url };
  releaseCache.set(game.id, { at: Date.now(), info });
  return info;
}

const downloading = new Map();
async function cachedIpa(game) {
  const info = await latestRelease(game);
  const file = path.join(CACHE_DIR, `${game.id}-${info.assetId}.ipa`);
  if (fs.existsSync(file)) return { file, info };
  if (!downloading.has(file)) {
    downloading.set(file, (async () => {
      const r = await gh(info.apiUrl, "application/octet-stream");
      const tmp = `${file}.${newId()}.part`;
      await pipeline(Readable.fromWeb(r.body), fs.createWriteStream(tmp));
      await fsp.rename(tmp, file);
      // drop older cached versions of this game
      for (const f of await fsp.readdir(CACHE_DIR)) if (f.startsWith(`${game.id}-`) && path.join(CACHE_DIR, f) !== file) await fsp.rm(path.join(CACHE_DIR, f), { force: true });
      log("cached", game.id, info.tag, info.assetName);
    })().finally(() => downloading.delete(file)));
  }
  await downloading.get(file);
  return { file, info };
}

// ---------- upload parsing ----------
function parseUpload(req) {
  return new Promise((resolve, reject) => {
    let bb;
    try { bb = Busboy({ headers: req.headers, limits: { files: 2, fields: 4, fileSize: LIMITS.mobileprovision, fieldSize: LIMITS.password } }); }
    catch { return reject(new HttpError(400, "bad_request")); }
    const fields = {}, files = {};
    let failed = null;
    bb.on("field", (name, val, info) => { if (info.valueTruncated) failed = new HttpError(400, "field_too_large"); fields[name] = val; });
    bb.on("file", (name, stream) => {
      if (!["p12", "mobileprovision"].includes(name)) { stream.resume(); return; }
      const chunks = []; let size = 0;
      stream.on("data", (d) => { size += d.length; if (size <= LIMITS[name]) chunks.push(d); });
      stream.on("limit", () => { failed = new HttpError(413, "file_too_large"); });
      stream.on("end", () => { if (size > LIMITS[name]) failed = new HttpError(413, "file_too_large"); files[name] = Buffer.concat(chunks); });
    });
    bb.on("error", () => reject(new HttpError(400, "bad_request")));
    bb.on("close", () => (failed ? reject(failed) : resolve({ fields, files })));
    req.pipe(bb);
  });
}

// ---------- read app info from signed IPA ----------
const PLIST_PY = `
import sys, zipfile, plistlib, re, json
z = zipfile.ZipFile(sys.argv[1])
names = [n for n in z.namelist() if re.fullmatch(r"Payload/[^/]+\\.app/Info\\.plist", n)]
p = plistlib.loads(z.read(names[0]))
print(json.dumps({"bundleId": p.get("CFBundleIdentifier",""), "version": p.get("CFBundleShortVersionString") or p.get("CFBundleVersion",""),
  "title": p.get("CFBundleDisplayName") or p.get("CFBundleName","App")}))
`;
async function appInfo(ipa) {
  const { stdout } = await run("python3", ["-I", "-c", PLIST_PY, ipa], { timeout: 60000 });
  return JSON.parse(stdout);
}

// ---------- signing ----------
async function sign(game, p12, prov, password) {
  const { file: srcIpa, info } = await cachedIpa(game);
  const id = newId();
  const work = path.join(WORK_DIR, id);
  const outDir = path.join(OUT_DIR, id);
  await fsp.mkdir(work, { recursive: true, mode: 0o700 });
  try {
    const p12Path = path.join(work, "cert.p12"), provPath = path.join(work, "profile.mobileprovision");
    await fsp.writeFile(p12Path, p12, { mode: 0o600 });
    await fsp.writeFile(provPath, prov, { mode: 0o600 });
    await fsp.mkdir(outDir, { recursive: true });
    const outIpa = path.join(outDir, "app.ipa");
    try {
      await run(ZSIGN, ["-f", "-q", "-k", p12Path, "-p", password, "-m", provPath, "-t", path.join(work, "tmp"), "-o", outIpa, srcIpa]);
    } catch (e) {
      const msg = `${e.stdout || ""}\n${e.stderr || ""}`.toLowerCase();
      log("sign failed", game.id, msg.split("\n").filter(Boolean).slice(-3).join(" | ").replace(/-p\s+\S+/g, "-p ***"));
      await fsp.rm(outDir, { recursive: true, force: true });
      if (/password|pkcs12|p12|private key|mac verify/.test(msg)) throw new HttpError(400, "bad_password");
      if (/provision|mobileprovision|profile/.test(msg)) throw new HttpError(400, "bad_profile");
      throw new HttpError(400, "sign_failed");
    }
    if (!fs.existsSync(outIpa)) throw new HttpError(500, "sign_failed");
    const meta = { game: game.id, name: game.name, release: info.tag, created: Date.now(), ...(await appInfo(outIpa)) };
    await fsp.writeFile(path.join(outDir, "meta.json"), JSON.stringify(meta));
    return { id, meta };
  } finally {
    await fsp.rm(work, { recursive: true, force: true }); // certificate + password files gone
  }
}

// ---------- cleanup expired links ----------
async function cleanup() {
  const now = Date.now();
  for (const id of await fsp.readdir(OUT_DIR).catch(() => [])) {
    const dir = path.join(OUT_DIR, id);
    const st = await fsp.stat(dir).catch(() => null);
    if (st && now - st.mtimeMs > LINK_TTL_MIN * 60 * 1000) await fsp.rm(dir, { recursive: true, force: true });
  }
  for (const id of await fsp.readdir(WORK_DIR).catch(() => [])) {
    const dir = path.join(WORK_DIR, id); const st = await fsp.stat(dir).catch(() => null);
    if (st && now - st.mtimeMs > 30 * 60 * 1000) await fsp.rm(dir, { recursive: true, force: true });
  }
  for (const [ip, list] of hits) if (!list.some((t) => now - t < 10 * 60 * 1000)) hits.delete(ip);
}

async function readMeta(id) {
  if (!isId(id)) return null;
  const dir = path.join(OUT_DIR, id);
  try {
    const meta = JSON.parse(await fsp.readFile(path.join(dir, "meta.json"), "utf8"));
    if (Date.now() - meta.created > LINK_TTL_MIN * 60 * 1000) return null;
    return { meta, dir };
  } catch { return null; }
}

// ---------- routes ----------
async function handle(req, res) {
  cors(req, res);
  res.setHeader("X-Content-Type-Options", "nosniff");
  res.setHeader("Referrer-Policy", "no-referrer");
  const url = new URL(req.url, "http://x");
  const p = url.pathname;
  if (req.method === "OPTIONS") return send(res, 204, "");

  if (req.method === "GET" && p === "/healthz") return send(res, 200, { ok: true });

  if (req.method === "GET" && p === "/api/games") {
    const out = await Promise.all(GAMES.map(async (g) => {
      try { const r = await latestRelease(g); return { id: g.id, name: g.name, version: r.tag, published: r.published, size: r.size }; }
      catch { return { id: g.id, name: g.name, available: false }; }
    }));
    return send(res, 200, { games: out }, { "Cache-Control": "public, max-age=60" });
  }

  if (req.method === "POST" && p === "/api/sign") {
    if (!PUBLIC_URL) throw new HttpError(500, "server_not_configured");
    const ip = (req.headers["x-forwarded-for"] || req.socket.remoteAddress || "").split(",")[0].trim();
    if (rateLimited(ip)) throw new HttpError(429, "rate_limited");
    const { fields, files } = await parseUpload(req);
    const game = GAMES.find((g) => g.id === fields.game);
    if (!game) throw new HttpError(400, "unknown_game");
    if (!files.p12?.length || !files.mobileprovision?.length) throw new HttpError(400, "missing_files");
    if (typeof fields.password !== "string") throw new HttpError(400, "missing_password");
    const { id, meta } = await slot(() => sign(game, files.p12, files.mobileprovision, fields.password));
    log("signed", game.id, meta.release, id.slice(0, 6));
    const manifest = `${PUBLIC_URL}/i/${id}/manifest.plist`;
    return send(res, 200, {
      installUrl: `itms-services://?action=download-manifest&url=${encodeURIComponent(manifest)}`,
      ipaUrl: `${PUBLIC_URL}/i/${id}/app.ipa`,
      expiresInMinutes: LINK_TTL_MIN,
      app: { name: meta.title, version: meta.version, bundleId: meta.bundleId, release: meta.release },
    });
  }

  let m;
  if (req.method === "GET" && (m = p.match(/^\/i\/([a-f0-9]{32})\/manifest\.plist$/))) {
    const found = await readMeta(m[1]);
    if (!found) throw new HttpError(404, "expired");
    const { meta } = found;
    const xml = `<?xml version="1.0" encoding="UTF-8"?>
<!DOCTYPE plist PUBLIC "-//Apple//DTD PLIST 1.0//EN" "http://www.apple.com/DTDs/PropertyList-1.0.dtd">
<plist version="1.0"><dict><key>items</key><array><dict>
<key>assets</key><array><dict><key>kind</key><string>software-package</string><key>url</key><string>${xmlEscape(`${PUBLIC_URL}/i/${m[1]}/app.ipa`)}</string></dict></array>
<key>metadata</key><dict>
<key>bundle-identifier</key><string>${xmlEscape(meta.bundleId)}</string>
<key>bundle-version</key><string>${xmlEscape(meta.version)}</string>
<key>kind</key><string>software</string>
<key>title</key><string>${xmlEscape(meta.title)}</string>
</dict></dict></array></dict></plist>`;
    return send(res, 200, xml, { "Content-Type": "application/xml; charset=utf-8", "Cache-Control": "no-store" });
  }

  if (req.method === "GET" && (m = p.match(/^\/i\/([a-f0-9]{32})\/app\.ipa$/))) {
    const found = await readMeta(m[1]);
    if (!found) throw new HttpError(404, "expired");
    const file = path.join(found.dir, "app.ipa");
    const st = await fsp.stat(file);
    res.writeHead(200, { "Content-Type": "application/octet-stream", "Content-Length": st.size, "Cache-Control": "no-store",
      "Content-Disposition": `attachment; filename="${`${found.meta.game}-${found.meta.release}-signed.ipa`.replace(/[^\w.-]/g, "_")}"` });
    return pipeline(fs.createReadStream(file), res);
  }

  throw new HttpError(404, "not_found");
}

async function main() {
  for (const d of [CACHE_DIR, OUT_DIR, WORK_DIR]) await fsp.mkdir(d, { recursive: true, mode: 0o700 });
  await cleanup();
  setInterval(() => cleanup().catch(() => {}), 5 * 60 * 1000).unref();
  http.createServer((req, res) => {
    handle(req, res).catch((e) => {
      const status = e.status || 500;
      if (status >= 500) log("error", e.code || "", e.message);
      if (!res.headersSent) send(res, status, { error: e.code || "server_error" });
      else res.destroy();
    });
  }).listen(PORT, () => log(`signer listening on :${PORT}`, PUBLIC_URL ? `(${PUBLIC_URL})` : "(PUBLIC_URL not set)"));
}

if (require.main === module) main();
module.exports = { main };
