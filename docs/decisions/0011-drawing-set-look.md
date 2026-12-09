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

- **Five type styles,** defined once in `global.css`: `type-label` for annotations, `type-display` for a full-screen headline, `type-heading` for a sheet's heading, `type-title` for one item's title and `type-lead` for a paragraph a size up.
- **Four text widths,** also defined once: for a display heading, a note beside a heading, the line under a title, and body text.
- **One spacing rule each** for a heading row, a block of content and a cell's side padding, written down in `docs/development.md`.
- **A framed page.** From tablet width the page sits between two side rails. The nav, the first screen, every section and the footer are boxes in that frame.
- **One sheet layout.** Every page is a stack of sheets, each the `Sheet` component: a line across the top with a crosshair on each corner, a label bar and, usually, a heading. A home page section is a sheet. Its label and number come from `src/config/sections.ts`, which the nav reads too.
- **Ruled cells, not floating cards.** Inside a section, content runs from rail to rail and is divided by hairlines: rows for projects, jobs and credentials, cells for services, posts and the title block.
- **The look borrows from a drawing set:**
  - Sections are numbered like sheets: `01 / Projects`.
  - Each label bar says what the section holds, counted from its data: "4 projects".
  - Corner marks sit where a section's top line meets the rails, like registration marks.
  - The footer, on every page, ends in a title block: ruled cells that say who made the page, which version it is and where its source is. Above it is a sitemap in columns.
  - Hatching marks where an image will go.
- **Black and white.** No accent colour, and one background throughout: light or dark, whichever the visitor's system asks for.
- **Every mark means something.** The numbers are the sections' order, the counts are real, and the rails are the content's edges.

## Alternatives

- **Consistency only, no drawing language:** tidier, but it says nothing about who made the page.
- **A twelve-column grid drawn behind the page, and dimension lines under each heading:** built and then replaced. The rails and the label bars carry the same information with fewer lines.
- **A bento grid of project tiles:** built and then replaced by rows, which give each project the same weight and room for an image.
- **Blueprint blue and paper textures:** reads as a costume, and dates quickly.

## Consequences

- A new section is the `Section` component and an entry in `sections.ts`; it gets its number, label, frame and nav link from there. A new page is the `Page` layout with a `PageHeader` and `Sheet`s in it.
- Reordering `sections.ts` renumbers the sheets and reorders the nav, but not the page: the order of the components in `index.astro` has to be changed to match.
- What goes in a section sets its own side padding and draws its own lines, since it runs from rail to rail.
- A section says what it holds through its `measure`, counted from its own data, so the count can't go stale.
- The four type styles are the only ones to use. A fifth needs a reason.
- The footer puts the email address on every page, as well as on the buttons.
- Phones have no rails or corner marks, only the horizontal lines.
