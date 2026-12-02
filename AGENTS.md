# Rules for agents working on vin.ski

## Decisions come first

- A decision that shapes the project gets a record in [docs/decisions](docs/decisions/README.md) before it is acted on. Read the records that touch what you are changing.
- Records are never rewritten. A changed decision gets a new record; the old one changes only its `status`, `superseded_by` and `notes`.

## How a change lands

- Changes are committed straight to `main`, as a sequence of commits that each make sense alone, with [Conventional Commits](https://www.conventionalcommits.org/) messages.
- A push to `main` deploys production once CI passes. Push only when asked.
- Docs move with the code: a change updates every doc it makes untrue, in the same commit.
- Before saying a change is done, run `pnpm lint`, `pnpm build` and `pnpm docs:check`, and `pnpm content:check` after a change in `content/`.

## Where things go

| Path | What it holds |
| --- | --- |
| `app` | The root layout, the teaser (`page.tsx`), `globals.css`, robots and the sitemap. |
| `components` | Shared components. `components/ui` is shadcn/ui's, added with its CLI. |
| `config` | The site's URL and the production check. |
| `lib` | Helpers. |
| `public` | Files served as they are, including the images the content refers to. |
| `content` | Posts and projects: Markdown typed by `_schema.yaml` files (skill `vinski-content`). |
| `docs` | Docs for people who work on the project. The README is for readers. |
| `.claude/skills` | Agent skills, installed as copies and listed in `skills-lock.json` (decision 15). |

## The site

- One page for now, the teaser (decision 16). Don't add a page, a gate, analytics or content reading without a decision record.
- Styling is Tailwind CSS v4 and shadcn/ui with its semantic tokens (decision 3, skill `shadcn`). No CSS Modules.

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->
