# Journal des modifications

Format : [Keep a Changelog](https://keepachangelog.com/fr/1.1.0/) · versions : [SemVer](https://semver.org/lang/fr/).

## [1.0.0] — 2026-10-29

Première version stable. Plus aucun suffixe « draft », « alpha » ou « beta » dans les numéros de version.

### Ajouté
- Atlas (page Territoires) : les 155 territoires du registre, dont les 17 communautés autonomes espagnoles, avec un statut visible « Prêt » ou « En test » ; seul `<J>/publication.json` peut masquer un territoire.
- Recherche de l'Atlas par nom de pays (« Espagne » trouve aussi ses communautés autonomes).
- `scripts/sync-registry.mjs` : copie automatique du registre et de la table d'orientation depuis mutua-jurisdictions, puis régénération de `hub-index.json` (lancé par Global Runtime Sync).
- Test `tests/atlas-all.mjs` (CI) : chaque territoire est listé avec un statut, chaque lien de fiche s'ouvre, `hub-index.json` couvre exactement le registre.
- Questionnaire d'orientation sur les fiches (#327).
- Fiches de territoire dans leur langue officielle (#325).
- Page territoire « Se faire accompagner » (#303) et synchro de `accompagnement.json` (#304–#323).
- Territoires NB, NS, PE, NL, YT, NT et NU (#299) ; lots UE, Amérique latine, Afrique et Asie (#306–#324).
- `hub-index.json` généré automatiquement depuis `registry.json` (#301).

### Modifié
- Vitrine refaite avec Basecoat et Tailwind CSS v4, cinq étapes, l'essentiel seulement (#297, #298, #300, #302).
- Projections de statut (`assets/data/status/`) régénérées : 155 territoires.
- `hub-index.json` : la liste `draft` devient `in_test`.
- Charte constitutionnelle et règles de contribution : « Status: Draft » remplacé par « Version: 1.0.0 ».
- Auteur : Charles Tison, charles@tison.pro (#325, #326).

### Retiré
- Fusion de mutua-spec dans ce dépôt, docs obsolètes (#296).
- Dates de vérification inventées (#295).

[1.0.0]: https://github.com/azdak919/mutua/releases/tag/v1.0.0
