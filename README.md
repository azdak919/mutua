# Mutua

**Des coopératives claires, sous la loi de leur lieu.**

Mutua est une infrastructure ouverte qui aide à concevoir une coopérative sous la loi de son territoire, avec des règles cohérentes, un état de maturité transparent et une gouvernance résistante à la capture.

- **Site principal :** <https://azdak919.github.io/mutua/>
- **Mutua Studio :** <https://azdak919.github.io/mutua-studio/>
- **Tableau de bord technique :** [`forge.html`](./forge.html)
- **Statut public :** [`status.html`](./status.html)

## Aperçu (v1.0.0)

- **155 territoires dans l’Atlas** (dont les 17 communautés autonomes espagnoles ainsi que les provinces, États et Länder dotés de leur propre loi) ; chaque territoire affiche honnêtement son état (« Prêt » ou « En test ») et seul `<J>/publication.json` peut le masquer.
- **Questionnaire d’orientation :** 6 à 10 questions qui recommandent le type de coopérative permis par la loi locale.
- **Interface multilingue :** ouverture dans la langue de la juridiction (38 langues, sens droite à gauche pris en charge pour l’arabe et l’hébreu), avec français et anglais en option.
- **Documents juridiques cohérents :** rédigés dans la langue de la juridiction, minimums légaux vérifiés (convocation, quorum, conseil), fondateurs nommés avec signatures et avis juridique unique en page 2.
- **Lois archivées article par article**, avec la source et le lien officiel, et audit PDF automatique en intégration continue.
- **Interface :** Basecoat et Tailwind CSS v4.

Historique des versions : [`CHANGELOG.md`](./CHANGELOG.md).

## Points d’entrée

| Document ou page | Lien |
| --- | --- |
| Principes fondateurs | [`SOUL.md`](./SOUL.md) |
| Matrice des licences | [`LICENSING.md`](./LICENSING.md) |
| Pacte d’intendance | [`MUTUA-STEWARDSHIP-COVENANT.md`](./MUTUA-STEWARDSHIP-COVENANT.md) |
| Intendants et succession | [`STEWARDS.md`](./STEWARDS.md) |
| Gouvernance | [`GOVERNANCE.md`](./GOVERNANCE.md) |
| Protocole de groupes de discussion | [`docs/FOCUS-GROUP-PROTOCOL.md`](./docs/FOCUS-GROUP-PROTOCOL.md) |
| Atlas des territoires | [`territoires.html`](./territoires.html) et [`atlas.html`](./atlas.html) — voir [`docs/atlas.md`](./docs/atlas.md) |

## Écosystème

| Projet | Dépôt |
| --- | --- |
| **Mutua** (portail, Atlas et système de design canonique) | ce dépôt |
| **Mutua Standard** | [`mutua-spec`](https://github.com/azdak919/mutua-spec) |
| **Mutua Jurisdictions** (règles juridiques locales et registre) | [`mutua-jurisdictions`](https://github.com/azdak919/mutua-jurisdictions) |
| **Mutua Studio** (parcours fondateur et compilateur) | [`mutua-studio`](https://github.com/azdak919/mutua-studio) |
| **Mutua Forge** (projections et outillage) | [`mutua-ops`](https://github.com/azdak919/mutua-ops) |

Détails dans [`ECOSYSTEM.md`](./ECOSYSTEM.md).

## Démarrage local et tests

```bash
git clone https://github.com/azdak919/mutua.git
cd mutua
npm ci
npm test
```

Pour afficher le site localement :

```bash
python3 -m http.server 8080
# Ouvrir http://localhost:8080/
```

Autres commandes utiles définies dans `package.json` :

- `npm run build:css` : reconstruit la feuille de style Tailwind.
- `npm run build:hub-index` : régénère l’index du portail.
- `npm run test:visual` : lance les vérifications visuelles.

Ce dépôt héberge le portail, l’Atlas et le système de design canonique. Les projections dérivées sont générées par `mutua-ops` et les règles juridiques restent dans `mutua-jurisdictions`.

## Contribution

Voir [`CONTRIBUTING.md`](./CONTRIBUTING.md). Tous les commits exigent une signature DCO (`git commit -s`).

## Licence et réutilisation

| Contenu | Licence | Référence |
| --- | --- | --- |
| Code du site, scripts, schémas et tests | Apache-2.0 | [`LICENSE`](./LICENSE) |
| Contenu éditorial du portail et documentation | CC-BY-4.0 | [`LICENSES/CC-BY-4.0.txt`](./LICENSES/CC-BY-4.0.txt) |
| Modèles de charte, statuts et documents générés | CC-BY-SA-4.0 | [`OUTPUTS.md`](./OUTPUTS.md) |
| Nom, logo et badges officiels | Droits réservés | [`TRADEMARKS.md`](./TRADEMARKS.md) |

Matrice complète de l’écosystème : [`LICENSING.md`](./LICENSING.md).

## Auteur

Mutua est une œuvre de **Charles Tison** (© 2026). Le dépôt est hébergé sur le compte GitHub `azdak919`. Coordonnées : [charles@tison.pro](mailto:charles@tison.pro) (voir [`AUTHORS`](./AUTHORS)).
