# Rapport d’acceptation UI — 2026-07-15

Ce rapport décrit une implémentation et des tests locaux. Le groupe de discussion est **entièrement synthétique** : aucune validation par de vrais utilisateurs n’a eu lieu.

## État initial et direction retenue

La baseline montrait cinq identités de dépôts, un accueil orienté produit, Atlas en tableau plat, Studio sans carte persistante ni résumé, des erreurs système exposant les données manquantes et aucune surface Forge. Deux routes débordaient à 390 px et des polices Google étaient requises.

La simulation de neuf personas a comparé trois directions : clarté civique, espace de création et infrastructure technique. La décision retenue combine `PublicShell`, `StudioShell` et `TechnicalShell` avec une même navigation, les mêmes tokens et les mêmes signaux de confiance. Cette combinaison vient directement des besoins contradictoires observés dans la simulation : simplicité pour P1/P2/P8/P9, continuité de création pour P1/P3/P4, densité traçable pour P5/P6/P7.

## Architecture et livrables

Routes publiques : `/`, `/create`, `/atlas`, `/jurisdiction?id=…`, `/standard`, `/docs`, `/status`, `/governance`, `/contribute`, `/forge`. Les anciennes routes de confiance (`conformance`, `licensing`, `outputs`, `stewardship`, `trademarks`) conservent leurs liens profonds mais utilisent désormais le shell commun; leur interface concurrente et leurs polices distantes ont été supprimées.

Composants créés : navigation responsive, cartes de tâches, alertes, badges grade/readiness, filtres, liste territoriale hiérarchique, fiche juridiction, métriques, tableaux défilables au clavier, états vide/chargement/erreur, rail de 12 étapes, question active, résumé vivant, indicateur de sauvegarde et légende des couches normatives.

Le design system canonique se trouve dans `assets/design-system/`. Studio consomme une projection vérifiée par empreinte. Les sept projections Forge se trouvent dans `assets/data/status/`; elles n’exposent aucune valeur de secret et laissent les états GitHub distants à `unknown`.

## Résultats du parcours synthétique des neuf personas

| Persona simulé | Tâche rejouée après implémentation | Résultat local | Limite restante |
|---|---|---|---|
| P1 — premier projet | comprendre puis commencer | quatre choix immédiats; Québec démarre en deux actions | test modéré réel requis |
| P2 — international | trouver pays/subdivision et disponibilité | regroupement hiérarchique, grade et readiness séparés | taxonomie des noms à revoir humainement à grande échelle |
| P3 — accompagnement | reprendre et expliquer un projet | sauvegarde locale et résumé vivant visibles | aucun partage multiappareil |
| P4 — révision juridique | trouver source, provenance et dossier | source officielle, couches nommées, document maître ODT | validation professionnelle reste externe |
| P5 — maintien juridiction | trouver fraîcheur, travail restant et dépôt | Atlas détaillé et vue Forge juridictions | PR et fraîcheur distante restent inconnues sans API |
| P6 — contribution | identifier le dépôt et les commandes | guides par persona, contribution, README courts | aucun assistant de première contribution |
| P7 — maintien Forge | trouver workflow, revue humaine et dépôt | dashboard unifié, liens Actions, `unknown` honnête | pas de télémétrie GitHub temps réel |
| P8 — accessibilité | clavier, 320 px, erreurs et reprise | axe sans violation; reflow, skip links et focus | lecteur d’écran humain non testé |
| P9 — multilingue/non latin | changer l’interface, distinguer les langues, RTL | Hub/Atlas fr-en, Studio langue du territoire/document, test RTL | arabe informatif utilise encore le contenu anglais |

Les scores simulés de compréhension/découvrabilité ont progressé d’environ 2/5 à 4/5 pour P1–P6 et P8; P7 passe de 1/5 à 4/5 grâce à Forge. P9 reste à 3/5 en raison de la limite arabe ci-dessus. Ces nombres sont des heuristiques de revue, pas des mesures utilisateur.

## Tests et métriques

| Signal | Avant | Après |
|---|---:|---:|
| Captures automatisées | 30 (6 surfaces × 5 tailles) | 65 (13 états × 5 tailles) |
| Débordements horizontaux observés | 2 à 390 px | 0 à 320/390 px sur les surfaces testées |
| Atlas | 46 lignes plates | 46 réelles, 500 et 5 000 synthétiques; lots DOM de 100 max |
| Requêtes externes nécessaires | polices Google + Registry croisé | 0 sur Hub, Atlas, Forge et Studio Québec |
| axe-core WCAG 2.2 AA | non exécuté | 0 violation sur 6 surfaces × 2 largeurs |
| Accueil / Atlas / Forge | non budgétés | 21 / 87 / 69 kB transférés |
| Studio Québec | non budgété | 625 kB transférés, budget 1,8 MB |

Commandes passées : `npm run test:ui`, `npm run test:a11y`, `npm run test:performance`, `npm run test:visual`, test Node du chargeur strict, validations Registry/isolation, tests gouvernance/résilience, génération puis validation des projections et `git diff --check`.

Le parcours E2E vérifie cinq types coopératifs Québec, 17 régions, 12 étapes, revue, aperçu final, export ODT, provenance et sauvegarde. Il distingue aussi couverture incomplète, territoire absent et connexion défaillante.

## Captures avant / après

- Accueil mobile : [avant](./screenshots/before/home-390x844.png) · [après](./screenshots/after/home-390x844.png)
- Atlas desktop : [avant](./screenshots/before/atlas-1440x900.png) · [après](./screenshots/after/atlas-1440x900.png)
- Studio Québec desktop : [avant](./screenshots/before/studio-qc-1440x900.png) · [après](./screenshots/after/studio-1440x900.png)
- Studio erreur mobile : [avant](./screenshots/before/studio-s0-390x844.png) · [après](./screenshots/after/error-390x844.png)
- Forge mobile : inexistant avant · [après](./screenshots/after/forge-390x844.png)

Le jeu complet après inclut accueil, Atlas, fiche, Studio, revue, final, dashboard overview/Standard/Juridictions/Forge, erreur, vide et chargement aux cinq dimensions demandées.

## Limites et décisions humaines

- La recherche synthétique doit être remplacée par des tests modérés avec fondateurs, conseillers, juristes et utilisateurs de technologies d’assistance.
- Une personne compétente doit confirmer les noms, langues, sources, grades S2/S3 et l’actualité juridique; l’interface ne prend pas cette décision.
- Forge est une projection locale horodatée, pas une salle de contrôle en temps réel. L’accès GitHub authentifié et l’affichage de PR/incidents demandent une décision de sécurité et d’exploitation.
- L’audit Lighthouse doit être répété sur le déploiement Pages avec cache/CDN. Le lecteur d’écran et le zoom navigateur à 200 % demandent encore une inspection humaine formelle.
- L’interface arabe démontre le reflow RTL mais ne constitue pas une traduction arabe.
