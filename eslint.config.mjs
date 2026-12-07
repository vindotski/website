import { defineConfig, globalIgnores } from "eslint/config";
import js from "@eslint/js";
import tseslint from "typescript-eslint";
import astro from "eslint-plugin-astro";
import checkFile from "eslint-plugin-check-file";

export default defineConfig([
  js.configs.recommended,
  tseslint.configs.recommended,
  astro.configs.recommended,
  astro.configs["jsx-a11y-recommended"],
  // kebab-case file and folder names. Astro needs the 404 page's name as it
  // is, and a route's parameter in square brackets
  {
    files: ["**/*.{ts,tsx,mts,mjs,astro}"],
    ignores: ["src/pages/404.astro", "src/pages/**/\\[*\\].astro"],
    plugins: { "check-file": checkFile },
    rules: {
      "check-file/filename-naming-convention": [
        "error",
        { "**/*.{ts,tsx,mts,mjs,astro}": "KEBAB_CASE" },
        { ignoreMiddleExtensions: true },
      ],
      "check-file/folder-naming-convention": [
        "error",
        { "{src,scripts}/**/": "KEBAB_CASE" },
      ],
    },
  },
  globalIgnores([
    // Not the site: agent skills (and Claude's worktrees, which are whole
    // copies of the repository) and the docs
    ".claude/**",
    "docs/**",
    // What Astro generates
    ".astro/**",
    "dist/**",
  ]),
]);
