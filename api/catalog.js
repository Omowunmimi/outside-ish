// GET /api/catalog: directory places around each Outsideish neighbourhood, sorted into the app's categories.
// One upstream call per neighbourhood, cached at Vercel's edge for a day.
const { call, fail } = require('../lib/pipeline');
const { mapCatalogPlace } = require('../lib/catalog-map');

const HOODS = { ikeja: [6.6018, 3.3515], gbagada: [6.5531, 3.3906], yaba: [6.5095, 3.3711], surulere: [6.4969, 3.3536],
  lagosisland: [6.4541, 3.3947], ikoyi: [6.4520, 3.4350], vi: [6.4281, 3.4219], lekki: [6.4474, 3.4723] };
const PER_HOOD = 14;
// Area names in an address. If the address names a different part of Lagos from where the pin sits, the pin is
// probably wrong, so the place is left out. Areas outside the map leave it out too.
const AREAS = [[/victoria island|\bv\.?i\b|oniru|adeola odeku|ajose adeogun|akin adesola|kofo abayomi|ozumba/i, 'vi'],
  [/lagos island|\bmarina\b|broad street|idumota|balogun|obalende|onikan|tafawa balewa/i, 'lagosisland'],
  [/ikoyi|awolowo road|bourdillon|parkview|banana island|osborne/i, 'ikoyi'], [/lekki|admiralty|chevron|ikate|elegushi|agungi|osapa/i, 'lekki'],
  [/\bikeja\b|allen avenue|opebi|alausa|awolowo way|toyin street|oregun|adeniyi jones/i, 'ikeja'], [/gbagada|ifako|soluyi/i, 'gbagada'],
  [/\byaba\b|akoka|sabo|ebute.?metta|herbert macaulay|alagomeji/i, 'yaba'], [/surulere|adeniran ogunsanya|bode thomas|ojuelegba|aguda|itire/i, 'surulere']];
const ELSEWHERE = /\bajah\b|sangotedo|ikorodu|festac|agege|ikotun|egbeda|badagry|epe\b|ibeju|ojo\b|alimosho|ogba|ojodu|berger|magodo|ketu|ojota|maryland|ilupeju|mushin|oshodi|apapa|ajegunle|isolo|okota|ago palace|amuwo|abuja|ibadan|ogun state|ota\b/i;
function addressAgrees(addr, hood) { const a = String(addr || ''); if (ELSEWHERE.test(a)) return false; const named = AREAS.filter(([re]) => re.test(a)).map(([, h]) => h); return !named.length || named.includes(hood); }
function nearest(lat, lon) { let best = { hood: null, km: 1e9 }; for (const [h, [a, b]] of Object.entries(HOODS)) { const km = Math.hypot((lat - a) * 111, (lon - b) * 111 * Math.cos(a * Math.PI / 180)); if (km < best.km) best = { hood: h, km }; } return best; }

module.exports = async (req, res) => {
  try {
    const seen = new Set(), places = [];
    const pages = await Promise.all(Object.entries(HOODS).map(([hood, [lat, lon]]) =>
      call('/places', { lat, lon, radius_km: 2.5, limit: 100 }).then(p => [hood, p.items || []]).catch(() => [hood, []])));
    let all = pages.flatMap(([, items]) => items);
    // Data quality: several places sharing one exact point are placeholder locations, and places with no street
    // address are often placed wrongly. Leave both out rather than put them in the wrong part of Lagos.
    const pts = {}; all.forEach(r => { const k = Number(r.lat).toFixed(5) + ',' + Number(r.lon).toFixed(5); pts[k] = (pts[k] || new Set()).add(String(r.source_id || r.name)); });
    const STREETY = /\d|\b(st|street|rd|road|way|wy|ave|avenue|close|cres|crescent|drive|dr|mall|centre|center|plaza|lane|ln|terminal|jetty)\b/i;
    // A one-word name that is just the street it sits on ("Bourdillon" on Bourdillon St) is not a place to go.
    const justStreet = r => { const n = String(r.name || '').trim().toLowerCase(); return !/\s/.test(n) && String(r.address || '').toLowerCase().startsWith(n); };
    all = all.filter(r => !justStreet(r) && STREETY.test(String(r.address || '')) && pts[Number(r.lat).toFixed(5) + ',' + Number(r.lon).toFixed(5)].size === 1);
    const base = n => n.toLowerCase().replace(/['’]/g, '').replace(/\b(lagos|ikeja|yaba|surulere|gbagada|ikoyi|lekki|vi|victoria island|island|phase 1|branch|outlet)\b/g, '').replace(/[^a-z0-9]+/g, ' ').trim();
    for (const [hood] of pages) {
      const items = all;
      // The API can return places outside the radius asked for, so file each place under its nearest neighbourhood
      // and skip anything more than 3 km from all of them, or whose address names another area.
      const mapped = items.map(r => mapCatalogPlace(r, hood)).filter(Boolean).map(p => { const n = nearest(p.lat, p.lon); return n.km <= 3 && addressAgrees(p.address, n.hood) ? { ...p, hood: n.hood } : null; })
        .filter(p => p && p.hood === hood && !seen.has(p.id) && !seen.has(base(p.name)));
      mapped.sort((a, b) => (b.confidence ?? 0.6) - (a.confidence ?? 0.6));
      // Within a neighbourhood, one branch per brand: 'Filmhouse Cinemas IMAX' and 'Filmhouse IMAX Lekki' are one place.
      const first = n => (base(n).replace(/^the /, '').split(' ')[0] || '');
      const local = new Set(); for (let i = mapped.length - 1; i >= 0; i--) { const k = base(mapped[i].name), f = first(mapped[i].name); if (local.has(k) || (f.length >= 5 && local.has('#' + f))) mapped.splice(i, 1); else { local.add(k); local.add('#' + f); } }
      // Keep a mix: take one of each category in turn until the neighbourhood is full.
      const byCat = {}; mapped.forEach(p => (byCat[p.cat] = byCat[p.cat] || []).push(p));
      const picked = []; let added = true;
      while (picked.length < PER_HOOD && added) { added = false; for (const c of Object.keys(byCat)) { const p = byCat[c].shift(); if (p && picked.length < PER_HOOD) { picked.push(p); added = true; } } }
      picked.forEach(p => { seen.add(p.id); seen.add(base(p.name)); delete p.confidence; places.push(p); });
    }
    if (!places.length && pages.every(([, i]) => !i.length)) throw Object.assign(new Error('The places API returned nothing'), { status: 502 });
    res.setHeader('Cache-Control', 'public, s-maxage=86400, stale-while-revalidate=604800');
    return res.status(200).json({ updated: new Date().toISOString(), count: places.length, places });
  } catch (err) { return fail(res, err); }
};
