# ItamaRos Games – Studio Website

Static multilingual site for ItamaRos Games. No build step.
Languages: English (default), Español, Français, Deutsch, Português.

**Addresses:** the studio site is `games.itamaros.online`, and every game lives at
`https://<slug>.games.itamaros.online` (e.g. `spaceship.games.itamaros.online`).
To launch a new game there: add that subdomain to the game's Vercel project (Settings → Domains),
and if DNS isn't on Vercel, add a CNAME for `<slug>.games` at the DNS provider (Vercel shows the value).

Everything you normally edit is at the top of `script.js`:

- `GAMES` – each game has `name`, `slug` (its address becomes `<slug>.games.itamaros.online`), `released` (YYYY-MM-DD, or `null` for "coming soon"),
  `desc` per language, optional `image`. The hero **Play** button scrolls to the games list,
  where released games are shown newest first. Clicking a game card opens that game's site.
- `NEWS` – newest first.
- `LANGS` / `I18N` – add a language by adding a block with every key.

Language is picked from `?lang=xx`, then the visitor's saved choice, then their browser language, then English.

## Google verification tag (protected)

`index.html` contains the Google Search Console verification `<meta>` tag. Don't remove or edit it.
`scripts/check-verification.js` checks it, and a GitHub Action runs that check on every push and pull request.
Run it locally with `node scripts/check-verification.js`.
