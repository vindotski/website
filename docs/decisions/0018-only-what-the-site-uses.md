---
title: The repository holds only what the site uses, and depends on no other project
number: 18
status: accepted
implementation: built
date: 2026-12-02
supersedes: [5, 12, 14]
notes: Also ends 1's checking of the records, removes the content that 16 kept and the vinski-content skill from 15. Built in step 3 of the roadmap's "The teaser as the base, then Astro".
---

## Context

After 16 the site was the teaser alone, but the repository still carried the portfolio's content and the tooling around it. `content/`, its images and its docs were kept for a site that no longer read them. The `content:*` and `docs:check` scripts ran another project's CLI from a checkout next to this one, and CI checked that project out with a token. When the token could no longer read that repository, CI failed at the checkout, and Vercel holds production until CI passes.

## Decision

- **The repository holds only what the site uses.** The content, the project images, the two portraits the teaser doesn't show, and the docs about the content are removed.
- **It depends on no other project.** The `content:*` and `docs:check` scripts, the CI checkout and its token, the `vinski-content` skill and the docs' schema files are removed. CI is lint and the production build, with no secret.
- **The decision records stay as they are,** as history. They are still written the same way (1), with nothing checking them for now.
- **Content comes back written for the new site,** not restored from here. Where it's kept and how it's typed is decided then.

## Alternatives

- **Renewing the token and keeping the tooling:** CI goes green, but a one-page site keeps a private repository, a secret and four scripts it has no use for.
- **Keeping `content/` unchecked:** files that nothing reads or validates, describing a site that's gone.
- **A checker of our own for the docs:** more code to carry for seventeen short records.

## Consequences

- The content is in git history, up to the `demo` tag, and nowhere in the tree.
- 5 (content types), 12 (where content comes from) and 14 (search waiting on another project) no longer hold. Search still isn't built; it's decided again once there's content.
- The older records mention the project this repository used to depend on. They describe the repository as it was.
- A mistake in a record's front matter is no longer caught by CI.
