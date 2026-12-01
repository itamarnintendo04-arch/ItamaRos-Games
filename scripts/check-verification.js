// Fails if the Google Search Console verification tag is missing or changed.
// Run: node scripts/check-verification.js
const fs = require("fs");
const path = require("path");

const EXPECTED = '<meta name="google-site-verification" content="Vg4kkv-zfwNS8r1GgmYYyCjVRBkmy1z9GGyExt8EtEg" />';
const html = fs.readFileSync(path.join(__dirname, "..", "index.html"), "utf8");
const head = (html.match(/<head>([\s\S]*?)<\/head>/i) || [])[1] || "";
const tags = head.match(/<meta[^>]+name="google-site-verification"[^>]*>/gi) || [];

if (tags.length !== 1 || tags[0].trim() !== EXPECTED) {
  console.error("✗ Google verification tag is missing, changed, duplicated or outside <head>.");
  console.error("  Expected exactly one, inside <head>:\n  " + EXPECTED);
  console.error("  Found: " + (tags.length ? tags.join("\n         ") : "none"));
  process.exit(1);
}
console.log("✓ Google verification tag present and unchanged.");
