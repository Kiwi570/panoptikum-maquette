/* Morceaux communs aux pages de Panoptikum : cartes de spectacle suspendues, carte de la tournée, appel final. */
import { html, brut } from '../../outils/gabarit.mjs';

export const PAYS = { 'Le Mans': 'FR', 'Charleville-Mézières': 'FR', 'Revin': 'FR', 'Fumay': 'FR', 'Vrigne-aux-Bois': 'FR', 'Berne': 'CH' };
export const pays = (ville) => PAYS[ville] || 'BE';

/* Toutes les dates connues, triées, avec le spectacle. */
export function toutesDates(c) {
  const d = [];
  for (const s of c.donnees.spectacles) for (const x of s.dates) d.push({ ...x, spectacle: s.titre, cle: s.cle });
  for (const x of c.donnees['autres-dates'] || []) d.push({ ...x, cle: null });
  return d.sort((a, b) => a.debut.localeCompare(b.debut));
}
export function stats(c) {
  const d = toutesDates(c);
  return { dates: d.length, villes: new Set(d.map((x) => x.ville)).size, pays: new Set(d.map((x) => pays(x.ville))).size, debut: d[0].debut.slice(0, 4), fin: d[d.length - 1].debut.slice(0, 4) };
}

/* Fil de suspension : deux brins qui montent hors du cadre (décor, sans texte). */
export const fils = (classe = '') => html`<span class="fil fil--g ${classe}" aria-hidden="true" data-audit-ignorer></span><span class="fil fil--d ${classe}" aria-hidden="true" data-audit-ignorer></span>`;

/* Croix de marionnettiste (bois), d'où partent les fils du logo de l'ouverture. */
export const croix = (classe = '') => html`<svg class="croix-bois ${classe}" viewBox="0 0 400 40" aria-hidden="true" data-audit-ignorer><defs><linearGradient id="bois-${classe}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#9a7656"/><stop offset=".55" stop-color="#6b4f39"/><stop offset="1" stop-color="#3f2f23"/></linearGradient></defs><rect x="4" y="14" width="392" height="13" rx="6.5" fill="url(#bois-${classe})"/><rect x="193" y="0" width="14" height="40" rx="7" fill="url(#bois-${classe})"/><circle cx="20" cy="31" r="4" fill="none" stroke="#c9b9a6" stroke-width="2"/><circle cx="380" cy="31" r="4" fill="none" stroke="#c9b9a6" stroke-width="2"/><rect x="6" y="15" width="388" height="3" rx="1.5" fill="#fff" opacity=".18"/></svg>`;

/* Mot souligné d'un trait dessiné à la main (rouge), tracé à l'arrivée du titre. */
export const souligne = (mot) => html`<span class="souligne">${mot}<svg class="trait" viewBox="0 0 300 24" preserveAspectRatio="none" aria-hidden="true" data-audit-ignorer><path d="M5 15 C 48 9, 92 18, 140 12 S 232 8, 295 13" pathLength="1"/><path d="M40 20 C 110 15, 190 19, 262 16" pathLength="1"/></svg></span>`;

export function meta(c, s) {
  return [s.publicTexte, s.duree].filter(Boolean).join(' · ');
}

/* Carte de spectacle suspendue à la perche (accueil) ou dans la grille (page Spectacles). */
export function carteSpectacle(c, s, i, { sizes = '(max-width: 760px) 72vw, 22vw', filtre = false } = {}) {
  return html`<article class="carte-spectacle" data-public="${s.public}"${filtre ? brut(' data-carte-filtre') : ''} style="--i:${i}; --long:${[38, 64, 48, 76, 42, 58, 70, 50][i % 8]}px">
  <div class="suspendu" data-effet="fils" data-fils-force="${(0.7 + (i % 3) * 0.2).toFixed(1)}">
    ${fils()}
    <a class="carte-lien" href="${c.url(s.cle)}" data-libelle="${s.titre}">
      ${c.media({ nom: s.carte, alt: '', cadrage: '50% 40%', classe: 'carte-media', sizes, ratio: '3 / 4' })}
      <span class="carte-texte">
        <span class="carte-titre">${s.titre}</span>
        <span class="carte-genre">${s.genre}</span>
        <span class="carte-meta">${meta(c, s)}</span>
      </span>
    </a>
  </div>
</article>`;
}

export function carteBlokus(c, texte) {
  return html`<article class="carte-spectacle carte-spectacle--blokus" data-public="autre" style="--i:8; --long:56px">
  <div class="suspendu" data-effet="fils" data-fils-force="1.1">
    ${fils()}
    <a class="carte-lien" href="https://www.youtube.com/watch?v=1GJrz-X6H-0" target="_blank" rel="noopener">
      <span class="blokus-visuel" data-visuel aria-hidden="true"><span></span><span></span><span></span><span></span><svg viewBox="0 0 40 40"><path d="M14 10 L31 20 L14 30 Z" fill="currentColor"/></svg></span>
      <span class="carte-texte">
        <span class="carte-titre">Blokus (rue)</span>
        <span class="carte-genre">${texte}</span>
        <span class="carte-meta">YouTube<span class="visuellement-cache"> ${c.t('commun.nouvelOnglet')}</span></span>
      </span>
    </a>
  </div>
</article>`;
}

/* Carte de la tournée : contours réels (Natural Earth), points par ville, numérotés dans l'ordre des dates. */
const ETIQUETTES = { 'Bruxelles': [-16, -12, 'end'], 'Liège': [16, 8, 'start'], 'Charleville-Mézières': [16, 10, 'start'], 'Tournai': [-16, 8, 'end'], 'Le Mans': [16, 8, 'start'], 'Berne': [-16, -14, 'end'] };
export function carteTournee(c, { titre }) {
  const k = c.donnees.carte, d = toutesDates(c);
  const premier = {};
  d.forEach((x, i) => { if (!(x.ville in premier)) premier[x.ville] = { i, n: 0, an: x.debut.slice(0, 4), annees: new Set() }; premier[x.ville].n++; premier[x.ville].annees.add(x.debut.slice(0, 4)); });
  const villes = Object.entries(premier).filter(([v]) => k.lieux[v]);
  return html`<div class="tournee-cadre"><svg class="tournee-carte" viewBox="0 0 ${k.largeur} ${k.hauteur}" role="img" aria-label="${titre}" data-visuel>
  <g class="tournee-pays">${k.pays.map((p) => html`<path class="pays pays--${p.code}" d="${p.d}"/>`)}</g>
  <g class="tournee-points">${villes.map(([v, x]) => {
    const [px, py] = k.lieux[v], r = Math.min(26, 7 + x.n * 2.4), e = ETIQUETTES[v];
    const ans = [...x.annees].sort(); const quand = ans.length > 1 ? `${ans[0]} à ${ans.at(-1)}` : ans[0];
    return html`<g class="tournee-point" data-ordre="${x.i}" data-annee="${x.an}" data-ville="${v}" data-infos="${x.n} ${x.n > 1 ? 'dates' : 'date'} · ${quand}" transform="translate(${px} ${py})"><circle class="tournee-halo" r="${r + 10}"/><circle class="tournee-rond" r="${r}"/>${e ? html`<text class="tournee-nom" x="${e[0]}" y="${e[1]}" text-anchor="${e[2]}">${v}</text>` : ''}</g>`;
  })}</g>
</svg><p class="tournee-bulle" aria-hidden="true" hidden></p></div>`;
}

/* Appel final : photo forte et propre à la page, titre, téléphone en grand, bouton. */
export function appel(c, { id = 'appel', titre, texte, action, image, alt, cadrage = '50% 50%', params = '', stage = false }) {
  return html`<section class="appel" id="${id}">
  ${c.media({ nom: image, alt, cadrage, classe: 'appel-media', sizes: '(max-width: 760px) 100vw, 50vw', attrs: 'data-fx="zoom"' })}
  <div class="appel-texte">
    <h2 class="titre-section" data-anime="lignes">${titre}</h2>
    <p data-anime>${texte}</p>
    <p class="appel-tel" data-anime><a href="tel:${c.site.contact.telephoneLien}">${c.site.contact.telephone}</a></p>
    <p class="appel-actions" data-anime>${c.lien('contact', { ancre: 'programmer', params, classe: 'bouton', texte: action, attrs: 'data-survol="magnetique"' })}</p>
    ${stage ? html`<div class="suspendu appel-stage" data-effet="fils" data-fils-force="1.4">${fils()}<p class="appel-stage-surtitre">${c.t('accueil.appel.stageSurtitre')}</p>${c.lien('stages', { classe: 'lien-fleche', texte: c.t('accueil.appel.stage') })}</div>` : ''}
  </div>
</section>`;
}
