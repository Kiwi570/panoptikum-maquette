# Rapport d’audit

Projet : `panoptikum-maquette` · 02/12/2026 00:19:44 · 25 min · 14 page(s) · audit standard

## Résumé

- Statut : **8 échec(s)**
- Passe : `20261201-225444-standard` · version ?v=2
- Échecs : **8**
- À regarder : **48**
- Non lancé : **2**
- Contrôles passés : vercel.json (1), .vercelignore (1), robots.txt (1), numéro de version (1), langues (1), grille wouahou (4), mesures (154), balayage (13), films d’ouverture (12), films de transition (12), bords de l’écran (7), intro accélérable et passable (6), menu (1), clavier (14), liens et boutons (14), liens profonds (16), liens vers la page en cours (13), changements de hauteur (6), tient dans l’écran (5), fluidité (12), défilement selon l’appareil (5), mouvement (12), effets du plan (5), souris immobile (12), vitesse (13)

## Grille wouahou

| Point | État | Détail |
|---|---|---|
| 1. L’effet signature se manipule | ✓ présent | accueil |
| 2. L’intro devient la page | ✓ présent | objet d’ouverture sur 13 page(s), versObjet dans l’intro |
| 3. La transition reprend le motif | ✓ présent | voile en rideau |
| 4. Quelque chose relie les sections et les pages | ⚠ à regarder | présent sur /contact, /, /spectacles/blauwkus, /spectacles/gdogd, /spectacles/hamlet-froid, /spectacles/mr-fragile, /spectacles/munchausen, /spectacles/salza, /spectacles/the-king, /spectacles/une-nuit-sans-sommeil, /spectacles, /stages ; absent sur /compagnie |
| 5. Un titre fait l’événement sur chaque page | ⚠ à regarder | présent sur /, /spectacles/blauwkus, /spectacles/gdogd, /spectacles/hamlet-froid, /spectacles/mr-fragile, /spectacles/munchausen, /spectacles/salza, /spectacles/the-king, /spectacles/une-nuit-sans-sommeil, /spectacles ; absent sur /compagnie, /contact, /stages |
| 6. La scène est un geste du métier | · sans objet | aucune scène épinglée marquée ni galerie générique |
| 7. L’action principale a un retour physique | ✗ absent | sur aucune page |

Le script vérifie les marques (`data-grille`, `data-iris-centre`, forme du voile, `versObjet`) ; la force et la justesse de chaque point se jugent sur les captures et les films.

## Échecs

### contraste sur image (2)

- **contraste sur image** — `/` — h1.hero-titre.titre-geant > span.ligne-masque:nth-of-type(2) > span.hero-ligne.mot-rouge > span.souligne « GRINÇANTES » — 2.71:1 sur les 10 % de la photo les moins favorables (minimum 3:1) _(390×844 normal)_
- **contraste sur image** — `/` — h1.hero-titre.titre-geant > span.ligne-masque:nth-of-type(2) > span.hero-ligne.mot-rouge > span.souligne « GRINÇANTES » — 2.43:1 sur les 10 % de la photo les moins favorables (minimum 3:1) _(1366×768 normal)_

### texte coupé (1)

- **texte coupé** — `/` — p#ballon-aide « Maintenez appuyé pour le gonfler (au clavier : Ent » — coupé par section#mr-fragile « JEUNE PUBLIC, DE 3 À 7 ANS Mr Fragile, un ballon g » _(1366×768 normal, 1920×1080 normal, 1366×768 sansWebgl)_

### contraste insuffisant (1)

- **contraste insuffisant** — `/spectacles/the-king` — section#presse > figure.citation.citation--fiche > p.etoiles « ★★★ » — 4.30:1 (minimum 4.5:1) _(390×844 normal, 320×568 normal, 768×1024 normal, 844×390 normal, 390×844 sansJs, 1366×768 normal, +5)_

### intro pas accélérée par la molette (1)

- **intro pas accélérée par la molette** — `/` — fin 1103 ms après l'action _(1366×768 intro)_

### clavier (3)

- **clavier** — `/` — a « SALZA
        Théâtre d'animat » — le focus arrive sur un élément caché _(1366×768)_
- **clavier** — `/` — a « Mr Fragile
        Pièce de th » — le focus arrive sur un élément caché _(1366×768)_
- **clavier** — `/` — a « Blauwkus
        Seule en scèn » — le focus arrive sur un élément caché _(1366×768)_

## À regarder

### « à compléter » visible (2)

- **« à compléter » visible** — `contact.html` — 1 fois hors du pied de page : remplacer par une phrase vraie qui oriente le visiteur (« Tarifs selon la saison, donnés à la réservation ») ou retirer l'élément, et le noter dans la fiche du README (sauf sens propre : « dossier à compléter »)
- **« à compléter » visible** — `stages.html` — 1 fois hors du pied de page : remplacer par une phrase vraie qui oriente le visiteur (« Tarifs selon la saison, donnés à la réservation ») ou retirer l'élément, et le noter dans la fiche du README (sauf sens propre : « dossier à compléter »)

### journal du projet (1)

- **journal du projet** — aucune entrée pour la version 2 de donnees/site.json

### grille : rien ne relie les sections (point 4) (1)

- **grille : rien ne relie les sections (point 4)** — `/compagnie` — absent de cette page : élément du métier qui relie les sections et les pages (fil dans la marge, objet unique qui change, lumière qui passe, carte, folio, frise), marqué data-grille="fil"

### grille : aucun titre ne fait l’événement (point 5) (3)

- **grille : aucun titre ne fait l’événement (point 5)** — `/compagnie` — absent de cette page : titre fabriqué par le métier, axe de police animé ou titre joué avec l’image (modules axes-au-defilement, titre-cousu, texte-grave-en-direct), marqué data-grille="typo"
- **grille : aucun titre ne fait l’événement (point 5)** — `/contact` — absent de cette page : titre fabriqué par le métier, axe de police animé ou titre joué avec l’image (modules axes-au-defilement, titre-cousu, texte-grave-en-direct), marqué data-grille="typo"
- **grille : aucun titre ne fait l’événement (point 5)** — `/stages` — absent de cette page : titre fabriqué par le métier, axe de police animé ou titre joué avec l’image (modules axes-au-defilement, titre-cousu, texte-grave-en-direct), marqué data-grille="typo"

### grille : action principale sans retour physique (point 7) (1)

- **grille : action principale sans retour physique (point 7)** — ajout au panier, réservation, envoi ou filtre : quelque chose de l’objet part, se pose ou se transforme (module envol-vers-le-panier, tampon « reçu »), marqué data-grille="retour"

### grille : objet d’ouverture hors du premier écran (1)

- **grille : objet d’ouverture hors du premier écran** — `/` — 297 × 32 px visibles : l’intro et le voile s’ouvrent depuis le centre de l’écran à cette taille _(390×844)_

### section sans visuel (35)

- **section sans visuel** — `/` — main#contenu > section.mots:nth-of-type(6) « Le ton de la compagnie GRINÇANT · DÉCALÉ · GROTESQ » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(390×844 normal, 320×568 normal, 390×844 sansWebgl)_
- **section sans visuel** — `/spectacles` — section#debut « LE RÉPERTOIRE Du ballon de Mr Fragile au roi de Th » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(390×844 normal, 320×568 normal, 768×1024 normal, 844×390 normal, 390×844 sansJs, 1366×768 normal, +5)_
- **section sans visuel** — `/spectacles/blauwkus` — section#spectacle « En sept tableaux, ce qui nous anime. LE SPECTACLE  » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(320×568 normal, 390×844 normal, 768×1024 normal, 844×390 normal, 390×844 sansJs, 1366×768 normal, +5)_
- **section sans visuel** — `/spectacles/blauwkus` — section#pratique « En pratique PUBLIC Tout public DURÉE 50 min DOCUME » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(320×568 normal, 390×844 normal, 768×1024 normal, 844×390 normal, 390×844 sansJs, 1366×768 normal, +5)_
- **section sans visuel** — `/spectacles/blauwkus` — section#equipe « Distribution et équipe Interprétation Alexandra Ge » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(320×568 normal, 390×844 normal, 768×1024 normal, 844×390 normal, 390×844 sansJs, 1366×768 normal, +5)_
- **section sans visuel** — `/spectacles/blauwkus` — section#dates « Dates jouées Toutes passées. Pour une prochaine da » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(320×568 normal, 390×844 normal, 768×1024 normal, 844×390 normal, 390×844 sansJs, 1366×768 normal, +5)_
- **section sans visuel** — `/spectacles/gdogd` — section#spectacle « Le dernier chien au monde, son maître, et une cons » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(390×844 normal, 320×568 normal, 768×1024 normal, 844×390 normal, 390×844 sansJs, 1366×768 normal, +5)_
- **section sans visuel** — `/spectacles/gdogd` — section#pratique « En pratique PUBLIC Public : nous consulter DURÉE 3 » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(390×844 normal, 320×568 normal, 768×1024 normal, 844×390 normal, 390×844 sansJs, 1366×768 normal, +5)_
- **section sans visuel** — `/spectacles/gdogd` — section#equipe « Distribution et équipe Texte Jean-Michel Distexhe  » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(390×844 normal, 320×568 normal, 768×1024 normal, 844×390 normal, 390×844 sansJs, 1366×768 normal, +5)_
- **section sans visuel** — `/spectacles/gdogd` — section#dates « Dates jouées Toutes passées. Pour une prochaine da » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(390×844 normal, 320×568 normal, 768×1024 normal, 844×390 normal, 390×844 sansJs, 1366×768 normal, +5)_
- **section sans visuel** — `/spectacles/hamlet-froid` — section#spectacle « Deux croque-morts, un cercueil, et le spectre qui  » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(390×844 normal, 768×1024 normal, 320×568 normal, 844×390 normal, 390×844 sansJs, 1366×768 normal, +5)_
- **section sans visuel** — `/spectacles/hamlet-froid` — section#presse « DANS LA PRESSE « C'est un petit bijou… finalement  » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(390×844 normal, 768×1024 normal, 320×568 normal, 844×390 normal, 390×844 sansJs, 1366×768 normal, +5)_
- **section sans visuel** — `/spectacles/hamlet-froid` — section#equipe « Distribution et équipe Jeu Franck Delatour, Jean-M » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(390×844 normal, 768×1024 normal, 320×568 normal, 844×390 normal, 390×844 sansJs, 1366×768 normal, +5)_
- **section sans visuel** — `/spectacles/hamlet-froid` — section#dates « Dates jouées Toutes passées. Pour une prochaine da » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(390×844 normal, 768×1024 normal, 320×568 normal, 844×390 normal, 390×844 sansJs, 1366×768 normal, +5)_
- **section sans visuel** — `/spectacles/mr-fragile` — section#spectacle « Un ballon gonflé à bloc, coloré et très vulnérable » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(390×844 normal, 320×568 normal, 768×1024 normal, 844×390 normal, 390×844 sansJs, 1366×768 normal, +5)_
- **section sans visuel** — `/spectacles/mr-fragile` — section#equipe « Distribution et équipe Mise en scène Collective Id » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(390×844 normal, 320×568 normal, 768×1024 normal, 844×390 normal, 390×844 sansJs, 1366×768 normal, +5)_
- **section sans visuel** — `/spectacles/mr-fragile` — section#dates « Dates jouées Toutes passées. Pour une prochaine da » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(390×844 normal, 320×568 normal, 768×1024 normal, 844×390 normal, 390×844 sansJs, 1366×768 normal, +5)_
- **section sans visuel** — `/spectacles/munchausen` — section#spectacle « Le baron, Nietzsche et la Mort, dans un cabaret. L » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(390×844 normal, 320×568 normal, 768×1024 normal, 844×390 normal, 390×844 sansJs, 1366×768 normal, +5)_
- **section sans visuel** — `/spectacles/munchausen` — section#pratique « En pratique PUBLIC Public : nous consulter DURÉE S » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(390×844 normal, 320×568 normal, 768×1024 normal, 844×390 normal, 390×844 sansJs, 1366×768 normal, +5)_
- **section sans visuel** — `/spectacles/munchausen` — section#equipe « Distribution et équipe Jeu Franck Delatour, Perrin » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(390×844 normal, 320×568 normal, 768×1024 normal, 844×390 normal, 390×844 sansJs, 1366×768 normal, +5)_
- **section sans visuel** — `/spectacles/munchausen` — section#dates « Dates jouées Toutes passées. Pour une prochaine da » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(390×844 normal, 320×568 normal, 768×1024 normal, 844×390 normal, 390×844 sansJs, 1366×768 normal, +5)_
- **section sans visuel** — `/spectacles/salza` — section#spectacle « Des souffles, des roches et des créatures au bord  » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(390×844 normal, 320×568 normal, 768×1024 normal, 844×390 normal, 390×844 sansJs, 1366×768 normal, +5)_
- **section sans visuel** — `/spectacles/salza` — section#equipe « Distribution et équipe Conception et interprétatio » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(390×844 normal, 320×568 normal, 768×1024 normal, 844×390 normal, 390×844 sansJs, 1366×768 normal, +5)_
- **section sans visuel** — `/spectacles/salza` — section#dates « Dates jouées Toutes passées. Pour une prochaine da » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(390×844 normal, 320×568 normal, 768×1024 normal, 844×390 normal, 390×844 sansJs, 1366×768 normal, +5)_
- **section sans visuel** — `/spectacles/the-king` — section#spectacle « Seul en scène ? Mon œil ! LE SPECTACLE Thriller hi » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(390×844 normal, 320×568 normal, 768×1024 normal, 844×390 normal, 390×844 sansJs, 1366×768 normal, +5)_
- … et 10 autres (rapport.json)

### rechargement au milieu de la page (2)

- **rechargement au milieu de la page** — `/compagnie` — écran différent à la même position après rechargement (4.5 %), voir comparaisons/rechargement-compagnie-*.png _(1366×768)_
- **rechargement au milieu de la page** — `/contact` — écran différent à la même position après rechargement (10.3 %), voir comparaisons/rechargement-contact-*.png _(1366×768)_

### effet qui ne bouge pas au défilement (2)

- **effet qui ne bouge pas au défilement** — `/` — div.perche — perche : il ne bouge ni au défilement ni tout seul à cette taille (effet au survol, au clic, ou réservé à l'ordinateur ?) ; il ne compte pas comme effet de section _(390×844 normal)_
- **effet qui ne bouge pas au défilement** — `/` — div.suspendu — fils : il ne bouge ni au défilement ni tout seul à cette taille (effet au survol, au clic, ou réservé à l'ordinateur ?) ; il ne compte pas comme effet de section _(390×844 normal)_

## Non lancé

- **captures** : page.screenshot: Target page, context or browser has been closed
- **Safari (WebKit)** : WebKit ne peut pas s’installer ici : vérification à faire dans Safari sur le Mac (liste dans le rapport)

### À vérifier dans Safari sur le Mac (WebKit indisponible ici)

- Ouverture de chaque page : rien qui clignote, intro complète au premier chargement et au rechargement.
- Changement de page : le voile couvre l’écran, pas de page blanche ; retour arrière sans intro ni voile resté.
- Défilement : fluide (natif), en-tête qui se cache et revient sans clignoter, sections épinglées entières.
- Menu sur iPhone (mode Responsive de Safari) : ouverture, fermeture, page bloquée derrière.
- Polices, images, mention « Illustration générée », formulaires et barre fixe du bas.

## Repères

- Numéro de version des fichiers : ?v=2
- Audit standard : étapes lourdes sur /, /compagnie, /contact, /spectacles, /spectacles/salza, /stages.
- Accessibilité : axe-core 4.12.1 en plus des contrôles intégrés.
- Ouverture / (1366×768) : 2924 ms depuis le premier octet
- Ouverture /compagnie (1366×768) : 2729 ms depuis le premier octet
- Ouverture /contact (1366×768) : 2719 ms depuis le premier octet
- Ouverture /spectacles (1366×768) : 2738 ms depuis le premier octet
- Ouverture /spectacles/salza (1366×768) : 2720 ms depuis le premier octet
- Ouverture /stages (1366×768) : 2906 ms depuis le premier octet
- Ouverture / (390×844) : 2904 ms depuis le premier octet
- Ouverture /compagnie (390×844) : 2705 ms depuis le premier octet
- film de l'ouverture /compagnie 390×844 : réussi à la tentative 2 (avant : cdpSession.send: Protocol error (Page.startScreencast): Not attached to an active page)
- Ouverture /contact (390×844) : 2696 ms depuis le premier octet
- Ouverture /spectacles (390×844) : 2736 ms depuis le premier octet
- Ouverture /spectacles/salza (390×844) : 2722 ms depuis le premier octet
- Ouverture /stages (390×844) : 2902 ms depuis le premier octet
- bords de l’écran / 1366×768 : réussi à la tentative 2 (avant : cdpSession.send: Protocol error (Page.startScreencast): Not attached to an active page)
- bords de l’écran /spectacles/salza 1366×768 : réussi à la tentative 2 (avant : cdpSession.send: Protocol error (Page.startScreencast): Not attached to an active page)
- Bords de l’écran : 432 images d’intro, 6 de voile et 170 de menu jugées (panneau immobile couvrant tout l’écran), barre de défilement classique de 15 px.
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
- Fluidité / 1366×768 (molette) : 2 % d'images lentes sur 380, tâche la plus longue 0 ms
- Fluidité /compagnie 1366×768 (molette) : 0 % d'images lentes sur 272, tâche la plus longue 0 ms
- Fluidité /contact 1366×768 (molette) : 0 % d'images lentes sur 172, tâche la plus longue 0 ms
- Fluidité /spectacles 1366×768 (molette) : 2 % d'images lentes sur 276, tâche la plus longue 0 ms
- Fluidité /spectacles/salza 1366×768 (molette) : 0 % d'images lentes sur 260, tâche la plus longue 0 ms
- Fluidité /stages 1366×768 (molette) : 0 % d'images lentes sur 212, tâche la plus longue 0 ms
- Fluidité / 390×844 (doigt) : 0 % d'images lentes sur 1422, tâche la plus longue 0 ms
- Fluidité /compagnie 390×844 (doigt) : 0 % d'images lentes sur 1335, tâche la plus longue 0 ms
- Fluidité /contact 390×844 (doigt) : 0 % d'images lentes sur 1351, tâche la plus longue 0 ms
- Fluidité /spectacles 390×844 (doigt) : 0 % d'images lentes sur 1340, tâche la plus longue 0 ms
- Fluidité /spectacles/salza 390×844 (doigt) : 0 % d'images lentes sur 1344, tâche la plus longue 0 ms
- Fluidité /stages 390×844 (doigt) : 0 % d'images lentes sur 1354, tâche la plus longue 0 ms
- Vitesse / : 0.38 s de calcul au chargement (téléphone ralenti).
- Vitesse /compagnie : 0.25 s de calcul au chargement (téléphone ralenti).
- Vitesse /contact : 0.28 s de calcul au chargement (téléphone ralenti).
- Vitesse /spectacles : 0.29 s de calcul au chargement (téléphone ralenti).
- Vitesse /spectacles/blauwkus : 0.16 s de calcul au chargement (téléphone ralenti).
- Vitesse /spectacles/gdogd : 0.21 s de calcul au chargement (téléphone ralenti).
- Vitesse /spectacles/hamlet-froid : 0.19 s de calcul au chargement (téléphone ralenti).
- Vitesse /spectacles/mr-fragile : 0.24 s de calcul au chargement (téléphone ralenti).
- Vitesse /spectacles/munchausen : 0.18 s de calcul au chargement (téléphone ralenti).
- Vitesse /spectacles/salza : 0.18 s de calcul au chargement (téléphone ralenti).
- Vitesse /spectacles/the-king : 0.22 s de calcul au chargement (téléphone ralenti).
- Vitesse /spectacles/une-nuit-sans-sommeil : 0.19 s de calcul au chargement (téléphone ralenti).
- Vitesse /stages : 0.22 s de calcul au chargement (téléphone ralenti).

## Fichiers

- Captures : `captures/` (téléphone, tablette, ordinateur, écran par écran)
- Films : `films/` (planches contact de l’ouverture, des transitions, des retours, des ancres et des épinglages ; ⚠ = image signalée)
- Comparaisons : `comparaisons/`
- Détail complet : `rapport.json`


## Relancer seulement ce qui a échoué

Après correction, si elle ne touche que ces pages (sinon, relancer l’audit standard en entier) :

```
node _audit/audit.mjs --seulement=fichiers,mesures,parcours,captures
```
