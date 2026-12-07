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
- **The look borrows from a drawing set,** in five ways:
  - Sections are numbered like sheets: `01 / Work`.
  - Each section's top edge is a hairline with a crosshair at each end, like registration marks.
  - The footer is a title block: ruled cells that say who made the page and how to reach them.
  - Faint column lines run down the whole page behind the content: four columns on phones, twelve from tablet width.
  - Each section has a dimension line under its heading, which says what the section holds: "7 projects".
- **Black and white, with hatching as the one fill.** No accent colour.
- **Every mark means something.** The numbers are the sections' order, the dimension lines carry real counts, and the grid is the one the content sits on.

## Alternatives

- **Consistency only, no drawing language:** tidier, but it says nothing about who made the page.
- **Dimension lines as plain dividers,** with nothing to measure: decoration that looks like information.
- **Blueprint blue and paper textures:** reads as a costume, and dates quickly.

## Consequences

- A new section is the `Section` component and an entry in `sections.ts`; it gets its number, label, edge and nav link from there.
- Reordering `sections.ts` renumbers the sheets and reorders the nav, but not the page: the order of the components in `index.astro` has to be changed to match.
- A section says what it holds through its `measure`, counted from its own data, so the dimension line can't go stale.
- The grid lines show through anything without a background, so cards and tiles need one.
- The four type styles are the only ones to use. A fifth needs a reason.
- The title block puts the email address in the footer as well as on the two buttons.
