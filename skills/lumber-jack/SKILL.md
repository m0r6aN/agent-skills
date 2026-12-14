---
name: lumber-jack
description: Recovers leftover, stale, or abandoned git worktrees across one repo or a whole parent folder of repos: starts with a read-only dry-run report, repairs worktrees broken by a moved repo, rescues uncommitted or unpushed work as pull requests against the dev branch, then deletes worktrees and branches whose work is safely on the remote so only the base repo and the main branch remain locally. Use when a repo or folder of repos has leftover or stale worktrees or branches, when uncommitted or unpushed code is stranded in a worktree, when the daily repo-hygiene report lists items it skipped, or when asked to return repositories to just their base checkout and main branch.
---

# Lumber Jack - Worktree Recovery and Cleanup

## Overview

Lumber jack takes repositories littered with leftover worktrees and branches - from agent sessions, parallel branches, abandoned experiments - and finishes the job safely. It reports first, rescues every piece of outstanding work as a pull request against `dev`, then removes worktrees and branches so only the base repo and the `main` branch exist locally.

The invariant behind every step: **nothing is deleted unless its work is on the remote.** Work that is already committed and pushed may be deleted without a PR. Work lumber jack has to rescue (uncommitted or unpushed) is deleted only after it is committed, pushed, and attached to a PR.

## Relationship to the daily repo-hygiene script

A deterministic script (`repo-hygiene.ps1`, scheduled daily) already handles the mechanical cases on its own: it fast-forwards each clean local default branch, and removes worktrees and branches that are clean and fully pushed. It deliberately **skips** anything that needs judgment: dirty worktrees, unpushed commits, a default branch with local commits, broken worktree links, and repos it cannot open. Lumber jack is the on-demand follow-up for exactly those skipped items. If the script's latest log exists, start from its skip list.

## When to Use

- "Clean up my worktrees", "recover the work in those worktrees", "get me back to just the base repo and main"
- A repo or a parent folder of repos (for example `D:\Repos\keon-army`) has stale or abandoned worktrees or branches, and their uncommitted or unpushed work must not be lost
- The daily repo-hygiene report lists skipped items
- **NOT** for creating worktrees or normal per-branch development - see `git-workflow-and-versioning`
- **NOT** for merging the PRs or resolving conflicts - recovery ends when the PRs exist
- **NOT** for discarding work the user explicitly wants thrown away; that is plain `git worktree remove --force`, and it needs explicit per-worktree confirmation

## Inputs

- `<target>` - a single repository, or a **parent folder** containing several repositories. Defaults to the current working directory.

Resolution order:

1. `<target>` is a git repository (or a linked worktree) - operate on that one repo. If it is a linked worktree, use the repo's main worktree (`git worktree list`, first entry) as the base repo.
2. `<target>` is a folder whose immediate children (depth 1-2) include git repositories (a `.git` **directory**, not a `.git` file, which marks a worktree) - operate on each of those repos in turn, one report section per repo.
3. Otherwise stop and report what `<target>` contains - never guess which repo to operate on.

Confirm the targets before touching anything: `Operating on <n> repos under <target>: <names>`.

"main" in this skill means each base repo's **default branch** (`git symbolic-ref --short refs/remotes/origin/HEAD` gives `origin/<name>`; fall back to `origin/main`, then `origin/master`). If it is not literally `main`, that branch plays main's role in the end state.

## Process

### 0. Preflight per repo

1. **Ownership check.** Run `git -C <repo> status`. If it fails with `detected dubious ownership`, the folder is owned by another account (commonly `BUILTIN\Administrators` on Windows). Do not silently bypass it. Report it and ask the user which fix they want: add the repo to `safe.directory` in their global git config (`git config --global --add safe.directory <path-with-forward-slashes>`), or take ownership of the folder. Linked worktrees living outside the repo folder can need their own `safe.directory` entry too. Skip the repo until it is resolved.
2. **Fetch.** `git -C <repo> fetch --all --prune` with `GIT_TERMINAL_PROMPT=0` so a credential prompt fails fast instead of hanging. If fetch fails, report the error and skip the repo - every later check depends on fresh remote refs.

### 1. Dry run: inventory and classification report (read-only)

Nothing in this step changes anything. From each base repo run `git worktree list --porcelain`. Worktrees can live anywhere - a sibling `<repo>-worktrees/` directory, `.claude/worktrees/`, another drive - so the porcelain list, not a directory listing, is the authoritative inventory. Record for each entry: path, HEAD, branch (or `detached`). The base worktree is never removed. Also list local branches with no worktree: `git for-each-ref --format='%(refname:short)' refs/heads`.

Classify every non-base worktree and every local branch without a worktree:

- **Missing** - the worktree path no longer exists on disk. Safe to drop the record with `git worktree prune`.
- **Broken link** - the path exists but `git -C <path> status` fails with `not a git repository: <old-path>/.git/worktrees/...`. This happens when the base repo was moved (for example from `D:\Repos\keon-omega` to `D:\Repos\keon-army`). See step 2. **A failed status is never "clean".**
- **Uncommitted work** - `git status --porcelain` is non-empty. Untracked files count; they are work.
- **Unpushed work** - commits reachable from `HEAD` but not from any remote-tracking ref: `git log HEAD --not --remotes`. Do not use `--branches` here; it includes unrelated local branches.
- **Detached HEAD** - the commits have no branch; recovery uses `recovery/<worktree-dir-name>-<YYYYMMDD>`.
- **Clean and fully pushed** - status is empty *and* exits 0, and `git branch -r --contains <head-sha>` lists at least one remote ref. Deletable without a PR.
- **Branch without a worktree** - same tests against the branch tip: fully pushed means deletable; unpushed means rescue.

Produce the classification table for every repo and show it to the user before changing anything. If the user asked only for a report, stop here.

### 2. Repair broken worktree links

For each broken-link worktree, run from the **current** base repo: `git -C <repo> worktree repair <worktree-path>`. Repair only rewrites the link files between the repo and the worktree; it deletes nothing. Then re-run `git -C <worktree-path> status --porcelain` and reclassify. If status still fails (often a `dubious ownership` error on the worktree folder itself - see step 0), keep the worktree and report it as unresolved.

### 3. Rescue outstanding work (per worktree or branch with uncommitted or unpushed work)

1. **Commit uncommitted changes** in the worktree: `git add -A`, then commit with a message describing what `git status` showed, e.g. `recover: preserve the reporting export notes`. The recovery commit is the durable record of the rescued work - make it informative.
2. **Push the branch** (create `recovery/<name>` first if the worktree was detached): `git push -u origin <branch>`.
3. **Ensure `dev` exists on the remote** - PRs target it. `git fetch origin`; if `origin/dev` is missing, create it from the default branch: `git push origin <default>:dev`. If a local `dev` exists with commits missing from `origin/dev`, push it instead of overwriting.
4. **Open the PR**: `gh pr create --base dev --head <branch> --title "<summary>" --body "Recovered from worktree <path>: <what was outstanding>"`. Record the PR URL.
   If `gh` is missing, unauthenticated, or the remote has no hosting provider: report the exact blocker and the compare URL (`<remote>/compare/dev...<branch>`). Never invent PR URLs. Do not delete this worktree or branch - it stays until its PR exists.

### 4. Delete what is safely on the remote

Deletion gates:

- **Already clean and fully pushed before this run** (never needed rescuing): deletable once remote reachability is proven. No PR is required.
- **Rescued in step 3**: deletable only after its PR URL exists.

For each deletable item:

```bash
git branch -r --contains <head-sha>   # must list a remote ref - this is the proof
git worktree remove <path>            # refuses if dirty - never --force over uncommitted work
git branch -D <branch>                # only after the remote-contains proof above
git worktree prune
```

`git branch -d` refuses branches not merged into the current HEAD even when every commit is on the remote, so `-D` is allowed **only** immediately after `git branch -r --contains` has proven the tip is on a remote. Never delete the default branch, `dev`, or any branch still checked out in a kept worktree.

### 5. Local default branch and `dev`

- If the local default branch is behind its remote and the fast-forward is clean, update it: `git merge --ff-only` in the worktree holding it (only when that worktree is clean), or `git update-ref` when it is not checked out. If it has local commits not on the remote, leave it alone and report it.
- If a local `dev` remains and every commit on it is on `origin/dev`, delete the local branch (remote `dev` survives as the PR target).

Then run Verification.

## Common Rationalizations

| Rationalization | Reality |
|---|---|
| "It's only untracked files, nothing of value" | Untracked files are work. Commit them in the recovery commit before anything is removed. |
| "The worktree is clean, so the branch can go too" | A clean worktree says nothing about unpushed commits. Check `git branch -r --contains <head>` before deleting any branch. |
| "status printed nothing, so it's clean" | Check the exit code. A broken link or ownership error also prints nothing to stdout. A failed status is never clean. |
| "The worktree link is broken, so it's junk - force-remove it" | A broken link usually means the repo moved. Repair it and classify it like any other worktree. |
| "gh is down - the push is enough, delete the rescued work anyway" | Rescued work needs a PR before deletion, or it is untracked for review and easily lost. Report the blocker and keep it. |
| "dev doesn't exist locally, so skip it" | The PR base must exist on the remote, not locally. Create and push `origin/dev` from the default branch. |
| "The user wants this fast - commit with a throwaway message" | The recovery commit is the record of what was rescued. Describe what `git status` showed. |
| "Remove the worktree first, commit afterwards" | Once the worktree is gone, uncommitted work is gone. Commit first, remove second. |
| "Too many worktrees to classify - start deleting" | The dry-run report is what makes deletion safe. Twenty minutes of inventory beats irrecoverable loss. |
| "Git says dubious ownership - add `-c safe.directory=*` and carry on" | That is the user's security setting. Report it and let them choose the fix. |

## Red Flags

- `git worktree remove --force` anywhere in the run
- `git branch -D` without a `git branch -r --contains` proof immediately before it
- Deleting rescued work before its PR URL exists
- Treating a failed `git status` as clean
- Any change made before the dry-run report was produced
- Recovery commits with messages like `wip`, `tmp`, or `asdf`
- Operating on the base worktree or deleting the default branch
- PR URLs that `gh` did not print
- Guessing worktree paths instead of using `git worktree list --porcelain`
- Bypassing `dubious ownership` without the user's choice
- Final state claimed without pasted `git worktree list`, `git branch --list`, and `git status` output

## Verification

After the run, confirm and paste evidence for each repo:

- [ ] `git worktree list` shows only the base repo, plus any worktrees deliberately kept with a stated reason
- [ ] `git branch --list` shows only the default branch (plus `dev` if kept, plus branches of kept worktrees)
- [ ] `git status` in the base repo is clean, or its changes are reported as left alone
- [ ] Every rescued branch has a PR URL printed by `gh` - or, if PR creation was blocked, it was kept and the report names the exact blocker plus the compare URL
- [ ] Every deleted branch's HEAD is reachable from a remote ref (`git branch -r --contains <sha>` output)
- [ ] Final report delivered: totals per repo (pruned / repaired / rescued / deleted / kept), then one line per kept item with its reason

If any checkbox cannot be evidenced, the skill is not done - report the gap instead of declaring completion.
