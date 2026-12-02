---
title: Deploying to Vercel
description: The Vercel project's settings, the domains, and how CI holds a release.
---

# Deploying to Vercel

One Vercel project, `portfolio`, builds the site from the repository root and serves it at `www.vin.ski`. The site is Astro, built into static files in `dist/` (decision 19). It reads nothing while building, so it needs no secrets and no environment variables.

## The project

In the project's settings:

- **Build and Deployment → Root Directory:** empty, which is the repository root (decision 17). It was `apps/website` until the repository became one package.
- **Build and Deployment → Framework Preset:** Astro, set by [`vercel.json`](../vercel.json), which wins over the dashboard. No **Build Command**, **Output Directory** or **Install Command** overrides: Vercel runs `pnpm build` and serves `dist/`. It installs with the pnpm version in the root `packageManager`.
- **Build and Deployment → Ignored Build Step:** "Only build production", so pushes to `dev` and pull requests don't deploy. To get a preview, turn this off for a while.
- **Node.js Version:** 26.x (also pinned in `package.json`).
- **Environment variables:** none.
- **Domains:** see [Domains](#domains).
- **Deployment Protection → Vercel Authentication,** on preview deployments. Previews show the same teaser as production for now; the protection is for when they show work that isn't public yet.
- **Analytics** and **Speed Insights:** the site sends neither for now (decision 16), so their pages in the project stay empty.

Deploy with a push to `main`, or **Deployments → Create Deployment** from `main`. Redeploying an old deployment can reuse its old settings.

## Domains

| Domain | What it is |
| --- | --- |
| `www.vin.ski` | The site, on Vercel. The canonical address (`site` in [`astro.config.ts`](../astro.config.ts)) |
| `vin.ski` | Redirects (308, permanent) to `www.vin.ski` |

## Hold releases until CI passes

GitHub Actions ([`.github/workflows/ci.yml`](../.github/workflows/ci.yml)) runs one job, `website`, on every push to `dev` and `main`, and on pull requests: lint and the production build. Neither needs a secret, so pull requests from forks run the same checks.

Vercel can wait for the job. It still builds every push to `main`, but only puts it live once `website` passes; if it fails, the live site stays on the last good version. Set it in **Settings → Build and Deployment → Deployment Checks → Add Checks → GitHub**, selecting `website`.

Production's automatic domain assignment must stay on (**Settings → Environments → Production**). To release without waiting, use **Force Promote** on the deployment. Renaming the job in `ci.yml` means selecting it again here.

## Troubleshooting

| Symptom | Cause |
| --- | --- |
| Build: no `package.json` found | The Root Directory is still `apps/website`, or another folder. It must be empty |
| Build: "No Next.js version detected", or an empty site | The Framework Preset is overridden somewhere. `vercel.json` sets it to Astro; remove any override of the build command or output directory |
| Production says `noindex` | Indexing follows `VERCEL_ENV`, which Vercel sets while it builds. A build made anywhere else, or promoted from a preview, isn't indexable |
| A production deployment is Ready but not live | The Deployment Check failed or is still running. See the run in GitHub's Actions tab; fix it, or Force Promote |
