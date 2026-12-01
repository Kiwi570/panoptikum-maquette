/* Modèle de fiche spectacle : une seule mise en page pour les huit spectacles, nourrie par donnees/spectacles.json.
   Ouverture scindée (titre géant suspendu à gauche, photo à droite), le spectacle, images, équipe, presse,
   dates jouées, teaser, production, spectacle suivant. */
import { html, brut } from '../../outils/gabarit.mjs';
import { fils, meta } from './morceaux.mjs';

export function fiche(c, cle) {
  const S = c.donnees.spectacles, i = S.findIndex((s) => s.cle === cle), s = S[i], suivant = S[(i + 1) % S.length];
  const programmer = `spectacle=${s.cle}`;
  const mot = Math.max(...s.titre.split(/\s+/).map((m) => m.length), 4);
  return html`
<section class="fiche-tete" id="debut">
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
    <p class="fiche-actions" data-anime="gsap">${c.lien('contact', { ancre: 'programmer', params: programmer, classe: 'bouton', texte: s.titre.length > 14 ? c.s('fiche.programmerCourt') : c.s('fiche.programmer', { titre: s.titre }), attrs: 'data-action-principale data-survol="magnetique"' })}</p>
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

${s.galerie.length ? html`<section class="fiche-images conteneur" id="images">
  <h2 class="visuellement-cache">${c.t('fiche.images')}</h2>
  <div class="fiche-mosaique fiche-mosaique--${Math.min(s.galerie.length, 4)}">
    ${s.galerie.map((g, k) => c.media({ nom: g, alt: c.donnees.images?.[g]?.alt || s.titre, classe: `mosaique-${k + 1}`, sizes: '(max-width: 760px) 100vw, 50vw', attrs: k % 2 ? 'data-fx="parallaxe" data-fx-force="6"' : 'data-anime="rideau"' }))}
  </div>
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

${s.presse.length ? html`<section class="fiche-presse conteneur" id="presse">
  <h2 class="surtitre" data-anime>${c.t('fiche.presse')}</h2>
  ${s.presse.map((p) => html`<figure class="citation citation--fiche" data-fx="vitesse" data-fx-force="2">${p.etoiles ? html`<p class="etoiles" aria-label="${c.s('fiche.etoiles')}">★★★</p>` : ''}<blockquote><p>«&nbsp;${p.citation}&nbsp;»</p></blockquote><figcaption>${p.source}</figcaption></figure>`)}
</section>` : ''}

<section class="fiche-pratique conteneur" id="dates">
  <div class="fiche-dates">
    <h2 class="titre-section" data-anime="lignes">${c.t('fiche.dates')}</h2>
    ${s.dates.length ? html`<p class="note" data-anime>${c.t('fiche.datesTexte')}</p>
    <ol class="liste-dates" data-anime="cascade">${[...s.dates].reverse().map((d) => html`<li><span class="date-quand">${d.texte}</span><span class="date-ou">${d.lieu}<small>${d.ville}</small></span><span class="date-etat">${c.t('commun.joue')}</span></li>`)}</ol>`
    : html`<p data-anime>${c.t('fiche.aucuneDate')}</p>`}
  </div>
  <aside class="fiche-cote">
    ${s.video ? html`<a class="video-vignette" href="https://www.youtube.com/watch?v=${s.video}" target="_blank" rel="noopener">
      ${c.media({ nom: s.videoImage || s.galerie[0] || s.ouverture, alt: '', classe: 'video-media', sizes: '(max-width: 760px) 100vw, 30vw', ratio: '16 / 10' })}
      <span class="video-bouton" aria-hidden="true"><svg viewBox="0 0 40 40"><path d="M15 11 L30 20 L15 29 Z" fill="currentColor"/></svg></span>
      <span class="video-texte"><strong>${c.t('commun.teaser')}</strong><span>${c.t('fiche.videoTexte')}</span></span>
    </a>` : ''}
    ${s.technique ? html`<div class="encart"><h3>${c.t('fiche.technique')}</h3><ul>${s.technique.map((t) => html`<li>${t}</li>`)}</ul></div>` : ''}
    ${s.documents.length ? html`<div class="encart"><h3>${c.t('fiche.documents')}</h3><ul>${s.documents.map((d) => html`<li>${d}</li>`)}</ul><p class="note">${c.t('fiche.documentsTexte')}</p>
      ${c.lien('contact', { ancre: 'programmer', params: `${programmer}&demande=dossier`, classe: 'bouton bouton--contour', texte: c.t('fiche.recevoir') })}</div>` : ''}
  </aside>
</section>

<section class="fiche-suivant" id="suivant">
  <a class="suivant-lien" href="${c.url(suivant.cle)}" data-libelle="${suivant.titre}">
    ${c.media({ nom: suivant.ouverture, alt: '', classe: 'suivant-media', sizes: '100vw', attrs: 'data-fx="zoom"' })}
    <span class="suivant-texte"><span class="surtitre">${c.t('fiche.suivant')}</span><span class="titre-geant suivant-titre" data-anime="lignes">${suivant.titre}</span><span class="suivant-meta">${meta(c, suivant)}</span></span>
  </a>
</section>
`;
}
