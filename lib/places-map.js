// Turns places from the pipeline (an open directory of businesses) into simple directory entries for the app.
const clean = s => (s == null ? '' : String(s)).replace(/\s+/g, ' ').trim();
const title = s => clean(s).replace(/_/g, ' ').replace(/\b\w/g, c => c.toUpperCase());
function safeUrl(u) { u = clean(u); if (!u) return ''; if (!/^https?:\/\//i.test(u)) u = 'https://' + u.replace(/^\/+/, ''); try { const x = new URL(u); return /^https?:$/.test(x.protocol) ? x.href : ''; } catch (e) { return ''; } }

function mapPlace(raw) {
  const name = clean(raw && raw.name);
  const lat = Number(raw && raw.lat), lon = Number(raw && raw.lon);
  if (!name || !Number.isFinite(lat) || !Number.isFinite(lon)) return null;
  if (raw.active === 0) return null;
  const area = [clean(raw.city), clean(raw.state)].filter(Boolean).filter((v, i, a) => a.indexOf(v) === i).join(', ');
  return {
    id: 'dir-' + String(raw.source || 'x') + '-' + String(raw.source_id || name).replace(/[^a-zA-Z0-9_-]+/g, '-').slice(0, 60),
    source: clean(raw.source), sourceId: clean(raw.source_id),
    name: name.length > 80 ? name.slice(0, 77) + '...' : name,
    category: title(raw.category || raw.raw_category) || 'Place',
    address: clean(raw.address), area,
    lat, lon,
    phone: clean(raw.phone).replace(/[^0-9+ ]/g, '').slice(0, 20),
    website: safeUrl(raw.website),
    hours: clean(raw.opening_hours),
    distanceKm: raw.distance_km == null ? null : Math.round(Number(raw.distance_km) * 10) / 10,
    checked: (clean(raw.last_seen).match(/^\d{4}-\d{2}-\d{2}/) || [null])[0],
    maps: `https://www.google.com/maps/search/?api=1&query=${lat},${lon}`,
  };
}
module.exports = { mapPlace };
