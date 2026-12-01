# ItamaRos Games – Studio Website

Static multilingual site for ItamaRos Games. No build step.
Languages: English (default), Español, Français, Deutsch, Português.

Everything you normally edit is at the top of `script.js`:

- `GAMES` – each game has `name`, `url`, `released` (YYYY-MM-DD, or `null` for "coming soon"),
  `desc` per language, optional `image`. The hero **Play** button always points to the
  released game with the newest date. Clicking a game card opens that game's site.
- `NEWS` – newest first.
- `CONTACT_EMAIL` – where the contact form sends to (empty = "coming soon" note).
- `LANGS` / `I18N` – add a language by adding a block with every key.

Language is picked from `?lang=xx`, then the visitor's saved choice, then their browser language, then English.
