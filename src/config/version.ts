import { execSync } from "node:child_process";
import pkg from "../../package.json";

// What the footer says the site is: its release, which is the version in
// package.json, and its build, which is the commit it was built from.
// Both read once, when the site is built.
//
// A host whose build has no git history can pass the commit as
// SITE_VERSION, as the full hash. Otherwise git is asked, and if that
// fails too the build is "unknown" rather than the build failing over a
// label.
function read(): string {
  const given = process.env.SITE_VERSION?.trim();
  if (given) return given;
  try {
    return execSync("git rev-parse HEAD", {
      encoding: "utf8",
      stdio: ["ignore", "pipe", "ignore"],
    }).trim();
  } catch {
    return "unknown";
  }
}

/** The whole hash, for a link to the commit. "unknown" if it can't be
 * told. */
export const commit = read();

/** The hash as it's shown: its first seven characters. */
export const build = commit.slice(0, 7);

/** The release as it's shown: "v0.0.0". */
export const release = `v${pkg.version}`;
