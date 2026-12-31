# Chantiers ouverts — mutua

Fichier de passation entre IA (Claude Code, Codex, Cursor, OpenCode…). Détails dans les issues étiquetées `chantier`.

## Index
- Amérique latine : GT, SV, PA, DO, BO, PY, CU ajoutés ; AR, BR, CL, CO, MX, PE, UY, US-PR verts sur la carte ; HN, NI, CR, VE, HT en relance — https://github.com/azdak919/mutua-jurisdictions/issues/929
- Reste de l'Europe : LI, SM ajoutés ; AT, PL, LI, SM verts ; pays UE sans modèle de statuts hachurés via eu-sce ; MC, AD, BY, Balkans, MD, UA en relance — https://github.com/azdak919/mutua-jurisdictions/issues/931
- SCE : siège possible dans 12 pays de plus (CZ, DK, EE, FI, HR, IS, LV, MT, NO, SE, SI, SK) ; OHADA (AUSCOOP) : BJ, BF, CM, CF, KM, CG, CI, GA, GN, GW, GQ, ML, NE, CD, TD, TG ajoutés, SN complété ; KE, MA et Afrique anglophone en relance — https://github.com/azdak919/mutua-jurisdictions/issues/933
- Nouvelle-Angleterre (MA, ME, CT, VT, NH, RI), Suisse et Portugal : verts sur la carte (lois propres sourcées, statuts testés) — https://github.com/azdak919/mutua-jurisdictions/issues/924
- Sud des États-Unis : 11 territoires verts (DE, MD, VA, WV, NC, SC, OK, FL, KY, LA, DC) ; TN, GA, AL, MS, AR sans source lisible — https://github.com/azdak919/mutua-jurisdictions/issues/927
- Carte : cadrage initial sans rien sous le titre ni la légende (test carte-cadrage)
- Suisse et Portugal : verts sur la carte (loi propre, statuts testés) — https://github.com/azdak919/mutua-jurisdictions/issues/921
- [Carte des territoires : subdivisions affichées pour PK, ES, GB, AU, CA, US et IN ; fiche pays « N régions sur M prêtes » (#352)](https://github.com/azdak919/mutua/issues/352)
- [Équateur : disponible sur la carte (en cours)](https://github.com/azdak919/mutua/issues/353)
- [Québec PL 111 : schéma de gouvernance (CIC, sans but lucratif, sous-groupes d'utilisateurs, sièges par catégorie)](https://github.com/azdak919/mutua-jurisdictions/issues/949)
- [Europe : SCE disponible (siège DE, ES, NL) ; lois nationales DE (GenG), NL (BW 2:3), ES (Ley 27/1999), IT (Codice civile) disponibles](https://github.com/azdak919/mutua/issues/354)

## Règles de travail (obligatoires pour toute IA)
- Commits signés `Charles Tison <charles@tison.pro>` avec `git commit -s`.
- Ajouter les fichiers un par un ; jamais `git add -A` ni `git add .`.
- Aucun force-push, aucune réécriture d'historique.
- Ne jamais fusionner si la CI est rouge.
- Ne jamais désactiver un workflow.
- Captures d'aperçu avant de fusionner une refonte visuelle.
- Contenu juridique : sources officielles uniquement, jamais inventé.
- Secrets uniquement dans les secrets GitHub, jamais dans le code.
- Aucun dépôt rendu public sans l'accord du propriétaire.
- Ne pas toucher aux branches ou PR d'un autre agent en cours de travail.

## Tenir à jour
Quand un chantier avance ou se termine : cocher la liste de l'issue, fermer l'issue, et mettre à jour cet index dans le même PR.

- Afrique anglophone (#933) : UG, MW, MU sur la carte ; TZ, ZM, ZW, NA, BW, RW, ET non couverts (motifs dans mutua-jurisdictions/CHANTIERS.md).
- Asie et Moyen-Orient (#933) : MY sur la carte ; BN, LK, AE, BT, BD, JO en relance (motifs dans mutua-jurisdictions/CHANTIERS.md).
- Océanie (#933) : VU sur la carte ; NZ reste « Bientôt » ; TO, WS, SB, FJ et le reste en relance (motifs dans mutua-jurisdictions/CHANTIERS.md). Légende « Disponible » vérifiée : 117 → 118 avec MY, pas de bogue.
- Océanie, 2e lot (#933) : TO et SB sur la carte ; WS, TV (captcha), FJ, NZ et le reste en relance (motifs dans mutua-jurisdictions/CHANTIERS.md).
