# RFC AUTO-MAIN-REPO-HEALTH: [BOT] REPO-HEALTH change detected — MAIN (structural)

**Proposer:** concordance-bot (automated)
**Status:** Draft
**Date Submitted:** 2026-05-17
**Cooling-Off End Date:** YYYY-MM-DD *(72 hours after submission)*
**Decision Date:** YYYY-MM-DD *(to be filled upon finalization)*

---

## 1. Problem Statement

The repository health bot detected **12 structural issue(s)** on 2026-05-17.

These issues may indicate broken navigation, missing required governance documents, or configuration gaps that could affect adopters and maintainers.

**Issues found:**

- Broken link in `03_JURISDICTIONS/CA/QC/CONCORDANCE.md`: `../../LICENSE.md` → target does not exist
- Broken link in `03_JURISDICTIONS/CA/QC/CONCORDANCE_BOT.md`: `../../LICENSE.md` → target does not exist
- Broken link in `03_JURISDICTIONS/CA/QC/CONFORMITE_LINGUISTIQUE.md`: `../../LICENSE.md` → target does not exist
- Broken link in `03_JURISDICTIONS/CA/QC/LANGUAGE_COMPLIANCE_BOT.md`: `../../LICENSE.md` → target does not exist
- Broken link in `03_JURISDICTIONS/CA/QC/LEXIQUE.md`: `../../LICENSE.md` → target does not exist
- Broken link in `03_JURISDICTIONS/CA/QC/REFERENCE_LEGALE.md`: `../../LICENSE.md` → target does not exist
- Broken link in `03_JURISDICTIONS/CA/QC/REFERENCE_LEGALE.md`: `../../LICENSE.md` → target does not exist
- Broken link in `03_JURISDICTIONS/CA/QC/REGLEMENT_REGIE_INTERNE.md`: `../../LICENSE.md` → target does not exist
- Broken link in `03_JURISDICTIONS/CA/QC/STATUTS_TYPE.md`: `../../LICENSE.md` → target does not exist
- Broken link in `03_JURISDICTIONS/TEMPLATE/README.md`: `./CONCORDANCE_BOT.md` → target does not exist
- Broken link in `03_JURISDICTIONS/TEMPLATE/README.md`: `./CONCORDANCE.md` → target does not exist
- Broken link in `06_RELEASES/RELEASE_PROCESS.md`: `...` → target does not exist

---

## 2. Proposed Solution

Review each issue listed in Section 1 and apply the appropriate correction:

1. **Broken links** — Update the Markdown link to point to the correct file or remove the reference if the target no longer exists.
2. **Missing jurisdiction files** — Create the missing governance document using the appropriate template.
3. **Missing RFC subfolder** — Create the `RFC/` directory inside the jurisdiction folder with a `README.md` following the CA/QC example.
4. **Missing RFC_TEMPLATE** — Restore `04_RFC/RFC_TEMPLATE.md` from the repository history or recreate it from the canonical template.

---

## 3. Supporting Evidence

Automated structural scan of the repository on 2026-05-17. The repo-health bot checks: (1) internal Markdown link targets, (2) required files in each jurisdiction folder, (3) RFC template availability. These checks are inspired by copyleft link-checking tools (GPL v2 spirit) and adapted for the COOP-OS governance framework.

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

- Broken link in `03_JURISDICTIONS/CA/QC/CONCORDANCE.md`: `../../LICENSE.md` → target does not exist
- Broken link in `03_JURISDICTIONS/CA/QC/CONCORDANCE_BOT.md`: `../../LICENSE.md` → target does not exist
- Broken link in `03_JURISDICTIONS/CA/QC/CONFORMITE_LINGUISTIQUE.md`: `../../LICENSE.md` → target does not exist
- Broken link in `03_JURISDICTIONS/CA/QC/LANGUAGE_COMPLIANCE_BOT.md`: `../../LICENSE.md` → target does not exist
- Broken link in `03_JURISDICTIONS/CA/QC/LEXIQUE.md`: `../../LICENSE.md` → target does not exist
- Broken link in `03_JURISDICTIONS/CA/QC/REFERENCE_LEGALE.md`: `../../LICENSE.md` → target does not exist
- Broken link in `03_JURISDICTIONS/CA/QC/REFERENCE_LEGALE.md`: `../../LICENSE.md` → target does not exist
- Broken link in `03_JURISDICTIONS/CA/QC/REGLEMENT_REGIE_INTERNE.md`: `../../LICENSE.md` → target does not exist
- Broken link in `03_JURISDICTIONS/CA/QC/STATUTS_TYPE.md`: `../../LICENSE.md` → target does not exist
- Broken link in `03_JURISDICTIONS/TEMPLATE/README.md`: `./CONCORDANCE_BOT.md` → target does not exist
- Broken link in `03_JURISDICTIONS/TEMPLATE/README.md`: `./CONCORDANCE.md` → target does not exist
- Broken link in `06_RELEASES/RELEASE_PROCESS.md`: `...` → target does not exist
