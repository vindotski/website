---
title: The repository holds only what the site uses, depends on no other project and names no host
number: 6
status: accepted
date: 2026-12-03
---

## Context

The old portfolio read its content from Spotcraft, an experimental mini platform built as an alternative to Supabase. After the site was cut to one page (4), the repository still carried that content, scripts that ran Spotcraft's tooling, a CI step that checked Spotcraft out with a token, one host's config file and docs describing that host's dashboard. When the token stopped working, CI failed, and nothing in the site had changed.

## Decision

- **The repository holds only what the site uses.** Content, images and docs for pages that don't exist are removed.
- **It depends on no other project.** No script, check or doc needs another repository, a token or a secret.
- **It names no host.** The site is static files (2); `docs/deploy.md` says what any host needs: the install and build commands, the folder to serve and the page for missing paths.
- **Content comes back written for the new site,** not restored. Where it's kept and how it's typed is decided then.

## Alternatives

- **Keeping the content unread in the tree:** files nothing reads or checks, describing a site that's gone.
- **Naming a host now:** none is chosen, and static files don't need one to be.

## Consequences

- What was removed is in git history, up to the `demo` tag.
- Nothing in the repository holds a release until CI passes. That's a setting at the host, once there is one.
- Choosing a host adds its settings to `docs/deploy.md`, and a record if it changes how the site is built.
