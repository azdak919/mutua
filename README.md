# Mutua

**Clear co‑operatives under the law of their place.**

> Mutua helps people found and run a co‑operative under local law, with internal rules that are coherent, predictable, and hard to capture.

This repository is the **public hub** of the Mutua ecosystem — vision, onboarding, and the front door.  
It is **not** the place for jurisdiction law modules, the product compiler, or bots.

## Start here (≈ 15 minutes)

| Time | Do this |
|------|---------|
| 3 min | Skim this README + [ECOSYSTEM.md](./ECOSYSTEM.md) |
| 5 min | Open the [landing page](./index.html) (`python3 -m http.server`) |
| 7 min | Read the Constitution: [`SOUL.md`](./SOUL.md) (canonical also in [mutua-spec](https://github.com/azdak919/mutua-spec)) |

## Why Mutua?

Founders hit structural fog: expensive counsel too early, Word templates that lie, rules that contradict each other, organizations that get captured. Mutua attacks the fog — **not** by inventing parallel law, but by making local law **intelligible and actionable** around a stable Core of intents.

## What Mutua is / is not

| Is | Is not |
|----|--------|
| Open protocol + studio for co‑ops | Political movement |
| Local-law first | Official source of law |
| Coherent document packs | Automatic compliance guarantee |
| Bots for maintenance | AI that replaces lawyers |

## Ecosystem repositories

| Repository | Responsibility |
|------------|----------------|
| **[mutua](https://github.com/azdak919/mutua)** *(this repo)* | Hub, vision, site, contributor map |
| **[mutua-spec](https://github.com/azdak919/mutua-spec)** | Constitution (`SOUL.md`) + Standard (Core, governance, RFCs, license) |
| **[mutua-jurisdictions](https://github.com/azdak919/mutua-jurisdictions)** | Local law modules, G20 registry, releases |
| **[mutua-studio](https://github.com/azdak919/mutua-studio)** | Founder product: hub UI, wizard, compiler |
| **[mutua-ops](https://github.com/azdak919/mutua-ops)** | Bots, scripts, GitHub Actions, LLM work packages |

```text
Local statute  →  Mutua Standard intents  →  Jurisdiction pack  →  Studio documents
                      ↑ SOUL.md (constitution)
                      ↑ bots maintain; humans arbitrate law
```

## For founders

1. Open **[mutua-studio](https://github.com/azdak919/mutua-studio)**  
2. Choose your jurisdiction (check maturity grade)  
3. Complete the guided path  
4. Export documents + validation dossier  
5. Review with a qualified professional before filing  

## For contributors

See [CONTRIBUTING.md](./CONTRIBUTING.md).  
Pick a surface: Standard, a jurisdiction leaf, Studio UX, or Ops bots — **never edit three worlds in one PR**.

## Constitution

**[`SOUL.md`](./SOUL.md)** is the Constitution of the project.  
Before any material change, apply the **coherence test** (§11).

## License

See [LICENSE.md](./LICENSE.md) (COSL‑1.0). Normative copy also ships with [mutua-spec](https://github.com/azdak919/mutua-spec).

## Status

Ecosystem split executed from the former monorepo. Full pre-split history remains in this repository’s git history. Active development of law modules, product, and bots happens in the dedicated repos above.
