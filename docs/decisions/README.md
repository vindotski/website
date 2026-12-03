---
title: Decisions
description: vin.ski's Architecture Decision Records, numbered in order.
---

# Decisions (ADRs)

Architecture Decision Records for vin.ski, numbered in order, in [Spotcraft's format](https://github.com/vindotski/spotcraft/tree/main/docs/decisions). Each one says what was decided, why, what else was considered, and what follows from it. Record 1 also sums up what was decided and replaced before records began.

- **Changing a decision:** write a new record, and list the old one in its `supersedes`. The old record gets `superseded_by` (and `status: superseded` if it's wholly replaced); its body isn't rewritten.
- **Status:** each record's front matter says whether the decision is built yet, or only designed.
- **Numbers:** a bare number in parentheses, like "(12)", is one of these records. Spotcraft's own are written out as "Spotcraft's decision N".

| # | Decision | Status |
| --- | --- | --- |
| [1](0001-decision-records.md) | Decisions are recorded in `docs/decisions/`, in Spotcraft's format | Accepted; unchecked since 18 |
| [2](0002-nextjs.md) | The site is Next.js 16 with the App Router and Cache Components, prerendered | Superseded by 19 |
| [3](0003-tailwind-and-shadcn.md) | Styling is Tailwind CSS v4 and shadcn/ui, with semantic tokens and no CSS Modules | Built |
| [4](0004-architecture.md) | Code flows shared → features → app, enforced by ESLint; TanStack Query only for browser requests | Partly built; paused by 16 |
| [5](0005-content-types-and-publishing.md) | Content types are defined once and validated by Zod; no date is a draft, a future date is scheduled | Superseded by 18 |
| [6](0006-teaser-before-launch.md) | Before launch, an indexable teaser at `/` and 404 everywhere else; only production is indexable | Built; how the gate decides superseded by 13, and the gate removed by 16 |
| [7](0007-analytics.md) | Analytics are Vercel Web Analytics and Speed Insights, cookieless, with a small event vocabulary | Built; paused by 16 |
| [8](0008-pnpm-workspace.md) | The repository is a pnpm workspace, with apps in `apps/` and packages in `packages/` | Superseded by 17 |
| [9](0009-vercel-and-ci.md) | The site is hosted on Vercel, and GitHub Actions checks hold production until they pass | Superseded by 20 |
| [10](0010-licensing.md) | The repository and vin.ski's content are all rights reserved; third-party parts keep their licenses | Built; one license file since 17 |
| [11](0011-contributions.md) | Contributions come in under a license grant to Ivan Vinski, with no CLA bot | Built |
| [12](0012-content-from-spotcraft.md) | Content comes from the `vindotski` project on api.vin.ski, with git as its source | Superseded by 18 |
| [13](0013-teaser-by-environment.md) | Production shows only the teaser, decided by the environment, until Spotcraft has accounts | Superseded by 16 |
| [14](0014-no-search-for-now.md) | No search until Spotcraft has search | Superseded by 18 |
| [15](0015-agent-skills.md) | Agent skills are chosen for the stack and the roadmap, installed with the skills CLI into `.claude/skills` | Built; the Next.js skills removed by 19, four more after 20 |
| [16](0016-teaser-alone.md) | The site is the teaser alone, with no gate, until content returns | Built; what it kept removed by 18 |
| [17](0017-one-package.md) | The repository is one package at its root, with docs for the people who work on it in `docs/` | Built |
| [18](0018-only-what-the-site-uses.md) | The repository holds only what the site uses, and depends on no other project | Built |
| [19](0019-astro.md) | The site is Astro, built as static files, with React only for shadcn's components | Built; the host's config removed by 20 |
| [20](0020-no-host-in-the-repository.md) | The repository names no host, and CI checks every push | Built; CI back with 21 |
| [21](0021-one-branch-and-pull-requests.md) | `main` is the only long-lived branch, and every change reaches it through a checked pull request | Built; the ruleset is set by hand |

Each record is laid out the same way:

- **Front matter:** `title`, `number` (matching the file name), `status` (`accepted` or `superseded`), `implementation` (`built`, `partly-built` or `designed`; left out for a principle), `date`, and where they apply `supersedes`, `superseded_by` and `notes`.
- **Sections:** Context, Decision, Alternatives and Consequences.
