# Rapport d’audit

Projet : `panoptikum-maquette` · 01/12/2026 19:17:49 · 4 min · 4 page(s) · audit complet ciblé sur /,/spectacles/hamlet-froid,/spectacles/une-nuit-sans-sommeil,/stages (étapes : fichiers, mesures)

## Résumé

- Statut : **1 échec(s)**
- Passe : `20261201-181403-complet-cible-partiel` · version ?v=1
- Échecs : **1**
- À regarder : **12**
- Non lancé : **0**
- Contrôles passés : vercel.json (1), .vercelignore (1), robots.txt (1), numéro de version (1), langues (1), mesures (156), balayage (4)

## Passes de cette version (?v=1)

Chaque passe garde son rapport dans `_audit/passes/` : une relance ciblée ne fait pas disparaître la preuve d’une passe plus large.

| Passe | Niveau | Pages | Étapes | Échecs | À regarder | Non lancé | Statut |
|---|---|---|---|---:|---:|---:|---|
| 20261201-161937-rapide-cible | rapide | /spectacles,/spectacles/salza,/spectacles/hamlet-froid,/compagnie,/stages,/contact | toutes | 73 | 23 | 1 | échecs |
| 20261201-164009-standard | standard | toutes | toutes | 39 | 50 | 1 | échecs |
| 20261201-171028-standard | standard | toutes | toutes | 2 | 41 | 1 | échecs |
| 20261201-174043-standard-cible | standard | /stages,/spectacles/munchausen,/spectacles/une-nuit-sans-sommeil,/ | toutes | 1 | 21 | 1 | échecs |
| 20261201-175446-complet-partiel | complet | toutes | mesures, ecran | 0 | 1 | 433 | INCOMPLET |
| 20261201-175706-standard-cible-partiel | standard | / | fichiers, films | 0 | 2 | 0 | complet |
| 20261201-175740-complet-partiel | complet | toutes | mesures, ecran | 7 | 27 | 0 | échecs |
| **20261201-181403-complet-cible-partiel** (celle-ci) | complet | /,/spectacles/hamlet-froid,/spectacles/une-nuit-sans-sommeil,/stages | fichiers, mesures | 1 | 12 | 0 | échecs |

## Échecs

### premier écran : bouton principal hors de l’écran (1)

- **premier écran : bouton principal hors de l’écran** — `/spectacles/hamlet-froid` — section#debut > div.fiche-tete-texte > p.fiche-actions:nth-of-type(3) > a.bouton « Programmer Hamlet Froid » _(1000×560 sansJs)_

## À regarder

### « à compléter » visible (2)

- **« à compléter » visible** — `contact.html` — 1 fois hors du pied de page : remplacer par une phrase vraie qui oriente le visiteur (« Tarifs selon la saison, donnés à la réservation ») ou retirer l'élément, et le noter dans la fiche du README (sauf sens propre : « dossier à compléter »)
- **« à compléter » visible** — `stages.html` — 1 fois hors du pied de page : remplacer par une phrase vraie qui oriente le visiteur (« Tarifs selon la saison, donnés à la réservation ») ou retirer l'élément, et le noter dans la fiche du README (sauf sens propre : « dossier à compléter »)

### section sans visuel (10)

- **section sans visuel** — `/` — main#contenu > section.mots:nth-of-type(3) « Le ton de la compagnie GRINÇANT · DÉCALÉ · GROTESQ » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(390×844 normal, 375×667 normal, 320×568 normal, 320×568 sansWebgl, 375×667 sansWebgl, 390×844 sansWebgl)_
- **section sans visuel** — `/spectacles/hamlet-froid` — section#spectacle « Deux croque-morts, un cercueil, et le spectre qui  » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(320×568 normal, 375×667 normal, 390×844 normal, 844×390 normal, 768×1024 normal, 1024×768 normal, +33)_
- **section sans visuel** — `/spectacles/hamlet-froid` — section#equipe « Distribution et équipe Jeu Franck Delatour, Jean-M » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(320×568 normal, 375×667 normal, 390×844 normal, 844×390 normal, 768×1024 normal, 1024×768 normal, +33)_
- **section sans visuel** — `/spectacles/hamlet-froid` — section#presse « DANS LA PRESSE « C'est un petit bijou… finalement  » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(320×568 normal, 375×667 normal, 390×844 normal, 844×390 normal, 768×1024 normal, 1024×768 normal, +33)_
- **section sans visuel** — `/spectacles/une-nuit-sans-sommeil` — section#spectacle « Du « cinéma réduit » plutôt que du cinéma élargi.  » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(320×568 normal, 375×667 normal, 390×844 normal, 844×390 normal, 768×1024 normal, 1024×768 normal, +33)_
- **section sans visuel** — `/spectacles/une-nuit-sans-sommeil` — section#equipe « Distribution et équipe Conception et projections L » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(320×568 normal, 375×667 normal, 390×844 normal, 844×390 normal, 768×1024 normal, 1024×768 normal, +33)_
- **section sans visuel** — `/spectacles/une-nuit-sans-sommeil` — section#dates « Dates jouées Aucune date publiée pour l'instant. » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(320×568 normal, 375×667 normal, 390×844 normal, 844×390 normal, 768×1024 normal, 1024×768 normal, +33)_
- **section sans visuel** — `/stages` — section#pour-qui « Pour qui Comédiens professionnels Intervenants péd » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(320×568 normal, 375×667 normal, 390×844 normal, 844×390 normal, 768×1024 normal, 1024×768 normal, +33)_
- **section sans visuel** — `/stages` — section#axes « Ce qu'on travaille Apprivoiser la marionnette La t » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(320×568 normal, 375×667 normal, 390×844 normal, 844×390 normal, 768×1024 normal, 1024×768 normal, +33)_
- **section sans visuel** — `/stages` — section#prevenu « Être prévenu du prochain stage Les dates, la durée » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(320×568 normal, 375×667 normal, 390×844 normal, 844×390 normal, 768×1024 normal, 1024×768 normal, +33)_

## Non lancé

Tout a été lancé.


## Repères

- Numéro de version des fichiers : ?v=1
- Journal v1 : 5 étape(s) notée(s), 56 min de travail pour 115 min de budget, 11 min d’attente de l’utilisateur.
- Accessibilité : axe-core 4.12.1 en plus des contrôles intégrés.

## Fichiers

- Captures : `captures/` (téléphone, tablette, ordinateur, écran par écran)
- Films : `films/` (planches contact de l’ouverture, des transitions, des retours, des ancres et des épinglages ; ⚠ = image signalée)
- Comparaisons : `comparaisons/`
- Détail complet : `rapport.json`


## Relancer seulement ce qui a échoué

Après correction, si elle ne touche que ces pages (sinon, relancer l’audit standard en entier) :

```
node _audit/audit.mjs --complet --pages=/,/spectacles/hamlet-froid --seulement=fichiers,mesures
```
