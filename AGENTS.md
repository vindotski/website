# Rules for agents working on vin.ski

## Decisions come first

- A decision that shapes the project gets a record in [docs/decisions](docs/decisions/README.md) before it is acted on. Read the records that touch what you are changing.
- Records are never rewritten. A changed decision gets a new record; the old one changes only its `status`, `superseded_by` and `notes`.

## How a change lands

- Work on a branch cut from `main`, named `feature/<name>`, `bugfix/<name>` or `chore/<name>`, and land it with a pull request merged with a merge commit (decision 21, [docs/workflow.md](docs/workflow.md)). Never commit to `main` directly.
- A change is a sequence of commits that each make sense alone, with [Conventional Commits](https://www.conventionalcommits.org/) messages: lowercase subject, 50 characters where it fits, 72 at most.
- Push, and open or merge a pull request, only when asked.
- Docs move with the code: a change updates every doc it makes untrue, in the same commit.
- Before saying a change is done, run `pnpm verify`: lint, type check and build, which also checks the built pages.

## Where things go

| Path | What it holds |
| --- | --- |
| `src/pages` | One file per address: the teaser (`index.astro`), the 404 page, `robots.txt` and the sitemap. |
| `src/layouts` | `base.astro`: html, head, fonts and metadata. |
| `src/components` | Shared components, as `.astro` files. `src/components/ui` is shadcn/ui's, added with its CLI. |
| `src/styles` | `global.css`: Tailwind, shadcn's tokens, and the teaser's variants and animation. |
| `src/assets` | Images Astro resizes and converts. |
| `src/config`, `src/lib` | The production check, and helpers. |
| `public` | Files served as they are: the icons. |
| `scripts` | `check.ts`, which checks the built pages after every build. |
| `astro.config.ts` | The site's address, the fonts, and the React and Tailwind plugins. |
| `docs` | Docs for people who work on the project. The README is for readers. |
| `.claude/skills` | Agent skills, installed as copies and listed in `skills-lock.json` (decision 15). |

## The site

- Astro, built as static files (decision 19). Astro changes between major versions: check the installed version's docs at [docs.astro.build](https://docs.astro.build) before using an API from memory.
- One page for now, the teaser (decision 16). Don't add a page, a gate, analytics or content reading without a decision record.
- Pages and components are `.astro` files, and send no JavaScript to the browser; the build fails on a `<script>`, an outside request or a broken link. A React component (`.tsx`) with a `client:` directive is for something that has to react to the visitor, such as a shadcn component that opens or closes.
- Styling is Tailwind CSS v4 and shadcn/ui with its semantic tokens (decision 3, skill `shadcn`). No CSS Modules, and no `<style>` blocks where a utility class does the job.
