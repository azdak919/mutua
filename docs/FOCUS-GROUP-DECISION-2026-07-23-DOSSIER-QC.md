# Focus group — dossier QC généré (Coop Voileux)

> **Simulé.** Analyse du PDF  
> `Dossier de constitution et de gouvernance de Coop Voileux de Québec.pdf`  
> (export Studio, 12 p., 2026-07-23) + correctifs dans mutua-studio.

## Membres

| ID | Persona | Angle |
|----|---------|--------|
| FG-1 | Fondateur·e première fois | Anxiété, jargon |
| FG-2 | Conseiller·ère coop | Utilité pour conseil |
| FG-3 | Relecteur·rice juridique | Preuve / non-droit |
| FG-4 | Mainteneur juridiction | Traçabilité pack |
| FG-5 | Forge / ops | Usine, pas sermon |
| FG-6 | Contributeur OSS (Linus) | Propreté du livrable |
| FG-7 | Steward (Ulysses) | Quai égal, pas de grade |
| **FG-C** | **Client(e) type — Amélie** | **Voix produit finale** |

## Consensus divergences → décisions

| Problème (PDF) | FG-C / FG-1 | FG-3 legal | FG-6 / FG-7 | **Décision** |
|----------------|-------------|------------|-------------|--------------|
| Page de garde : leaf, grade, format | « Ça me fait peur » | Inutile en façade | Bruit | **Retirer** grade/leaf ; **Territoire : Québec** |
| § Métadonnées hash + commit | Incompréhensible | Utile **en fin** | Ne pas polluer le corps | **Sources** seulement |
| TOC `1. 2 Avis…` | Confus | — | Bug de numérotation | **Liste plate** numérotée une fois |
| Mission « produire et de vendre de construction… » | Fautes = perte de confiance | — | Corriger | **Grammaire FR mission** |
| `board.secretary`, `general_assembly` | « C’est du code » | IDs internes OK machine | Jamais en PDF | **humanId()** partout |
| Vocabulaire « Présidence = Présidence » | Bruit | — | Supprimer si égal | **Afficher seulement si différent** |
| Résilience `[COVERED]` × 17 | Dump technique | Garder gaps | Lister les écarts d’abord | **Langage clair + gaps first** |
| Matrice `{{ref:}}` / `R · D ·` | Illisible | Contenu utile | Une liste claire | **Libellés humains** |
| Annexe camelCase modules | Zéro valeur client | Option mainteneur | Remplacer par hiérarchie | **Hiérarchie documentaire** |
| Callouts répétés + pack jargon | Fatigue | 1 avis pro suffit en tête | Alléger | **Notice courte** |

## Votes (synthèse)

- **Simplifier le visage du document pour le client** : 8/8  
- **Garder une traçabilité technique en fin de dossier** : 7/8 (FG-C : « OK si en bas »)  
- **Ne jamais afficher de grade S0–S3 / peer en façade** : 8/8  

## Correctifs livrés (mutua-studio)

1. `mutua-generator.js` — clause de but FR (`frPurposeClause`)  
2. `governance-document-assembler.js` — humanisation, TOC, couverture, résilience, annexes, sources  

## Critère de succès (FG-C)

> « En 2 minutes je comprends qui nous sommes, où, quelle mission, qui décide.  
> Le reste, mon avocat le lit. »

Re-générer le dossier QC dans Studio pour valider le PDF.
