---
title: Development
description: Requirements, setup, scripts, where things are, and how the site works inside.
---

# Development

The site at [www.vin.ski](https://www.vin.ski): Astro 7 and TypeScript, built into static files, styled with Tailwind CSS v4 and shadcn/ui (decision 2). React 19 is there for shadcn's components. For now it's one page, the teaser (decision 4). The repository is one package, with the site at its root (decision 5).

## Requirements

- Node.js 26 (`.nvmrc`)
- pnpm 12 (the exact version is pinned in `package.json` under `packageManager`)

## Getting started

```bash
pnpm install
pnpm dev                                # http://localhost:3001
```

There's nothing to configure: the site reads no content and needs no environment variables.

## Scripts

| Command | What it does |
| --- | --- |
| `pnpm dev` | Start the development server, on port 3001 |
| `pnpm build` | Build the site into `dist/`, then check the built pages (`scripts/check.ts`) |
| `pnpm start` | Serve the built `dist/`, on port 3001 |
| `pnpm lint` | Run ESLint on the site |
| `pnpm typecheck` | Check types (`astro check`) |
| `pnpm verify` | Lint, type check and build: everything CI runs |

## Where things are

```text
src/
  pages/
    index.astro       The teaser (/)
    projects/
      index.astro     The Projects page: every project in a list
      [project].astro A project's case study: /projects/<slug>
    services/
      index.astro     The Services page: a row for each service
      [service].astro A service's own page: /services/<slug>
    about.astro       The About page
    blog/
      index.astro     The Blog page: every post, by year
      [post].astro    A post's own page: /blog/<slug>
    contact.astro     The Contact page: the ways in, no form
    404.astro         Every other path
    robots.txt.ts sitemap.xml.ts
  layouts/
    base.astro        html, head, fonts, metadata
    page.astro        The shell of every page: nav, framed main area, footer
  components/
    lists/            The shared cards and rows every list is drawn with
    ui/               shadcn/ui components (React)
    button-link.astro shadcn's button look on a link
    mail-icon.astro social-icon.astro
  styles/
    global.css        Tailwind, shadcn's tokens, the teaser's variants and animation
  assets/             The portrait, resized by Astro
  config/site.ts      The site's address and the production check
  lib/utils.ts        cn
public/               The icons and the CV, served as they are
scripts/check.ts      Checks the built pages: no script but the theme switch, no outside requests, no broken links
astro.config.ts       Site address, fonts, the React and Tailwind plugins
docs/                 These docs, the roadmap and the decision records
.github/              CI, Dependabot, issue and pull request templates
.claude/skills/       Agent skills (decision 9)
```

The root holds more than the site, so three tools are told where the site is: `tsconfig.json` includes only `src/` and the root's config files, ESLint ignores `.claude/` and `docs/`, and `global.css` keeps Tailwind from reading class names out of them (`@source not`).

## Astro

- **Static.** `pnpm build` writes every page to `dist/` as HTML. There's no server, and nothing is decided per request.
- **`.astro` files** make the pages and components. They run while the site is built and send no JavaScript to the browser. The site's one script, the theme switch, is written into the page by hand (decision 12).
- **React** ([`@astrojs/react`](https://docs.astro.build/en/guides/integrations-guide/react/)) is for shadcn's components. One runs in the browser only where a page gives it a `client:` directive, such as `client:load`. Until then, React adds nothing to a page.
- **Fonts.** Geist and Geist Mono are set up in [`astro.config.ts`](../astro.config.ts) (`fonts`). Astro downloads them when it builds and serves them from the site, as the CSS variables `--font-geist` and `--font-geist-mono`.
- **Images** in `src/assets/` go through Astro's `<Image>`, which converts them to WebP at the widths asked for. The portrait is 500px wide, so that's the largest it's offered at.
- **The `@/` alias** is `src/`.

## The teaser

[`src/pages/index.astro`](../src/pages/index.astro) is the home page, and nearly all of the site: the nav bar ([`site-nav.astro`](../src/components/site-nav.astro)), one screen with the name, the headline and two buttons that jump down the page (to the projects and to the contact section), over a cover image of the three things the headline names (two files, one for screens wider than tall and one for the rest; see [images](images.md)), and below it the first four projects as rows (mock-ups, one per service, each with a name, a line and a drawn picture) ([`project-rows.astro`](../src/components/project-rows.astro)), an About section holding a work history of placeholder jobs (the five most recent, and under them a row that's a link to the full history; the About page has all of them, and formal education) ([`about-section.astro`](../src/components/about-section.astro)), the four services, Websites, Apps, Products and Repairs ([`services-list.astro`](../src/components/services-list.astro)), the five steps of the process as a picker ([`process-steps.astro`](../src/components/process-steps.astro)): a panel that shows the ring until a step's name is picked, then that step's picture with the question it answers and its line. From `lg` the names are a column beside the panel and the text opens under the picked name; below that they're a strip under the panel that scrolls sideways where it doesn't fit, with one text area under it that holds its height. It has no script: the names are radio buttons and the styles read which one is checked, a grid of placeholder posts ([`posts-grid.astro`](../src/components/posts-grid.astro)) and, as its last section, a contact section with the email button and a link to the About page beside the portrait ([`contact-band.astro`](../src/components/contact-band.astro), which is the closing sheet every page has, `ask.astro`). It's the same in production, previews and local development.

Every page ends in the same footer ([`site-footer.astro`](../src/components/site-footer.astro)): a sitemap in four columns (who, the site's pages, the services, the places elsewhere; under who, the business that runs the site: its registered name, seat, OIB, MBO and IBAN, placeholders in `business` in [`site.ts`](../src/config/site.ts) until the trade is registered), then one closing line, the copyright at one end and the release and the build at the other (under it on phones): the release (`v` and the version in `package.json`, linked to the repository's releases on GitHub) and the build (the commit's short hash, linked to the commit by its full one). On phones the columns pair up. Like the nav bar, its top line runs the full width of the screen while its content stays inside the rails, which run down to the bottom edge. That line closes the page's frame, so the box above it has no bottom edge of its own.

Each section also has a page of its own, at `/projects`, `/services` and so on. [`projects/index.astro`](../src/pages/projects/index.astro) is the first one written: all ten projects (the first four mocked up, the rest placeholders), each with its picture running to the edges or a hatched panel where one will go: on phones a card with the picture across the top, from `md` a row of a list with the picture at the left edge, as tall as the row. It reads [`projects.ts`](../src/config/projects.ts), which the home page takes its four from too. A project there, and a row on the home page, opens the project's case study.

Every project has a case study at `/projects/<slug>`, built from [`projects/[project].astro`](../src/pages/projects/[project].astro). It's one template for an electrical job, software for a client and something engineered at home alike, so its parts are named for what they hold: a title sheet with the main image and a block of facts (category, role, who it was for, year, duration, status), the brief and its constraints, closed by four photos of the finished thing, the drawings as numbered figures, the five steps of the process, a bill of materials (parts, tools or the stack), measurements as large readings with units, and the outcome with its lessons. Links to the previous and next project and back to the list close it. All ten hold the same placeholder text for now, from `placeholderStudy` in `projects.ts`.

[`services/index.astro`](../src/pages/services/index.astro) is the Services page: the four services (their names, lines and what they cover are real; the rest of each service's page is still a placeholder), as a list on phones (a small image beside the name and its line) and from `md` a grid two across (the image on top, then what it covers), each with its category and how many projects and posts stand behind it; then which service fits which situation, the five steps every one goes through (each opening its sheet on the Process page), three projects where they've been done (one from each of the first three services), and a closing part with the email button. Each row opens the service's own page at `/services/<slug>`, built from [`services/[service].astro`](../src/pages/services/[service].astro): a title sheet with the facts of the engagement, the problem it's for with when it fits and when it doesn't, what it covers and what's outside it, what's handed over, the five steps of the process, what the client has to bring, the projects where it's been done (linking to their case studies), the email button, and links to the previous and next service. Both read [`services.ts`](../src/config/services.ts), as the home page's services do, and a service's whole cell on the home page opens its page.

[`about.astro`](../src/pages/about.astro) is the About page: an introduction beside the portrait with a block of facts, the headline's three threads (trade, work, mindset), the work history with what was done in each job, formal education, a toolbox with a tray for each category, holding its tags, the process in full (below), and a closing part with the email and CV buttons. The CV and the email are buttons under the introduction too, the CV first. It's [`public/ivan-vinski-cv.pdf`](../public/ivan-vinski-cv.pdf), a one-page sample with placeholder entries until the real one replaces it under the same name (`cvPath` in [`site.ts`](../src/config/site.ts)); while it's a sample, [`robots.txt.ts`](../src/pages/robots.txt.ts) keeps it out of search results. It reads [`about.ts`](../src/config/about.ts), as the home page's About section does for the history and the education.

Two labels cut across those pages, both listed once in [`categories.ts`](../src/config/categories.ts). A **category** is the line of work (Frontend, Electrical, …): a project, a post and a service each have one. **Tags** are the tools and techniques (React, Pillar drill, …): a project and a post have any number, each filed under a category. Both are typed from the list, so a misspelt one fails the type check. They're labels for now, shown through [`tag-list.astro`](../src/components/tag-list.astro) and counted (`inCategory` and `taggedWith` in [`links.ts`](../src/config/links.ts)): the Blog page's strip counts each category's posts and projects, and the About page's toolbox does the same per tray and counts what carries each tag. There's no page per category or tag yet (decision 13).

The process has no page of its own: it's told in full on the About page, after the toolbox, by [`process-sheets.astro`](../src/components/process-sheets.astro), and in short in the home page's Process section. Its entry in `sections.ts` says `within: "about"`, which keeps it out of the nav and the footer. The sheets are: the ring ([`process-ring.astro`](../src/components/process-ring.astro), shared with the home page) and an index of the five steps, a sheet for each step with its picture under its line, the question it answers, what gets done and what comes out, and four placeholder principles. "The full process" links lead to `/about#process` (`processPath`) and a step's links to `/about#<step>` (`stepPath`). The steps live in [`process.ts`](../src/config/process.ts), which the home page, the case studies and the service pages read too.

[`blog/index.astro`](../src/pages/blog/index.astro) is the Blog page: the categories with their post counts, the latest post as a sheet of its own with its picture, and the earlier posts grouped by year as the same rows as the Projects page, each with its picture at the left edge (cards on phones). It reads the twelve placeholder posts in [`posts.ts`](../src/config/posts.ts), which the home page takes its six latest from. Each post, there and on the home page, opens its own page at `/blog/<slug>`, built from [`blog/[post].astro`](../src/pages/blog/[post].astro): a title sheet with the image and the post's facts, the text in a reading column beside a list of its parts that stays in view, and links to the newer and older post. The text is a placeholder written in the template, showing what a post can hold (headings, paragraphs, a list, a quote, a figure, a block of code), until posts are read from files.

[`contact.astro`](../src/pages/contact.astro) is the Contact page: the ask with the email and CV buttons beside the portrait, a cell for each way in (email, LinkedIn, GitHub), a cell for each reason to write (a project, a role, something else) with the two links that serve it, what helps to put in a first message, what happens after it's sent, the same facts as the About page, and a closing sheet back to the projects, the services and the process for whoever isn't ready. There's no form, so every way in is a link; an email link under a reason opens with its subject filled in.

That's a page for every section, so the stub route that stood in for them is gone. Every other path gets [`404.astro`](../src/pages/404.astro). It's laid out like the home page's first screen: a tag with the error's number, a heading, a line on why and what to do, and two buttons, home and the projects.

The bar's links go to those pages, not down the home page, and the link to the page being read is marked (`aria-current`). The name goes home, or to the top when already there. The build's check fails if a link points at a page that isn't built or an id its page doesn't have. The bar is three columns at every size, with the middle one centred: from `md` the name, the links, then the theme chooser and Contact as a filled button (it's where every page is meant to lead, so it's left out of the row of links); below `md` Theme, the name and Menu, with Contact in the Menu drawer like every other page. Phones also get a contact bar along the bottom of the screen ([`contact-bar.astro`](../src/components/contact-bar.astro)): a short ask and the email button, on every page but Contact and the 404 page. It uses no script. [`page.astro`](../src/layouts/page.astro) lays a box over the sheets that starts one screen down, and the bar sticks to the bottom of that box, so it's absent at the top of a page and comes in once the page is scrolled. The sheets that close a page (the ask, the pager, the home page's contact section) have a background and sit a layer above it, so the bar leaves as they arrive. Theme opens a settings drawer from the left with the three themes as choices, the one in use marked; it's the menu's drawer mirrored, open while the address ends in `#settings`. The links move into a drawer that needs no JavaScript: it's open while the address ends in `#menu` (CSS `:target`). The Menu and close links point at hidden markers, so the page doesn't scroll, and a page link leaves for a page whose drawer is closed. Escape doesn't close it.

There's no gate, no content and no analytics (decision 4). The full site that had them, and its posts and projects, are in git history, up to the `demo` tag.

## Styling

Tailwind CSS v4 and shadcn/ui, set up in [`src/styles/global.css`](../src/styles/global.css). Tailwind runs as a Vite plugin (`@tailwindcss/vite`). There are no CSS Modules.

- **Look.** shadcn's semantic tokens (`bg-background`, `text-muted-foreground`, …) from the `base-nova` preset: neutral, Geist, square corners. The theme follows the visitor's system unless they pick one with the switch in the nav bar (decision 12). Each colour token in `global.css` is one `light-dark(light, dark)` value, which follows `color-scheme`: `light dark` by default, and `light` or `dark` when `<html>` carries `data-theme`. From `md` a chooser at the end of the bar shows the theme in use and opens a dropdown with Auto, Light and Dark; on phones the settings drawer lists the same three. The script that works them ([`src/config/theme-script.ts`](../src/config/theme-script.ts)) keeps the pick in `localStorage` and applies it before the page is drawn. Tailwind's `dark:` variant follows the same rule. In the light theme `--card` and `--muted` are a step off the background, as in the dark one, so a hatched panel and a hovered row show against the page.
- **Components.** shadcn's `button` is in [`src/components/ui/`](../src/components/ui). Add more with `pnpm dlx shadcn@latest add`, run at the repository root; [`components.json`](../components.json) tells it where things are.
- **Type.** Five styles, defined as utilities in `global.css`: `type-label` (annotations: dates, numbers, section labels), `type-display` (a full-screen headline), `type-heading` (a sheet's heading), `type-title` (one item's title) and `type-lead` (a paragraph a size up: the line under a title, the sentence that opens a sheet). Body text is the default size, and `text-sm` is for secondary lines. Text is given one of four widths, in its own characters: `max-w-headline` (18) for a display heading, `max-w-note` (32) for a line beside a heading, `max-w-lead` (50) for the line under a title, and `max-w-text` (60) for body text.
- **The frame.** Every page is [`layouts/page.astro`](../src/layouts/page.astro): the nav bar, the main area and the footer. From `sm` the main area sits between two side rails at the content's edges, drawn once by the layout (`sm:border-x` inside `max-w-content sm:px-gutter`); the nav and the footer draw their own part, so the lines join up. Phones have no rails.
- **Sheets.** A page is a stack of sheets, each [`sheet.astro`](../src/components/sheet.astro): a box in the frame with a line across the top, a crosshair on each corner ([`corner-marks.astro`](../src/components/corner-marks.astro)) and a label bar ([`section-bar.astro`](../src/components/section-bar.astro)). The bar shows the section's number and name on the left, with the sheet's own part after it (`01 / Projects / Brief`), and a `measure`, counted from its data, on the right. The number and name come from [`src/config/sections.ts`](../src/config/sections.ts), which the nav reads too (it lists the sections that have a page of their own). Given a `heading`, the sheet draws it: above the content, or beside it with `split`. A page's first sheet is [`page-header.astro`](../src/components/page-header.astro), which adds the page's heading and the line under it. The home page's sections are [`section.astro`](../src/components/section.astro), a sheet with the section's heading; a new one needs an entry in `sections.ts` and its component placed in `index.astro` in the same order.
- **Parts that repeat.** A row of facts under a title is [`fact-grid.astro`](../src/components/fact-grid.astro). The sheet that closes a page is [`ask.astro`](../src/components/ask.astro): a question, a line, its buttons and the portrait beside them. Every kind of page ends on it with its own words, and the home page's contact section is the same sheet. The links to the item before and after, and back to the list, are [`pager.astro`](../src/components/pager.astro). A home section links to its own page from its heading row (`more` on `section.astro`). The lists of projects and posts, and each post, end with an ask. So does a project's page. What a page is related to goes in one sheet before its ask, [`related.astro`](../src/components/related.astro): the projects on a service's page, the services on a project's, the posts written about either, and on a post the projects it's about with the services behind them. The Blog page closes with the case studies that have writing behind them, a post's row there names its projects, and a project on the Projects page counts its posts. A project done in a job links to that job's row in the About page's work history (from its Role fact and from the Related sheet), and the row lists the projects done there; the row has the job's `id`, and is tinted when it's the one jumped to. In the About page's process each step links to its row in the first three case studies (`/projects/<slug>#step-<name>`) and to the posts about it; in a case study each step's name leads back to its sheet there, and a post about a step shows it in its Related sheet. The links come from [`links.ts`](../src/config/links.ts), where each relation is written once (a service's `related` list, a post's `projects` list, a project's `job`, a post's `step`) and read from both ends (`projectsFor` and `servicesFor`, `projectsOf` and `postsFor`, `jobOf` and `projectsAt`, `stepOf` and `postsOn`); a link to a slug that doesn't exist stops the build (decision 13). Where an image will go is [`placeholder.astro`](../src/components/placeholder.astro), a hatched panel. Two utilities in [`global.css`](../src/styles/global.css) cover the rest: `list-dash` for a list line with a dash before it, and `link-cover` for a link that covers its whole card or row (the card has to be `relative`). Numbers like `01` come from `twoDigits`, and whether a link opens in a new tab from `linkTarget`, both in [`src/lib/format.ts`](../src/lib/format.ts).
- **Inside a sheet,** content runs from rail to rail and draws its own lines, so it sets its own side padding with `px-inset` (`--inset`: 1rem, or 2.5rem from `md`). Cells in a grid get their lines from the gaps: the grid has `gap-px bg-border` and each cell `bg-background`. A cell keeps `px-inset`, so its text lines up with the heading above, in grids of up to three across; in a grid of four or more it tightens to `px-4` from the breakpoint where the grid reaches that many. Vertically, a heading row has more room over it than under it (`pt-12 pb-10`, and `pt-16 pb-12` from `md`), and a block of content has the same on both sides (`py-12`, `py-16` from `md`).
- **Layout tokens.** `--content-width`, `--gutter` and `--inset` live on `:root`, and are exposed as `max-w-content`, `px-gutter` and `px-inset`.
- **Breakpoints.** Tailwind's `sm` (640) and `md` (768), plus `wide` (900, written as `56.25rem`: a px breakpoint can't be sorted against Tailwind's rem ones). One custom variant for the first screen: `short-landscape` (a phone held sideways). Custom variants are emitted after breakpoints, so a value that both a breakpoint and a custom variant set has to use variants that never overlap.
- **Lists.** Every list of cards or rows is drawn by a layout component in [`src/components/lists/`](../src/components/lists). They know nothing of what they show: a page hands them text, a link and where the picture is. Reach for one of these before writing a list out by hand.

  | Shape | Component | What it is | Where |
  |---|---|---|---|
  | Cards | [`card.astro`](../src/components/lists/card.astro) in [`card-grid.astro`](../src/components/lists/card-grid.astro) | A ruled grid of cells: an optional picture on top, a label line, a title, a summary. `compact` makes it a short list on phones | Home posts and services, the Services page, the Related sheet, About's threads, Contact's channels, reasons and next steps, Process's principles |
  | Feature rows | [`feature-row.astro`](../src/components/lists/feature-row.astro) | Text on one half, the picture on the other | Home projects |
  | Index rows | [`index-row.astro`](../src/components/lists/index-row.astro) | The picture at the left edge, then number, title, summary and details in columns; a card on phones | The Projects page, the Blog page |
  | Plain rows | [`row.astro`](../src/components/lists/row.astro) | A label, a title with a line under it, then text (a job) or a detail at the far end (a certificate) | Work history on the home page; work history and education on About |
  | Lines | [`line.astro`](../src/components/lists/line.astro) | A line of text, with a number and a name in front if it has them | Steps, deliverables, scope and needs on a service; constraints, steps and lessons in a case study; Contact's message list |

  The rows sit in [`rows.astro`](../src/components/lists/rows.astro), which draws the lines between them. How many cards go across is a class on the grid (`class="md:grid-cols-3"`). Each component has slots for what its fields can't say (tags at a card's foot, a job's highlights). Tables (a case study's parts list) and the two five-across step strips are written where they're used.
- **Buttons as links** use `buttonVariants()` on the link ([`button-link.astro`](../src/components/button-link.astro)): shadcn's `Button` always sets `role="button"`. The icon goes in the `icon` slot.
- **The `portrait-mask` utility** is defined in `global.css`.

## Search engines

- **Only production is indexable.** `isProduction` in [`src/config/site.ts`](../src/config/site.ts) is true when the build runs with `SITE_ENV=production`, which only the build that goes live should set. It drives the robots meta tag in the layout and the rules in [`robots.txt.ts`](../src/pages/robots.txt.ts). Every other build says `noindex` and `Disallow: /`.
- **The teaser is indexable,** and [`sitemap.xml.ts`](../src/pages/sitemap.xml.ts) lists `/` alone. The 404 page, every section's page and the pages under them never are, while they hold placeholders.
- **No site-wide canonical or `og:url`.** Once there are more pages, each would inherit it and point Google at `/`.

## Linting

ESLint 10 with `typescript-eslint` and `eslint-plugin-astro`, including its accessibility rules. File and folder names are kebab-case; `404.astro` and route files with a parameter in square brackets, like `[project].astro`, are the exceptions, since Astro needs those names.
