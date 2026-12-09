// Checks the built site. Run after `astro build`; it fails the build if a
// page contains a <script> other than the theme switch, loads something from another origin, or has a
// link, anchor or asset that doesn't resolve to something in dist/.
import { existsSync, statSync } from "node:fs";
import { readdir, readFile } from "node:fs/promises";
import path from "node:path";
import { siteUrl } from "../src/config/site.ts";
import { themeScript } from "../src/config/theme-script.ts";

const dist = path.resolve(import.meta.dirname, "../dist");

async function filesIn(dir: string, extension: string): Promise<string[]> {
  const files: string[] = [];
  for (const entry of await readdir(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) files.push(...(await filesIn(full, extension)));
    else if (entry.name.endsWith(extension)) files.push(full);
  }
  return files;
}

/** The file in dist/ that a site path is served from, if there is one. */
function fileFor(pathname: string): string | null {
  const clean = decodeURIComponent(pathname);
  for (const candidate of [
    clean,
    `${clean}.html`,
    path.posix.join(clean, "index.html"),
  ]) {
    const file = path.join(dist, candidate);
    if (existsSync(file) && statSync(file).isFile()) return file;
  }
  return null;
}

const isOtherOrigin = (target: string) =>
  /^([a-z][a-z0-9+.-]*:)?\/\//i.test(target);
/** An absolute URL to the site itself, as a path on the site. */
const local = (target: string) =>
  target === siteUrl || target.startsWith(`${siteUrl}/`)
    ? target.slice(siteUrl.length) || "/"
    : target;
const hasScheme = (target: string) => /^[a-z][a-z0-9+.-]*:/i.test(target);

const pages = await filesIn(dist, ".html");
const html = new Map<string, string>();
for (const page of pages) html.set(page, await readFile(page, "utf8"));

const ids = (text: string) =>
  new Set([...text.matchAll(/\sid="([^"]+)"/g)].map((match) => match[1]));

const problems: string[] = [];

for (const [page, text] of html) {
  const name = path.relative(dist, page);
  // One script is allowed: the theme switch, inline and exactly as written
  // in src/config/theme-script.ts. Anything else fails
  for (const [, attributes = "", body = ""] of text.matchAll(
    /<script\b([^>]*)>([\s\S]*?)<\/script>/gi,
  )) {
    if (attributes.trim() !== "" || body !== themeScript) {
      problems.push(`${name}: contains a <script> that isn't the theme switch`);
    }
  }

  for (const [, tag = "", attributes = ""] of text.matchAll(
    /<([a-z][a-z0-9-]*)\b([^>]*)>/gi,
  )) {
    // A link to another site is fine; anything the page loads has to be the
    // site's own
    const loads = tag.toLowerCase() !== "a";

    for (const [, attribute = "", value = ""] of attributes.matchAll(
      /\s(href|src|poster|srcset)="([^"]*)"/gi,
    )) {
      const targets =
        attribute.toLowerCase() === "srcset"
          ? value.split(",").map((one) => one.trim().split(/\s+/)[0] ?? "")
          : [value];

      for (const raw of targets) {
        const target = local(raw);
        if (target.startsWith("data:")) continue;
        if (isOtherOrigin(target)) {
          if (loads) {
            problems.push(
              `${name}: <${tag}> loads "${target}" from another origin`,
            );
          }
          continue;
        }
        if (hasScheme(target)) continue; // mailto:, tel: and the like

        const [pathname = "", anchor] = target.split("#");
        const file =
          pathname === ""
            ? page
            : fileFor(path.posix.resolve("/", path.dirname(name), pathname));
        if (!file) {
          problems.push(`${name}: "${target}" does not exist`);
          continue;
        }
        if (
          anchor &&
          file.endsWith(".html") &&
          !ids(html.get(file) ?? "").has(anchor)
        ) {
          problems.push(`${name}: "${target}" has no such anchor`);
        }
      }
    }
  }
}

// Stylesheets, and <style> blocks in the pages, can load things too
const styles = new Map<string, string>(html);
for (const sheet of await filesIn(dist, ".css")) {
  styles.set(sheet, await readFile(sheet, "utf8"));
}

for (const [file, text] of styles) {
  const name = path.relative(dist, file);
  for (const [, target = ""] of text.matchAll(
    /url\(\s*["']?([^"')]+)["']?\s*\)/gi,
  )) {
    if (target.startsWith("data:") || target.startsWith("#")) continue;
    if (isOtherOrigin(target)) {
      problems.push(`${name}: a style loads "${target}" from another origin`);
      continue;
    }
    const pathname = target.split(/[?#]/)[0] ?? "";
    if (!fileFor(path.posix.resolve("/", path.dirname(name), pathname))) {
      problems.push(
        `${name}: a style refers to "${target}", which does not exist`,
      );
    }
  }
}

// What the site must always have
for (const pathname of ["/", "/404", "/robots.txt", "/sitemap.xml"]) {
  if (!fileFor(pathname)) problems.push(`${pathname} is missing`);
}

if (problems.length > 0) {
  console.error(problems.map((problem) => `✗ ${problem}`).join("\n"));
  process.exit(1);
}

console.log(
  `Checked ${pages.length} page(s): no script but the theme switch, nothing from another origin, every link resolves.`,
);
