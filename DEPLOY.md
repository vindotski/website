# Deploying to Vercel

One Vercel project, `portfolio`, builds the site from `apps/website` and serves it at `www.vin.ski`. The site is one static page for now (decision 16): it reads nothing while building or running, so it needs no secrets and no environment variables. Spotcraft's API at api.vin.ski is deployed from Spotcraft's own repository, not this one.

## The project

In the project's settings:

- **Build and Deployment → Root Directory:** `apps/website`, with **Include files outside the root directory in the Build Step** on, since the lockfile and pnpm settings are at the repository root.
- **Build and Deployment → Framework Preset:** Next.js, with no **Build Command**, **Output Directory** or **Install Command** overrides. Vercel installs with the pnpm version in the root `packageManager`.
- **Build and Deployment → Ignored Build Step:** "Only build production", so pushes to `dev` and pull requests don't deploy. To get a preview, turn this off for a while.
- **Node.js Version:** 26.x (also pinned in `apps/website/package.json`).
- **Environment variables:** none.
- **Domains:** `www.vin.ski` as the main domain, and `vin.ski` redirecting to it (Vercel answers with a permanent 308).
- **Deployment Protection → Vercel Authentication,** on preview deployments. Previews show the same teaser as production for now; the protection is for when they show work that isn't public yet.
- **Analytics** and **Speed Insights:** the site sends neither for now (decision 16), so their pages in the project stay empty.

Deploy with a push to `main`, or **Deployments → Create Deployment** from `main`. Redeploying an old deployment can reuse its old settings.

## Content

The site doesn't show the content for now (decision 16). Importing it, as the [README](README.md#content) describes, changes api.vin.ski and nothing on www.vin.ski, and the build doesn't touch the API.

## Hold releases until CI passes

GitHub Actions ([`.github/workflows/ci.yml`](.github/workflows/ci.yml)) runs one job, `website`, on every push to `dev` and `main`, and on pull requests: `content:check`, `docs:check`, lint and the production build. The two checks run Spotcraft's CLI from its `main` branch, which CI checks out with `SPOTCRAFT_READ_TOKEN`:

- **The secret:** a fine-grained GitHub token with read-only **Contents** access to `vindotski/spotcraft` only, saved in this repository's **Settings → Secrets and variables → Actions**.
- **When it expires,** the checkout fails and CI goes red until it's renewed.
- **Pull requests from forks** get no secrets, so they skip the two checks and run lint and the build.

Vercel can wait for the job. It still builds every push to `main`, but only puts it live once `website` passes; if it fails, the live site stays on the last good version. Set it in **Settings → Build and Deployment → Deployment Checks → Add Checks → GitHub**, selecting `website`.

Production's automatic domain assignment must stay on (**Settings → Environments → Production**). To release without waiting, use **Force Promote** on the deployment. Renaming the job in `ci.yml` means selecting it again here.

## Troubleshooting

| Symptom | Cause |
| --- | --- |
| Build: `NEXT_NO_VERSION`, "No Next.js version detected" | The Root Directory isn't `apps/website` |
| A production deployment is Ready but not live | The Deployment Check failed or is still running. See the run in GitHub's Actions tab; fix it, or Force Promote |
| CI fails at "Checkout vindotski/spotcraft" | `SPOTCRAFT_READ_TOKEN` is missing, expired, or can't read `vindotski/spotcraft` |
