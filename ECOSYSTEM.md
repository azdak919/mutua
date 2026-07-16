# Mutua ecosystem map

**Owner:** `azdak919` (see `ecosystem.yaml`). No GitHub organization is required today.

## Repositories

### `mutua` — Hub (this repo, historical root)

- Original repo (`coop-os-draft` → `mutua`)
- Landing + canonical `SOUL.md`
- Full Git history of the monorepo era
- Tag `legacy-monorepo-final` = last unified tree

### `mutua-spec` — Standard

- Core intents, governance process, Standard RFCs, license
- Distributed `SOUL.md` copy (CI must match hub)
- History: `git filter-repo` from `mutua`

### `mutua-jurisdictions` — Law modules

- All leaves in one repo; each leaf is an LLM-local unit
- History: `git filter-repo` from `mutua` (`03_JURISDICTIONS` → root)

### `mutua-studio` — Product

- UI + compiler; consumes packs
- History: `git filter-repo` from `mutua` (`web/`, `index.html`)

### `mutua-ops` — Forge

- Bots + workflows + scripts
- Requires `MUTUA_*_ROOT` or sibling clones
- History: `git filter-repo` from `mutua`

### `mutua-legacy` — Archive

- Mirror of monorepo tip for archival browsing

## Pages

| Site | URL |
|------|-----|
| Hub | https://azdak919.github.io/mutua/ |
| Studio | https://azdak919.github.io/mutua-studio/ |

Future custom domains (`mutua.pro`, etc.) are undecided — do not hardcode them as live.

## Dependencies

```text
mutua-studio  --reads-->  packs (from jurisdictions via ops generation)
mutua-ops     --PRs---->  mutua-jurisdictions (+ rarely mutua-spec)
mutua-spec    --constrains--> jurisdictions (intent IDs)
mutua         --links-->  all (canonical SOUL)
```
