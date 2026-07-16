# Mutua

**Clear co‑operatives under the law of their place.**

> Mutua helps people found and run a co‑operative under local law, with internal rules that are coherent, predictable, and hard to capture.

## This repository’s identity

`azdak919/mutua` is the **original historical repository** of the project.

1. Created as **`coop-os-draft`**
2. Renamed to **`mutua`**
3. Later **split** into an ecosystem (`mutua-spec`, `mutua-jurisdictions`, `mutua-studio`, `mutua-ops`)

It is **not** a greenfield “empty hub”. It keeps the **full Git history** of the unified project.  
Active product/law/bot development now happens in the sibling repositories; this repo is the **public front door**.

| Marker | Meaning |
|--------|---------|
| Tag [`legacy-monorepo-final`](https://github.com/azdak919/mutua/releases/tag/legacy-monorepo-final) | Last unified monorepo tree (pre-hub split) |
| [`mutua-legacy`](https://github.com/azdak919/mutua-legacy) | Optional archival mirror of that monorepo tip |

**GitHub owner:** `azdak919` only (no `mutua-org` organization).

## Start here (≈ 15 minutes)

| Time | Do this |
|------|---------|
| 3 min | This README + [ECOSYSTEM.md](./ECOSYSTEM.md) |
| 5 min | [Landing](./index.html) or https://azdak919.github.io/mutua/ |
| 7 min | Constitution: [`SOUL.md`](./SOUL.md) **(canonical)** |

## Ecosystem

| Repository | Responsibility |
|------------|----------------|
| **[mutua](https://github.com/azdak919/mutua)** *(this repo)* | Hub, landing, **canonical SOUL**, governance entry |
| **[mutua-spec](https://github.com/azdak919/mutua-spec)** | Mutua Standard (Core, RFCs, license); distributed SOUL copy + CI sync |
| **[mutua-jurisdictions](https://github.com/azdak919/mutua-jurisdictions)** | All jurisdiction modules (single repo) |
| **[mutua-studio](https://github.com/azdak919/mutua-studio)** | Founder product (wizard & compiler) |
| **[mutua-ops](https://github.com/azdak919/mutua-ops)** | Bots, CI, work packages |
| **[mutua-legacy](https://github.com/azdak919/mutua-legacy)** | Archive of monorepo tip |

Config: [`ecosystem.yaml`](./ecosystem.yaml) (`github_owner: azdak919`).

## What this hub must / must not contain

**Must:** landing, README, ecosystem map, canonical `SOUL.md`, governance orientation, links.

**Must not:** full jurisdiction corpus, Studio compiler as product home, active bot code, duplicated packs as SSOT.

## For founders

1. https://azdak919.github.io/mutua-studio/  
2. Choose jurisdiction · check grade · guided path · export · professional validation  

## Constitution

**[`SOUL.md`](./SOUL.md) is the only editable Constitution.**  
`mutua-spec` carries a distributed copy checked by CI.

## License

[LICENSE.md](./LICENSE.md) (COSL‑1.0).

## License and reuse

- **License text (COSL-1.0 Draft):** [`LICENSE.md`](./LICENSE.md)
- **Multi-repo licensing matrix:** [`LICENSING.md`](./LICENSING.md)
- **Constitution (not a license):** [`SOUL.md`](./SOUL.md)
- **Adopters registry (COSL transparency surface):** [`adopters/`](./adopters/)

COSL-1.0 is the historical and still-published project license instrument. It is **not** described here as OSI-approved. Do not relicense without an explicit human decision. See `LICENSING.md` for per-repo scope, share-alike, and open questions.
