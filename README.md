# ItamaRos Games – Studio Website

Static multilingual site for ItamaRos Games. No build step.
Languages: English (default), Español, Français, Deutsch, Português.

Everything you normally edit is at the top of `script.js`:

- `GAMES` – each game has `name`, `url`, `released` (YYYY-MM-DD, or `null` for "coming soon"),
  `desc` per language, optional `image`. The hero **Play** button scrolls to the games list,
  where released games are shown newest first. Clicking a game card opens that game's site.
- `NEWS` – newest first.
- `LANGS` / `I18N` – add a language by adding a block with every key.

Language is picked from `?lang=xx`, then the visitor's saved choice, then their browser language, then English.

## Google verification tag (protected)

`index.html` contains the Google Search Console verification `<meta>` tag. Don't remove or edit it.
`scripts/check-verification.js` checks it, and a GitHub Action runs that check on every push and pull request.
Run it locally with `node scripts/check-verification.js`.

## iOS Signer (`signer.html`)

Visitors pick a game, add their `.p12`, `.mobileprovision` and password, and get the latest build signed with an install link.
The page talks to the signing server in `signer-server/` (see its README for deploy steps).
Set the server URL in `SIGNER_API_URL` at the top of `signer.js`. Until then the page shows "not connected yet".
