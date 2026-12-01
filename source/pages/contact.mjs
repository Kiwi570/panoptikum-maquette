/* Contact diffusion : numéro en très grand et dessin, formulaire « programmer » prérempli par l'adresse, adresse et plan. */
import { html } from '../../outils/gabarit.mjs';

export const page = { cle: 'contact', fichier: 'contact', imagePartage: 'troupe-canape-1168.webp' };

export default (c) => {
  const k = c.site.contact, carte = c.donnees.carte, be = carte.pays.find((p) => p.code === 'BE'), [bx, by] = carte.lieux['Bruxelles'];
  return html`
<section class="contact-tete" id="debut">
  <div class="contact-tete-texte">
    <p class="surtitre" data-anime="gsap">${c.t('contact.surtitre')}</p>
    <h1 class="titre-geant contact-titre"><span class="ligne-masque"><span class="hero-ligne">${c.t('contact.titre')}</span></span></h1>
    <p class="chapo masque-ecran-tres-bas" data-anime="gsap">${c.t('contact.texte')}</p>
    <p class="contact-numero" data-anime="gsap" data-info-cle><a href="tel:${k.telephoneLien}" data-action-principale>${k.telephone}</a></p>
    <p class="contact-ligne" data-anime="gsap"><span>${k.contact}</span> · <a href="mailto:${k.email}">${k.email}</a></p>
  </div>
  <div class="contact-dessin suspendu" data-effet="fils" data-fils-force="0.9" data-grille="fil">
    ${c.media({ nom: 'dessin-cri', alt: c.s('contact.dessinAlt'), priorite: true, classe: 'dessin-media', sizes: '(max-width: 760px) 70vw, 34vw', ratio: '5 / 4', attrs: 'data-iris-centre' })}
  </div>
</section>

<section class="formulaire-section papier" id="programmer">
  <div class="conteneur formulaire-grille">
    <div class="formulaire-intro">
      <h2 class="titre-section" data-anime="lignes">${c.t('contact.formulaire.titre')}</h2>
      <p data-anime>${c.t('contact.formulaire.texte')}</p>
      ${c.media({ nom: 'troupe-canape', alt: 'Les comédiens et leurs marionnettes assis ensemble sur un canapé, en noir et blanc', cadrage: '60% 50%', classe: 'formulaire-media', sizes: '(max-width: 760px) 100vw, 35vw', ratio: '4 / 3', attrs: 'data-anime="rideau"' })}
    </div>
    <form data-formulaire class="formulaire" action="#" novalidate>
      <div class="champs-2">
        <div class="champ"><label for="f-nom">${c.t('contact.formulaire.nom')}</label><input id="f-nom" name="nom" autocomplete="name" required></div>
        <div class="champ"><label for="f-structure">${c.t('contact.formulaire.structure')}</label><input id="f-structure" name="structure" autocomplete="organization" required></div>
      </div>
      <div class="champs-2">
        <div class="champ"><label for="f-email">${c.t('contact.formulaire.email')}</label><input id="f-email" name="email" type="email" autocomplete="email" required></div>
        <div class="champ"><label for="f-tel">${c.t('contact.formulaire.tel')}</label><input id="f-tel" name="tel" type="tel" autocomplete="tel"></div>
      </div>
      <div class="champ"><label for="f-spectacle">${c.t('contact.formulaire.spectacle')}</label>
        <select id="f-spectacle" name="spectacle">${c.donnees.spectacles.map((s) => html`<option value="${s.cle}">${s.titre}</option>`)}<option value="blokus">Blokus (rue)</option><option value="autre" selected>${c.t('contact.formulaire.spectacleAutre')}</option></select></div>
      <div class="champ"><label for="f-demande">${c.t('contact.formulaire.demande')}</label>
        <select id="f-demande" name="demande"><option value="programmer" selected>${c.t('contact.formulaire.demande1')}</option><option value="dossier">${c.t('contact.formulaire.demande2')}</option><option value="autre">${c.t('contact.formulaire.demande3')}</option></select></div>
      <div class="champ"><label for="f-periode">${c.t('contact.formulaire.periode')}</label><input id="f-periode" name="periode"></div>
      <div class="champ"><label for="f-message">${c.t('contact.formulaire.message')}</label><textarea id="f-message" name="message" rows="5" required></textarea></div>
      <p class="mention-donnees">${c.t('contact.formulaire.donnees')}</p>
      <button type="submit" class="bouton">${c.t('contact.formulaire.envoyer')}</button>
      <p data-message-envoi role="status" tabindex="-1" hidden></p>
    </form>
  </div>
</section>

<section class="lieu conteneur" id="lieu">
  <div>
    <h2 class="titre-section" data-anime="lignes">${c.t('contact.lieu.titre')}</h2>
    <p data-anime>${c.t('contact.lieu.texte')}</p>
    <p class="lieu-adresse" data-anime>${k.adresse}<br>Belgique</p>
    <ul class="lieu-reseaux" data-anime="cascade">${(c.site.reseaux || []).map((r) => html`<li><a href="${r.url}" target="_blank" rel="noopener">${r.nom}<span class="visuellement-cache"> ${c.t('commun.nouvelOnglet')}</span></a></li>`)}</ul>
  </div>
  <svg class="lieu-carte" viewBox="${bx - 260} ${by - 200} 520 420" role="img" aria-label="${c.s('contact.lieu.carte')}" data-visuel data-fx="trace">
    <path class="lieu-be" d="${be.d}" data-fx-trait/>
    <circle class="lieu-point" cx="${bx}" cy="${by + 3}" r="9"/><circle class="lieu-onde" cx="${bx}" cy="${by + 3}" r="22"/>
    <text class="lieu-nom" x="${bx + 18}" y="${by - 10}">Forest, Bruxelles</text>
  </svg>
</section>
`;
};
