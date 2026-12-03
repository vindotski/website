---
title: Agent skills are few, chosen for the stack, and installed as copies in .claude/skills
number: 9
status: accepted
date: 2026-12-03
---

## Context

Agent skills give an AI assistant working in this repository the conventions of the tools it uses. The repository once had ten, most of them for a framework and a host it no longer uses.

## Decision

- **Three skills:** `shadcn` for the components and their CLI, `pnpm` for its settings and scripts, and `frontend-design` for design work.
- **The rule:** a skill is added when the stack or a roadmap step needs it, and removed when what it covers leaves the repository. One that repeats what the assistant already knows is skipped.
- **Installed with the `skills` CLI as copies** in `.claude/skills/`, recorded in `skills-lock.json`.
- **Each keeps its own license,** with its notice in its folder and a line in `THIRD_PARTY_NOTICES.md` (7).

## Alternatives

- **Symlinks into a shared folder,** the CLI's default: one copy for several assistants, but only one is used here, and copies keep the repository's files plain.
- **No skills:** nothing to keep current, but the assistant falls back on what it remembers of tools that change quickly.

## Consequences

- `skills update` ignores the copy setting and symlinks the skills it updates. After an update, turn the links back into copies and check the license files are still there.
- An Astro skill would be the next to add, if one proves worth it.
