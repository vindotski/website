---
title: Relations are stored once and read both ways, and a broken one stops the build
number: 13
status: accepted
date: 2026-12-09
---

## Context

The site has five kinds of thing that are about each other: projects, services, posts, the steps of the process and the jobs in the work history. Only one relation was written down, a service's list of projects, and it was looked up in two places with two pieces of code. A post didn't know its project, a job didn't list what was built in it, and a misspelt slug was silently left out of the page.

Two more fields said the same thing in different words: a project's kind and a post's topic. Tags were free text.

## Decision

- **Each relation is written on one side only:** a service names its projects, a post names its projects and its process step, a project names its job. The other direction is derived, never typed in.
- **One module reads them,** `src/config/links.ts`, in both directions. Pages ask it and never search each other's lists.
- **A link to something that doesn't exist stops the build,** with a message naming who pointed at what. Every link is looked up when the module loads, so a broken one fails even where no page shows it.
- **One sheet draws them,** `related.astro`, before a page's closing ask. A group with nothing in it is left out, and with no groups the sheet isn't drawn.
- **Category and tags are one shared list,** `src/config/categories.ts`. A project, a post and a service have one category; a project and a post have tags. Both are typed from the list, so a misspelt one fails the type check. The About page's toolbox is the same list.
- **Category and tags are labels, not links, for now.** They're shown and counted. A page per category or tag waits until the content is real.

## Alternatives

- **Write each relation on both sides:** simple to read in the data. But the two sides drift the first time one is edited and the other isn't.
- **Let each page look up what it needs:** no new module. But that's how one relation came to have two lookups, and a typo to go unnoticed.
- **Work out related items from shared tags:** no links to maintain. But it shows things that merely look alike; hand-written links say only what's true.
- **A page per category and tag now:** makes them filters. But it adds a dozen or more pages of placeholders, and the data is ready for them whenever they're wanted.
- **Content collections with references:** Astro's own way to link entries, checked by a schema. Worth moving to once posts and projects are files; today they're a few typed lists, and a module over them is less to set up.

## Consequences

- A new relation is three things: a field on one side, a lookup pair in `links.ts`, and a group in a page's Related sheet.
- Renaming a slug, a job's id or a step breaks the build until every pointer to it is changed. That's the point.
- A category or tag that isn't in the list can't be used. Adding one means adding it there first.
- The Related sheet grows with the links. A project in two services, with two posts and a job, already shows three groups.
- The lookups are plain filters over short lists, run at build time. They'd need an index if the lists reached thousands, which they won't.
