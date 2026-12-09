---
title: Styling is Tailwind CSS v4 and shadcn/ui, with semantic tokens and no CSS Modules
number: 3
status: accepted
date: 2026-10-30
---

## Context

The first wireframes were built with CSS Modules and hand-made tokens. Turning them into a designed site needed a component set and a token system that wouldn't fight later design changes.

## Decision

- **Tailwind CSS v4,** configured in CSS (`src/styles/global.css`) and run as a Vite plugin. Layout tokens (`--content-width`, `--gutter`) are exposed as utilities.
- **shadcn/ui, `base-nova` preset** (Base UI primitives), copied into `src/components/ui/` with its CLI and owned from then on.
- **Semantic tokens** (`bg-background`, `text-muted-foreground`), so a dark theme is another set of values for the same names, not new colors. The site takes the theme from the visitor's system.
- **No CSS Modules,** and no `<style>` block where a utility class does the job.

## Alternatives

- **Keeping CSS Modules:** fine for wireframes, but every component would have been designed from scratch.
- **Radix-based shadcn:** the older primitives; Base UI is shadcn's newer base.

## Consequences

- shadcn's components are MIT licensed and keep their notice next to them and in `THIRD_PARTY_NOTICES.md` (7).
- shadcn's `Button` always sets `role="button"`, so a link styled as a button uses `buttonVariants()` on the link.
- shadcn's components are React, which is why React stays in an Astro site (2).
