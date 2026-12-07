import { execSync } from "node:child_process";

// The commit the site was built from, as a short hash: the version shown in
// the footer. Read once, when the site is built.
//
// A host whose build has no git history can pass the commit as
// SITE_VERSION. Otherwise git is asked, and if that fails too the version
// is "unknown" rather than the build failing over a label.
function read(): string {
  const given = process.env.SITE_VERSION?.trim();
  if (given) return given.slice(0, 7);
  try {
    return execSync("git rev-parse --short=7 HEAD", {
      encoding: "utf8",
      stdio: ["ignore", "pipe", "ignore"],
    }).trim();
  } catch {
    return "unknown";
  }
}

export const version = read();
