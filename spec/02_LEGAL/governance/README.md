# Governance model (jurisdiction-neutral)

Schemas live in [`schemas/governance/`](../../schemas/governance/).

They express **structure**, not local co-operative statutes:

| Layer | Role |
|-------|------|
| `local_law` | Imposed by the place’s pack / statute |
| `mutua_safeguard` | Mutua design recommendation that protects mission & capture resistance |
| `organization_choice` | Founders’ choice |
| `recommendation` | Soft guidance |
| `open_question` | Needs professional or member decision |
| `optional_content` | Policy modules, not Core |

## Document hierarchy

```text
applicable law
→ articles / constituting instrument
→ charter / general bylaws
→ internal bylaws
→ policies
→ resolutions
→ procedures
→ guidance / member handbook
```

Optional social, environmental or cultural commitments are **PolicyModule** entries. They must not capture the fundamental mission.

## Vocabulary

Canonical ids stay stable (`board.chair`). Organization labels may be creative for internal use; filings keep legal labels.

## Resilience

Studio runs scenario coverage and deterministic contradiction checks against a filled organization model. Results are design signals, not legal opinions.


## Master document (Studio)

Structured modules are assembled into a **single master document** for founders
(ODT / printable HTML). JSON modules are not multi-file user delivery.


## Document profile (packs)

Packs may set `document_profile` (no CSS):

- `default_page_size`: `letter` | `a4`
- `default_language`
- `required_sections`, `section_order`
- `title_template`
- adoption / signature flags
- mandatory notices

Studio assembles via **GovernanceDocumentAssembler** into one master document tree shared by ODT and HTML renderers.
