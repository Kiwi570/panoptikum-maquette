# Rapport d’audit

Projet : `panoptikum-maquette` · 01/12/2026 18:54:46 · 14 min · 4 page(s) · audit standard ciblé sur /stages,/spectacles/munchausen,/spectacles/une-nuit-sans-sommeil,/

## Résumé

- Statut : **1 échec(s)**
- Passe : `20261201-174043-standard-cible` · version ?v=1
- Échecs : **1**
- À regarder : **21**
- Non lancé : **1**
- Contrôles passés : vercel.json (1), .vercelignore (1), robots.txt (1), numéro de version (1), langues (1), grille wouahou (3), mesures (44), balayage (4), films d’ouverture (8), films de transition (8), bords de l’écran (5), intro accélérable et passable (7), menu (1), clavier (4), liens et boutons (4), liens profonds (9), liens vers la page en cours (4), changements de hauteur (4), tient dans l’écran (5), fluidité (8), défilement selon l’appareil (5), mouvement (8), effets du plan (4), souris immobile (8), vitesse (4), captures (1)

## Grille wouahou

| Point | État | Détail |
|---|---|---|
| 1. L’effet signature se manipule | ✗ absent | aucun data-grille="manipuler" sur l’accueil |
| 2. L’intro devient la page | ✓ présent | objet d’ouverture sur 13 page(s), versObjet dans l’intro |
| 3. La transition reprend le motif | ✓ présent | voile en rideau |
| 4. Quelque chose relie les sections et les pages | ⚠ à regarder | présent sur /contact, /, /spectacles/blauwkus, /spectacles/gdogd, /spectacles/hamlet-froid, /spectacles/mr-fragile, /spectacles/munchausen, /spectacles/salza, /spectacles/the-king, /spectacles/une-nuit-sans-sommeil, /spectacles, /stages ; absent sur /compagnie |
| 5. Un titre fait l’événement sur chaque page | ⚠ à regarder | présent sur /, /spectacles/blauwkus, /spectacles/gdogd, /spectacles/hamlet-froid, /spectacles/mr-fragile, /spectacles/munchausen, /spectacles/salza, /spectacles/the-king, /spectacles/une-nuit-sans-sommeil, /spectacles ; absent sur /compagnie, /contact, /stages |
| 6. La scène est un geste du métier | · sans objet | aucune scène épinglée marquée ni galerie générique |
| 7. L’action principale a un retour physique | ✗ absent | sur aucune page |

Le script vérifie les marques (`data-grille`, `data-iris-centre`, forme du voile, `versObjet`) ; la force et la justesse de chaque point se jugent sur les captures et les films.

## Passes de cette version (?v=1)

Chaque passe garde son rapport dans `_audit/passes/` : une relance ciblée ne fait pas disparaître la preuve d’une passe plus large.

| Passe | Niveau | Pages | Étapes | Échecs | À regarder | Non lancé | Statut |
|---|---|---|---|---:|---:|---:|---|
| 20261201-161937-rapide-cible | rapide | /spectacles,/spectacles/salza,/spectacles/hamlet-froid,/compagnie,/stages,/contact | toutes | 73 | 23 | 1 | échecs |
| 20261201-164009-standard | standard | toutes | toutes | 39 | 50 | 1 | échecs |
| 20261201-171028-standard | standard | toutes | toutes | 2 | 41 | 1 | échecs |
| **20261201-174043-standard-cible** (celle-ci) | standard | /stages,/spectacles/munchausen,/spectacles/une-nuit-sans-sommeil,/ | toutes | 1 | 21 | 1 | échecs |

## Échecs

### retour arrière : image isolée différente (flash) (1)

- **retour arrière : image isolée différente (flash)** — `/` — à 90 ms (films/retour-arrière-390.png) _(390×844 retour arrière)_

## À regarder

### « à compléter » visible (2)

- **« à compléter » visible** — `contact.html` — 1 fois hors du pied de page : remplacer par une phrase vraie qui oriente le visiteur (« Tarifs selon la saison, donnés à la réservation ») ou retirer l'élément, et le noter dans la fiche du README (sauf sens propre : « dossier à compléter »)
- **« à compléter » visible** — `stages.html` — 1 fois hors du pied de page : remplacer par une phrase vraie qui oriente le visiteur (« Tarifs selon la saison, donnés à la réservation ») ou retirer l'élément, et le noter dans la fiche du README (sauf sens propre : « dossier à compléter »)

### grille : effet signature qui ne se manipule pas (point 1) (1)

- **grille : effet signature qui ne se manipule pas (point 1)** — `/` — aucun élément data-grille="manipuler" sur l’accueil : objet à attraper, faire tourner ou glisser (module objet-a-faire-tourner, lumiere-au-pointeur…)

### grille : rien ne relie les sections (point 4) (1)

- **grille : rien ne relie les sections (point 4)** — `/compagnie` — absent de cette page : élément du métier qui relie les sections et les pages (fil dans la marge, objet unique qui change, lumière qui passe, carte, folio, frise), marqué data-grille="fil"

### grille : aucun titre ne fait l’événement (point 5) (3)

- **grille : aucun titre ne fait l’événement (point 5)** — `/compagnie` — absent de cette page : titre fabriqué par le métier, axe de police animé ou titre joué avec l’image (modules axes-au-defilement, titre-cousu, texte-grave-en-direct), marqué data-grille="typo"
- **grille : aucun titre ne fait l’événement (point 5)** — `/contact` — absent de cette page : titre fabriqué par le métier, axe de police animé ou titre joué avec l’image (modules axes-au-defilement, titre-cousu, texte-grave-en-direct), marqué data-grille="typo"
- **grille : aucun titre ne fait l’événement (point 5)** — `/stages` — absent de cette page : titre fabriqué par le métier, axe de police animé ou titre joué avec l’image (modules axes-au-defilement, titre-cousu, texte-grave-en-direct), marqué data-grille="typo"

### grille : action principale sans retour physique (point 7) (1)

- **grille : action principale sans retour physique (point 7)** — ajout au panier, réservation, envoi ou filtre : quelque chose de l’objet part, se pose ou se transforme (module envol-vers-le-panier, tampon « reçu »), marqué data-grille="retour"

### grille : objet d’ouverture hors du premier écran (1)

- **grille : objet d’ouverture hors du premier écran** — `/` — 297 × 35 px visibles : l’intro et le voile s’ouvrent depuis le centre de l’écran à cette taille _(390×844)_

### section sans visuel (10)

- **section sans visuel** — `/` — main#contenu > section.mots:nth-of-type(3) « Le ton de la compagnie GRINÇANT · DÉCALÉ · GROTESQ » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(390×844 normal, 320×568 normal, 390×844 sansWebgl)_
- **section sans visuel** — `/spectacles/munchausen` — section#spectacle « Le baron, Nietzsche et la Mort, dans un cabaret. L » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(320×568 normal, 390×844 normal, 768×1024 normal, 844×390 normal, 390×844 sansJs, 1366×768 normal, +5)_
- **section sans visuel** — `/spectacles/munchausen` — section#equipe « Distribution et équipe Jeu Franck Delatour, Perrin » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(320×568 normal, 390×844 normal, 768×1024 normal, 844×390 normal, 390×844 sansJs, 1366×768 normal, +5)_
- **section sans visuel** — `/spectacles/munchausen` — section#dates « Dates jouées Toutes passées. Pour une prochaine da » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(320×568 normal, 390×844 normal, 768×1024 normal, 844×390 normal, 390×844 sansJs, 1366×768 normal, +5)_
- **section sans visuel** — `/spectacles/une-nuit-sans-sommeil` — section#spectacle « Du « cinéma réduit » plutôt que du cinéma élargi.  » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(390×844 normal, 320×568 normal, 844×390 normal, 768×1024 normal, 390×844 sansJs, 1366×768 normal, +5)_
- **section sans visuel** — `/spectacles/une-nuit-sans-sommeil` — section#equipe « Distribution et équipe Conception et projections L » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(390×844 normal, 320×568 normal, 844×390 normal, 768×1024 normal, 390×844 sansJs, 1366×768 normal, +5)_
- **section sans visuel** — `/spectacles/une-nuit-sans-sommeil` — section#dates « Dates jouées Aucune date publiée pour l'instant. » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(390×844 normal, 320×568 normal, 844×390 normal, 768×1024 normal, 390×844 sansJs, 1366×768 normal, +5)_
- **section sans visuel** — `/stages` — section#pour-qui « Pour qui Comédiens professionnels Intervenants péd » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(390×844 normal, 320×568 normal, 768×1024 normal, 844×390 normal, 390×844 sansJs, 1366×768 normal, +5)_
- **section sans visuel** — `/stages` — section#axes « Ce qu'on travaille Apprivoiser la marionnette La t » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(390×844 normal, 320×568 normal, 768×1024 normal, 844×390 normal, 390×844 sansJs, 1366×768 normal, +5)_
- **section sans visuel** — `/stages` — section#prevenu « Être prévenu du prochain stage Les dates, la durée » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(390×844 normal, 320×568 normal, 768×1024 normal, 844×390 normal, 390×844 sansJs, 1366×768 normal, +5)_

### effet qui ne bouge pas au défilement (2)

- **effet qui ne bouge pas au défilement** — `/` — div.perche — perche : il ne bouge ni au défilement ni tout seul à cette taille (effet au survol, au clic, ou réservé à l'ordinateur ?) ; il ne compte pas comme effet de section _(390×844 normal)_
- **effet qui ne bouge pas au défilement** — `/` — div.suspendu — fils : il ne bouge ni au défilement ni tout seul à cette taille (effet au survol, au clic, ou réservé à l'ordinateur ?) ; il ne compte pas comme effet de section _(390×844 normal)_

## Non lancé

- **Safari (WebKit)** : WebKit ne peut pas s’installer ici : vérification à faire dans Safari sur le Mac (liste dans le rapport)

### À vérifier dans Safari sur le Mac (WebKit indisponible ici)

- Ouverture de chaque page : rien qui clignote, intro complète au premier chargement et au rechargement.
- Changement de page : le voile couvre l’écran, pas de page blanche ; retour arrière sans intro ni voile resté.
- Défilement : fluide (natif), en-tête qui se cache et revient sans clignoter, sections épinglées entières.
- Menu sur iPhone (mode Responsive de Safari) : ouverture, fermeture, page bloquée derrière.
- Polices, images, mention « Illustration générée », formulaires et barre fixe du bas.

## Repères

- Numéro de version des fichiers : ?v=1
- Journal v1 : 4 étape(s) notée(s), 34 min de travail pour 75 min de budget, 11 min d’attente de l’utilisateur.
- Audit standard : étapes lourdes sur /, /spectacles/munchausen, /spectacles/une-nuit-sans-sommeil, /stages.
- Accessibilité : axe-core 4.12.1 en plus des contrôles intégrés.
- Ouverture / (1366×768) : 2689 ms depuis le premier octet
- Ouverture /spectacles/munchausen (1366×768) : 2495 ms depuis le premier octet
- Ouverture /spectacles/une-nuit-sans-sommeil (1366×768) : 2459 ms depuis le premier octet
- Ouverture /stages (1366×768) : 2527 ms depuis le premier octet
- Ouverture / (390×844) : 2648 ms depuis le premier octet
- Ouverture /spectacles/munchausen (390×844) : 2470 ms depuis le premier octet
- Ouverture /spectacles/une-nuit-sans-sommeil (390×844) : 2487 ms depuis le premier octet
- Ouverture /stages (390×844) : 2499 ms depuis le premier octet
- Bords de l’écran : 278 images d’intro, 6 de voile et 112 de menu jugées (panneau immobile couvrant tout l’écran), barre de défilement classique de 15 px.
- Aucun parcours propre au projet (_audit/parcours.mjs) : filtres, calculateurs, panier, réservation, fenêtres testés seulement par les contrôles généraux.
- Tient dans l'écran /spectacles/munchausen : aucune section épinglée ou plein écran.
- Tient dans l'écran /spectacles/une-nuit-sans-sommeil : aucune section épinglée ou plein écran.
- Tient dans l'écran /stages : aucune section épinglée ou plein écran.
- Fluidité / 1366×768 (molette) : 1 % d'images lentes sur 421, tâche la plus longue 0 ms
- Fluidité /spectacles/munchausen 1366×768 (molette) : 0 % d'images lentes sur 211, tâche la plus longue 0 ms
- Fluidité /spectacles/une-nuit-sans-sommeil 1366×768 (molette) : 0 % d'images lentes sur 166, tâche la plus longue 0 ms
- Fluidité /stages 1366×768 (molette) : 0 % d'images lentes sur 232, tâche la plus longue 0 ms
- Fluidité / 390×844 (doigt) : 0 % d'images lentes sur 1415, tâche la plus longue 0 ms
- Fluidité /spectacles/munchausen 390×844 (doigt) : 0 % d'images lentes sur 1332, tâche la plus longue 0 ms
- Fluidité /spectacles/une-nuit-sans-sommeil 390×844 (doigt) : 0 % d'images lentes sur 1339, tâche la plus longue 0 ms
- Fluidité /stages 390×844 (doigt) : 0 % d'images lentes sur 1342, tâche la plus longue 0 ms
- Vitesse / : 0.31 s de calcul au chargement (téléphone ralenti).
- Vitesse /spectacles/munchausen : 0.25 s de calcul au chargement (téléphone ralenti).
- Vitesse /spectacles/une-nuit-sans-sommeil : 0.25 s de calcul au chargement (téléphone ralenti).
- Vitesse /stages : 0.20 s de calcul au chargement (téléphone ralenti).

## Fichiers

- Captures : `captures/` (téléphone, tablette, ordinateur, écran par écran)
- Films : `films/` (planches contact de l’ouverture, des transitions, des retours, des ancres et des épinglages ; ⚠ = image signalée)
- Comparaisons : `comparaisons/`
- Détail complet : `rapport.json`


## Relancer seulement ce qui a échoué

Après correction, si elle ne touche que ces pages (sinon, relancer l’audit standard en entier) :

```
node _audit/audit.mjs --pages=/ --seulement=fichiers,films
```
