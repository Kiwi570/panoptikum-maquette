/* La compagnie : grand titre puis bandeau photo, démarche, Jean-Michel Distexhe, complices, collaborations, appel. */
import { html, brut } from '../../outils/gabarit.mjs';
import { fils, appel } from '../gabarits/morceaux.mjs';

export const page = { cle: 'compagnie', fichier: 'compagnie', imagePartage: 'compagnie-flipper-1280.webp' };

export default (c) => {
  const noms = new Map();
  for (const s of c.donnees.spectacles) {
    const ici = new Set();
    for (const e of s.equipe) for (const n of e.noms.split(/,\s*/)) {
      const propre = n.replace(/\s*\(.*?\)\s*/g, '').trim();
      if (propre && !/^collective$/i.test(propre) && propre !== 'Jean-Michel Distexhe') ici.add(propre);
    }
    for (const n of ici) noms.set(n, (noms.get(n) || 0) + 1);
  }
  const complices = [...noms.keys()].sort((a, b) => a.split(' ').slice(-1)[0].localeCompare(b.split(' ').slice(-1)[0], 'fr'));
  return html`
<section class="compagnie-tete" id="debut">
  <div class="conteneur compagnie-tete-texte">
    <h1 class="titre-geant"><span class="ligne-masque"><span class="hero-ligne">${c.t('compagnie.titre')}</span></span></h1>
    <p class="chapo" data-anime="gsap">${c.t('compagnie.texte')}</p>
    <p class="compagnie-actions" data-anime="gsap">${c.lien('spectacles', { classe: 'bouton', texte: c.t('commun.voirRepertoire'), attrs: 'data-action-principale' })}<span class="hero-info" data-info-cle>Bruxelles, depuis 2012</span></p>
  </div>
  ${c.media({ nom: 'compagnie-flipper', alt: 'L’équipe en tournage devant un flipper, avec une marionnette barbue, en noir et blanc', priorite: true, cadrage: '60% 42%', classe: 'compagnie-bandeau', sizes: '100vw', attrs: 'data-fx="parallaxe" data-fx-force="8" data-iris-centre' })}
</section>

<section class="demarche-page conteneur" id="demarche">
  <h2 class="titre-section" data-anime="lignes">${c.t('compagnie.demarche.titre')}</h2>
  <div class="demarche-colonnes" data-anime="cascade">
    <p class="chapo">${c.t('compagnie.demarche.p1')}</p>
    <p>${c.t('compagnie.demarche.p2')}</p>
    <p>${c.t('compagnie.demarche.p3')}</p>
  </div>
  ${c.media({ nom: 'collab-ombres', alt: 'Deux marionnettistes dans l’ombre au-dessus de deux petites marionnettes aux cheveux blancs', cadrage: '30% 60%', classe: 'demarche-page-media', sizes: '(max-width: 760px) 100vw, 60vw', attrs: 'data-anime="rideau"' })}
</section>

<section class="fondateur papier" id="jean-michel-distexhe">
  <div class="conteneur fondateur-grille">
    ${c.media({ nom: 'king-rouge', alt: 'Jean-Michel Distexhe entre deux têtes de marionnettes, dans The King', cadrage: '56% 30%', classe: 'fondateur-media', sizes: '(max-width: 760px) 100vw, 45vw', attrs: 'data-fx="parallaxe"' })}
    <div>
      <h2 class="titre-section" data-anime="lignes">${c.t('compagnie.fondateur.titre')}</h2>
      <p data-anime>${c.t('compagnie.fondateur.texte')}</p>
      <p data-anime>${c.lien('stages', { classe: 'lien-fleche', texte: c.s('pages.stages.nav') })}</p>
    </div>
  </div>
</section>

<section class="complices conteneur" id="complices">
  <h2 class="titre-section" data-anime="lignes">${c.t('compagnie.complices.titre')}</h2>
  <p data-anime>${c.t('compagnie.complices.texte')}</p>
  <ul class="complices-liste" data-anime="cascade" data-visuel>${complices.map((n) => html`<li${noms.get(n) > 1 ? brut(' class="fidele"') : ''}>${n}</li>`)}</ul>
  <p class="note complices-legende" data-anime>${c.t('compagnie.complices.legende')}</p>
</section>

<section class="collaborations conteneur" id="collaborations">
  <div class="collab-tete">
    <h2 class="titre-section" data-anime="lignes">${c.t('compagnie.collaborations.titre')}</h2>
    <p data-anime>${c.t('compagnie.collaborations.texte')}</p>
  </div>
  <div class="collab-grille">
    <article class="collab collab--image">
      ${c.media({ nom: 'collab-grand-mere', alt: 'Ma grand-mère est une aventurière : des marionnettes au-dessus d’un manipulateur', cadrage: '41% 50%', classe: 'collab-media', sizes: '(max-width: 760px) 100vw, 40vw', attrs: 'data-fx="zoom"' })}
      <h3>${c.t('compagnie.collaborations.c1t')}</h3><p>${c.t('compagnie.collaborations.c1')}</p>
    </article>
    <div class="collab-pendus">
      <article class="collab suspendu">${fils()}<h3>${c.t('compagnie.collaborations.c2t')}</h3><p>${c.t('compagnie.collaborations.c2')}</p></article>
      <article class="collab suspendu">${fils()}<h3>${c.t('compagnie.collaborations.c3t')}</h3><p>${c.t('compagnie.collaborations.c3')}</p></article>
    </div>
  </div>
</section>

${appel(c, { titre: c.s('compagnie.appel.titre'), texte: c.s('compagnie.appel.texte'), action: c.s('compagnie.appel.action'), image: 'troupe-canape', alt: 'Les comédiens et leurs marionnettes assis ensemble sur un canapé, en noir et blanc', cadrage: '60% 50%' })}
`;
};
