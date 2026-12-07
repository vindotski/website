---
title: The page looks like a set of drawings, built from one type scale and one section layout
number: 11
status: accepted
date: 2026-12-07
---

## Context

The page grew one section at a time (4), and each was styled on its own. Headings came in three sizes, item titles in four, and rows had three different paddings. The same section header was copied into seven files.

The site belongs to someone who builds things, digital and physical. It should look measured and made, without props such as tool icons or paper textures.

## Decision

- **Four type styles,** defined once in `global.css`: `type-label` for annotations, `type-display` for a full-screen headline, `type-heading` for a section's heading and `type-title` for one item's title.
- **One section layout.** Every section is the `Section` component: the same width, spacing, top edge and header. Its label and number come from `src/config/sections.ts`, which the nav reads too.
- **The look borrows from a drawing set,** in three ways:
  - Sections are numbered like sheets: `01 / Work`.
  - Each section's top edge is a hairline with a crosshair at each end, like registration marks.
  - The footer is a title block: ruled cells that say who made the page and how to reach them.
- **Black and white, with hatching as the one fill.** No accent colour.
- **Restrained on purpose.** A visible column grid and dimension lines were considered and left out for now.

## Alternatives

- **Consistency only, no drawing language:** tidier, but it says nothing about who made the page.
- **The full drawing language at once,** with a visible grid and dimension lines everywhere: more character, and more to get wrong. Easier to add to a restrained base than to take away.
- **Blueprint blue and paper textures:** reads as a costume, and dates quickly.

## Consequences

- A new section is the `Section` component and an entry in `sections.ts`; it gets its number, label, edge and nav link from there.
- Reordering `sections.ts` renumbers the sheets and reorders the nav, but not the page: the order of the components in `index.astro` has to be changed to match.
- The four type styles are the only ones to use. A fifth needs a reason.
- The title block puts the email address in the footer as well as on the two buttons.
