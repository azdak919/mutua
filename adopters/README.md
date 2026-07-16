# Adopters registry — Registre des organisations adoptantes

> **Multi-repo note (2026):** During the ecosystem split, this registry was briefly absent from the hub tree.
> It is restored here as the **COSL-1.0 adopting-organization registry** (share-alike / transparency surface).
> Example pedagogical co-ops may also appear under Studio examples; real COSL registrations belong here.


**Rôle :** Vitrine des coopératives qui ont adopté le cadre Mutua et rendu leurs statuts publics.
**Langue de référence :** Bilingue — les sous-dossiers peuvent être rédigés dans la langue de la juridiction concernée.
**Gouverné par :** [COSL-1.0](../LICENSE.md)

> **Note :** Ce dossier est la couche *utilisateur* du système. Il ne fait pas partie du cadre Mutua lui-même. Les organisations y déposent leurs documents adaptés; elles n'en sont pas les auteurs au sens du noyau.

---

## Pourquoi ce dossier existe / Why this folder exists

Mutua est conçu pour être adopté, adapté et réutilisé. Ce registre permet à toute organisation adoptante de :

1. **Rendre publics ses statuts adaptés**, conformément à l'obligation de partage du COSL-1.0 (Section 3.2).
2. **Servir d'exemple concret** pour d'autres coopératives qui envisagent l'adoption.
3. **Participer au réseau** des organisations Mutua et bénéficier de la révision communautaire.

Mutua is designed to be adopted, adapted, and reused. This registry allows any adopting organization to:

1. **Publish its adapted documents**, as required by the COSL-1.0 share-alike obligation (Section 3.2).
2. **Serve as a concrete example** for other cooperatives considering adoption.
3. **Join the network** of Mutua organizations and benefit from community review.

---

## Structure d'un dossier adoptant / Adopter folder structure

Chaque organisation adoptante dispose d'un sous-dossier nommé selon la convention suivante :

```
SLUG_JURIDICTION/
```

Où :
- **SLUG** est un identifiant court, en majuscules, sans accents, avec underscores (ex. `LES_ERABLES`, `COOP_NORD`).
- **JURIDICTION** est le code pays-province/état ISO 3166 (ex. `QC`, `FR`, `BE`).

Each adopting organization has a subfolder named according to the following convention:

```
SLUG_JURISDICTION/
```

### Contenu minimal recommandé / Recommended minimum contents

| Fichier / File | Description |
|---|---|
| `README.md` | Fiche descriptive de la coopérative / Cooperative overview card |
| `STATUTS.md` | Statuts constitutifs complétés / Completed articles of incorporation |
| `REGLEMENT_REGIE_INTERNE.md` | Règlement de régie interne complété / Completed internal rules |

Les organisations peuvent ajouter tout document supplémentaire (politique, procédure, rapport) dans leur propre sous-dossier.

Organizations may add any additional documents (policies, procedures, reports) in their own subfolder.

---

## Comment enregistrer votre coopérative / How to register your cooperative

1. **Forker** ce dépôt.
2. **Créer** un sous-dossier `08_ADOPTERS/VOTRE_SLUG_JURIDICTION/`.
3. **Rédiger** au minimum un `README.md` et vos statuts adaptés.
4. **Soumettre une pull request** avec l'étiquette `adopter-registration`.
5. La pull request est **revue** par un Mainteneur Mutua pour vérifier la conformité COSL-1.0 (attribution, partage sous même licence).
6. Une fois fusionnée, votre organisation apparaît dans la liste ci-dessous.

---

## Organisations enregistrées / Registered organizations

| Organisation | Juridiction | Type | Domaine | Version Mutua |
|---|---|---|---|---|
| *(no real organization registered yet — see [`05_OPERATIONS/EXAMPLES/`](../05_OPERATIONS/EXAMPLES/) for demo)* | — | — | — | — |

> **Note :** L'exemple hypothétique « Coopérative de solidarité Habitat Intergénérationnel Les Érables » a été déplacé vers [`05_OPERATIONS/EXAMPLES/LES_ERABLES_QC/`](../05_OPERATIONS/EXAMPLES/LES_ERABLES_QC/) — il illustre le processus d'adoption sans représenter une organisation réelle.

---

## Attribution requise / Required attribution

Tout document dans ce dossier doit inclure la mention :

> *« Basé sur Mutua — Sous licence COSL-1.0 — Charles Tison »*

*(Réf. : [LICENSE.md](../LICENSE.md), Section 3.1)*

---

*Ce dossier fait partie de Mutua. Il est maintenu sous l'autorité du [COSL-1.0](../LICENSE.md).*
