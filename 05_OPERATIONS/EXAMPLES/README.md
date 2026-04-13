# 05_OPERATIONS/EXAMPLES — Exemples hypothétiques d'adoption COOP-OS

**Rôle :** Illustrations concrètes du processus d'adoption COOP-OS, produites à titre de démonstration.  
**Langue de référence :** Langue de la juridiction concernée (français pour les exemples QC).  
**Gouverné par :** [COSL-1.0](../../LICENSE.md)

> **Important :** Les dossiers de ce répertoire sont des **exemples hypothétiques**. Ils ne représentent pas des organisations existantes. Ils ont pour seul objet d'illustrer comment une coopérative utilise le cadre COOP-OS pour produire ses documents constitutifs à partir du fichier de publication (`06_RELEASES/`) correspondant à sa juridiction.

---

## Processus illustré

Le flux de génération d'un dossier d'adhésion COOP-OS suit la chaîne suivante :

```
00_CORE  +  01_GOVERNANCE
        │
        ▼
03_JURISDICTIONS/<code>/   ← module juridictionnel (interprétation + adaptation locale)
        │   (mis à jour automatiquement via les bots de 07_AUTOMATION/BOTS/)
        ▼
06_RELEASES/v<X.Y>_<code>.md   ← point d'entrée officiel pour l'adoptant
        │
        ▼
Formulaire d'adhésion COOP-OS   ← informations spécifiques de la coopérative
        │
        ▼
Dossier constitutif de la coopérative
  ├── FORMULAIRE_ADHESION.md   (données d'entrée)
  ├── STATUTS.md               (complétés depuis le modèle du release)
  └── REGLEMENT_REGIE_INTERNE.md (complété depuis le modèle du release)
```

**Principe clé :** L'adoptant ne doit s'appuyer que sur le fichier `06_RELEASES/` de sa juridiction — pas directement sur les fichiers sources de `03_JURISDICTIONS/`. Le fichier de publication consolide tout et se met à jour automatiquement au fil des changements légaux.

---

## Exemples disponibles

| Dossier | Juridiction | Type | Domaine | Version COOP-OS |
|---|---|---|---|---|
| [LES_ERABLES_QC](./LES_ERABLES_QC/) | CA/QC | Solidarité | Habitation mixte + CPE | 1.0-beta_CA-QC |

---

## Utiliser un exemple comme point de départ

1. **Lire** le fichier de publication de votre juridiction dans `06_RELEASES/`.
2. **Remplir** un `FORMULAIRE_ADHESION.md` avec les informations propres à votre coopérative.
3. **Compléter** les champs `[...]` dans les modèles de statuts et de règlement fournis par le release.
4. **Faire valider** les documents par un conseiller juridique avant tout dépôt officiel.
5. **Enregistrer** votre coopérative dans `08_ADOPTERS/` une fois constituée.

---

*Ce dossier fait partie du Cooperative OS. Gouverné par le [COSL-1.0](../../LICENSE.md).*
