# vin.ski

**The personal site of Ivan Vinski, product person: electrician by trade, engineer by work, product by mindset.** Live at [www.vin.ski](https://www.vin.ski).

Frontend specialist with a generalist streak. Get in touch: [ivan@vin.ski](mailto:ivan@vin.ski) · [LinkedIn](https://www.linkedin.com/in/vindotski) · [GitHub](https://github.com/vindotski)

## What this is

The source of the site, public so the work can be read as well as the result.

Right now the site is one page: a short introduction with ways to get in touch, and below it projects, an about section with a work history, services, and posts, all holding placeholders until they're written, a short section on how I work, and a contact section to close. Each section has a page of its own too (projects with case studies, about, which also has the process in full, services, a blog and contact), holding placeholders in the same way. It was deliberately cut back to that page and rebuilt on a simpler base. The projects and writing come back onto it next, written for the new site.

## What to look at

If you have five minutes, these show how the work is done:

| Where | What it shows |
| --- | --- |
| [The page itself](src/pages/index.astro) | One screen that works from a phone held sideways to a wide desktop, with no JavaScript beyond the theme switch. |
| [Decision records](docs/decisions/README.md) | Every choice that shapes the project: what was decided, why, what else was considered, and what it cost. Twelve short records. |
| [The move to Astro](docs/decisions/0002-astro.md) | A recent example: why a one-page static site left Next.js, and what was checked to make sure nothing changed for visitors. |
| [Commit history](https://github.com/vindotski/website/commits/main) | Small commits that each stand alone, with messages that say why. |
| [Roadmap](docs/roadmap.md) | What's done and what's next, in steps small enough to finish. |

## How it's built

- **Static.** Every page is built ahead of time into plain HTML. There's no server to run, and nothing is decided per visit.
- **One small script, and no other.** The pages are HTML and CSS. The one script is the theme switch, about fifty lines written into the page; the build fails if any other appears. React is there for components that need to respond to the visitor, and loads only where one is used.
- **Light or dark.** The site follows your system's theme, and the switch in the nav bar overrides it.
- **Nothing fetched from other sites.** The fonts, the portrait and the icons are served from the site itself.
- **Accessible by default.** Real links and headings, a visible focus outline, text for screen readers where a button shows only an icon, and animation that respects the reduced-motion setting. Accessibility rules run with the linter.
- **Only the live site is in search results.** Every other build marks itself as not for indexing.
- **Checked before it merges.** Lint with accessibility rules, strict type checks and the build run on every pull request. The build then checks its own pages: no scripts, nothing from other sites, no broken links.

## Stack

| Part | What |
| --- | --- |
| Framework | [Astro](https://astro.build) 7, static output |
| Language | TypeScript, strict |
| Styling | [Tailwind CSS](https://tailwindcss.com) v4 and [shadcn/ui](https://ui.shadcn.com) (Base UI) |
| Components | Astro, with React 19 for interactive ones |
| Checks | ESLint, `astro check`, a check of the built pages, GitHub Actions |
| Tooling | pnpm, Node.js 26 |

## Status

- **Live:** the introduction page at [www.vin.ski](https://www.vin.ski).
- **Next:** projects and writing, then analytics and search ([roadmap](docs/roadmap.md)).
- **Earlier version:** a fuller site with projects and posts, built on Next.js, is in the git history up to the [`demo` tag](https://github.com/vindotski/website/tree/demo).

## Running it

```bash
pnpm install
```

```bash
pnpm dev
```

The site is then at `http://localhost:3001`. Everything else for people working on it is in [`docs/`](docs/README.md): [development](docs/development.md), [deploying](docs/deploy.md), the [roadmap](docs/roadmap.md) and the [decisions](docs/decisions/README.md).

## Contributing

Fixes are welcome: see [CONTRIBUTING.md](CONTRIBUTING.md) for what to send where, and the terms that keep vin.ski Ivan Vinski's work. Please follow the [Code of Conduct](CODE_OF_CONDUCT.md), and report security problems privately ([SECURITY.md](SECURITY.md)).

## License and trademarks

The repository and **all of vin.ski's content** (its text, posts, project write-ups, images and portraits) are Copyright (c) 2026-present Ivan Vinski. **All rights reserved** ([`LICENSE`](LICENSE)). The source is public so it can be read, not reused.

**Third-party code** copied into the repo (shadcn/ui components, Lucide's icon shapes, agent skills) keeps its own licenses: see [THIRD_PARTY_NOTICES.md](THIRD_PARTY_NOTICES.md).

The vin.ski name and logo are trademarks of Ivan Vinski.
