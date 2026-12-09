---
title: The site is Astro, built as static files, with React only for shadcn's components
number: 2
status: accepted
date: 2026-12-02
---

## Context

The site began on Next.js, as a full portfolio with pages rendered on a server. Its content came from Spotcraft, an experimental mini platform built as an alternative to Supabase. It was then cut back to one static page (4). Nothing on that page is decided per request, and it needs no JavaScript in the browser. Next.js still sent its runtime with the page, and its installed version reported a known security vulnerability on every build.

The site is the base that projects and writing come back onto: pages of text and images, read far more than they change.

## Decision

- **Astro,** with static output: `pnpm build` writes every page to `dist/` as HTML. No server and no adapter.
- **Pages and components are `.astro` files.** They run while the site is built and send no JavaScript to the browser (the one script the site has is written in by hand: 12).
- **React stays, for shadcn's components** (`@astrojs/react`). A component runs in the browser only where a page gives it a `client:` directive.
- **The source is under `src/`:** `pages`, `layouts`, `components`, `styles`, `assets`, `config` and `lib`.
- **Fonts, images and icons are served from the site itself.** Geist and Geist Mono come through Astro's fonts API, and images through its `<Image>`.
- **`robots.txt` and the sitemap are endpoints** written by hand while there's one URL.
- **Lint is ESLint** with `typescript-eslint` and `eslint-plugin-astro`, including its accessibility rules. File and folder names are kebab-case.

## Alternatives

- **Staying on Next.js:** nothing to port. But a static page carries a server framework's runtime, upgrades and advisories, and the server-side work that justified it went with the pages that did it.
- **Astro without React:** fewer dependencies. But shadcn's components are React (3), and the interactive ones need it once the site has a menu or a dialog.
- **`@astrojs/sitemap`:** generates the sitemap from the pages. Worth it once there's more than one.
- **Biome in place of ESLint:** one faster tool for linting and formatting. Not weighed in detail; ESLint's Astro plugin brings accessibility rules for `.astro` markup.

## Consequences

- The page's markup was checked against the Next.js version when it was ported, and is the same.
- The build emits React's browser runtime into `dist/_astro/` even though no page loads it yet.
- Anything decided per request, such as a gate or a form handler, would need an adapter and a new record.
- Astro changes between major versions; the installed version's docs are the reference.
