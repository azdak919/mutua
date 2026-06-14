# COOP-OS — Repository Structure

**Last updated:** 2026-04-13 (rev 3)

| Status | Meaning |
|---|---|
| ✅ | Completed |
| 🔲 | To be produced |
| 📁 | Empty directory (planned) |
| 🤖 | Automation tooling (not governance documents) |

---

```text
COOP-OS/
│
├── 00_CORE/
│   ├── README.md                                  ✅
│   ├── MISSION_AND_PRINCIPLES.md                  ✅
│   └── CONSTITUTIONAL_CHARTER.md                  ✅
│
├── 01_GOVERNANCE/
│   ├── README.md                                  ✅
│   ├── GOVERNANCE_FRAMEWORK.md                    ✅
│   ├── DECISION_PROCESS.md                        ✅
│   ├── ROLES.md                                   ✅
│   └── CONTRIBUTION_GUIDELINES.md                 ✅
│
├── 02_LEGAL/
│   ├── README.md                                  ✅
│   ├── BYLAWS_TEMPLATE.md                         🔲
│   └── INTERNAL_RULES_TEMPLATE.md                 🔲
│
├── 03_JURISDICTIONS/
│   └── CA/
│       ├── QC/
│       │   ├── .bot_state/                        🤖  (bot runtime state, JSON hashes)
│       │   ├── RFC/                               🤖  (jurisdiction-local RFCs — bot-generated)
│       │   │   └── README.md                      ✅
│       │   ├── REFERENCE_LEGALE.md                ✅
│       │   ├── CONCORDANCE.md                     ✅
│       │   ├── CONCORDANCE_BOT.md                 🤖  (bot config — parseable by automation)
│       │   ├── CONFORMITE_LINGUISTIQUE.md         ✅
│       │   ├── LANGUAGE_COMPLIANCE_BOT.md         🤖  (bot config — parseable by automation)
│       │   ├── LEXIQUE.md                         ✅
│       │   ├── STATUTS_TYPE.md                    ✅
│       │   └── REGLEMENT_REGIE_INTERNE.md         ✅
│       ├── ON/
│       │   ├── .bot_state/                        🤖  (bot runtime state, JSON hashes)
│       │   ├── RFC/                               🤖  (jurisdiction-local RFCs — bot-generated)
│       │   │   └── README.md                      ✅
│       │   ├── REFERENCE_LEGALE.md                ✅
│       │   ├── CONCORDANCE.md                     ✅
│       │   ├── CONCORDANCE_BOT.md                 🤖  (bot config — parseable by automation)
│       │   ├── CONFORMITE_LINGUISTIQUE.md         ✅
│       │   ├── LANGUAGE_COMPLIANCE_BOT.md         🤖  (bot config — parseable by automation)
│       │   ├── LEXIQUE.md                         ✅
│       │   ├── STATUTS_TYPE.md                    ✅
│       │   └── REGLEMENT_REGIE_INTERNE.md         ✅
│       └── MB/
│           ├── .bot_state/                        🤖  (bot runtime state, JSON hashes)
│           ├── RFC/                               🤖  (jurisdiction-local RFCs — bot-generated)
│           │   └── README.md                      ✅
│           ├── REFERENCE_LEGALE.md                ✅
│           ├── CONCORDANCE.md                     ✅
│           ├── CONCORDANCE_BOT.md                 🤖  (bot config — parseable by automation)
│           ├── CONFORMITE_LINGUISTIQUE.md         ✅
│           ├── LANGUAGE_COMPLIANCE_BOT.md         🤖  (bot config — parseable by automation)
│           ├── LEXIQUE.md                         ✅
│           ├── STATUTS_TYPE.md                    ✅
│           └── REGLEMENT_REGIE_INTERNE.md         ✅
│
├── 04_RFC/
│   ├── README.md                                  ✅
│   └── RFC_TEMPLATE.md                            ✅  (main-project RFCs only)
│
├── 05_OPERATIONS/
│   ├── MEETING_PROTOCOL.md                        🔲
│   ├── DOCUMENT_GENERATION.md                     🔲
│   ├── TOOLBOX/
│   │   └── SOFTWARE_RECOMMENDATIONS.md            ✅
│   └── EXAMPLES/
│       ├── README.md                              ✅
│       └── LES_ERABLES_QC/                        ✅  (demo — intergenerational housing coop, QC)
│           ├── README.md                          ✅
│           ├── STATUTS.md                         ✅
│           └── REGLEMENT_REGIE_INTERNE.md         ✅
│
├── 06_RELEASES/
│   ├── RELEASE_PROCESS.md                         ✅
│   └── v1.0-beta_CA-QC.md                         ✅  (publication initiale beta — manuelle)
│
├── 07_AUTOMATION/                                 🤖  (maintenance scripts — not governance docs)
│   ├── README.md                                  ✅
│   └── BOTS/
│       ├── bot_utils.py                           🤖
│       ├── concordance_bot.py                     🤖
│       ├── language_compliance_bot.py             🤖
│       ├── release_bot.py                         🤖
│       └── repo_health_bot.py                     🤖  (structural health checks + RFC generation)
│
├── 08_ADOPTERS/                                   ✅  (registry of COOP-OS adopting organizations)
│   ├── README.md                                  ✅  (adopter registry index and how-to-register)
│   └── LES_ERABLES_QC/                            ✅  (hypothetical demo — intergenerational housing coop, QC)
│       ├── README.md                              ✅
│       ├── STATUTS.md                             ✅
│       └── REGLEMENT_REGIE_INTERNE.md             ✅
│
├── 99_ARCHIVE/
│   ├── README.md                                  ✅
│   └── v1.1-beta_CA-QC.md                         ✅  (faux positif bot — archivé)
│
├── AGENTS.md                                      ✅  (AI tool context — see this file first)
├── LICENSE.md                                     ✅
├── README.md                                      ✅
└── TREE.md                                        ✅
```

---

**Progress:** 25/30 governance documents completed (+ 6 directory READMEs added)

### Documents remaining

| # | File | Priority | Description |
|---|---|---|---|
| 1 | `02_LEGAL/BYLAWS_TEMPLATE.md` | Medium | Template universel de statuts constitutifs (juridiction-agnostique). Sert de base que chaque module dans `03_JURISDICTIONS/` instancie. |
| 2 | `02_LEGAL/INTERNAL_RULES_TEMPLATE.md` | Medium | Template universel de règlement interne (juridiction-agnostique). Même logique que ci-dessus. |
| 3 | `05_OPERATIONS/MEETING_PROTOCOL.md` | High | Protocole de réunion : CA, assemblées générales, comités. Premier document qu'une coopérative adoptante cherche. |
| 4 | `05_OPERATIONS/DOCUMENT_GENERATION.md` | High | Pipeline de compilation : quels .md alimentent quel document final (.pdf, .docx), dans quelle langue, avec quelles substitutions de champs. |
