---
title: Decisions are recorded in docs/decisions
number: 1
status: accepted
date: 2026-12-03
---

## Context

A choice that shapes the project is easy to make in a commit or a conversation and hard to find again with its reasons. The repository had twenty records, most of them describing a site, a workspace and outside services that are gone. A reader had to follow chains of replaced records to learn what holds today.

## Decision

- **Records live in `docs/decisions/`,** one `NNNN-slug.md` per decision, numbered in order.
- **Each has four sections:** Context, Decision, Alternatives and Consequences.
- **Front matter is small:** `title`, `number`, `status` (`accepted` or `superseded`), `date`, and `supersedes` or `superseded_by` once a record replaces another.
- **A record is written before the decision is acted on,** and never rewritten afterwards. A changed decision gets a new record; the old one changes only its `status` and `superseded_by`.
- **This set starts again from 1.** It describes the repository as it stood on 2026-12-03. Decisions made earlier keep the date they were made.

## Alternatives

- **Keeping all twenty records and tidying the index:** the full trail stays in the tree, but most of it describes code and services that no longer exist.
- **No records, only commit messages:** nothing to maintain, but a commit says what changed, not what else was considered.

## Consequences

- The earlier records are in git history, last at commit `8343673`.
- From here, a replaced decision stays in the tree as a superseded record.
- The [roadmap](../roadmap.md) and the other docs cite records by number, as "(4)" or "decision 4".
- Nothing checks a record's front matter; the index in [README.md](README.md) is kept by hand.
