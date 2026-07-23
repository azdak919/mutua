# Simulation 10 clients — module Québec (ca-qc)

> Navigateur simulé (moteur + assembleur, sans UI réelle). Personas fondateurs QC.

## Personas

| ID | Coop | Type légal | Membres attendus |
|----|------|------------|------------------|
| C01–C02, C08–C09 | Travail | `travail` | Travailleurs **seulement** |
| C06 | CTA | `travailleurs_actionnaire` | Travailleurs **seulement** |
| C03 | Consommateurs | `consommateurs` | Utilisateurs |
| C04, C10 | Producteurs | `producteurs` | Utilisateurs |
| C05, C07 | Solidarité | `solidarite` | Multi |

## Avis sur le document

- **OK** : brouillon non adopté, validation pro, membres worker-only pour coops de travail
- **OK** : dossier maître unique (~100 blocs)
- **Friction** (corrigée) : trop de cases en continuité → options avancées repliées
- **Friction** (corrigée) : cases utilisateurs/soutien pour coop de travail → masquées + verrouillées
- **Reste** : section résilience du PDF encore dense pour non-juristes

## Correctifs Studio

1. `syncMembersToType` : worker / worker_shareholder → membres travailleurs seuls
2. Étape continuité : 2 questions visibles + options avancées
3. Étape politiques : 1 question volontaire
4. Résilience : auto-lancement + libellés FR

Score moyen simulation : ~8–9/12 dimensions agrégées (voir `.tmp-qc-sim/summary.json` local).
