# AGENTS.md — for AI tools working on Mutua

## Constitution

Read [`SOUL.md`](./SOUL.md) first. Apply the coherence test before material edits.

## Ecosystem (do not load everything)

| Repo | Responsibility |
|------|----------------|
| [mutua](https://github.com/azdak919/mutua) | Hub only |
| [mutua-spec](https://github.com/azdak919/mutua-spec) | SOUL + Standard |
| [mutua-jurisdictions](https://github.com/azdak919/mutua-jurisdictions) | Law modules |
| [mutua-studio](https://github.com/azdak919/mutua-studio) | Product UI/compiler |
| [mutua-ops](https://github.com/azdak919/mutua-ops) | Bots & CI |

**Work in one repo per task.** LLM context must be a [work package](https://github.com/azdak919/mutua-ops/blob/main/docs/WORK_PACKAGES.md).

## Hard rules

1. Local law always wins.  
2. Never copy statute text across jurisdictions.  
3. Never invent a second source of truth.  
4. Bots propose; humans decide legal substance.  
5. No “guaranteed compliance” language.

## Map

See [ECOSYSTEM.md](./ECOSYSTEM.md).
