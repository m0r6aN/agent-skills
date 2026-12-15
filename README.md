# Agent Skills

**Production-grade engineering skills for AI coding agents.**

This fork builds on [Addy Osmani’s Agent Skills](https://github.com/addyosmani/agent-skills).

Skills encode the workflows, quality gates, and best practices that senior engineers use when building software. These ones are packaged so AI agents follow them consistently across every phase of development.

<a href="https://trendshift.io/repositories/25200" target="_blank"><img src="https://trendshift.io/api/badge/repositories/25200" alt="addyosmani%2Fagent-skills | Trendshift" style="width: 250px; height: 55px;" width="250" height="55"/></a>

![Addy's Agent Skills](https://addyosmani.com/assets/images/addys-agent-skills.jpg)

```
  DEFINE          PLAN           BUILD          VERIFY         REVIEW          SHIP
 ┌──────┐      ┌──────┐      ┌──────┐      ┌──────┐      ┌──────┐      ┌──────┐
 │ Idea │ ───▶ │ Spec │ ───▶ │ Code │ ───▶ │ Test │ ───▶ │  QA  │ ───▶ │  Go  │
 │Refine│      │  PRD │      │ Impl │      │Debug │      │ Gate │      │ Live │
 └──────┘      └──────┘      └──────┘      └──────┘      └──────┘      └──────┘
  /spec          /plan          /build        /test         /review       /ship
```

---

## Commands

Slash commands that map to the development lifecycle. Each one activates the right skills automatically.

| What you're doing | Command | Key principle |
|-------------------|---------|---------------|
| Drive a bounded outcome to completion | `/accomplish` | Agree on the finish line |
| Define what to build | `/spec` | Spec before code |
| Plan how to build it | `/plan` | Small, atomic tasks |
| Build incrementally | `/build` | One slice at a time |
| Prove it works | `/test` | Tests are proof |
| Set the quality bar | `/constraints` | Decide it once, enforce it everywhere |
| Review before merge | `/review` | Improve code health |
| Audit web performance | `/webperf` | Measure before you optimize |
| Simplify the code | `/code-simplify` | Clarity over cleverness |
| Ship to production | `/ship` | Faster is safer |

Want fewer manual steps once the spec exists? **`/build auto`** generates the plan and implements every task in a single approved pass — you approve the plan once, then it runs autonomously. It removes the human stepping *between* tasks, not the verification: every task is still test-driven and committed individually, and it pauses on failures or risky steps.

Skills also activate automatically based on what you're doing — designing an API triggers `api-and-interface-design`, building UI triggers `frontend-ui-engineering`, and so on.

---

## Quick Start

**Fastest path — any agent, one command.** The open [skills CLI](https://github.com/vercel-labs/skills) installs into 70+ agents (Claude Code, Cursor, Codex, Copilot, Cline, and more):

```bash
npx skills add m0r6aN/agent-skills            # browse and select skills
npx skills add m0r6aN/agent-skills --list     # browse before installing
```

Or grab individual skills:

```bash
npx skills add m0r6aN/agent-skills --skill code-review-and-quality   # five-axis review before merge
npx skills add m0r6aN/agent-skills --skill interview-me              # requirements interrogation, one question at a time
npx skills add m0r6aN/agent-skills --skill test-driven-development   # red-green-refactor, enforced
```

> **Installing one skill?** A per-skill `npx` install copies only
> `skills/<name>/`, not the repo-level `references/` directory. The skill still
> works, but paths to supplementary shared checklists are unavailable. Use a
> whole-repo integration, clone the repository, or copy the needed checklist into
> a `references/` directory inside the installed skill. This portability gap is
> tracked in [#361](https://github.com/addyosmani/agent-skills/issues/361).

> **Working from a clone? Link the skills, don't copy them.**
>
> ```bash
> ln -s /path/to/agent-skills/skills/<name> ~/.claude/skills/<name>
> ```
>
> A copy is a fork the moment you make it: `git pull` does not reach it,
> `node scripts/validate-skills.js` cannot check it, and nothing warns you when
> it rots — an outdated skill looks exactly like a current one. A link is the
> checkout, so fixes land everywhere at once. The trade-off is that the clone
> has to stay where it is: move or delete it and the installed skill disappears
> with it.

Prefer a native integration? Pick your tool below.

<details>
<summary><b>Claude Code (recommended)</b></summary>

**Marketplace install:**

<!-- BEGIN GENERATED CLAUDE INSTALL -->
```bash
claude plugin marketplace add m0r6aN/agent-skills
claude plugin install agent-skills@m0r6an-agent-skills
claude plugin install foreman-line@m0r6an-agent-skills # optional
claude plugin install audit-suite@m0r6an-agent-skills # optional
```
<!-- END GENERATED CLAUDE INSTALL -->

**Local / development:**

```bash
git clone https://github.com/m0r6aN/agent-skills.git
claude --plugin-dir /path/to/agent-skills
```

</details>

<details>
<summary><b>Cursor</b></summary>

Put workflow skills under `.cursor/skills/` (sync from `agent-skills/skills/`) and short policies in `.cursor/rules/*.mdc` — do not paste full skills into rules. See [docs/cursor-setup.md](docs/cursor-setup.md).

</details>

<details>
<summary><b>Antigravity CLI</b></summary>

Install as a native plugin for skills and subagents. In affected Antigravity CLI releases, legacy command TOMLs are reported as converted but their wrapper commands are not discoverable; invoke the underlying namespaced skills directly. See [docs/antigravity-setup.md](docs/antigravity-setup.md#lifecycle-workflows-and-command-compatibility).

**Install from the repo:**

```bash
agy plugin install https://github.com/m0r6aN/agent-skills.git
```

**Install from a local clone:**

```bash
git clone https://github.com/m0r6aN/agent-skills.git
agy plugin install ./agent-skills
```

</details>

<details>
<summary><b>Gemini CLI</b></summary>

Install as native skills for auto-discovery, or add to `GEMINI.md` for persistent context. See [docs/gemini-cli-setup.md](docs/gemini-cli-setup.md).

**Install from the repo:**

```bash
gemini skills install https://github.com/m0r6aN/agent-skills.git --path skills
```

**Install from a local clone:**

```bash
gemini skills install ./agent-skills/skills/
```

</details>

<details>
<summary><b>Windsurf</b></summary>

Add skill contents to your Windsurf rules configuration. See [docs/windsurf-setup.md](docs/windsurf-setup.md).

</details>

<details>
<summary><b>OpenCode</b></summary>

Copy skills to `.opencode/skills/` (or `~/.config/opencode/skills/`), add a project-local `AGENTS.md`, and use the built-in `skill` tool for agent-driven execution. Optional slash commands can be added under `.opencode/commands/`.

See [docs/opencode-setup.md](docs/opencode-setup.md).

</details>

<details>
<summary><b>GitHub Copilot</b></summary>

Use agent definitions from `agents/` as Copilot personas and skill content in `.github/copilot-instructions.md`. See [docs/copilot-setup.md](docs/copilot-setup.md).

Using the standalone `copilot` CLI? Install it as a plugin — see [docs/copilot-cli-setup.md](docs/copilot-cli-setup.md).

</details>

<details>
  <summary><b>Kiro IDE & CLI </b></summary>
  Skills for Kiro reside under ".kiro/skills/" and can be stored under Project or Global level. Kiro also supports Agents.md. See Kiro docs at https://kiro.dev/docs/skills/
</details>

<details>
<summary><b>Codex</b></summary>

Install as a native Codex plugin (Codex CLI v0.122+):

<!-- BEGIN GENERATED CODEX INSTALL -->
```bash
codex plugin marketplace add m0r6aN/agent-skills
codex plugin add agent-skills@agent-skills
codex plugin add foreman-line@agent-skills # optional
```
<!-- END GENERATED CODEX INSTALL -->

The first command registers the marketplace; the second installs the plugin. Codex reads the root `skills/` directory directly through `.codex-plugin/plugin.json`. Once installed, invoke skills in chat using `@` (e.g., `@spec-driven-development`). See [docs/codex-setup.md](docs/codex-setup.md) for local installation and troubleshooting.

</details>

<details>
<summary><b>Command Code</b></summary>

Install natively with the built-in `cmd skills` command. Command Code clones the repo, discovers every `SKILL.md`, and installs into `.commandcode/skills/`:

```bash
cmd skills add m0r6aN/agent-skills            # pick skills to install (project)
cmd skills add m0r6aN/agent-skills --global   # install for all projects (~/.commandcode/skills/)
cmd skills add m0r6aN/agent-skills -s spec-driven-development  # install a specific skill
```

Installed skills show up in the TUI slash menu, e.g. `/spec-driven-development`. See [docs/commandcode-setup.md](docs/commandcode-setup.md).

</details>

<details>
<summary><b>Other Agents</b></summary>

Skills are plain Markdown - they work with any agent that accepts system prompts or instruction files. See [docs/getting-started.md](docs/getting-started.md).

</details>



---

## Adoption

Already installed? How you roll the pack out depends on your codebase. The **[Adoption Guide](docs/adoption-guide.md)** covers two paths: the full lifecycle from day one for a greenfield project, or an incremental, verification-first rollout for an established codebase.

---

## Skill catalog

<!-- BEGIN GENERATED CATALOG -->
### Agent Skills

Version 0.6.9 · 33 skills · Claude Code, Codex

| Skill | Use |
|---|---|
| [accomplish](skills/accomplish/SKILL.md) | Turn an uncertain outcome into a verifiable goal and run a bounded execution or monitoring loop. |
| [api-and-interface-design](skills/api-and-interface-design/SKILL.md) | Guides stable API and interface design. |
| [browser-testing-with-devtools](skills/browser-testing-with-devtools/SKILL.md) | Tests in real browsers via Chrome DevTools MCP. |
| [ci-cd-and-automation](skills/ci-cd-and-automation/SKILL.md) | Automates CI/CD pipeline setup. |
| [code-review-and-quality](skills/code-review-and-quality/SKILL.md) | Conducts multi-axis code review. |
| [code-simplification](skills/code-simplification/SKILL.md) | Simplifies code for clarity. |
| [constraint-driven-development](skills/constraint-driven-development/SKILL.md) | Establishes a project's quality bar as a written contract and stops agents quietly lowering it. |
| [context-engineering](skills/context-engineering/SKILL.md) | Optimizes agent context setup. |
| [debugging-and-error-recovery](skills/debugging-and-error-recovery/SKILL.md) | Guides systematic root-cause debugging. |
| [deprecation-and-migration](skills/deprecation-and-migration/SKILL.md) | Manages deprecation and migration. |
| [documentation-and-adrs](skills/documentation-and-adrs/SKILL.md) | Owns architecture decision records (ADRs), documenting decisions, alternatives, and rationale. |
| [doubt-driven-development](skills/doubt-driven-development/SKILL.md) | Challenges consequential assumptions and disputed plans through an independent review. |
| [frontend-ui-engineering](skills/frontend-ui-engineering/SKILL.md) | Builds production-quality, accessible, responsive user-facing UIs. |
| [get-app-specs](skills/get-app-specs/SKILL.md) | Extract a canonical application specification from a codebase — features, business rules, requirements, domain canon, and dependencies — each evidence-backed, confidence-labeled, and liveness-checked (does this code actually get triggered?), with open questions surfaced. |
| [git-workflow-and-versioning](skills/git-workflow-and-versioning/SKILL.md) | Make atomic commits, stage one logical change, and split mixed diffs into reviewable commits. |
| [go-live-readiness](skills/go-live-readiness/SKILL.md) | Orchestrates a complete go-live readiness assessment for an existing system by sequencing initiative-coordination as the control plane, invoking security-review for security-sensitive surfaces, and dispatching parcel-driven-development only for remediation work surfaced by failed gates or scenarios. |
| [idea-refine](skills/idea-refine/SKILL.md) | Refines raw ideas into sharp, actionable concepts through structured divergent and convergent thinking. |
| [incremental-implementation](skills/incremental-implementation/SKILL.md) | Executes the next approved task from an existing plan and implements multi-file features as thin, independently verifiable slices, including feature-flagged rollouts. |
| [initiative-coordination](skills/initiative-coordination/SKILL.md) | Coordinates multi-agent, multi-session, multi-project initiatives across repositories, services, applications, environments, integration boundaries, release gates, and persisted operational state. |
| [interview-me](skills/interview-me/SKILL.md) | Extracts what the user actually wants instead of what they think they should want. |
| [lumber-jack](skills/lumber-jack/SKILL.md) | Inventories Git worktrees and local branches, classifying stale links, dirty worktrees and unpushed commits. |
| [melt-faces](skills/melt-faces/SKILL.md) | Product experience review |
| [modernize](skills/modernize/SKILL.md) | Contract-first modernization workflow for rebuilding legacy systems with provable behavioral equivalence. |
| [observability-and-instrumentation](skills/observability-and-instrumentation/SKILL.md) | Instruments code so production behavior is visible and diagnosable. |
| [performance-optimization](skills/performance-optimization/SKILL.md) | Optimizes application performance across frontend, backend, queries, and databases. |
| [planning-and-task-breakdown](skills/planning-and-task-breakdown/SKILL.md) | Breaks work into ordered tasks. |
| [security-and-hardening](skills/security-and-hardening/SKILL.md) | Build-time secure-coding guardrails. |
| [security-review](skills/security-review/SKILL.md) | Perform a defensive technical security review of code, configs, containers, IaC, live services, or agentic AI systems. |
| [shipping-and-launch](skills/shipping-and-launch/SKILL.md) | Prepares production launches. |
| [source-driven-development](skills/source-driven-development/SKILL.md) | Grounds every implementation decision in official documentation. |
| [spec-driven-development](skills/spec-driven-development/SKILL.md) | Creates specs before coding. |
| [test-driven-development](skills/test-driven-development/SKILL.md) | Drives development with tests. |
| [using-agent-skills](skills/using-agent-skills/SKILL.md) | Discovers and invokes agent skills. |

### Foreman Line (optional)

Version 0.2.1 · 4 skills · Claude Code, Codex

| Skill | Use |
|---|---|
| [ai-council](plugins/foreman-line/skills/ai-council/SKILL.md) | Convene an independent multi-model council of dispatched Pi-session seats to audit, review, or judge something, then synthesize their verdicts into an actionable directive. |
| [foreman-shaping](plugins/foreman-line/skills/foreman-shaping/SKILL.md) | Run a Foreman Line Stage A shaping session - turn a raw idea into linted parcel spec drafts plus a schema-valid ShapingResult handed forward to W1-P2. |
| [goal](plugins/foreman-line/skills/goal/SKILL.md) | Become the long-running Coordinator for a development goal - carry a concept from ideation with the developer through a ratified plan, plan-level adversarial review, and the full parcel loop (builders, adversarial reviews, merges) until the goal's exit criterion is met. |
| [parcel-driven-development](plugins/foreman-line/skills/parcel-driven-development/SKILL.md) | Reusable methodology for coordinating multi-agent, multi-session, and multi-project development through contract-first parcels, initiative-level coordination, persisted state, integration readiness, and release gate discipline. |

### Audit Suite (optional)

Version 1.2.0 · 5 skills · Claude Code

| Skill | Use |
|---|---|
| [audit-conductor](plugins/audit-suite/skills/audit-conductor/SKILL.md) | Orchestrates a complete security and compliance audit by first profiling the organization, application, industry, and data types, then determining exactly which frameworks apply and dispatching the security-audit and compliance-audit skills in the right order. |
| [compliance-audit](plugins/audit-suite/skills/compliance-audit/SKILL.md) | Map an organization or system's posture to named compliance frameworks and attestations — SOC 2, FedRAMP, CMMC, HIPAA/HITRUST, PCI DSS, ISO 27001/27701, NIST 800-53/171, GDPR/CCPA, CSA CCM, ISO 42001 — producing per-framework gap analysis, control matrices, and audit-readiness assessments. |
| [jira-integration](plugins/audit-suite/skills/jira-integration/SKILL.md) | Create or update Jira issues from structured work items — a remediation plan, audit findings, review action items, or any task list — mapping phases to epics and items to issues with priority, labels, links, and traceable ids, always previewing the full batch before anything is created, and never duplicating issues on re-run. |
| [remediation-plan](plugins/audit-suite/skills/remediation-plan/SKILL.md) | Turn security/compliance findings, audit results, or any issue backlog into an optimized, phased remediation plan — sequenced by risk reduction per unit effort, dependency order, fix batching (shared root causes), and obligation deadlines, with effort estimates and the findings each item closes. |
| [security-audit](plugins/audit-suite/skills/security-audit/SKILL.md) | Find vulnerabilities and produce Audit Suite technical findings with pinned module versions, provenance, ownership and risk fields. |
<!-- END GENERATED CATALOG -->

## Agent Personas

Pre-configured specialist personas for targeted reviews:

| Agent | Role | Perspective |
|-------|------|-------------|
| [code-reviewer](agents/code-reviewer.md) | Senior Staff Engineer | Five-axis code review with "would a staff engineer approve this?" standard |
| [test-engineer](agents/test-engineer.md) | QA Specialist | Test strategy, coverage analysis, and the Prove-It pattern |
| [security-auditor](agents/security-auditor.md) | Security Engineer | Vulnerability detection, threat modeling, OWASP assessment |
| [web-performance-auditor](agents/web-performance-auditor.md) | Web Performance Engineer | Core Web Vitals audit with Quick/Deep modes and a metric-honesty rule; run it via `/webperf` |

See [docs/agents.md](docs/agents.md) for the decision matrix, orchestration rules, and how personas compose with skills and slash commands.

---

## Reference Checklists

Quick-reference material that skills pull in when needed:

| Reference | Covers |
|-----------|--------|
| [definition-of-done.md](references/definition-of-done.md) | Project-wide standing bar every change clears, contrasted with per-task acceptance criteria |
| [testing-patterns.md](references/testing-patterns.md) | Test structure, naming, mocking, React/API/E2E examples, anti-patterns (JavaScript/TypeScript) |
| [security-checklist.md](references/security-checklist.md) | Pre-commit checks, auth, input validation, headers, CORS, OWASP Top 10 |
| [performance-checklist.md](references/performance-checklist.md) | Core Web Vitals targets, frontend/backend checklists, measurement commands |
| [accessibility-checklist.md](references/accessibility-checklist.md) | Keyboard nav, screen readers, visual design, ARIA, testing tools |
| [observability-checklist.md](references/observability-checklist.md) | On-call questions, structured logging, RED/USE metrics, tracing, symptom-based alerting, pre-launch gate |
| [orchestration-patterns.md](references/orchestration-patterns.md) | Endorsed multi-persona orchestration patterns, anti-patterns, and the "personas don't invoke personas" rule |

---

## How Skills Work

Every skill follows a consistent anatomy:

```
┌─────────────────────────────────────────────────┐
│  SKILL.md                                       │
│                                                 │
│  ┌─ Frontmatter ─────────────────────────────┐  │
│  │ name: lowercase-hyphen-name               │  │
│  │ description: Guides agents through [task].│  │
│  │              Use when…                    │  │
│  └───────────────────────────────────────────┘  │                                                                                                
│  Overview         → What this skill does        │
│  When to Use      → Triggering conditions       │
│  Process          → Step-by-step workflow       │
│  Rationalizations → Excuses + rebuttals         │
│  Red Flags        → Signs something's wrong     │
│  Verification     → Evidence requirements       │
└─────────────────────────────────────────────────┘
```

**Key design choices:**

- **Process, not prose.** Skills are workflows agents follow, not reference docs they read. Each has steps, checkpoints, and exit criteria.
- **Anti-rationalization.** Every skill includes a table of common excuses agents use to skip steps (e.g., "I'll add tests later") with documented counter-arguments.
- **Verification is non-negotiable.** Every skill ends with evidence requirements - tests passing, build output, runtime data. "Seems right" is never sufficient.
- **Progressive disclosure.** The `SKILL.md` is the entry point. Supporting references load only when needed, keeping token usage minimal.

---

## Project Structure

```
agent-skills/
├── skills/                            # core plugin skills
│   ├── interview-me/                  #   Define
│   ├── idea-refine/                   #   Define
│   ├── spec-driven-development/       #   Define
│   ├── constraint-driven-development/ #   Define
│   ├── planning-and-task-breakdown/   #   Plan
│   ├── incremental-implementation/    #   Build
│   ├── context-engineering/           #   Build
│   ├── source-driven-development/     #   Build
│   ├── doubt-driven-development/      #   Build
│   ├── frontend-ui-engineering/       #   Build
│   ├── test-driven-development/       #   Build
│   ├── api-and-interface-design/      #   Build
│   ├── browser-testing-with-devtools/ #   Verify
│   ├── debugging-and-error-recovery/  #   Verify
│   ├── code-review-and-quality/       #   Review
│   ├── code-simplification/           #   Review
│   ├── security-and-hardening/        #   Review
│   ├── performance-optimization/      #   Review
│   ├── melt-faces/                    #   Review
│   ├── git-workflow-and-versioning/   #   Ship
│   ├── lumber-jack/                   #   Ship
│   ├── ci-cd-and-automation/          #   Ship
│   ├── deprecation-and-migration/     #   Ship
│   ├── documentation-and-adrs/        #   Ship
│   ├── observability-and-instrumentation/ # Ship
│   ├── shipping-and-launch/           #   Ship
│   └── using-agent-skills/            #   Meta: how to use this pack
├── agents/                            # 4 specialist personas
├── references/                        # 7 supplementary checklists
├── hooks/                             # Session lifecycle hooks
├── .claude/commands/                  # 8 slash commands (Claude Code)
├── .gemini/commands/                  # 8 slash commands (Gemini CLI)
├── commands/                          # 8 slash commands (Antigravity CLI)
├── plugin.json                        # Antigravity plugin manifest
└── docs/                              # Setup guides per tool
```

---

## Why Agent Skills?

AI coding agents default to the shortest path - which often means skipping specs, tests, security reviews, and the practices that make software reliable. Agent Skills gives agents structured workflows that enforce the same discipline senior engineers bring to production code.

Each skill encodes hard-won engineering judgment: *when* to write a spec, *what* to test, *how* to review, and *when* to ship. These aren't generic prompts - they're the kind of opinionated, process-driven workflows that separate production-quality work from prototype-quality work.

Skills bake in best practices from Google's engineering culture — including concepts from [Software Engineering at Google](https://abseil.io/resources/swe-book) and Google's [engineering practices guide](https://google.github.io/eng-practices/). You'll find Hyrum's Law in API design, the Beyonce Rule and test pyramid in testing, change sizing and review speed norms in code review, Chesterton's Fence in simplification, trunk-based development in git workflow, Shift Left and feature flags in CI/CD, and a dedicated deprecation skill treating code as a liability. These aren't abstract principles — they're embedded directly into the step-by-step workflows agents follow.

---

## How it compares

Wondering how this stacks up against [Superpowers](https://github.com/obra/superpowers) or [Matt Pocock's skills](https://github.com/mattpocock/skills)? See **[docs/comparison.md](docs/comparison.md)** for an honest, side-by-side look at how the three are shaped differently and when to reach for each — including a link to a controlled [head-to-head experiment](https://www.linkedin.com/pulse/superpowers-vs-agent-skills-faster-shipping-safer-reasoning-om-mishra-dzakf/).

---

## Contributing

Skills should be **specific** (actionable steps, not vague advice), **verifiable** (clear exit criteria with evidence requirements), **battle-tested** (based on real workflows), and **minimal** (only what's needed to guide the agent).

See [docs/skill-anatomy.md](docs/skill-anatomy.md) for the format specification and [CONTRIBUTING.md](CONTRIBUTING.md) for guidelines.

---

## Team

agent-skills is built and maintained by:

| | Name | GitHub | Role |
|---|------|--------|------|
| <img src="https://github.com/addyosmani.png?size=120" width="60" height="60" alt="Addy Osmani"> | **Addy Osmani** | [@addyosmani](https://github.com/addyosmani) | Creator |
| <img src="https://github.com/federicobartoli.png?size=120" width="60" height="60" alt="Federico Bartoli"> | **Federico Bartoli** | [@federicobartoli](https://github.com/federicobartoli) | Collaborator |
| <img src="https://github.com/nucliweb.png?size=120" width="60" height="60" alt="Joan León"> | **Joan León** | [@nucliweb](https://github.com/nucliweb) | Collaborator |

---

## License

MIT - use these skills in your projects, teams, and tools.
