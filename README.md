# Outsideish

Outsideish is a mobile-first PWA and web experience for discovering real places, making outings and keeping a personal record of places visited. Lagos is the starting city.

## Current build (v4, December 2026)
- `index.html` is the app. It is one self-contained page built from `src/parts`. On a phone it runs full screen. On a desktop it shows the "open this on your phone" message with a QR code, as the PRD asks.
- `prototype.html` is the same app inside the review phone frame, with the review tools (restart, replay onboarding, shared plan preview).
- `manifest.webmanifest`, `sw.js` and `assets/` make it installable. The service worker loads pages network-first so new deploys show up, and falls back to the cached app when offline. Fonts and icons are cached after the first visit.
- Sharing: a plan's link carries its stops in the address (`/#r-...`). On a phone, Share opens the system share menu; otherwise the link is copied.
- Everything a person saves stays on their phone (localStorage). Nothing is synced.

### Events feed
Events come from the outing pipeline API through `api/events.js`, a Vercel serverless function. The app calls `/api/events`, never the pipeline directly, so the API key stays on the server.
- Set the key in Vercel: Project → Settings → Environment Variables → `OUTING_API_KEY` (Production and Preview), then redeploy. Never put the key in the code or in this repo.
- The function asks for Lagos events from today up to 45 days ahead, drops cancelled ones, and turns each event into the app's format (`lib/events-map.js`). Illustration and moods are picked from words in the title and description.
- Vercel caches the answer for an hour. Phones keep the last copy for offline use.
- If the key is missing or the API is down, the app shows its built-in events and nothing breaks.
- `api/places.js` searches the pipeline's open places directory (around central Lagos unless a location is sent). The app shows these under "More from the places directory" in search, clearly marked as unchecked, with hours, phone, website and Google Maps.
- `api/catalog.js` pulls directory places around each neighbourhood once a day and sorts them into the app's categories and moods (`lib/catalog-map.js`). They join the map with a lighter pin, get "New find" plans in Plans to steal, and show on mood pages under "New finds". Each one is labelled "Not checked yet" and has no price until someone checks it. Hotels, pharmacies, banks and similar are left out.
- `api/suggest.js` returns the pipeline's ideas for a day: events plus places grouped by category. They appear as "Fresh ideas for today" under the plan results, with "Make a plan from these".

### Edit and build
Edit the files in `src/parts`, then from the repo root run:

    node src/build.mjs

That writes `index.html` and `prototype.html`. When you change the app, also bump `VERSION` in `sw.js` so installed copies update.

### Tested so far
Chrome (desktop and mobile emulation): onboarding, Discover, plans, receipts, running a plan, logs, library, map, sharing, service worker registration, repeat visit and offline reload. Not yet tested on a real iPhone or Android phone.

## Product direction
Outsideish combines a discovery feed with a freely explorable, geographically grounded illustrated city map. People can browse as guests, search, start from a mood or choose “Surprise me”, optionally set outing preferences, explore adventures, save and share places, mark visits and keep a journal.

The current UI has known visual and interaction issues. Documentation describes product requirements and constraints; it does not mean every requirement has already been implemented.

## PWA requirements
- Valid web app manifest and appropriate app metadata/icons.
- Service worker with a defined app-shell and offline/failure experience.
- Installability tested on supported browsers.
- Cache versioning and fresh/repeat/offline load checks.
- Clear separation between cached UI and current real-world venue information.
- Mobile-first installed and browser experiences; desktop is a web entry point that encourages phone use.

## Product boundaries
- Browsing does not require signup.
- Local saves and visit history must not be described as synced unless an account-backed service exists.
- Map illustration is not live navigation or proof of exact geography.
- Do not claim live traffic, GPS accuracy, opening status, events, routing or other live information unless integrated.

## Documentation
- [PRD.md](PRD.md): requirements, user journeys, platform and acceptance criteria.
- [PRODUCT.md](PRODUCT.md): concise product brief.
- [DESIGN_SYSTEM.md](DESIGN_SYSTEM.md): only user-specified interface constraints and implementation consistency requirements.
- [ICON_SYSTEM.md](ICON_SYSTEM.md): icon inventory and accessibility requirements.
- [MOTION.md](MOTION.md): interaction and motion constraints.
- [ARCHITECTURE.md](ARCHITECTURE.md): runtime, PWA, data and storage boundaries.
- [CONTENT_GUIDE.md](CONTENT_GUIDE.md): real-world information and uncertainty.
- [QA_PLAN.md](QA_PLAN.md): release and PWA acceptance checks.

## Run locally
Serve the repository root with a static server, for example:

    python3 -m http.server 4173

Then open http://localhost:4173.

## Implementation rule
Do not treat unapproved design choices as requirements. Do not claim a feature, PWA capability or deployment is complete until it has been implemented and tested.


## User journey and functional flows
The product journey, stories and acceptance criteria live in [PRD.md](PRD.md). Step-by-step flows for guest discovery, search, mood/Surprise me, planning, map exploration, saving, journaling, sharing and PWA use live in [USER_FLOWS.md](USER_FLOWS.md).

## PWA verification
Use [PWA.md](PWA.md) as the checklist for manifest metadata, icon assets, service-worker registration, app-shell caching, cache invalidation, installation, repeat loads, updates and offline/failure behaviour. A manifest or local preview alone is not proof that PWA readiness is complete.
