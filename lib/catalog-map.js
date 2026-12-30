// Sorts directory places (Overture, through the pipeline) into Outsideish categories and moods.
const clean = s => (s == null ? '' : String(s)).replace(/\s+/g, ' ').trim();
const pretty = s => clean(s).replace(/_/g, ' ').replace(/\b\w/g, c => c.toUpperCase());

// Order matters: the first rule that matches wins.
const RULES = [
  ['fine', /fine_dining|steakhouse|sushi|japanese|french|italian|seafood|wine_bar|tapas|mediterranean|fusion/],
  ['beach', /beach/],
  ['books', /book/],
  ['art', /culture|art_gallery|gallery|museum|theatre|theater|performing_arts|cultural_center|art_center|arts_and_crafts|cinema|filmhouse|imax/],
  ['outdoors', /park.?nature|park|garden|zoo|nature|reserve|botanical|waterfront|lake|marina|golf/],
  ['music', /nightlife|night_?club|bar\b|_bar|lounge|pub\b|music_venue|jazz|karaoke|dance_club|beer_garden|cocktail/],
  ['shopping', /shopping_mall|mall|market|cinema|movie_theater|arcade|bowling|amusement/],
  ['food', /dessert|cafeteria|restaurant|food|eatery|cafe|coffee|bakery|bistro|grill|suya|buka|kitchen|dessert|ice_cream|pizza|burger|tea_room|juice|diner|chicken|bbq|barbecue/],
];
const NAME_SKIP = /salon|beauty|guest ?house|church|\bmfm\b|mosque|ministr|parish|chapel|cathedral|branch:|barb|\bspa\b|estate|\bhomes\b|residence|horny|strip club|adult|xxx|football|furniture|lighting|decor|electronic|limited|\bltd\b|enterprise|ventures|academy|school|institute|college|university|church|ministr|mosque|hotel|suites|apartment|hospital|clinic|pharmacy|\bbank\b|motors|autos|logistics|properties|realty|construction|tiles|interior|solar|printing|travels|consult|agency|services|\bglobal\b|international|industries|company|\bco\.|nig\b|nigeria|world\b/i;
// Rough upstream categories need the name to agree: a 'park' must sound like a park.
const NAME_NEEDS = { outdoors: /park|garden|beach|reserve|zoo|lake|lagoon|waterfront|marina|resort|golf|field|green|nature|botanical|jetty|island|recreation|pool/i,
  art: /museum|gallery|\bart|theatre|theater|cultur|heritage|studio|centre|center|shrine|memorial|monument|library|cinema|terra|kulture/i,
  beach: /beach|island|resort/i };
const SKIP = /hotel|hospital|clinic|pharmacy|bank|atm|school|church|mosque|office|gas_station|fuel|car_|auto|real_estate|lawyer|government|police|salon|barber|laundry|hardware|logistics|printing|insurance|dentist|gym|fitness|supermarket|grocery|convenience/;
const MOODS = { food: ['hungry', 'social', 'broke'], fine: ['date', 'soft', 'hungry'], music: ['party', 'social', 'date'], art: ['curious', 'date'],
  outdoors: ['chill', 'broke', 'active'], beach: ['chill', 'social', 'active'], books: ['curious', 'chill'], shopping: ['chill', 'social'] };
const TIME = { food: [45, 90], fine: [90, 150], music: [120, 240], art: [45, 120], outdoors: [45, 120], beach: [120, 300], books: [30, 75], shopping: [60, 150] };

function catOf(raw) {
  const c = (clean(raw.raw_category) + ' ' + clean(raw.category)).toLowerCase();
  if (SKIP.test(c)) return null;
  let hit = RULES.find(([, re]) => re.test(c));
  // Vague upstream categories such as 'activity': fall back to what the name says.
  if (!hit || /^\s*activity\s*$/.test(c)) { const n = clean(raw.name).toLowerCase().replace(/\s+/g, '_'); hit = RULES.find(([, re]) => re.test(n)) || hit; }
  return hit ? hit[0] : null;
}
function tidyName(n) { const L = n.replace(/[^A-Za-z]/g, ''); if (L.length >= 4 && (L === L.toLowerCase() || L === L.toUpperCase())) return n.toLowerCase().replace(/\b([a-z])/g, c => c.toUpperCase()); return n; }
function safeUrl(u) { u = clean(u); if (!u) return ''; if (!/^https?:\/\//i.test(u)) u = 'https://' + u.replace(/^\/+/, ''); try { const x = new URL(u); return /^https?:$/.test(x.protocol) ? x.href : ''; } catch (e) { return ''; } }

function mapCatalogPlace(raw, hood) {
  const name = tidyName(clean(raw && raw.name)), lat = Number(raw && raw.lat), lon = Number(raw && raw.lon);
  if (!name || name.length < 3 || !Number.isFinite(lat) || !Number.isFinite(lon) || raw.active === 0) return null;
  if (raw.confidence != null && Number(raw.confidence) < 0.5) return null;
  const cat = catOf(raw); if (!cat) return null;
  if (NAME_SKIP.test(name) || (NAME_NEEDS[cat] && !NAME_NEEDS[cat].test(name))) return null;
  return {
    id: 'dir-' + String(raw.source || 'x') + '-' + String(raw.source_id || name).replace(/[^a-zA-Z0-9_-]+/g, '-').slice(0, 60),
    name: name.length > 60 ? name.slice(0, 57) + '...' : name, hood, cat, category: pretty(raw.category || raw.raw_category),
    moods: MOODS[cat], time: TIME[cat], address: clean(raw.address), lat, lon,
    website: safeUrl(raw.website), phone: clean(raw.phone).replace(/[^0-9+ ]/g, '').slice(0, 20), hours: clean(raw.opening_hours),
    maps: `https://www.google.com/maps/search/?api=1&query=${lat},${lon}`,
    checked: (clean(raw.last_seen).match(/^\d{4}-\d{2}-\d{2}/) || [null])[0],
    confidence: raw.confidence == null ? null : Number(raw.confidence),
  };
}
module.exports = { mapCatalogPlace, catOf, NAME_SKIP, tidyName };
