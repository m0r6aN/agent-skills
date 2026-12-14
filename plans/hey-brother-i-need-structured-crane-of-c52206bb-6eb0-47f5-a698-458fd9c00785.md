# Keon Systems program campaign: plan

## Context

Clint asked me to lead a team of smaller worker agents to find and evaluate programs Keon Systems, LLC can benefit from (cloud credits, exposure, investor visibility), to judge whether Keon is ready, and to look beyond the obvious. His answers: equity programs judged case by case; will convert to a C-Corp if a program is worth it; nothing has been applied to yet; top priority for the next six months is **customers and exposure**.

Three scouts surveyed the repos. What they found changes the shape of the job:

- **The research was largely done already, twice.** `D:\Repos\keon-army\keon-docs-internal\plans\` holds a governed application system (manifest + documents 1 to 4) and a pre-filing readiness doc dated 2026-11-12 that targeted filing Microsoft and NVIDIA the week of 2026-11-16. `keon-docs-internal\pitch\` holds NVIDIA decks v0.1 to v0.3 and AWS/Google assessments. Nothing was filed.
- **What stopped it both times was not missing research.** It was a short list of items only the owner can clear (below). A third research pass that ignores them will stall the same way.
- **Much has changed since July.** The LLC and EIN exist, both websites are live and current, the Gateway and Cortex are deployed on Azure, and Kontinuity shipped public installers on 2026-12-03/04.

## Readiness verdict

| Tier | Verdict | Why |
|---|---|---|
| Free cloud/partner programs (Microsoft for Startups, NVIDIA Inception, AWS Activate) | **Ready, once the owner gates below close** | Entity, domain email, live sites and a shipped product exist. These programs do not require traction. |
| Distribution, directories, standards bodies, community launches | **Ready now** | Needs no approval from a gatekeeper, and it is the direct route to the stated top priority. |
| Equity accelerators and investors (YC, Techstars, etc.) | **Not yet; evaluate, do not apply** | No customers or design partners, solo founder, IP chain of title unresolved, LLC not C-Corp. Worth scoring now so the prerequisites are known. |
| Google for Startups | **Hold** | Prior assessment found eligibility questions (venture age, intent to raise) still unanswered. Re-check, do not assume. |

### Owner gates (only Clint can close these; agents cannot)

1. **Employer IP question** (items D5/N6 in the November sheets): whether the founder's employment terms touch Keon's code. Every application and any investor asks this.
2. **IP assignment into the LLC.** LICENSE files are split between "Clinton Morgan" and "Keon Systems LLC", and commits use a Morgan Findings email. No assignment document was found.
3. **Counsel** (KEO-118) not engaged; the provisional patent decision has an estimated grace-period deadline near **2027-04-25**.
4. **Traction and team answers** are blank in `plans\1-KEON-EXTERNAL-APPLICATION-CORE-v1.1.md` §4 and §5 (founder bio, "none yet" stated honestly, who the buyer is).
5. **Canon no longer matches reality.** `canon\keon_kontinuity_canon_2026_11_30.md` says "no public install, by request only"; public installers exist. The manifest rule is that every statement must be true on the day of submission, so the canon and keon.systems (which has no Kontinuity page) need reconciling first.

## The larger point: programs are the smaller lever

With customers and exposure as the priority, credits help the runway but do not bring customers. The biggest exposure assets are already built and sitting unreleased:

- The flagship explainer video and a 46-second short are on YouTube as **Private**.
- About 40 LinkedIn posts are drafted; the log shows none published; planning stopped 2026-09-04.
- Kontinuity went public this week with no launch around it.
- Nine finished whitepapers exist; the publication freeze ties them to the patent decision.

So the campaign has four tracks, and the team evaluates all four, weighted to the priority:

- **A. Resources:** cloud, GPU, AI-lab and developer-tool startup programs, including code signing for the unsigned Windows and un-notarized macOS installers.
- **B. Distribution (heaviest weight):** cloud marketplaces and co-sell programs; the directories where developers find MCP servers and agent skills (Kontinuity is both); launch venues; conference startup showcases and calls for papers in security and AI engineering.
- **C. Credibility:** standards and industry bodies working on agent security and AI governance, where CAES/CPP and the receipt design could be contributed and where the CISO and compliance buyers already are. This is the "outside the data center" play: Keon's product is evidence, and standards bodies are where evidence formats get adopted.
- **D. Capital:** non-dilutive grants (federal, Georgia-based, AI-safety funders), Georgia incubators, and equity accelerators scored for later, with C-Corp and solo-founder requirements stated.

Alongside the tracks, a **design-partner offer** (three to five named organisations using the Gateway or Kontinuity free in exchange for feedback and reference rights) converts every one of the above into traction, which is the missing answer on every form.

## The team

Run with the Agent tool, workers on a smaller model (`model: "sonnet"`), seven agents in two waves. I brief, score, and synthesize.

**Wave 1, in parallel**

| Worker | Scope |
|---|---|
| Resources scout | Track A. Current terms, tiers, eligibility, and what the form asks, as of this month. |
| Distribution scout | Track B. Listing requirements, cost, review time, expected audience. |
| Credibility scout | Track C. Membership cost and terms, IP/contribution policies, how a one-person company participates. |
| Capital scout | Track D. Deadlines, award sizes, entity requirements, equity terms. |
| Readiness auditor | Repo and live sites only, no web research. Re-checks the eight pre-filing gates in `plans\keon-application-prefiling-readiness-2026-11-12.md` against today: what keon.systems and kontinuity.net actually say, claims-registry status, deck placeholders, canon drift. |

Each scout returns one row per program: what it gives, eligibility, cost and obligations (equity, exclusivity, IP terms), effort to apply, deadline, primary-source URL, and date checked. Unverified items are labelled as such.

**Wave 2**

| Worker | Scope |
|---|---|
| Skeptic | Re-verifies the top dozen picks against primary sources and against Keon's actual facts; hunts for disqualifiers, hidden obligations, and any answer we would have to stretch to give. |
| Drafter | For the approved shortlist only: fills application answers from the existing reusable text (v0.5 pack §1–2, External Core v1.1, November sheets), under the wording rules. |

**Scoring** (I apply it): customers and exposure 35, credibility 20, cost savings 15, investor visibility 10, effort and gate risk 20. Any program requiring a claim Keon cannot back today is excluded regardless of score.

## Rules the team works under

- Follow `plans\0-KEON-APPLICATION-SYSTEM-MANIFEST-v1.0.md`: no capability claim without evidence, no eligibility claim older than seven days, only Document 1 content leaves the company.
- Follow the claims registry, the banned-words lists in `keon-systems-web\docs\KEON_MESSAGING.md`, and the Kontinuity canon wording limits (for example, memory is not "governed" and not end-to-end encrypted).
- Production Runtime runs the harness profile; nothing may describe it as governed execution in production.
- **Agents submit nothing.** No accounts created, no terms accepted, no forms sent, nothing published. Clint submits.
- The EIN, address, phone and sign-in email in the two Downloads sheets stay out of prompts, repos and web requests.

## Deliverables

Written to `D:\Repos\keon-army\keon-docs-internal\plans\`, extending the existing system rather than starting a new one:

1. `3-KEON-PROGRAM-INTELLIGENCE-APPENDIX-v1.2.md`: refreshed, sourced program facts across all four tracks (supersedes v1.1).
2. `keon-program-campaign-2026-12.md`: the ranked portfolio, a 90-day calendar (what to file in which week), and the owner decision list with each gate mapped to the programs it unblocks.
3. Draft answers for the shortlisted applications, in the same folder, marked not cleared for submission.

## Verification

- Every program row carries a primary-source URL and a checked date; the skeptic confirms the top picks independently.
- The readiness auditor's gate table is checked against the live sites in the browser, not only against repo text.
- Draft answers are checked line by line against the claims registry and the wording rules before they are shown as ready.
- I report what could not be verified, and which programs were excluded and why.

## Also found, outside this campaign

- The git object store in `D:\Repos\keon-army\keon-docs` has empty or corrupt objects; some history is unreadable. Worth repairing from the remote before more work lands there.
- Several kit files the November doc refers to (`01-company-fact-sheet.md`, `02-reusable-answers.md`, the 14-slide deck) were not found on disk.
