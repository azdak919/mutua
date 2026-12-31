# AGENTS.md

1. Read [`SOUL.md`](./SOUL.md).
2. Work in **one** repo per task.
3. Registry ≠ law. Leaves hold legal truth.
4. Bots propose and may complete **structure**; humans decide **legal substance** and SOUL amendments.
5. **Peer equity** — no founder-facing grade ladder (S0–S3). Soft transparency only (`base` | `enriched`).
6. No product identity other than Mutua / Standard / Atlas / Studio / Forge.
7. Licensing: [`LICENSING.md`](./LICENSING.md).
8. Governance: [`GOVERNANCE.md`](./GOVERNANCE.md) · stewards: [`STEWARDS.md`](./STEWARDS.md).
9. Bots: free under constitution — [BOTS-CONSTITUTION](https://github.com/azdak919/mutua-ops/blob/main/docs/BOTS-CONSTITUTION.md).

---


## Règles obligatoires pour les agents

- Faire uniquement ce que demande l’issue, sans remaniement non demandé. Travailler sur une branche et ouvrir une pull request vers `main` ; ne jamais pousser directement sur `main`.
- Chaque commit est signé `Charles Tison <charles@tison.pro>`, auteur et committer, avec `git commit -s` (ligne `Signed-off-by`, exigée par la vérification DCO). Configurer ces valeurs localement pour le dépôt.
- Ne jamais faire de push forcé ni réécrire un historique déjà poussé. Ajouter explicitement les fichiers voulus (`git add chemin/vers/fichier`) ; jamais `git add -A` ni `git add .`.
- Ne jamais désactiver un workflow ou un test pour faire taire un échec : corriger la cause.
- Ne toucher à aucun secret. Ne jamais versionner de jeton ni de secret.
- Quand un chantier change, mettre à jour [CHANTIERS.md](CHANTIERS.md) dans la même pull request, selon ses conventions. Chaque chantier ouvert correspond à une seule issue GitHub portant l’étiquette « chantier ».
- Rédiger l’interface et les textes en français, avec les termes de l’OQLF. Utiliser des systèmes de design libres et éprouvés plutôt que du CSS entièrement fait à la main.

## Règles propres à Mutua

- Licence : `mutua` est sous **Apache-2.0**. Conserver les licences des trois dépôts : `mutua-studio` sous AGPL-3.0, `mutua` et `mutua-jurisdictions` sous Apache-2.0.
- Ne jamais mettre `draft` dans les numéros de version.
- Les documents exportés comportent un seul avis juridique, à la page 2.
- Chaque module affiche toutes les juridictions.

## ⛔ RÈGLE DURE — branche + tests avant `main`

Voir la source de vérité multi-outils :
[`../GIT-AND-TEST-SAFETY.md`](../GIT-AND-TEST-SAFETY.md) (depuis un dépôt sous `VisualCode/`)
ou `VisualCode/GIT-AND-TEST-SAFETY.md`.

**Interdit** : commit/push non testé sur `main`.  
**Obligatoire** : branche `fix|feat|chore/...` → tests locaux verts → push branche → PR/merge.  
**LE-RADAR UI/CSS** : `npm run check` + Playwright (au minimum mât/smoke) avant push.


## Ledger — dettes techniques volontaires

> **Avertissement pour tout agent IA (Grok, Claude, Cursor, etc.)** : ce ledger enregistre une
> **dette technique volontaire**, pas du travail oublié. On la solde à un rythme raisonnable,
> une ligne à la fois, avec l'accord de l'humain.

Statuts : `open` · `ready` (tech/tests OK pour tenter) · `blocked` · `wontfix` (décision).

| ID | Dette | Pourquoi c'est volontaire | Signaux « tech assez mûre » | Effort | Statut |
|----|-------|---------------------------|------------------------------|--------|--------|

*(Tableau vierge — ajouter une ligne seulement si le même problème revient 2× dans des sessions distinctes, ou si l'humain le demande.)*

### Dettes résolues (historique)

| ID | Résolu | Note |
|----|--------|------|

### Balises anti-glouton

| Balise | Règle dure |
|--------|------------|
| **MAX 1 dette / session de chat** | Après une dette **soldée** → `npm run agents:propose` (ou `node scripts/agents-ledger.mjs --propose`) → **STOP**. |
| **MAX 2 dettes / jour calendaire** | Même sur plusieurs sessions le même jour. |
| **« Continue » ≠ carte blanche** | = finir le ticket en cours, pas « tout le ledger ». |
| **Ticket métier d'abord** | Si l'humain a un bug/feature, zéro dette ledger tant que ce n'est pas livré. |
| **Ajouter une ligne au ledger** | Seulement si le problème est réel et récurrent — jamais inventer une dette pour prolonger la session. |

Commandes :

```bash
node scripts/agents-ledger.mjs              # tableau open|ready
node scripts/agents-ledger.mjs --propose    # 1 suggestion OU balise STOP
node scripts/agents-ledger.mjs --record-sold D1
node scripts/agents-ledger.mjs --reset-session
node scripts/agents-ledger.mjs --json
```

## Questionnaire d’orientation

`assets/data/orientation.json` est copié depuis `mutua-jurisdictions/registry/orientation.json` (généré par mutua-ops) en même temps que `registry.json`. Ne pas le modifier à la main. Moteur : `assets/js/orientation.js`. Test : `tests/orientation.mjs`.
