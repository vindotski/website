---
title: The repository names no host, and CI checks every push
number: 20
status: accepted
implementation: built
date: 2026-12-03
supersedes: [9]
notes: Also replaces 19's host config file and its rule for what is indexable. The four skills its last consequence says stay (vercel-composition-patterns, vercel-react-best-practices, web-design-guidelines, writing-guidelines) were removed the same day. The GitHub Actions workflow it says stays was removed the same day, for now, until the new host is chosen. Built in step 5 of the roadmap's "The teaser as the base, then Astro".
---

## Context

Since 19 the site is static files in `dist/`. The repository still carried one host's config file, read that host's environment variable to decide what search engines may index, and its deploy doc described that host's dashboard.

## Decision

- **The repository names no host.** The host's config file is removed, and the docs say what any host needs: the install and build commands, the folder to serve, and the page for missing paths.
- **`SITE_ENV=production` marks the live build.** Only a build with it is indexable; every other build says `noindex` and disallows crawling. It replaces the host's own variable.
- **GitHub Actions stays** (9): lint, type checks and the production build on every push to `dev` and `main` and on pull requests. Making a release wait for it is set up at the host.
- **The older records keep their mentions of the host,** as history.

## Alternatives

- **Indexable unless told otherwise:** nothing to set on the live build, but every preview would be open to search engines until someone remembered to close it.
- **Naming a new host now:** none is chosen yet, and static files don't need one to be.

## Consequences

- 9 no longer holds for hosting; its CI half carries on here.
- A host that builds the site without `SITE_ENV=production` serves it as `noindex`. That's the first thing to check after moving.
- Nothing in the repository holds a release until CI passes. That's a setting at the host again, once there is one.
- Agent skills published by the old host's company stay (15): they're about React and writing, not hosting.
