# Mutua — Radical Project Review

**Date:** 2026-07-23
**Scope:** all five repositories — `mutua` (hub), `mutua-spec` (standard), `mutua-jurisdictions` (law modules), `mutua-studio` (founder product), `mutua-ops` (bots & CI)
**Method:** full read of governance and constitutional documents; code review of the Studio runtime, pack loader, compiler and ops bots; execution of the existing test suites; data-plane integrity verification; persona and institutional-trust walkthroughs.

This review follows the council mandate: nothing is preserved because it exists; every recommendation is stated with **why**, **expected impact**, **implementation difficulty**, and **long-term value**. Where two principles conflict, the tradeoff is stated explicitly.

---

## 0. Executive verdict

Mutua's **constitutional layer is exceptional** — genuinely rare in open source. `SOUL.md`, the precedence chain (law → core → jurisdiction → organization → practice), the bot constitution with its allowlist/blocklist and kill-switch, the licensing matrix, and the honest disclaimers form a foundation most governance projects never reach. The strict pack loader with typed failure states and content hashing is real engineering, and the compiler IR (survey → IR → jurisdiction → editorial → presentation) is the right architecture for a multi-jurisdiction legal product.

But the project currently **violates its own constitution in its data plane**, ships a **broken export in production**, and rests on a **single human being** with no seated successor. The gap is not between Mutua and its competitors; it is between Mutua's stated principles and Mutua's current state. That gap is closable, and closing it is almost entirely mechanical work — which is the best possible diagnosis.

The five findings that matter most, in order:

| # | Finding | Severity |
|---|---------|----------|
| 1 | **Truth fragmentation**: three different content hashes exist right now for the same pack (`ca-qc`) across the studio's stale `public/registry` (`261e…`), the studio runtime registry (`a430…`), and the canonical jurisdictions registry (`12c3…`). `test_registry_packs.py` fails 46/46 on hash mismatch today — and no CI gate runs it where the drift happens. | Constitutional |
| 2 | **Broken production export**: `web/generate.html` loads `../node_modules/jszip/dist/jszip.min.js`; `node_modules/` is gitignored and zero of its files are committed, so on GitHub Pages the script 404s and the founder's dossier ZIP export cannot work. | P1 product |
| 3 | **Bus factor of one**: one steward, break-glass contact literally "*To be filled*", all five repos under a personal account. Every institutional-trust simulation fails at this line before reading any code. | Institutional |
| 4 | **Catalogue honesty**: 46 territories are published as `active`/`peer`, "peer_ready: 100%", while roughly 40 of them are 13–18-line scaffolds whose law field says "*verify official title*". The UI does show a "Draft/Brouillon" chip — but the metrics, the registry, and the marketing all celebrate a completeness that does not exist. | Trust |
| 5 | **Unreviewed HTML injection paths**: packs and translations flow into `innerHTML`, and packs are on the bot **auto-merge allowlist**. The hash chain authenticates *whatever the bot built* — integrity without review is not safety. Machine-translation output from third-party endpoints is also injected as HTML. | Security |

Everything else in this review is elaboration, evidence, and the plan.

---

## 1. What must be preserved (the load-bearing walls)

The council was asked to assume every decision is wrong until proven otherwise. These decisions survived:

- **`SOUL.md` and the precedence chain.** It is the clearest statement of intent the council has seen in a governance codebase. Principle 3 ("one source of truth per fact") and Principle 4 ("human judgment on substantive law") are exactly right — the project's job now is to obey them.
- **The strict pack loader** (`web/assets/pack-loader.js`). Typed results (`ready | incomplete | incompatible | corrupt | network-error | not-found`), canonical-JSON SHA-256 content hashing, registry/manifest/pack triple agreement checks, legacy-id aliasing. This is the trust kernel of the product and it is well built. Its six tests pass.
- **The compiler IR** (`web/assets/compiler/ir/`). "No statute article numbers in IR; local law expression happens only in the jurisdiction compiler" is the single most important architectural rule in the codebase. It is what makes 20-year, hundred-jurisdiction scale *possible*.
- **The bot constitution** (`mutua-ops/docs/BOTS-CONSTITUTION.md`). Structure auto-merges, legal substance never; kill-switch as emergency brake, not approval queue. The allowlist/blocklist path model is enforceable and audited.
- **Local-first privacy.** No account, form data stays in the browser, exports carry technical provenance rather than certification claims. `OUTPUTS.md` is a model output-rights policy.
- **The licensing matrix.** Per-area licenses (MPL-2.0 code, CC-BY-SA content, Apache-2.0 schemas, AGPL-3.0 Studio, CC-BY-4.0 blank templates), REUSE structure, DCO, trademark separation. More disciplined than most foundation-hosted projects.
- **Peer equity as a UX value.** One journey for every territory, no moral ranking of places, official source always linked. Keep the value — fix the honesty of its implementation (§4.3).

---

## 2. Finding 1 — Truth fragmentation (constitutional)

### Evidence

The same fact — "the current content hash of the `ca-qc` runtime pack" — has three values in the ecosystem right now:

| Location | Hash | Role |
|----------|------|------|
| `mutua-studio/web/assets/jurisdictions/registry.json` | `a4307056…` | what the Studio actually loads — internally consistent with the packs beside it |
| `mutua-studio/public/registry/index.json` | `261e57c5…` | stale projection (generated 10:48Z) |
| `mutua-jurisdictions/registry/registry.json` | `12c3ee59…` | the *canonical* registry (generated 11:13Z) — disagrees with the packs actually shipped |

Running `mutua-ops/scripts/test_registry_packs.py` today prints `FAIL 46` — every jurisdiction fails `registry hash ≠ pack hash` — and exits 1. The test is correct. Nothing runs it at the moment the drift is introduced: `mutua-jurisdictions` and `mutua-studio` have **only a DCO workflow**; the smoke test lives in `mutua-ops` and runs on ops pushes, where the sibling repos may not even be checked out.

Additionally, pack data is committed in **four places**: `mutua-jurisdictions/registry` + `releases`, `mutua-studio/public/packs/` (92 files), and `mutua-studio/web/assets/jurisdictions/packs/` (92 more, byte-identical today — verified with `diff -rq` — but only by luck and bot diligence). `RUNTIME_MANIFEST.json` still lists legacy short Canadian keys (`qc`, `ab`, `fed`) while the registry and loader use hierarchical ids (`ca-qc`) — the id migration is half-finished in the data plane.

### Why this is the top finding

SOUL §4.3: "*La duplication de vérité est une forme de dérive.*" The project wrote the diagnosis of its own disease. Every cross-repo copy bot (`peer_adapt`, hub projections, pack rebuilds) exists to shuttle derived artifacts between repos, and the bot commit noise at the top of every `git log` (`bot(peer-adapt): refresh hub registry/status projections`, twice in a row) is the symptom. At 46 jurisdictions this is drift; at 300 it is unmaintainable.

### Recommendation R1 — One build, one artifact, zero committed projections

- **What:** Packs, registries, manifests, and hub projections become **CI build artifacts, never committed files**. One builder (already exists: `build_global_registry_and_packs.py`) runs in one place, produces one signed output tree, and every site (hub, Studio, Atlas) deploys that tree via its Pages workflow. Delete `mutua-studio/public/packs`, `web/assets/jurisdictions/packs`, and the committed hub projections. The Studio repo contains *code and fixtures only*.
- **Why:** restores SOUL Principle 3 mechanically — drift becomes impossible rather than policed. Eliminates the peer-adapt copy bot and most bot commit noise. Halves the studio repo's file count.
- **Expected impact:** the class of bug in Finding 1 ceases to exist; git history becomes human history again.
- **Difficulty:** Medium. GitHub Pages deploys from an Actions artifact today (`actions/deploy-pages`); the builder already exists. The main work is deleting copies and wiring three deploy workflows.
- **Long-term value:** Very high — this is the 20-year scalability decision. A registry of hundreds of jurisdictions cannot live as commits in four repos.
- **Tradeoff (stated):** committed artifacts give offline reproducibility and a visible diff for humans. Keep that by attaching the built tree to tagged **releases** in `mutua-jurisdictions` (the `releases/` convention already points this way) — auditable snapshots, not living copies.

### Recommendation R2 — Gate the truth where it changes

- **What:** the pack/registry integrity test runs as a required check on **every PR to `mutua-jurisdictions` and on the pack build itself**, not only in ops. A red integrity test blocks deploy.
- **Why:** an integrity test that fails silently in a sibling repo is a smoke alarm in a different building.
- **Impact:** high. **Difficulty:** low (one workflow file per repo once R1 lands; near-zero after R1 since there is only one place to gate). **Long-term value:** high.

---

## 3. Finding 2 — The broken export, and what it reveals about testing

### Evidence

`web/generate.html:18` loads `../node_modules/jszip/dist/jszip.min.js`. `.gitignore` excludes `node_modules/`; `git ls-files` confirms zero committed files under it; the Studio deploys as plain Pages with no build step. In production the founder completes the twelve-step journey and the dossier ZIP export — **the entire point of the product** — cannot assemble.

That this survived to `main` tells the council more than the bug itself:

- The Studio has **one** unit-test file (`tests/pack-loader.test.js`, 6 tests) against ~6,800 lines of runtime JavaScript (generator 2,044; compiler 1,328; governance assembler 1,429; master document 972; jur-ui 1,129…).
- The hub has real Playwright suites (`a11y`, `i18n`, `performance`, `visual`) — and **no workflow runs them**. Every repo's CI is DCO-only except ops.
- The ops smoke test that would have caught Finding 1 runs where the data isn't.

### Recommendation R3 — Vendor the dependency today

- **What:** commit `jszip.min.js` under `web/vendor/` (MIT-licensed, add to THIRD_PARTY_NOTICES) or build the ZIP with a small self-written store-only zip writer (~100 lines, no compression needed for a dossier of markdown files).
- **Why:** the product's one irreversible promise to a founder — "you leave with your dossier" — is broken.
- **Impact:** restores the core deliverable. **Difficulty:** trivial. **Long-term value:** high (also removes the only external code dependency of the runtime, consistent with the local-first stance).

### Recommendation R4 — One journey test that a founder would recognize

- **What:** a single Playwright test: open Studio → pick `ca-qc` → answer the twelve steps with fixture answers → export → assert the ZIP contains statutes, bylaws, and provenance notice. Run it in CI on every Studio PR. Then grow: same journey on a scaffold leaf (e.g. `sa`) asserting the Draft disclosure is visible.
- **Why:** the compiler pipeline's contract is end-to-end; unit tests on the loader alone protect the vault door of an open building. One journey test would have caught R3, the pack drift, and any wizard regression at once.
- **Impact:** converts "works on the maintainer's machine" into "works for the founder". **Difficulty:** medium (fixtures already exist in `fixtures/governance/` — they are excellent and currently unexercised by CI). **Long-term value:** very high.
- Wire the hub's existing Playwright suites into a workflow at the same time — they are written, which is the hard part.

---

## 4. Finding 3 — Institutions cannot trust a bus factor of one

### Evidence

`STEWARDS.md`: one active steward; "*Trusted break-glass contacts — To be filled*"; "*TODO for founding steward: name at least one break-glass human*". All five repos live under the personal account `azdak919`, including GitHub Pages domains and the `MUTUA_BOT_TOKEN` that can open PRs across every repo.

### The institutional trust simulation

- **OECD / European Commission / Government of Canada:** fails immediately. Procurement and partnership screens ask: legal entity? succession? second maintainer? The answers today are no, documented-but-unfilled, and no. The quality of `SOUL.md` never gets read.
- **Government of Québec:** closest to trusting it — the QC module is real work (433-line bylaws, concordance table, language-compliance process, RFC trail). Same structural objection.
- **A village cooperative:** trusts the *tone* (calm, no anxiety marketing, honest disclaimers — `VOICE.md` is genuinely good) but has no way to know whether Mutua exists next year.

Also in this category: the **synthetic focus groups**. The decision records are honestly labeled ("*this session was synthetic*"), which is to the project's credit — but `BOTS-CONSTITUTION.md` opens with "*Unanimous mandate (focus group: philosophy, co-ops, social economy, Ulysses, Elon Musk, Linus Torvalds)*". Naming real, living people as members of a simulated panel inside a **normative governance document** is a credibility grenade with the pin half-pulled: any journalist, regulator, or skeptical contributor who reads it loses trust in every other document's precision. Personas belong in persona files, clearly fictional, never named after real people.

### Recommendation R5 — Seat the institution before growing the code

1. **Transfer the five repos to a GitHub organization** (`mutua-project` or similar) with two human owners. *Difficulty: low. Do this first — it is one afternoon.*
2. **Seat the second steward** and fill the break-glass contact; the process in `STEWARDS.md` is already well designed — execute it.
3. **Rewrite `BOTS-CONSTITUTION.md`'s mandate line** to cite the decision record and date, not named real people. Move personas to `docs/PERSONAS.md`, explicitly fictional.
4. Medium-term: a lightweight fiscal/legal host (Open Collective, a Québec solidarity co-op — the project could famously **incorporate using its own QC module**, which is both the best possible dogfood and the best possible credibility story).
- **Why:** SOUL Principle 10 ("survival beyond persons") is currently aspirational prose. **Impact:** unblocks every institutional conversation. **Difficulty:** socially hard, technically trivial. **Long-term value:** existential.

---

## 5. Finding 4 — Catalogue honesty ("46/46 peer-ready")

### Evidence

- `CA/QC`: 1,631 lines of genuine legal substance — statutes template mapped to RLRQ c. C-67.2 article numbers, concordance, lexicon, language compliance, release notes v1.0–v1.4, RFC trail. This is the real product and it is good.
- `SA`, `CN`, and ~38 others: 13–18-line files of empty headings; law name "*Cooperative Societies Law / related regulations (verify official title)*"; official source `https://www.my.gov.sa/` (a portal, not a statute).
- Yet: registry marks all 46 `status: active, grade: peer`; the self-audit celebrates "*peer_ready: 100%*"; `RUNTIME_MANIFEST` counts "*38 live, 8 draft*" (a third, different truth about readiness).

The UI does render a "Brouillon / Draft" chip from pack `status` (`mutua-jur-ui.js:946`) — soft transparency exists and the council endorses the no-ranking principle. But "Draft" as a small chip does not communicate "*the statutes template behind this journey is nine empty headings*". A founder in Riyadh completes twelve conscientious steps and receives a document skeleton whose legal spine is a TODO. That founder does not return, and tells others.

There is a fine line between **peer equity** (every place deserves the same door) and **overclaiming** (every door implies the same house). Kahneman on the council notes: users read chips as decoration and completion bars as promises. Ostrom notes: commons survive on *credible* signaling of resource state.

### Recommendation R6 — Honest coverage, gracious framing

- **What:**
  1. Registry `status` becomes the single readiness truth with honest values (`substantive | structural | scaffold` or similar), consistent across registry, manifest, and metrics — today three projections disagree (46 active vs 38 live vs "100% ready").
  2. On scaffold leaves, the journey **opens normally** but states plainly, in the identity header and in the export: "*Mutua's structural framework for [place] is not yet reviewed against local law. Your dossier is a working draft to bring to a local professional. Here is the official source.*" Calm, respectful, specific — the tone `VOICE.md` already mastered. An invitation to contribute the local module belongs here too.
  3. Metrics report **substantive coverage** (1/46) beside structural coverage (46/46). The honest number is the trustworthy number.
- **Why:** SOUL Principle 9 ("honesty about limits") and §11's test — "*Est-ce que le niveau de confiance affiché correspond au niveau de maturité réel?*" Today it does not.
- **Impact:** protects the project's only irreplaceable asset — being believed. **Difficulty:** low-medium. **Long-term value:** very high.
- **Tradeoff (stated):** this reintroduces a visible difference between territories, which the peer-equity rule sought to avoid. The council's resolution: peer equity governs *dignity and access* (same journey, same door, no moral rank); honesty governs *epistemic state* (what has been verified). Ranking places is forbidden; describing verification state is mandatory. `GOVERNANCE.md` should say exactly that in one sentence.

### Recommendation R7 — Depth before breadth

- **What:** freeze new territory scaffolding; pick the 3–5 territories nearest to real founders (QC exists; ON/BC and FR are natural nexts) and bring them to QC's standard, with a named domain maintainer each. The `TEMPLATE/` and `PROMPTS/add_new_jurisdiction.md` machinery is good — point it at depth.
- **Why:** one deep module recruits lawyers; forty shallow ones recruit doubt. Duflo on the council: evaluate on outcomes (founders who filed) not outputs (territories scaffolded).
- **Impact:** converts the catalogue from surface area into proof. **Difficulty:** high (it is the actual legal work). **Long-term value:** it *is* the product.

---

## 6. Finding 5 — Security review

The threat model that matters: **Mutua's output becomes an organization's legal constitution.** Integrity of the pipeline from law to founder's ZIP is the security perimeter. Schneier framing: you built a good lock (content hashing) on one door of a building with unlatched windows.

### 6.1 Auto-merged data rendered as HTML

Packs (`**/packs/**`, `**/form_options.json`) are on the bot **auto-merge allowlist**. Studio renders pack-derived strings widely via `innerHTML` (77+ sites across `mutua-generator.js`, `mutua-jur-ui.js`, `mutua-ui.js`). Much of it escapes via `esc()` — the jur-identity block is careful — but not all: e.g. `mutua-ui.js:156` concatenates step headings, `mutua-generator.js:1788` strips only `<` from city names, and the i18n path `mutua-jur-ui.js:785` sets `el.innerHTML = val` where `val` can be **machine-translation output fetched from third-party endpoints**. Chain: compromised bot token *or* upstream `form_options.json` *or* a poisoned MT response → HTML executing in the founder's browser beside their private form data. The content hash does not help: it authenticates whatever the bot built.

- **R8 — Treat all pack and translation strings as text, never HTML.** Build DOM with `textContent`/`createElement`, or route every interpolation through `esc()` with a lint rule (`no-inner-html` ESLint ban with reviewed exceptions). Add a CSP (`default-src 'self'`) to all Studio/hub pages — cheap on static Pages, and it also inventories the translate.js exception explicitly. *Difficulty: medium (mechanical sweep). Value: high.*
- **R9 — Human review for the first enrichment of any pack surface rendered to founders**, or narrow the auto-merge allowlist to fields proven text-only. *Difficulty: low (policy + blocklist line). Value: high.*

### 6.2 The translation transport contradicts the privacy promise

The Studio home promises "*Le formulaire reste dans ce navigateur… Rien n'est envoyé par défaut.*" `translate.js` sends visible page text to `translate.googleapis.com` (the undocumented `gtx` endpoint) and MyMemory when the reader switches language. It is opt-in and chrome-only by design, but: (a) nothing discloses the network egress at the moment of choice; (b) if any user-entered text is in translated containers, it leaves the device; (c) an unofficial Google endpoint can vanish without notice — fragility unworthy of an institution.

- **R10 — Ship reviewed message catalogs for core journey chrome** in the languages of covered territories (FR/EN exist inline today as `data-fr`/`data-en` — extract them to catalogs); keep MT strictly for long-tail languages **behind a one-time notice** ("Translation is fetched from an external service; your answers are never sent"), and verify translated containers exclude inputs. *Difficulty: medium. Value: high — this is also the localization architecture a hundred-jurisdiction future needs (dual HTML attributes do not scale to three languages, let alone thirty).*

### 6.3 Positives worth naming

Kill-switch design, DCO everywhere, `permissions: contents: read` in CI, no analytics, no accounts, localStorage-only persistence, provenance stamps on exports. The posture is fundamentally right; the gaps are execution.

---

## 7. The full audit, by area (condensed)

**Architecture.** Right layers, wrong number of copies (Findings 1, R1). The five-repo split is defensible for exactly one boundary: `mutua-jurisdictions` as the human-review perimeter for legal substance. The other splits (hub/studio/spec/ops) mostly serve the bots that serve the splits. The council debated a monorepo; verdict: **keep two repos** (`mutua` — code, hub, studio, spec, ops together; `mutua-jurisdictions` — law, with its own review rules), or at minimum implement R1 so the split stops manufacturing drift. Tradeoff: multi-repo isolates licensing and permissions cleanly (Torvalds: "separate trees for separate trust levels"); monorepo kills the sync bots (Hickey: "the bots are incidental complexity metastasized"). R1 gets 80% of the benefit without the migration.

**Source quality.** The JavaScript is disciplined for hand-rolled vanilla: strict mode, UMD wrappers, JSDoc types, SPDX headers, no frameworks (a defensible longevity choice — Pages-servable, zero build, zero supply chain). At 6,800 lines and growing it is at the edge of what "no modules, load-order via `defer`" can carry; nine script tags whose implicit ordering is a correctness requirement (`generate.html:9-18`) will break silently one day. Adopt ES modules (still buildless) when convenient. Knuth notes the generator mixes UI shell, geo data, and wizard state in one 2,044-line file — split by the pipeline stages the compiler README already names.

**Naming & structure.** Product naming (Hub/Standard/Atlas/Studio/Forge) is coherent and calm. Repo interiors leak archaeology: `07_AUTOMATION` with no 00–06 siblings; `00_CORE/01_GOVERNANCE/02_LEGAL/04_RFC` with a missing 03; 13 stub redirect files `generate-mutua-charter-*.html` including three obsolete short-id variants (`-bc`, `-mb`, `-on`); a stale `public/registry` no runtime reads. Delete the dead, renumber nothing — just drop the prefixes. *Difficulty: trivial. Value: contributor first impressions.*

**Documentation.** The best documents (SOUL, VOICE, BOTS-CONSTITUTION, OUTPUTS) are outstanding. But contradictions have accumulated faster than the bots that were built to catch them: Studio README says "*Display pack grades S0–S3 honestly*" while GOVERNANCE and the founder-guard bot **forbid** founder-facing S0–S3; `CONFORMANCE.md` still defines the S0–S3 ladder the governance doc says doesn't exist; README bilingualism is inconsistent (half FR, half EN mid-document). **R11:** one sweep to align every README with the current constitution, and a rule: when a policy changes, grep the ecosystem for the old policy's vocabulary. *Difficulty: low. Value: high — these are exactly the documents institutions read first.*

**UX.** The journey design is genuinely good: one door per territory, living summary, provenance-stamped exports, no dark patterns, chips distinguishing "legal obligation" vs "to validate professionally" — Tufte and Norman both approve of the information scent. Issues: 12 steps is heavy for a first session (offer save-and-return prominently — localStorage persistence already exists, surface it as "your draft is saved on this device"); the inline chip styles in `generate.html:19-35` hardcode light-mode hex colors that will fail contrast in dark mode — move them into the design system tokens; the hero copy "Douze étapes" describes the machine, not the outcome (Rams: describe what the person gets).

**Accessibility.** Baseline is present and real (skip links, `aria-live` on load states, `role="region"`, visible focus in the design system, an axe test suite). But the axe suite never runs in CI (R4 fixes), and the wizard's step transitions, error announcements, and the translate menu's listbox behavior need a manual screen-reader pass. A visually-impaired founder can enter the building; whether they can finish step 7 is untested.

**Contributor experience.** A lawyer who wants to contribute the FR module faces: five repos, bot state files inside jurisdiction folders (`.bot_state/` mixed with legal prose), and no single "how to write a jurisdiction module" guide (the TEMPLATE README is close). **R12:** a `CONTRIBUTING-JURISDICTIONS.md` walkthrough written for a lawyer, not a developer — where to write, what the bots do, what human review guarantees; move `.bot_state` out of the legal tree (it is machine state committed beside statutes — Principle 3 again). *Difficulty: low. Value: high — lawyers are the scarcest resource this project will ever recruit.*

**Legal posture.** Disclaimers are honest and well-placed; trademark policy separates official instance from forks correctly; REUSE/SPDX hygiene is excellent. One flag: **AGPL-3.0 on the Studio** will chill some government redistribution (several public-sector policies blanket-exclude AGPL). Tradeoff: AGPL prevents proprietary capture of the founder product (a real SOUL concern) vs. institutional adoption friction. The council leans **keep AGPL** — capture-resistance is constitutional here, adoption friction is negotiable via the existing "Mutua-compatible" conformance route — but document the choice explicitly in LICENSING.md so it reads as a decision, not an accident.

---

## 8. Personas (what each one hits today)

- **First-time founder (QC):** good journey; export ZIP broken (R3); saved-draft reassurance invisible.
- **Founder (scaffold territory):** dignified door, hollow house; "Draft" chip undersells the gap (R6).
- **Lawyer:** finds QC module credible (article-mapped, versioned, RFC trail); can't find where to start contributing (R12); the synthetic focus group naming would cost credibility if noticed (R5.3).
- **Co-op board member:** OUTPUTS.md and provenance stamps answer "who owns our documents" perfectly. Best-served persona.
- **Government employee:** stops at single-steward + personal account (R5).
- **Developer:** clean code, but four copies of every pack and only DCO in CI reads as "the tests are decorative" (R1, R4).
- **Translator:** no message catalogs to translate — strings live in HTML attributes and JS literals (R10).
- **Visually-impaired user:** solid skeleton, unverified journey (R4 + manual pass).
- **Mobile user:** design system is responsive; a twelve-step wizard on a phone needs the step rail collapsed — minor.
- **System administrator (self-hosting a fork):** static files, no server, trademark rules clear — genuinely easy. Second-best-served persona.

---

## 9. The plan

### Now (days) — stop the bleeding
1. **R3** vendor jszip → export works again.
2. **R2-interim** run `test_registry_packs.py` in a scheduled workflow against live checkouts of all repos; regenerate the drifted registries once.
3. **R5.1** create the GitHub organization; transfer repos.
4. **R11** doc-contradiction sweep (S0–S3 remnants, stale READMEs, delete dead files and `public/registry`).

### Next (weeks) — make the constitution executable
5. **R1** single build → deploy pipeline; delete all committed pack/registry copies.
6. **R4** the founder-journey CI test + wire the existing hub Playwright suites.
7. **R8/R9** innerHTML sweep + CSP + auto-merge allowlist narrowing.
8. **R6** honest coverage states across registry, UI, and metrics.
9. **R5.2/5.3** second steward seated; synthetic panels renamed and relocated.

### Later (months) — become the institution
10. **R7** three deep jurisdictions with named domain maintainers.
11. **R10** message catalogs; MT demoted to disclosed long-tail fallback.
12. **R12** the lawyer's contribution guide; `.bot_state` out of the legal tree.
13. Fiscal host / incorporation — ideally as a Québec solidarity co-op formed with Mutua's own QC module, documented publicly as the project's founding story.

---

## 10. Closing — the coherence test, applied to this review

SOUL §11 asks of every change: *does this make Mutua more faithful to its mission, or less?*

Applied honestly to the project today: the mission is faithful; the **implementation has quietly drifted from three of its own ten non-negotiable principles** — one source of truth (Principle 3, Finding 1), honesty about limits (Principle 9, Finding 4), and survival beyond persons (Principle 10, Finding 3). None of the drift is conceptual; all of it is executable backlog, and the constitution already contains its own correction in every case. That is the definition of a project worth finishing.

The software already knows how to feel like coming home. What it needs now is for the house to have two keyholders, one set of load-bearing walls instead of four copies of them, and rooms that say honestly which ones are still unfurnished.

—
*Review conducted 2026-07-23 across `mutua`, `mutua-spec`, `mutua-studio`, `mutua-ops`, `mutua-jurisdictions` at their current `main` states. Evidence: file paths and hashes cited inline; test executions reproduced locally.*
