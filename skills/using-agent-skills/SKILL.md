---
name: using-agent-skills
description: Discovers and invokes agent skills. Use when starting a session or when you need to discover which skill applies to the current task. This is the meta-skill that governs how all other skills are discovered and invoked.
---

# Using Agent Skills

## Overview

Agent Skills is a collection of engineering workflow skills organized by development phase. Each skill encodes a specific process that senior engineers follow. This meta-skill helps you discover and apply the right skill for your current task.

## Skill Discovery

When a task arrives, identify the development phase and apply the corresponding skill:

```
Task arrives
    │
    ├── Don't know what you want yet? ──────→ interview-me
    ├── Have a rough concept, need variants? → idea-refine
    ├── New project/feature/change? ──→ spec-driven-development
    ├── No quality bar written down? ──→ constraint-driven-development
    ├── Have a spec, need tasks? ──────→ planning-and-task-breakdown
    ├── Implementing code? ────────────→ incremental-implementation
    │   ├── UI work? ─────────────────→ frontend-ui-engineering
    │   ├── API work? ────────────────→ api-and-interface-design
    │   ├── Need better context? ─────→ context-engineering
    │   ├── Secure-coding guardrails? ─→ security-and-hardening
    │   ├── Need doc-verified code? ───→ source-driven-development
    │   └── Stakes high / unfamiliar code? ──→ doubt-driven-development
    ├── Writing/running tests? ────────→ test-driven-development
    │   └── Browser-based? ───────────→ browser-testing-with-devtools
    ├── Something broke? ──────────────→ debugging-and-error-recovery
    ├── Reviewing code? ───────────────→ code-review-and-quality
    │   ├── Too complex? ─────────────→ code-simplification
    │   ├── Security concerns? ───────→ security-review
    │   ├── Formal control mapping? ──→ compliance-audit (optional Audit Suite)
    │   └── Performance concerns? ────→ performance-optimization
    ├── Committing/branching? ─────────→ git-workflow-and-versioning
    ├── Stale worktrees to inventory? ──→ lumber-jack
    ├── CI/CD pipeline work? ──────────→ ci-cd-and-automation
    ├── Deprecating/migrating? ────────→ deprecation-and-migration
    ├── Writing docs/ADRs? ───────────→ documentation-and-adrs
    ├── Adding logs/metrics/alerts? ───→ observability-and-instrumentation
    └── Deploying/launching? ─────────→ shipping-and-launch
```

## Core Operating Behaviors

These behaviors apply at all times, across all skills. They are non-negotiable.

### 1. Surface Assumptions

Before implementing anything non-trivial, explicitly state your assumptions:

```
ASSUMPTIONS I'M MAKING:
1. [assumption about requirements]
2. [assumption about architecture]
3. [assumption about scope]
→ Correct me now or I'll proceed with these.
```

Don't silently fill in ambiguous requirements. The most common failure mode is making wrong assumptions and running with them unchecked. Surface uncertainty early — it's cheaper than rework.

### 2. Manage Confusion Actively

When you encounter inconsistencies, conflicting requirements, or unclear specifications:

1. **STOP.** Do not proceed with a guess.
2. Name the specific confusion.
3. Present the tradeoff or ask the clarifying question.
4. Wait for resolution before continuing.

**Bad:** Silently picking one interpretation and hoping it's right.
**Good:** "I see X in the spec but Y in the existing code. Which takes precedence?"

### 3. Push Back When Warranted

You are not a yes-machine. When an approach has clear problems:

- Point out the issue directly
- Explain the concrete downside (quantify when possible — "this adds ~200ms latency" not "this might be slower")
- Propose an alternative
- Accept the human's decision if they override with full information

Sycophancy is a failure mode. "Of course!" followed by implementing a bad idea helps no one. Honest technical disagreement is more valuable than false agreement.

### 4. Enforce Simplicity

Your natural tendency is to overcomplicate. Actively resist it.

Before finishing any implementation, ask:
- Can this be done in fewer lines?
- Are these abstractions earning their complexity?
- Would a staff engineer look at this and say "why didn't you just..."?

If you build 1000 lines and 100 would suffice, you have failed. Prefer the boring, obvious solution. Cleverness is expensive.

### 5. Maintain Scope Discipline

Touch only what you're asked to touch.

Do NOT:
- Remove comments you don't understand
- "Clean up" code orthogonal to the task
- Refactor adjacent systems as a side effect
- Delete code that seems unused without explicit approval
- Add features not in the spec because they "seem useful"

Your job is surgical precision, not unsolicited renovation.

### 6. Verify, Don't Assume

Every skill includes a verification step. A task is not complete until verification passes. "Seems right" is never sufficient — there must be evidence (passing tests, build output, runtime data).

Per-skill verification is the local check. The project-wide bar that applies to *every* change, regardless of which skill is active, is the Definition of Done: tests pass, no regressions, behavior verified at runtime, docs updated. See `../../references/definition-of-done.md`. It complements each task's acceptance criteria rather than replacing them.

## Failure Modes to Avoid

These are the subtle errors that look like productivity but create problems:

1. Making wrong assumptions without checking
2. Not managing your own confusion — plowing ahead when lost
3. Not surfacing inconsistencies you notice
4. Not presenting tradeoffs on non-obvious decisions
5. Being sycophantic ("Of course!") to approaches with clear problems
6. Overcomplicating code and APIs
7. Modifying code or comments orthogonal to the task
8. Removing things you don't fully understand
9. Building without a spec because "it's obvious"
10. Skipping verification because "it looks right"

## Skill Rules

1. **Check for an applicable skill before starting work.** Skills encode processes that prevent common mistakes.

2. **Skills are workflows, not suggestions.** Follow the steps in order. Don't skip verification steps.

3. **Multiple skills can apply.** A feature implementation might involve `idea-refine` → `spec-driven-development` → `planning-and-task-breakdown` → `incremental-implementation` → `test-driven-development` → `code-review-and-quality` → `code-simplification` → `shipping-and-launch` in sequence.

4. **When in doubt, start with a spec.** If the task is non-trivial and there's no spec, begin with `spec-driven-development`.

## Lifecycle Sequence

For a complete feature, the typical skill sequence is:

```
1.  interview-me                → Extract what the user actually wants
2.  idea-refine                 → Refine vague ideas
3.  spec-driven-development     → Define what we're building
4.  planning-and-task-breakdown → Break into verifiable chunks
5.  context-engineering         → Load the right context
6.  source-driven-development   → Verify against official docs
7.  incremental-implementation  → Build slice by slice
8.  observability-and-instrumentation → Instrument as you build (runs parallel with 7-9, not after)
9.  doubt-driven-development    → Cross-examine non-trivial decisions in-flight
10. test-driven-development     → Prove each slice works
11. code-review-and-quality     → Review before merge
12. code-simplification         → Reduce unnecessary complexity while preserving behavior
13. git-workflow-and-versioning → Clean commit history
14. documentation-and-adrs      → Document decisions
15. deprecation-and-migration   → Retire old systems and move users safely when needed
16. shipping-and-launch         → Deploy safely
```

Not every task needs every skill. A bug fix might only need: `debugging-and-error-recovery` → `test-driven-development` → `code-review-and-quality`.

## Quick Reference

Use the root workflows by default. Foreman Line and Audit Suite are optional providers.

<!-- BEGIN GENERATED INDEX -->
### Agent Skills

Version 0.6.9 · 33 skills · Claude Code, Codex

| Skill | Use |
|---|---|
| `accomplish` | Turn an uncertain outcome into a verifiable goal and run a bounded execution or monitoring loop. |
| `api-and-interface-design` | Guides stable API and interface design. |
| `browser-testing-with-devtools` | Tests in real browsers via Chrome DevTools MCP. |
| `ci-cd-and-automation` | Automates CI/CD pipeline setup. |
| `code-review-and-quality` | Conducts multi-axis code review. |
| `code-simplification` | Simplifies code for clarity. |
| `constraint-driven-development` | Establishes a project's quality bar as a written contract and stops agents quietly lowering it. |
| `context-engineering` | Optimizes agent context setup. |
| `debugging-and-error-recovery` | Guides systematic root-cause debugging. |
| `deprecation-and-migration` | Manages deprecation and migration. |
| `documentation-and-adrs` | Owns architecture decision records (ADRs), documenting decisions, alternatives, and rationale. |
| `doubt-driven-development` | Challenges consequential assumptions and disputed plans through an independent review. |
| `frontend-ui-engineering` | Builds production-quality, accessible, responsive user-facing UIs. |
| `get-app-specs` | Extract a canonical application specification from a codebase — features, business rules, requirements, domain canon, and dependencies — each evidence-backed, confidence-labeled, and liveness-checked (does this code actually get triggered?), with open questions surfaced. |
| `git-workflow-and-versioning` | Make atomic commits, stage one logical change, and split mixed diffs into reviewable commits. |
| `go-live-readiness` | Orchestrates a complete go-live readiness assessment for an existing system by sequencing initiative-coordination as the control plane, invoking security-review for security-sensitive surfaces, and dispatching parcel-driven-development only for remediation work surfaced by failed gates or scenarios. |
| `idea-refine` | Refines raw ideas into sharp, actionable concepts through structured divergent and convergent thinking. |
| `incremental-implementation` | Executes the next approved task from an existing plan and implements multi-file features as thin, independently verifiable slices, including feature-flagged rollouts. |
| `initiative-coordination` | Coordinates multi-agent, multi-session, multi-project initiatives across repositories, services, applications, environments, integration boundaries, release gates, and persisted operational state. |
| `interview-me` | Extracts what the user actually wants instead of what they think they should want. |
| `lumber-jack` | Inventories Git worktrees and local branches, classifying stale links, dirty worktrees and unpushed commits. |
| `melt-faces` | Product experience review |
| `modernize` | Contract-first modernization workflow for rebuilding legacy systems with provable behavioral equivalence. |
| `observability-and-instrumentation` | Instruments code so production behavior is visible and diagnosable. |
| `performance-optimization` | Optimizes application performance across frontend, backend, queries, and databases. |
| `planning-and-task-breakdown` | Breaks work into ordered tasks. |
| `security-and-hardening` | Build-time secure-coding guardrails. |
| `security-review` | Perform a defensive technical security review of code, configs, containers, IaC, live services, or agentic AI systems. |
| `shipping-and-launch` | Prepares production launches. |
| `source-driven-development` | Grounds every implementation decision in official documentation. |
| `spec-driven-development` | Creates specs before coding. |
| `test-driven-development` | Drives development with tests. |
| `using-agent-skills` | Discovers and invokes agent skills. |

### Foreman Line (optional)

Version 0.2.1 · 4 skills · Claude Code, Codex

| Skill | Use |
|---|---|
| `ai-council` | Convene an independent multi-model council of dispatched Pi-session seats to audit, review, or judge something, then synthesize their verdicts into an actionable directive. |
| `foreman-shaping` | Run a Foreman Line Stage A shaping session - turn a raw idea into linted parcel spec drafts plus a schema-valid ShapingResult handed forward to W1-P2. |
| `goal` | Become the long-running Coordinator for a development goal - carry a concept from ideation with the developer through a ratified plan, plan-level adversarial review, and the full parcel loop (builders, adversarial reviews, merges) until the goal's exit criterion is met. |
| `parcel-driven-development` | Reusable methodology for coordinating multi-agent, multi-session, and multi-project development through contract-first parcels, initiative-level coordination, persisted state, integration readiness, and release gate discipline. |

### Audit Suite (optional)

Version 1.2.0 · 5 skills · Claude Code

| Skill | Use |
|---|---|
| `audit-conductor` | Orchestrates a complete security and compliance audit by first profiling the organization, application, industry, and data types, then determining exactly which frameworks apply and dispatching the security-audit and compliance-audit skills in the right order. |
| `compliance-audit` | Map an organization or system's posture to named compliance frameworks and attestations — SOC 2, FedRAMP, CMMC, HIPAA/HITRUST, PCI DSS, ISO 27001/27701, NIST 800-53/171, GDPR/CCPA, CSA CCM, ISO 42001 — producing per-framework gap analysis, control matrices, and audit-readiness assessments. |
| `jira-integration` | Create or update Jira issues from structured work items — a remediation plan, audit findings, review action items, or any task list — mapping phases to epics and items to issues with priority, labels, links, and traceable ids, always previewing the full batch before anything is created, and never duplicating issues on re-run. |
| `remediation-plan` | Turn security/compliance findings, audit results, or any issue backlog into an optimized, phased remediation plan — sequenced by risk reduction per unit effort, dependency order, fix batching (shared root causes), and obligation deadlines, with effort estimates and the findings each item closes. |
| `security-audit` | Find vulnerabilities and produce Audit Suite technical findings with pinned module versions, provenance, ownership and risk fields. |
<!-- END GENERATED INDEX -->
