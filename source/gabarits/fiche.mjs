/* Modèle de fiche spectacle (v2) : une seule mise en page pour les huit spectacles, nourrie par donnees/spectacles.json.
   Ordre d'un programmateur : ouverture (titre suspendu, Programmer et teaser), le spectacle, « En pratique »
   (public, durée, technique, dossier, teaser), images, presse, équipe, dates jouées (les quatre dernières,
   les autres repliées), spectacle suivant. */
import { html } from '../../outils/gabarit.mjs';
import { fils, meta } from './morceaux.mjs';

const date = (c, d) => html`<li><span class="date-quand">${d.texte}</span><span class="date-ou">${d.lieu}<small>${d.ville}</small></span><span class="date-etat">${c.t('commun.joue')}</span></li>`;

export function fiche(c, cle) {
  const S = c.donnees.spectacles, i = S.findIndex((s) => s.cle === cle), s = S[i], suivant = S[(i + 1) % S.length];
  const programmer = `spectacle=${s.cle}`;
  const mot = Math.max(...s.titre.split(/\s+/).map((m) => m.length), 4);
  const youtube = s.video ? `https://www.youtube.com/watch?v=${s.video}` : '';
  const dates = [...s.dates].reverse();
  return html`
<section class="fiche-tete" id="debut" style="--lignes:${Math.min(3, s.titre.split(/\s+/).length)}">
  <div class="fiche-tete-texte">
    <p class="surtitre">${c.lien('spectacles', { texte: c.t('commun.tousSpectacles'), classe: 'fil-ariane' })}</p>
    <div class="suspendu fiche-titre-pendu" data-effet="fils" data-fils-force="1.2" data-grille="fil typo">
      ${fils()}
      <h1 class="titre-geant fiche-titre" style="--mot:${mot}; --lignes:${Math.min(3, s.titre.split(/\s+/).length)}"><span class="ligne-masque"><span class="hero-ligne">${s.titre}</span></span></h1>
    </div>
    <p class="fiche-genre" data-anime="gsap">${s.genre}</p>
    <dl class="fiche-reperes" data-anime="gsap" data-info-cle>
      <div><dt>${c.t('fiche.public')}</dt><dd>${s.publicTexte}</dd></div>
      <div><dt>${c.t('fiche.duree')}</dt><dd>${s.duree || c.s('fiche.dureeInconnue')}</dd></div>
    </dl>
    <p class="fiche-actions" data-anime="gsap">${c.lien('contact', { ancre: 'programmer', params: programmer, classe: 'bouton', texte: s.titre.length > 14 ? c.s('fiche.programmerCourt') : c.s('fiche.programmer', { titre: s.titre }), attrs: 'data-action-principale data-survol="magnetique"' })}${youtube ? html`<a class="bouton bouton--contour bouton--teaser" href="${youtube}" target="_blank" rel="noopener"><svg viewBox="0 0 20 20" aria-hidden="true"><path d="M6 4 L16 10 L6 16 Z" fill="currentColor"/></svg>${c.t('fiche.teaserBouton')}<span class="visuellement-cache"> ${c.t('commun.nouvelOnglet')}</span></a>` : ''}</p>
  </div>
  ${c.media({ nom: s.ouverture, alt: c.donnees.images?.[s.ouverture]?.alt || s.titre, priorite: true, classe: 'fiche-tete-media', sizes: '(max-width: 760px) 100vw, 58vw', attrs: 'data-fx="parallaxe" data-fx-force="6" data-iris-centre' })}
</section>

<section class="fiche-resume conteneur" id="spectacle">
  <p class="fiche-accroche titre-section" data-anime="lignes">${s.accroche}</p>
  <div class="fiche-resume-grille">
    <h2 class="surtitre" data-anime>${c.t('fiche.le')}</h2>
    <div data-anime="cascade">${s.resume.map((p) => html`<p>${p}</p>`)}${s.titreAutre ? html`<p class="note">${s.titreAutre}.</p>` : ''}</div>
  </div>
</section>

<section class="fiche-infos" id="pratique">
  <div class="conteneur fiche-infos-grille${s.video ? '' : ' fiche-infos-grille--seule'}">
    <div class="fiche-infos-texte">
      <h2 class="titre-section" data-anime="lignes">${c.t('fiche.pratique')}</h2>
      <dl class="fiche-infos-liste" data-anime="cascade">
        <div><dt>${c.t('fiche.public')}</dt><dd>${s.publicTexte}</dd></div>
        <div><dt>${c.t('fiche.duree')}</dt><dd>${s.duree || c.s('fiche.dureeInconnue')}</dd></div>
        ${s.technique ? html`<div class="fiche-infos-large"><dt>${c.t('fiche.technique')}</dt><dd><ul>${s.technique.map((t) => html`<li>${t}</li>`)}</ul></dd></div>` : ''}
        <div class="fiche-infos-large"><dt>${c.t('fiche.documents')}</dt><dd>${s.documents.length ? html`<ul class="fiche-docs">${s.documents.map((d) => html`<li>${d}</li>`)}</ul>` : ''}<p class="note">${c.t('fiche.documentsTexte')}</p>
          ${c.lien('contact', { ancre: 'programmer', params: `${programmer}&demande=dossier`, classe: 'bouton bouton--contour', texte: c.t('fiche.recevoir') })}</dd></div>
      </dl>
    </div>
    ${s.video ? html`<a class="video-vignette" href="${youtube}" target="_blank" rel="noopener" data-anime="rideau">
      ${c.media({ nom: s.videoImage || s.galerie[0] || s.ouverture, alt: '', classe: 'video-media', sizes: '(max-width: 760px) 100vw, 45vw', ratio: '16 / 10' })}
      <span class="video-bouton" aria-hidden="true"><svg viewBox="0 0 40 40"><path d="M15 11 L30 20 L15 29 Z" fill="currentColor"/></svg></span>
      <span class="video-texte"><strong>${c.t('commun.teaser')}</strong><span>${c.t('fiche.videoTexte')}</span></span>
    </a>` : ''}
  </div>
</section>

${s.galerie.length ? html`<section class="fiche-images conteneur" id="images">
  <h2 class="visuellement-cache">${c.t('fiche.images')}</h2>
  <div class="fiche-mosaique fiche-mosaique--${Math.min(s.galerie.length, 4)}">
    ${s.galerie.map((g, k) => c.media({ nom: g, alt: c.donnees.images?.[g]?.alt || s.titre, classe: `mosaique-${k + 1}`, sizes: '(max-width: 760px) 100vw, 50vw', attrs: k % 2 ? 'data-fx="parallaxe" data-fx-force="6"' : 'data-anime="rideau"' }))}
  </div>
</section>` : ''}

${s.presse.length ? html`<section class="fiche-presse conteneur" id="presse">
  <h2 class="surtitre" data-anime>${c.t('fiche.presse')}</h2>
  ${s.presse.map((p) => html`<figure class="citation citation--fiche" data-fx="vitesse" data-fx-force="2">${p.etoiles ? html`<p class="etoiles" aria-label="${c.s('fiche.etoiles')}">★★★</p>` : ''}<blockquote><p>«&nbsp;${p.citation}&nbsp;»</p></blockquote><figcaption>${p.source}</figcaption></figure>`)}
</section>` : ''}

<section class="fiche-equipe papier" id="equipe">
  <div class="conteneur fiche-equipe-grille">
    <h2 class="titre-section" data-anime="lignes">${c.t('fiche.equipe')}</h2>
    <dl class="credits" data-anime="cascade">${s.equipe.map((e) => html`<div><dt>${e.role}</dt><dd>${e.noms}</dd></div>`)}
      <div><dt>${c.t('fiche.production')}</dt><dd>${s.production}</dd></div>
      ${s.soutiens ? html`<div><dt>${c.t('fiche.soutiens')}</dt><dd>${s.soutiens}</dd></div>` : ''}
    </dl>
    ${s.artEtVie ? html`<p class="note" data-anime>${s.artEtVie}</p>` : ''}
  </div>
</section>

<section class="fiche-dates conteneur" id="dates">
  <div class="fiche-dates-tete">
    <h2 class="titre-section" data-anime="lignes">${c.t('fiche.dates')}</h2>
    <p class="note" data-anime>${s.dates.length ? c.t('fiche.datesTexte') : c.t('fiche.aucuneDate')}</p>
  </div>
  ${dates.length ? html`<div class="fiche-dates-liste">
    <ol class="liste-dates" data-anime="cascade">${dates.slice(0, 4).map((d) => date(c, d))}</ol>
    ${dates.length > 4 ? html`<details class="plus-dates"><summary>${c.t('fiche.plusDates', { n: dates.length - 4 })}</summary><ol class="liste-dates">${dates.slice(4).map((d) => date(c, d))}</ol></details>` : ''}
  </div>` : ''}
</section>

<section class="fiche-suivant" id="suivant">
  <a class="suivant-lien" href="${c.url(suivant.cle)}" data-libelle="${suivant.titre}">
    ${c.media({ nom: suivant.ouverture, alt: '', classe: 'suivant-media', sizes: '100vw', attrs: 'data-fx="zoom"' })}
    <span class="suivant-texte"><span class="surtitre">${c.t('fiche.suivant')}</span><span class="titre-geant suivant-titre" data-anime="lignes">${suivant.titre}</span><span class="suivant-meta">${meta(c, suivant)}</span></span>
  </a>
</section>
`;
}
