---
title: Roadmap
description: The teaser in Astro as the base, and what comes back onto it.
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
- [x] The README rewritten for readers, recruiters first, once the site is in Astro.

### Step 3: Only what the site uses (18)
- [x] The content, its images, and the scripts, CI checks and docs that tied the repository to another project removed. CI is lint and the build.

### Step 4: Astro (19)
- [x] The flat, teaser-only repository reviewed, before anything is ported.
- [x] The teaser rebuilt in Astro, static, with Tailwind and shadcn. Its markup is the same as before, and the page sends no JavaScript.
- [x] Next.js and the two agent skills for it removed. Fonts, the portrait and the icons are served from the site itself.

### Step 5: No host in the repository (20)
- [x] The four agent skills published by the old host's company removed.
- [x] The host's config file and settings removed from the repository and its docs. The site is static files that any host can serve.
- [x] The CI workflow removed for now, while the site changes host.
- [ ] A host chosen, and its build given `SITE_ENV=production`.
- [ ] Releases waiting for CI, once there's a host.

### Step 6: Branches, pull requests and checks (21)
- [x] Work happens on `feature/`, `bugfix/` and `chore/` branches and reaches `main` through pull requests ([workflow](workflow.md)).
- [x] `pnpm verify` is the one check, and the build checks its own pages for scripts, outside requests and broken links.
- [x] CI is back: `verify` and `branch-name` on every pull request. Dependabot proposes updates weekly.
- [ ] A ruleset on `main` in GitHub's settings, requiring both checks.

### Later, on the new base
- Content: the projects and posts, written for the new site.
- Analytics (7).
- The site's layers (4), once there's more than one page to organize.
- Search (14), once there's content to search.
