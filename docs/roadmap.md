---
title: Roadmap
description: What the site stands on today, what's open, and what comes back onto it.
---

# Roadmap

**Numbering:** a bare number in parentheses, like "(4)", is one of this repository's [decision records](decisions/README.md).

## The base

**The goal:** a small site to build on, then projects and writing back onto it, one piece at a time.

Done:

- [x] The site is one page, the same in every environment, with no gate (4).
- [x] It's built with Astro as static files, with Tailwind and shadcn, and sends no JavaScript beyond the theme switch (2, 3, 12).
- [x] The repository is one package that holds only what the site uses, depends on no other project and names no host (5, 6).
- [x] The README is written for readers, and the working docs are in `docs/` (5).
- [x] Work reaches `main` through checked pull requests, and the build checks its own pages (10).
- [x] The decision records describe the repository as it stands (1).

The site that came before, with its projects and posts, is in git history up to the `demo` tag.

## Open

- [ ] A ruleset on `main` in GitHub's settings, requiring the `verify` and `branch-name` checks (10).
- [ ] A host chosen, and its build given `SITE_ENV=production` (4, 6).
- [ ] Releases waiting for CI, once there's a host. Versions, a changelog and release tags are decided then (10).

## Later, on the base

Each needs its own decision record first (4).

- Content: the projects and writing, written for the new site.
- Analytics.
- Search, once there's content to search.
- A structure for the site's code, once there's more than one page to organize.
