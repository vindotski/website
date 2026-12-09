---
title: Deploying
description: What a host needs to build and serve the site, and the domains.
---

# Deploying

The site is Astro, built into static files in `dist/` (decision 2). Any host that serves static files can serve it, and the repository names none (decision 6). It reads nothing while building, so it needs no secrets.

## What a host needs

- **Install:** `pnpm install --frozen-lockfile`, with the pnpm version in `packageManager` and Node.js 26.
- **Build:** `SITE_ENV=production pnpm build`. The build downloads the fonts, so it needs network access. It ends by checking the built pages, and fails if they have a script, an outside request or a broken link.
- **Serve:** the `dist/` folder, from the root of the domain.
- **Missing pages:** `dist/404.html`, with status 404.
- **Environment variables:** `SITE_ENV=production` on the build that goes live, and on no other. Without it the site says `noindex` and its `robots.txt` disallows everything, which is right for previews.
- **The version in the footer** is the short hash of the commit that was built, read from git ([`src/config/version.ts`](../src/config/version.ts)), and links to that commit on GitHub by its full hash. If the host's build has no git history, pass the commit's full hash as `SITE_VERSION`; a short one still shows, but its link may not resolve. With neither, the footer says `unknown` and the build still passes.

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
| `www.vin.ski` | The site. The canonical address (`siteUrl` in [`src/config/site.ts`](../src/config/site.ts)) |
| `vin.ski` | Redirects (308, permanent) to `www.vin.ski` |

## Checks

`pnpm verify` runs the linter, the type check and the build, and CI runs the same on every pull request and on `main` ([Workflow](workflow.md)). A release should wait for CI's `verify` job; how depends on the host.

## Troubleshooting

| Symptom | Cause |
| --- | --- |
| The live site says `noindex` | The build that went live didn't have `SITE_ENV=production` |
| The footer's version says `unknown` | The build had no git history and no `SITE_VERSION` |
| A preview is in search results | A preview build has `SITE_ENV=production`. Only the live build should |
| Every path but `/` shows the host's own error page | The host isn't serving `dist/404.html` for missing pages |
