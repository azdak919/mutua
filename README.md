# Mutua

**Des coopératives claires, sous la loi de leur lieu.**  
*Clarté collective.*

Mutua est l’infrastructure ouverte qui aide à concevoir une coopérative sous la loi de son lieu, avec des règles cohérentes, une maturité honnête et une résistance à la capture.

## Fonctionnalités (v1.0.0)

- **155 territoires** dans l'Atlas, dont les 17 communautés autonomes espagnoles et les provinces, États et Länder qui ont leur propre loi ; chacun affiche « Prêt » ou « En test ». Seul `<J>/publication.json` masque un territoire.
- **Questionnaire d'orientation** : 6 à 10 questions, recommande le type de coop permis par la loi locale.
- **Interface multilingue** : s'ouvre dans la langue de la juridiction ; 38 langues, droite à gauche pour l'arabe et l'hébreu ; anglais et français en option.
- **Documents dans la langue de la juridiction** (fr, en, es, de, it, nl, pt ; d'autres suivent), annexes en français et en anglais en option.
- **Avis juridique unique en page 2**, dans la langue de la juridiction, puis en français, puis en anglais.
- **Minimums légaux** (convocation, quorum, conseil) et **fondateurs nommés** avec signatures.
- **Lois archivées article par article**, avec la source et le lien officiel.
- **Audit PDF automatique** de toutes les juridictions en CI.
- **Basecoat + Tailwind CSS v4**.
- Auteur : **Charles Tison** <charles@tison.pro>. Historique : [CHANGELOG.md](./CHANGELOG.md).

## Start here

| Step | Link |
|------|------|
| Constitution | [`SOUL.md`](./SOUL.md) |
| Licensing | [`LICENSING.md`](./LICENSING.md) |
| Stewardship | [`MUTUA-STEWARDSHIP-COVENANT.md`](./MUTUA-STEWARDSHIP-COVENANT.md) |
| Stewards / succession | [`STEWARDS.md`](./STEWARDS.md) |
| Governance | [`GOVERNANCE.md`](./GOVERNANCE.md) |
| Focus group protocol | [`docs/FOCUS-GROUP-PROTOCOL.md`](./docs/FOCUS-GROUP-PROTOCOL.md) |
| Atlas | [`territoires.html`](./territoires.html) — voir [`docs/atlas.md`](./docs/atlas.md) |
| Studio | https://azdak919.github.io/mutua-studio/ |
| Statut public | [`status.html`](./status.html) |
| Dashboard technique | [`forge.html`](./forge.html) |

## Ecosystem

| Product | Repository |
|---------|------------|
| **Mutua** (hub) | this repo |
| **Mutua Standard** | [mutua-spec](https://github.com/azdak919/mutua-spec) |
| **Mutua Atlas** | registry in [mutua-jurisdictions](https://github.com/azdak919/mutua-jurisdictions) + [atlas.html](./atlas.html) |
| **Mutua Studio** | [mutua-studio](https://github.com/azdak919/mutua-studio) |
| **Mutua Forge** | [mutua-ops](https://github.com/azdak919/mutua-ops) |

See [ECOSYSTEM.md](./ECOSYSTEM.md).

## Local et tests

```bash
python3 -m http.server 8080 --directory ..
# ouvrir http://localhost:8080/work/
npm install
npm test
npm run test:visual
```

Ce dépôt possède le Hub, Atlas et le design system canonique. Les projections sûres sont générées par `mutua-ops`; les règles juridiques restent dans `mutua-jurisdictions`. Responsabilité et contact : owner `azdak919`, processus dans [CONTRIBUTING.md](./CONTRIBUTING.md).

## License and reuse

See [`LICENSING.md`](./LICENSING.md). Site code: Apache-2.0. Hub content: CC-BY-4.0. Charter and statute templates and generated documents: CC-BY-SA-4.0. Trademarks: [`TRADEMARKS.md`](./TRADEMARKS.md). Studio outputs: [`OUTPUTS.md`](./OUTPUTS.md).

## Contributing

See [CONTRIBUTING.md](./CONTRIBUTING.md). DCO sign-off required on commits.

## Auteur

Mutua est une œuvre de **Charles Tison** (© 2026). Le dépôt est hébergé par le compte GitHub `azdak919`. Coordonnées : [charles@tison.pro](mailto:charles@tison.pro) (voir `AUTHORS`).
