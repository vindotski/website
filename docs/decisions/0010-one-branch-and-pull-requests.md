---
title: main is the only long-lived branch, and every change reaches it through a checked pull request
number: 10
status: accepted
date: 2026-12-03
---

## Context

Changes were committed straight to `main`, and for a while nothing checked a push. The maintainer's other website repository works differently: one branch, short-lived named branches, pull requests merged once checks pass, and one command that runs every check. Keeping this repository different means a second set of rules and habits.

The README also makes two claims nothing enforced: the page sends no JavaScript, and nothing is fetched from other sites.

## Decision

- **`main` is the only long-lived branch.**
- **Every change goes through a pull request into `main`,** from a `feature/<name>`, `bugfix/<name>` or `chore/<name>` branch (lowercase letters, digits, dots and hyphens).
- **A pull request merges with a merge commit** once `verify` and `branch-name` pass, which keeps its commits.
- **Commits follow Conventional Commits,** with a lowercase subject, and each makes sense alone.
- **`pnpm verify` is the one check:** lint, type check and build. CI's `verify` job runs the same steps.
- **The build checks its own output** (`scripts/check.ts`): no `<script>` in a page (since 12, none but the theme switch), nothing loaded from another origin, and every link and file resolves.
- **Dependabot** proposes dependency and action updates weekly, grouped.

## Alternatives

- **Staying on `main` alone:** the least ceremony for one person, but nothing stands between a mistake and the branch a host will build from.
- **Squash merges:** a linear history, but the commits are written to stand alone, and squashing throws that away.
- **Versions, a changelog and release tags:** worth it when a host deploys a tag. Decided with the host (6).

## Consequences

- History on `main` has merge commits; it isn't linear.
- The ruleset that makes the checks required lives in GitHub's settings. Until it's set, pushing to `main` still works.
- A page that needs JavaScript, such as one with an interactive shadcn component, fails the build until the check allows it. That's deliberate: it makes adding the first script a decision.
- The full process is in [docs/workflow.md](../workflow.md).
