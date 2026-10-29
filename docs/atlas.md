# Atlas (page Territoires)

- Source : `assets/data/registry.json`, copie exacte de `mutua-jurisdictions/registry/registry.json`.
  `scripts/sync-registry.mjs` la met à jour (avec `orientation.json` et `hub-index.json`) ; Global Runtime Sync
  (mutua-ops) le lance et ouvre une PR. `npm run check:registry` signale un retard.
- Tous les territoires sont listés. Seul `<J>/publication.json` (`visible_in_atlas: false`) en masque un.
- Statut visible : **Prêt** (données locales, documents dans la langue locale, ouvert dans le Studio) ou **En test**.
  Un territoire `visible_in_studio: false` affiche « Bientôt » au lieu du bouton Commencer.
- `hub-index.json` : `jurisdictions` (tous), `live` (utilisables dans le Studio), `in_test` (les autres).

## Tests (CI, tous les territoires)

| Test | Vérifie |
|------|---------|
| `tests/atlas-all.mjs` | chaque territoire est listé avec un statut, chaque lien de fiche s'ouvre, `hub-index.json` = registre |
| `tests/jurisdiction-lang.mjs` | chaque fiche s'ouvre dans sa langue officielle |
| `tests/orientation.mjs` | le questionnaire recommande un type permis partout |
| `npm run check:hub-index` | `hub-index.json` à jour |
