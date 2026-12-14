---
name: lumber-jack
description: Inventories Git worktrees and local branches, classifying stale links, dirty worktrees and unpushed commits. Use when asked for a read-only worktree report or explicitly requested recovery and cleanup across one repo or a folder of repositories.
---

# Lumber Jack - Worktree Recovery and Cleanup

## Overview

Start with a read-only inventory. Recovery and cleanup are separate actions and require explicit intent for the affected repositories and items. Preserve every piece of local work until remote reachability is proven and, for rescued work, a recovery PR exists.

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

Resolve the recovery PR base from the user's instruction or the repository's documented configuration. Otherwise use the remote's advertised default branch (`git ls-remote --symref origin HEAD`). Verify the base exists with `git ls-remote --heads origin refs/heads/<base>`. If it is missing or unclear, report the blocker and preserve local work. Creating a shared base branch requires explicit authorization for its name and starting commit.

## Process

### 0. Preflight per repo

1. **Ownership check.** Run `git -C <repo> status`. If it fails with `detected dubious ownership`, the folder is owned by another account (commonly `BUILTIN\Administrators` on Windows). Do not silently bypass it. Report it and ask the user which fix they want: add the repo to `safe.directory` in their global git config (`git config --global --add safe.directory <path-with-forward-slashes>`), or take ownership of the folder. Linked worktrees living outside the repo folder can need their own `safe.directory` entry too. Skip the repo until it is resolved.
2. **Remote evidence.** Inspect advertised refs with `git ls-remote --symref origin HEAD` and `git ls-remote --heads origin` if needed. Inventory may use cached remote-tracking refs but must label them as cached. Fetch fresh refs only after recovery or cleanup is authorized, before claiming remote reachability.

### 1. Inventory every worktree

From the base repo run `git worktree list --porcelain`. Record each path, HEAD, branch (or detached), and any `locked` or `prunable` marker and reason. Keep the base worktree. Skip locked, prunable, unavailable, or possibly active checkouts **and their branches**; report why. Never unlock, prune, or treat a missing directory as proof of abandonment. Compare with `git branch --list` to find branches with no registered worktree.

### 2. Classify before changing anything

- In each eligible worktree inspect `git status --porcelain=v1 --untracked-files=all --ignored`. Distinguish staged and unstaged tracked changes, untracked files, and ignored paths. Ignored does not mean disposable. If anything looks sensitive or its disposition is unclear, stop for that item **before staging, committing, pushing, or removing it**. Report paths, never contents. Leave its index and files intact pending a decision.
- In inventory, label cached remote-tracking refs as cached. Fetch fresh origin refs only after recovery or removal is authorized. For each eligible HEAD (including branch-only refs), check its own upstream with `git log @{upstream}..HEAD` in its worktree, or use `git log <sha> --not --remotes`. Do not use `--branches`; it includes unrelated local commits. Clean or pushed is not the same as reviewed.
- Inventory existing PRs for each branch, including closed ones, and classify by the commit gate in step 4. Produce the table (path/branch, SHA, outstanding work, PR or blocker, intended action) before recovery. Never stage or clean the base checkout. Stop at inventory by default. Continue only with authorized actions. For explicitly authorized repairs of a known moved repository, use `git worktree repair <path>`, then repeat classification.

### 3. Rescue eligible work

1. For detached work, first switch to a new, unused recovery branch at its HEAD. If a path has different staged and unstaged versions, keep the checkout for separate recovery rather than overwriting the staged snapshot. Otherwise stage only reviewed, publishable paths, e.g. `git add -- <paths>`. Review the *whole* staged path list with `git diff --cached --name-status`, including previously staged files. Commit with a descriptive message and record the resulting tip. Do not force-add ignored files.
2. Verify the configured or advertised PR base before pushing. Create a missing shared branch only with explicit authorization for its name and starting SHA. Use a create-only lease with an empty expected remote value.
3. Push the reviewed tip without force. When recovering work on a protected base branch, push the tip to a new recovery ref and keep the original branch untouched.
4. Reuse a qualifying PR or open one with `gh pr create --draft --base <base> --head <remote-branch>`. If PR lookup/creation is blocked, record the exact blocker and branch, plus a compare URL only if the host actually supports it. Keep the item locally.

### 4. Verify the commit before deleting anything

Require explicit removal intent. Apply the same gate to worktrees and branch-only refs. Record the full SHA to rescue. Verify both:

- A freshly fetched origin ref contains that SHA (`git branch -r --contains <sha>`).
- The provider identifies an **open or merged** PR for the intended repository, head branch/repository and the verified base, with **head SHA equal to the rescued SHA**. For GitHub, inspect `gh pr view <number> --json url,state,baseRefName,headRefName,headRepositoryOwner,headRepository,headRefOid`. Record the PR URL and verified SHA. A PR URL, a matching branch name, a closed-unmerged PR, or a merged PR for a previous tip is not proof. A newer pushed tip needs its own qualifying handoff; otherwise keep it.

Immediately before removal, re-read the worktree registration, branch and HEAD, and repeat the full status check including ignored paths. Stop and reclassify on any change, unresolved files, lock, or failed check. Only then run `git worktree remove <path>` (never force). Before `git branch -d <branch>`, re-read its tip and verify it is still the proven SHA and no worktree uses it. Keep the branch if Git refuses. Do not run repository-wide prune as part of per-item cleanup.

Protect the default branch and configured PR base. Update a local default branch only when explicitly requested, clean, and fast-forwardable.

## Common Rationalizations

| Rationalization | Reality |
|---|---|
| "It's only untracked files, nothing of value" | Untracked files are work. Preserve them locally unless reviewed as safe to publish. |
| "The worktree is clean, so the branch can go too" | A clean worktree says nothing about unpushed commits. Check `git branch -r --contains <head>` before deleting any branch. |
| "status printed nothing, so it's clean" | Check the exit code. A broken link or ownership error also prints nothing to stdout. A failed status is never clean. |
| "The worktree link is broken, so it's junk - force-remove it" | A broken link usually means the repo moved. Repair it and classify it like any other worktree. |
| "gh is down - the push is enough, delete the rescued work anyway" | Rescued work needs a PR before deletion, or it is untracked for review and easily lost. Report the blocker and keep it. |
| "The user wants this fast - commit with a throwaway message" | The recovery commit is the record of what was rescued. Describe what `git status` showed. |
| "Remove the worktree first, commit afterwards" | Once the worktree is gone, uncommitted work is gone. Commit first, remove second. |
| "Too many worktrees to classify - start deleting" | The dry-run report is what makes deletion safe. Twenty minutes of inventory beats irrecoverable loss. |
| "Git says dubious ownership - add `-c safe.directory=*` and carry on" | That is the user's security setting. Report it and let them choose the fix. |

## Red Flags

- `git worktree remove --force` anywhere in the run
- `git branch -D` during cleanup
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

After the run, report evidence for each repo. Apply the recovery and removal checks only to actions the user requested:

- [ ] `git worktree list` shows only the base repo, plus any worktrees deliberately kept with a stated reason
- [ ] `git branch --list` matches the authorized cleanup scope
- [ ] `git status` in the base repo is clean, or its changes are reported as left alone
- [ ] Every rescued branch has a PR URL printed by `gh` - or, if PR creation was blocked, it was kept and the report names the exact blocker plus the compare URL
- [ ] Every deleted branch's HEAD is reachable from a remote ref (`git branch -r --contains <sha>` output)
- [ ] Final report delivered: totals per repo (pruned / repaired / rescued / deleted / kept), then one line per kept item with its reason

If any checkbox cannot be evidenced, the skill is not done - report the gap instead of declaring completion.
