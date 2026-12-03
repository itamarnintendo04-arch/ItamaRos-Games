# ItamaRos Games – iOS signer server

Backend for the `signer` page of the studio site. For a chosen game it:

1. pulls the **latest GitHub Release** of the game's repo and takes its `.ipa` asset (cached until a new release appears),
2. re-signs it with the visitor's `.p12` + `.mobileprovision` + password using [zsign](https://github.com/zhlynn/zsign),
3. returns an `itms-services://` install link (and a direct `.ipa` download) valid for `LINK_TTL_MIN` minutes.

The certificate, profile and password exist only in a private temp folder while zsign runs, and are deleted right after. They are never logged.

## Games

`games.json` lists the games that can be signed:

```json
[{ "id": "spaceship", "name": "SpaceShip", "repo": "OWNER/REPO", "asset": "\\.ipa$" }]
```

`repo` is the GitHub repo whose **latest release** has the IPA attached. `asset` is a regex that picks the asset (default: any `.ipa`).
To add a game, add a line here and redeploy.

## Deploy (Render, free)

Vercel can't run this: it needs the zsign binary and files bigger than Vercel functions allow. Any Docker host works. On Render:

1. render.com → **New → Blueprint** → pick this repo (it reads `render.yaml` at the repo root).
2. Set the env vars:
   - `PUBLIC_URL`: the service's own URL, e.g. `https://itamaros-signer.onrender.com` (must be **https**, since iOS refuses install links over http)
   - `ALLOWED_ORIGINS`: the studio site, e.g. `https://itamaros-games.vercel.app`
   - `GITHUB_TOKEN`: only if the game repos are private (a fine-grained token with *Contents: read*)
3. Put the service URL in `SIGNER_API_URL` at the top of `signer.js` in the site, and redeploy the site.

Note: Render's free plan sleeps when idle, so the first request after a while takes ~30–60s.

## Env vars

| var | default | |
|---|---|---|
| `PUBLIC_URL` | (required) | https base URL used in install links |
| `ALLOWED_ORIGINS` | none | comma-separated sites allowed to call the API |
| `GITHUB_TOKEN` | none | for private repos / higher GitHub rate limits |
| `LINK_TTL_MIN` | 60 | how long install links stay valid |
| `MAX_CONCURRENT` | 2 | signing jobs at once |
| `RATE_LIMIT_PER_10MIN` | 10 | sign requests per IP per 10 minutes |

## API

- `GET /api/games`: games and their latest release tag
- `POST /api/sign` (multipart: `game`, `password`, `p12`, `mobileprovision`) → `{ installUrl, ipaUrl, expiresInMinutes, app }`
- `GET /i/<id>/manifest.plist`, `GET /i/<id>/app.ipa`: used by the install link
- `GET /healthz`
