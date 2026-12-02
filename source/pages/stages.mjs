/* Stages : écran scindé, pour qui, axes suspendus, méthode, intervenant, formulaire « être prévenu ». */
import { html } from '../../outils/gabarit.mjs';
import { fils, souligne } from '../gabarits/morceaux.mjs';

export const page = { cle: 'stages', fichier: 'stages', imagePartage: 'stage-geste-1280.webp' };

export default (c) => html`
<section class="scinde" id="debut">
  <div class="scinde-texte">
    <p class="surtitre" data-anime="gsap">${c.t('stages.surtitre')}</p>
    <h1 class="titre-geant scinde-titre"><span class="ligne-masque"><span class="hero-ligne">${c.t('stages.titre1')}</span></span><span class="ligne-masque"><span class="hero-ligne mot-rouge">${souligne(c.t('stages.titre2'))}</span></span></h1>
    <p class="chapo masque-ecran-bas" data-anime="gsap">${c.t('stages.texte')}</p>
    <p class="scinde-actions" data-anime="gsap"><a class="bouton" href="#prevenu" data-action-principale data-survol="magnetique">${c.t('stages.action')}</a><span class="hero-info" data-info-cle>${c.t('stages.info')}</span></p>
  </div>
  <div class="scinde-pendu suspendu" data-effet="fils" data-fils-force="0.8">
    ${fils()}
    ${c.media({ nom: 'stage-geste', alt: 'Stage : deux élèves apprennent à faire vivre une marionnette assise au sol, en noir et blanc', priorite: true, cadrage: '54% 40%', classe: 'scinde-media', sizes: '(max-width: 760px) 100vw, 40vw', attrs: 'data-fx="parallaxe" data-fx-force="6" data-iris-centre' })}
  </div>
</section>

<section class="pourqui conteneur" id="pour-qui">
  <h2 class="titre-section" data-anime="lignes">${c.t('stages.pourqui.titre')}</h2>
  <ul class="pourqui-liste" data-anime="cascade">
    <li>${c.t('stages.pourqui.l1')}</li><li>${c.t('stages.pourqui.l2')}</li><li>${c.t('stages.pourqui.l3')}</li><li>${c.t('stages.pourqui.l4')}</li>
  </ul>
</section>

<section class="axes" id="axes">
  <div class="conteneur">
    <h2 class="titre-section" data-anime="lignes">${c.t('stages.axes.titre')}</h2>
    <ul class="axes-liste">${['a1', 'a2', 'a3', 'a4', 'a5', 'a6'].map((a, i) => html`<li class="suspendu axe" data-grille="fil" data-effet="fils" data-fils-force="${(1 + (i % 3) * 0.3).toFixed(1)}" style="--long:${[30, 70, 46, 84, 38, 60][i]}px">${fils()}<span>${c.t('stages.axes.' + a)}</span></li>`)}</ul>
  </div>
</section>

<section class="methode conteneur" id="methode">
  <div class="methode-texte">
    <h2 class="titre-section" data-anime="lignes">${c.t('stages.methode.titre')}</h2>
    <p data-anime>${c.t('stages.methode.texte')}</p>
    <p class="citation-courte" data-anime>${c.t('stages.methode.citation')}</p>
    <p class="note" data-anime>${c.t('stages.methode.materiel')}</p>
  </div>
  <div class="methode-images">
    ${c.media({ nom: 'stage-sol', alt: 'Stage : deux participants accroupis animent une marionnette contre un mur gris', cadrage: '57% 52%', classe: 'methode-media-1', sizes: '(max-width: 760px) 100vw, 40vw', attrs: 'data-anime="rideau"' })}
    ${c.media({ nom: 'stage-salle', alt: 'Stage : un participant et une marionnette assise, une comédienne observe', cadrage: '52% 47%', classe: 'methode-media-2', sizes: '(max-width: 760px) 100vw, 30vw', attrs: 'data-fx="parallaxe"' })}
  </div>
</section>

<section class="intervenant papier" id="intervenant">
  <div class="conteneur intervenant-grille">
    <div>
      <h2 class="titre-section" data-anime="lignes">${c.t('stages.intervenant.titre')}</h2>
      <p data-anime>${c.t('stages.intervenant.texte')}</p>
      <p data-anime>${c.lien('compagnie', { classe: 'lien-fleche', texte: c.s('pages.compagnie.nav') })}</p>
    </div>
    ${c.media({ nom: 'stage-tete', alt: 'Stage : une tête de marionnette ridée tenue dans l’ombre', cadrage: '69% 40%', classe: 'intervenant-media', sizes: '(max-width: 760px) 100vw, 35vw', ratio: '4 / 3', attrs: 'data-fx="zoom"' })}
  </div>
</section>

<section class="formulaire-section conteneur" id="prevenu">
  <div class="formulaire-intro">
    <h2 class="titre-section" data-anime="lignes">${c.t('stages.formulaire.titre')}</h2>
    <p data-anime>${c.t('stages.formulaire.texte')}</p>
  </div>
  <form data-formulaire class="formulaire" action="#" novalidate>
    <div class="champ"><label for="s-nom">${c.t('stages.formulaire.nom')}</label><input id="s-nom" name="nom" autocomplete="name" required></div>
    <div class="champ"><label for="s-email">${c.t('stages.formulaire.email')}</label><input id="s-email" name="email" type="email" autocomplete="email" required></div>
    <div class="champ"><label for="s-profil">${c.t('stages.formulaire.profil')}</label>
      <select id="s-profil" name="profil"><option value="comedien">${c.t('stages.formulaire.profil1')}</option><option value="pedagogue">${c.t('stages.formulaire.profil2')}</option><option value="fabricant">${c.t('stages.formulaire.profil3')}</option><option value="autre">${c.t('stages.formulaire.profil4')}</option></select></div>
    <div class="champ"><label for="s-message">${c.t('stages.formulaire.message')}</label><textarea id="s-message" name="message" rows="4"></textarea></div>
    <p class="mention-donnees">${c.t('stages.formulaire.donnees')}</p>
    <button type="submit" class="bouton">${c.t('stages.formulaire.envoyer')}</button>
    <p data-message-envoi role="status" tabindex="-1" hidden></p>
  </form>
</section>
`;
