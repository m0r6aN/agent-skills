---
name: parcel-driven-development
description: Execute repo-local development parcels through stable contracts, isolated worktrees, dispatch, verification and closure. Use for parallel implementation parcels or when a feature needs independently reviewable slices and serialized integration.
---

> **Pantheon:** Apply the complete [current OM-PAN-001 mandate](../../docs/standing-mandates/OM-PAN-001.md#current-authority-and-delegated-decisions) (EX14/DA001/D007) to every affected step. Its exact authority, conditional financial activation and evidence gates govern; generic rules below remain unchanged for other goals.

# Parcel-Driven Development Skill

Use isolated, independently reviewable parcels to build against stable contracts and produce verification evidence.


## Core Principle

> Prefer contract-first, parcel-sized development. Agents produce isolated, testable parts against stable interfaces. Coordination happens through contracts, initiative state, dependency graphs, integration surfaces, verification evidence, and merge discipline, not through agents negotiating with each other.

The parcel coordinator owns repo-local contracts, dependencies, isolation, verification and integration. Initiative Coordination owns cross-repository state and release decisions. Agents master their assigned contract, verify only permitted work and hand it off. **Read and enforce [The Hard Rules](#the-hard-rules), all applicable phases and [Review Workflow](#review-workflow) before dispatch or implementation.**


## Mental Model

Unit tests prove parts; integration scenarios prove boundaries; release gates prove readiness; evidence artifacts prove claims. Use the [coordination contract](references/coordination-contract.md) for cross-repository decisions.


## When to Use This Skill

Use this skill when:

- A feature is too large for one agent to ship end-to-end without making product decisions
- Multiple concurrent agent sessions are needed to hit a timeline
- Work spans multiple files, components, services, applications, or repositories
- The reviewer is the bottleneck and parcel reviews are faster than feature reviews
- The product surface will be evaluated by external stakeholders
- The work crosses integration boundaries such as API, auth, tenant, receipt, deployment, or public proof surfaces
- You need resumable coordination across multiple agent sessions
- You need durable initiative state instead of relying on chat history
- You need integration readiness, release candidate readiness, UAT readiness, or security gate tracking

Do NOT use this skill when:

- The work is a single bug fix or surgical change
- The feature is small enough that one agent can safely ship it end-to-end
- Contracts would be over-engineering for the scope
- The work has no meaningful integration, review, or release coordination risk

## Modes

Use Repo-Local Parcel Mode by default and perform discovery through verification for the repository. When a parcel belongs to a multi-project initiative, read the [coordination contract](references/coordination-contract.md), use the coordinator’s existing track and gate records, and return parcel evidence by ID. When the optional `initiative-coordination` skill is available, use its workflow for initiative ownership.

## Vocabulary

### Initiative

A named effort that spans one or more projects, repositories, services, environments, or stakeholder-facing outcomes.

Example:

```text
Keon RC Integration Readiness
```

### Project Track

The slice of an initiative owned by one repo, service, app, deployment unit, or documentation/evidence area.

Examples:

```text
keon-systems-web
Keon.MCPGateway
Keon.Runtime
Keon.Cortex
Keon.Collective
Keon.Control
Deployment / Azure
Proof artifacts / docs
```

### Integration Surface

A contract boundary between two or more tracks.

Examples:

```text
Public web proof page -> MCP Gateway live check
MCP Gateway -> Runtime governed execution
Runtime -> Cortex receipt write
Collective -> GovernedIntentHandoff
Control -> tenant/environment provisioning
```

### Parcel

One atomic unit of agent work inside a project track. A parcel has its own branch, worktree, spec, verification command, and acceptance criteria.

### Integration Parcel

A parcel focused on proving or hardening behavior across project boundaries. It may add tests, harnesses, fixtures, config, scripts, or documentation, but should not casually implement unrelated features.

### Release Gate

A checkable readiness condition that must pass before promotion, public launch, UAT, or production exposure.

### Evidence Artifact

A durable proof object such as a test report, receipt, manifest, screenshot, trace, verifier output, static fixture, deployment URL, PR link, or command transcript.

## The Hard Rules

These are not guidelines. They are enforceable boundaries.

1. **Contracts before parallel implementation.** Types, fixtures, examples, and minimal tests land before parallel work forks.
2. **One parcel, one branch, one worktree.** No agent works in a shared directory. No branch contains multiple parcels.
3. **Parcels must be independently reviewable.** If a reviewer needs three other parcels to evaluate this one, the parcel is too big or has hidden dependencies.
4. **Specs must name allowed files.** Every parcel spec lists files the agent may touch. Files outside that list are forbidden.
5. **Shared integration files are serialized.** Route registries, index/barrel exports, app shells, lockfiles, environment config, deployment manifests, and other shared files cannot be touched by parallel parcels unless explicitly sequenced.
6. **Rebase from the base branch before PR.** Every parcel rebases onto current base branch immediately before opening or updating its PR.
7. **Tests or manual verification required per parcel.** Every parcel spec lists how to verify it works. Agents complete verification before declaring done.
8. **Agents stop on missing product decisions.** If implementation requires a product call not present in the spec, the agent halts and reports the decision needed.
9. **No silent public contract changes.** If a parcel needs to change an approved contract, it stops and requests an amendment.
10. **No secrets, PII, payload dumps, or unsafe logs.** Standard safety floor applies to every parcel regardless of scope.
11. **Integration surfaces must have scenarios.** A boundary is not ready until positive, negative, and failure-mode scenarios are defined and tracked.
12. **Security gates block release.** If a surface requires security review, release cannot proceed until required security evidence exists.
13. **Persistent state beats chat memory.** Multi-session or multi-project coordination must store durable initiative state outside the conversation.
14. **A scenario is environment-specific.** A scenario is not simply "passing." It is passing in a specific environment against a specific build, config, and deployment.
15. **Evidence beats claims.** Public, stakeholder, UAT, or release claims must be backed by evidence artifacts.

## Time, Calendars, and the Two Clocks

This methodology runs on two clocks. Conflating them produces bad plans.

### Calendar time belongs to coordination gates

Humans, reviewers, UAT windows, security scans, stakeholder ceremonies, and deployments move on human time.

Calendar-bound concepts:

- Wave
- Milestone
- Release candidate
- UAT window
- Security review window
- Stakeholder review
- Deployment window

These exist in calendar days and weeks because the humans and processes attached to them do.

### Execution time belongs to parcels

Agent execution units measure work done, not days spent.

Execution-bound concepts:

- Parcel
- Batch
- Merge queue
- Verification pass
- Integration scenario run
- Release gate check

Suggested targets:

- **Agent implementation target:** 20 to 90 minutes for code changes and local verification
- **Parcel lifecycle target:** 2 to 4 hours wall-clock including context load, review, rebase, PR cleanup, and merge
- **Integration parcel lifecycle target:** long enough to produce trustworthy evidence, not long enough to become a hidden feature build
- **Wave target:** complete when the dependency graph clears and exit criteria pass

A wave is done when its exit criteria are checkable as true, not when a duration expires.

## Phase -1: Repo and Project Discovery

Before writing strategy or parcels, the coordinator inspects the target repo or project set to ground the methodology in real constraints.

Mandatory discovery items per repo:

- **Agent instructions:** `AGENTS.md`, `CLAUDE.md`, `.cursor/rules`, `.windsurfrules`, or repo-specific agent operating instructions
- **Build and test commands:** `package.json`, `Makefile`, CI workflows, test scripts, lint scripts, typecheck commands, build commands
- **Base branch:** default integration branch such as `main`, `develop`, `master`, or release branch
- **Existing patterns:** components, hooks, routing, state management, telemetry, error handling, tests, contracts, fixtures
- **Git state:** clean working tree, uncommitted changes, long-lived branches, existing worktrees
- **Branch naming conventions:** `feat/*`, `claude/*`, `codex/*`, ticket prefixes, or repo conventions
- **Serialization-point files:** barrel exports, route registries, app shells, lockfiles, environment config, shared manifests, deployment files
- **Existing skills/guidelines:** design systems, security rules, test standards, proof rules, copy rules, domain doctrine
- **Deployment posture:** local only, staging, production, static hosting, container app, internal ingress, public ingress
- **Data and auth posture:** tenant boundaries, credentials, secrets, role boundaries, token handling, test data classification

Output is a **Repo Constraints** section attached to the initiative or strategy doc.

For initiative work, deliver the repository’s constraints with the track ID.

## Phase 0: Initiative Strategy

The coordinator writes a strategy document separate from any PR plan.

It establishes:

- Initiative name and purpose
- Feature or platform surface
- Why it matters
- What is strong today and must be preserved
- What is broken, missing, risky, or unproven
- Project tracks
- Integration surfaces
- Wave structure with exit criteria
- Release gates
- Security gates
- What ready means
- What evidence is required

Recommended path:

```text
docs/INITIATIVES/<initiative-id>/STRATEGY.md
```

For repo-local work, this may stay inside the repo.

For multi-project work, this should live in the coordinator workspace or the primary orchestration repo.

## Phase 1: Contracts PR

A single PR introduces the type definitions, fixtures, examples, and minimal tests for every contract the parallel work will build against.

Critical principles:

- **Types alone are not enough.** Include realistic fixtures and examples.
- **JSDoc on non-obvious fields.** Every field where reasonable people could disagree gets a canonical explanation.
- **Fixture tests.** A test should assert that fixtures satisfy the contract.
- **Runtime validation only when consistent with the repo.** Do not introduce zod, io-ts, or new validation frameworks as a side effect unless approved.
- **No UI wiring.** Contracts ship without broad consumers.
- **No silent cross-project contract drift.** If a contract is consumed across projects, the owner and version must be explicit.

For initiative work, apply the named cross-project contract versions. Relevant contract types include:

- Internal TypeScript/C# contracts
- API request/response contracts
- Fixture schema
- Receipt schema
- Evidence artifact schema
- Event/telemetry schema
- Environment config shape
- Error/refusal/denial shape

## Phase 2: Thin Vertical Spike

After contracts merge, build one small end-to-end consumer to validate the abstraction before scaling out.

Examples:

- One proof page live-check call from web to gateway
- One gateway denial path into runtime
- One runtime receipt write into Cortex
- One Collective handoff produced without execution
- One Control provisioning status round trip

If the spike reveals bad abstractions, fix the contracts before dispatching parallel work.

The cost of fixing a contract before five agents build against it is one PR.

The cost after is five PRs plus a contract amendment and rebase mess. That is how gremlins get a company badge.

## Phase 3: Parallel Parcel Dispatch

Dispatch parallel waves in dependency order. **Read and enforce [The Hard Rules](#the-hard-rules), [Branch and Worktree Hygiene](#branch-and-worktree-hygiene), [Parcel Spec Template](#parcel-spec-template) and [Session Handoff](#session-handoff)** for each parcel: these complete canonical sections govern its worktree, branch/current base/rebase, spec, exact allowed files, verification and handoff.

Maintain the [Parcel Index Document](#parcel-index-document), including status, dependencies, collision risk, assigned worktree/branch, PR, agent/session owner, verification and handoff state.


## Phase 4: Assembly and Integration

Once primitive parcels are merged, assembly parcels wire them together.

Assembly parcels usually touch shared integration files, so they sequence rather than parallelize.

Integration parcels exercise the scenarios assigned by the initiative coordinator.

Integration parcels should define:

- Projects involved
- Boundary under test
- Environment
- Scenario
- Required evidence
- Positive path
- Negative path
- Failure path
- Verification command
- Known limitations

## Phase 5: Hardening and Release Readiness

Hardening follows assembly and integration.

Hardening areas:

- Empty states
- Error states
- Refusal/denial states
- Rate-limit behavior
- Unauthorized behavior
- Tenant isolation
- Telemetry
- Logging safety
- Retry behavior
- Timeout behavior
- Secrets handling
- Accessibility
- UAT checklist
- Security review prep
- Deployment config
- Rollback notes
- Evidence completeness

This phase should not become a feature expansion swamp. If hardening reveals missing product functionality, create a new parcel or new initiative.

## Cross-repository handoff

Apply the [coordination contract](references/coordination-contract.md). Populate the parcel’s track, surface, scenario and gate references with the coordinator’s IDs. Return verification evidence, affected candidate and unresolved gaps to the coordinator. Repo-local parcels use their spec and parcel index for status and verification.

## Parcel Shape Guidance

### Good parcel types

Parcels are nouns, not broad feature wishes.

Good parcel types:

- Contract / type
- Pure component
- Pure function
- Static prompt set
- Adapter
- Renderer
- Wiring step
- Test-only hardening
- Telemetry-only instrumentation
- Config-only environment wiring
- Integration harness
- Scenario test
- Evidence manifest update
- Security gate test

### Bad parcel types

These are features, not parcels:

- "Build feature X"
- "Make UX better"
- "Support citations"
- "Clean up AI drawer"
- "Refactor conversation system"
- "Finish integration"
- "Make security good"
- "Prepare for launch"

### Sizing

- Apply the complete implementation/lifecycle targets in [Time, Calendars, and the Two Clocks](#time-calendars-and-the-two-clocks); read them before sizing.
- If implementation alone would take longer than 90 minutes, decompose it
- If a parcel is easy but touches many files, it is still too big
- If a parcel crosses a security boundary, make the boundary explicit
- If a parcel crosses a project boundary, consider making it an integration parcel

## Parcel Spec Template

Every parcel file MUST use this structure.

```md
# Parcel: <parcel-id>

## Goal
<One sentence. What this parcel produces.>

## Initiative
<initiative-id or n/a>

## Project Track
<repo/service/app/docs/deployment track>

## Wave
<W1 | W2 | W3 | Integration | Hardening | Release>

## Branch
<branch-prefix>/<wave>-<parcel-id>

## Worktree
<C:\Repos\<repo>.<parcel-id> or platform equivalent>

## Dependencies
- <parcel-id this parcel cannot start until merged>

## Integration Surfaces
- <surface-id or none>

## Security Gate
<none | gate-id | security review required before merge | security review required before release>

## Allowed Files
- <exact path>
- <exact path>

If a required file is not listed, stop and request a spec amendment before editing or creating it.

## Forbidden
- <Things the agent must NOT do, even if helpful>
- <Specifically call out integration files and adjacent surfaces>

## Out of Scope
<Explicit non-goals at the product level.>

Forbidden tells the agent where not to step. Out of Scope tells the reviewer what not to flag as missing.

## Existing Patterns To Follow
- <path/to/existing/example.tsx or equivalent> - <describe what to mirror>

## Contract
<Inline type signatures, prop interfaces, function signatures, API contract, schema, or links to the contracts PR>

## Required Tests
- <test file path or test behavior to verify>

If none, state: "No automated tests required. Manual verification required."

## Acceptance Criteria
- <Observable behavior>
- <Required output of verification step>

## Verification
- <Exact commands to run>
- <What success looks like>

## Evidence Required
- <test output>
- <screenshot>
- <receipt>
- <artifact path>
- <PR link>

## Collision Risk
<Low | Medium | High>

List files, surfaces, or parcels that could collide.

## PR Notes
- What changed: <one-line summary>
- Why: <pointer to strategy doc and/or parcel goal>
- Risk: <known risks introduced by this parcel>
- Verification: <how reviewer can verify beyond CI passing>
- Evidence: <artifact links or paths>

## Session Handoff
- Starting commit:
- Ending commit:
- Files changed:
- Commands run:
- Tests passed:
- Tests failed:
- Decisions needed:
- Blockers:
- Next safe action:
- Do not touch:

## Stop-and-Report Rule
If implementation requires a product decision not present in this spec, stop and report the decision needed.

If a required file is not in Allowed Files, stop and request a spec amendment before editing or creating it.

If the contract needs to change, stop and request a contract amendment.

If a security boundary is unclear, stop and request clarification before implementation.
```

## Parcel Index Document

`<project-root>/docs/specs/INDEX.md` is the project-local coordination board.

For multi-project initiatives, this can be generated from the coordinator database.

```md
# Parcel Index: <Feature or Initiative Name>

## Status

| Parcel | Project | Wave | Status | Worktree | Branch | PR | Assignee |
|---|---|---|---|---|---|---|---|
| w1-contracts-ai-core | web | W1 | merged | n/a | merged | #N | Claude A |
| w1-thread-tabs | web | W1 | in-review | C:\Repos\repo.w1-thread-tabs | feat/w1-thread-tabs | #N | Claude B |

## Dependency Graph

w1-contracts-ai-core -> w1-thread-tabs
w1-contracts-ai-core -> w1-message-actions
w1-thread-tabs + w1-message-actions -> w2-wire-ai-drawer

## Collision-Risk Files

| File | Owning Parcels | Risk | Sequence |
|---|---|---|---|
| src/lib/ai-prompts/index.ts | w1-prompt-routing, w2-help-prompts-wire | high | serialized |

## Integration Surfaces

| Surface | Producer | Consumer | Contract | Status |
|---|---|---|---|---|
| web-proof-live-check | web | gateway | ProofLiveCheckRequest/Response | pending |

## Wave Status

W1:
- Parcels merged: X/N
- Exit criteria met: <yes/no/which-pending>

W2:
- Parcels merged: X/N
- Exit criteria met: <yes/no/which-pending>

Integration:
- Scenarios passing: X/N
- Blocking scenarios: <list>

## Contract Amendments

| Amendment | Contract | Affected Parcels | Status | Migration Note |
|---|---|---|---|---|
| ca-001 | AiCitation | w2-citation-renderer | proposed | none |

## Open Decisions Needed

- <Any parcels that hit the stop-and-report rule>

## Blockers

- <Current blockers>

## Evidence Index

| Evidence | Type | Parcel/Scenario | Path/Link | Status |
|---|---|---|---|---|
```

## Branch and Worktree Hygiene

### Local pattern

```bash
# From the main repo, ensure local <base-branch> is current with origin.
git fetch origin
git checkout <base-branch>
git pull --ff-only origin <base-branch>

# Create a worktree per active parcel.
git worktree add C:\Repos\<repo>.<parcel-id> -b <branch-prefix>/<wave>-<parcel-id> <base-branch>
```

Each agent works in its own directory.

Branch prefix and base branch are locked during discovery.

### Merge pattern

```bash
# Inside the parcel worktree, immediately before opening or updating the PR.
git fetch origin
git rebase origin/<base-branch>
# Resolve conflicts, rerun verification, then push.
```

Rules:

- Every parcel branches off current base branch
- Every parcel rebases before PR
- Parcels never branch off other parcels unless explicitly specified
- No long-lived integration branches unless the coordinator explicitly creates one for release candidate assembly
- If an integration branch exists, it is temporary and documented

## Serialization Points

Serialization points are files or surfaces that many things import, route through, or depend on.

Examples:

- Index/barrel exports
- Route registries
- App shells
- Layout roots
- Package files and lockfiles
- Theme/token files
- Environment config
- Deployment manifests
- CI workflows
- API gateway route maps
- Public proof registries
- Evidence pack manifests

When a parcel needs to touch a serialization point:

- Mark collision risk High
- Track it in the index
- Merge it sequentially
- Rebase downstream parcels immediately after merge

## Contract Amendment Rule

Contracts shipped in Phase 1 are stable by default. They are not immutable, but they cannot be changed silently.

> **Canonical template:** The contract amendment template and full amendment workflow are defined and owned by the `initiative-coordination` skill (Contract Amendment Rule section).
>
> PDD-specific responsibility: parcel agents stop and report when a contract change is needed. The coordinator opens a contract amendment (using IC's template), and affected parcels pause until the amendment merges. PDD enforces the stop-and-report rule at the parcel level; IC owns the amendment record.

Agents do not edit approved contracts directly from parcel branches.

If a contract obviously needs to change, the agent stops and requests an amendment.

## Session Handoff

Every agent session that changes code, docs, config, contracts, or evidence must produce a session handoff.

> **Canonical template:** The session handoff template is defined and owned by the `initiative-coordination` skill. Use IC's SESSION-HANDOFF template. PDD extends it with parcel-specific fields (`Parcel`, `Tests Passed`, `Tests Failed`) already present in IC's handoff schema.

The handoff is not a vibes recap. It is an operational baton pass.

## Review Workflow

The coordinator reviews each parcel against its spec.

Checklist:

1. Does implementation match the contract?
2. Are only Allowed Files touched?
3. Were Forbidden items respected?
4. Did the parcel respect Out of Scope?
5. Did the agent avoid silent product decisions?
6. Were required tests or manual verification completed exactly as specified?
7. Did the parcel avoid secrets, PII, unsafe logs, and payload dumps?
8. If crossing supportability boundaries, were logs, metrics, and traces handled appropriately?
9. If crossing integration boundaries, was the relevant surface updated or referenced?
10. If security gate applies, was the required security evidence produced or tracked?
11. Was the session handoff completed?
12. Was persistent coordinator state updated if required?

A parcel that fails gets sent back with specific notes.

A parcel that passes gets merged quickly so downstream parcels can rebase.

## Dispatch Patterns

**Read and follow the complete corresponding phase before dispatch:**

- Wave1 foundation: after contracts and vertical spike merge, [Phase3](#phase-3-parallel-parcel-dispatch) governs parallel-safe primitive parcels with separate sessions/worktrees/branches. Review and merge as they complete; the rebase queue orders collision-risk work.
- Wave2 assembly: [Phase4](#phase-4-assembly-and-integration) governs one wiring parcel per integration/app surface, consuming Wave1 outputs and serializing shared integration files.
- Integration: after relevant implementation merges, apply [Phase4](#phase-4-assembly-and-integration) and [Environment Readiness Matrix](references/coordination-contract.md); run boundary scenarios, capture evidence and track environment-specific results. Local success is not staging success.
- Wave3 hardening: [Phase5](#phase-5-hardening-and-release-readiness) governs error/denial states, telemetry, accessibility, tenant boundaries and supportability; use lower parallelism and higher care, often with direct coordinator involvement.
- Release gate pass: freeze feature expansion; verify release/security gates, integration scenarios, evidence artifacts and public claims; produce the release candidate summary.


## When Things Go Wrong

### Contract was wrong

- Coordinator opens a contract amendment
- Affected parcels pause
- Fixtures, examples, tests, specs, and scenario expectations update together
- Dependent parcels rebase after amendment merges

### Agent expanded scope

- PR rejected with specific removal notes
- Spec may get stricter Forbidden items
- Repeat offenders get narrower allowed files

### Two parcels collided on a serialization point

- First valid PR merges
- Second rebases
- Coordinator resolves non-trivial conflict
- Index updates to prevent repeat collision

### Agent made a silent product decision

- PR rejected
- Decision escalated to product owner/coordinator
- Spec amended before work resumes

### Integration scenario fails

- Do not patch randomly across repos
- Identify failed boundary
- Determine producer, consumer, contract, environment, and evidence gap
- Create a targeted integration parcel or contract amendment
- Update scenario status and release gate impact

### Security gate fails

- Block release gate
- Record finding
- Assign mitigation parcel
- Require evidence before reopening the gate
- Do not downgrade severity without documented approval

### Persistent state drifts from repo reality

- Reconcile from source of truth: git, PRs, CI, artifact paths, scenario runs
- Regenerate markdown views
- Record reconciliation note
- Do not hand-edit generated docs unless explicitly allowed

## Anti-Patterns to Avoid

**Read and enforce [The Hard Rules](#the-hard-rules), [When Things Go Wrong](#when-things-go-wrong), [Branch and Worktree Hygiene](#branch-and-worktree-hygiene), [Persistence Layer](references/coordination-contract.md) and [Environment Readiness Matrix](references/coordination-contract.md).** Together they prohibit scope expansion, silent contracts, fake integration passes, treating merged PRs as initiative completion, invisible security dependencies, chat-only state, unmodeled staging configuration/secrets/ingress/tenant/deployment assumptions, unsupported public claims, permanent integration branches and independent agent architecture negotiation.


## Output Artifacts From This Skill

For repo-local work, produce:

1. Repo Constraints note
2. Strategy document
3. Contracts PR
4. Thin vertical spike PR
5. Parcel index
6. Per-parcel specs
7. Dispatch order
8. Review notes
9. Session handoffs

For multi-project initiatives, also produce:

1. Initiative Classification
2. Project Track Map
3. Integration Surface Map
4. Integration Scenario Matrix
5. Environment Readiness Matrix
6. Security Gate Map
7. Release Gate Checklist
8. Persistent Coordinator State
9. Evidence Index
10. Decision Log
11. Risk Register
12. Cross-project Release Candidate Summary

## Final Notes

Before declaring completion, **apply [The Hard Rules](#the-hard-rules) and [Review Workflow](#review-workflow)**: contracts/constraints, durable state, actual integration evidence and evidence-backed release gates remain mandatory.
