---
title: Decisions
description: vin.ski's decision records, numbered in order.
---

# Decisions

The choices that shape vin.ski: what was decided, why, what else was considered, and what follows from it.

- **Changing a decision:** write a new record that lists the old one in `supersedes`. The old record gets `status: superseded` and `superseded_by`; its body isn't rewritten.
- **Numbers:** a bare number in parentheses, like "(4)", is one of these records.
- **This set starts from 1 again.** It was written on 2026-12-03 to describe the repository as it stood then (1). The records before it are in git history, last at commit `8343673`.

| # | Decision | Status |
| --- | --- | --- |
| [1](0001-decision-records.md) | Decisions are recorded in `docs/decisions` | Accepted |
| [2](0002-astro.md) | The site is Astro, built as static files, with React only for shadcn's components | Accepted |
| [3](0003-tailwind-and-shadcn.md) | Styling is Tailwind CSS v4 and shadcn/ui, with semantic tokens and no CSS Modules | Accepted |
| [4](0004-one-page-for-now.md) | The site is one page for now, and only the live build is indexable | Accepted |
| [5](0005-one-package.md) | The repository is one package at its root, with working docs in `docs/` and the README for readers | Accepted |
| [6](0006-only-what-the-site-uses.md) | The repository holds only what the site uses, depends on no other project and names no host | Accepted |
| [7](0007-licensing.md) | The repository and vin.ski's content are all rights reserved; third-party parts keep their licenses | Accepted |
| [8](0008-contributions.md) | Contributions come in under a license grant to Ivan Vinski, with no CLA bot | Accepted |
| [9](0009-agent-skills.md) | Agent skills are few, chosen for the stack, and installed as copies in `.claude/skills` | Accepted |
| [10](0010-one-branch-and-pull-requests.md) | `main` is the only long-lived branch, and every change reaches it through a checked pull request | Accepted |
| [11](0011-drawing-set-look.md) | The page looks like a set of drawings, built from one type scale and one section layout | Accepted |
| [12](0012-theme-switch.md) | The site follows the system's theme and has one script, for the switch | Accepted |
| [13](0013-relations-stored-once.md) | Relations are stored once and read both ways, and a broken one stops the build | Accepted |

Each record is laid out the same way:

- **Front matter:** `title`, `number` (matching the file name), `status` (`accepted` or `superseded`), `date`, and `supersedes` or `superseded_by` where they apply.
- **Sections:** Context, Decision, Alternatives and Consequences.
