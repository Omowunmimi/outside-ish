// Turns events from the outing pipeline API into the shape the Outsideish app uses.
// Shared by api/events.js and the tests.
const DAYS = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

// Which illustration and moods an event gets, from words in its title and description.
const KINDS = [
  ['park', /pilates|yoga|wellness|fitness|\brun\b|marathon|hike|padel|tennis|bootcamp|workout/],
  ['crafts', /pop.?up|bazaar|flea|thrift|store|sale|vendors|marketplace/],
  ['museum', /\bart\b|paint|exhibition|gallery|museum|fashion|photograph|film screening|book/],
  ['carnival', /carnival|parade|masquerade/],
  ['xmas', /christmas|carol|xmas|yuletide/],
  ['jazz', /jazz|saxophone|blues/],
  ['strings', /candle|orchestra|classical|strings|symphony|choir|opera/],
  ['theatre', /theatre|theater|play\b|musical|stage play|drama|comedy|stand.?up|spoken word/],
  ['rnb', /r&b|rnb|soul|acoustic|unplugged|ballad/],
  ['bonfire', /bonfire|beach party|campfire/],
  ['dj', /\bdj\b|rave|amapiano|afrohouse|house music|club|day party|silent disco/],
  ['festival', /festival|\bfest\b|fair|market|expo|carnival/],
  ['concert', /concert|live|tour|in concert|performance|gig|show/],
];
const MOODS = { park: ['active', 'chill'], crafts: ['curious', 'social'], museum: ['curious', 'date'], carnival: ['party', 'social'], xmas: ['soft', 'social'], jazz: ['date', 'chill'], strings: ['date', 'soft'], theatre: ['curious', 'date'],
  rnb: ['date', 'party'], bonfire: ['chill', 'social'], dj: ['party', 'social'], festival: ['party', 'social'], concert: ['party', 'social'], party: ['party', 'social'] };

const clean = s => (s == null ? '' : String(s)).replace(/\s+/g, ' ').trim();
const dateOf = s => (clean(s).match(/^\d{4}-\d{2}-\d{2}/) || [''])[0];
function hourOf(s) { const m = clean(s).match(/T(\d{2}):(\d{2})/); if (!m) return ''; let h = +m[1]; const mi = m[2]; if (h === 0 && mi === '00') return ''; const ap = h >= 12 ? 'pm' : 'am'; h = h % 12 || 12; return mi === '00' ? `${h}${ap}` : `${h}:${mi}${ap}`; }
function dayLabel(d) { const [y, m, dd] = d.split('-').map(Number); const dt = new Date(Date.UTC(y, m - 1, dd)); return `${DAYS[dt.getUTCDay()]} ${dd} ${MONTHS[m - 1]}`; }
function naira(n) { return '₦' + Math.round(n).toLocaleString('en-NG'); }

// ALL CAPS titles read as shouting: turn them into Title Case, keeping short words like DJ.
function tidyTitle(t) { const letters = t.replace(/[^A-Za-z]/g, ''); if (letters.length < 6 || letters !== letters.toUpperCase()) return t;
  return t.toLowerCase().replace(/\b([a-z])([a-z']*)/g, (m, a, b) => (/^(dj|mc|ii|iii|iv|ft|vs|nye|uk|us|afro)$/.test(a + b) ? (a + b).toUpperCase() : a.toUpperCase() + b)); }
// Addresses often repeat the city and carry postcodes: "..., Lagos, LA 101241, Lagos, Lagos".
function tidyPlace(s) { const parts = clean(s).replace(/\bLA\s*\d{5,6}\b/g, '').split(',').map(x => x.trim()).filter(Boolean);
  const out = []; parts.forEach(x => { if (!out.some(y => y.toLowerCase() === x.toLowerCase())) out.push(x); }); return out.join(', '); }
function mapEvent(raw) {
  const title = tidyTitle(clean(raw && raw.title));
  const start = dateOf(raw && raw.start);
  if (!title || title.length < 5 || !start) return null;
  if (/cancel|postpone/i.test(clean(raw.status))) return null;
  const end = dateOf(raw.end) && dateOf(raw.end) >= start ? dateOf(raw.end) : start;
  const text = (title + ' ' + clean(raw.description)).toLowerCase();
  const kind = (KINDS.find(([, re]) => re.test(text)) || ['party'])[0];
  const moods = [...MOODS[kind]];
  let price = raw.price_min == null || raw.price_min === '' ? null : Number(raw.price_min);
  if (price != null && price > 0 && price < 500 && (clean(raw.currency).toUpperCase() || 'NGN') === 'NGN') price = null; // a ₦32 ticket is a parsing error, not a price
  if (price === 0 && !moods.includes('broke')) moods.push('broke');
  const t = hourOf(raw.start);
  const when = end === start ? `${dayLabel(start)}${t ? ', ' + t : ''}` : `${dayLabel(start)} to ${dayLabel(end)}`;
  const venue = tidyPlace(raw.venue), address = tidyPlace(raw.address), city = clean(raw.city);
  const where = tidyPlace([venue, address && !venue.toLowerCase().includes(address.toLowerCase()) ? address : '', !venue && !address ? city : ''].filter(Boolean).join(', ')) || 'Lagos, venue not listed yet';
  const cur = clean(raw.currency).toUpperCase();
  const priceText = price == null || Number.isNaN(price) ? 'Price not listed yet' : price === 0 ? 'Free' : (cur && cur !== 'NGN' ? `From ${cur} ${price}` : `From ${naira(price)}`);
  let url = clean(raw.url); if (!/^https?:\/\//i.test(url)) url = '';
  return {
    id: 'api-' + String(raw.uid || title + start).replace(/[^a-zA-Z0-9_-]+/g, '-').slice(0, 60),
    kind, name: title.length > 90 ? title.slice(0, 87) + '...' : title,
    start, end, when, where: where.length > 90 ? where.slice(0, 87) + '...' : where,
    price: priceText, moods,
    link: url ? { t: 'Tickets and details', u: url } : null,
    source: clean(raw.source) || null,
    checked: dateOf(raw.last_seen) || null,
    fromApi: true,
  };
}

module.exports = { mapEvent };
