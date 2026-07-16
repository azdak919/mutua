# Synthetic focus group — Mutua ecosystem UI

> This is a simulated focus group. No human participant was interviewed and
> these findings are hypotheses to validate with real users.

## Method

Nine personas completed the task list against the captured baseline using a
think-aloud simulation. Scores are from 1 (poor) to 5 (strong).

| Persona | Comprehension | Discoverability | Trust | Efficiency | Coherence | Accessibility | Cognitive load | Error recovery |
|---|---:|---:|---:|---:|---:|---:|---:|---:|
| P1 — first-time founder | 2 | 2 | 3 | 2 | 2 | 3 | 2 | 2 |
| P2 — international entrepreneur | 2 | 2 | 3 | 2 | 2 | 2 | 2 | 2 |
| P3 — co-op adviser | 3 | 3 | 4 | 3 | 2 | 3 | 3 | 2 |
| P4 — legal reviewer | 3 | 3 | 3 | 2 | 3 | 3 | 3 | 2 |
| P5 — jurisdiction maintainer | 2 | 2 | 3 | 2 | 2 | 3 | 2 | 2 |
| P6 — open-source contributor | 3 | 2 | 3 | 2 | 2 | 3 | 2 | 2 |
| P7 — Forge maintainer | 1 | 1 | 2 | 1 | 1 | 3 | 1 | 1 |
| P8 — accessibility needs | 2 | 2 | 3 | 2 | 2 | 2 | 1 | 2 |
| P9 — multilingual/non-Latin | 2 | 2 | 2 | 2 | 2 | 2 | 1 | 2 |

## Think-aloud observations

### P1 — first-time founder

“I understand the intent, but ‘protocol’, ‘pack’ and ‘S2’ arrive before I know
what to do.” The founder trusted the legal disclaimer and local-law message.
They hesitated between the Hub and Studio jurisdiction grids, and interpreted
an incomplete pack as their own mistake.

### P2 — international entrepreneur

“Is this country or state law, and why does every row say Studio?” The flat
table obscured territorial hierarchy. Mixed interface, source and legal
languages reduced confidence. Mobile overflow made the last column difficult
to discover.

### P3 — co-op adviser

The adviser wanted saved projects, a plain-language grade explanation and a
comparison of readiness. They trusted provenance but could not quickly explain
why an S2 pack might still be incomplete or why S0 should remain visible.

### P4 — legal reviewer

The source links and hash were valuable, but provenance was not organized by
law, Mutua safeguard, organization choice and open question. The reviewer
wanted a compact review view and a single master document before exports.

### P5 — jurisdiction maintainer

The maintainer could not see stale sources, invalid packs, responsible repo or
human review queues in one place. GitHub remained the only operational view,
and the public Atlas did not expose actionable maintenance state.

### P6 — open-source contributor

The repository list explained ownership at a high level, but there was no
persona path, local command summary or “change this in repository X” routing.
The contributor feared editing a generated projection instead of its source.

### P7 — Forge maintainer

The baseline had no product surface for bots, work packages, workflows,
releases or incidents. The maintainer had to infer health across workflows and
files. This was the largest task failure.

### P8 — accessibility needs

Keyboard controls were mostly native, but mobile overflow, tiny metadata,
color-led grade meaning and dense technical copy created barriers. The user
wanted an explicit skip link, larger targets, a stable focus order and errors
that identify both cause and recovery.

### P9 — multilingual/non-Latin

The user could not distinguish interface language, legal language, source
language and document language. English Hub copy and a French Atlas did not
form one journey. Fixed compact labels were vulnerable to text expansion and
RTL.

## Task-level synthesis

- Understanding Mutua in 30 seconds succeeds only for readers comfortable
  with cooperative and software terminology.
- Finding a covered territory succeeds, but understanding whether Studio can
  proceed does not.
- Grade, readiness and freshness are conflated.
- Québec can be completed and exported, but the path lacks a persistent map,
  live summary and clear save/resume signal.
- Provenance is present but not layered for a legal reviewer.
- Contribution and failed-workflow tasks fail without a unified technical
  dashboard.
- Error recovery is structurally correct in Studio but uses system vocabulary.

## Three design directions

### A — Civic clarity

Task-first public pages, plain language, visible limits and predictable forms.
Best for P1, P2, P4, P8 and P9.

### B — Creation workspace

Persistent progress, one main question, living summary and contextual review.
Best for P1, P3, P4 and P8.

### C — Technical infrastructure

Dense but controlled tables, filters, status evidence, ownership and precise
links. Best for P5, P6 and P7.

## Synthetic preference

No single direction wins all surfaces. The simulated group favours one shared
visual language implemented through `PublicShell`, `StudioShell` and
`TechnicalShell`. The common trust primitives are source, grade, readiness,
freshness, owner and recovery action.

