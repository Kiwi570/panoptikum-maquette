# Rapport d’audit

Projet : `panoptikum-maquette` · 01/12/2026 17:37:55 · 18 min · 6 page(s) · audit RAPIDE : ne vaut pas pour une livraison ciblé sur /spectacles,/spectacles/salza,/spectacles/hamlet-froid,/compagnie,/stages,/contact

## Résumé

- Statut : **73 échec(s)**
- Passe : `20261201-161937-rapide-cible` · version ?v=1
- Échecs : **73**
- À regarder : **23**
- Non lancé : **1**
- Contrôles passés : vercel.json (1), .vercelignore (1), robots.txt (1), numéro de version (1), langues (1), grille wouahou (3), mesures (36), films d’ouverture (12), films de transition (12), bords de l’écran (6), intro accélérable et passable (7), menu (1), clavier (6), liens et boutons (6), liens profonds (9), liens vers la page en cours (6), changements de hauteur (6), fluidité (12), défilement selon l’appareil (5), mouvement (12), effets du plan (4), souris immobile (11), vitesse (6), captures (1)

## Grille wouahou

| Point | État | Détail |
|---|---|---|
| 1. L’effet signature se manipule | ✗ absent | aucun data-grille="manipuler" sur l’accueil |
| 2. L’intro devient la page | ✓ présent | objet d’ouverture sur 13 page(s), versObjet dans l’intro |
| 3. La transition reprend le motif | ✓ présent | voile en rideau |
| 4. Quelque chose relie les sections et les pages | ✗ absent | sur aucune page |
| 5. Un titre fait l’événement sur chaque page | ✗ absent | sur aucune page |
| 6. La scène est un geste du métier | · sans objet | aucune scène épinglée marquée ni galerie générique |
| 7. L’action principale a un retour physique | ✗ absent | sur aucune page |

Le script vérifie les marques (`data-grille`, `data-iris-centre`, forme du voile, `versObjet`) ; la force et la justesse de chaque point se jugent sur les captures et les films.

## Échecs

### image de partage (13)

- **image de partage** — `compagnie.html` — fichier introuvable : /assets/partage/compagnie-fr.jpg
- **image de partage** — `contact.html` — fichier introuvable : /assets/partage/contact-fr.jpg
- **image de partage** — `index.html` — fichier introuvable : /assets/partage/accueil-fr.jpg
- **image de partage** — `spectacles/blauwkus.html` — fichier introuvable : /assets/partage/blauwkus-fr.jpg
- **image de partage** — `spectacles/gdogd.html` — fichier introuvable : /assets/partage/gdogd-fr.jpg
- **image de partage** — `spectacles/hamlet-froid.html` — fichier introuvable : /assets/partage/hamlet-froid-fr.jpg
- **image de partage** — `spectacles/mr-fragile.html` — fichier introuvable : /assets/partage/mr-fragile-fr.jpg
- **image de partage** — `spectacles/munchausen.html` — fichier introuvable : /assets/partage/munchausen-fr.jpg
- **image de partage** — `spectacles/salza.html` — fichier introuvable : /assets/partage/salza-fr.jpg
- **image de partage** — `spectacles/the-king.html` — fichier introuvable : /assets/partage/the-king-fr.jpg
- **image de partage** — `spectacles/une-nuit-sans-sommeil.html` — fichier introuvable : /assets/partage/une-nuit-sans-sommeil-fr.jpg
- **image de partage** — `spectacles.html` — fichier introuvable : /assets/partage/spectacles-fr.jpg
- **image de partage** — `stages.html` — fichier introuvable : /assets/partage/stages-fr.jpg

### textes qui se chevauchent (9)

- **textes qui se chevauchent** — `/compagnie` — div.collab-grille:nth-of-type(2) > div.collab-pendus > article.collab.suspendu:nth-of-type(1) > h3 « Théâtre du Ratinet » — avec div.collab-grille:nth-of-type(2) > div.collab-pendus > article.collab.suspendu:nth-of-type(1) > p « Théâtre de marionnettes à gaine, pour les petits e » _(390×844 sansWebgl, 1366×768 normal, 390×844 normal)_
- **textes qui se chevauchent** — `/compagnie` — div.collab-grille:nth-of-type(2) > div.collab-pendus > article.collab.suspendu:nth-of-type(2) > h3 « Radio Michel » — avec div.collab-grille:nth-of-type(2) > div.collab-pendus > article.collab.suspendu:nth-of-type(2) > p « Avec Viktor French. Regard extérieur : Jean-Michel » _(390×844 sansWebgl, 1366×768 normal, 390×844 normal)_
- **textes qui se chevauchent** — `/spectacles/hamlet-froid` — section#suivant > a.suivant-lien > span.suivant-texte > span.titre-geant.suivant-titre:nth-of-type(2) « UNE NUIT SANS SOMMEIL » — avec section#suivant > a.suivant-lien > span.suivant-texte > span.suivant-meta:nth-of-type(3) « Public : nous consulter » _(1366×768 normal)_
- **textes qui se chevauchent** — `/spectacles/hamlet-froid` — div.suspendu.fiche-titre-pendu > h1.titre-geant.fiche-titre > span.ligne-masque > span.hero-ligne « HAMLET FROID » — avec section#debut > div.fiche-tete-texte > p.fiche-genre:nth-of-type(2) « Hamlet raconté par deux croque-morts et des marion » _(390×844 sansWebgl)_
- **textes qui se chevauchent** — `/spectacles/hamlet-froid` — div.suspendu.fiche-titre-pendu > h1.titre-geant.fiche-titre > span.ligne-masque > span.hero-ligne « HAMLET FROID » — avec div.fiche-tete-texte > dl.fiche-reperes > div:nth-of-type(1) > dt « PUBLIC » _(844×390 normal)_
- **textes qui se chevauchent** — `/spectacles/hamlet-froid` — div.suspendu.fiche-titre-pendu > h1.titre-geant.fiche-titre > span.ligne-masque > span.hero-ligne « HAMLET FROID » — avec div.fiche-tete-texte > dl.fiche-reperes > div:nth-of-type(2) > dt « DURÉE » _(844×390 normal)_
- **textes qui se chevauchent** — `/spectacles/salza` — div.suspendu.fiche-titre-pendu > h1.titre-geant.fiche-titre > span.ligne-masque > span.hero-ligne « SALZA » — avec div.fiche-tete-texte > dl.fiche-reperes > div:nth-of-type(1) > dt « PUBLIC » _(844×390 normal)_
- **textes qui se chevauchent** — `/spectacles/salza` — div.suspendu.fiche-titre-pendu > h1.titre-geant.fiche-titre > span.ligne-masque > span.hero-ligne « SALZA » — avec section#debut > div.fiche-tete-texte > p.fiche-genre:nth-of-type(2) « Théâtre d'animation sonore, drôle et cruel » _(1366×768 normal)_
- **textes qui se chevauchent** — `/spectacles/salza` — section#suivant > a.suivant-lien > span.suivant-texte > span.titre-geant.suivant-titre:nth-of-type(2) « MR FRAGILE » — avec section#suivant > a.suivant-lien > span.suivant-texte > span.suivant-meta:nth-of-type(3) « De 3 à 7 ans et en famille · 40 min environ » _(1366×768 normal)_

### photo faible affichée en grand (6)

- **photo faible affichée en grand** — `/compagnie` — div.conteneur.fondateur-grille > figure.media.fondateur-media > picture > img « Jean-Michel Distexhe entre deux têtes de marionnet » — king-rouge (4/5, faible, 52 % de l'écran) : en vignette, ou une meilleure image _(1366×768 normal)_
- **photo faible affichée en grand** — `/compagnie` — article.collab.collab--image > figure.media.collab-media > picture > img « Ma grand-mère est une aventurière : des marionnett » — collab-grand-mere (3/5, faible, 35 % de l'écran) : en vignette, ou une meilleure image _(1366×768 normal)_
- **photo faible affichée en grand** — `/compagnie` — div.conteneur.fondateur-grille > figure.media.fondateur-media > picture > img « Jean-Michel Distexhe entre deux têtes de marionnet » — king-rouge (4/5, faible, 64 % de l'écran) : en vignette, ou une meilleure image _(390×844 normal)_
- **photo faible affichée en grand** — `/spectacles` — a.carte-lien > figure.media.carte-media > picture > img — fragile-ballon (4/5, faible, 53 % de l'écran) : en vignette, ou une meilleure image _(390×844 normal)_
- **photo faible affichée en grand** — `/spectacles` — a.carte-lien > figure.media.carte-media > picture > img — king-tete (5/5, faible, 53 % de l'écran) : en vignette, ou une meilleure image _(390×844 normal)_
- **photo faible affichée en grand** — `/stages` — div.conteneur.intervenant-grille > figure.media.intervenant-media > picture > img « Stage : une tête de marionnette ridée tenue dans l » — stage-tete (3/5, faible, 38 % de l'écran) : en vignette, ou une meilleure image _(390×844 normal)_

### élément recouvert (2)

- **élément recouvert** — `/compagnie` — div.collab-grille:nth-of-type(2) > div.collab-pendus > article.collab.suspendu:nth-of-type(1) > h3 « Théâtre du Ratinet » — par div.collab-grille:nth-of-type(2) > div.collab-pendus > article.collab.suspendu:nth-of-type(1) > p « Théâtre de marionnettes à gaine, pour les petits e » _(1366×768 normal, 390×844 normal)_
- **élément recouvert** — `/compagnie` — div.collab-grille:nth-of-type(2) > div.collab-pendus > article.collab.suspendu:nth-of-type(2) > h3 « Radio Michel » — par div.collab-grille:nth-of-type(2) > div.collab-pendus > article.collab.suspendu:nth-of-type(2) > p « Avec Viktor French. Regard extérieur : Jean-Michel » _(1366×768 normal, 390×844 normal)_

### zone tactile sous 44 px (35)

- **zone tactile sous 44 px** — `/spectacles` — ol.liste-dates > li:nth-of-type(1) > span.date-ou:nth-of-type(2) > a « SALZA » — 358 × 26 px _(390×844 normal, 390×844 sansWebgl, 844×390 normal, 390×844 sansJs, 320×568 sansJs)_
- **zone tactile sous 44 px** — `/spectacles` — ol.liste-dates > li:nth-of-type(2) > span.date-ou:nth-of-type(2) > a « SALZA » — 358 × 26 px _(390×844 normal, 390×844 sansWebgl, 844×390 normal, 390×844 sansJs, 320×568 sansJs)_
- **zone tactile sous 44 px** — `/spectacles` — ol.liste-dates > li:nth-of-type(3) > span.date-ou:nth-of-type(2) > a « Mr Fragile » — 358 × 26 px _(390×844 normal, 390×844 sansWebgl, 844×390 normal, 390×844 sansJs, 320×568 sansJs)_
- **zone tactile sous 44 px** — `/spectacles` — ol.liste-dates > li:nth-of-type(4) > span.date-ou:nth-of-type(2) > a « Mr Fragile » — 358 × 26 px _(390×844 normal, 390×844 sansWebgl, 844×390 normal, 390×844 sansJs, 320×568 sansJs)_
- **zone tactile sous 44 px** — `/spectacles` — ol.liste-dates > li:nth-of-type(5) > span.date-ou:nth-of-type(2) > a « Mr Fragile » — 358 × 26 px _(390×844 normal, 390×844 sansWebgl, 844×390 normal, 390×844 sansJs, 320×568 sansJs)_
- **zone tactile sous 44 px** — `/spectacles` — ol.liste-dates > li:nth-of-type(6) > span.date-ou:nth-of-type(2) > a « GDOGD » — 358 × 26 px _(390×844 normal, 390×844 sansWebgl, 844×390 normal, 390×844 sansJs, 320×568 sansJs)_
- **zone tactile sous 44 px** — `/spectacles` — ol.liste-dates > li:nth-of-type(7) > span.date-ou:nth-of-type(2) > a « Mr Fragile » — 358 × 26 px _(390×844 normal, 390×844 sansWebgl, 844×390 normal, 390×844 sansJs, 320×568 sansJs)_
- **zone tactile sous 44 px** — `/spectacles` — ol.liste-dates > li:nth-of-type(8) > span.date-ou:nth-of-type(2) > a « Mr Fragile » — 358 × 26 px _(390×844 normal, 390×844 sansWebgl, 844×390 normal, 390×844 sansJs, 320×568 sansJs)_
- **zone tactile sous 44 px** — `/spectacles` — ol.liste-dates > li:nth-of-type(1) > span.date-ou:nth-of-type(2) > a « Blauwkus » — 358 × 26 px _(390×844 normal, 390×844 sansWebgl, 844×390 normal, 390×844 sansJs, 320×568 sansJs)_
- **zone tactile sous 44 px** — `/spectacles` — ol.liste-dates > li:nth-of-type(3) > span.date-ou:nth-of-type(2) > a « SALZA » — 358 × 26 px _(390×844 normal, 390×844 sansWebgl, 844×390 normal, 390×844 sansJs, 320×568 sansJs)_
- **zone tactile sous 44 px** — `/spectacles` — ol.liste-dates > li:nth-of-type(4) > span.date-ou:nth-of-type(2) > a « SALZA » — 358 × 26 px _(390×844 normal, 390×844 sansWebgl, 844×390 normal, 390×844 sansJs, 320×568 sansJs)_
- **zone tactile sous 44 px** — `/spectacles` — ol.liste-dates > li:nth-of-type(5) > span.date-ou:nth-of-type(2) > a « SALZA » — 358 × 26 px _(390×844 normal, 390×844 sansWebgl, 844×390 normal, 390×844 sansJs, 320×568 sansJs)_
- **zone tactile sous 44 px** — `/spectacles` — ol.liste-dates > li:nth-of-type(6) > span.date-ou:nth-of-type(2) > a « SALZA » — 358 × 26 px _(390×844 normal, 390×844 sansWebgl, 844×390 normal, 390×844 sansJs, 320×568 sansJs)_
- **zone tactile sous 44 px** — `/spectacles` — ol.liste-dates > li:nth-of-type(7) > span.date-ou:nth-of-type(2) > a « SALZA » — 358 × 26 px _(390×844 normal, 390×844 sansWebgl, 844×390 normal, 390×844 sansJs, 320×568 sansJs)_
- **zone tactile sous 44 px** — `/spectacles` — ol.liste-dates > li:nth-of-type(1) > span.date-ou:nth-of-type(2) > a « GDOGD » — 358 × 26 px _(390×844 normal, 390×844 sansWebgl, 844×390 normal, 390×844 sansJs, 320×568 sansJs)_
- **zone tactile sous 44 px** — `/spectacles` — ol.liste-dates > li:nth-of-type(2) > span.date-ou:nth-of-type(2) > a « The King » — 358 × 26 px _(390×844 normal, 390×844 sansWebgl, 844×390 normal, 390×844 sansJs, 320×568 sansJs)_
- **zone tactile sous 44 px** — `/spectacles` — ol.liste-dates > li:nth-of-type(3) > span.date-ou:nth-of-type(2) > a « The King » — 358 × 26 px _(390×844 normal, 390×844 sansWebgl, 844×390 normal, 390×844 sansJs, 320×568 sansJs)_
- **zone tactile sous 44 px** — `/spectacles` — ol.liste-dates > li:nth-of-type(4) > span.date-ou:nth-of-type(2) > a « The King » — 358 × 26 px _(390×844 normal, 390×844 sansWebgl, 844×390 normal, 390×844 sansJs, 320×568 sansJs)_
- **zone tactile sous 44 px** — `/spectacles` — ol.liste-dates > li:nth-of-type(5) > span.date-ou:nth-of-type(2) > a « GDOGD » — 358 × 26 px _(390×844 normal, 390×844 sansWebgl, 844×390 normal, 390×844 sansJs, 320×568 sansJs)_
- **zone tactile sous 44 px** — `/spectacles` — ol.liste-dates > li > span.date-ou:nth-of-type(2) > a « Ainsi parla Münchausen » — 358 × 26 px _(390×844 normal, 390×844 sansWebgl, 844×390 normal, 390×844 sansJs, 320×568 sansJs)_
- **zone tactile sous 44 px** — `/spectacles` — ol.liste-dates > li:nth-of-type(1) > span.date-ou:nth-of-type(2) > a « Ainsi parla Münchausen » — 358 × 26 px _(390×844 normal, 390×844 sansWebgl, 844×390 normal, 390×844 sansJs, 320×568 sansJs)_
- **zone tactile sous 44 px** — `/spectacles` — ol.liste-dates > li:nth-of-type(2) > span.date-ou:nth-of-type(2) > a « Ainsi parla Münchausen » — 358 × 26 px _(390×844 normal, 390×844 sansWebgl, 844×390 normal, 390×844 sansJs, 320×568 sansJs)_
- **zone tactile sous 44 px** — `/spectacles` — ol.liste-dates > li:nth-of-type(3) > span.date-ou:nth-of-type(2) > a « Ainsi parla Münchausen » — 358 × 26 px _(390×844 normal, 390×844 sansWebgl, 844×390 normal, 390×844 sansJs, 320×568 sansJs)_
- **zone tactile sous 44 px** — `/spectacles` — ol.liste-dates > li:nth-of-type(4) > span.date-ou:nth-of-type(2) > a « Ainsi parla Münchausen » — 358 × 26 px _(390×844 normal, 390×844 sansWebgl, 844×390 normal, 390×844 sansJs, 320×568 sansJs)_
- **zone tactile sous 44 px** — `/spectacles` — ol.liste-dates > li > span.date-ou:nth-of-type(2) > a « The King » — 358 × 26 px _(390×844 normal, 390×844 sansWebgl, 844×390 normal, 390×844 sansJs, 320×568 sansJs)_
- **zone tactile sous 44 px** — `/spectacles` — ol.liste-dates > li:nth-of-type(1) > span.date-ou:nth-of-type(2) > a « The King » — 358 × 26 px _(390×844 normal, 390×844 sansWebgl, 844×390 normal, 390×844 sansJs, 320×568 sansJs)_
- **zone tactile sous 44 px** — `/spectacles` — ol.liste-dates > li:nth-of-type(2) > span.date-ou:nth-of-type(2) > a « Hamlet Froid » — 358 × 26 px _(390×844 normal, 390×844 sansWebgl, 844×390 normal, 390×844 sansJs, 320×568 sansJs)_
- **zone tactile sous 44 px** — `/spectacles` — ol.liste-dates > li:nth-of-type(1) > span.date-ou:nth-of-type(2) > a « Hamlet Froid » — 358 × 26 px _(390×844 normal, 390×844 sansWebgl, 844×390 normal, 390×844 sansJs, 320×568 sansJs)_
- **zone tactile sous 44 px** — `/spectacles` — ol.liste-dates > li:nth-of-type(3) > span.date-ou:nth-of-type(2) > a « Hamlet Froid » — 358 × 26 px _(390×844 normal, 390×844 sansWebgl, 844×390 normal, 390×844 sansJs, 320×568 sansJs)_
- **zone tactile sous 44 px** — `/spectacles` — ol.liste-dates > li:nth-of-type(4) > span.date-ou:nth-of-type(2) > a « Hamlet Froid » — 358 × 26 px _(390×844 normal, 390×844 sansWebgl, 844×390 normal, 390×844 sansJs, 320×568 sansJs)_
- **zone tactile sous 44 px** — `/spectacles` — ol.liste-dates > li:nth-of-type(5) > span.date-ou:nth-of-type(2) > a « Hamlet Froid » — 358 × 26 px _(390×844 normal, 390×844 sansWebgl, 844×390 normal, 390×844 sansJs, 320×568 sansJs)_
- **zone tactile sous 44 px** — `/spectacles` — ol.liste-dates > li:nth-of-type(6) > span.date-ou:nth-of-type(2) > a « Hamlet Froid » — 358 × 26 px _(390×844 normal, 390×844 sansWebgl, 844×390 normal, 390×844 sansJs, 320×568 sansJs)_
- **zone tactile sous 44 px** — `/spectacles` — ol.liste-dates > li:nth-of-type(7) > span.date-ou:nth-of-type(2) > a « Hamlet Froid » — 358 × 26 px _(390×844 normal, 390×844 sansWebgl, 844×390 normal, 390×844 sansJs, 320×568 sansJs)_
- **zone tactile sous 44 px** — `/spectacles` — ol.liste-dates > li:nth-of-type(8) > span.date-ou:nth-of-type(2) > a « Hamlet Froid » — 358 × 26 px _(390×844 normal, 390×844 sansWebgl, 844×390 normal, 390×844 sansJs, 320×568 sansJs)_
- **zone tactile sous 44 px** — `/spectacles` — ol.liste-dates > li > span.date-ou:nth-of-type(2) > a « Hamlet Froid » — 358 × 26 px _(390×844 normal, 390×844 sansWebgl, 844×390 normal, 390×844 sansJs, 320×568 sansJs)_

### texte coupé (1)

- **texte coupé** — `/spectacles` — svg.tournee-carte > g.tournee-points:nth-of-type(2) > g.tournee-point:nth-of-type(22) > text.tournee-nom — coupé par section#tournee > div.conteneur.tournee-grille:nth-of-type(1) > div.tournee-visuel:nth-of-type(2) > svg.tournee-carte « Carte des lieux où la compagnie a joué, en Belgiqu » _(390×844 normal, 390×844 sansWebgl, 390×844 sansJs, 320×568 sansJs)_

### premier écran : bouton principal hors de l’écran (2)

- **premier écran : bouton principal hors de l’écran** — `/spectacles/hamlet-froid` — section#debut > div.fiche-tete-texte > p.fiche-actions:nth-of-type(3) > a.bouton « Programmer Hamlet Froid » _(390×844 normal, 390×844 sansWebgl, 390×844 sansJs, 320×568 sansJs)_
- **premier écran : bouton principal hors de l’écran** — `/spectacles/salza` — section#debut > div.fiche-tete-texte > p.fiche-actions:nth-of-type(3) > a.bouton « Programmer SALZA » _(320×568 sansJs)_

### premier écran : information clé hors de l’écran (2)

- **premier écran : information clé hors de l’écran** — `/spectacles/hamlet-froid` — section#debut > div.fiche-tete-texte > dl.fiche-reperes « PUBLIC Adultes et lycéens DURÉE 1 h 15 » _(320×568 sansJs)_
- **premier écran : information clé hors de l’écran** — `/spectacles/salza` — section#debut > div.fiche-tete-texte > dl.fiche-reperes « PUBLIC Tout public, dès 8 ans DURÉE 40 min » _(320×568 sansJs)_

### bords de l’écran : bande d’une autre couleur le long du bord du bas pendant le voile (1)

- **bords de l’écran : bande d’une autre couleur le long du bord du bas pendant le voile** — `/compagnie` — bande en rgb(200, 56, 41) à côté du voile en rgb(19, 15, 14), sur 3 image(s) sur 3 (films/bords-voile-spectacles-1366.png) _(1366×768 barre de défilement classique (15 px))_

### clavier (1)

- **clavier** — `/spectacles/hamlet-froid` — a « Recevoir le dossier » — le focus arrive sur un élément caché _(1366×768)_

### section sans effet au défilement (1)

- **section sans effet au défilement** — `/spectacles` — section#debut.liste-tete.conteneur — aucun élément data-effet (bibliothèque : data-anime="lignes|mots|lettres|cascade|rideau", data-fx ; ou effet du projet marqué data-effet) _(1366×768 normal, 390×844 normal)_

## À regarder

### « à compléter » visible (2)

- **« à compléter » visible** — `contact.html` — 1 fois hors du pied de page : remplacer par une phrase vraie qui oriente le visiteur (« Tarifs selon la saison, donnés à la réservation ») ou retirer l'élément, et le noter dans la fiche du README (sauf sens propre : « dossier à compléter »)
- **« à compléter » visible** — `stages.html` — 1 fois hors du pied de page : remplacer par une phrase vraie qui oriente le visiteur (« Tarifs selon la saison, donnés à la réservation ») ou retirer l'élément, et le noter dans la fiche du README (sauf sens propre : « dossier à compléter »)

### grille : effet signature qui ne se manipule pas (point 1) (1)

- **grille : effet signature qui ne se manipule pas (point 1)** — `/` — aucun élément data-grille="manipuler" sur l’accueil : objet à attraper, faire tourner ou glisser (module objet-a-faire-tourner, lumiere-au-pointeur…)

### grille : rien ne relie les sections (point 4) (1)

- **grille : rien ne relie les sections (point 4)** — sur aucune page : élément du métier qui relie les sections et les pages (fil dans la marge, objet unique qui change, lumière qui passe, carte, folio, frise), marqué data-grille="fil"

### grille : aucun titre ne fait l’événement (point 5) (1)

- **grille : aucun titre ne fait l’événement (point 5)** — sur aucune page : titre fabriqué par le métier, axe de police animé ou titre joué avec l’image (modules axes-au-defilement, titre-cousu, texte-grave-en-direct), marqué data-grille="typo"

### grille : action principale sans retour physique (point 7) (1)

- **grille : action principale sans retour physique (point 7)** — ajout au panier, réservation, envoi ou filtre : quelque chose de l’objet part, se pose ou se transforme (module envol-vers-le-panier, tampon « reçu »), marqué data-grille="retour"

### grille : objet d’ouverture hors du premier écran (1)

- **grille : objet d’ouverture hors du premier écran** — `/spectacles` — 358 × 54 px visibles : l’intro et le voile s’ouvrent depuis le centre de l’écran à cette taille _(390×844)_

### texte de contenu sous 13 px (ordinateur) (3)

- **texte de contenu sous 13 px (ordinateur)** — `/spectacles` — div.suspendu > a.carte-lien > figure.media.carte-media > figcaption.mention-ia « Illustration générée » — 12.0 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1366×768 normal)_
- **texte de contenu sous 13 px (ordinateur)** — `/spectacles/hamlet-froid` — section#debut > figure.media.fiche-tete-media > figcaption.mention-ia « Illustration générée » — 12.0 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1366×768 normal)_
- **texte de contenu sous 13 px (ordinateur)** — `/spectacles/hamlet-froid` — section#suivant > a.suivant-lien > figure.media.suivant-media > figcaption.mention-ia « Illustration générée » — 12.0 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1366×768 normal)_

### section sans visuel (9)

- **section sans visuel** — `/spectacles` — section#debut « LE RÉPERTOIRE Du ballon de Mr Fragile au roi de Th » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(1366×768 normal, 390×844 normal, 390×844 sansWebgl, 844×390 normal, 390×844 sansJs, 320×568 sansJs)_
- **section sans visuel** — `/spectacles/hamlet-froid` — section#spectacle « Deux croque-morts, un cercueil, et le spectre qui  » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(390×844 normal, 1366×768 normal, 390×844 sansWebgl, 844×390 normal, 390×844 sansJs, 320×568 sansJs)_
- **section sans visuel** — `/spectacles/hamlet-froid` — section#equipe « Distribution et équipe Jeu Franck Delatour, Jean-M » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(390×844 normal, 1366×768 normal, 390×844 sansWebgl, 844×390 normal, 390×844 sansJs, 320×568 sansJs)_
- **section sans visuel** — `/spectacles/hamlet-froid` — section#presse « DANS LA PRESSE « C'est un petit bijou… finalement  » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(390×844 normal, 1366×768 normal, 390×844 sansWebgl, 844×390 normal, 390×844 sansJs, 320×568 sansJs)_
- **section sans visuel** — `/spectacles/salza` — section#spectacle « Des souffles, des roches et des créatures au bord  » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(390×844 normal, 844×390 normal, 1366×768 normal, 390×844 sansWebgl, 390×844 sansJs, 320×568 sansJs)_
- **section sans visuel** — `/spectacles/salza` — section#equipe « Distribution et équipe Conception et interprétatio » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(390×844 normal, 844×390 normal, 1366×768 normal, 390×844 sansWebgl, 390×844 sansJs, 320×568 sansJs)_
- **section sans visuel** — `/stages` — section#pour-qui « Pour qui Comédiens professionnels Intervenants péd » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(390×844 normal, 1366×768 normal, 844×390 normal, 390×844 sansWebgl, 390×844 sansJs, 320×568 sansJs)_
- **section sans visuel** — `/stages` — section#axes « Ce qu'on travaille Apprivoiser la marionnette La t » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(390×844 normal, 1366×768 normal, 844×390 normal, 390×844 sansWebgl, 390×844 sansJs, 320×568 sansJs)_
- **section sans visuel** — `/stages` — section#prevenu « Être prévenu du prochain stage Les dates, la durée » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(390×844 normal, 1366×768 normal, 844×390 normal, 390×844 sansWebgl, 390×844 sansJs, 320×568 sansJs)_

### retour avant : changement brusque (1)

- **retour avant : changement brusque** — `/spectacles` — à 60 ms (différence 20 %) (films/retour-avant-1366.png) _(1366×768 retour avant)_

### rechargement au milieu de la page (3)

- **rechargement au milieu de la page** — `/compagnie` — écran différent à la même position après rechargement (5.1 %), voir comparaisons/rechargement-compagnie-*.png _(1366×768)_
- **rechargement au milieu de la page** — `/contact` — écran différent à la même position après rechargement (10.1 %), voir comparaisons/rechargement-contact-*.png _(1366×768)_
- **rechargement au milieu de la page** — `/spectacles/salza` — écran différent à la même position après rechargement (6.8 %), voir comparaisons/rechargement-spectacles-salza-*.png _(1366×768)_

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
- Journal v1 : 4 étape(s) notée(s), 49 min de travail pour 75 min de budget, 11 min d’attente de l’utilisateur.
- Journal : « aperçu de l'accueil en films » 10 min pour 5 prévues.
- Audit rapide : étapes lourdes sur /compagnie, /contact, /spectacles, /spectacles/hamlet-froid, /spectacles/salza, /stages.
- Accessibilité : axe-core 4.12.1 en plus des contrôles intégrés.
- Balayage des largeurs : non fait en audit rapide.
- Ouverture /compagnie (1366×768) : 2446 ms depuis le premier octet
- Ouverture /contact (1366×768) : 2554 ms depuis le premier octet
- Ouverture /spectacles (1366×768) : 2426 ms depuis le premier octet
- Ouverture /spectacles/hamlet-froid (1366×768) : 2475 ms depuis le premier octet
- film de l'ouverture /spectacles/hamlet-froid 1366×768 : réussi à la tentative 2 (avant : cdpSession.send: Protocol error (Page.startScreencast): Not attached to an active page)
- Ouverture /spectacles/salza (1366×768) : 2480 ms depuis le premier octet
- film de l'ouverture /spectacles/salza 1366×768 : réussi à la tentative 2 (avant : cdpSession.send: Protocol error (Page.startScreencast): Not attached to an active page)
- Ouverture /stages (1366×768) : 2537 ms depuis le premier octet
- Ouverture /compagnie (390×844) : 2423 ms depuis le premier octet
- Ouverture /contact (390×844) : 2543 ms depuis le premier octet
- Ouverture /spectacles (390×844) : 2450 ms depuis le premier octet
- Ouverture /spectacles/hamlet-froid (390×844) : 2473 ms depuis le premier octet
- Ouverture /spectacles/salza (390×844) : 2479 ms depuis le premier octet
- Ouverture /stages (390×844) : 2523 ms depuis le premier octet
- bords de l’écran /spectacles 1366×768 : réussi à la tentative 2 (avant : cdpSession.send: Protocol error (Page.startScreencast): Not attached to an active page)
- bords de l’écran /spectacles/hamlet-froid 1366×768 : réussi à la tentative 2 (avant : cdpSession.send: Protocol error (Page.startScreencast): Not attached to an active page)
- Bords de l’écran : 481 images d’intro, 9 de voile et 135 de menu jugées (panneau immobile couvrant tout l’écran), barre de défilement classique de 15 px.
- Aucun parcours propre au projet (_audit/parcours.mjs) : filtres, calculateurs, panier, réservation, fenêtres testés seulement par les contrôles généraux.
- Tient dans l'écran /compagnie : aucune section épinglée ou plein écran.
- Tient dans l'écran /contact : aucune section épinglée ou plein écran.
- Tient dans l'écran /spectacles : aucune section épinglée ou plein écran.
- Tient dans l'écran /spectacles/hamlet-froid : aucune section épinglée ou plein écran.
- Tient dans l'écran /spectacles/salza : aucune section épinglée ou plein écran.
- Tient dans l'écran /stages : aucune section épinglée ou plein écran.
- Fluidité /compagnie 1366×768 (molette) : 0 % d'images lentes sur 264, tâche la plus longue 0 ms
- Fluidité /contact 1366×768 (molette) : 0 % d'images lentes sur 166, tâche la plus longue 0 ms
- Fluidité /spectacles 1366×768 (molette) : 0 % d'images lentes sur 420, tâche la plus longue 0 ms
- Fluidité /spectacles/hamlet-froid 1366×768 (molette) : 0 % d'images lentes sur 234, tâche la plus longue 0 ms
- Fluidité /spectacles/salza 1366×768 (molette) : 0 % d'images lentes sur 279, tâche la plus longue 0 ms
- Fluidité /stages 1366×768 (molette) : 0 % d'images lentes sur 226, tâche la plus longue 0 ms
- Fluidité /compagnie 390×844 (doigt) : 0 % d'images lentes sur 1338, tâche la plus longue 0 ms
- Fluidité /contact 390×844 (doigt) : 0 % d'images lentes sur 1349, tâche la plus longue 0 ms
- Fluidité /spectacles 390×844 (doigt) : 0 % d'images lentes sur 1342, tâche la plus longue 0 ms
- Fluidité /spectacles/hamlet-froid 390×844 (doigt) : 0 % d'images lentes sur 1359, tâche la plus longue 0 ms
- Fluidité /spectacles/salza 390×844 (doigt) : 0 % d'images lentes sur 1348, tâche la plus longue 0 ms
- Fluidité /stages 390×844 (doigt) : 0 % d'images lentes sur 1344, tâche la plus longue 0 ms
- Vitesse /compagnie : 0.23 s de calcul au chargement (téléphone ralenti).
- Vitesse /contact : 0.20 s de calcul au chargement (téléphone ralenti).
- Vitesse /spectacles : 0.33 s de calcul au chargement (téléphone ralenti).
- Vitesse /spectacles/hamlet-froid : 0.18 s de calcul au chargement (téléphone ralenti).
- Vitesse /spectacles/salza : 0.21 s de calcul au chargement (téléphone ralenti).
- Vitesse /stages : 0.21 s de calcul au chargement (téléphone ralenti).

## Fichiers

- Captures : `captures/` (téléphone, tablette, ordinateur, écran par écran)
- Films : `films/` (planches contact de l’ouverture, des transitions, des retours, des ancres et des épinglages ; ⚠ = image signalée)
- Comparaisons : `comparaisons/`
- Détail complet : `rapport.json`


## Relancer seulement ce qui a échoué

Après correction, si elle ne touche que ces pages (sinon, relancer l’audit standard en entier) :

```
node _audit/audit.mjs --rapide --seulement=fichiers,mesures,bords,parcours,mouvement
```
