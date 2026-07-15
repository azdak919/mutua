# AGENTS.md — Context for AI tools and automated agents

This file is intended for AI assistants (GitHub Copilot, Claude, ChatGPT, and others)
working in or contributing to this repository.

---

## What COOP-OS is — and is not

**COOP-OS is not a software product for end users, and not a Word-style document generator.**

The name "Operating System" is an organizational metaphor, not a technical claim.
COOP-OS is a **modular governance framework** — a structured set of documents,
templates, and legal adapters that any cooperative enterprise can adopt to govern itself.

The web handbook path is a **governance compiler** (IR → jurisdiction → editorial → render).
See `web/assets/compiler/README.md`. User-facing manuals must not expose internal
architecture (Core paths, bots, pipeline names).

**G20 scale-out:** `03_JURISDICTIONS/G20_REGISTRY.json` maps every G20 member’s co-op law
**level** (national vs subnational vs sectoral). Canada-style provincial leaves are
first-class. Scaffold with `scripts/scaffold_g20_jurisdictions.py`. Do not invent
statute text; `status: scaffold` modules wait for real concordance before `live`.

### Unattended Mutua packs (save maintainer / LLM tokens)

Do **not** hand-edit per-jurisdiction placeholders or type lists in the web UI.

| What | Who fills it | Command / bot |
|---|---|---|
| Co-op **types** (local law catalogue) | `resolve_coop_types()` in runtime generator | `python3 scripts/generate_g20_runtime.py` |
| Place **examples** (cities, regions, sample name) | `build_place_examples()` + `PLACE_CATALOG` | same |
| Hub cards + flags | `hub-index.json` + `MutuaJurUI` | same + CI `g20-runtime.yml` |
| Isolation (no Ontario on AU, no QC triad leak) | `check_pack_isolation.py` | run after generate |

Optional leaf override in the registry only when needed:

```json
"examples": { "cities": "…", "regions": ["…"], "name": "…", "activity": "…" }
```

Weekly CI: `.github/workflows/g20-runtime.yml` regenerates packs unattended.

Think of it as the equivalent of an OS for organizations:
- `00_CORE/` is the kernel — the non-negotiable foundational principles.
- `01_GOVERNANCE/` is the process scheduler — authority, roles, and decision-making.
- `02_LEGAL/` and `03_JURISDICTIONS/` are device drivers — adapters to local legal systems.
- `04_RFC/` is the patch system — a structured process for evolving the framework.
- `05_OPERATIONS/` is the user space — operational templates for day-to-day management.
- `06_RELEASES/` is the release track — versioned stable snapshots.
- `07_AUTOMATION/` is the maintenance tooling — scripts that help keep legal references current.
- `08_ADOPTERS/` is the community registry — organizations that have adopted COOP-OS and published their adapted statutes.

The **core product** is the governance documents (Markdown files). A new cooperative
adopts COOP-OS by reading, adapting, and implementing those documents — not by running code.

---

## Repository structure summary

Each numbered directory contains a `README.md` with a short description.
The full annotated map with completion status is in `TREE.md`.

```text
COOP-OS/
├── 00_CORE/              Foundational principles: mission, charter, core values
├── 01_GOVERNANCE/        Governance mechanics: roles, decision process, contribution
├── 02_LEGAL/             Jurisdiction-agnostic legal templates (bylaws, internal rules)
├── 03_JURISDICTIONS/     Jurisdiction-specific modules (e.g. CA/QC)
│   └── CA/QC/            Quebec module: legal concordance, bylaws, internal rules,
│                         language compliance, lexicon, bot-parseable state files
├── 04_RFC/               Request for Comments — proposals for framework evolution
├── 05_OPERATIONS/        Operational document templates and toolbox
│   ├── TOOLBOX/          Software and tool recommendations
│   └── EXAMPLES/         Example adopter documents for reference
├── 06_RELEASES/          Versioned stable snapshots of the framework
├── 07_AUTOMATION/        Maintenance scripts — NOT part of the governance framework
│   └── BOTS/             Python bots that monitor law changes and trigger RFCs
├── 08_ADOPTERS/          Registry of organizations that have adopted COOP-OS
│   └── <SLUG_JUR>/       Each adopter has its own subfolder with completed statutes
├── 99_ARCHIVE/           Deprecated documents and historical records
├── AGENTS.md             This file
├── LICENSE.md            COSL-1.0 — Cooperative Operating System License
├── README.md             Project overview and adoption guide
└── TREE.md               Annotated repository map with completion status
```

---

## Automation scripts — what they do and what they are not

The Python scripts in `07_AUTOMATION/BOTS/` are **maintenance helpers**, not product code.
Their sole purpose is to reduce the manual effort of tracking law changes:

- **`concordance_bot.py`** — Monitors cooperative law source pages for each jurisdiction.
  When content changes, it auto-generates an RFC draft and a GitHub issue for human review.
  RFCs go to the **jurisdiction-local `RFC/` folder** (e.g. `03_JURISDICTIONS/CA/QC/RFC/`).
- **`language_compliance_bot.py`** — Monitors language law source pages (e.g. Charte de la
  langue française in Quebec). Also checks organization-size thresholds to flag newly
  applicable obligations. RFCs go to the **jurisdiction-local `RFC/` folder**.
- **`repo_health_bot.py`** — Scans the repository for structural issues: broken internal
  Markdown links, missing required jurisdiction files, missing RFC subdirectories,
  missing `REF/BLUEPRINT.json`, and RFC template availability. When issues are found,
  it generates an RFC in **`04_RFC/`** (main-project RFC) and opens a GitHub issue.
  Inspired by copyleft link-checking tools (GPL v2 spirit). Runs weekly via
  `repo-health-bot.yml`.
- **`release_bot.py`** — Monitors governance document changes per jurisdiction and
  generates minor-version release files. On first run (no prior state), it initializes
  the baseline hash without generating a release to prevent false positives.
- **`meta_bot.py`** — *Watches the watchers (Quis custodiet ipsos custodes?).* Audits
  the health of all other bots: stale states, never-run bots, missing
  `REF/BLUEPRINT.json`, and corrupted state JSON. Also checks intent-propagation
  baseline and `INTENT_MAP.md` presence. Generates a main-project RFC in
  `04_RFC/` when issues are found. Runs weekly via `meta-bot.yml`.
- **`intent_propagation_bot.py`** — Bidirectional **intent** flow (top-down /
  bottom-up / lateral) using `00_CORE/core_intents.json` and each jurisdiction’s
  `INTENT_MAP.md`. Opens RFCs so improvements in one place can be understood
  elsewhere **without** pasting foreign statute text. **Local concordance and
  language bots remain authoritative** for each jurisdiction’s particularities.
  Workflow: `intent-propagation-bot.yml`.
- **`bot_utils.py`** — Shared utilities (fetching, hashing, RFC generation, git, GitHub API).

These scripts are triggered by GitHub Actions workflows in `.github/workflows/`.
They write state to `03_JURISDICTIONS/**/.bot_state/` (and
`07_AUTOMATION/.bot_state/` for intent propagation), committed to the repo.

**Do not treat these scripts as the primary output of the project.**
The primary output is the governance framework documents.

---

## How intent and law changes flow through the system

### External law (jurisdiction-primed)

```
External law source (e.g. LégisQuébec)
        │
        ▼
concordance_bot / language_compliance_bot (THIS jurisdiction only)
        │
        ▼
RFC in 03_JURISDICTIONS/<jur>/RFC/ + GitHub issue
        │
        ▼
Maintainer reviews — local law always wins
```

### Intent propagation (project alpha ↔ all jurisdictions)

```
Human edits Core  ──top-down──►  RFCs in every jurisdiction INTENT_MAP / templates
                              (adapt expression; local bots still gate law)

Human edits one jurisdiction INTENT_MAP / statutes
        │
        ├─ local_expression ──lateral──► sibling RFCs (same intent_id, their law)
        │
        └─ core_candidate ──bottom-up──► 04_RFC/ main proposal → Core after review
                                              │
                                              └── then top-down again
```

Stable intent IDs live in `00_CORE/core_intents.json`.  
See `07_AUTOMATION/TOP_DOWN_ADAPTATION.md`.

---

## Key concepts for AI contributors

| Concept | What it means |
|---|---|
| **Core** | The non-negotiable foundational layer (`00_CORE/`). Do not propose changes that weaken it. |
| **RFC** | The only legitimate way to propose changes to the framework. Use the template in `04_RFC/`. |
| **Main-project RFC** | A proposal to change the COOP-OS framework itself. Stored in `04_RFC/`. |
| **Jurisdiction RFC** | A bot-generated RFC triggered by a local law change. Stored in `03_JURISDICTIONS/<jur>/RFC/`, not in `04_RFC/`. |
| **Jurisdiction module** | A folder under `03_JURISDICTIONS/` adapting the universal framework to a local legal system. |
| **REF/** | A per-jurisdiction folder of stable reference files: `BLUEPRINT.json` (machine-readable metadata) and `AI_PROMPT.md` (ready-to-use AI prompts for adopters). Not auto-updated by bots. |
| **BLUEPRINT.json** | Machine-readable jurisdiction metadata in `REF/`. Describes laws, documents, language policy, and templates. Template at `03_JURISDICTIONS/TEMPLATE/BLUEPRINT.json.template`. |
| **_BOT.md / governance doc pairing** | Every governance doc (e.g. `CONCORDANCE.md`) must reference its `_BOT.md` counterpart, and vice versa. `_BOT.md` files always have an **English title** for bot compatibility; values may be in the jurisdiction language. |
| **Concordance** | The mapping between COOP-OS concepts and local legal equivalents. |
| **72-hour cooling-off** | Mandatory reflection period before any major decision is finalized. |
| **Maintainer** | A role, not a person per se. Authority is earned through contribution, not assigned. |
| **COSL-1.0** | The project's own license — cooperative-aligned, share-alike, with core protections. |
| **Adopter** | An organization that has implemented COOP-OS and published its adapted documents in `08_ADOPTERS/`. |

---

## What to do and not do when contributing

**Do:**
- Treat all Markdown files in `00_CORE/` through `06_RELEASES/` as governance documents,
  not software documentation.
- Follow the RFC process for any proposed structural changes.
- Maintain the CAPS naming convention for all folders.
- Keep legal references language-accurate (French for Quebec law, English for the framework).

**Do not:**
- Add software dependencies or infrastructure unless they serve the automation layer (`07_AUTOMATION/`).
- Modify core principles (`00_CORE/`) without following the amendment process in the Charter.
- Conflate the automation bots with the governance framework — they serve it, they are not it.
- Introduce proprietary tooling that would undermine data sovereignty (see `05_OPERATIONS/TOOLBOX/`).

---

*This file is maintained as part of COOP-OS and governed by the [COSL-1.0](./LICENSE.md).*
