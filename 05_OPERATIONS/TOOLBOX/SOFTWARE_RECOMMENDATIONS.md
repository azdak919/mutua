# 05_OPERATIONS: Software Recommendations

**Version:** 1.0
**Status:** Operational Guide
**Maintainer:** Charles Tison

---

## 1. Objective

This document maps commonly used proprietary software to open-source alternatives that align with the Cooperative OS principles of transparency, data sovereignty, and operational independence.

The goal is to reduce dependency on closed, externally controlled platforms and ensure the organization retains full control over its infrastructure and data.

This is a recommendation guide, not a mandate. Adopting Organizations should evaluate each tool against their own operational needs and technical capacity.

---

## 2. Operating Systems and Infrastructure

| Proprietary | Open-Source Alternative | Alignment Rationale |
|:---|:---|:---|
| Windows / macOS | **Fedora Linux** | Up-to-date packages, strong security defaults, no usage telemetry. |
| Windows Server | **Ubuntu LTS / Debian** | Long-term stability, extensive documentation, large support community. |

---

## 3. Communication and Collaboration

| Proprietary | Open-Source Alternative | Alignment Rationale |
|:---|:---|:---|
| Slack / Microsoft Teams | **Element (Matrix protocol)** | Decentralized, end-to-end encrypted, self-hostable. |
| Zoom / Google Meet | **Jitsi Meet** | No account required, browser-based, easy to self-host. |
| Outlook / Gmail (client) | **Thunderbird** | Local storage, PGP encryption support, no cloud dependency. |

---

## 4. Productivity and Documentation

| Proprietary | Open-Source Alternative | Alignment Rationale |
|:---|:---|:---|
| Microsoft Office | **LibreOffice** | Full ODF support, no subscription model, offline-capable. |
| Google Drive / Dropbox | **Nextcloud** | Self-hosted file sync, calendar, and contacts. |
| Notion / Evernote | **Logseq / Joplin** | Local-first, Markdown-based, no vendor lock-in. |

---

## 5. Web Browsing and Security

| Proprietary | Open-Source Alternative | Alignment Rationale |
|:---|:---|:---|
| Google Chrome / Edge | **Firefox** | Privacy-focused, open-source, strong extension ecosystem. |
| 1Password / LastPass | **Bitwarden** | Fully auditable source code, self-hostable. |

---

## 6. Project Management and Operations

| Proprietary | Open-Source Alternative | Alignment Rationale |
|:---|:---|:---|
| Jira / Trello | **OpenProject / Gitea** | Project tracking with full data ownership. Gitea also provides Git-based governance logs. |
| SurveyMonkey | **LimeSurvey** | Self-hosted surveys with full control over member data. |
| Loomio (SaaS) | **Loomio (self-hosted)** | Consent-based decision-making platform, directly supports the [Decision Process](../../01_GOVERNANCE/DECISION_PROCESS.md). |

---

## 7. Creative and Engineering

| Proprietary | Open-Source Alternative | Alignment Rationale |
|:---|:---|:---|
| Adobe Photoshop | **GIMP** | Raster image editing, extensible via plugins. |
| Adobe Illustrator | **Inkscape** | Native SVG support for vector graphics. |
| Figma | **Penpot** | Browser-based collaborative design, self-hostable. |
| AutoCAD | **FreeCAD** | Parametric 3D modeling for construction, mechanical, or nautical design. |

---

## 8. Selection Criteria

When evaluating software, an open-source alternative is preferred if it satisfies at least two of the following criteria:

1. **Self-hostable** — The tool can be deployed on infrastructure controlled by the organization.
2. **Open standards** — The tool uses non-proprietary formats (e.g., CSV, ODF, Markdown, SVG, CalDAV).
3. **No telemetry** — The tool does not transmit usage data to external parties without explicit user consent.
4. **Auditable** — The source code is publicly available and can be independently reviewed.

When no open-source alternative meets operational requirements, a proprietary tool may be used provided that data portability (export in open formats) is verified before adoption.

---

*This document is an operational guide of the Cooperative OS. It is maintained under [05_OPERATIONS](../) and governed by the [COSL-1.0](../../LICENSE.md).*
