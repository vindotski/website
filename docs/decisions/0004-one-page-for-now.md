---
title: The site is one page for now, and only the live build is indexable
number: 4
status: accepted
date: 2026-12-02
---

## Context

The site was a full portfolio behind a gate that showed visitors only a teaser page. Its content still had placeholders, and it was about to be rebuilt (2). Porting pages, a content reader, analytics and the gate would have meant rewriting code no visitor reached.

## Decision

- **The site is one page:** an introduction at `/` with ways to get in touch, the same in every environment. Each section of it also has an address of its own (`/projects`, `/services` and so on), which holds a stub pointing back at the section until that page is written. The Projects page is the first: a list of placeholder projects, each opening a case study that holds placeholders too. The Services page follows, listing placeholder services that each open a page of their own, the About page, with the background in full, the Process page, with a sheet for each step, and the Blog page, listing placeholder posts by year. Every other path gets the 404 page.
- **A nav bar stays at the top.** Its links go to the sections' own pages; the two buttons on the first screen jump down the home page instead. On phones the links are in a drawer, which works without JavaScript.
- **The page can grow before the site does.** Below the introduction it carries projects, services, an about section with a work history and credentials, and posts, as placeholders until they're written, the steps of the process, and a contact section that opens an email, with no form. The posts aren't links while there are no pages to open.
- **No gate,** since there's nothing behind the page.
- **No content reading, analytics or search** until each comes back with its own record.
- **The page is indexable, and only on the live site.** The build that goes live sets `SITE_ENV=production`. Every other build marks its pages `noindex` and its `robots.txt` disallows everything. The 404 page, the Projects page, the case studies, the Services page, the service pages, the About page, the Process page, the Blog page and the stub pages are never indexable, and the sitemap lists `/` alone.
- **No site-wide canonical or `og:url`,** which every later page would inherit.

## Alternatives

- **Porting the full site in one move:** every page rewritten at once, with no small working site to check against on the way.
- **Keeping the gate with nothing behind it:** code to keep and explain, for no effect.
- **Indexable unless told otherwise:** nothing to set on the live build, but every preview would be open to search engines until someone closed it.

## Consequences

- The earlier site, with its projects and posts, is in git history up to the `demo` tag.
- A host that builds the site without `SITE_ENV=production` serves it as `noindex`. That's the first thing to check after a move (6).
- There's no visit data until analytics return.
- Adding a page, a gate, analytics or content reading needs a new record.
