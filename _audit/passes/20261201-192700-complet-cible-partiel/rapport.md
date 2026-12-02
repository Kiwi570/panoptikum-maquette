# Rapport d’audit

Projet : `panoptikum-maquette` · 01/12/2026 20:29:44 · 3 min · 2 page(s) · audit complet ciblé sur /,/spectacles/salza (étapes : fichiers, parcours, films)

## Résumé

- Statut : **tout a tourné, aucun échec**
- Passe : `20261201-192700-complet-cible-partiel` · version ?v=1
- Échecs : **0**
- À regarder : **4**
- Non lancé : **0**
- Contrôles passés : vercel.json (1), .vercelignore (1), robots.txt (1), numéro de version (1), langues (1), films d’ouverture (4), films de transition (4), intro accélérable et passable (7), menu (1), clavier (2), liens et boutons (2), liens profonds (8), liens vers la page en cours (2), changements de hauteur (2)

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
| 20261201-181403-complet-cible-partiel | complet | /,/spectacles/hamlet-froid,/spectacles/une-nuit-sans-sommeil,/stages | fichiers, mesures | 1 | 12 | 0 | échecs |
| 20261201-181910-complet-cible-partiel | complet | /spectacles/hamlet-froid,/spectacles/une-nuit-sans-sommeil | fichiers, mesures | 0 | 8 | 0 | complet |
| 20261201-183624-complet | complet | toutes | toutes | 1 | 46 | 2 | échecs |
| **20261201-192700-complet-cible-partiel** (celle-ci) | complet | /,/spectacles/salza | fichiers, parcours, films | 0 | 4 | 0 | complet |

## Échecs

Aucun.

## À regarder

### « à compléter » visible (2)

- **« à compléter » visible** — `contact.html` — 1 fois hors du pied de page : remplacer par une phrase vraie qui oriente le visiteur (« Tarifs selon la saison, donnés à la réservation ») ou retirer l'élément, et le noter dans la fiche du README (sauf sens propre : « dossier à compléter »)
- **« à compléter » visible** — `stages.html` — 1 fois hors du pied de page : remplacer par une phrase vraie qui oriente le visiteur (« Tarifs selon la saison, donnés à la réservation ») ou retirer l'élément, et le noter dans la fiche du README (sauf sens propre : « dossier à compléter »)

### numéro de version (1)

- **numéro de version** — ?v=1 est celui de la dernière livraison : à changer avant de livrer

### rechargement au milieu de la page (1)

- **rechargement au milieu de la page** — `/spectacles/salza` — écran différent à la même position après rechargement (6.7 %), voir comparaisons/rechargement-spectacles-salza-*.png _(1366×768)_

## Non lancé

Tout a été lancé.


## Repères

- Numéro de version des fichiers : ?v=1
- Journal v1 : 7 étape(s) notée(s), 181 min de travail pour 177 min de budget, 11 min d’attente de l’utilisateur.
- Journal : « audit, regard neuf et corrections » 120 min pour 57 prévues.
- Accessibilité : axe-core 4.12.1 en plus des contrôles intégrés.
- Ouverture / (1366×768) : 2696 ms depuis le premier octet
- Ouverture /spectacles/salza (1366×768) : 2514 ms depuis le premier octet
- Ouverture / (390×844) : 2654 ms depuis le premier octet
- Ouverture /spectacles/salza (390×844) : 2467 ms depuis le premier octet
- Aucun parcours propre au projet (_audit/parcours.mjs) : filtres, calculateurs, panier, réservation, fenêtres testés seulement par les contrôles généraux.

## Fichiers

- Captures : `captures/` (téléphone, tablette, ordinateur, écran par écran)
- Films : `films/` (planches contact de l’ouverture, des transitions, des retours, des ancres et des épinglages ; ⚠ = image signalée)
- Comparaisons : `comparaisons/`
- Détail complet : `rapport.json`
