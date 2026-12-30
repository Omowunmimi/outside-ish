// Calls the outing pipeline API from the server. The key comes from the Vercel environment only.
const BASE = process.env.OUTING_API_BASE || 'https://outing-pipeline.vercel.app';
const LAGOS = { lat: 6.5244, lon: 3.3792 };

function lagosToday() { return new Date(Date.now() + 60 * 60 * 1000).toISOString().slice(0, 10); } // UTC+1 all year
function addDays(iso, n) { const d = new Date(iso + 'T12:00:00Z'); d.setUTCDate(d.getUTCDate() + n); return d.toISOString().slice(0, 10); }

async function call(path, params) {
  const key = process.env.OUTING_API_KEY;
  if (!key) { const e = new Error('OUTING_API_KEY is not set on this Vercel project.'); e.status = 503; throw e; }
  const qs = new URLSearchParams(Object.entries(params || {}).filter(([, v]) => v !== undefined && v !== null && v !== '').map(([k, v]) => [k, String(v)]));
  const r = await fetch(`${BASE}${path}${qs.toString() ? '?' + qs : ''}`, { headers: { 'x-api-key': key, accept: 'application/json' }, signal: AbortSignal.timeout(8000) });
  if (!r.ok) { const e = new Error('The events API answered ' + r.status); e.status = r.status === 404 ? 404 : 502; throw e; }
  return r.json();
}

function fail(res, err) {
  res.setHeader('Cache-Control', 'no-store');
  return res.status(err.status || 502).json({ error: err.message || 'Something went wrong' });
}

module.exports = { call, fail, lagosToday, addDays, LAGOS };
