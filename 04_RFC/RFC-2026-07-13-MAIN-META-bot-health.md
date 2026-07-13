# RFC AUTO-MAIN-META: [BOT] META change detected — MAIN (bot-health)

**Proposer:** concordance-bot (automated)
**Status:** Draft
**Date Submitted:** 2026-07-13
**Cooling-Off End Date:** YYYY-MM-DD *(72 hours after submission)*
**Decision Date:** YYYY-MM-DD *(to be filled upon finalization)*

---

## 1. Problem Statement

The meta-bot detected **4 issue(s)** with the jurisdiction monitoring layer on 2026-07-13.

These issues indicate that one or more bots may have stopped running, have stale state, or that required reference files are missing. The monitoring layer is not fully operational.

**Issues found:**

- [never-run] `03_JURISDICTIONS/CA/QC/CONCORDANCE_BOT.md` — no state file found for bot type `CONCORDANCE`. The bot has never run for `CA/QC`.
- [never-run] `03_JURISDICTIONS/CA/BC/LANGUAGE_COMPLIANCE_BOT.md` — no state file found for bot type `LANGUAGE_COMPLIANCE`. The bot has never run for `CA/BC`.
- [never-run] `03_JURISDICTIONS/CA/MB/LANGUAGE_COMPLIANCE_BOT.md` — no state file found for bot type `LANGUAGE_COMPLIANCE`. The bot has never run for `CA/MB`.
- [never-run] `03_JURISDICTIONS/CA/QC/LANGUAGE_COMPLIANCE_BOT.md` — no state file found for bot type `LANGUAGE_COMPLIANCE`. The bot has never run for `CA/QC`.

---

## 2. Proposed Solution

Review each issue listed in Section 1 and apply the appropriate correction:

1. **Stale state** — Verify that the GitHub Actions workflow for the affected bot is enabled and has run recently. Check for workflow errors.
2. **Never-run** — Trigger the bot workflow manually via `workflow_dispatch` to initialize the bot state.
3. **Missing REF/BLUEPRINT.json** — Create the file by copying `03_JURISDICTIONS/TEMPLATE/BLUEPRINT.json.template` and filling in all fields.
4. **Invalid JSON** — Open the state file and fix the syntax error, or delete it to force the bot to reinitialise on its next run.

---

## 3. Supporting Evidence

Automated meta-health scan of all jurisdiction bot states on 2026-07-13. Max allowed staleness: 14 days. Checked: stale/never-run state files, missing REF/BLUEPRINT.json, invalid JSON in .bot_state/.

---

## 4. Impact Analysis

**Mission alignment** — How does this proposal directly serve the organization's defined purpose?

**Neutrality check** — Confirm that this proposal does not conflict with the institutional neutrality principle (Core, Section 3).

**Resource requirements** — Estimate the capital, labor, or time required for implementation.

**Risks** — Identify potential negative consequences or unintended effects.

---

## 5. Alternatives Considered

List other solutions that were evaluated and briefly explain why they were not retained.

| Alternative | Reason for Rejection |
|---|---|
| *[Description]* | *[Rationale]* |

---

## 6. Review Record

*This section is maintained by Maintainers during the deliberation period.*

### Principled Objections

| Objection | Raised By | Core Principle Affected | Status |
|---|---|---|---|
| *[Description]* | *concordance-bot (automated)* | *[Section reference]* | Open / Resolved / Overruled |

### Amendments

| Amendment | Date | Description |
|---|---|---|
| *[Number]* | *YYYY-MM-DD* | *[Summary of modification]* |

*Each amendment resets the 72-hour cooling-off period.*

---

## 7. Decision

**Outcome:** Accepted | Rejected
**Decided by:** [Name / Role]
**Date:** YYYY-MM-DD
**Rationale:** [Brief summary of the reasoning behind the decision]

---

*This proposal is governed by the [Decision Process](../01_GOVERNANCE/DECISION_PROCESS.md) and the [COSL-1.0](../LICENSE.md).*


---

## Detailed Issue List

- [never-run] `03_JURISDICTIONS/CA/QC/CONCORDANCE_BOT.md` — no state file found for bot type `CONCORDANCE`. The bot has never run for `CA/QC`.
- [never-run] `03_JURISDICTIONS/CA/BC/LANGUAGE_COMPLIANCE_BOT.md` — no state file found for bot type `LANGUAGE_COMPLIANCE`. The bot has never run for `CA/BC`.
- [never-run] `03_JURISDICTIONS/CA/MB/LANGUAGE_COMPLIANCE_BOT.md` — no state file found for bot type `LANGUAGE_COMPLIANCE`. The bot has never run for `CA/MB`.
- [never-run] `03_JURISDICTIONS/CA/QC/LANGUAGE_COMPLIANCE_BOT.md` — no state file found for bot type `LANGUAGE_COMPLIANCE`. The bot has never run for `CA/QC`.


---

## Hierarchy reminder (COOP-OS top-down)

1. **Local statute / public law** always prevails.
2. **COOP-OS Core** (`00_CORE/`) holds universal intent (mission, evidence, neutrality, deliberation, reserves).
3. **Jurisdiction modules** adapt Core expression to local law — they do not invent cross-jurisdiction mixes.
4. Prefer changing *local expression* in this jurisdiction; if universal intent must change, open a **main** RFC in `04_RFC/` and update Core after review.
5. After a local improvement, bots should re-scan **sibling** jurisdictions for the same Core intent (adapted wording), never copy-paste foreign statute text.

See `07_AUTOMATION/TOP_DOWN_ADAPTATION.md`.
