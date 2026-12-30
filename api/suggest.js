// GET /api/suggest?day=YYYY-MM-DD&days=1-3&budget=NAIRA
// Ideas from the pipeline for a day out in Lagos: events, plus places grouped by category.
const { call, fail, lagosToday } = require('../lib/pipeline');
const clean = s => (s == null ? '' : String(s)).replace(/\s+/g, ' ').trim();
const MON = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'], DAY = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
function when(s) { const m = clean(s).match(/^(\d{4})-(\d{2})-(\d{2})(?:T(\d{2}):(\d{2}))?/); if (!m) return ''; const d = new Date(Date.UTC(+m[1], +m[2] - 1, +m[3]));
  let t = ''; if (m[4]) { let h = +m[4]; const ap = h >= 12 ? 'pm' : 'am'; h = h % 12 || 12; t = ', ' + (m[5] === '00' ? `${h}${ap}` : `${h}:${m[5]}${ap}`); }
  return `${DAY[d.getUTCDay()]} ${+m[3]} ${MON[+m[2] - 1]}${t}`; }
const safe = u => (/^https?:\/\//i.test(clean(u)) ? clean(u) : '');
const pretty = s => clean(s).replace(/_/g, ' ').replace(/\b\w/g, c => c.toUpperCase());

module.exports = async (req, res) => {
  try {
    const q = req.query || {};
    const day = /^\d{4}-\d{2}-\d{2}$/.test(q.day || '') ? q.day : lagosToday();
    const days = Math.min(3, Math.max(1, parseInt(q.days, 10) || 1));
    const budget = Number(q.budget); 
    const s = await call('/suggest', { city: 'lagos', day, days, budget: Number.isFinite(budget) && budget > 0 && budget < 1e8 ? budget : undefined });
    const events = (s.events || []).filter(e => clean(e.title)).slice(0, 8).map(e => ({
      name: clean(e.title), when: when(e.start), date: (clean(e.start).match(/^\d{4}-\d{2}-\d{2}/) || [''])[0], where: clean(e.venue) || 'Venue not listed yet',
      price: e.price_min == null ? 'Price not listed yet' : Number(e.price_min) === 0 ? 'Free' : 'From ₦' + Math.round(Number(e.price_min)).toLocaleString('en-NG'),
      url: safe(e.url) }));
    const groups = Object.entries(s.places || {}).map(([cat, list]) => ({ category: pretty(cat) || 'Places',
      places: (list || []).filter(p => clean(p.name) && Number.isFinite(Number(p.lat))).slice(0, 4).map(p => ({ name: clean(p.name), address: clean(p.address), lat: Number(p.lat), lon: Number(p.lon),
        maps: `https://www.google.com/maps/search/?api=1&query=${Number(p.lat)},${Number(p.lon)}` })) })).filter(g => g.places.length).slice(0, 6);
    res.setHeader('Cache-Control', 'public, s-maxage=3600, stale-while-revalidate=86400');
    return res.status(200).json({ day, attribution: s.attribution || '', events, groups });
  } catch (err) { return fail(res, err); }
};
