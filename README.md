# Panoptikum Puppets & Theatre : maquette

Maquette du futur site de la compagnie Panoptikum Puppets & Theatre (Bruxelles), d'après le site actuel www.panoptikumtheatre.com.
Adresse de la maquette : https://panoptikum-maquette.vercel.app

Direction « Les fils » : noir de scène, papier et rouge ; titres en Bricolage Grotesque étroite, texte en Instrument Sans, lettrage dessiné du logo comme signature. Les éléments suspendus (titres, cartes du répertoire, étiquettes) se balancent au bout de leurs fils selon la vitesse du défilement et penchent vers la souris. À l'ouverture de l'accueil, le logo pend à une croix de bois que la souris mène ; le ballon de Mr Fragile se gonfle tant qu'on appuie dessus.

## Pages

- Accueil, Spectacles (répertoire filtrable et tournée année par année), 8 fiches spectacles (un seul modèle : `source/gabarits/fiche.mjs`), La compagnie, Stages, Contact diffusion, 404.
- Blokus (rue) n'a pas de fiche : le site actuel ne publie aucune information sur ce spectacle, seulement une vidéo. Sa carte ouvre la vidéo YouTube.

## Travailler sur la maquette

- Textes : `donnees/textes/fr.json` ; spectacles (résumés, équipes, dates, presse, vidéos) : `donnees/spectacles.json` ; date de 2025 sans spectacle précisé : `donnees/autres-dates.json`.
- Après chaque modification : `node outils/generer.mjs` (les pages HTML sont générées, ne jamais les modifier à la main).
- Images : `plan-images.json`, puis le pipeline de la bibliothèque (`produire.mjs`, `partage.mjs`).
- Carte de la tournée : `donnees/carte.json`, produite une fois par `node outils/carte.mjs <countries-50m.json> <topojson-client.js>` (contours Natural Earth du paquet npm world-atlas).
- Audit : `node _audit/audit.mjs` (rapport dans `_audit/rapport/rapport.md`).

## Fiche : ce que la compagnie doit fournir

À compléter :
- Mentions légales : nom de l'asbl ou de la structure, numéro d'entreprise (BCE), siège, responsable de la publication.
- Politique de confidentialité (RGPD) : données recueillies par les formulaires, finalité, durée de conservation, droits.
- Hébergeur : Vercel Inc., adresse à vérifier sur le site de Vercel au moment de la mise en ligne.
- Crédits photo : Isabelle De Beir (SALZA, The King), Koen Broos (Mr Fragile), André Henrot (Ainsi parla Münchausen) ; crédits des autres photos à confirmer.
- Crédits des illustrations générées : givre (Hamlet Froid), lumières (Une nuit sans sommeil), croix de marionnette (404), velours du rideau de transition. La mention « Illustration générée » est à garder sur le site final.

Retiré ou remplacé faute d'information :
- Stages : aucune date, durée, lieu ni tarif sur le site actuel. Remplacé par « Dates et tarifs donnés sur demande » et un formulaire « Être prévenu du prochain stage » (page Stages).
- Public et durée de The King, d'Ainsi parla Münchausen, de GDOGD (public) et d'Une nuit sans sommeil : non publiés. Affiché « Public : nous consulter » et « Durée : sur demande » (fiches et répertoire).
- Blokus (rue) : aucune présentation. Carte qui renvoie à la vidéo seulement (accueil, Spectacles).
- Fiches techniques, affiches et dossiers PDF : hébergés sur le site actuel, que la maquette ne lie pas. Remplacés par « Documents sur demande » et un bouton qui préremplit le formulaire de contact (fiches).
- Date de septembre 2025 au Festival mondial de Charleville-Mézières (Balai Bourbon) : le site ne dit pas quel spectacle y était. Affichée « Annoncé par la compagnie » (Spectacles, tournée).
- Aucune date à venir n'est publiée : toutes les dates sont présentées comme passées.

À confirmer :
- « 6 éditions du Festival mondial de Charleville depuis 2011 » (premier écran de l'accueil) est compté dans les dates publiées : 2011 et 2013 (Hamlet Froid), 2017 (Ainsi parla Münchausen), 2019 (GDOGD), 2023 (SALZA), 2025 (Balai Bourbon).

Incohérences du site actuel à signaler :
- Hamlet Froid est créé en septembre 2011 à Charleville-Mézières, alors que la compagnie se présente « depuis 2012 ».
- Deux numéros : +32 496 46 84 44 affiché, mais le lien téléphone de la page Mr Fragile appelle le +32 497 43 51 26. La maquette utilise le premier.
- Le lien « STAGE » de l'accueil mène à la page SALZA ; la page Blokus (rue) est vide ; le pied de page est vide ; « Une nuit sans sommeil » est à l'adresse /mais-aussi et « Collaborations » à /video.
- Les dates de Mr Fragile sont mélangées (avril 2024 au milieu d'octobre 2024).

## À la mise en ligne définitive

À retirer : la consigne noindex (balise robots dans `source/gabarits/commun.mjs`, en-tête X-Robots-Tag dans `vercel.json`), les formulaires simulés (à brancher sur un vrai envoi), les mentions « à compléter » du pied de page et des formulaires, les phrases d'attente ci-dessus une fois les vraies informations fournies.
À garder : la mention « Illustration générée » sur les images créées par IA.
