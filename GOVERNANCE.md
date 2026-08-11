# Governance (hub summary)

Full normative process lives in [mutua-spec](https://github.com/azdak919/mutua-spec).  
This file orients newcomers and implements focus-group commitments: **peer equity**, **rare SOUL amendments**, and **factory velocity** (bots ship on green CI).

## Decision classes

| Class | Who decides | Mechanism |
|-------|-------------|-----------|
| Constitution (`SOUL.md`) | Human stewards, rare | Explicit amendment process (below) |
| Standard intents / Core | Maintainers + RFC | mutua-spec RFCs |
| Jurisdiction leaves (structure **and** bot proposals for local expression) | Bots + **green CI** | `bot/*` PR auto-merge — see BOTS-CONSTITUTION |
| Studio packs / hub catalogue | Bots + **green CI** | Same |
| Studio UX (human product code) | Product maintainers | mutua-studio PRs (non-bot) |
| Bot hygiene / pack rebuilds | Bots + CI | mutua-ops |

**Legal fitness of a Mutua instance** is owned by the **operator of that product**, not by a maintainer PR review queue. Concordance / language / intent bot output is factory material; operators verify conformity for their use.

There is **no product grade ladder** (no S0–S3 for founders). Depth is a maintainer concern, not a hierarchy shown to users.

## Roles

- **Stewards** — protect SOUL and project integrity  
- **Standard maintainers** — Core & process  
- **Product maintainers** — Studio human UX  
- **Ops maintainers** — Forge / bots  
- **Bots** — discover, complete, test, open `bot/*` PRs; **ship when CI is green** (except constitution files)
## Peer equity (product rule)

Every non-deprecated territory in the catalogue:

1. Opens the **same founder journey**  
2. Is **Studio-usable** (runtime contract complete; neutral defaults fill gaps)  
3. Shows **soft transparency** (base structure vs locally enriched) without moral ranking  
4. Always exposes an **official source** link when known  

Bots may enrich leaves; they must not mark a territory “second class.”

## Bots free under constitution (DOGE / sole-maintainer)

Daily babysitting and “waiting for human review” of bot PRs are rejected.  
Bots have **freedom of initiative** and **ship on green CI**. They are chained only to the **constitution**:

1. No silent rewrite of **SOUL**, **stewardship covenant**, **trademarks**, or **STEWARDS** roster without a human  
2. No founder grade ladder  
3. Proof via CI + public metrics (not a review theatre)  
4. Emergency kill-switch (not a permission queue)  
5. **Instance operators** own legal conformity of deployments  

Full text: [mutua-ops/docs/BOTS-CONSTITUTION.md](https://github.com/azdak919/mutua-ops/blob/main/docs/BOTS-CONSTITUTION.md).

## Machines under constitution

| Ships on green CI (`bot/*`) | Human merge only |
|-----------------------------|------------------|
| form_options, packs, registry, hub status | `SOUL.md` |
| concordance / language / intent bot proposals | stewardship covenant, trademarks, `STEWARDS.md` |
| CI, DCO, hygiene, sovereign rebuilds | non-bot human product PRs (as usual) |

**Sovereign bot** (ops): keeps peers Studio-ready; opens `bot/*` PRs; automerge when checks pass; audit log retained.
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
