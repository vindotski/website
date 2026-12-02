---
title: Deploying
description: What a host needs to build and serve the site, the domains, and CI.
---

# Deploying

The site is Astro, built into static files in `dist/` (decision 19). Any host that serves static files can serve it, and the repository names none (decision 20). It reads nothing while building, so it needs no secrets.

## What a host needs

- **Install:** `pnpm install --frozen-lockfile`, with the pnpm version in `packageManager` and Node.js 26.
- **Build:** `SITE_ENV=production pnpm build`. The build downloads the fonts, so it needs network access.
- **Serve:** the `dist/` folder, from the root of the domain.
- **Missing pages:** `dist/404.html`, with status 404.
- **Environment variables:** `SITE_ENV=production` on the build that goes live, and on no other. Without it the site says `noindex` and its `robots.txt` disallows everything, which is right for previews.

To look at a build before releasing it:

```bash
pnpm build
```

```bash
pnpm start
```

## Domains

| Domain | What it is |
| --- | --- |
| `www.vin.ski` | The site. The canonical address (`site` in [`astro.config.ts`](../astro.config.ts)) |
| `vin.ski` | Redirects (308, permanent) to `www.vin.ski` |

## CI

GitHub Actions ([`.github/workflows/ci.yml`](../.github/workflows/ci.yml)) runs one job, `website`, on every push to `dev` and `main`, and on pull requests: lint, type checks and the production build. None needs a secret, so pull requests from forks run the same checks.

A release should wait for that job. How depends on the host; if it can wait for a GitHub check, point it at `website`, and keep the job's name stable.

## Troubleshooting

| Symptom | Cause |
| --- | --- |
| The live site says `noindex` | The build that went live didn't have `SITE_ENV=production` |
| A preview is in search results | A preview build has `SITE_ENV=production`. Only the live build should |
| Every path but `/` shows the host's own error page | The host isn't serving `dist/404.html` for missing pages |
