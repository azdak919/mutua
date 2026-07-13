# COOP-OS — co-operative governance under local law

**Version:** 1.1-field  
**Maintainer:** Charles Tison  
**License:** [COSL-1.0](./LICENSE.md)

> Open governance framework for co-operatives. Same Core principles worldwide;  
> **local statute always wins**. The web tool compiles a **member handbook** (ODT).  
> Not legal advice — have counsel review before filing.

---

## 1. What is COOP-OS?

COOP-OS is a modular **governance compiler** for co-operatives (the “OS” is a metaphor).  
It produces field manuals from a universal Core + jurisdiction packs.

- **Replicable** — any co-op, any mapped jurisdiction  
- **Multi-level** — national, state/provincial, sectoral, optional EU SCE  
- **G20-ready** — packs auto-generated from [`03_JURISDICTIONS/G20_REGISTRY.json`](./03_JURISDICTIONS/G20_REGISTRY.json)  
- **Unattended** — CI regenerates packs/hub weekly if the registry changes  

### Field use (handbook)

```bash
# from repo root
python3 -m http.server
```

1. Open `index.html`  
2. Pick a jurisdiction (4 **live** Canada packs, or any **G20 draft** pack)  
3. Four steps → download ODT  

Universal entry: `web/generate.html?jur=fr` (or `de`, `us-ny`, `au-nsw`, …).

| Status | Meaning |
|---|---|
| **live** | Deeper local rules (e.g. QC reserve floors) |
| **field draft** | Full structure + Core safeguards + local law pointer — review before filing |

### Unattended maintenance (no maintainer required)

```bash
python3 scripts/generate_g20_runtime.py          # packs + hub from registry
python3 scripts/scaffold_g20_jurisdictions.py    # module folders for bots
python3 07_AUTOMATION/BOTS/intent_propagation_bot.py
python3 07_AUTOMATION/BOTS/repo_health_bot.py
```

CI: `.github/workflows/g20-runtime.yml` (weekly + manual).  
Manifest: `03_JURISDICTIONS/RUNTIME_MANIFEST.json`.

---

## 2. Design Principles

COOP-OS is grounded in three operational principles:

- **Evidence-based decision-making** — Decisions are grounded in verifiable facts and structured reasoning, not assumptions or precedent alone. Every governance choice should be traceable to a clear rationale.
- **Institutional neutrality** — The framework serves the organization's stated mission and the collective interest of its members. Governance structures are designed to resist capture by any individual, faction, or external influence.
- **Deliberative process** — Critical decisions follow structured reflection periods to prevent reactive or emotionally driven outcomes. Speed is never prioritized over soundness.

---

## 3. Directory Structure

The repository follows a modular hierarchy designed for clarity and maintainability.
The numbered folders (`00_` through `06_`) contain governance and organizational documents —
the actual product. `07_AUTOMATION/` contains maintenance tooling and is clearly separated
from the governance layer.

For a detailed explanation of the project's purpose and structure — especially useful for
AI tools and automated agents — see [`AGENTS.md`](./AGENTS.md).

```text
COOP-OS/
├── 00_CORE/           # Foundational elements (Mission, Charter, Core Principles)
├── 01_GOVERNANCE/     # Governance mechanics (Roles, Decision-making, Accountability)
├── 02_LEGAL/          # Legal framework templates (Bylaws, Internal regulations)
├── 03_JURISDICTIONS/  # Jurisdiction-specific adaptations (e.g., Quebec, EU, etc.)
├── 04_RFC/            # Requests for Comments — proposals for system evolution
├── 05_OPERATIONS/     # Operational templates (Meetings, Reporting, Processes)
├── 06_RELEASES/       # Versioned stable snapshots of the System
├── 07_AUTOMATION/     # Maintenance scripts — monitors law changes, auto-generates RFCs
├── 08_ADOPTERS/       # Registry of organizations that have adopted COOP-OS
└── 99_ARCHIVE/        # Deprecated documents and historical records
```

---

## 4. Core Protection

Certain elements are considered foundational and cannot be removed from any implementation. They may be adapted to local context, but their intent must be preserved:

1. **Purpose-driven mission** — The cooperative exists to serve a defined collective purpose.
2. **Structured governance** — Decision-making follows a documented, accountable framework.
3. **Economic accountability** — Members bear meaningful responsibility proportional to their participation.
4. **Indivisible reserves** — A portion of surplus is allocated to reserves that cannot be distributed to individuals.

See [Section 4 of the COSL-1.0](./LICENSE.md) for the full legal formulation.

---

## 5. How to Adopt

1. **Read the Core** — Start with `00_CORE/` to understand the foundational principles.
2. **Review Governance** — Examine `01_GOVERNANCE/` for the decision-making and accountability structures.
3. **Localize** — Use `03_JURISDICTIONS/` to find or create an adaptation for your legal context. If your jurisdiction is not yet covered, you can contribute one (see Section 7).
4. **Adapt Legal Documents** — Use `02_LEGAL/` as templates and adjust to comply with local cooperative law.
5. **Implement Operations** — Deploy templates from `05_OPERATIONS/` for day-to-day management.
6. **Attribute** — Include the required COSL-1.0 attribution in your documentation.
7. **Register** — Once your adapted documents are ready, publish them in `08_ADOPTERS/` by submitting a pull request (see [`08_ADOPTERS/README.md`](./08_ADOPTERS/README.md) for instructions). This satisfies the COSL-1.0 share-alike requirement and adds your cooperative to the community registry.

---

## 6. Versioning and Releases

Stable versions of the framework are published in `06_RELEASES/` as numbered snapshots.

The versioning follows a simple scheme:

- **Major versions** (1.0, 2.0) — Structural changes to the core framework.
- **Minor versions** (1.1, 1.2) — Additions, clarifications, or new jurisdiction modules.
- **Drafts** — Working documents not yet validated by the Maintainer.

---

## 7. Contributing

COOP-OS evolves through a structured proposal process:

1. **Submit an RFC** — Create a proposal in `04_RFC/` following the provided template.
2. **State the change clearly** — What is being modified and why.
3. **Provide a rationale** — Ground your proposal in evidence or operational experience.
4. **Allow review** — Proposals are reviewed by the Maintainer and, where applicable, by the community.

All contributions must comply with the [COSL-1.0](./LICENSE.md) license.

---

## 8. Roadmap

- [x] Complete `00_CORE/` foundational documents
- [x] Draft initial governance mechanics in `01_GOVERNANCE/`
- [x] Create Quebec jurisdiction module (`03_JURISDICTIONS/CA/QC/`)
- [x] Publish RFC template in `04_RFC/`
- [x] Release version 1.0-beta (CA/QC module)
- [x] Release version 1.1-beta (CA/QC module — minor auto-release)
- [x] Add example adopter in `05_OPERATIONS/EXAMPLES/` (Les Érables QC)
- [ ] Complete `02_LEGAL/` universal templates
- [ ] Complete `05_OPERATIONS/` operational templates
- [ ] Grow `08_ADOPTERS/` registry with real-world cooperative implementations

---

## 9. Contact

**Maintainer:** Charles Tison
**Project:** COOP-OS — Cooperative Operating System

---

> *"Based on the Cooperative OS — Licensed under COSL-1.0 — Charles Tison"*
