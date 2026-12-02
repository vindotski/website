---
title: Roadmap
description: The teaser as the base for a site in Astro, and what comes back onto it.
---

# Roadmap

**Numbering:** a bare number in parentheses, like "(16)", is one of this repository's [decision records](decisions/README.md).

## The teaser as the base, then Astro

**The goal:** a small site to build on. The teaser alone at `/`, in one package at the repository root, rebuilt in Astro with Tailwind and shadcn kept (3). Content, analytics and search then come back onto that base, one at a time.

The full site that came before, and its content, are in git history, up to the `demo` tag.

### Step 1: The teaser alone (16)
- [x] The teaser is the home page (`app/page.tsx`), the same in every environment. `proxy.ts` and its gate are gone, and every other path is a 404.
- [x] Removed: the portfolio's pages and features, the code that read and checked its content, analytics, the section redirects, and the dependencies only they used.

### Step 2: One package at the root (17)
- [x] `apps/website` moved to the repository root, with one `package.json` and one `LICENSE`.
- [x] The working docs moved into `docs/` (development and deploying), with an index; `AGENTS.md` at the root.
- [ ] Vercel's Root Directory set to the repository root.
- [ ] The README rewritten for readers, recruiters first, once the site is in Astro.

### Step 3: Only what the site uses (18)
- [x] The content, its images, and the scripts, CI checks and docs that tied the repository to another project removed. CI is lint and the build.

### Step 4: Astro
- [ ] The flat, teaser-only repository reviewed, before anything is ported.
- [ ] The teaser rebuilt in Astro, static, with Tailwind and shadcn.

### Later, on the new base
- Content: the projects and posts, written for the new site.
- Analytics (7).
- The site's layers (4), once there's more than one page to organize.
- Search (14), once there's content to search.
