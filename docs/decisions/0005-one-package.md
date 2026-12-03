---
title: The repository is one package at its root, with working docs in docs/ and the README for readers
number: 5
status: accepted
date: 2026-12-02
---

## Context

The repository was a pnpm workspace made for a second app and a shared package next to the site. Both went, and the workspace held one app. The root had also collected files for people working on the site, while its README is the first thing a visitor to the repository reads.

## Decision

- **One package.** The site is at the repository root, with one `package.json`. `pnpm-workspace.yaml` stays only for pnpm's settings.
- **`docs/` is for people who work on the site:** development, workflow, deploying, the roadmap and these records, with an index in `docs/README.md`.
- **The README is for readers:** who the site belongs to, what to look at, how it's built and its status.
- **`AGENTS.md` at the root** holds the rules for agents and a table of where things go; `CLAUDE.md` points at it.
- **The root holds more than the site,** so TypeScript, ESLint and Tailwind are each told which folders are the site's.

## Alternatives

- **Keeping the workspace** in case a package returns: a folder level and a filter on every script, for a second package that isn't planned.
- **Keeping the working docs at the root:** GitHub looks there only for the license, contributing, security and conduct files, which stay.

## Consequences

- A second package would mean a workspace again, and a new record.
- The README has to be kept true by hand; nothing checks its claims except the build's own checks (10).
