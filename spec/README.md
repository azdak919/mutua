> Contenu fusionné depuis l'ancien dépôt mutua-spec (archivé) le 29 octobre 2026. Les RFC générés et le SOUL.md en double n'ont pas été repris : SOUL.md est à la racine de ce dépôt.

# Mutua Standard (`mutua-spec`)

Normative core of the Mutua ecosystem: principles, intents, governance process, and Standard RFCs.

**Not** the public marketing hub — that is [`azdak919/mutua`](https://github.com/azdak919/mutua).

**Dashboard :** [vue Standard dans Mutua Forge](https://azdak919.github.io/mutua/forge.html#standard)

## Constitution

The **canonical** `SOUL.md` lives in **[`azdak919/mutua`](https://github.com/azdak919/mutua/blob/main/SOUL.md)** (license: **CC-BY-SA-4.0**).

Public copy (GitHub Pages): [`https://azdak919.github.io/mutua/SOUL.md`](https://azdak919.github.io/mutua/SOUL.md).

This repository carries a **distributed copy** for offline reading of the Standard. CI compares against the published hub URL (open content; works even if the hub git repo is private). Edit SOUL only on `mutua`, wait for Pages deploy, then re-sync here.

## Layout

| Path | Role |
|------|------|
| `00_CORE/` | Foundational principles + `core_intents.json` |
| `01_GOVERNANCE/` | Roles, decisions, contribution |
| `02_LEGAL/` | Universal legal templates (planned) |
| `04_RFC/` | RFCs changing the *Standard* |
| `LICENSE.md` | multi-license matrix for this repo |
| `SOUL.md` | Distributed constitutional copy (synced from hub) |

## Ecosystem (owner: `azdak919`)

| Repo | Role |
|------|------|
| [mutua](https://github.com/azdak919/mutua) | Hub + canonical SOUL |
| [mutua-jurisdictions](https://github.com/azdak919/mutua-jurisdictions) | Local law modules |
| [mutua-studio](https://github.com/azdak919/mutua-studio) | Founder product |
| [mutua-ops](https://github.com/azdak919/mutua-ops) | Bots & CI factory |

## License

| Content | License |
|---------|---------|
| Standard prose, intents, RFCs, principles | CC-BY-SA-4.0 |
| Interop schemas and formats | Apache-2.0 |
| Scripts and validators | MPL-2.0 |

See [`LICENSE.md`](./LICENSE.md) and [LICENSING.md](https://github.com/azdak919/mutua/blob/main/LICENSING.md).

## Governance schemas

Jurisdiction-neutral structured governance:

- [`schemas/governance/organization-model.json`](./schemas/governance/organization-model.json)
- [`schemas/governance/common.json`](./schemas/governance/common.json)
- [`schemas/governance/resilience-report.json`](./schemas/governance/resilience-report.json)

See [`02_LEGAL/governance/README.md`](./02_LEGAL/governance/README.md).

## Validation locale

```bash
git diff --check
cmp SOUL.md ../mutua/SOUL.md
# or against the published open copy:
# curl -fsSL https://azdak919.github.io/mutua/SOUL.md | cmp - SOUL.md
```

Les validations de compatibilité des schémas et des packs s’exécutent depuis le dépôt frère `mutua-ops`. Responsabilité et contact : owner `azdak919`, changements via [CONTRIBUTING.md](./CONTRIBUTING.md).
