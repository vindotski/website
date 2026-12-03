---
title: main is the only long-lived branch, and every change reaches it through a checked pull request
number: 21
status: accepted
implementation: built
date: 2026-12-03
notes: Brings CI back after 20's note, as the verify and branch-name jobs. The ruleset on main is a GitHub setting and is set by hand. Built in step 6 of the roadmap's "The teaser as the base, then Astro".
---

## Context

Changes were committed straight to `main`, and since 20 nothing checked a push. The maintainer's other website repository works differently: one branch, short-lived named branches, pull requests merged once checks pass, and one command that runs every check. Keeping this repository different means a second set of rules and habits.

The README also makes two claims nothing enforced: the page sends no JavaScript, and nothing is fetched from other sites.

## Decision

- **`main` is the only long-lived branch.** The `dev` branch CI used to watch is not used.
- **Every change goes through a pull request into `main`,** from a `feature/<name>`, `bugfix/<name>` or `chore/<name>` branch (lowercase letters, digits, dots and hyphens).
- **A pull request merges with a merge commit** once `verify` and `branch-name` pass, which keeps its commits.
- **`pnpm verify` is the one check:** lint, type check and build. CI's `verify` job runs the same steps.
- **The build checks its own output** (`scripts/check.ts`): no `<script>` in a page, nothing loaded from another origin, and every link and file resolves.
- **Dependabot** proposes dependency and action updates weekly, grouped.

## Alternatives

- **Staying on `main` alone:** the least ceremony for one person, but nothing stands between a mistake and the branch a host will build from.
- **Squash merges:** a linear history, but the commits are written to stand alone, and squashing throws that away.
- **Versions, a changelog and release tags** as in the other repository: worth it when a host deploys a tag. Decided with the host.

## Consequences

- History on `main` has merge commits; it's no longer linear.
- The ruleset that makes the checks required lives in GitHub's settings. Until it's set, pushing to `main` still works.
- A page that needs JavaScript, such as one with an interactive shadcn component, will fail the build until the check allows it. That's deliberate: it makes adding the first script a decision.
- Nothing is released by merging, since there's no host yet (20).
