# Governance (hub summary)

Full normative process lives in [mutua-spec](https://github.com/azdak919/mutua-spec).  
This file orients newcomers and implements focus-group commitments: **peer equity**, **human final say**, **rare SOUL amendments**.

## Decision classes

| Class | Who decides | Mechanism |
|-------|-------------|-----------|
| Constitution (`SOUL.md`) | Human stewards, rare | Explicit amendment process (below) |
| Standard intents / Core | Maintainers + RFC | mutua-spec RFCs |
| Jurisdiction **substance** (local law expression) | Domain maintainers + human review | PR on mutua-jurisdictions — **never auto-merged by bots** |
| Jurisdiction **structure** (form/lexicon defaults for peer usability) | Ops bots under tutelage | Sovereign bot proposes via PR only |
| Studio UX | Product maintainers | mutua-studio PRs |
| Bot hygiene / pack rebuilds | Bots + CI | mutua-ops; structural only |

There is **no product grade ladder** (no S0–S3 for founders). Depth and review quality are maintainer concerns, not a hierarchy shown to users.

## Roles

- **Stewards** (plural) — protect SOUL and project integrity; multi-person by design  
- **Standard maintainers** — Core & process  
- **Domain maintainers** — one or more jurisdiction leaves  
- **Product maintainers** — Studio  
- **Ops maintainers** — Forge / bots  
- **Bots** — detect, complete structure, test, package, open PRs — **not sovereign on law**

## Peer equity (product rule)

Every non-deprecated territory in the catalogue:

1. Opens the **same founder journey**  
2. Is **Studio-usable** (runtime contract complete; neutral defaults fill gaps)  
3. Shows **soft transparency** (base structure vs locally enriched) without moral ranking  
4. Always exposes an **official source** link when known  

Bots may enrich leaves; they must not mark a territory “second class.”

## Bots free under constitution

Daily babysitting is rejected. Bots have **freedom of initiative** (discover, complete structure, rebuild, open PRs, retry). They are chained only to the **constitution**:

1. No silent merge of legal substance, SOUL, or stewardship  
2. No founder grade ladder  
3. Proof via CI + public metrics  
4. Emergency kill-switch (not a permission queue)  
5. Multi-steward capture resistance  

Full text: [mutua-ops/docs/BOTS-CONSTITUTION.md](https://github.com/azdak919/mutua-ops/blob/main/docs/BOTS-CONSTITUTION.md).

## Machines under constitution (not monarchical tutelage)

| Allowed without human merge | Requires human review |
|-----------------------------|------------------------|
| form_options structural completion | Concordance / legal text changes |
| registry & pack rebuilds | SOUL, stewardship, trademarks |
| CI, DCO, health reports | Jurisdiction substance PRs |

**Sovereign bot** (ops): keeps peers Studio-ready; **opens PRs only**; writes an audit log; never force-pushes `main` on substance.

## SOUL amendment process (rare, public)

1. **Proposal** — public issue or RFC describing the change and why it passes SOUL §11 (coherence test).  
2. **Notice** — minimum **14 days** for comment (stewards + maintainers list).  
3. **Decision** — at least **two stewards** (or successor process if only one active — see succession). Written rationale published.  
4. **Implementation** — single PR touching `SOUL.md` (and linked docs); DCO; no silent rewrite.  
5. **Propagation** — distributed copies (e.g. mutua-spec) re-synced; CI SOUL check must pass.

Amendments are **exceptional**. Prefer changing technical disposition over bending SOUL by accident.

## Succession & multi-stewardship

1. **No single point of failure** — critical secrets, org ownership, and domain knowledge must be held by **more than one** trusted human.  
2. **Steward roster** — maintained in [`STEWARDS.md`](./STEWARDS.md); changes via PR with public note.  
3. **Emergency access** — documented recovery path if primary maintainer is unavailable (see STEWARDS.md).  
4. **Revocation** — steward removed for grave breach per stewardship covenant; access rotated same day.  
5. **Handover** — outgoing steward documents open risks, keys, and unfinished RFCs within 30 days.

## Coherence test

Before merging material changes:

> Does this make Mutua more faithful to its mission, or less?

See SOUL.md §11. Prefer founder clarity over internal convenience.

## Related

- [`SOUL.md`](./SOUL.md) — intention  
- [`MUTUA-STEWARDSHIP-COVENANT.md`](./MUTUA-STEWARDSHIP-COVENANT.md) — official instance conduct  
- [`STEWARDS.md`](./STEWARDS.md) — living roster & succession  
- [`docs/FOCUS-GROUP-PROTOCOL.md`](./docs/FOCUS-GROUP-PROTOCOL.md) — human validation protocol  
- mutua-ops `docs/CROSS_REPO_AUTH.md` — bot tokens  
- mutua-ops sovereign bot — peer completeness under tutelage  
