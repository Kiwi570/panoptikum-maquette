# Rapport d’audit

Projet : `panoptikum-maquette` · 01/12/2026 20:26:43 · 50 min · 14 page(s) · audit complet

## Résumé

- Statut : **1 échec(s)**
- Passe : `20261201-183624-complet` · version ?v=1
- Échecs : **1**
- À regarder : **46**
- Non lancé : **2**
- Contrôles passés : vercel.json (1), .vercelignore (1), robots.txt (1), numéro de version (1), langues (1), grille wouahou (3), mesures (546), balayage (13), films d’ouverture (25), films de transition (26), bords de l’écran (14), intro accélérable et passable (6), menu (1), clavier (14), liens et boutons (14), liens profonds (16), liens vers la page en cours (13), changements de hauteur (13), tient dans l’écran (8), fluidité (26), défilement selon l’appareil (5), mouvement (26), effets du plan (4), souris immobile (25), vitesse (13), captures (1)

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
| 20261201-174043-standard-cible | standard | /stages,/spectacles/munchausen,/spectacles/une-nuit-sans-sommeil,/ | toutes | 1 | 21 | 1 | échecs |
| 20261201-175446-complet-partiel | complet | toutes | mesures, ecran | 0 | 1 | 433 | INCOMPLET |
| 20261201-175706-standard-cible-partiel | standard | / | fichiers, films | 0 | 2 | 0 | complet |
| 20261201-175740-complet-partiel | complet | toutes | mesures, ecran | 7 | 27 | 0 | échecs |
| 20261201-181403-complet-cible-partiel | complet | /,/spectacles/hamlet-froid,/spectacles/une-nuit-sans-sommeil,/stages | fichiers, mesures | 1 | 12 | 0 | échecs |
| 20261201-181910-complet-cible-partiel | complet | /spectacles/hamlet-froid,/spectacles/une-nuit-sans-sommeil | fichiers, mesures | 0 | 8 | 0 | complet |
| **20261201-183624-complet** (celle-ci) | complet | toutes | toutes | 1 | 46 | 2 | échecs |

## Échecs

### intro pas accélérée par la molette (1)

- **intro pas accélérée par la molette** — `/` — fin 1126 ms après l'action _(1366×768 intro)_

## À regarder

### « à compléter » visible (2)

- **« à compléter » visible** — `contact.html` — 1 fois hors du pied de page : remplacer par une phrase vraie qui oriente le visiteur (« Tarifs selon la saison, donnés à la réservation ») ou retirer l'élément, et le noter dans la fiche du README (sauf sens propre : « dossier à compléter »)
- **« à compléter » visible** — `stages.html` — 1 fois hors du pied de page : remplacer par une phrase vraie qui oriente le visiteur (« Tarifs selon la saison, donnés à la réservation ») ou retirer l'élément, et le noter dans la fiche du README (sauf sens propre : « dossier à compléter »)

### numéro de version (1)

- **numéro de version** — ?v=1 est celui de la dernière livraison : à changer avant de livrer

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

- **grille : objet d’ouverture hors du premier écran** — `/` — 297 × 33 px visibles : l’intro et le voile s’ouvrent depuis le centre de l’écran à cette taille _(390×844)_

### section sans visuel (27)

- **section sans visuel** — `/` — main#contenu > section.mots:nth-of-type(3) « Le ton de la compagnie GRINÇANT · DÉCALÉ · GROTESQ » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(390×844 normal, 375×667 normal, 320×568 normal, 320×568 sansWebgl, 375×667 sansWebgl, 390×844 sansWebgl)_
- **section sans visuel** — `/spectacles` — section#debut « LE RÉPERTOIRE Du ballon de Mr Fragile au roi de Th » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(375×667 normal, 320×568 normal, 390×844 normal, 844×390 normal, 768×1024 normal, 1024×768 normal, +33)_
- **section sans visuel** — `/spectacles/blauwkus` — section#spectacle « En sept tableaux, ce qui nous anime. LE SPECTACLE  » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(320×568 normal, 375×667 normal, 390×844 normal, 844×390 normal, 768×1024 normal, 1024×768 normal, +33)_
- **section sans visuel** — `/spectacles/blauwkus` — section#equipe « Distribution et équipe Interprétation Alexandra Ge » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(320×568 normal, 375×667 normal, 390×844 normal, 844×390 normal, 768×1024 normal, 1024×768 normal, +33)_
- **section sans visuel** — `/spectacles/blauwkus` — section#dates « Dates jouées Toutes passées. Pour une prochaine da » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(320×568 normal, 375×667 normal, 390×844 normal, 844×390 normal, 768×1024 normal, 1024×768 normal, +33)_
- **section sans visuel** — `/spectacles/gdogd` — section#spectacle « Le dernier chien au monde, son maître, et une cons » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(320×568 normal, 375×667 normal, 390×844 normal, 844×390 normal, 768×1024 normal, 1024×768 normal, +33)_
- **section sans visuel** — `/spectacles/gdogd` — section#equipe « Distribution et équipe Texte Jean-Michel Distexhe  » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(320×568 normal, 375×667 normal, 390×844 normal, 844×390 normal, 768×1024 normal, 1024×768 normal, +33)_
- **section sans visuel** — `/spectacles/gdogd` — section#dates « Dates jouées Toutes passées. Pour une prochaine da » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(320×568 normal, 375×667 normal, 390×844 normal, 844×390 normal, 768×1024 normal, 1024×768 normal, +33)_
- **section sans visuel** — `/spectacles/hamlet-froid` — section#spectacle « Deux croque-morts, un cercueil, et le spectre qui  » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(320×568 normal, 375×667 normal, 390×844 normal, 844×390 normal, 768×1024 normal, 1024×768 normal, +33)_
- **section sans visuel** — `/spectacles/hamlet-froid` — section#equipe « Distribution et équipe Jeu Franck Delatour, Jean-M » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(320×568 normal, 375×667 normal, 390×844 normal, 844×390 normal, 768×1024 normal, 1024×768 normal, +33)_
- **section sans visuel** — `/spectacles/hamlet-froid` — section#presse « DANS LA PRESSE « C'est un petit bijou… finalement  » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(320×568 normal, 375×667 normal, 390×844 normal, 844×390 normal, 768×1024 normal, 1024×768 normal, +33)_
- **section sans visuel** — `/spectacles/mr-fragile` — section#spectacle « Un ballon gonflé à bloc, coloré et très vulnérable » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(320×568 normal, 375×667 normal, 390×844 normal, 844×390 normal, 768×1024 normal, 1024×768 normal, +33)_
- **section sans visuel** — `/spectacles/mr-fragile` — section#equipe « Distribution et équipe Mise en scène Collective Id » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(320×568 normal, 375×667 normal, 390×844 normal, 844×390 normal, 768×1024 normal, 1024×768 normal, +33)_
- **section sans visuel** — `/spectacles/munchausen` — section#spectacle « Le baron, Nietzsche et la Mort, dans un cabaret. L » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(320×568 normal, 375×667 normal, 390×844 normal, 844×390 normal, 768×1024 normal, 1024×768 normal, +33)_
- **section sans visuel** — `/spectacles/munchausen` — section#equipe « Distribution et équipe Jeu Franck Delatour, Perrin » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(320×568 normal, 375×667 normal, 390×844 normal, 844×390 normal, 768×1024 normal, 1024×768 normal, +33)_
- **section sans visuel** — `/spectacles/munchausen` — section#dates « Dates jouées Toutes passées. Pour une prochaine da » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(320×568 normal, 375×667 normal, 390×844 normal, 844×390 normal, 768×1024 normal, 1024×768 normal, +33)_
- **section sans visuel** — `/spectacles/salza` — section#spectacle « Des souffles, des roches et des créatures au bord  » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(320×568 normal, 375×667 normal, 390×844 normal, 844×390 normal, 768×1024 normal, 1024×768 normal, +33)_
- **section sans visuel** — `/spectacles/salza` — section#equipe « Distribution et équipe Conception et interprétatio » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(320×568 normal, 375×667 normal, 390×844 normal, 844×390 normal, 768×1024 normal, 1024×768 normal, +33)_
- **section sans visuel** — `/spectacles/the-king` — section#spectacle « Seul en scène ? Mon œil ! LE SPECTACLE Thriller hi » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(320×568 normal, 375×667 normal, 390×844 normal, 844×390 normal, 768×1024 normal, 1024×768 normal, +33)_
- **section sans visuel** — `/spectacles/the-king` — section#equipe « Distribution et équipe Écriture et jeu Jean-Michel » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(320×568 normal, 375×667 normal, 390×844 normal, 844×390 normal, 768×1024 normal, 1024×768 normal, +33)_
- **section sans visuel** — `/spectacles/the-king` — section#presse « DANS LA PRESSE ★★★ « Captivante performance que ce » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(320×568 normal, 375×667 normal, 390×844 normal, 844×390 normal, 768×1024 normal, 1024×768 normal, +33)_
- **section sans visuel** — `/spectacles/une-nuit-sans-sommeil` — section#spectacle « Du « cinéma réduit » plutôt que du cinéma élargi.  » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(320×568 normal, 375×667 normal, 390×844 normal, 844×390 normal, 768×1024 normal, 1024×768 normal, +33)_
- **section sans visuel** — `/spectacles/une-nuit-sans-sommeil` — section#equipe « Distribution et équipe Conception et projections L » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(320×568 normal, 375×667 normal, 390×844 normal, 844×390 normal, 768×1024 normal, 1024×768 normal, +33)_
- **section sans visuel** — `/spectacles/une-nuit-sans-sommeil` — section#dates « Dates jouées Aucune date publiée pour l'instant. » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(320×568 normal, 375×667 normal, 390×844 normal, 844×390 normal, 768×1024 normal, 1024×768 normal, +33)_
- **section sans visuel** — `/stages` — section#pour-qui « Pour qui Comédiens professionnels Intervenants péd » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(320×568 normal, 375×667 normal, 390×844 normal, 844×390 normal, 768×1024 normal, 1024×768 normal, +33)_
- … et 2 autres (rapport.json)

### typographie française (1)

- **typographie française** — `/` — div.appel-texte > h2.titre-section > div.fx-ligne-mask:nth-of-type(2) > div.fx-ligne « salle, un festival ? » — espace insécable manquante avant ou après « ? » _(1366×768 normal)_

### rechargement au milieu de la page (6)

- **rechargement au milieu de la page** — `/compagnie` — écran différent à la même position après rechargement (4.5 %), voir comparaisons/rechargement-compagnie-*.png _(1366×768)_
- **rechargement au milieu de la page** — `/contact` — écran différent à la même position après rechargement (10.3 %), voir comparaisons/rechargement-contact-*.png _(1366×768)_
- **rechargement au milieu de la page** — `/spectacles/mr-fragile` — écran différent à la même position après rechargement (5.6 %), voir comparaisons/rechargement-spectacles-mr-fragile-*.png _(1366×768)_
- **rechargement au milieu de la page** — `/spectacles/munchausen` — écran différent à la même position après rechargement (4.1 %), voir comparaisons/rechargement-spectacles-munchausen-*.png _(1366×768)_
- **rechargement au milieu de la page** — `/spectacles/salza` — écran différent à la même position après rechargement (6.7 %), voir comparaisons/rechargement-spectacles-salza-*.png _(1366×768)_
- **rechargement au milieu de la page** — `/spectacles/the-king` — écran différent à la même position après rechargement (4.6 %), voir comparaisons/rechargement-spectacles-the-king-*.png _(1366×768)_

### effet qui ne bouge pas au défilement (2)

- **effet qui ne bouge pas au défilement** — `/` — div.perche — perche : il ne bouge ni au défilement ni tout seul à cette taille (effet au survol, au clic, ou réservé à l'ordinateur ?) ; il ne compte pas comme effet de section _(390×844 normal)_
- **effet qui ne bouge pas au défilement** — `/` — div.suspendu — fils : il ne bouge ni au défilement ni tout seul à cette taille (effet au survol, au clic, ou réservé à l'ordinateur ?) ; il ne compte pas comme effet de section _(390×844 normal)_

## Non lancé

- **film de l'ouverture /spectacles/salza 390×844** : cdpSession.send: Protocol error (Page.startScreencast): Not attached to an active page (3 tentatives)
- **Safari (WebKit)** : WebKit ne peut pas s’installer ici : vérification à faire dans Safari sur le Mac (liste dans le rapport)

### À vérifier dans Safari sur le Mac (WebKit indisponible ici)

- Ouverture de chaque page : rien qui clignote, intro complète au premier chargement et au rechargement.
- Changement de page : le voile couvre l’écran, pas de page blanche ; retour arrière sans intro ni voile resté.
- Défilement : fluide (natif), en-tête qui se cache et revient sans clignoter, sections épinglées entières.
- Menu sur iPhone (mode Responsive de Safari) : ouverture, fermeture, page bloquée derrière.
- Polices, images, mention « Illustration générée », formulaires et barre fixe du bas.

## Repères

- Numéro de version des fichiers : ?v=1
- Journal v1 : 7 étape(s) notée(s), 181 min de travail pour 177 min de budget, 11 min d’attente de l’utilisateur.
- Journal : « audit, regard neuf et corrections » 120 min pour 57 prévues.
- Accessibilité : axe-core 4.12.1 en plus des contrôles intégrés.
- Ouverture / (1366×768) : 2696 ms depuis le premier octet
- Ouverture /compagnie (1366×768) : 2415 ms depuis le premier octet
- Ouverture /contact (1366×768) : 2557 ms depuis le premier octet
- Ouverture /spectacles (1366×768) : 2457 ms depuis le premier octet
- Ouverture /spectacles/blauwkus (1366×768) : 2468 ms depuis le premier octet
- film de l'ouverture /spectacles/blauwkus 1366×768 : réussi à la tentative 2 (avant : cdpSession.send: Protocol error (Page.startScreencast): Not attached to an active page)
- Ouverture /spectacles/gdogd (1366×768) : 2477 ms depuis le premier octet
- Ouverture /spectacles/hamlet-froid (1366×768) : 2470 ms depuis le premier octet
- Ouverture /spectacles/mr-fragile (1366×768) : 2473 ms depuis le premier octet
- film de l'ouverture /spectacles/mr-fragile 1366×768 : réussi à la tentative 2 (avant : cdpSession.send: Protocol error (Page.startScreencast): Not attached to an active page)
- Ouverture /spectacles/munchausen (1366×768) : 2459 ms depuis le premier octet
- Ouverture /spectacles/salza (1366×768) : 2518 ms depuis le premier octet
- film de l'ouverture /spectacles/salza 1366×768 : réussi à la tentative 2 (avant : cdpSession.send: Protocol error (Page.startScreencast): Not attached to an active page)
- Ouverture /spectacles/the-king (1366×768) : 2496 ms depuis le premier octet
- Ouverture /spectacles/une-nuit-sans-sommeil (1366×768) : 2481 ms depuis le premier octet
- Ouverture /stages (1366×768) : 2519 ms depuis le premier octet
- Ouverture / (390×844) : 2700 ms depuis le premier octet
- film de l'ouverture / 390×844 : réussi à la tentative 2 (avant : cdpSession.send: Protocol error (Page.startScreencast): Not attached to an active page)
- Ouverture /compagnie (390×844) : 2393 ms depuis le premier octet
- film de l'ouverture /compagnie 390×844 : réussi à la tentative 2 (avant : cdpSession.send: Protocol error (Page.startScreencast): Not attached to an active page)
- Ouverture /contact (390×844) : 2573 ms depuis le premier octet
- Ouverture /spectacles (390×844) : 2419 ms depuis le premier octet
- film de l'ouverture /spectacles 390×844 : réussi à la tentative 2 (avant : cdpSession.send: Protocol error (Page.startScreencast): Not attached to an active page)
- Ouverture /spectacles/blauwkus (390×844) : 2491 ms depuis le premier octet
- Ouverture /spectacles/gdogd (390×844) : 2485 ms depuis le premier octet
- Ouverture /spectacles/hamlet-froid (390×844) : 2582 ms depuis le premier octet
- Ouverture /spectacles/mr-fragile (390×844) : 2514 ms depuis le premier octet
- Ouverture /spectacles/munchausen (390×844) : 2490 ms depuis le premier octet
- film de l'ouverture /spectacles/munchausen 390×844 : réussi à la tentative 2 (avant : cdpSession.send: Protocol error (Page.startScreencast): Not attached to an active page)
- Ouverture /spectacles/the-king (390×844) : 2484 ms depuis le premier octet
- Ouverture /spectacles/une-nuit-sans-sommeil (390×844) : 2488 ms depuis le premier octet
- film de l'ouverture /spectacles/une-nuit-sans-sommeil 390×844 : réussi à la tentative 2 (avant : cdpSession.send: Protocol error (Page.startScreencast): Not attached to an active page)
- Ouverture /stages (390×844) : 2516 ms depuis le premier octet
- bords de l’écran /spectacles/munchausen 1366×768 : réussi à la tentative 2 (avant : cdpSession.send: Protocol error (Page.startScreencast): Not attached to an active page)
- Bords de l’écran : 934 images d’intro, 17 de voile et 315 de menu jugées (panneau immobile couvrant tout l’écran), barre de défilement classique de 15 px.
- Aucun parcours propre au projet (_audit/parcours.mjs) : filtres, calculateurs, panier, réservation, fenêtres testés seulement par les contrôles généraux.
- Tient dans l'écran /compagnie : aucune section épinglée ou plein écran.
- Tient dans l'écran /contact : aucune section épinglée ou plein écran.
- Tient dans l'écran /spectacles : aucune section épinglée ou plein écran.
- Tient dans l'écran /spectacles/blauwkus : aucune section épinglée ou plein écran.
- Tient dans l'écran /spectacles/gdogd : aucune section épinglée ou plein écran.
- Tient dans l'écran /spectacles/hamlet-froid : aucune section épinglée ou plein écran.
- Tient dans l'écran /spectacles/mr-fragile : aucune section épinglée ou plein écran.
- Tient dans l'écran /spectacles/munchausen : aucune section épinglée ou plein écran.
- Tient dans l'écran /spectacles/salza : aucune section épinglée ou plein écran.
- Tient dans l'écran /spectacles/the-king : aucune section épinglée ou plein écran.
- Tient dans l'écran /spectacles/une-nuit-sans-sommeil : aucune section épinglée ou plein écran.
- Tient dans l'écran /stages : aucune section épinglée ou plein écran.
- Fluidité / 1366×768 (molette) : 2 % d'images lentes sur 409, tâche la plus longue 0 ms
- Fluidité /compagnie 1366×768 (molette) : 0 % d'images lentes sur 255, tâche la plus longue 0 ms
- Fluidité /contact 1366×768 (molette) : 0 % d'images lentes sur 173, tâche la plus longue 0 ms
- Fluidité /spectacles 1366×768 (molette) : 0 % d'images lentes sur 425, tâche la plus longue 0 ms
- Fluidité /spectacles/blauwkus 1366×768 (molette) : 0 % d'images lentes sur 224, tâche la plus longue 0 ms
- Fluidité /spectacles/gdogd 1366×768 (molette) : 0 % d'images lentes sur 219, tâche la plus longue 0 ms
- Fluidité /spectacles/hamlet-froid 1366×768 (molette) : 0 % d'images lentes sur 225, tâche la plus longue 0 ms
- Fluidité /spectacles/mr-fragile 1366×768 (molette) : 0 % d'images lentes sur 234, tâche la plus longue 0 ms
- Fluidité /spectacles/munchausen 1366×768 (molette) : 0 % d'images lentes sur 223, tâche la plus longue 0 ms
- Fluidité /spectacles/salza 1366×768 (molette) : 0 % d'images lentes sur 266, tâche la plus longue 0 ms
- Fluidité /spectacles/the-king 1366×768 (molette) : 0 % d'images lentes sur 263, tâche la plus longue 0 ms
- Fluidité /spectacles/une-nuit-sans-sommeil 1366×768 (molette) : 0 % d'images lentes sur 166, tâche la plus longue 0 ms
- Fluidité /stages 1366×768 (molette) : 0 % d'images lentes sur 229, tâche la plus longue 0 ms
- Fluidité / 390×844 (doigt) : 0 % d'images lentes sur 1404, tâche la plus longue 0 ms
- Fluidité /compagnie 390×844 (doigt) : 0 % d'images lentes sur 1346, tâche la plus longue 0 ms
- Fluidité /contact 390×844 (doigt) : 0 % d'images lentes sur 1347, tâche la plus longue 0 ms
- Fluidité /spectacles 390×844 (doigt) : 0 % d'images lentes sur 1338, tâche la plus longue 0 ms
- Fluidité /spectacles/blauwkus 390×844 (doigt) : 0 % d'images lentes sur 1336, tâche la plus longue 0 ms
- Fluidité /spectacles/gdogd 390×844 (doigt) : 0 % d'images lentes sur 1342, tâche la plus longue 0 ms
- Fluidité /spectacles/hamlet-froid 390×844 (doigt) : 0 % d'images lentes sur 1347, tâche la plus longue 0 ms
- Fluidité /spectacles/mr-fragile 390×844 (doigt) : 0 % d'images lentes sur 1341, tâche la plus longue 0 ms
- Fluidité /spectacles/munchausen 390×844 (doigt) : 0 % d'images lentes sur 1345, tâche la plus longue 0 ms
- Fluidité /spectacles/salza 390×844 (doigt) : 0 % d'images lentes sur 1341, tâche la plus longue 0 ms
- Fluidité /spectacles/the-king 390×844 (doigt) : 0 % d'images lentes sur 1337, tâche la plus longue 0 ms
- Fluidité /spectacles/une-nuit-sans-sommeil 390×844 (doigt) : 0 % d'images lentes sur 1338, tâche la plus longue 0 ms
- Fluidité /stages 390×844 (doigt) : 0 % d'images lentes sur 1340, tâche la plus longue 0 ms
- Vitesse / : 0.28 s de calcul au chargement (téléphone ralenti).
- Vitesse /compagnie : 0.17 s de calcul au chargement (téléphone ralenti).
- Vitesse /contact : 0.22 s de calcul au chargement (téléphone ralenti).
- Vitesse /spectacles : 0.32 s de calcul au chargement (téléphone ralenti).
- Vitesse /spectacles/blauwkus : 0.23 s de calcul au chargement (téléphone ralenti).
- Vitesse /spectacles/gdogd : 0.18 s de calcul au chargement (téléphone ralenti).
- Vitesse /spectacles/hamlet-froid : 0.20 s de calcul au chargement (téléphone ralenti).
- Vitesse /spectacles/mr-fragile : 0.19 s de calcul au chargement (téléphone ralenti).
- Vitesse /spectacles/munchausen : 0.16 s de calcul au chargement (téléphone ralenti).
- Vitesse /spectacles/salza : 0.18 s de calcul au chargement (téléphone ralenti).
- Vitesse /spectacles/the-king : 0.18 s de calcul au chargement (téléphone ralenti).
- Vitesse /spectacles/une-nuit-sans-sommeil : 0.19 s de calcul au chargement (téléphone ralenti).
- Vitesse /stages : 0.19 s de calcul au chargement (téléphone ralenti).

## Fichiers

- Captures : `captures/` (téléphone, tablette, ordinateur, écran par écran)
- Films : `films/` (planches contact de l’ouverture, des transitions, des retours, des ancres et des épinglages ; ⚠ = image signalée)
- Comparaisons : `comparaisons/`
- Détail complet : `rapport.json`


## Relancer seulement ce qui a échoué

Après correction, si elle ne touche que ces pages (sinon, relancer l’audit standard en entier) :

```
node _audit/audit.mjs --complet --seulement=fichiers,parcours,films
```
