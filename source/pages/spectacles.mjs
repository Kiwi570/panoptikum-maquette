/* Spectacles : grand titre, cartes suspendues filtrables par public, tournée année par année, appel. */
import { html, brut } from '../../outils/gabarit.mjs';
import { fils, carteSpectacle, carteBlokus, carteTournee, toutesDates, appel } from '../gabarits/morceaux.mjs';

export const page = { cle: 'spectacles', fichier: 'spectacles', imagePartage: 'salza-creature-1280.webp' };

export default (c) => {
  const S = c.donnees.spectacles;
  const n = (p) => S.filter((s) => s.public === p).length;
  const parAnnee = {};
  for (const d of toutesDates(c)) (parAnnee[d.debut.slice(0, 4)] ||= []).push(d);
  const annees = Object.keys(parAnnee).sort().reverse();
  return html`
<section class="liste-tete conteneur" id="debut">
  <div class="suspendu liste-pendu" data-effet="fils" data-fils-force="1.1" data-grille="fil typo">${fils()}<h1 class="titre-geant liste-titre" data-iris-centre><span class="ligne-masque"><span class="hero-ligne">${c.t('spectacles.titre')}</span></span></h1></div>
  <p class="chapo" data-anime="gsap">${c.t('spectacles.texte')}</p>
  <div class="filtres" role="group" aria-label="${c.s('spectacles.filtres')}" data-anime="gsap" data-info-cle>
    <button type="button" class="filtre" data-filtre="tous" aria-pressed="true" data-action-principale>${c.t('spectacles.tous')} <span>${S.length + 1}</span></button>
    <button type="button" class="filtre" data-filtre="jeune" aria-pressed="false">${c.t('spectacles.jeune')} <span>${n('jeune')}</span></button>
    <button type="button" class="filtre" data-filtre="tout" aria-pressed="false">${c.t('spectacles.tout')} <span>${n('tout')}</span></button>
    <button type="button" class="filtre" data-filtre="adulte" aria-pressed="false">${c.t('spectacles.adulte')} <span>${n('adulte')}</span></button>
  </div>
</section>

<section class="grille-spectacles conteneur" id="repertoire" aria-label="${c.s('spectacles.titre')}">
  <p class="visuellement-cache" role="status" data-filtre-statut></p>
  <div class="grille-cartes" data-grille-cartes>
    ${S.map((s, i) => carteSpectacle(c, s, i, { sizes: '(max-width: 760px) 90vw, (max-width: 1100px) 45vw, 25vw', filtre: true }))}
    ${carteBlokus(c, c.s('spectacles.blokus'))}
  </div>
</section>

<section class="tournee tournee--page" id="tournee" data-effet="tournee">
  <div class="conteneur tournee-grille">
    <div class="tournee-texte">
      <h2 class="titre-section" data-anime="lignes">${c.t('spectacles.tournee.titre')}</h2>
      <p data-anime>${c.t('spectacles.tournee.texte')}</p>
      <p class="tournee-annee" aria-hidden="true" data-tournee-annee>${annees[annees.length - 1]}</p>
    </div>
    <div class="tournee-visuel">${carteTournee(c, { titre: c.s('accueil.tournee.region') })}</div>
  </div>
  <div class="conteneur annees" data-anime="cascade">
    ${annees.map((a, k) => html`<details class="annee"${k === 0 ? brut(' open') : ''}><summary><h3>${a}</h3><span class="annee-nb">${parAnnee[a].length} ${parAnnee[a].length > 1 ? 'dates' : 'date'}</span><span class="annee-villes">${[...new Set(parAnnee[a].map((d) => d.ville))].slice(0, 4).join(' · ')}</span></summary><ol class="liste-dates">${parAnnee[a].map((d) => html`<li><span class="date-quand">${d.texte}</span><span class="date-ou">${d.cle ? c.lien(d.cle, { texte: d.spectacle }) : d.spectacle}<small>${d.lieu}, ${d.ville}</small></span><span class="date-etat">${c.t('commun.joue')}</span></li>`)}</ol></details>`)}
  </div>
</section>

${appel(c, { titre: c.s('spectacles.appel.titre'), texte: c.s('spectacles.appel.texte'), action: c.s('spectacles.appel.action'), image: 'blauwkus-lumiere', alt: 'Blauwkus : un visage éclairé par en dessous d’une lumière verte', cadrage: '52% 46%' })}
`;
};
