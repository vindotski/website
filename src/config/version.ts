import { execSync } from "node:child_process";

// The commit the site was built from: the version shown in the footer.
// Read once, when the site is built.
//
// A host whose build has no git history can pass the commit as
// SITE_VERSION, as the full hash. Otherwise git is asked, and if that
// fails too the version is "unknown" rather than the build failing over a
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
export const version = commit.slice(0, 7);
