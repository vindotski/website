---
title: Workflow
description: How a change gets from an idea to main, through branches, commits, checks and pull requests.
---

# Workflow

How a change gets from an idea to `main`. The reasons are in [decision 10](decisions/0010-one-branch-and-pull-requests.md). If you're contributing from a fork, [CONTRIBUTING.md](../CONTRIBUTING.md) is the short version.

## Branches

| Branch | What it is | How it moves |
| --- | --- | --- |
| `main` | The only long-lived branch, and the default. It stays green. | Pull requests, merged with a merge commit. |
| `feature/<name>` | Something new, such as `feature/projects-page`. | Cut from `main`; deleted once merged. |
| `bugfix/<name>` | A fix, such as `bugfix/hero-contrast`. | Cut from `main`; deleted once merged. |
| `chore/<name>` | Dependencies, CI, docs and tooling, such as `chore/workflow`. | Cut from `main`; deleted once merged. |

Names use lowercase letters, digits, dots and hyphens. CI's `branch-name` check fails any other name, and any pull request that doesn't target `main`.

## Commits

- Messages follow [Conventional Commits](https://www.conventionalcommits.org/): `<type>: <subject>`. The subject is imperative and lowercase, 50 characters where it fits and never more than 72. The body says why.
- A breaking change has `!` after the type and a `BREAKING CHANGE:` footer.
- A change is a sequence of commits that each make sense alone, not one large commit.

## Checks

```bash
pnpm verify
```

That's the linter, the type check and the build. The build ends with [`scripts/check.ts`](../scripts/check.ts), which fails if a built page contains a `<script>` other than the theme switch, loads anything from another site, or has a link or file that doesn't resolve.

The `verify` job in [`.github/workflows/ci.yml`](../.github/workflows/ci.yml) runs the same three steps on every pull request and on `main`. [`branch-name.yml`](../.github/workflows/branch-name.yml) checks the pull request's branch and target.

## Landing a change

```bash
git switch -c feature/projects-page origin/main
```

Commit the work, then:

```bash
pnpm verify
```

```bash
git push -u origin feature/projects-page
```

```bash
gh pr create --base main
```

Once `verify` and `branch-name` pass, merge with a merge commit, which keeps the commits as they were written:

```bash
gh pr merge --merge
```

A contributor's pull request from a fork merges the same way.

## Repository settings

These are set on GitHub, not in the repository:

- **A ruleset on `main`:** changes only through pull requests, with `verify` and `branch-name` required, no force pushes and no deletion.
- **Merging:** merge commits on; squash and rebase off. Branches are deleted after merging.

Renaming either CI job means selecting it again in the ruleset.

## Releasing

Merging to `main` doesn't put anything live yet: the site has no host for now (decision 6). How a release happens is written here once it does; see [Deploying](deploy.md) for what a host needs.
