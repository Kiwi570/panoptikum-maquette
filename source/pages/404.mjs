/* Page 404 : la croix de marionnette vide (illustration générée). */
import { html } from '../../outils/gabarit.mjs';

export const page = { cle: '404', fichier: '404', langues: ['fr'], partage: false };

export default (c) => html`
<section class="introuvable" id="debut">
  ${c.media({ nom: 'grok/page-404', alt: 'Une croix de marionnette vide, suspendue au-dessus d’une scène déserte', priorite: true, cadrage: '62% 50%', classe: 'introuvable-media', sizes: '100vw', attrs: 'data-fx="parallaxe" data-iris-centre' })}
  <div class="introuvable-texte">
    <h1 class="titre-geant"><span class="ligne-masque"><span class="hero-ligne">${c.t('introuvable.titre')}</span></span></h1>
    <p data-anime="gsap">${c.t('introuvable.texte')}</p>
    <p class="introuvable-actions" data-anime="gsap">${c.lien('spectacles', { classe: 'bouton', texte: c.t('introuvable.retour'), attrs: 'data-action-principale' })} ${c.lien('accueil', { classe: 'bouton bouton--contour', texte: c.t('introuvable.accueil') })}</p>
  </div>
</section>
`;
