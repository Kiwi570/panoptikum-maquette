# Rapport d’audit

Projet : `panoptikum-maquette` · 01/12/2026 18:06:20 · 26 min · 14 page(s) · audit standard

## Résumé

- Statut : **39 échec(s)**
- Passe : `20261201-164009-standard` · version ?v=1
- Échecs : **39**
- À regarder : **50**
- Non lancé : **1**
- Contrôles passés : vercel.json (1), .vercelignore (1), robots.txt (1), numéro de version (1), langues (1), grille wouahou (4), mesures (154), balayage (13), films d’ouverture (12), films de transition (12), bords de l’écran (7), intro accélérable et passable (7), menu (1), clavier (14), liens et boutons (14), liens profonds (16), liens vers la page en cours (13), changements de hauteur (6), tient dans l’écran (5), fluidité (12), défilement selon l’appareil (5), mouvement (12), effets du plan (4), souris immobile (11), vitesse (13), captures (1)

## Grille wouahou

| Point | État | Détail |
|---|---|---|
| 1. L’effet signature se manipule | ✗ absent | aucun data-grille="manipuler" sur l’accueil |
| 2. L’intro devient la page | ✓ présent | objet d’ouverture sur 13 page(s), versObjet dans l’intro |
| 3. La transition reprend le motif | ✓ présent | voile en rideau |
| 4. Quelque chose relie les sections et les pages | ✓ présent | sur les 13 page(s) |
| 5. Un titre fait l’événement sur chaque page | ⚠ à regarder | présent sur /, /spectacles/blauwkus, /spectacles/gdogd, /spectacles/hamlet-froid, /spectacles/mr-fragile, /spectacles/munchausen, /spectacles/salza, /spectacles/the-king, /spectacles/une-nuit-sans-sommeil, /spectacles ; absent sur /compagnie, /contact, /stages |
| 6. La scène est un geste du métier | · sans objet | aucune scène épinglée marquée ni galerie générique |
| 7. L’action principale a un retour physique | ✗ absent | sur aucune page |

Le script vérifie les marques (`data-grille`, `data-iris-centre`, forme du voile, `versObjet`) ; la force et la justesse de chaque point se jugent sur les captures et les films.

## Passes de cette version (?v=1)

Chaque passe garde son rapport dans `_audit/passes/` : une relance ciblée ne fait pas disparaître la preuve d’une passe plus large.

| Passe | Niveau | Pages | Étapes | Échecs | À regarder | Non lancé | Statut |
|---|---|---|---|---:|---:|---:|---|
| 20261201-161937-rapide-cible | rapide | /spectacles,/spectacles/salza,/spectacles/hamlet-froid,/compagnie,/stages,/contact | toutes | 73 | 23 | 1 | échecs |
| **20261201-164009-standard** (celle-ci) | standard | toutes | toutes | 39 | 50 | 1 | échecs |

## Échecs

### premier écran : information clé hors de l’écran (3)

- **premier écran : information clé hors de l’écran** — `/` — section#debut > div.hero-contenu > div.hero-actions:nth-of-type(2) > p.hero-info « 9 spectacles au répertoire » _(390×844 sansJs, 1366×768 sansJs, 320×568 sansJs)_
- **premier écran : information clé hors de l’écran** — `/spectacles/munchausen` — section#debut > div.fiche-tete-texte > dl.fiche-reperes « PUBLIC Public : nous consulter DURÉE Sur demande » _(320×568 sansJs)_
- **premier écran : information clé hors de l’écran** — `/spectacles/une-nuit-sans-sommeil` — section#debut > div.fiche-tete-texte > dl.fiche-reperes « PUBLIC Public : nous consulter DURÉE Sur demande » _(320×568 sansJs)_

### premier écran : bouton principal hors de l’écran (9)

- **premier écran : bouton principal hors de l’écran** — `/` — section#debut > div.hero-contenu > div.hero-actions:nth-of-type(2) > a.bouton:nth-of-type(1) « Voir le répertoire » _(1366×768 sansJs)_
- **premier écran : bouton principal hors de l’écran** — `/spectacles/blauwkus` — section#debut > div.fiche-tete-texte > p.fiche-actions:nth-of-type(3) > a.bouton « Programmer Blauwkus » _(1366×768 sansJs)_
- **premier écran : bouton principal hors de l’écran** — `/spectacles/gdogd` — section#debut > div.fiche-tete-texte > p.fiche-actions:nth-of-type(3) > a.bouton « Programmer GDOGD » _(1366×768 sansJs)_
- **premier écran : bouton principal hors de l’écran** — `/spectacles/hamlet-froid` — section#debut > div.fiche-tete-texte > p.fiche-actions:nth-of-type(3) > a.bouton « Programmer Hamlet Froid » _(1366×768 sansJs)_
- **premier écran : bouton principal hors de l’écran** — `/spectacles/mr-fragile` — section#debut > div.fiche-tete-texte > p.fiche-actions:nth-of-type(3) > a.bouton « Programmer Mr Fragile » _(320×568 normal, 844×390 normal, 1366×768 sansJs, 320×568 sansJs)_
- **premier écran : bouton principal hors de l’écran** — `/spectacles/munchausen` — section#debut > div.fiche-tete-texte > p.fiche-actions:nth-of-type(3) > a.bouton « Programmer Ainsi parla Münchausen » _(320×568 normal, 844×390 normal, 1366×768 sansJs, 320×568 sansJs)_
- **premier écran : bouton principal hors de l’écran** — `/spectacles/salza` — section#debut > div.fiche-tete-texte > p.fiche-actions:nth-of-type(3) > a.bouton « Programmer SALZA » _(1366×768 sansJs)_
- **premier écran : bouton principal hors de l’écran** — `/spectacles/the-king` — section#debut > div.fiche-tete-texte > p.fiche-actions:nth-of-type(3) > a.bouton « Programmer The King » _(320×568 normal, 844×390 normal, 1366×768 sansJs, 320×568 sansJs)_
- **premier écran : bouton principal hors de l’écran** — `/spectacles/une-nuit-sans-sommeil` — section#debut > div.fiche-tete-texte > p.fiche-actions:nth-of-type(3) > a.bouton « Programmer Une nuit sans sommeil » _(320×568 normal, 844×390 normal, 1366×768 sansJs, 320×568 sansJs)_

### textes qui se chevauchent (21)

- **textes qui se chevauchent** — `/compagnie` — div.conteneur.compagnie-tete-texte > h1.titre-geant > span.ligne-masque > span.hero-ligne « LA COMPAGNIE » — avec section#debut > div.conteneur.compagnie-tete-texte > p.chapo:nth-of-type(1) « Panoptikum Puppets & Theatre est née à Bruxelles e » _(1920×1080 normal)_
- **textes qui se chevauchent** — `/compagnie` — div.collab-grille:nth-of-type(2) > div.collab-pendus > article.collab.suspendu:nth-of-type(2) > h3 « Radio Michel » — avec div.collab-grille:nth-of-type(2) > div.collab-pendus > article.collab.suspendu:nth-of-type(2) > p « Avec Viktor French. Regard extérieur : Jean-Michel » _(1920×1080 normal)_
- **textes qui se chevauchent** — `/contact` — section#debut > div.contact-tete-texte:nth-of-type(1) > p.surtitre:nth-of-type(1) « DIFFUSION » — avec div.contact-tete-texte:nth-of-type(1) > h1.titre-geant.contact-titre > span.ligne-masque > span.hero-ligne « PROGRAMMER UN SPECTACLE » _(1920×1080 normal)_
- **textes qui se chevauchent** — `/spectacles/blauwkus` — div.suspendu.fiche-titre-pendu > h1.titre-geant.fiche-titre > span.ligne-masque > span.hero-ligne « BLAUWKUS » — avec div.fiche-tete-texte > dl.fiche-reperes > div:nth-of-type(1) > dt « PUBLIC » _(320×568 normal)_
- **textes qui se chevauchent** — `/spectacles/blauwkus` — div.suspendu.fiche-titre-pendu > h1.titre-geant.fiche-titre > span.ligne-masque > span.hero-ligne « BLAUWKUS » — avec div.fiche-tete-texte > dl.fiche-reperes > div:nth-of-type(2) > dt « DURÉE » _(320×568 normal)_
- **textes qui se chevauchent** — `/spectacles/blauwkus` — section#debut > div.fiche-tete-texte > p.surtitre:nth-of-type(1) > a.fil-ariane « TOUS LES SPECTACLES » — avec div.suspendu.fiche-titre-pendu > h1.titre-geant.fiche-titre > span.ligne-masque > span.hero-ligne « BLAUWKUS » _(1920×1080 normal)_
- **textes qui se chevauchent** — `/spectacles/gdogd` — div.suspendu.fiche-titre-pendu > h1.titre-geant.fiche-titre > span.ligne-masque > span.hero-ligne « GDOGD » — avec div.fiche-tete-texte > dl.fiche-reperes > div:nth-of-type(1) > dt « PUBLIC » _(320×568 normal)_
- **textes qui se chevauchent** — `/spectacles/gdogd` — section#debut > div.fiche-tete-texte > p.surtitre:nth-of-type(1) > a.fil-ariane « TOUS LES SPECTACLES » — avec div.suspendu.fiche-titre-pendu > h1.titre-geant.fiche-titre > span.ligne-masque > span.hero-ligne « GDOGD » _(1920×1080 normal)_
- **textes qui se chevauchent** — `/spectacles/hamlet-froid` — div.suspendu.fiche-titre-pendu > h1.titre-geant.fiche-titre > span.ligne-masque > span.hero-ligne « HAMLET FROID » — avec div.fiche-tete-texte > dl.fiche-reperes > div:nth-of-type(1) > dt « PUBLIC » _(320×568 normal)_
- **textes qui se chevauchent** — `/spectacles/hamlet-froid` — div.suspendu.fiche-titre-pendu > h1.titre-geant.fiche-titre > span.ligne-masque > span.hero-ligne « HAMLET FROID » — avec div.fiche-tete-texte > dl.fiche-reperes > div:nth-of-type(2) > dt « DURÉE » _(320×568 normal)_
- **textes qui se chevauchent** — `/spectacles/hamlet-froid` — section#debut > div.fiche-tete-texte > p.surtitre:nth-of-type(1) > a.fil-ariane « TOUS LES SPECTACLES » — avec div.suspendu.fiche-titre-pendu > h1.titre-geant.fiche-titre > span.ligne-masque > span.hero-ligne « HAMLET FROID » _(1920×1080 normal)_
- **textes qui se chevauchent** — `/spectacles/mr-fragile` — div.suspendu.fiche-titre-pendu > h1.titre-geant.fiche-titre > span.ligne-masque > span.hero-ligne « MR FRAGILE » — avec div.fiche-tete-texte > dl.fiche-reperes > div:nth-of-type(1) > dt « PUBLIC » _(320×568 normal)_
- **textes qui se chevauchent** — `/spectacles/mr-fragile` — section#debut > div.fiche-tete-texte > p.surtitre:nth-of-type(1) > a.fil-ariane « TOUS LES SPECTACLES » — avec div.suspendu.fiche-titre-pendu > h1.titre-geant.fiche-titre > span.ligne-masque > span.hero-ligne « MR FRAGILE » _(1920×1080 normal)_
- **textes qui se chevauchent** — `/spectacles/munchausen` — div.suspendu.fiche-titre-pendu > h1.titre-geant.fiche-titre > span.ligne-masque > span.hero-ligne « AINSI PARLA MÜNCHAUSEN » — avec div.fiche-tete-texte > dl.fiche-reperes > div:nth-of-type(1) > dt « PUBLIC » _(320×568 normal)_
- **textes qui se chevauchent** — `/spectacles/salza` — div.suspendu.fiche-titre-pendu > h1.titre-geant.fiche-titre > span.ligne-masque > span.hero-ligne « SALZA » — avec div.fiche-tete-texte > dl.fiche-reperes > div:nth-of-type(1) > dt « PUBLIC » _(320×568 normal)_
- **textes qui se chevauchent** — `/spectacles/salza` — section#debut > div.fiche-tete-texte > p.surtitre:nth-of-type(1) > a.fil-ariane « TOUS LES SPECTACLES » — avec div.suspendu.fiche-titre-pendu > h1.titre-geant.fiche-titre > span.ligne-masque > span.hero-ligne « SALZA » _(1920×1080 normal)_
- **textes qui se chevauchent** — `/spectacles/the-king` — div.suspendu.fiche-titre-pendu > h1.titre-geant.fiche-titre > span.ligne-masque > span.hero-ligne « THE KING » — avec div.fiche-tete-texte > dl.fiche-reperes > div:nth-of-type(1) > dt « PUBLIC » _(320×568 normal)_
- **textes qui se chevauchent** — `/spectacles/the-king` — section#debut > div.fiche-tete-texte > p.surtitre:nth-of-type(1) > a.fil-ariane « TOUS LES SPECTACLES » — avec div.suspendu.fiche-titre-pendu > h1.titre-geant.fiche-titre > span.ligne-masque > span.hero-ligne « THE KING » _(1920×1080 normal)_
- **textes qui se chevauchent** — `/spectacles/une-nuit-sans-sommeil` — div.suspendu.fiche-titre-pendu > h1.titre-geant.fiche-titre > span.ligne-masque > span.hero-ligne « UNE NUIT SANS SOMMEIL » — avec div.fiche-tete-texte > dl.fiche-reperes > div:nth-of-type(1) > dt « PUBLIC » _(320×568 normal)_
- **textes qui se chevauchent** — `/spectacles/une-nuit-sans-sommeil` — section#debut > div.fiche-tete-texte > p.surtitre:nth-of-type(1) > a.fil-ariane « TOUS LES SPECTACLES » — avec div.suspendu.fiche-titre-pendu > h1.titre-geant.fiche-titre > span.ligne-masque > span.hero-ligne « UNE NUIT SANS SOMMEIL » _(1920×1080 normal)_
- **textes qui se chevauchent** — `/stages` — section#debut > div.scinde-texte > p.surtitre:nth-of-type(1) « STAGE » — avec div.scinde-texte > h1.titre-geant.scinde-titre > span.ligne-masque:nth-of-type(1) > span.hero-ligne « L'ACTEUR ET LA » _(1920×1080 normal)_

### photo faible affichée en grand (3)

- **photo faible affichée en grand** — `/spectacles/mr-fragile` — div.fiche-mosaique.fiche-mosaique--4 > figure.media.mosaique-2:nth-of-type(2) > picture > img « Mr Fragile : les deux marionnettistes donnent vie  » — fragile-duo (4/5, faible, 36 % de l'écran) : en vignette, ou une meilleure image _(390×844 normal)_
- **photo faible affichée en grand** — `/spectacles/mr-fragile` — div.fiche-mosaique.fiche-mosaique--4 > figure.media.mosaique-2:nth-of-type(2) > picture > img « Mr Fragile : les deux marionnettistes donnent vie  » — fragile-duo (4/5, faible, 30 % de l'écran) : en vignette, ou une meilleure image _(1366×768 normal)_
- **photo faible affichée en grand** — `/spectacles/une-nuit-sans-sommeil` — div.fiche-mosaique.fiche-mosaique--1 > figure.media.mosaique-1 > picture > img « Une nuit sans sommeil : deux mains projetées en om » — nuit-mains (3/5, faible, 48 % de l'écran) : en vignette, ou une meilleure image _(1366×768 normal)_

### débordement horizontal (2)

- **débordement horizontal** — `/contact` — page large de 373 px — largeurs : 320, 360, 800 px _(balayage 320–1920 normal)_
- **débordement horizontal** — `/stages` — page large de 378 px — largeurs : 320, 360 px _(balayage 320–1920 normal)_

### clavier (1)

- **clavier** — `/spectacles/hamlet-froid` — a « Recevoir le dossier » — le focus arrive sur un élément caché _(1366×768)_

## À regarder

### « à compléter » visible (2)

- **« à compléter » visible** — `contact.html` — 1 fois hors du pied de page : remplacer par une phrase vraie qui oriente le visiteur (« Tarifs selon la saison, donnés à la réservation ») ou retirer l'élément, et le noter dans la fiche du README (sauf sens propre : « dossier à compléter »)
- **« à compléter » visible** — `stages.html` — 1 fois hors du pied de page : remplacer par une phrase vraie qui oriente le visiteur (« Tarifs selon la saison, donnés à la réservation ») ou retirer l'élément, et le noter dans la fiche du README (sauf sens propre : « dossier à compléter »)

### grille : effet signature qui ne se manipule pas (point 1) (1)

- **grille : effet signature qui ne se manipule pas (point 1)** — `/` — aucun élément data-grille="manipuler" sur l’accueil : objet à attraper, faire tourner ou glisser (module objet-a-faire-tourner, lumiere-au-pointeur…)

### grille : aucun titre ne fait l’événement (point 5) (3)

- **grille : aucun titre ne fait l’événement (point 5)** — `/compagnie` — absent de cette page : titre fabriqué par le métier, axe de police animé ou titre joué avec l’image (modules axes-au-defilement, titre-cousu, texte-grave-en-direct), marqué data-grille="typo"
- **grille : aucun titre ne fait l’événement (point 5)** — `/contact` — absent de cette page : titre fabriqué par le métier, axe de police animé ou titre joué avec l’image (modules axes-au-defilement, titre-cousu, texte-grave-en-direct), marqué data-grille="typo"
- **grille : aucun titre ne fait l’événement (point 5)** — `/stages` — absent de cette page : titre fabriqué par le métier, axe de police animé ou titre joué avec l’image (modules axes-au-defilement, titre-cousu, texte-grave-en-direct), marqué data-grille="typo"

### grille : action principale sans retour physique (point 7) (1)

- **grille : action principale sans retour physique (point 7)** — ajout au panier, réservation, envoi ou filtre : quelque chose de l’objet part, se pose ou se transforme (module envol-vers-le-panier, tampon « reçu »), marqué data-grille="retour"

### grille : objet d’ouverture hors du premier écran (2)

- **grille : objet d’ouverture hors du premier écran** — `/` — 297 × 35 px visibles : l’intro et le voile s’ouvrent depuis le centre de l’écran à cette taille _(390×844)_
- **grille : objet d’ouverture hors du premier écran** — `/spectacles` — 277 × 54 px visibles : l’intro et le voile s’ouvrent depuis le centre de l’écran à cette taille _(390×844)_

### section sans visuel (27)

- **section sans visuel** — `/` — main#contenu > section.mots:nth-of-type(3) « Le ton de la compagnie GRINÇANT · DÉCALÉ · GROTESQ » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(390×844 normal, 320×568 normal, 390×844 sansWebgl)_
- **section sans visuel** — `/spectacles` — section#debut « LE RÉPERTOIRE Du ballon de Mr Fragile au roi de Th » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(768×1024 normal, 390×844 normal, 320×568 normal, 844×390 normal, 390×844 sansJs, 1366×768 normal, +5)_
- **section sans visuel** — `/spectacles/blauwkus` — section#spectacle « En sept tableaux, ce qui nous anime. LE SPECTACLE  » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(320×568 normal, 390×844 normal, 768×1024 normal, 844×390 normal, 390×844 sansJs, 1366×768 normal, +5)_
- **section sans visuel** — `/spectacles/blauwkus` — section#equipe « Distribution et équipe Interprétation Alexandra Ge » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(320×568 normal, 390×844 normal, 768×1024 normal, 844×390 normal, 390×844 sansJs, 1366×768 normal, +5)_
- **section sans visuel** — `/spectacles/blauwkus` — section#dates « Dates jouées Toutes passées. Pour une prochaine da » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(320×568 normal, 390×844 normal, 768×1024 normal, 844×390 normal, 390×844 sansJs, 1366×768 normal, +5)_
- **section sans visuel** — `/spectacles/gdogd` — section#spectacle « Le dernier chien au monde, son maître, et une cons » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(390×844 normal, 320×568 normal, 768×1024 normal, 844×390 normal, 390×844 sansJs, 1366×768 normal, +5)_
- **section sans visuel** — `/spectacles/gdogd` — section#equipe « Distribution et équipe Texte Jean-Michel Distexhe  » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(390×844 normal, 320×568 normal, 768×1024 normal, 844×390 normal, 390×844 sansJs, 1366×768 normal, +5)_
- **section sans visuel** — `/spectacles/gdogd` — section#dates « Dates jouées Toutes passées. Pour une prochaine da » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(390×844 normal, 320×568 normal, 768×1024 normal, 844×390 normal, 390×844 sansJs, 1366×768 normal, +5)_
- **section sans visuel** — `/spectacles/hamlet-froid` — section#spectacle « Deux croque-morts, un cercueil, et le spectre qui  » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(390×844 normal, 320×568 normal, 768×1024 normal, 844×390 normal, 390×844 sansJs, 1366×768 normal, +5)_
- **section sans visuel** — `/spectacles/hamlet-froid` — section#equipe « Distribution et équipe Jeu Franck Delatour, Jean-M » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(390×844 normal, 320×568 normal, 768×1024 normal, 844×390 normal, 390×844 sansJs, 1366×768 normal, +5)_
- **section sans visuel** — `/spectacles/hamlet-froid` — section#presse « DANS LA PRESSE « C'est un petit bijou… finalement  » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(390×844 normal, 320×568 normal, 768×1024 normal, 844×390 normal, 390×844 sansJs, 1366×768 normal, +5)_
- **section sans visuel** — `/spectacles/mr-fragile` — section#spectacle « Un ballon gonflé à bloc, coloré et très vulnérable » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(390×844 normal, 768×1024 normal, 320×568 normal, 844×390 normal, 390×844 sansJs, 1366×768 normal, +5)_
- **section sans visuel** — `/spectacles/mr-fragile` — section#equipe « Distribution et équipe Mise en scène Collective Id » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(390×844 normal, 768×1024 normal, 320×568 normal, 844×390 normal, 390×844 sansJs, 1366×768 normal, +5)_
- **section sans visuel** — `/spectacles/munchausen` — section#spectacle « Le baron, Nietzsche et la Mort, dans un cabaret. L » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(320×568 normal, 390×844 normal, 768×1024 normal, 844×390 normal, 390×844 sansJs, 1366×768 normal, +5)_
- **section sans visuel** — `/spectacles/munchausen` — section#equipe « Distribution et équipe Jeu Franck Delatour, Perrin » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(320×568 normal, 390×844 normal, 768×1024 normal, 844×390 normal, 390×844 sansJs, 1366×768 normal, +5)_
- **section sans visuel** — `/spectacles/munchausen` — section#dates « Dates jouées Toutes passées. Pour une prochaine da » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(320×568 normal, 390×844 normal, 768×1024 normal, 844×390 normal, 390×844 sansJs, 1366×768 normal, +5)_
- **section sans visuel** — `/spectacles/salza` — section#spectacle « Des souffles, des roches et des créatures au bord  » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(390×844 normal, 320×568 normal, 768×1024 normal, 844×390 normal, 390×844 sansJs, 1366×768 normal, +5)_
- **section sans visuel** — `/spectacles/salza` — section#equipe « Distribution et équipe Conception et interprétatio » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(390×844 normal, 320×568 normal, 768×1024 normal, 844×390 normal, 390×844 sansJs, 1366×768 normal, +5)_
- **section sans visuel** — `/spectacles/the-king` — section#spectacle « Seul en scène ? Mon œil ! LE SPECTACLE Thriller hi » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(390×844 normal, 768×1024 normal, 320×568 normal, 844×390 normal, 390×844 sansJs, 1366×768 normal, +5)_
- **section sans visuel** — `/spectacles/the-king` — section#equipe « Distribution et équipe Écriture et jeu Jean-Michel » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(390×844 normal, 768×1024 normal, 320×568 normal, 844×390 normal, 390×844 sansJs, 1366×768 normal, +5)_
- **section sans visuel** — `/spectacles/the-king` — section#presse « DANS LA PRESSE ★★★ « Captivante performance que ce » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(390×844 normal, 768×1024 normal, 320×568 normal, 844×390 normal, 390×844 sansJs, 1366×768 normal, +5)_
- **section sans visuel** — `/spectacles/une-nuit-sans-sommeil` — section#spectacle « Du « cinéma réduit » plutôt que du cinéma élargi.  » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(320×568 normal, 390×844 normal, 768×1024 normal, 844×390 normal, 390×844 sansJs, 1366×768 normal, +5)_
- **section sans visuel** — `/spectacles/une-nuit-sans-sommeil` — section#equipe « Distribution et équipe Conception et projections L » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(320×568 normal, 390×844 normal, 768×1024 normal, 844×390 normal, 390×844 sansJs, 1366×768 normal, +5)_
- **section sans visuel** — `/spectacles/une-nuit-sans-sommeil` — section#dates « Dates jouées Aucune date publiée pour l'instant. » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(320×568 normal, 390×844 normal, 768×1024 normal, 844×390 normal, 390×844 sansJs, 1366×768 normal, +5)_
- **section sans visuel** — `/stages` — section#pour-qui « Pour qui Comédiens professionnels Intervenants péd » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(390×844 normal, 320×568 normal, 768×1024 normal, 844×390 normal, 390×844 sansJs, 1366×768 normal, +5)_
- … et 2 autres (rapport.json)

### texte de contenu sous 13 px (ordinateur) (7)

- **texte de contenu sous 13 px (ordinateur)** — `/` — div.suspendu > a.carte-lien > figure.media.carte-media > figcaption.mention-ia « Illustration générée » — 12.0 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1366×768 normal, 1920×1080 normal, 1366×768 sansJs, 1366×768 sansWebgl)_
- **texte de contenu sous 13 px (ordinateur)** — `/404` — section#debut > figure.media.introuvable-media > figcaption.mention-ia « Illustration générée » — 12.0 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1366×768 normal, 1366×768 sansJs, 1920×1080 normal, 1366×768 sansWebgl)_
- **texte de contenu sous 13 px (ordinateur)** — `/spectacles` — div.suspendu > a.carte-lien > figure.media.carte-media > figcaption.mention-ia « Illustration générée » — 12.0 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1366×768 normal, 1920×1080 normal, 1366×768 sansJs, 1366×768 sansWebgl)_
- **texte de contenu sous 13 px (ordinateur)** — `/spectacles/hamlet-froid` — section#debut > figure.media.fiche-tete-media > figcaption.mention-ia « Illustration générée » — 12.0 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1366×768 normal, 1920×1080 normal, 1366×768 sansJs, 1366×768 sansWebgl)_
- **texte de contenu sous 13 px (ordinateur)** — `/spectacles/hamlet-froid` — section#suivant > a.suivant-lien > figure.media.suivant-media > figcaption.mention-ia « Illustration générée » — 12.0 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1366×768 normal, 1920×1080 normal, 1366×768 sansJs, 1366×768 sansWebgl)_
- **texte de contenu sous 13 px (ordinateur)** — `/spectacles/munchausen` — section#suivant > a.suivant-lien > figure.media.suivant-media > figcaption.mention-ia « Illustration générée » — 12.0 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1366×768 normal, 1920×1080 normal, 1366×768 sansJs, 1366×768 sansWebgl)_
- **texte de contenu sous 13 px (ordinateur)** — `/spectacles/une-nuit-sans-sommeil` — section#debut > figure.media.fiche-tete-media > figcaption.mention-ia « Illustration générée » — 12.0 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1366×768 normal, 1920×1080 normal, 1366×768 sansJs, 1366×768 sansWebgl)_

### photo moyenne affichée en très grand (2)

- **photo moyenne affichée en très grand** — `/spectacles/gdogd` — div.fiche-mosaique.fiche-mosaique--2 > figure.media.mosaique-1:nth-of-type(1) > picture > img « GDOGD : une marionnette en costume et le comédien, » — gdogd-duo (3/5, 48 % de l'écran) : une image notée 4 ou 5 à cette taille _(1366×768 normal)_
- **photo moyenne affichée en très grand** — `/spectacles/munchausen` — div.fiche-mosaique.fiche-mosaique--2 > figure.media.mosaique-1:nth-of-type(1) > picture > img « Ainsi parla Münchausen : les trois comédiens, bras » — munchausen-cabaret (3/5, 48 % de l'écran) : une image notée 4 ou 5 à cette taille _(1366×768 normal)_

### rechargement au milieu de la page (3)

- **rechargement au milieu de la page** — `/compagnie` — écran différent à la même position après rechargement (4.6 %), voir comparaisons/rechargement-compagnie-*.png _(1366×768)_
- **rechargement au milieu de la page** — `/contact` — écran différent à la même position après rechargement (9.8 %), voir comparaisons/rechargement-contact-*.png _(1366×768)_
- **rechargement au milieu de la page** — `/spectacles/salza` — écran différent à la même position après rechargement (6.7 %), voir comparaisons/rechargement-spectacles-salza-*.png _(1366×768)_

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
- Audit standard : étapes lourdes sur /, /compagnie, /contact, /spectacles, /spectacles/salza, /stages.
- Accessibilité : axe-core 4.12.1 en plus des contrôles intégrés.
- Ouverture / (1366×768) : 2664 ms depuis le premier octet
- Ouverture /compagnie (1366×768) : 2418 ms depuis le premier octet
- Ouverture /contact (1366×768) : 2545 ms depuis le premier octet
- Ouverture /spectacles (1366×768) : 2444 ms depuis le premier octet
- Ouverture /spectacles/salza (1366×768) : 2483 ms depuis le premier octet
- Ouverture /stages (1366×768) : 2538 ms depuis le premier octet
- Ouverture / (390×844) : 2653 ms depuis le premier octet
- Ouverture /compagnie (390×844) : 2443 ms depuis le premier octet
- Ouverture /contact (390×844) : 2554 ms depuis le premier octet
- Ouverture /spectacles (390×844) : 2435 ms depuis le premier octet
- Ouverture /spectacles/salza (390×844) : 2483 ms depuis le premier octet
- Ouverture /stages (390×844) : 2522 ms depuis le premier octet
- film de l'ouverture /stages 390×844 : réussi à la tentative 2 (avant : cdpSession.send: Protocol error (Page.startScreencast): Not attached to an active page)
- bords de l’écran / 1366×768 : réussi à la tentative 2 (avant : cdpSession.send: Protocol error (Page.startScreencast): Not attached to an active page)
- Bords de l’écran : 460 images d’intro, 4 de voile et 157 de menu jugées (panneau immobile couvrant tout l’écran), barre de défilement classique de 15 px.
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
- Fluidité / 1366×768 (molette) : 1 % d'images lentes sur 424, tâche la plus longue 0 ms
- Fluidité /compagnie 1366×768 (molette) : 0 % d'images lentes sur 274, tâche la plus longue 0 ms
- Fluidité /contact 1366×768 (molette) : 0 % d'images lentes sur 176, tâche la plus longue 0 ms
- Fluidité /spectacles 1366×768 (molette) : 0 % d'images lentes sur 434, tâche la plus longue 61 ms
- Fluidité /spectacles/salza 1366×768 (molette) : 0 % d'images lentes sur 279, tâche la plus longue 0 ms
- Fluidité /stages 1366×768 (molette) : 0 % d'images lentes sur 225, tâche la plus longue 0 ms
- Fluidité / 390×844 (doigt) : 0 % d'images lentes sur 1422, tâche la plus longue 0 ms
- Fluidité /compagnie 390×844 (doigt) : 0 % d'images lentes sur 1338, tâche la plus longue 0 ms
- Fluidité /contact 390×844 (doigt) : 0 % d'images lentes sur 1347, tâche la plus longue 0 ms
- Fluidité /spectacles 390×844 (doigt) : 0 % d'images lentes sur 1344, tâche la plus longue 0 ms
- Fluidité /spectacles/salza 390×844 (doigt) : 0 % d'images lentes sur 1341, tâche la plus longue 0 ms
- Fluidité /stages 390×844 (doigt) : 0 % d'images lentes sur 1341, tâche la plus longue 0 ms
- Vitesse / : 0.39 s de calcul au chargement (téléphone ralenti).
- Vitesse /compagnie : 0.22 s de calcul au chargement (téléphone ralenti).
- Vitesse /contact : 0.19 s de calcul au chargement (téléphone ralenti).
- Vitesse /spectacles : 0.37 s de calcul au chargement (téléphone ralenti).
- Vitesse /spectacles/blauwkus : 0.22 s de calcul au chargement (téléphone ralenti).
- Vitesse /spectacles/gdogd : 0.22 s de calcul au chargement (téléphone ralenti).
- Vitesse /spectacles/hamlet-froid : 0.22 s de calcul au chargement (téléphone ralenti).
- Vitesse /spectacles/mr-fragile : 0.28 s de calcul au chargement (téléphone ralenti).
- Vitesse /spectacles/munchausen : 0.22 s de calcul au chargement (téléphone ralenti).
- Vitesse /spectacles/salza : 0.18 s de calcul au chargement (téléphone ralenti).
- Vitesse /spectacles/the-king : 0.21 s de calcul au chargement (téléphone ralenti).
- Vitesse /spectacles/une-nuit-sans-sommeil : 0.19 s de calcul au chargement (téléphone ralenti).
- Vitesse /stages : 0.21 s de calcul au chargement (téléphone ralenti).

## Fichiers

- Captures : `captures/` (téléphone, tablette, ordinateur, écran par écran)
- Films : `films/` (planches contact de l’ouverture, des transitions, des retours, des ancres et des épinglages ; ⚠ = image signalée)
- Comparaisons : `comparaisons/`
- Détail complet : `rapport.json`


## Relancer seulement ce qui a échoué

Après correction, si elle ne touche que ces pages (sinon, relancer l’audit standard en entier) :

```
node _audit/audit.mjs --pages=/,/compagnie,/contact,/spectacles/blauwkus,/spectacles/gdogd,/spectacles/hamlet-froid,/spectacles/mr-fragile,/spectacles/munchausen,/spectacles/salza,/spectacles/the-king,/spectacles/une-nuit-sans-sommeil,/stages --seulement=fichiers,mesures,parcours
```
