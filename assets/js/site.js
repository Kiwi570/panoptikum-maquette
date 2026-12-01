/* Effets propres à Panoptikum (le socle gère ouverture, voile, en-tête, menu, apparitions et bibliothèque d'effets).
   - fils     : les éléments suspendus se balancent selon la vitesse du défilement (ressort amorti), puis se posent.
   - perche   : le répertoire, suspendu à une perche, glisse à l'horizontale pendant que la section passe.
   - ballon   : le ballon de Mr Fragile monte au fil du défilement et tangue sur sa ficelle.
   - tournee  : les lieux joués s'allument dans l'ordre des dates ; l'année défile à côté.
   - croix    : curseur en croix de marionnettiste (souris seulement).
   Intro : une poursuite s'allume, le logo descend au bout de ses fils, rebondit, puis glisse jusqu'au logo de la page. */
import { demarrer, etat, versObjet } from './socle/index.js?v=1';

const gsap = window.gsap;
const ST = () => window.ScrollTrigger;
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const ordinateur = () => window.matchMedia('(min-width: 761px)').matches;

/* ---------- Fils : ressorts amortis pilotés par la vitesse du défilement ---------- */
const ressorts = [];
let tick = null, dernierY = 0, dernierT = 0, vitesse = 0, calme = 0;
function boucleFils() {
  const t = performance.now(), dt = Math.min(0.05, Math.max(0.001, (t - dernierT) / 1000));
  const y = window.scrollY;
  const v = (y - dernierY) / dt;
  dernierY = y; dernierT = t;
  vitesse += (v - vitesse) * Math.min(1, dt * 10);
  let actifs = 0;
  for (const r of ressorts) {
    if (!r.visible) continue;
    const repos = r.repos ? r.repos * Math.sin(t / 1000 * 1.25 + r.phase) : 0;
    if (r.repos) actifs++;
    const cible = Math.max(-r.max, Math.min(r.max, -vitesse * 0.0022 * r.force + repos));
    const acc = 34 * (cible - r.a) - 5.2 * r.v;
    r.v += acc * dt; r.a += r.v * dt;
    if (Math.abs(r.a) > 0.01 || Math.abs(r.v) > 0.01) actifs++;
    const a = Math.abs(r.a) < 0.005 ? 0 : r.a;
    if (a !== r.dernier) { r.el.style.transform = a ? `rotate(${a.toFixed(3)}deg)` : ''; r.dernier = a; }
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
    /* Au plus 36 px de déplacement au bas de l'élément : un long fil (logo, titre) tangue moins qu'une carte. */
    const pivot = parseFloat(getComputedStyle(el).transformOrigin.split(' ')[1]) || -180;
    const max = Math.min(2, (24 / Math.max(40, Math.abs(pivot) + el.offsetHeight)) * 57.3);
    const repos = el.dataset.filsRepos ? Math.min(max * 0.6, parseFloat(el.dataset.filsRepos)) : 0;
    ressorts.push({ el, force: parseFloat(el.dataset.filsForce || '1'), max, repos, phase: Math.random() * 6, a: 0, v: 0, visible: false, dernier: null });
    vus.observe(el);
  });
  window.addEventListener('scroll', reveillerFils, { passive: true });
  /* Les éléments « au repos » (logo de l'accueil, titres des fiches) tanguent doucement tout seuls tant qu'ils sont à l'écran. */
  if (ressorts.some((r) => r.repos)) new IntersectionObserver((es) => { if (es.some((e) => e.isIntersecting)) reveillerFils(); }).observe(ressorts.find((r) => r.repos).el);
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
      scrollTrigger: { trigger: perche.closest('section'), start: 'top 85%', end: 'bottom 15%', scrub: 0.6, invalidateOnRefresh: true },
    });
    piste.removeAttribute('tabindex'); piste.removeAttribute('role');
    /* Clavier : une carte qui reçoit le focus est ramenée dans l'écran. */
    const focus = (e) => {
      const carte = e.target.closest('.carte-spectacle'); const st = tw.scrollTrigger; if (!carte || !st) return;
      const d = distance(); if (!d) return;
      const cible = Math.min(d, Math.max(0, carte.offsetLeft + carte.offsetWidth / 2 - perche.clientWidth / 2));
      window.scrollTo(0, st.start + (cible / d) * (st.end - st.start));
    };
    piste.addEventListener('focusin', focus);
    return () => { piste.removeEventListener('focusin', focus); piste.setAttribute('tabindex', '0'); piste.setAttribute('role', 'region'); gsap.set(piste, { x: 0 }); };
  });
}

/* ---------- Ballon de Mr Fragile ---------- */
function initBallon() {
  const ballon = $('[data-effet="ballon"]'); if (!ballon || !gsap || !ST()) return;
  const section = ballon.closest('section');
  gsap.fromTo(ballon, { y: () => section.offsetHeight * 0.95 }, {
    y: () => section.offsetHeight * 0.06, ease: 'none',
    scrollTrigger: { trigger: section, start: 'top 90%', end: 'bottom 40%', scrub: 0.8, invalidateOnRefresh: true },
  });
  const svg = $('.ballon-svg', ballon);
  ressorts.push({ el: svg, force: 2.4, max: 14, a: 0, v: 0, visible: true, dernier: null });
}

/* ---------- Tournée : points allumés dans l'ordre des dates ---------- */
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
  if (!window.matchMedia('(hover: hover) and (pointer: fine)').matches || !gsap) return;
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

/* ---------- Premier écran : lignes du titre et textes ---------- */
const lignes = () => $$('main .hero-ligne');
const textes = () => $$('main > section:first-child [data-anime="gsap"]');
function premierEcran(tl, t0) {
  if (lignes().length) tl.fromTo(lignes(), { yPercent: 140, y: 0 }, { yPercent: 0, y: 0, duration: 0.9, stagger: 0.1, ease: 'power4.out' }, t0);
  if (textes().length) tl.fromTo(textes(), { y: 18, opacity: 0 }, { y: 0, opacity: 1, duration: 0.6, stagger: 0.08, ease: 'power3.out' }, t0 + 0.2);
  return tl;
}

demarrer({
  preparer() {
    initFils();
    initRespiration();
    initPerche();
    initBallon();
    initTournee();
    initFiltres();
    initCroix();
  },
  /* Intro (2,3 s) : poursuite, logo qui descend sur ses fils et rebondit, puis glisse vers le logo de la page
     (versObjet) et la lumière s'ouvre sur elle. versObjet mesure le logo à sa place finale : il est appelé avant la descente. */
  jouer() {
    if (!gsap) return null;
    const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });
    versObjet(tl, { a: 1.0, duree: 0.45, ouverture: 0.6 });
    tl.fromTo('.intro-poursuite', { opacity: 0, scale: 0.6 }, { opacity: 1, scale: 1, duration: 0.7 }, 0)
      .fromTo('.intro-pantin', { y: () => -window.innerHeight * 0.75, rotation: -4 }, { y: 0, rotation: 0, duration: 0.85, ease: 'elastic.out(1, 0.45)' }, 0.1)
      .fromTo('.ouverture-ligne', { opacity: 0, y: 10 }, { opacity: 1, y: 0, duration: 0.3 }, 0.5)
      .to('.ouverture-ligne, .intro-fil', { opacity: 0, duration: 0.25 }, 0.9)
      .to('.intro-poursuite', { opacity: 0, duration: 0.4 }, 1.15);
    return premierEcran(tl, 1.4);
  },
  etatFinal() {
    if (!gsap) return;
    gsap.set(lignes(), { yPercent: 0, y: 0 });
    gsap.set(textes(), { y: 0, opacity: 1 });
  },
  arrivee() {
    if (!gsap) return;
    premierEcran(gsap.timeline({ delay: 0.15 }), 0);
  },
});
