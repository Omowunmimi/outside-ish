// GET /api/events: upcoming Lagos events from the outing pipeline API, in the Outsideish app's format.
// The API key lives only in the Vercel environment variable OUTING_API_KEY. It never reaches the phone.
const { mapEvent } = require('../lib/events-map');

const BASE = process.env.OUTING_API_BASE || 'https://outing-pipeline.vercel.app';
const DAYS_AHEAD = 45;

function lagosToday() {
  const d = new Date(Date.now() + 60 * 60 * 1000); // Lagos is UTC+1 all year
  return d.toISOString().slice(0, 10);
}
function addDays(iso, n) { const d = new Date(iso + 'T12:00:00Z'); d.setUTCDate(d.getUTCDate() + n); return d.toISOString().slice(0, 10); }

module.exports = async (req, res) => {
  const key = process.env.OUTING_API_KEY;
  if (!key) {
    res.setHeader('Cache-Control', 'no-store');
    return res.status(503).json({ events: [], error: 'OUTING_API_KEY is not set on this Vercel project.' });
  }
  const from = lagosToday(), to = addDays(from, DAYS_AHEAD);
  const out = [], seen = new Set();
  try {
    for (let offset = 0; offset < 300; offset += 100) {
      const u = `${BASE}/events?city=lagos&date_from=${from}&date_to=${to}&limit=100&offset=${offset}`;
      const r = await fetch(u, { headers: { 'x-api-key': key, accept: 'application/json' }, signal: AbortSignal.timeout(8000) });
      if (!r.ok) throw new Error('API answered ' + r.status);
      const page = await r.json();
      for (const raw of page.items || []) {
        const e = mapEvent(raw);
        if (!e || e.end < from || seen.has(e.id)) continue;
        seen.add(e.id); out.push(e);
      }
      if (!page.items || page.items.length < 100 || offset + 100 >= (page.total || 0)) break;
    }
    out.sort((a, b) => a.start.localeCompare(b.start));
    // Cache at Vercel's edge for an hour; serve the old copy for up to a day while refreshing.
    res.setHeader('Cache-Control', 'public, s-maxage=3600, stale-while-revalidate=86400');
    return res.status(200).json({ updated: new Date().toISOString(), from, to, count: out.length, events: out });
  } catch (err) {
    res.setHeader('Cache-Control', 'no-store');
    return res.status(502).json({ events: [], error: 'Could not reach the events API: ' + err.message });
  }
};
