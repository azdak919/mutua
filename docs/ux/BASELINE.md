# Baseline UX — 2026-07-15

This is a factual automated and visual baseline, not user research.

## Surfaces observed

- Hub: `/work/index.html`
- Atlas: `/work/atlas.html` with the 46-entry Registry
- Studio entry: `/mutua-studio/index.html`
- Studio Québec: `/mutua-studio/web/generate.html?jur=qc`
- Studio incomplete pack: `?jur=es`
- Governance/stewardship: `/work/stewardship.html`

Screenshots were captured at 1920×1080, 1440×900, 1024×768,
768×1024 and 390×844. The versioned baseline contains 30 images under
[`screenshots/before/`](./screenshots/before/).

## Findings

| Surface | What works | Observed problem |
|---|---|---|
| Hub | Clear mission and legal disclaimer | English-first, repository-oriented, mobile navigation overflows, primary choice is “Studio” rather than a task |
| Atlas | Real Registry, source links and grade filters | Flat 46-row table, technical ids dominate, every entry links to Studio even when incomplete, horizontal overflow at 390 px |
| Studio entry | Real jurisdictions and local names | A long undifferentiated grid is the first experience; readiness and grade are hard to distinguish |
| Studio Québec | Pack validation, French, 12 steps, provenance | Desktop remains a single centered form; no persistent step map or living summary; technical `pack` and hash appear in the primary flow |
| Studio S0 | Correctly blocks an incomplete pack | Entrepreneur sees “ERREUR SYSTÈME · INCOMPLETE” and raw field names instead of a coverage explanation |
| Governance | Canonical links are present | A sparse document gateway, disconnected from the global navigation and public trust story |
| Forge | Workflows and scripts exist | No unified technical interface exists |

## Measured signals

- 30/30 baseline pages loaded without a JavaScript exception.
- Horizontal overflow: Hub and Atlas at 390×844.
- Atlas renders all 46 rows at once.
- The Hub loads remote Google fonts; core operation therefore depends on an
  avoidable external request.
- The public navigation labels differ from Studio and from the target product
  vocabulary.
- The main Hub task is reachable in one click, but choosing among creating,
  exploring, understanding and contributing is not presented as the primary
  decision.
- There is no public route that aggregates repository, bot, pack, release and
  security status.

## Baseline timing caveat

Automated pages were sampled after a fixed two-second stabilization window.
This is suitable for comparative regression, not a lab-grade Web Vitals result.
Atlas currently tries cross-site Registry URLs, so network conditions dominate
its first useful render.
