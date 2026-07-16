# Budgets UI pour GitHub Pages

Ces budgets visent une interface lisible sur connexion lente, sans dépendance réseau nécessaire au fonctionnement.

| Surface | Transfert initial maximal | Mesure actuelle de référence |
|---|---:|---:|
| Accueil | 180 kB | ~21 kB |
| Atlas | 240 kB | ~87 kB, catalogue réel inclus |
| Forge | 320 kB | ~69 kB, sept projections incluses |
| Studio Québec | 1,8 MB | ~625 kB, moteur documentaire et JSZip inclus |

Règles complémentaires : aucune police distante, aucune image obligatoire, aucune requête vers un autre origin au chargement, 100 lignes Atlas rendues au maximum par lot, aucun débordement horizontal à 320 px. `npm run test:performance` applique les budgets de transfert; `npm run test:ui` vérifie Atlas avec 46, 500 et 5 000 entrées.

LCP et CLS restent à suivre dans un audit Lighthouse de déploiement : le serveur local sans cache ni CDN ne représente pas GitHub Pages. Les changements doivent conserver une structure HTML stable avant le chargement des données et éviter l’insertion d’images sans dimensions.
