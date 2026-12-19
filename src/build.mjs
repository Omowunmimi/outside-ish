// Builds the app (index.html) and the review prototype (prototype.html) from src/parts.
// Run from the repo root: node src/build.mjs
import {readFileSync as r, writeFileSync as w} from 'node:fs';
const P = f => r(new URL('./parts/' + f, import.meta.url), 'utf8');
const qr = r(new URL('./vendor/qrcode.js', import.meta.url), 'utf8');
const js = ['data.js', 'art.js', 'map.js', 'app.js'].map(P).join('\n');
const head = P('head.html').replace(/<meta name="claude:search"[^>]*>\n?/, '');
const tail = (prod) => `${P('body.html')}${P('screens.css.html')}<script>${qr}</script><script>{\n${js}\n}</script></body></html>`;
const appHead = head.replace('<body>', `<body><script>window.OSX_PROD=true;document.body.className='prod'+(matchMedia('(max-width:560px), (pointer:coarse) and (max-width:900px)').matches?' bleed':'')</script>`).replace('<title>Outsideish prototype</title>', `<title>Outsideish</title>
<meta name="description" content="Find real places in Lagos worth leaving the house for. Pick a vibe, get a plan as a receipt, go outside.">
<meta name="robots" content="noindex, nofollow">
<meta name="theme-color" content="#FFFFFF">
<link rel="manifest" href="/manifest.webmanifest">
<link rel="icon" type="image/png" sizes="32x32" href="/assets/icon-32.png">
<link rel="apple-touch-icon" href="/assets/apple-touch-icon.png">
<meta name="apple-mobile-web-app-capable" content="yes">
<meta name="mobile-web-app-capable" content="yes">
<meta name="apple-mobile-web-app-title" content="Outsideish">
<meta name="apple-mobile-web-app-status-bar-style" content="default">
<meta property="og:title" content="Outsideish: Lagos is bigger than your usual three spots">
<meta property="og:description" content="Pick a vibe, get a plan, go outside.">
<meta property="og:image" content="/assets/og.png">
<meta property="og:type" content="website">`);
const protoHead = head.replace('<title>Outsideish prototype</title>', '<title>Outsideish prototype</title>\n<meta name="robots" content="noindex, nofollow">');
w('index.html', appHead + tail(true));
w('prototype.html', protoHead + tail(false));
console.log('built index.html and prototype.html');
