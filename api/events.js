// GET /api/events: upcoming Lagos events from the outing pipeline API, in the Outsideish app's format.
// The API key lives only in the Vercel environment variable OUTING_API_KEY. It never reaches the phone.
const { call, fail, lagosToday, addDays } = require('../lib/pipeline');
const { mapEvent } = require('../lib/events-map');
const DAYS_AHEAD = 45;

module.exports = async (req, res) => {
  const from = lagosToday(), to = addDays(from, DAYS_AHEAD);
  const out = [], seen = new Set();
  try {
    for (let offset = 0; offset < 300; offset += 100) {
      const page = await call('/events', { city: 'lagos', date_from: from, date_to: to, limit: 100, offset });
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
  } catch (err) { return fail(res, Object.assign(err, { events: [] })); }
};
