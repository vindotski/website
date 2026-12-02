# Website

The site at [www.vin.ski](https://www.vin.ski): Next.js 16 (App Router), React 19 and TypeScript, styled with Tailwind CSS v4 and shadcn/ui (Base UI primitives). For now it's one page, the teaser (decision 16).

This is how the site works inside. Setup, scripts and deploying are in the [repository README](../../README.md) and [`DEPLOY.md`](../../DEPLOY.md); run the commands from the repository root.

## The teaser

[`app/page.tsx`](app/page.tsx) is the whole site: one dark screen with the name, the headline, three contact links, the portrait and a "Coming soon" strip. It's the same in production, previews and local development, and every other path is Next's 404.

There's no gate, no content read from Spotcraft and no analytics. Each comes back as the site grows from this page (decision 16); the full site that had them is in git history, up to the `demo` tag.

## Styling

Tailwind CSS v4 and shadcn/ui, set up in [`app/globals.css`](app/globals.css). There are no CSS Modules.

- **Look.** shadcn's semantic tokens (`bg-background`, `text-muted-foreground`, …) from the `base-nova` preset: neutral, Geist, square corners. The teaser has the `dark` class, so the tokens turn light-on-dark inside it. Without the class the theme is light; there's no dark mode switch.
- **Components.** shadcn's `button` is in [`components/ui/`](components/ui). Add more with `pnpm dlx shadcn@latest add`, run in `apps/website`.
- **Layout tokens.** `--content-width` and `--gutter` live on `:root`, and are exposed as `max-w-content` and `px-gutter`.
- **Breakpoints.** Tailwind's `sm` (640) and `md` (768), plus `wide` (900, written as `56.25rem`: a px breakpoint can't be sorted against Tailwind's rem ones). Two custom variants for the teaser: `split` (tablets, or a phone held sideways) and `short-landscape` (a sideways phone). Custom variants are emitted after breakpoints, so a value that both a breakpoint and a custom variant set has to use variants that never overlap.
- **Buttons as links** use `buttonVariants()` on the link ([`button-link.tsx`](components/button-link.tsx)): shadcn's `Button` always sets `role="button"`.
- **The `animate-ticker` animation** and the `portrait-mask` utility are defined in `globals.css`. The ticker runs under `motion-safe:`.

## Search engines

- **Only production is indexable.** `isProduction` in [`config/site.ts`](config/site.ts) drives the robots meta tag in the root layout and the rules in [`app/robots.ts`](app/robots.ts). Vercel previews and local builds return `noindex` and `Disallow: /`.
- **The teaser is indexable,** and [`app/sitemap.ts`](app/sitemap.ts) lists `/` alone.
- **No site-wide canonical or `og:url`.** Once there are more pages, each would inherit it and point Google at `/`.

## Folders

```text
app/
  layout.tsx          Root layout: html, body, fonts, metadata
  page.tsx            The teaser (/)
  globals.css         Tailwind, shadcn's tokens, the teaser's variants and animation
  robots.ts sitemap.ts
components/
  ui/                 shadcn/ui components
  button-link.tsx     shadcn's button look on a link
  contact-icons.tsx social-icon.tsx
config/
  site.ts             Site URL and production check
lib/
  utils.ts            cn
public/images/        The portraits, and the project images the content refers to
```

## License

Copyright (c) 2026-present Ivan Vinski. All rights reserved: the code and all of vin.ski's content. See [`LICENSE`](LICENSE) for the details and the exceptions (shadcn/ui's components in `components/ui` are MIT), and [License and trademarks](../../README.md#license-and-trademarks) for the whole repository. Sending a change? See [CONTRIBUTING.md](../../CONTRIBUTING.md) first.
