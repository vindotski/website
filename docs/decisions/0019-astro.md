---
title: The site is Astro, built as static files, with React only for shadcn's components
number: 19
status: accepted
implementation: built
date: 2026-12-02
supersedes: [2]
superseded_by: [20]
notes: Also removes the two Next.js skills that 15 added. 3 (Tailwind and shadcn) stands, with Tailwind now a Vite plugin. Built in step 4 of the roadmap's "The teaser as the base, then Astro".
---

## Context

After 16, 17 and 18 the site was one static page in one package, still on Next.js 16. Nothing on it is decided per request, nothing is cached and refreshed, and the page needs no JavaScript in the browser. Next.js still sent its runtime with the page, wrote its own block into `AGENTS.md`, and its installed version reported a known security vulnerability on every build.

The site is the base that content comes back onto (16): pages of text and images, read far more than they change.

## Decision

- **Astro,** with static output: `pnpm build` writes every page to `dist/` as HTML. No server and no adapter.
- **Pages and components are `.astro` files.** They run at build time and send no JavaScript to the browser.
- **React stays, for shadcn's components** (`@astrojs/react`). A component runs in the browser only where a page gives it a `client:` directive. The teaser uses shadcn's button classes on plain links, so it ships no JavaScript.
- **Tailwind runs as a Vite plugin** (`@tailwindcss/vite`). The tokens, variants and utilities of 3 are unchanged, in `src/styles/global.css`.
- **The source is under `src/`:** `pages`, `layouts`, `components`, `styles`, `assets`, `config`, `lib`.
- **Fonts, the portrait and the icons are served from the site itself.** Geist and Geist Mono come through Astro's fonts API, and the portrait through its `<Image>`.
- **`robots.txt` and the sitemap are endpoints** written by hand, since there's one URL. Only a production build on Vercel is indexable, as in 6.
- **`vercel.json` names the framework,** so the dashboard's preset can't disagree with the repository.
- **Lint is ESLint 10** with `typescript-eslint` and `eslint-plugin-astro`; the kebab-case rule stays.

## Alternatives

- **Staying on Next.js:** nothing to port, and the React work shows in the site's own code. But a static page carries a server framework's runtime, upgrades and advisories, and 2's reason, showing server-component work, went with the pages that did it.
- **Astro without React:** fewer dependencies. But shadcn's components are React, and 3 keeps shadcn; the interactive ones need it once the site has a menu or a dialog.
- **`@astrojs/sitemap`:** generates the sitemap from the pages. Worth it once there's more than one.
- **Biome instead of ESLint:** one faster tool for linting and formatting. Not weighed in detail: ESLint was already set up with the kebab-case rule, and its Astro plugin brings accessibility rules for `.astro` markup.

## Consequences

- 2 no longer holds. Cache Components, `proxy.ts` and the block Next.js wrote into `AGENTS.md` are gone.
- The teaser's markup is the same as it was on Next.js, checked against the old page. The portrait is WebP at three widths, without the blurred placeholder.
- The `next-cache-components-optimizer` and `next-dev-loop` skills are removed (15). `vercel-react-best-practices` stays for the React components, though its Next.js parts no longer apply.
- A local build is never indexable now. Before, a local production build was.
- The build emits React's browser runtime into `dist/_astro/` even though no page loads it yet.
- Anything decided per request, such as a gate, would need an adapter and a new record.
