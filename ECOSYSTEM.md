# Mutua ecosystem map

Read this after the hub README. Goal: understand responsibilities in **under ten minutes**.

## Repositories

### `mutua` — Hub (this repo)

- Landing (`index.html`)
- Vision & onboarding docs
- Pointer to Constitution
- **Does not** ship jurisdiction sources, compiler runtime, or bot code as product

### `mutua-spec` — Constitution & Standard

- `SOUL.md` — constitutional intent
- `00_CORE/` — principles + `core_intents.json`
- `01_GOVERNANCE/` — roles & process
- `02_LEGAL/` — universal templates (planned)
- `04_RFC/` — changes to the *standard*
- `LICENSE.md` — COSL‑1.0

**Versioning:** semantic versions of the Standard (`SPEC-x.y.z`).  
**Breaking intent changes** require RFC + human quorum — never bots alone.

### `mutua-jurisdictions` — Local law knowledge

- One folder tree per place (`CA/QC`, `FR`, `AU/NSW`, …)
- Concordance, templates, bot configs, blueprints
- `G20_REGISTRY.json`, runtime manifests, releases

**Versioning:** per-leaf semver when packs publish.  
**Grades:** S0 scaffold → S1 mapped → S2 reviewed → S3 certified → SX deprecated.

### `mutua-studio` — Product

- Public hub UI + multi-step wizard
- Governance compiler (IR → jurisdiction → render)
- Consumes **packs**; does not own statute text

**Versioning:** app releases independent of law packs (pin pack versions).

### `mutua-ops` — Maintenance factory

- Python bots + GitHub Actions + generator scripts
- LLM **work package** contract (local context only)
- Policies for auto-merge vs human gates

## Dependencies

```text
mutua-studio  --reads-->  packs derived from mutua-jurisdictions
mutua-ops     --PRs---->  mutua-jurisdictions, mutua-spec (rare)
mutua-spec    --constrains--> all leaves (intent IDs)
mutua         --links-->  all (no runtime dependency)
```

## Releases

| Artifact | Produced by | Consumed by |
|----------|-------------|-------------|
| Standard tag | humans on mutua-spec | leaf `spec_compat`, docs |
| Jurisdiction release notes | release bot + humans | Atlas / Studio badges |
| Runtime packs | ops scripts / CI | Studio |
| Studio app | studio CI | founders |

## Single source of truth rules

1. **SOUL / intents** → mutua-spec only  
2. **Statute mapping for a place** → that leaf only  
3. **UI strings & compiler** → mutua-studio only  
4. **Bot code** → mutua-ops only  
5. Everything else is a **derived view** or a **link**

## For LLMs

Never load the whole ecosystem. Use a [work package](https://github.com/azdak919/mutua-ops/blob/main/docs/WORK_PACKAGES.md) scoped to one leaf or one intent.
