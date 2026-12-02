---
title: The site is the teaser alone, with no gate, until content returns
number: 16
status: accepted
implementation: built
date: 2026-12-02
supersedes: [13]
superseded_by: [18]
notes: Also pauses 4, 5, 7 and 12 and removes 6's gate; those stay accepted. Built in step 1 of the roadmap's "The teaser as the base, then Astro". Record 18 then removed the content and tooling this record kept.
---

## Context

The site was the full portfolio behind a gate: `proxy.ts` showed production only the teaser (13). Previews were off, so the rest was seen only in local development, and its content still has placeholders (`CONTENT_TODO.md`). The site is about to be rebuilt in Astro. Porting the portfolio, its content client, analytics and the gate too would mean rewriting code that no visitor reaches.

## Decision

- **The site is one page:** the teaser at `/`, the same in production, previews and local development. Every other path is a 404.
- **No gate.** `proxy.ts` is removed, since there's nothing behind the teaser.
- **Removed from the site, to return on the new base:**
  - the portfolio's pages and its feature layers (4);
  - reading content from api.vin.ski, with the content types, Zod schemas and publishing rule (5, 12);
  - analytics and Speed Insights (7).
- **Kept:**
  - `content/`, its schemas, the `content:*` scripts and CI checks, and the project images, so git stays the content's source and Spotcraft stays in step with it (12);
  - Tailwind and shadcn (3);
  - the teaser's indexing rules (6): only production is indexable, and the teaser is.

## Alternatives

- **Porting the full site to Astro in one move:** every page, the content client and analytics rewritten at once, with no small working site to check against on the way.
- **Keeping the gate with nothing behind it:** code to keep and explain, for no effect.
- **Keeping analytics on the teaser:** one more thing to port. It returns with the pages it was designed to measure.

## Consequences

- The full site is in git history, up to the `demo` tag.
- Records 4, 5, 7 and 12 describe what comes back, not what's in the repository now. Each lists this record in `superseded_by`.
- `/projects`, `/blog` and the old `/work`, `/play` and `/samples` paths, which redirected to the home page's sections, are 404s.
- An import into Spotcraft changes nothing on www.vin.ski until the site reads content again.
- There's no visit data until analytics return.
