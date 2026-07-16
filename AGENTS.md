# AGENTS.md — AI tools on Mutua

## Constitution

Canonical: [`SOUL.md`](./SOUL.md) in **this repo** (`azdak919/mutua`).  
Apply the coherence test before material edits.

## Historical fact

This repo is the **original** project repository (formerly `coop-os-draft`).  
Sibling repos were extracted with `git filter-repo` after the monorepo era.

## Ecosystem (owner `azdak919` only)

| Repo | Role |
|------|------|
| mutua | Hub + canonical SOUL |
| mutua-spec | Standard |
| mutua-jurisdictions | Law modules |
| mutua-studio | Product |
| mutua-ops | Bots |

Work in **one repo per task**. LLM context = [work package](https://github.com/azdak919/mutua-ops/blob/main/docs/WORK_PACKAGES.md).

## Hard rules

1. Local law always wins.  
2. Never copy statute text across jurisdictions.  
3. Never invent a second source of truth.  
4. Edit SOUL only here; never only on mutua-spec.  
5. No `mutua-org` — it does not exist.
