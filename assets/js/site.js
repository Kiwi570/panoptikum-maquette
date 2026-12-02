/* Effets propres à Panoptikum (le socle gère ouverture, voile, en-tête, menu, apparitions et bibliothèque d'effets).
   - pantin   : à l'ouverture de l'accueil, une croix de bois tient le logo par deux fils. Elle tangue seule ; sur
                ordinateur elle suit la souris et le logo suit la croix (pendule) ; un clic ou un toucher le fait sauter.
   - fils     : les éléments suspendus se balancent selon la vitesse du défilement (ressort amorti), penchent vers la
                souris quand elle passe près d'eux, sautent au clic ou au toucher, puis se posent.
   - perche   : le répertoire, suspendu à une perche, glisse à l'horizontale pendant que la section passe.
   - ballon   : le ballon de Mr Fragile se gonfle tant qu'on appuie, éclate au maximum, puis revient.
   - tournee  : les lieux joués s'allument dans l'ordre des dates ; la carte donne les dates d'une ville au survol ou au toucher.
   - croix    : curseur en croix de marionnettiste (souris seulement).
   Intro : une poursuite s'allume, le logo descend au bout de ses fils, rebondit, puis glisse jusqu'au logo de la page. */
import { demarrer, versObjet } from './socle/index.js?v=2';

const gsap = window.gsap;
const ST = () => window.ScrollTrigger;
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const ordinateur = () => window.matchMedia('(min-width: 761px)').matches;
const sourisFine = () => window.matchMedia('(hover: hover) and (pointer: fine)').matches;
const borne = (v, a, b) => Math.max(a, Math.min(b, v));
const interactif = (el) => el.closest('a, button, input, select, textarea, label, summary');

/* ---------- Pointeur (souris seulement) : les éléments suspendus penchent vers lui ---------- */
const pointeur = { x: -9999, y: -9999, actif: false };

/* ---------- Fils : ressorts amortis pilotés par le défilement, la souris et les clics ---------- */
const ressorts = [];
let tick = null, dernierY = 0, dernierT = 0, vitesse = 0, calme = 0;
function attirance(r) {
  if (!pointeur.actif || r.sansAttire) return 0;
  const b = r.el.getBoundingClientRect();
  const ex = b.left + b.width / 2, ey = b.top + b.height / 2;
  const R = Math.max(220, b.width * 0.85, b.height * 0.6);
  const d = Math.hypot(pointeur.x - ex, pointeur.y - ey);
  if (d >= R) return 0;
  return -borne((pointeur.x - ex) / R, -1, 1) * (1 - d / R) * r.max * 2.6;
}
function boucleFils() {
  const t = performance.now(), dt = Math.min(0.05, Math.max(0.001, (t - dernierT) / 1000));
  const y = window.scrollY;
  const v = (y - dernierY) / dt;
  dernierY = y; dernierT = t;
  vitesse += (v - vitesse) * Math.min(1, dt * 10);
  let actifs = 0;
  for (const r of ressorts) {
    if (!r.visible) continue;
    const cible = borne(-vitesse * 0.0022 * r.force + attirance(r), -r.max, r.max);
    const acc = 34 * (cible - r.a) - 5.2 * r.v;
    r.v += acc * dt; r.a += r.v * dt;
    if (Math.abs(r.a - cible) > 0.01 || Math.abs(r.v) > 0.01) actifs++;
    const a = Math.abs(r.a) < 0.005 ? 0 : r.a;
    if (a !== r.dernier) { r.el.style.transform = a ? `rotate(${a.toFixed(3)}deg)` : ''; r.dernier = a; }
    if (r.jy || r.jv) {
      const ay = 150 * -r.jy - 10 * r.jv;
      r.jv += ay * dt; r.jy += r.jv * dt;
      if (Math.abs(r.jy) < 0.05 && Math.abs(r.jv) < 0.5) { r.jy = 0; r.jv = 0; }
      r.el.style.translate = r.jy ? `0 ${r.jy.toFixed(2)}px` : '';
      actifs++;
    }
  }
  calme = Math.abs(vitesse) < 2 && !actifs ? calme + dt : 0;
  if (calme > 0.4) { gsap.ticker.remove(boucleFils); tick = null; vitesse = 0; }
}
function reveillerFils() {
  if (tick || !gsap) return;
  dernierY = window.scrollY; dernierT = performance.now(); calme = 0;
  tick = gsap.ticker.add(boucleFils);
}
function initFils() {
  const vus = new IntersectionObserver((es) => es.forEach((e) => { const r = ressorts.find((x) => x.el === e.target); if (r) r.visible = e.isIntersecting; }), { rootMargin: '20% 0px' });
  $$('[data-effet="fils"]').forEach((el) => {
    /* Au plus 24 px de déplacement au bas de l'élément (2° au plus) : un long fil (titre) tangue moins qu'une carte. */
    const pivot = parseFloat(getComputedStyle(el).transformOrigin.split(' ')[1]) || -180;
    const max = Math.min(2, (24 / Math.max(40, Math.abs(pivot) + el.offsetHeight)) * 57.3);
    const r = { el, force: parseFloat(el.dataset.filsForce || '1'), max, a: 0, v: 0, jy: 0, jv: 0, visible: false, dernier: null };
    ressorts.push(r);
    vus.observe(el);
    /* Clic ou toucher sur un élément suspendu (hors lien et bouton) : il saute au bout de ses fils. */
    el.addEventListener('pointerdown', (e) => {
      if (interactif(e.target)) return;
      r.jv = -230; r.v += (Math.random() < 0.5 ? -1 : 1) * 26;
      reveillerFils();
    });
  });
  window.addEventListener('scroll', reveillerFils, { passive: true });
  if (sourisFine()) {
    window.addEventListener('pointermove', (e) => {
      if (e.pointerType !== 'mouse') return;
      pointeur.x = e.clientX; pointeur.y = e.clientY; pointeur.actif = true;
      reveillerFils();
    }, { passive: true });
    document.documentElement.addEventListener('mouseleave', () => { pointeur.actif = false; reveillerFils(); });
  }
}

/* ---------- Pantin de l'ouverture : croix de bois, deux fils, logo en pendule ---------- */
let saluer = () => {};
function initPantin() {
  const p = $('[data-effet="pantin"]'); if (!p || !gsap) return;
  const hero = p.closest('section') || p;
  const croix = $('.hero-croix', p), logo = $('[data-pantin-logo]', p), fils = $$('.pantin-fil', p);
  if (!croix || !logo || fils.length < 2) return;
  let G;
  const mesurer = () => {
    const W = p.clientWidth, T = parseFloat(getComputedStyle(p).paddingTop) || 0;
    const cw = W * 0.7556, ch = cw * 0.1, cx = W / 2, cy = ch / 2;
    G = { W, cx, cy, ring: { x: cw * 0.45, y: ch * 11 / 40 }, attache: { x: W * 0.34, y: T + 3 - cy }, L: Math.max(40, T + logo.offsetHeight / 2 - cy),
      max: (ordinateur() ? 8 : 2.5) * Math.PI / 180, idle: ordinateur() ? 16 : 6 };
    logo.style.transformOrigin = `50% ${(cy - T).toFixed(1)}px`;
    fils.forEach((f) => { f.style.left = '0'; f.style.top = '0'; });
  };
  mesurer();
  new ResizeObserver(mesurer).observe(p);

  let dx = 0, vx = 0, phi = 0, th = 0, om = 0, jy = 0, jv = 0, sy = window.scrollY, vs = 0, cibleSouris = 0, dedans = false, t0 = performance.now();
  const pas = (temps, dtMs) => {
    const dt = Math.min(0.04, Math.max(0.001, dtMs / 1000)), t = (performance.now() - t0) / 1000;
    const idle = Math.sin(t * 1.15), idle2 = Math.sin(t * 0.9 + 0.7);
    const cible = (dedans ? cibleSouris : 0) + idle * G.idle;
    const ax = 55 * (cible - dx) - 14.8 * vx;
    vx += ax * dt; dx += vx * dt;
    phi += (borne(vx * 0.03, -9, 9) + idle2 * 2 - phi) * Math.min(1, dt * 8);
    const y = window.scrollY; vs += ((y - sy) / dt - vs) * Math.min(1, dt * 10); sy = y;
    const alpha = -34 * Math.sin(th) - 3.4 * om - (ax / G.L) * Math.cos(th) - vs * 0.0004;
    om += alpha * dt; th += om * dt;
    if (Math.abs(th) > G.max) { th = Math.sign(th) * G.max; om *= -0.3; }
    const ay = 160 * -jy - 9 * jv; jv += ay * dt; jy += jv * dt;
    const cy = jy * 0.25;
    croix.style.transform = `translate(${dx.toFixed(2)}px, ${cy.toFixed(2)}px) rotate(${phi.toFixed(3)}deg)`;
    logo.style.transform = `translate(${dx.toFixed(2)}px, ${jy.toFixed(2)}px) rotate(${(th * 180 / Math.PI).toFixed(3)}deg)`;
    const cp = Math.cos(phi * Math.PI / 180), sp = Math.sin(phi * Math.PI / 180), ct = Math.cos(th), st = Math.sin(th);
    fils.forEach((f, i) => {
      const s = i ? 1 : -1;
      const rx = G.cx + dx + s * G.ring.x * cp - G.ring.y * sp, ry = G.cy + cy + s * G.ring.x * sp + G.ring.y * cp;
      const axp = G.cx + dx + s * G.attache.x * ct - G.attache.y * st, ayp = G.cy + jy + s * G.attache.x * st + G.attache.y * ct;
      const ddx = axp - rx, ddy = ayp - ry;
      f.style.height = `${Math.hypot(ddx, ddy).toFixed(2)}px`;
      f.style.transform = `translate(${rx.toFixed(2)}px, ${ry.toFixed(2)}px) rotate(${Math.atan2(-ddx, ddy).toFixed(4)}rad)`;
    });
  };
  let actif = false;
  new IntersectionObserver(([e]) => {
    if (e.isIntersecting && !actif) { actif = true; gsap.ticker.add(pas); }
    else if (!e.isIntersecting && actif) { actif = false; gsap.ticker.remove(pas); }
  }).observe(p);

  /* Souris : la croix suit la position horizontale du pointeur, dans des limites qui gardent le logo dans l'écran. */
  if (sourisFine()) {
    hero.addEventListener('pointermove', (e) => {
      if (e.pointerType !== 'mouse') return;
      const r = p.getBoundingClientRect();
      const gauche = Math.max(0, Math.min(60, r.left - 12)), droite = Math.max(0, Math.min(120, window.innerWidth - r.right - 24));
      cibleSouris = borne((e.clientX - (r.left + r.width / 2)) * 0.16, -gauche, droite);
      dedans = true;
      if (Math.abs(cibleSouris) > 30) p.classList.add('joue');
    }, { passive: true });
    hero.addEventListener('pointerleave', () => { dedans = false; });
  }
  /* Clic ou toucher sur le logo : il saute. */
  saluer = (force = 1) => { jv = -340 * force; om += (Math.random() < 0.5 ? -1 : 1) * 1.1 * force; };
  logo.addEventListener('pointerdown', () => saluer(1));
}

/* ---------- Respiration de la photo d'ouverture (lent zoom, seulement à l'écran) ---------- */
function initRespiration() {
  const fig = $('.hero-media'); if (!fig || !gsap || !ST()) return;
  const tw = gsap.fromTo(fig, { scale: 1 }, { scale: 1.08, duration: 7, ease: 'sine.inOut', yoyo: true, repeat: -1, paused: true });
  ST().create({ trigger: fig.closest('section'), start: 'top bottom', end: 'bottom top', onToggle: (st) => (st.isActive ? tw.play() : tw.pause()) });
}

/* ---------- Perche : rangée qui glisse au défilement (ordinateur), au doigt sur téléphone ---------- */
function initPerche() {
  const perche = $('[data-effet="perche"]'), piste = perche && $('[data-perche-piste]', perche);
  if (!perche || !piste || !gsap || !ST()) return;
  const mm = gsap.matchMedia();
  mm.add('(min-width: 761px)', () => {
    const distance = () => Math.max(0, piste.scrollWidth - perche.clientWidth);
    const tw = gsap.fromTo(piste, { x: 0 }, {
      x: () => -distance(), ease: 'none',
      scrollTrigger: { trigger: perche.closest('section'), start: 'top 35%', end: 'bottom 10%', scrub: 0.6, invalidateOnRefresh: true },
    });
    piste.removeAttribute('tabindex'); piste.removeAttribute('role');
    /* Clavier : la page défile jusqu'à la carte qui reçoit le focus (la perche reste entière à l'écran) ;
       si la glissière ne l'amène pas dans l'écran à cette hauteur, la piste se décale le temps du clavier. */
    const recaler = () => { piste.style.transition = 'translate .4s'; piste.style.translate = ''; };
    const focus = (e) => {
      const carte = e.target.closest('.carte-spectacle'); const st = tw.scrollTrigger; if (!carte || !st) return;
      const d = distance(); if (!d) return;
      const cible = Math.min(d, Math.max(0, carte.offsetLeft + carte.offsetWidth / 2 - perche.clientWidth / 2));
      let y = st.start + (cible / d) * (st.end - st.start);
      const r = carte.getBoundingClientRect(), haut = r.top + window.scrollY, entete = 80;
      y = borne(y, haut + r.height + 16 - window.innerHeight, haut - entete);
      window.scrollTo(0, y);
      const p = borne((y - st.start) / (st.end - st.start), 0, 1), gauche = carte.offsetLeft - p * d;
      const marge = 24, maxi = perche.clientWidth - carte.offsetWidth - marge;
      const ecart = gauche < marge ? marge - gauche : gauche > maxi ? maxi - gauche : 0;
      piste.style.transition = 'translate .4s'; piste.style.translate = ecart ? `${Math.round(ecart)}px 0` : '';
    };
    const sortie = (e) => { if (!piste.contains(e.relatedTarget)) recaler(); };
    piste.addEventListener('focusin', focus);
    piste.addEventListener('focusout', sortie);
    window.addEventListener('wheel', recaler, { passive: true });
    return () => { piste.removeEventListener('focusin', focus); piste.removeEventListener('focusout', sortie); window.removeEventListener('wheel', recaler); piste.style.translate = ''; piste.setAttribute('tabindex', '0'); piste.setAttribute('role', 'region'); gsap.set(piste, { x: 0 }); };
  });
}

/* ---------- Ballon de Mr Fragile : appuyer pour gonfler, il éclate au maximum puis revient ---------- */
function initBallon() {
  const ballon = $('[data-effet="ballon"]'); if (!ballon || !gsap) return;
  const section = ballon.closest('section');
  const svg = $('.ballon-svg', ballon), corps = $('.ballon-corps', ballon), ficelle = $('.ballon-ficelle', ballon);
  const eclats = $('.ballon-eclats', ballon), pop = $('.ballon-pop', ballon), bouton = $('.ballon-bouton', ballon);
  /* Le ballon monte quand la section arrive ; son aide reste en place. */
  if (ST() && bouton) gsap.fromTo(bouton, { y: 110 }, { y: 0, ease: 'none', scrollTrigger: { trigger: section, start: 'top 95%', end: 'top 25%', scrub: 0.8, invalidateOnRefresh: true } });
  ressorts.push({ el: svg, force: 2.4, max: 10, a: 0, v: 0, jy: 0, jv: 0, visible: true, dernier: null, sansAttire: true });
  if (!corps || !bouton) return;
  gsap.set(corps, { transformOrigin: '50% 100%' });
  const echelle = gsap.quickSetter(corps, 'scale');
  const MAX = 1.8;
  let s = 1, appui = false, eclate = false, actif = false;
  const arreter = () => { if (actif) { gsap.ticker.remove(pas); actif = false; } };
  const lancer = () => { if (!actif) { gsap.ticker.add(pas); actif = true; } };
  function pas(temps, dtMs) {
    const dt = Math.min(0.05, dtMs / 1000);
    if (eclate) return arreter();
    s = appui ? s + dt * 0.55 * (1 + (s - 1) * 0.5) : Math.max(1, s - dt * 0.4);
    echelle(s + (s > 1.55 ? (Math.random() - 0.5) * 0.025 : 0));
    if (s >= MAX) return eclater();
    if (!appui && s <= 1) arreter();
  }
  function eclater() {
    eclate = true; appui = false; arreter();
    gsap.timeline({ onComplete: () => { s = 1; eclate = false; } })
      .to(corps, { scale: MAX * 1.12, opacity: 0, duration: 0.1, ease: 'power2.out' }, 0)
      .fromTo(eclats, { opacity: 1, scale: MAX * 0.75, svgOrigin: '60 136' }, { scale: MAX * 1.25, opacity: 0, duration: 0.5, ease: 'power2.out' }, 0)
      .fromTo(pop, { opacity: 1, scale: 0.5 }, { scale: 1.2, duration: 0.45, ease: 'back.out(3)' }, 0)
      .to(pop, { opacity: 0, duration: 0.3 }, 0.6)
      .to(ficelle, { y: 36, opacity: 0, duration: 0.5, ease: 'power2.in' }, 0)
      .set(corps, { scale: 0.12, opacity: 1 }, 1.05)
      .to(ficelle, { y: 0, opacity: 1, duration: 0.4 }, 1.05)
      .to(corps, { scale: 1, duration: 1.1, ease: 'elastic.out(1, 0.5)' }, 1.1);
    const r = ressorts.find((x) => x.el === svg); if (r) { r.v += 60; reveillerFils(); }
  }
  bouton.addEventListener('pointerdown', (e) => {
    if (eclate) return;
    appui = true; lancer();
    try { bouton.setPointerCapture(e.pointerId); } catch {}
  });
  ['pointerup', 'pointercancel', 'lostpointercapture'].forEach((t) => bouton.addEventListener(t, () => { appui = false; }));
  bouton.addEventListener('contextmenu', (e) => e.preventDefault());
  /* Clavier : chaque Entrée ou espace gonfle d'un cran. */
  bouton.addEventListener('click', (e) => {
    if (e.detail !== 0 || eclate) return;
    s += 0.2; echelle(s);
    if (s >= MAX) eclater(); else lancer();
  });
}

/* ---------- Tournée : points allumés dans l'ordre des dates, dates d'une ville au survol ou au toucher ---------- */
function initTournee() {
  $$('[data-effet="tournee"]').forEach((section) => {
    const points = $$('.tournee-point', section).sort((a, b) => a.dataset.ordre - b.dataset.ordre);
    const annee = $('[data-tournee-annee]', section);
    if (!points.length || !gsap || !ST()) return;
    const maj = (p) => {
      const n = Math.round(p * points.length);
      points.forEach((pt, i) => { pt.classList.toggle('allume', i < n); pt.classList.toggle('recent', i === n - 1); });
      if (annee) annee.textContent = n ? points[n - 1].dataset.annee : points[0].dataset.annee;
    };
    ST().create({ trigger: $('.tournee-visuel', section) || section, start: 'top 80%', end: 'bottom 45%', onUpdate: (s) => maj(s.progress), onRefresh: (s) => maj(s.progress) });
    section.dataset.pret = '1';
  });
  $$('.tournee-cadre').forEach((cadre) => {
    const svg = $('svg', cadre), bulle = $('.tournee-bulle', cadre);
    if (!svg || !bulle) return;
    const pos = $$('.tournee-point', cadre).map((pt) => {
      const m = /translate\(([-\d.]+)[ ,]+([-\d.]+)\)/.exec(pt.getAttribute('transform') || '');
      return m && { pt, x: +m[1], y: +m[2] };
    }).filter(Boolean);
    let actuel = null;
    const cacher = () => { if (actuel) actuel.pt.classList.remove('survol'); actuel = null; bulle.hidden = true; };
    const montrer = (clientX, clientY) => {
      const ctm = svg.getScreenCTM(); if (!ctm) return;
      const q = new DOMPoint(clientX, clientY).matrixTransform(ctm.inverse());
      let best = null, bd = 80;
      for (const o of pos) { const d = Math.hypot(o.x - q.x, o.y - q.y); if (d < bd) { bd = d; best = o; } }
      if (!best) return cacher();
      if (best === actuel) return;
      if (actuel) actuel.pt.classList.remove('survol');
      actuel = best; best.pt.classList.add('survol');
      const fort = document.createElement('strong'); fort.textContent = best.pt.dataset.ville;
      bulle.replaceChildren(fort, document.createTextNode(best.pt.dataset.infos || ''));
      bulle.hidden = false;
      const ecran = new DOMPoint(best.x, best.y).matrixTransform(ctm), c = cadre.getBoundingClientRect();
      const demi = bulle.offsetWidth / 2 + 4;
      bulle.style.left = `${borne(ecran.x - c.left, demi, c.width - demi)}px`;
      bulle.style.top = `${ecran.y - c.top}px`;
      bulle.style.translate = ecran.y - c.top < bulle.offsetHeight + 30 ? '-50% 18px' : '';
    };
    svg.addEventListener('pointermove', (e) => { if (e.pointerType === 'mouse') montrer(e.clientX, e.clientY); });
    svg.addEventListener('pointerleave', (e) => { if (e.pointerType === 'mouse') cacher(); });
    svg.addEventListener('click', (e) => montrer(e.clientX, e.clientY));
    document.addEventListener('pointerdown', (e) => { if (!cadre.contains(e.target)) cacher(); });
  });
}

/* ---------- Filtres du répertoire ---------- */
function initFiltres() {
  const boutons = $$('button[data-filtre]'); const cartes = $$('[data-carte-filtre], .grille-cartes .carte-spectacle--blokus');
  const statut = $('[data-filtre-statut]'); if (!boutons.length) return;
  boutons.forEach((b) => b.addEventListener('click', () => {
    const f = b.dataset.filtre;
    boutons.forEach((x) => x.setAttribute('aria-pressed', String(x === b)));
    let n = 0;
    cartes.forEach((c) => { const ok = f === 'tous' || c.dataset.public === f; c.classList.toggle('cache-filtre', !ok); if (ok) n++; });
    if (statut) statut.textContent = `${n} ${n > 1 ? 'spectacles' : 'spectacle'}`;
    if (gsap) gsap.fromTo(cartes.filter((c) => !c.classList.contains('cache-filtre')), { opacity: 0 }, { opacity: 1, duration: 0.35, stagger: 0.04, clearProps: 'opacity' });
    reveillerFils();
  }));
}

/* ---------- Croix de marionnettiste (souris) ---------- */
function initCroix() {
  if (!sourisFine() || !gsap) return;
  const el = document.createElement('div');
  el.className = 'croix'; el.setAttribute('aria-hidden', 'true'); el.setAttribute('data-souris', ''); el.setAttribute('data-audit-ignorer', '');
  el.innerHTML = '<svg viewBox="0 0 46 74"><path d="M4 10h38M23 2v20" stroke="currentColor" stroke-width="3.2" stroke-linecap="round"/><path d="M6 10v58M40 10v58M23 22v48" stroke="currentColor" stroke-width=".9" opacity=".55"/></svg>';
  document.body.appendChild(el);
  let x = -100, y = -100, cx = -100, cy = -100, actif = null;
  const pas = () => {
    cx += (x - cx) * 0.22; cy += (y - cy) * 0.22;
    el.style.transform = `translate(${(cx - 23).toFixed(1)}px, ${(cy - 76).toFixed(1)}px) rotate(${((x - cx) * 0.25).toFixed(2)}deg)`;
    if (Math.abs(x - cx) < 0.3 && Math.abs(y - cy) < 0.3) { cx = x; cy = y; el.style.transform = `translate(${cx - 23}px, ${cy - 76}px)`; gsap.ticker.remove(pas); actif = null; }
  };
  window.addEventListener('pointermove', (e) => {
    if (e.pointerType !== 'mouse') return;
    x = e.clientX; y = e.clientY;
    if (cx < -50) { cx = x; cy = y; }
    document.documentElement.classList.toggle('croix-active', !e.target.closest('input, textarea, select, [data-menu]'));
    if (!actif) actif = gsap.ticker.add(pas);
  }, { passive: true });
  document.addEventListener('mouseleave', () => document.documentElement.classList.remove('croix-active'));
}

/* ---------- Premier écran : lignes du titre, trait dessiné sous le mot rouge, textes ---------- */
const lignes = () => $$('main .hero-ligne');
const traits = () => $$('main > section:first-child .trait path');
const textes = () => $$('main > section:first-child [data-anime="gsap"]');
function premierEcran(tl, t0) {
  if (lignes().length) tl.fromTo(lignes(), { yPercent: 140, y: 0 }, { yPercent: 0, y: 0, duration: 0.9, stagger: 0.1, ease: 'power4.out' }, t0);
  if (traits().length) tl.fromTo(traits(), { strokeDashoffset: 1 }, { strokeDashoffset: 0, duration: 0.45, stagger: 0.15, ease: 'power2.inOut' }, t0 + 0.5);
  if (textes().length) tl.fromTo(textes(), { y: 18, opacity: 0 }, { y: 0, opacity: 1, duration: 0.6, stagger: 0.08, ease: 'power3.out' }, t0 + 0.2);
  return tl;
}

demarrer({
  preparer() {
    initFils();
    initPantin();
    initRespiration();
    initPerche();
    initBallon();
    initTournee();
    initFiltres();
    initCroix();
  },
  /* Intro (2,3 s) : poursuite, logo qui descend sur ses fils et rebondit, puis glisse vers le logo de la page
     (versObjet) et la lumière s'ouvre sur elle. versObjet mesure le logo à sa place finale : il est appelé avant la descente.
     Sur l'accueil, le logo salue une fois posé : il saute au bout de ses fils. */
  jouer() {
    if (!gsap) return null;
    const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });
    versObjet(tl, { a: 1.0, duree: 0.45, ouverture: 0.6 });
    tl.fromTo('.intro-poursuite', { opacity: 0, scale: 0.6 }, { opacity: 1, scale: 1, duration: 0.7 }, 0)
      .fromTo('.intro-pantin', { y: () => -window.innerHeight * 0.75, rotation: -4 }, { y: 0, rotation: 0, duration: 0.85, ease: 'elastic.out(1, 0.45)' }, 0.1)
      .fromTo('.ouverture-ligne', { opacity: 0, y: 10 }, { opacity: 1, y: 0, duration: 0.3 }, 0.5)
      .to('.ouverture-ligne, .intro-fil', { opacity: 0, duration: 0.25 }, 0.9)
      .to('.intro-poursuite', { opacity: 0, duration: 0.4 }, 1.15);
    gsap.delayedCall(2.7, () => saluer(0.8));
    return premierEcran(tl, 1.4);
  },
  etatFinal() {
    if (!gsap) return;
    gsap.set(lignes(), { yPercent: 0, y: 0 });
    gsap.set(traits(), { strokeDashoffset: 0 });
    gsap.set(textes(), { y: 0, opacity: 1 });
  },
  arrivee() {
    if (!gsap) return;
    premierEcran(gsap.timeline({ delay: 0.15 }), 0);
    gsap.delayedCall(1.4, () => saluer(0.7));
  },
});
