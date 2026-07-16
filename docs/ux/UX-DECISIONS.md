# UX decisions

## Decisions retained

| Decision | Why | Personas | Acceptance test |
|---|---|---|---|
| Four task choices on the home page | Removes repository-first orientation | P1–P3, P8–P9 | Create, explore, understand and contribute are visible without scrolling at desktop |
| Shared `PublicShell`, `StudioShell`, `TechnicalShell` | One ecosystem with density adapted to the task | All | Same tokens, navigation vocabulary, focus and status language across routes |
| Grade and runtime readiness remain separate | Preserves epistemic honesty | P3–P5 | S0 may be discoverable while Studio CTA says unavailable; S2 can still report incomplete |
| Atlas groups places hierarchically | Makes national/subnational scope legible | P2–P5 | Country groups and subdivisions work with 46, 500 and 5,000 records |
| Local Registry projection on Pages | Avoids cross-site fallback latency and failure | P2, P5, P8 | Atlas makes one local data request and has explicit offline/error state |
| Studio uses step rail, active question and live summary | Supports orientation and recovery | P1, P3, P8 | Desktop has three regions; mobile uses one column and drawers/disclosures |
| System terms are hidden from founder errors | Causes and recovery matter more than implementation | P1, P8, P9 | No `pack`, `runtime`, `schema` or raw missing field appears in public error copy |
| Provenance is layered | Lets reviewers distinguish authority | P4–P5 | Law, Mutua safeguard, organization choice and open question are text-labelled |
| Forge is a safe projection dashboard | Gives technical users a single operational entry | P5–P7 | Every issue names status, evidence and responsible repository; no secret values ship |
| System fonts and minimal JS | GitHub Pages must remain resilient | P2, P8 | No remote font is required; budgets are enforced |

## Options rejected

- One visual shell for all pages: public simplicity and operational density
  conflict.
- A map-first Atlas: inaccessible and unnecessary for finding a jurisdiction.
- Hiding S0 entries: makes coverage look better by suppressing useful evidence.
- Enabling Studio for every listed territory: creates false readiness.
- A client-side GitHub token: unacceptable secret exposure.
- A new design-system repository: the current static stacks do not justify the
  operational cost.
- A heavy component framework: no existing build chain requires it.
- Remote web fonts as identity: weak offline and privacy characteristics.

## Risks

- Static projections can become stale; every projection must display its
  generation time and source.
- Synthetic persona findings can be wrong; real moderated usability testing is
  still required.
- Jurisdiction names and hierarchy require human review as Atlas expands.
- A technical dashboard can imply real-time health; unknown and locally
  unavailable states must remain explicit.
- The design-system projection can drift unless Forge verifies its checksum.

