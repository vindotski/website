# Contributing to vin.ski

vin.ski is Ivan Vinski's personal site. Its source is public so people can read it and learn from it, and fixes are welcome. It isn't open source: the site and its content are all rights reserved (see [License and trademarks](README.md#license-and-trademarks)), and the terms below keep it that way.

- **Bugs and suggestions:** open an [issue](https://github.com/vindotski/website/issues/new/choose).
- **Security problems:** never in a public issue. See [SECURITY.md](SECURITY.md).
- Please follow the [Code of Conduct](CODE_OF_CONDUCT.md).

## What to contribute, and where

- **Welcome in the site's code:** bug fixes, accessibility, performance, typos and broken links. Send a pull request.
- **Open an issue first** for anything about design, copy, structure or content. Those are decisions about Ivan's site, and he makes them; an issue saves you work on something that won't be merged.

## Setup

See [Development](docs/development.md): Node 26 and pnpm 12, then `pnpm dev`. Nothing else needs to run. The same page says where things are.

## Before opening a pull request

Work on a branch cut from `main`, named `feature/<name>`, `bugfix/<name>` or `chore/<name>` (lowercase letters, digits, dots and hyphens), such as `bugfix/hero-contrast`. Then run the checks:

```bash
pnpm verify
```

Open the pull request into `main`. The `verify` and `branch-name` checks run on it, and once they pass it merges with a merge commit. The full process is in [docs/workflow.md](docs/workflow.md).

For visual changes, add before and after screenshots, on a phone and a wide screen.

## Guidelines

- **Small, focused pull requests.** One fix or change each.
- **Commits** follow [Conventional Commits](https://www.conventionalcommits.org/), with a lowercase subject: `fix: keep the headline readable on small phones`, `docs: …`, `chore: …`.
- **Ask before adding a dependency.**

## Your contribution and ownership

**vin.ski is Ivan Vinski's work.** Contributing doesn't make you an author, co-owner or licensee of the site or its content, and contributors aren't credited on the site. Your commits stay in the git history.

By submitting a contribution (code, text, images or anything else) through a pull request, an issue or any other way:

1. **You grant Ivan Vinski a license to it:** perpetual, worldwide, non-exclusive, royalty-free and irrevocable, to use, copy, modify, publish, distribute, sublicense and relicense it, as part of vin.ski or otherwise, with no obligation to you.
2. **You confirm** that it's your own work, or that you have the right to grant that license, and that it brings in no third-party code or assets under terms that conflict with it.
3. **You get no other rights** to the site or its content beyond what the [`LICENSE`](LICENSE) allows everyone.

Whether and how a contribution is merged is up to Ivan.
