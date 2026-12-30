// GET /api/places?q=&category=&lat=&lon=&radius_km=&limit=
// Searches the open places directory from the pipeline. Without lat/lon it searches around central Lagos.
const { call, fail, LAGOS } = require('../lib/pipeline');
const { mapPlace } = require('../lib/places-map');
const num = (v, lo, hi) => { const n = Number(v); return Number.isFinite(n) ? Math.min(hi, Math.max(lo, n)) : null; };

module.exports = async (req, res) => {
  try {
    const q = (req.query || {});
    const lat = num(q.lat, -90, 90), lon = num(q.lon, -180, 180);
    const params = {
      q: String(q.q || '').slice(0, 80) || undefined,
      category: String(q.category || '').slice(0, 40) || undefined,
      lat: lat ?? LAGOS.lat, lon: lon ?? LAGOS.lon,
      radius_km: num(q.radius_km, 0.5, 100) ?? (lat == null ? 40 : 5),
      limit: num(q.limit, 1, 50) ?? 12,
    };
    const page = await call('/places', params);
    const places = (page.items || []).map(mapPlace).filter(Boolean);
    res.setHeader('Cache-Control', 'public, s-maxage=86400, stale-while-revalidate=604800');
    return res.status(200).json({ attribution: page.attribution || '', total: page.total || places.length, places });
  } catch (err) { return fail(res, err); }
};
