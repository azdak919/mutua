# Core intent registry

**Status:** Canonical machine + human map  
**Machine source:** [`core_intents.json`](./core_intents.json)

This registry is the **alpha** of COOP-OS: stable intent IDs that every jurisdiction
must express under **local law**. Changing wording in one province must not create
paradoxes elsewhere — bots use these IDs to propagate **intent**, not foreign statutes.

## Hierarchy (never reverse)

1. **Local statute / public law** — always wins in that jurisdiction  
2. **Core intents** (this registry) — universal thought  
3. **Jurisdiction module** (`03_JURISDICTIONS/…`) — local expression  
4. **Adopter statutes & practice**

## How change flows

| Direction | Trigger | Bot action | Priority rule |
|---|---|---|---|
| **Top-down** | Core file or `core_intents.json` changes | RFCs in **each** jurisdiction: adapt local expression of affected intents | Local law still wins; never paste Core as if it were local statute |
| **Bottom-up** | Jurisdiction `INTENT_MAP` or governance docs change in a way that touches an intent | Classify signal; if universal → main RFC in `04_RFC/`; else stay local | Core is not rewritten silently |
| **Lateral** | One jurisdiction improves expression of an intent | Sibling RFCs: “consider same **intent** under **your** law” | Sibling **concordance / language** bots remain authoritative for that place |

See `07_AUTOMATION/TOP_DOWN_ADAPTATION.md` and `07_AUTOMATION/BOTS/intent_propagation_bot.py`.

## Intent catalogue (stable IDs)

| ID | Title |
|---|---|
| `mission.single` | Single mission / purpose (but) |
| `decisions.evidence` | Evidence-based decisions |
| `neutrality.institutional` | Institutional neutrality |
| `governance.rational` | Rational / competence-based governance |
| `deliberation.cooling` | Deliberative process (cooling-off) |
| `economy.reserves` | Indivisible reserves / economic accountability |
| `anti.capture` | Anti-capture |

Each jurisdiction maintains `INTENT_MAP.md` mapping these IDs to local documents and legal synonyms.
