# Mutua — Rapport de réalignement constitutionnel et plan d'exécution

**Date :** 2026-07-23
**Portée :** les cinq dépôts (`mutua`, `mutua-spec`, `mutua-jurisdictions`, `mutua-studio`, `mutua-ops`)
**Précède :** l'audit complet du même jour — [`docs/REVIEWS/2026-07-23-RADICAL-REVIEW.md`](../REVIEWS/2026-07-23-RADICAL-REVIEW.md) (Phase 1 — découverte, carte de l'écosystème, exécution des tests, divergences relevées).

Ce document couvre la **Phase 2** (rapport de réalignement), la **Phase 3** (plan en lots), et consigne les lots des **Phases 4–5** déjà exécutés et vérifiés dans cette intervention.

---

## Phase 2 — Rapport de réalignement

### Ce qui correspond à la mission (à conserver tel quel)

| Composant | Verdict |
|-----------|---------|
| `SOUL.md` et la chaîne de préséance (loi → Core → juridiction → organisation → pratique) | Fidèle. C'est le meilleur actif du projet. |
| Les **trois niveaux normatifs** exigés par le réalignement | **Déjà implémentés** dans `mutua-governance-engine.js` (`buildSeparatedDocuments` : statuts / charte à pouvoirs réservés / règlement intérieur / politiques opérationnelles) et distingués de la qualification juridique locale via le pack. À confirmer, pas à reconstruire. |
| Le cadre de **détection de risques** (résilience, contradictions, scénarios de capture) | Existant (`runResilience`, `detectContradictions`, fixtures `fixture-mission-capture`, `fixture-quorum-collapse`, etc.). Il **explique et ne décide pas** — conforme au §5 du mandat. Couverture de test ajoutée. |
| Chargeur strict de packs (états d'échec typés, hachage de contenu) | Proportionné : il vérifie l'intégrité d'un artefact distribué et empêche la modification silencieuse — exactement les cas où §9 autorise la cryptographie. Ni plus, ni moins. Conserver. |
| Constitution des bots (structure auto-fusionnable, substance juridique humaine, kill-switch) | Fidèle. Conserver. |
| Posture locale-d'abord (aucun compte, données dans le navigateur, provenance sur les exports) | Fidèle. Renforcée par cette intervention (divulgations honnêtes). |
| Matrice de licences, DCO, REUSE, politique de marques | Conserver. |

### Ce qui s'éloignait de la mission (corrigé ou planifié)

| Écart | Principe violé | État |
|-------|----------------|------|
| Trois hachages différents pour le même pack selon le registre consulté ; test d'intégrité en échec 46/46 | Une seule source de vérité par fait (SOUL §4.3) | **Corrigé** (lots S1–S3) |
| Export du dossier cassé en production (`node_modules` absent des Pages) | La promesse centrale au fondateur | **Corrigé** (lot S1) |
| Notes juridiques génériques non vérifiées (« Objects under local co-operative law — X. ») sur 45 territoires | Honnêteté épistémique (SOUL §9) ; §12 du mandat | **Corrigé** (lot S3) |
| Territoires squelettes présentés sans explication dans le parcours | Honnêteté juridictionnelle (§11) | **Corrigé** (lot S4) — note claire + source officielle, cinq langues |
| Noms internes dans les documents produits (« GovernanceDocumentAssembler », « Leaf ID », « Juridiction (leaf) ») | §12 du mandat | **Corrigé** (lot S5) + test de non-régression |
| Réponses des fondateurs injectées en HTML brut (résumé de cohérence) ; suggestions de villes injectées depuis des données externes | Sécurité des entrées (§13) | **Corrigé** (lot S6) + CSP sans script inline |
| Promesse « Rien n'est envoyé par défaut » contredite par les suggestions de villes (OpenStreetMap) et les traductions | Transparence | **Corrigé** (lot S6) — divulgation exacte au point d'usage |
| Contradictions documentaires (README Studio exigeant S0–S3, CONFORMANCE définissant l'échelle abolie) | Gouvernance cohérente | **Corrigé** (lot S7) |
| Personnes réelles nommées dans un panel simulé au sein d'un document normatif | Crédibilité institutionnelle (§14) | **Corrigé** (lot S7) |
| Intendance à une seule personne, contact d'urgence « à remplir », dépôts sous compte personnel | Survie au-delà des personnes (SOUL §10) ; §14 | **Humain requis** — voir plan, lot H1. Aucun code ne peut le corriger. |
| Profondeur juridique réelle : 1 territoire substantiel sur 46 | Profondeur avant étendue (§11) | **Planifié** — lot H2 ; le gel de nouveaux squelettes est recommandé. |

### Ce qui doit être simplifié / supprimé / fusionné (au-delà des lots exécutés)

- **Supprimé (fait)** : `mutua-studio/public/` (copies mortes, ~24 000 lignes), sorties `public/` du générateur, note juridique générique.
- **À simplifier ensuite** : `mutua-generator.js` (2 044 lignes mêlant coquille UI, géo, état du wizard) — scinder selon les étages que le compilateur nomme déjà. Migration ES modules sans étape de build. (Lot T2.)
- **À fusionner à terme** : les projections du hub (`mutua/assets/data`) devraient être déployées par CI plutôt que commises — dernier doublon restant, entre dépôts cette fois. (Lot T1, arbitrage : instantanés de release pour l'audit hors-ligne.)
- **À ne pas toucher** : les stubs de redirection `generate-mutua-charter-*.html` (stabilité des liens publics > propreté du listing) ; la prose juridique QC (substance humaine).

### Risques de migration

| Risque | Mitigation appliquée |
|--------|----------------------|
| Régénérer les packs change les hachages consommés par des liens existants | Le chargeur vérifie registre + manifeste + pack ensemble ; les trois ont été régénérés atomiquement et les quatre suites d'intégrité passent. |
| La CSP casse un script inline oublié | Script inline extrait vers `generate-boot.js` ; pages vérifiées ; la CSP liste exactement les hôtes observés dans le code. |
| La suppression de `public/` casse un consommateur inconnu | Recherche exhaustive : zéro référence dans code, workflows, tests et docs des cinq dépôts. |
| Blanchir les notes juridiques retire de l'information utile | Seul le motif générique anglais non vérifié a été blanchi ; QC (vérifié humainement) et ON (override revu au build) conservés. |

---

## Phase 3 — Plan d'exécution en lots

### Lots exécutés dans cette intervention (Phases 4–5)

| Lot | Problème | Fichiers | Vérification |
|-----|----------|----------|--------------|
| **S1** Export restauré | jszip absent des Pages → export dossier/ODT mort | `web/vendor/mutua-zip.js` (écrit sans dépendance), `generate.html` | `tests/zip-writer.test.js` (lecteur indépendant) + lecture par `zipfile` Python |
| **S2** Constructeur unifié | Le générateur écrivait 3 arbres de distribution | `build_global_registry_and_packs.py`, workflows ops | 4 suites d'intégrité vertes |
| **S3** Vérité re-synchronisée | Registre canonique ≠ packs livrés (46/46) | `registry/registry.json`, `RUNTIME_MANIFEST.json`, packs régénérés, `form_options.json` ×45 | `test_registry_packs` : OK 46 ; `check_pack_isolation` : OK |
| **S4** Honnêteté territoriale | Squelettes sans explication | `mutua-jur-ui.js`, `mutua-ui.css` (note + source officielle, 5 langues) | Revue visuelle du bloc identité |
| **S5** Documents propres | Noms internes dans les exports | assembler, master-document | `tests/document-generation.test.js` — interdiction testée de 14 jetons internes |
| **S6** Sécurité des entrées | innerHTML brut (réponses, géo externe), script inline, promesse de confidentialité inexacte | `generate-boot.js`, `mutua-generator.js`, CSP sur les 2 pages, textes d'accueil | Tests + `node --check` sur chaque fichier modifié |
| **S7** Cohérence documentaire | S0–S3 résiduels, panel nommant des personnes réelles | `CONFORMANCE.md`, `CONTRIBUTING.md`, `TRADEMARKS.md`, README Studio, `BOTS-CONSTITUTION.md` | grep d'écosystème |
| **S8** CI | Aucun test exécuté sur les dépôts produits | `.github/workflows/ci.yml` (studio) | 16 tests verts localement |

### Lots restants — humains d'abord (aucun code ne les remplace)

| Lot | Contenu | Critère d'acceptation |
|-----|---------|----------------------|
| **H1** Institution | Organisation GitHub à deux propriétaires ; second steward siégé ; contact de rupture d'urgence nommé dans `STEWARDS.md` | Plus aucun « à remplir » dans STEWARDS.md ; accès critiques détenus par ≥ 2 humains |
| **H2** Profondeur | Geler les nouveaux squelettes ; porter 2–4 territoires (ON/BC, FR…) au niveau de QC avec un mainteneur de domaine nommé chacun | Chaque territoire « live » a statuts + règlement + concordance avec références d'articles et une attestation humaine |
| **H3** Hôte institutionnel | Structure d'accueil (l'incorporation de Mutua en coopérative de solidarité québécoise via son propre module QC est la voie recommandée) | Entité existante, documentée publiquement |

### Lots techniques suivants (ordre recommandé)

| Lot | Contenu | Risque | Retour arrière |
|-----|---------|--------|----------------|
| **T1** Projections en artefacts | Les projections du hub (`assets/data`) et à terme les packs deviennent des artefacts de déploiement Pages construits par CI, plus des commits ; instantanés attachés aux releases de `mutua-jurisdictions` pour l'audit | Moyen (touche 3 workflows Pages) | Revenir aux commits ; le constructeur reste inchangé |
| **T2** Scission du générateur | `mutua-generator.js` scindé par étage (coquille / géo / wizard / export) en modules ES sans build | Faible (mécanique) | Fichier par fichier |
| **T3** Test de parcours navigateur | Un test Playwright : choisir `ca-qc` → 12 étapes → exporter → ouvrir le ZIP ; variante sur un territoire squelette vérifiant la note d'honnêteté ; câbler les suites Playwright du hub (a11y, i18n, perf) en CI | Faible | Supprimer le workflow |
| **T4** Balayage innerHTML complet | Règle lint interdisant `innerHTML` non échappé ; conversion des sites restants | Faible | Par fichier |
| **T5** Catalogues de messages | Extraire les chaînes `data-fr`/`data-en` et les dictionnaires JS en catalogues par langue ; la traduction automatique reste un repli divulgué pour la longue traîne | Moyen | Progressif par page |
| **T6** Statuts de couverture enrichis | Étendre `scaffold`/`live` vers le vocabulaire du §11 (recherche préliminaire → pilote → stable) dans le registre, l'UI et les métriques — en gardant l'équité d'accès (même parcours partout) | Faible | Champ additif, rétrocompatible |

### Validation par personas (Phase 7 — état après cette intervention)

- **A. Jeunes fondateurs (QC)** : parcours complet fonctionnel, export restauré, résumé de cohérence sûr. Reste : T3 (preuve automatisée du parcours), T5 (langage encore inégal).
- **B. Reprise par les employés** : la séparation propriété/gestion/travail et les protections contre la concentration existent dans le moteur (pouvoirs réservés, scénarios de résilience) ; le dossier maître les exprime. Reste : H2 pour la crédibilité juridique hors QC.
- **C. Accompagnateur professionnel** : traçabilité (provenance, hachages, statuts) désormais cohérente de bout en bout ; séparation officiel/provisoire rendue visible (note squelette). Reste : T6, vue professionnelle dédiée.
- **D. Juriste / autorité** : sources, versions, transformations et limites lisibles ; documents sans artefacts internes (testé). Reste : H1 — aucune autorité publique ne s'engagera face à un projet à un seul humain.

### Compromis documentés

1. **Équité territoriale vs honnêteté** : l'équité gouverne l'accès et la dignité (même parcours partout) ; l'honnêteté gouverne l'état épistémique (la note squelette dit ce qui n'est pas vérifié). Les deux coexistent ; classer les territoires reste interdit.
2. **Copies commises vs artefacts CI** : cette intervention a réduit les copies de 3 à 2 (registre canonique + arbre de distribution unique) sans toucher aux déploiements Pages. T1 finit le travail ; les instantanés de release conservent l'auditabilité hors-ligne.
3. **AGPL du Studio** : conservée — la résistance à la capture prime sur la friction d'adoption ; la voie « Mutua-compatible » reste ouverte aux redistributions contraintes.
4. **Suggestions de villes** : conserver la fonctionnalité (elle sert la clarté du fondateur) avec divulgation exacte, plutôt que la retirer ou la cacher.
