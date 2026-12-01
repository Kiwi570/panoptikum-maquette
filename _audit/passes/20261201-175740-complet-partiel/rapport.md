# Rapport d’audit

Projet : `panoptikum-maquette` · 01/12/2026 19:11:09 · 13 min · 14 page(s) · audit complet (étapes : mesures, ecran)

## Résumé

- Statut : **7 échec(s)**
- Passe : `20261201-175740-complet-partiel` · version ?v=1
- Échecs : **7**
- À regarder : **27**
- Non lancé : **0**
- Contrôles passés : mesures (546), balayage (13), tient dans l’écran (8)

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
| **20261201-175740-complet-partiel** (celle-ci) | complet | toutes | mesures, ecran | 7 | 27 | 0 | échecs |

## Échecs

### textes qui se chevauchent (4)

- **textes qui se chevauchent** — `/` — div.tournee-texte:nth-of-type(1) > h2.titre-section > div.fx-ligne-mask > div.fx-ligne « Ils ont joué là » — avec section#tournee > div.conteneur.tournee-grille > div.tournee-texte:nth-of-type(1) > p:nth-of-type(1) « Toutes les dates publiées par la compagnie, de la  » _(1440×900 sansWebgl)_
- **textes qui se chevauchent** — `/` — div.appel-texte > h2.titre-section > div.fx-ligne-mask:nth-of-type(2) > div.fx-ligne « salle, un festival ? » — avec section#appel > div.appel-texte > p:nth-of-type(1) « Pour programmer un spectacle, recevoir un dossier  » _(1440×900 sansWebgl)_
- **textes qui se chevauchent** — `/` — div.fragile-texte:nth-of-type(1) > h2.titre-section > div.fx-ligne-mask:nth-of-type(2) > div.fx-ligne « ballon gonflé à bloc » — avec section#mr-fragile > div.conteneur.fragile-grille:nth-of-type(1) > div.fragile-texte:nth-of-type(1) > p:nth-of-type(2) « Deux marionnettistes, de la musique live et un bal » _(1728×1000 sansWebgl)_
- **textes qui se chevauchent** — `/` — div > h2.titre-section > div.fx-ligne-mask:nth-of-type(2) > div.fx-ligne « la Marionnette » — avec section#stages > div.conteneur.stages-grille > div > p:nth-of-type(2) « Apprivoiser la marionnette, la tenir, lui donner u » _(1728×1000 sansWebgl)_

### premier écran : bouton principal hors de l’écran (2)

- **premier écran : bouton principal hors de l’écran** — `/spectacles/hamlet-froid` — section#debut > div.fiche-tete-texte > p.fiche-actions:nth-of-type(3) > a.bouton « Programmer Hamlet Froid » _(1000×560 sansJs)_
- **premier écran : bouton principal hors de l’écran** — `/spectacles/une-nuit-sans-sommeil` — section#debut > div.fiche-tete-texte > p.fiche-actions:nth-of-type(3) > a.bouton « Programmer ce spectacle » _(1000×560 normal, 1000×560 sansJs, 1000×560 sansWebgl, 1728×1000 sansJs)_

### premier écran : information clé hors de l’écran (1)

- **premier écran : information clé hors de l’écran** — `/stages` — section#debut > div.scinde-texte:nth-of-type(1) > p.scinde-actions:nth-of-type(3) > span.hero-info « Dates et tarifs donnés sur demande » _(1000×560 sansJs)_

## À regarder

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

## Non lancé

Tout a été lancé.


## Repères

- Accessibilité : axe-core 4.12.1 en plus des contrôles intégrés.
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

## Fichiers

- Captures : `captures/` (téléphone, tablette, ordinateur, écran par écran)
- Films : `films/` (planches contact de l’ouverture, des transitions, des retours, des ancres et des épinglages ; ⚠ = image signalée)
- Comparaisons : `comparaisons/`
- Détail complet : `rapport.json`


## Relancer seulement ce qui a échoué

Après correction, si elle ne touche que ces pages (sinon, relancer l’audit standard en entier) :

```
node _audit/audit.mjs --complet --pages=/,/spectacles/hamlet-froid,/spectacles/une-nuit-sans-sommeil,/stages --seulement=fichiers,mesures
```
