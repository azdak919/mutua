# Focus group decision — open PRs (2026-07-23)

> **Simulated focus group.** No live interview. Judgment is synthetic, grounded in
> [Forge metrics](https://azdak919.github.io/mutua/forge.html) / local projections
> (`assets/data/status/*`) and PR diffs on `mutua-jurisdictions`.

## Forge evidence (decision baseline)

| Signal | Value | Source |
|--------|------:|--------|
| Catalogue leaves | 46 | `bot-metrics.json` |
| Peer / ready | 46 / 46 (100%) | same |
| Official sources | 46 / 46 (100%) | same |
| Depth enriched / base | 38 / 8 | same |
| Open bot PRs | 2 (#14, #16) | same |
| Kill-switch | OFF | same |
| Pack validation incomplete | 0 | `pack-health.json` |
| Constitution note | Substance never auto-merges | bots constitution |

Product health is **green**. The remaining work is **queue hygiene**, not a readiness crisis.

> **Note (policy 2026-09-07):** do not reuse the historical PR body line
> « Legal review required… » in future bot templates. Bots push without
> obligatory human/legal gates; the Mutua user verifies the governance document.

## Members

| ID | Persona | Role in this session |
|----|---------|----------------------|
| FG-1 | First-time co-op founder | Peer-equity / anxiety check |
| FG-2 | Co-op adviser | Practical maintainability |
| FG-3 | Legal reviewer | Substance vs noise |
| FG-4 | Jurisdiction maintainer | Queue load |
| FG-5 | Forge / ops maintainer | Metrics & factory loop |
| FG-6 | Open-source contributor | Trunk cleanliness (Linus lens) |
| FG-7 | Product steward (Ulysses) | Equal quay, no second-class leaves |
| **FG-C** | **Client(e) type — primary user** | **New seat — final product voice** |

### FG-C — Client(e) type (new member)

**Profile:** Amélie, 34, wants to create a multi-stakeholder workers’ co-op in a
territory that is *not* her legal specialty. Uses Studio + hub only. Never opens
GitHub. Budget: one evening + a lawyer review of a master dossier.

**Needs:** Same journey every territory; one official source link; soft
transparency (`base` \| `enriched`); no legal panic banners; documents she can
hand to a professional without “bot draft” clutter looking like law.

**Anti-needs:** Grade ladders; `last_verified` dates that imply a human checked
when only a bot re-fetched a URL; dense RFC shells that look like pending
statutory amendments when nothing in the concordance rows changed.

---

## Case A — PR #16 `bot(release): minor release candidates`

| Fact | Detail |
|------|--------|
| Scope | 2 files: `CA/QC/.bot_state/release_state.json`, `releases/v1.4-beta_CA-QC.md` |
| Diff | Version stamp `v1.3-beta` → `v1.4-beta`; release notes scaffold |
| DCO | Green |
| Legal substance | **None** (no CONCORDANCE / STATUTS / REFERENCE_LEGALE) |
| Forge impact | Documents factory output; does not change peer readiness |

### Votes

| Member | Vote | Rationale (short) |
|--------|------|-------------------|
| FG-1 | Merge | Invisible to founder path; no fear surface |
| FG-2 | Merge | Release trail useful for advisers |
| FG-3 | Merge | Metadata, not law |
| FG-4 | Merge | Clean queue |
| FG-5 | Merge | Proves release-bot loop |
| FG-6 | Merge | Small, honest, on trunk policy |
| FG-7 | Merge | Peer product already ready; notes lag is fine |
| **FG-C** | **Merge** | “I don’t see this. Ship the boring bookkeeping.” |

**Decision #16: MERGE** (unanimous).

---

## Case B — PR #14 `bot(concordance): law source updates`

| Fact | Detail |
|------|--------|
| Scope | 74 files: ~38 `.bot_state`, ~25 `CONCORDANCE_BOT.md`, **11 RFC amendment stubs** |
| Substance rows | Concordance article tables **unchanged** |
| `CONCORDANCE_BOT.md` | Only `last_verified` date bumps (e.g. 2026-07-15 → 2026-07-23) |
| RFCs | Template drafts (“hash changed — review manually”); cooling-off `YYYY-MM-DD`; empty impact tables |
| PR body | “Legal review required. Do not merge substantive registry changes without human review.” |
| DCO | Green |

### Votes

| Member | Vote | Rationale (short) |
|--------|------|-------------------|
| FG-1 | Close | Date bumps look like “someone verified the law” |
| FG-2 | Close / split | RFCs OK as *queue*, not as false verification |
| FG-3 | **Close** | Advancing `last_verified` without human legal review is a false signal |
| FG-4 | Close | 11 identical empty RFCs = queue spam until real deltas exist |
| FG-5 | Close now, fix bot | State-hash-only updates can be structural later; this mix is not |
| FG-6 | Close | Don’t land cargo-cult RFC shells on trunk |
| FG-7 | Close | Protects peer trust; no leaf looks “under amendment panic” |
| **FG-C** | **Close** | “If nothing I use changed, don’t pretend the law was re-certified today.” |

**Decision #14: CLOSE without merge** (unanimous among members present).

### Conditions for a future concordance PR (bot improvement, not this merge)

1. Do **not** advance human-facing `last_verified` unless a human or explicit
   verified pipeline confirms mapped articles. Prefer `last_attempt` / bot-only fields.
2. Open RFCs (or issues) only with a **non-empty delta summary** (or close as
   “site chrome noise” after hash rebaseline in `.bot_state` alone).
3. Never bundle false verification stamps with empty RFC templates.
4. Structural-only `.bot_state` hash rebaselines may follow the structural
   allowlist path. (Policy 2026-09-07: no obligatory legal-review PR gate;
   user verifies the produced governance document.)

---

## Actions (execution)

1. Merge PR **#16** with focus-group note.
2. Close PR **#14** with focus-group note + bot follow-up pointer.
3. Refresh hub `bot-metrics` / audit after queue clear.
4. Record FG-C as permanent synthetic seat for product decisions.

## Outcome expected on Forge

- Open bot PRs → **0** (until next legitimate bot run)
- Catalogue readiness unchanged at **46/46**
- Trust signal: release trail present; no fake legal re-verification on trunk
