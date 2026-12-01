/* Carte de la tournée : contours des pays (Natural Earth via world-atlas, 1:50m) projetés sur le cadre
   des lieux joués, et positions des villes. Écrit donnees/carte.json. Lancé une fois : node outils/carte.mjs <countries-50m.json> <topojson-client.js> */
import fs from 'node:fs';
import { createRequire } from 'node:module';
const [,, fichier, client] = process.argv;
const require = createRequire(import.meta.url);
const topo = require(client);
const monde = JSON.parse(fs.readFileSync(fichier, 'utf8'));
const pays = topo.feature(monde, monde.objects.countries).features;
const W = 1000, lon0 = -0.6, lon1 = 8.4, lat0 = 46.5, lat1 = 51.7;
const k = Math.cos((49.2 * Math.PI) / 180);
const H = Math.round((W * (lat1 - lat0)) / ((lon1 - lon0) * k));
const px = (lon, lat) => [+(((lon - lon0) / (lon1 - lon0)) * W).toFixed(1), +(((lat1 - lat) / (lat1 - lat0)) * H).toFixed(1)];
const garder = { '056': 'BE', '250': 'FR', '528': 'NL', '442': 'LU', '276': 'DE', '756': 'CH' };
const anneau = (r) => { let d = '', prec = null; for (const [lo, la] of r) { const [x, y] = px(lo, la); if (prec && Math.hypot(x - prec[0], y - prec[1]) < 1.2) continue; d += (d ? 'L' : 'M') + x + ' ' + y; prec = [x, y]; } return d + 'Z'; };
const sortie = [];
for (const f of pays) {
  const code = garder[f.id]; if (!code) continue;
  const polys = f.geometry.type === 'Polygon' ? [f.geometry.coordinates] : f.geometry.coordinates;
  const d = polys.filter((p) => p[0].some(([lo, la]) => lo > lon0 - 3 && lo < lon1 + 3 && la > lat0 - 3 && la < lat1 + 3)).map((p) => p.map(anneau).join('')).join('');
  sortie.push({ code, d });
}
const villes = {
  'Bruxelles': [4.35, 50.85], 'Malines': [4.48, 51.03], 'Ittre': [4.26, 50.64], 'Liège': [5.57, 50.63], 'Charleville-Mézières': [4.72, 49.77],
  'Le Mans': [0.2, 48.0], 'Sambreville': [4.62, 50.44], 'Manage': [4.23, 50.5], 'Libramont': [5.38, 49.92], 'Tournai': [3.39, 50.61],
  'Berne': [7.45, 46.95], 'Herve': [5.79, 50.64], 'Bièvre': [5.02, 49.94], 'Beauvechain': [4.77, 50.78], 'Revin': [4.64, 49.94],
  'Jodoigne': [4.87, 50.72], 'Aubange': [5.8, 49.57], 'Leuze-en-Hainaut': [3.62, 50.6], 'Rochefort': [5.22, 50.16], 'Fumay': [4.71, 49.99],
  'Hannut': [5.08, 50.67], 'Vrigne-aux-Bois': [4.86, 49.73], 'Braine-le-Comte': [4.14, 50.61], 'Frameries': [3.89, 50.41],
};
const lieux = Object.fromEntries(Object.entries(villes).map(([v, [lo, la]]) => [v, px(lo, la)]));
fs.writeFileSync('donnees/carte.json', JSON.stringify({ largeur: W, hauteur: H, pays: sortie, lieux }));
console.log('carte', W, H, sortie.map((p) => p.code + ':' + p.d.length).join(' '));
