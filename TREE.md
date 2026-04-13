# COOP-OS — Repository Structure

**Last updated:** 2026-04-12

| Status | Meaning |
|---|---|
| ✅ | Completed |
| 🔲 | To be produced |
| 📁 | Empty directory (planned) |

---

```text
COOP-OS/
│
├── 00_CORE/
│   ├── MISSION_AND_PRINCIPLES.md                  ✅
│   └── CONSTITUTIONAL_CHARTER.md                  ✅
│
├── 01_GOVERNANCE/
│   ├── GOVERNANCE_FRAMEWORK.md                    ✅
│   ├── DECISION_PROCESS.md                        ✅
│   ├── ROLES.md                                   ✅
│   └── CONTRIBUTION_GUIDELINES.md                 ✅
│
├── 02_LEGAL/
│   ├── BYLAWS_TEMPLATE.md                         🔲
│   └── INTERNAL_RULES_TEMPLATE.md                 🔲
│
├── 03_JURISDICTIONS/
│   └── CA/
│       └── QC/
│           ├── REFERENCE_LEGALE.md                ✅
│           ├── CONCORDANCE.md                     ✅
│           ├── CONCORDANCE_BOT.md                 ✅
│           ├── CONFORMITE_LINGUISTIQUE.md         ✅
│           ├── LANGUAGE_COMPLIANCE_BOT.md         ✅
│           ├── LEXIQUE.md                         ✅
│           ├── STATUTS_TYPE.md                    ✅
│           └── REGLEMENT_REGIE_INTERNE.md         ✅
│
├── 04_RFC/
│   └── RFC_TEMPLATE.md                            ✅
│
├── 05_OPERATIONS/
│   ├── MEETING_PROTOCOL.md                        🔲
│   ├── DOCUMENT_GENERATION.md                     🔲
│   └── TOOLBOX/
│       └── SOFTWARE_RECOMMENDATIONS.md            ✅
│
├── 06_RELEASES/
│   └── RELEASE_PROCESS.md                         🔲
│
├── 99_ARCHIVE/                                    📁
│
├── LICENSE.md                                     ✅
├── README.md                                      ✅
└── TREE.md                                        ✅
```

---

**Progress:** 18/23 documents completed

### Documents remaining

| # | File | Priority | Description |
|---|---|---|---|
| 1 | `02_LEGAL/BYLAWS_TEMPLATE.md` | Medium | Template universel de statuts constitutifs (juridiction-agnostique). Sert de base que chaque module dans `03_JURISDICTIONS/` instancie. |
| 2 | `02_LEGAL/INTERNAL_RULES_TEMPLATE.md` | Medium | Template universel de règlement interne (juridiction-agnostique). Même logique que ci-dessus. |
| 3 | `05_OPERATIONS/MEETING_PROTOCOL.md` | High | Protocole de réunion : CA, assemblées générales, comités. Premier document qu'une coopérative adoptante cherche. |
| 4 | `05_OPERATIONS/DOCUMENT_GENERATION.md` | High | Pipeline de compilation : quels .md alimentent quel document final (.pdf, .docx), dans quelle langue, avec quelles substitutions de champs. |
| 5 | `06_RELEASES/RELEASE_PROCESS.md` | Medium | Processus de versionnage, validation et publication de snapshots stables dans `06_RELEASES/`. |
