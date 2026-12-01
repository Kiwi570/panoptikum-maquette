/* Accueil : plein cadre SALZA et logo suspendu, démarche, mots géants, répertoire sur la perche,
   SALZA en plein écran, Mr Fragile et son ballon, presse, tournée, stage, appel aux programmateurs. */
import { html } from '../../outils/gabarit.mjs';
import { fils, carteSpectacle, carteBlokus, carteTournee, stats, appel } from '../gabarits/morceaux.mjs';

export const page = { cle: 'accueil', fichier: 'index', imagePartage: 'accueil-salza-1280.webp' };

export default (c) => {
  const S = c.donnees.spectacles, st = stats(c);
  const king = S.find((s) => s.cle === 'the-king'), hamlet = S.find((s) => s.cle === 'hamlet-froid');
  return html`
<section class="hero ecran" id="debut">
  ${c.media({ nom: 'accueil-salza', alt: 'SALZA : une créature au pelage rose, couchée près d’un rocher, sous une lumière unique', cadrage: '52% 58%', cadrageMobile: '58% 60%', priorite: true, classe: 'hero-media', sizes: '100vw', attrs: 'data-fx="parallaxe" data-fx-force="8"' })}
  <div class="hero-contenu">
    <div class="suspendu hero-logo" data-effet="fils" data-fils-force="1.3" data-fils-repos="1" data-grille="fil typo">
      ${fils()}
      <img src="/assets/images/logo-1000.webp" srcset="/assets/images/logo-480.webp 480w, /assets/images/logo-1000.webp 1000w" sizes="(max-width: 760px) 86vw, 560px" alt="Panoptikum Puppets &amp; Theatre" width="1000" height="101" data-iris-centre>
    </div>
    <h1 class="hero-titre titre-geant">
      <span class="ligne-masque"><span class="hero-ligne">${c.t('accueil.hero.titre1')}</span></span>
      <span class="ligne-masque"><span class="hero-ligne mot-rouge">${c.t('accueil.hero.titre2')}</span></span>
      <span class="ligne-masque"><span class="hero-ligne">${c.t('accueil.hero.titre3')}</span></span>
    </h1>
    <p class="hero-intro masque-ecran-tres-bas" data-anime="gsap">${c.t('accueil.hero.texte')}</p>
    <div class="hero-actions" data-anime="gsap">
      ${c.lien('spectacles', { classe: 'bouton', texte: c.t('commun.voirRepertoire'), attrs: 'data-action-principale data-survol="magnetique"' })}
      ${c.lien('contact', { ancre: 'programmer', classe: 'bouton bouton--contour masque-ecran-tres-bas', texte: c.t('commun.programmer') })}
      <p class="hero-info" data-info-cle>${c.t('accueil.hero.info')}</p>
    </div>
  </div>
</section>

<section class="demarche conteneur" id="demarche">
  <div class="demarche-texte">
    <p class="surtitre" data-anime>${c.t('accueil.demarche.surtitre')}</p>
    <h2 class="titre-section" data-anime="lignes">${c.t('accueil.demarche.titre')}</h2>
    <p class="chapo" data-anime>${c.t('accueil.demarche.texte')}</p>
    <div class="demarche-points" data-anime="cascade">
      <div><h3>${c.t('accueil.demarche.p1t')}</h3><p>${c.t('accueil.demarche.p1')}</p></div>
      <div><h3>${c.t('accueil.demarche.p2t')}</h3><p>${c.t('accueil.demarche.p2')}</p></div>
    </div>
    <p data-anime>${c.lien('compagnie', { classe: 'lien-fleche', texte: c.t('accueil.demarche.lien') })}</p>
  </div>
  <div class="demarche-visuel">
    ${c.media({ nom: 'tete-jaune', alt: 'Une tête de marionnette jaune aux yeux fatigués, posée au sol contre un mur de briques', cadrage: '64% 45%', classe: 'demarche-media', sizes: '(max-width: 760px) 100vw, 45vw', attrs: 'data-fx="parallaxe"' })}
    <div class="suspendu etiquette" data-effet="fils" data-fils-force="1.6">${fils()}<span>${c.t('accueil.demarche.etiquette')}</span></div>
  </div>
</section>

<section class="mots" aria-labelledby="mots-titre" data-fx="mots-geants" data-fx-force="22">
  <h2 id="mots-titre" class="visuellement-cache">${c.t('accueil.mots.titre')}</h2>
  <p class="mots-rangee" data-fx-rangee aria-hidden="true" data-ruban data-visuel>${c.t('accueil.mots.m1')} <em>·</em> ${c.t('accueil.mots.m2')} <em>·</em> ${c.t('accueil.mots.m3')} <em>·</em> ${c.t('accueil.mots.m4')} <em>·</em> ${c.t('accueil.mots.m1')} <em>·</em> ${c.t('accueil.mots.m2')} <em>·</em></p>
  <p class="mots-rangee mots-rangee--creux" data-fx-rangee data-sens="-1" aria-hidden="true" data-ruban data-visuel data-audit-ignorer>${c.t('accueil.mots.m3')} · ${c.t('accueil.mots.m4')} · ${c.t('accueil.mots.m1')} · ${c.t('accueil.mots.m2')} · ${c.t('accueil.mots.m3')} · ${c.t('accueil.mots.m4')} ·</p>
</section>

<section class="repertoire" id="repertoire">
  <div class="conteneur repertoire-tete">
    <h2 class="titre-section" data-anime="lignes">${c.t('accueil.repertoire.titre')}</h2>
    <p data-anime>${c.t('accueil.repertoire.texte')}</p>
    <p class="aide-glisse" aria-hidden="true">${c.t('accueil.repertoire.aide')}</p>
  </div>
  <div class="perche" data-effet="perche">
    <span class="perche-barre" aria-hidden="true"></span>
    <div class="perche-piste" data-galerie data-perche-piste tabindex="0" role="region" aria-label="${c.s('accueil.repertoire.region')}">
      ${S.map((s, i) => carteSpectacle(c, s, i))}
      ${carteBlokus(c, c.s('accueil.repertoire.blokus'))}
    </div>
  </div>
</section>

<section class="salza-plein" id="salza" data-fx="plein-ecran" data-fx-depart="inset(14% 16% 14% 16% round 18px)" data-entete-cache style="--fx-longueur: 190svh">
  <div data-collant>
    ${c.media({ nom: 'salza-fils', alt: 'SALZA : deux marionnettistes guident au bout de longs fils de petites créatures roses vers un rocher', cadrage: '62% 55%', sizes: '100vw', attrs: 'data-fx-cible' })}
    <p class="plein-mot plein-mot--g titre-geant" data-fx-ecarte="g" aria-hidden="true">${c.t('accueil.salza.g')}</p>
    <p class="plein-mot plein-mot--d titre-geant" data-fx-ecarte="d" aria-hidden="true">${c.t('accueil.salza.d')}</p>
    <div class="plein-legende" data-fx-apres>
      <h2>${c.t('accueil.salza.titre')}</h2>
      <p>${c.t('accueil.salza.texte')}</p>
      ${c.lien('salza', { classe: 'bouton', texte: c.t('commun.decouvrir') })}
    </div>
  </div>
</section>

<section class="fragile" id="mr-fragile">
  <div class="conteneur fragile-grille">
    <div class="fragile-texte">
      <p class="surtitre" data-anime>${c.t('accueil.fragile.surtitre')}</p>
      <h2 class="titre-section" data-anime="lignes">${c.t('accueil.fragile.titre')}</h2>
      <p data-anime>${c.t('accueil.fragile.texte')}</p>
      <p class="note" data-anime>${c.t('accueil.fragile.flandre')}</p>
      <p data-anime>${c.lien('mr-fragile', { classe: 'bouton', texte: c.t('accueil.fragile.lien'), attrs: 'data-survol="magnetique"' })}</p>
    </div>
    <div class="fragile-visuel">
      ${c.media({ nom: 'fragile-orange', alt: 'Mr Fragile : le ballon dans une structure de bois, sous une lumière orange', cadrage: '30% 40%', classe: 'fragile-media', sizes: '(max-width: 760px) 100vw, 50vw', attrs: 'data-anime="rideau"' })}
    </div>
  </div>
  <div class="ballon" data-effet="ballon" aria-hidden="true">
    <svg class="ballon-svg" viewBox="0 0 120 300"><defs><radialGradient id="ballon-reflet" cx=".35" cy=".3" r=".75"><stop offset="0" stop-color="#ff7a63"/><stop offset=".45" stop-color="#d63a2c"/><stop offset="1" stop-color="#8d1b14"/></radialGradient></defs>
      <path class="ballon-ficelle" d="M60 140 C 52 170, 70 200, 58 230 S 62 280, 60 300" fill="none" stroke="#F3EEE7" stroke-opacity=".55" stroke-width="1.4"/>
      <path d="M54 136 L66 136 L62 128 L58 128 Z" fill="#a8261c"/>
      <ellipse cx="60" cy="72" rx="48" ry="58" fill="url(#ballon-reflet)"/>
      <ellipse cx="42" cy="46" rx="9" ry="16" fill="#fff" opacity=".35" transform="rotate(-24 42 46)"/>
    </svg>
  </div>
</section>

<section class="presse papier" id="presse">
  <div class="conteneur">
    <h2 class="titre-section" data-anime="lignes">${c.t('accueil.presse.titre')}</h2>
    <div class="presse-grille">
      <figure class="citation citation--grande" data-fx="vitesse" data-fx-force="2">
        ${c.media({ nom: 'king-tete', alt: 'The King : tête de marionnette aux yeux bleus écarquillés', cadrage: '50% 42%', classe: 'citation-media', sizes: '(max-width: 760px) 40vw, 18vw', ratio: '3 / 4' })}
        <div>
          <p class="etoiles" aria-label="${c.s('fiche.etoiles')}">★★★</p>
          <blockquote><p>«&nbsp;${king.presse[0].citation}&nbsp;»</p></blockquote>
          <figcaption>${king.presse[0].source} · ${c.lien('the-king', { texte: 'The King' })}</figcaption>
        </div>
      </figure>
      <figure class="citation" data-fx="vitesse" data-fx-force="3">
        <div>
          <blockquote><p>«&nbsp;${hamlet.presse[0].citation}&nbsp;»</p></blockquote>
          <figcaption>${hamlet.presse[0].source} · ${c.lien('hamlet-froid', { texte: 'Hamlet Froid' })}</figcaption>
        </div>
      </figure>
    </div>
  </div>
</section>

<section class="tournee" id="tournee" data-effet="tournee">
  <div class="conteneur tournee-grille">
    <div class="tournee-texte">
      <h2 class="titre-section" data-anime="lignes">${c.t('accueil.tournee.titre')}</h2>
      <p data-anime>${c.t('accueil.tournee.texte')}</p>
      <ul class="tournee-chiffres" data-anime="cascade">
        <li><strong data-compteur="${st.dates}">${st.dates}</strong> ${c.t('accueil.tournee.dates')}</li>
        <li><strong data-compteur="${st.villes}">${st.villes}</strong> ${c.t('accueil.tournee.villes')}</li>
        <li><strong data-compteur="${st.pays}">${st.pays}</strong> ${c.t('accueil.tournee.pays')}</li>
      </ul>
      <p class="tournee-annee" aria-hidden="true" data-tournee-annee>${st.debut}</p>
      <p data-anime>${c.lien('spectacles', { ancre: 'tournee', classe: 'lien-fleche', texte: c.t('accueil.tournee.lien') })}</p>
    </div>
    <div class="tournee-visuel">${carteTournee(c, { titre: c.s('accueil.tournee.region') })}</div>
  </div>
</section>

<section class="stages-teaser papier" id="stages">
  <div class="conteneur stages-grille">
    ${c.media({ nom: 'stage-trio', alt: 'Stage : trois participants manipulent ensemble une marionnette en veste', cadrage: '45% 45%', classe: 'stages-media', sizes: '(max-width: 760px) 100vw, 50vw', attrs: 'data-anime="rideau"' })}
    <div>
      <p class="surtitre" data-anime>${c.t('accueil.stages.surtitre')}</p>
      <h2 class="titre-section" data-anime="lignes">${c.t('accueil.stages.titre')}</h2>
      <p data-anime>${c.t('accueil.stages.texte')}</p>
      <p data-anime>${c.lien('stages', { classe: 'bouton', texte: c.t('accueil.stages.lien'), attrs: 'data-survol="magnetique"' })}</p>
    </div>
  </div>
</section>

${appel(c, { titre: c.s('accueil.appel.titre'), texte: c.s('accueil.appel.texte'), action: c.s('accueil.appel.action'), image: 'king-couronne', alt: 'The King : une couronne dorée posée sur un velours rouge', cadrage: '50% 62%' })}
`;
};
