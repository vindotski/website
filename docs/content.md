---
title: Content
description: The posts and projects in content/, and how they're checked and imported into Spotcraft.
---

# Content

Every post and project is one Markdown file in [`content/`](../content), named by its slug: `posts/<slug>.md`, `projects/work/<slug>.md` and `projects/play/<slug>.md`. Each folder's `_schema.yaml` types its front matter, and `content:check` fails on a missing field or an unknown key. Images live in the site, in `public/images/projects/`. Git is the content's source, and it's imported into Spotcraft (decision 12). The [`vinski-content`](../.claude/skills/vinski-content/SKILL.md) skill has the fields, the body sections and the rules, and the placeholders still in the content are in [Content TODOs](content-todo.md).

The site doesn't show the content for now (decision 16), so an import changes api.vin.ski and nothing on www.vin.ski.

## Spotcraft's CLI

The scripts run Spotcraft's CLI from a worktree of its `main` branch, since the CLI isn't on npm yet:

```bash
git -C ../spotcraft worktree add ../spotcraft-main main
pnpm --dir ../spotcraft-main install
git -C ../spotcraft-main pull                  # to update it later; it stays on main
```

## Importing and exporting

`content:import` and `content:export` need `SPOTCRAFT_API_URL` (`https://api.vin.ski`) and `SPOTCRAFT_ADMIN_SECRET` in the environment. An import makes the project's `main` match `content/`, so an edit made in the dashboard since the last import would be lost. **Export and commit first:** `pnpm content:export`, commit, then `pnpm content:import`.
