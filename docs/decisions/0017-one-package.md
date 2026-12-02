---
title: The repository is one package at its root, with docs for the people who work on it in docs/
number: 17
status: accepted
implementation: built
date: 2026-12-02
supersedes: [8]
notes: Also replaces 10's second license file. Built in step 2 of the roadmap's "The teaser as the base, then Astro".
---

## Context

The repository was a pnpm workspace (8), made for a second app and a shared package next to the site. Both went when the demo removed the old Spotcraft, and the workspace held `apps/website` alone. The root had also collected files for people working on the site (`DEPLOY.md`, `CONTENT_TODO.md`, `SPOTCRAFT_SUGGESTIONS.md`, a second README inside the app), while its README is the first thing a visitor to the repository reads.

## Decision

- **One package.** The site moves from `apps/website` to the repository root, with one `package.json`. `pnpm-workspace.yaml` stays only for pnpm's settings (`allowBuilds`).
- **One `LICENSE`.** The site's own notice is folded into the root one, which now names the code and the content it covers (10).
- **`docs/` is for people who work on the site:** development, deploying, content, the roadmap and the decision records, with an index in `docs/README.md`. **The README is for readers.**
- **`AGENTS.md` at the root** holds the rules for agents and a table of where things go; `CLAUDE.md` points at it.
- **The root holds more than the site,** so TypeScript, ESLint and Tailwind are each told which folders are the site's.

This follows the layout of `kodentuzo/website`.

## Alternatives

- **Keeping the workspace** in case a package returns (8 chose this): a folder level, a filter on every script and a Root Directory setting in Vercel, for a second package that isn't planned.
- **A `src/` folder for the site now:** Astro brings one with its own layout, so the site's folders stay at the root until then.
- **Keeping the working docs at the root:** GitHub looks there only for the license, contributing, security and conduct files, which stay.

## Consequences

- Vercel's Root Directory is empty, not `apps/website`. It must be changed before the commit that flattens the repository is pushed.
- Paths in older records and in the roadmap's demo section still say `apps/website`; they describe the repository as it was.
- The `pnpm` skill (15) is no longer for a workspace, only for pnpm's settings and scripts.
