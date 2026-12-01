# Plans : Panoptikum, v1 (direction A, « Les fils »)

Palette : noir de scène #121010 (dominant), charbon #1E1A18 (rythme), papier #EFE8DD (stages, presse, formulaires), rouge bouche #C9362A (boutons), #E8553F (mot en rouge sur noir), #B8322A (mot en rouge sur papier).
Typo : Bricolage Grotesque 800, étroite (wdth 75), capitales, très grande ; Instrument Sans pour le texte ; lettrage dessiné du logo comme signature.
Voile : rideau (deux pans de velours noir bordés d'un filet rouge, nom de la page au centre).

## Plan du site (v1)
| Page | Ouverture | Sections |
|---|---|---|
| Accueil `/` | Plein cadre : la créature rose de SALZA ; le lettrage du logo est suspendu à ses fils ; h1 « Des marionnettes grinçantes et poétiques » ; info clé « Compagnie bruxelloise depuis 2012 · 9 spectacles » ; bouton « Programmer un spectacle » | Démarche · Répertoire (9 cartes suspendues, filtre par public) · SALZA en plein écran (les fils) · Mr Fragile et son ballon · Presse · Tournée passée (carte) · Stages (papier) · Collaborations · Appel aux programmateurs |
| Spectacles `/spectacles` | Grand titre « Répertoire », puis une rangée de cartes suspendues comme un mobile | Filtres (Jeune public, Tout public, Adultes et ados) · grille des 9 · Tournée : carte et liste des dates passées par année · Appel |
| Fiche `/spectacles/<nom>` (8) | Écran scindé : titre géant suspendu à gauche, photo à droite ; public, durée, bouton « Programmer <titre> » | Le spectacle (résumé et repères) · Images · Distribution et équipe · Presse si elle existe · Dates jouées · Teaser vidéo · Production et soutiens · Spectacle suivant |
| La compagnie `/compagnie` | Grand titre puis bandeau photo noir et blanc (le flipper) | Démarche · Jean-Michel Distexhe · Les complices (noms tirés des distributions) · Collaborations (Racagnac, Théâtre du Ratinet, Radio Michel) · Appel |
| Stages `/stages` | Écran scindé texte et photo, mot « marionnette » en rouge | Pour qui · Ce qu'on travaille (6 axes) · Méthode · L'intervenant · Être prévenu du prochain stage (formulaire simulé) |
| Contact `/contact` | Numéro de diffusion en très grand, dessin au cri rouge | Formulaire « Programmer un spectacle » (spectacle prérempli par l'adresse) · Adresse et carte de Forest · Réseaux |
| 404 | Croix de marionnette vide (Grok) | Retour au répertoire |

Blokus (rue) : aucune information sur le site actuel, donc pas de fiche. Carte du répertoire qui ouvre sa vidéo YouTube.

## Plan d'animation
Intro, à chaque arrivée (2,3 s) :
- 0 s : noir de scène. Une poursuite (disque de lumière douce) s'allume au centre.
- 0,2 à 1,1 s : les deux morceaux du logo (PANOPTIKUM / PUPPETS & THEATRE) descendent du haut au bout de quatre fils fins, dépassent, rebondissent et se balancent (amorti).
- 1,1 s : ils se posent ; les fils restent tendus.
- 1,1 à 1,6 s : le logo glisse vers le logo du premier écran (versObjet).
- 1,6 à 2,3 s : la poursuite s'ouvre en grand cercle sur la page ; le titre monte ligne par ligne.

Effets propres (data-effet) :
- `fils` : éléments suspendus (logo de l'ouverture, titres des fiches, cartes du répertoire, étiquettes) ; ils se balancent selon la vitesse du défilement (ressort amorti) et se posent à l'arrêt. Fils dessinés en CSS. Partout, ordinateur et téléphone.
- `ballon` : section Mr Fragile ; un ballon rouge monte au fil du défilement, son fil ondule ; il s'arrête en haut de la section.
- `tournee` : carte de la tournée ; les points des lieux joués s'allument dans l'ordre chronologique au défilement, l'année défile à côté.
- `croix` : curseur en croix de marionnettiste, avec une souris seulement (ne compte pas pour les sections).

Effets de la bibliothèque : lignes et lettres (titres), cascade (listes, crédits), parallaxe et zoom (photos), plein-écran (SALZA, accueil), mots-geants (« grinçant · décalé · grotesque · poétique »), vitesse (cartes de presse), magnétique et incline (boutons et cartes, souris seulement).
Sur téléphone : mêmes effets ; fils plus courts ; ballon plus petit ; pas de croix.
