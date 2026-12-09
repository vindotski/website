---
title: The site follows the system's theme and has one script, for the switch
number: 12
status: accepted
date: 2026-12-09
---

## Context

The site was dark for everyone and sent no JavaScript, which the build enforced (10). A visitor on a light system got a dark page, and one who prefers dark on a light system, or the other way round, had no say.

Following the system needs only CSS. Letting a visitor pick, and remembering the pick on the next page and the next visit, needs a script: CSS can't read or keep a setting.

## Decision

- **The theme follows the visitor's system** unless they pick one. Every colour is one `light-dark()` value in `global.css`, which follows `color-scheme`.
- **A chooser in the nav bar** shows the theme in use and opens a dropdown with Auto, Light and Dark. It's a `<details>`, so it opens without the script, which closes it after a pick, a click outside or Escape. On phones, where the bar has no room for it, Theme opens a drawer that lists the same three. A pick is kept in the browser (`localStorage`) and put on `<html>` as `data-theme`, which sets `color-scheme`.
- **One script, and only that one.** It's in `src/config/theme-script.ts` as a string, and written into each page's `<head>` as it is. It applies a pick before the page is drawn, so the other theme never flashes first.
- **The build's check allows exactly that script:** inline, with no attributes, and matching the string character for character. Any other `<script>` still fails the build.
- **The chooser and the Theme link are hidden in the HTML** and shown by the script. Without JavaScript there's no dead button, and the page keeps following the system.

## Alternatives

- **Follow the system only:** no script at all. But no way to choose, which people expect and some need.
- **A switch built from a checkbox and CSS:** no script. But it resets on every page, since nothing remembers it.
- **Keep the pick in a cookie and render the theme on a server:** no flash and no script. But the site is static files with no server (2).
- **A theme library:** more code than the fifty lines it would replace, and a dependency to watch.

## Consequences

- "No JavaScript" is no longer true of the site. What's true is narrower: one small inline script, nothing loaded, and nothing else allowed in.
- Changing the script means changing the string; the check then compares against the new one, so the two can't drift.
- The script runs before the page draws, so it has to stay small and must not fail: it reads storage inside a `try`, and falls back to the system's theme.
- The pick is stored on the visitor's device and nowhere else. Nothing is sent anywhere.
- `light-dark()` needs a browser from 2024 or later. An older one gets no colours from these tokens.
