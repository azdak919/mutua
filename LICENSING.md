# Mutua licensing matrix (COSL-1.0)

**Canonical hub:** `azdak919/mutua`  
**License text:** [`LICENSE.md`](./LICENSE.md) — **Mutua License (COSL-1.0), Version 1.0 — Draft**  
**Maintainer named in license:** Charles Tison  
**Last text update (in file):** 2026-04-13  

This document does **not** rewrite COSL-1.0. It maps how that instrument interacts with the **multi-repo ecosystem** after the split from the unified monorepo (formerly `coop-os-draft` → `mutua`).

**Important:** COSL-1.0 is **not** described here as an OSI-approved or “standard open source” license. No such certification is claimed without independent evidence.

---

## 1. What COSL-1.0 currently covers (from the text itself)

The license defines **“The System”** as:

> the complete set of documents, templates, and frameworks constituting Mutua, including but not limited to: charter, foundational principles, governance structures, and operational guidelines.

### Rights granted (§2)

- Use for any lawful purpose  
- Copy and distribute original form  
- Modify for local needs / jurisdiction  
- Create derivative works  

…subject to the obligations below.

### Obligations (core of the instrument)

| Section | Obligation |
|---------|------------|
| **3.1 Attribution** | Notice: *“Based on Mutua — Licensed under COSL-1.0 — Charles Tison”* |
| **3.2 Share-Alike** | Modified Versions must be **publicly accessible**, document modifications, and use **same COSL-1.0** |
| **3.3 Operational transparency** | Adopting Orgs using Modified Versions must document deviations and make them accessible to members/stakeholders |
| **4 Core Protection** | Four elements may not be removed (purpose-driven mission, structured governance, economic accountability, indivisible reserves) — may be adapted if intent preserved |
| **5 Forks** | Traceability; no misrepresentation; no false official endorsement without Maintainer authorization |
| **6 Maintenance** | Designated Maintainer validates core evolutions; may accept or reject proposals |
| **7–8** | Warranty disclaimer; liability limitation |
| **9** | Adopting Org responsible for local legal conformity; license is not legal advice |
| **10** | Limited compatibility with **CC-BY-SA 4.0** under stated conditions; COSL prevails for governance/structure on conflict |
| **11** | Versioning of the license itself |
| **12** | Use constitutes acceptance |

### Explicit product of the license design (from preamble + obligations)

- Attribution  
- Share-alike of adaptations  
- Availability of improvements (via public Modified Versions + transparency)  
- Integrity of Core (Section 4)  
- Traceability of lineage and of adopting organizations (definitions + §3.2–3.3 + registry practice)

---

## 2. Ambiguities created by the multi-repo split

| Ambiguity | Detail |
|-----------|--------|
| **Scope of “The System”** | Historically one monorepo. After split: does “System” mean only Standard + jurisdictions, or also Studio UI code, Ops bots, generated packs, and the hub site? The text does not name software packages. |
| **Which git repo is the “original System”?** | Lineage points to the historical monorepo (`mutua` history + `legacy-monorepo-final`). Active content is now spread across five repos. |
| **Where do adopters publish?** | COSL requires public accessibility of Modified Versions and transparency; the monorepo had `08_ADOPTERS/`. That path was **dropped from the hub tree** during the split and is **restored** as `adopters/` on this hub. |
| **Generated packs / ODT exports** | Not named in COSL. Are they “Modified Versions,” mere outputs, or both? Needs human policy. |
| **SOUL.md** | Constitutional intent document; **not** a license. Relationship: SOUL guides behavior; COSL governs legal reuse of “the System.” |
| **Trademark / name “Mutua”** | Section 5 restricts false official endorsement; no separate trademark registration is documented here. |
| **Code vs documents** | Same COSL text was the only license file in the monorepo. Studio/Ops code may need a **distinct software license decision** without inventing one here. |
| **Draft status** | Header says **Version 1.0 — Draft**. Stability expectations for production reuse remain a human call. |

---

## 3. Explicit license file presence (audit)

| Repository | `LICENSE.md` / notice | Consistent with monorepo? |
|------------|----------------------|---------------------------|
| `azdak919/mutua` | **Yes** — full COSL-1.0 Draft | Canonical copy for hub |
| `azdak919/mutua-spec` | **Yes** — full COSL-1.0 Draft | Same instrument as historical System |
| `azdak919/mutua-jurisdictions` | **Yes** (placed: full COSL-1.0) | Was **missing** after split → corrected |
| `azdak919/mutua-studio` | **Yes** — pointer `LICENSE.md` + full text `LICENSE-COSL-1.0.md` | Was **missing** → corrected; **no silent relicense** |
| `azdak919/mutua-ops` | **Yes** — same pattern as Studio | Was **missing** → corrected; **no silent relicense** |
| `azdak919/mutua-legacy` | Full COSL-1.0 (archive monorepo tip) | Historical snapshot |

---

## 4. Matrix by component

### 4.1 Standard & normative documents (`mutua-spec`)

| Field | Value |
|-------|--------|
| **License (current)** | COSL-1.0 Draft (`LICENSE.md`) |
| **Scope** | Core principles, intents, governance process docs, Standard RFCs, charter materials |
| **Status** | **Draft** (license header); normative content evolves by RFC |
| **Attribution** | §3.1 required on use/distribution |
| **Share-alike** | §3.2 on Modified Versions |
| **Modifications** | Permitted; Core Protection §4; Maintainer process §6 for core framework |
| **Generated artefacts** | N/A (source normative) |

### 4.2 Jurisdiction modules (`mutua-jurisdictions`)

| Field | Value |
|-------|--------|
| **License (current)** | COSL-1.0 Draft (`LICENSE.md`) — **primary candidate preserved** for local expressions of the System |
| **Scope** | Concordance, templates, lexicons, bot configs, registry, jurisdiction RFCs/releases notes |
| **Status** | **Draft** license; leaf content grades S0–S3 are **maturity**, not license status |
| **Attribution** | §3.1 |
| **Share-alike** | §3.2 strongly relevant (local adaptations) |
| **Modifications** | Local adaptation expected; must not remove Core Protection intent |
| **Generated artefacts** | Runtime packs derived from these modules — see §4.6 |

### 4.3 Mutua Studio code (`mutua-studio`)

| Field | Value |
|-------|--------|
| **License (current)** | **Unresolved relicense** — historical System under COSL-1.0 Draft (`LICENSE-COSL-1.0.md`); `LICENSE.md` points here and to this matrix |
| **Scope** | UI, wizard, compiler JS, design system, i18n client code |
| **Status** | **Pending human decision** (keep COSL / dual-license / software-specific license) |
| **Attribution** | Preserve project attribution until decided otherwise |
| **Share-alike** | If COSL remains sole license, §3.2 may apply to Modified Versions of the software as part of “the System” — **interpretive risk** |
| **Modifications** | Technically unrestricted by a second license; legally tied to COSL interpretation |
| **Generated artefacts** | User-exported handbooks — see §4.6 |

### 4.4 Mutua Ops bots (`mutua-ops`)

| Field | Value |
|-------|--------|
| **License (current)** | Same as Studio: COSL-1.0 Draft historical + pointer; **no silent relicense** |
| **Scope** | Python bots, CI workflows, generator scripts |
| **Status** | **Pending human decision** for software-specific terms |
| **Attribution / share-alike / modifications** | Same interpretive issues as Studio if COSL is sole instrument |
| **Generated artefacts** | CI patches, packs written into Studio — licensing follows source + policy |

### 4.5 Public site / hub (`mutua`)

| Field | Value |
|-------|--------|
| **License (current)** | COSL-1.0 Draft on hub materials that are part of the System; site HTML is project communication |
| **Scope** | Landing, ecosystem docs, **canonical SOUL.md**, governance entry, **adopters registry** |
| **Status** | COSL Draft for System docs; SOUL is constitution not license |
| **Attribution** | §3.1 when redistributing System materials |
| **Share-alike** | Applies to Modified Versions of System docs |
| **SOUL.md** | Not dual-licensed separately; treat as project constitution; do not treat as allowing removal of Core Protection via SOUL edits alone |
| **Brand “Mutua”** | §5 false endorsement limits; no separate trademark file in-repo |

### 4.6 Generated packs & user exports

| Field | Value |
|-------|--------|
| **License (current)** | **Not explicitly defined** in COSL text by name (“pack”, “ODT”, “runtime-packs.json”) |
| **Working interpretation (non-binding)** | Packs are **derived views** of jurisdiction + Standard inputs; they are not a second SSOT |
| **Status** | **Needs human policy** |
| **Attribution** | Safe practice: include §3.1 notice in exports and pack metadata |
| **Share-alike** | If a pack embeds Modified Version of templates, §3.2 may be triggered for that content |
| **User’s filled-in co-op documents** | User’s own organizational documents after filling blanks are primarily the user’s; COSL still governs reuse of Mutua templates/structure they embed — **edge case for counsel** |

### 4.7 Adopters registry

| Field | Value |
|-------|--------|
| **Location (current)** | [`adopters/`](./adopters/) on **this hub** (restored after split) |
| **Historical location** | `08_ADOPTERS/` in monorepo (`legacy-monorepo-final`) |
| **COSL link** | Supports §3.2 public accessibility and §3.3 transparency practice |
| **Content status** | Registry instructions present; **no third-party adopter folders** committed yet (examples lived under Operations EXAMPLES, not as COSL registrations) |

---

## 5. What COSL-1.0 does **not** automatically do

| Claim | Fact from text |
|-------|----------------|
| Forbids commercial use | **No** — §2 allows any lawful purpose |
| Forbids modification | **No** — §2.3–2.4 allow modify and derivatives |
| Requires pre-approval to use | **No** for ordinary use; §5 requires authorization only to claim **official** Mutua; §6 Maintainer gate is for **core framework evolution**, not day-to-day adoption |
| OSI Approved Open Source™ | **Not claimed** in-repo |
| Guarantees legal compliance of co-ops | **No** — §7–9 disclaim |

---

## 6. Clauses that may surprise or burden (flag for humans)

| Clause | Why it matters |
|--------|----------------|
| **§3.2 public accessibility of every Modified Version** | Stronger than many “source available” norms; may conflict with private internal forks of the framework |
| **§3.2 same license only** | Hard copyleft for “the System”; combining with proprietary stacks needs care |
| **§3.3 member-accessible deviation docs** | Operational duty on adopting organizations, not only on git publishers |
| **§4 Core Protection non-removable** | Limits how far a “fork” can strip governance DNA and still claim compliance |
| **§5 “official version” authorization** | Maintainer control over branding/official status |
| **§6 Maintainer may reject core modifications** | Centralized gate for Standard evolution (governance concentration risk / bus factor) |
| **§10 COSL vs CC-BY-SA conflict rule** | Custom compatibility; not a general multi-license story |
| **Draft status** | Counterparties may refuse reliance until “stable” |
| **§12 use = acceptance** | Broad acceptance theory — enforceability is a legal question, not asserted here |

These are **signals for decision-makers**, not recommendations to change the text.

---

## 7. Decisions that require a human (do not auto-resolve)

1. Confirm that **jurisdiction modules** remain under **COSL-1.0 only**.  
2. Decide whether **Studio** and **Ops** software stay under COSL-1.0, use dual licensing, or adopt a separate software license (without implementing a switch here).  
3. Define licensing of **runtime packs** and **user-exported handbooks** (metadata notices, SPDX fields).  
4. Confirm **adopters/** on the hub as the COSL public registry path (vs a future `mutua-adopters` repo).  
5. Whether to mark COSL **stable** vs keep **Draft**, and who may amend the license text.  
6. Trademark / name policy beyond §5.  
7. Whether Maintainer role in §6 maps to a multi-person foundation or remains individual.

---

## 8. Inconsistencies found and corrected in this pass

| Issue | Correction |
|-------|------------|
| `mutua-jurisdictions` had **no** LICENSE file after split | Added full `LICENSE.md` (COSL-1.0 Draft) |
| `mutua-studio` / `mutua-ops` had **no** LICENSE file | Added `LICENSE.md` (status + pointer) + `LICENSE-COSL-1.0.md` (full text) |
| Adopters registry **absent** from active hub after split | Restored [`adopters/README.md`](./adopters/README.md) from monorepo history |
| No single multi-repo license map | Added this **`LICENSING.md`** |
| READMEs lacked reuse guidance | “License and reuse” sections added (hub + siblings) |

**Not changed:** wording of COSL-1.0 obligations; no relicense to MIT/Apache/GPL/AGPL.

---

## 9. How to cite

```text
Based on Mutua — Licensed under COSL-1.0 — Charles Tison
```

Canonical constitution of intent: [`SOUL.md`](./SOUL.md)  
Canonical license text: [`LICENSE.md`](./LICENSE.md)  
This matrix: [`LICENSING.md`](./LICENSING.md)

---

*End of licensing matrix. Amend only with explicit human decision when changing license *policy*; amend LICENSE.md only with explicit human decision when changing license *text*.*
