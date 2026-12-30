/* ---------- ART: filled colour icons and illustration kit (all drawn in code) ---------- */
const C = {mut:'#74655D', t:'#B8462F', td:'#8E3422', tl:'#D9734E', m:'#F2A93B', md:'#D98A1E', ml:'#F8CB7A', b:'#F7C8B8', bl:'#FBE1D7', s:'#FBE0B0', i:'#2A1C16', w:'#FFFFFF', cr:'#FFF6EE',
  teal:'#4FA5A0', tealD:'#2F7F7B', tealL:'#9ED3CF', leaf:'#4C9A5E', leafD:'#2F7348', leafL:'#8CC47A', sky:'#CFEAF0', skyL:'#EEF8F4', water:'#7CC4C9', waterD:'#4FA5AE',
  danfo:'#F5B700', danfoD:'#D69A00', road:'#EADFD1', walk:'#F6EEE3', brown:'#8B5A3C', brownD:'#6A4029', amala:'#6E574C', plum:'#7A4E7E', rose:'#E98A86', clay:'#C9A27A', zinc:'#9DB0AE', zincD:'#7C8F8D', glass:'#A9D8DC', glassD:'#6FB2B8'};
function rng(seed){let a=0;for(const ch of String(seed))a=(a*31+ch.charCodeAt(0))|0;return()=>{a|=0;a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}}
const pick=(r,arr)=>arr[Math.floor(r()*arr.length)];
const R=(x,y,w,h,f,rx=0,extra='')=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${rx}" fill="${f}" ${extra}/>`;
const O=(cx,cy,r,f,extra='')=>`<circle cx="${cx}" cy="${cy}" r="${r}" fill="${f}" ${extra}/>`;
const E=(cx,cy,rx,ry,f,extra='')=>`<ellipse cx="${cx}" cy="${cy}" rx="${rx}" ry="${ry}" fill="${f}" ${extra}/>`;
const P=(d,f,extra='')=>`<path d="${d}" fill="${f}" ${extra}/>`;

/* ---- icons: 32x32, filled, coloured. No strokes-only icons. ---- */
const IC = {
  discover:`${O(16,16,13,C.m)}${O(16,16,9.5,C.cr)}${P('M16 7.5l3.2 8.5h-6.4z',C.t)}${P('M16 24.5l-3.2-8.5h6.4z',C.i)}${O(16,16,2,C.w)}`,
  explore:`${P('M4 8l8-3v19l-8 3z',C.s)}${P('M12 5l8 3v19l-8-3z',C.m)}${P('M20 8l8-3v19l-8 3z',C.s)}${P('M7 21c3-1 4-6 8-7s5 4 9 2',C.t,'fill="none" stroke="'+C.t+'" stroke-width="1.6" stroke-dasharray="2 2" stroke-linecap="round"')}${P('M24 7.5a3.5 3.5 0 0 1 3.5 3.5c0 2.6-3.5 6-3.5 6s-3.5-3.4-3.5-6A3.5 3.5 0 0 1 24 7.5z',C.t)}${O(24,11,1.3,C.w)}`,
  library:`${R(6,6,13,20,C.m,2.5)}${R(9,4,13,22,C.s,2.5)}${P('M13 3h13a2 2 0 0 1 2 2v23l-8.5-5L11 28V5a2 2 0 0 1 2-2z',C.t)}${P('M15.5 9.5h8',C.w,'stroke="'+C.w+'" stroke-width="2" stroke-linecap="round" opacity=".6"')}`,
  logs:`${R(6,4,20,25,C.b,3)}${R(6,4,6,25,C.t,3)}${R(9,4,3,25,C.t)}${O(9,9,1.3,C.cr)}${O(9,16,1.3,C.cr)}${O(9,23,1.3,C.cr)}${P('M15 16.5l3 3 6-7',C.td,'fill="none" stroke="'+C.td+'" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"')}`,
  search:`${P('M20 20l7 7',C.td,'stroke="'+C.td+'" stroke-width="5" stroke-linecap="round"')}${O(13.5,13.5,10,C.t)}${O(13.5,13.5,6.8,C.sky)}${P('M9.5 11.5a4.5 4.5 0 0 1 4-3.5',C.w,'fill="none" stroke="#fff" stroke-width="2" stroke-linecap="round"')}`,
  filter:`${R(4,7,24,3.4,C.s,1.7)}${R(4,14.3,24,3.4,C.s,1.7)}${R(4,21.6,24,3.4,C.s,1.7)}${O(11,8.7,3.6,C.t)}${O(21,16,3.6,C.m)}${O(14,23.3,3.6,C.i)}`,
  plus:`${R(14,6,4,20,C.i,2)}${R(6,14,20,4,C.i,2)}`,
  minus:`${R(6,14,20,4,C.i,2)}`,
  close:`${O(16,16,13,C.b)}${P('M3 16a13 13 0 0 0 26 0z',C.rose,'opacity=".35"')}${O(11.5,10,3,C.w,'opacity=".5"')}${P('M11 11l10 10M21 11L11 21','none','stroke="'+C.td+'" stroke-width="3.4" stroke-linecap="round"')}`,
  back:`${P('M14.6 5.8a2.2 2.2 0 0 1 0 3.1L9.7 13.8H25.5a2.2 2.2 0 1 1 0 4.4H9.7l4.9 4.9a2.2 2.2 0 1 1-3.1 3.1l-8.6-8.6a2.2 2.2 0 0 1 0-3.1l8.6-8.6a2.2 2.2 0 0 1 3.1-.1z',C.i)}${P('M9.7 13.8H25.5a2.2 2.2 0 0 1 2.1 1.6H8.1z',C.w,'opacity=".18"')}${O(26,16,2.2,C.m)}`,
  next:`${P('M12.5 6.6a1.9 1.9 0 0 1 2.7 0l8 8a1.9 1.9 0 0 1 0 2.7l-8 8a1.9 1.9 0 0 1-2.7-2.7l6.6-6.6-6.6-6.7a1.9 1.9 0 0 1 0-2.7z',C.i)}`,
  map:`${P('M4 8l8-3v19l-8 3z',C.s)}${P('M12 5l8 3v19l-8-3z',C.m)}${P('M20 8l8-3v19l-8 3z',C.s)}${P('M16 9a4.5 4.5 0 0 1 4.5 4.5c0 3.4-4.5 7.5-4.5 7.5s-4.5-4.1-4.5-7.5A4.5 4.5 0 0 1 16 9z',C.t)}${O(16,13.5,1.7,C.w)}`,
  party:`${P('M5 28l6-17 10 10z',C.m)}${P('M5 28l3-8.5 5 5z',C.t)}${R(18,4,3,6,C.t,1.5,'transform="rotate(20 19 7)"')}${R(24,9,3,6,C.teal,1.5,'transform="rotate(60 25 12)"')}${O(26,20,2.2,C.rose)}${O(14,6,1.8,C.teal)}${O(27,4,1.6,C.m)}${R(20,13,2.4,2.4,C.leaf,.6,'transform="rotate(30 21 14)"')}`,
  date:`${P('M7 4h8l-1 8a3 3 0 0 1-6 0z',C.b)}${P('M7.6 8h6.8l-.6 4a2.6 2.6 0 0 1-5.6 0z',C.t)}${R(10.2,14,1.6,10,C.i,.8)}${R(7,24,8,2.2,C.i,1.1)}${P('M17 4h8l-1 8a3 3 0 0 1-6 0z',C.b)}${P('M17.6 8h6.8l-.6 4a2.6 2.6 0 0 1-5.6 0z',C.t)}${R(20.2,14,1.6,10,C.i,.8)}${R(17,24,8,2.2,C.i,1.1)}${P('M16 30c-2.4-1.6-4-2.9-4-4.4a1.9 1.9 0 0 1 4-.7 1.9 1.9 0 0 1 4 .7c0 1.5-1.6 2.8-4 4.4z',C.rose)}`,
  broke:`${R(4,9,24,17,C.brown,4)}${R(4,9,24,6,C.brownD,4)}${R(19,15,10,7,C.m,3)}${O(23,18.5,1.6,C.td)}${P('M10 6c0-2 3-2 3 0M15 5c0-2 3-2 3 0',C.i,'fill="none" stroke="'+C.mut+'" stroke-width="1.6" stroke-linecap="round" opacity=".5"')}${E(11,28,6,1.4,C.i,'opacity=".12"')}`,
  fine:`${E(16,23,13,5,C.w)}${E(16,22.5,11,3.8,C.cr)}${P('M7 21a9 8 0 0 1 18 0z',C.zinc)}${P('M7 21a9 8 0 0 1 9-8v8z',C.w,'opacity=".35"')}${O(16,12,1.8,C.zincD)}${R(3,20,26,2,C.zincD,1)}`,
  beach:`${O(24,9,4.5,C.m)}${P('M3 22c3-2 6-2 9 0s6 2 9 0 6-2 8-1V29H3z',C.water)}${P('M3 26c4 0 8-2 13-2s9 2 13 2v3H3z',C.s)}${P('M9 24V12',C.i,'stroke="'+C.i+'" stroke-width="1.6"')}${P('M2 13a7 5 0 0 1 14 0z',C.t)}${P('M6 13a3 5 0 0 1 6 0z',C.w,'opacity=".7"')}`,
  save:`${P('M8 3h16a2.5 2.5 0 0 1 2.5 2.5V29L16 23 5.5 29V5.5A2.5 2.5 0 0 1 8 3z',C.s)}${P('M8 3h8v20L5.5 29V5.5A2.5 2.5 0 0 1 8 3z',C.ml,'opacity=".7"')}${P('M16 8.6l1.7 3.5 3.8.5-2.8 2.6.7 3.8-3.4-1.8-3.4 1.8.7-3.8-2.8-2.6 3.8-.5z',C.w,'opacity=".9"')}`,
  saved:`${P('M8 3h16a2.5 2.5 0 0 1 2.5 2.5V29L16 23 5.5 29V5.5A2.5 2.5 0 0 1 8 3z',C.t)}${P('M8 3h8v20L5.5 29V5.5A2.5 2.5 0 0 1 8 3z',C.td,'opacity=".35"')}${P('M16 8.6l1.7 3.5 3.8.5-2.8 2.6.7 3.8-3.4-1.8-3.4 1.8.7-3.8-2.8-2.6 3.8-.5z',C.m)}`,
  visit:`${R(7,4,3,25,C.i,1.5)}${P('M10 5h15l-3.5 5.5L25 16H10z',C.s)}${P('M10 5h7.5v11H10z',C.ml)}`,
  visited:`${R(7,4,3,25,C.i,1.5)}${P('M10 5h15l-3.5 5.5L25 16H10z',C.m)}${P('M10 5h7.5v11H10z',C.t)}${O(23,23,6,C.leaf)}${P('M20.3 23l1.8 1.8 3.4-3.6',C.w,'fill="none" stroke="#fff" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"')}`,
  pin:`${P('M16 3a9 9 0 0 1 9 9c0 6.5-9 16-9 16s-9-9.5-9-16a9 9 0 0 1 9-9z',C.t)}${O(16,12,4,C.w)}${E(16,29,5,1.6,C.i,'opacity=".15"')}`,
  clock:`${O(16,16,13,C.m)}${O(16,16,9.5,C.cr)}${R(15,9,2.4,8,C.i,1.2)}${R(15,15,7,2.4,C.t,1.2)}${O(16.2,16.2,1.6,C.i)}`,
  coin:`${O(16,16,13,C.md)}${O(16,15,12,C.m)}${O(16,15,8.5,C.ml)}<text x="16" y="20" text-anchor="middle" font-size="13" font-weight="700" font-family="Figtree,sans-serif" fill="${C.td}">₦</text>`,
  sparkle:`${P('M14 3c1 6 3 9 10 11-7 2-9 5-10 11-1-6-3-9-10-11 7-2 9-5 10-11z',C.m)}${P('M14 8c.6 3.5 1.8 5.3 6 6.3-4.2 1-5.4 2.8-6 6.4-.6-3.6-1.8-5.4-6-6.4 4.2-1 5.4-2.8 6-6.3z',C.ml)}${P('M25 19c.5 3 1.5 4 4 4.5-2.5.5-3.5 1.5-4 4.5-.5-3-1.5-4-4-4.5 2.5-.5 3.5-1.5 4-4.5z',C.t)}`,
  receipt:`${P('M7 3h18v26l-3-2-3 2-3-2-3 2-3-2-3 2z',C.w)}${P('M7 3h18v4H7z',C.m)}${R(10,11,12,2.2,C.t,1.1)}${R(10,15.5,9,2.2,C.s,1.1)}${R(10,20,12,2.2,C.s,1.1)}`,
  list:`${O(7,9,2.6,C.t)}${O(7,16,2.6,C.m)}${O(7,23,2.6,C.i)}${R(12,7.5,16,3,C.s,1.5)}${R(12,14.5,13,3,C.s,1.5)}${R(12,21.5,15,3,C.s,1.5)}`,
  check:`${O(16,16,13,'#3E9A5C')}${P('M3 16a13 13 0 0 0 26 0z','#2F7F49','opacity=".35"')}${O(11,10,3.2,'#fff','opacity=".25"')}${P('M9.5 16.5l4.2 4.2 8.8-9.4','none','stroke="#fff" stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"')}`,
  edit:`${P('M6 26l1.5-6L21 6.5l4.5 4.5L12 24.5z',C.m)}${P('M21 6.5l2-2a2 2 0 0 1 2.8 0l1.7 1.7a2 2 0 0 1 0 2.8l-2 2z',C.t)}${P('M6 26l1.5-6 4.5 4.5z',C.s)}${P('M6 26l.6-2.4 1.8 1.8z',C.i)}`,
  remove:`${O(16,16,12,C.b)}${R(9,14.3,14,3.4,C.td,1.7)}`,
  add:`${O(16,16,12,C.s)}${R(9,14.3,14,3.4,C.td,1.7)}${R(14.3,9,3.4,14,C.td,1.7)}`,
  swap:`${P('M6 11h17l-4-4',C.t,'fill="none" stroke="'+C.t+'" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"')}${P('M26 21H9l4 4',C.md,'fill="none" stroke="'+C.md+'" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"')}`,
  camera:`${R(4,9,24,17,C.t,4)}${R(11,6,10,5,C.td,2)}${O(16,17.5,6,C.cr)}${O(16,17.5,3.6,C.i)}${O(14.8,16.3,1.1,C.w)}${O(24,13,1.3,C.ml)}`,
  link:`${R(6,4,16,22,C.s,3)}${R(9,9,10,2,C.t,1)}${R(9,13,7,2,C.md,1)}${O(22.5,22.5,7,C.t)}${P('M20 25l5-5M21.5 20h3.5v3.5',C.w,'fill="none" stroke="#fff" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"')}`,
  play:`${O(16,16,13,C.t)}${P('M13 10.5l9 5.5-9 5.5z',C.w)}`,
  info:`${O(16,16,13,C.s)}${O(16,10,2,C.td)}${R(14.5,14,3,9,C.td,1.5)}`,
  shuffle:`${P('M5 10h5c5 0 7 12 12 12h4',C.t,'fill="none" stroke="'+C.t+'" stroke-width="3" stroke-linecap="round"')}${P('M5 22h5c5 0 7-12 12-12h4',C.md,'fill="none" stroke="'+C.md+'" stroke-width="3" stroke-linecap="round"')}${P('M23 6.5l4 3.5-4 3.5zM23 18.5l4 3.5-4 3.5z',C.i)}`,
  user:`${O(16,12,6,C.t)}${P('M5 28c1-6 5.5-9 11-9s10 3 11 9z',C.m)}`,
  heart:`${P('M16 28C9 23 3.5 18.3 3.5 12a6.5 6.5 0 0 1 12.5-2.5A6.5 6.5 0 0 1 28.5 12c0 6.3-5.5 11-12.5 16z',C.t)}${P('M16 28C9 23 3.5 18.3 3.5 12a6.5 6.5 0 0 1 3-5.5C6 15 11 22 16 28z',C.td,'opacity=".35"')}${E(10,10,2.6,1.8,C.w,'opacity=".55" transform="rotate(-30 10 10)"')}${P('M26 2c.4 2.2 1.2 3 3.4 3.4-2.2.4-3 1.2-3.4 3.4-.4-2.2-1.2-3-3.4-3.4C24.8 5 25.6 4.2 26 2z',C.m)}`,
  thumb:`${R(3,14,6,14,C.td,2)}${P('M10 14.5l5-9c1.4-2.4 4.8-1.3 4.4 1.4L18.6 12H26a3 3 0 0 1 2.9 3.7l-2.4 10A3 3 0 0 1 23.6 28H10z',C.m)}${P('M10 21h18.2l-1.7 4.7A3 3 0 0 1 23.6 28H10z',C.md,'opacity=".35"')}${E(16,9,1.6,3,C.w,'opacity=".45" transform="rotate(30 16 9)"')}`,
  rain:`${P('M9 20a6 6 0 0 1-.6-12A8 8 0 0 1 23.6 7 6.5 6.5 0 0 1 24 20z',C.zinc)}${P('M9 20a6 6 0 0 1-5.3-3.2C6 18 18 18.5 28.8 16A6.5 6.5 0 0 1 24 20z',C.zincD,'opacity=".6"')}${O(13,10,2.4,C.w,'opacity=".5"')}${P('M10 24l-1.5 4M16 24l-1.5 4M22 24l-1.5 4','none','stroke="'+C.teal+'" stroke-width="2.4" stroke-linecap="round"')}`,
  share:`${R(5,12,22,17,C.s,4)}${R(5,12,22,5,C.ml,4,'opacity=".6"')}${P('M16 3l6 6h-4v9h-4V9h-4z',C.t)}`,
  grip:`${O(12,9,2.2,C.mut)}${O(20,9,2.2,C.mut)}${O(12,16,2.2,C.mut)}${O(20,16,2.2,C.mut)}${O(12,23,2.2,C.mut)}${O(20,23,2.2,C.mut)}`,
  alert:`${P('M16 3.5c1 0 1.9.5 2.4 1.4l10.6 19a2.8 2.8 0 0 1-2.4 4.1H5.4A2.8 2.8 0 0 1 3 23.9l10.6-19c.5-.9 1.4-1.4 2.4-1.4z',C.m)}${P('M3 23.9l.4-.6h25.2l.4.6a2.8 2.8 0 0 1-2.4 4.1H5.4A2.8 2.8 0 0 1 3 23.9z',C.md,'opacity=".4"')}${R(14.4,10,3.2,9,C.i,1.6)}${O(16,22.5,1.9,C.i)}`,
  /* moods */
  chill:`${E(16,20,10,9,C.brown)}${E(16,17,9,5,C.leafL)}${E(16,17,6.5,3.2,C.cr)}${P('M18 17l5-13',C.t,'stroke="'+C.t+'" stroke-width="2.2" stroke-linecap="round"')}${P('M9 9a6 4 0 0 1 12 0z',C.m)}${R(14.6,8.6,1.2,8,C.i)}${E(13,24,3,1.6,C.brownD,'opacity=".5"')}`,
  hungry:`${P('M5 16h22a11 10 0 0 1-22 0z',C.t)}${P('M5 16h22a11 3 0 0 1-22 0z',C.td,'opacity=".25"')}${E(16,15,9,4.5,C.amala)}${E(13.5,13.5,3,1.6,'#8A7266')}${P('M8 15.5c3 1.6 6-1 9 .3s5 0 7-.6',C.leaf,'fill="none" stroke="'+C.leaf+'" stroke-width="2" stroke-linecap="round"')}${P('M12 9c-1.5-2 1.5-3 0-5M17 9c-1.5-2 1.5-3 0-5M22 9c-1.5-2 1.5-3 0-5',C.s,'fill="none" stroke="'+C.md+'" stroke-width="1.6" stroke-linecap="round" opacity=".6"')}`,
  curious:`${R(5,12,9,13,C.i,4)}${R(18,12,9,13,C.i,4)}${R(12,14,8,6,C.t,2)}${O(9.5,22,4,C.glass)}${O(22.5,22,4,C.glass)}${O(8.3,20.8,1.2,C.w)}${O(21.3,20.8,1.2,C.w)}${R(6.5,8,6,5,C.m,2)}${R(19.5,8,6,5,C.m,2)}`,
  social:`${P('M4 8a4 4 0 0 1 4-4h11a4 4 0 0 1 4 4v6a4 4 0 0 1-4 4h-8l-5 4v-4.3A4 4 0 0 1 4 14z',C.m)}${P('M12 15a4 4 0 0 1 4-4h8a4 4 0 0 1 4 4v6a4 4 0 0 1-4 4v4l-5-4h-3a4 4 0 0 1-4-4z',C.t)}${O(17,18,1.4,C.w)}${O(20.5,18,1.4,C.w)}${O(24,18,1.4,C.w)}`,
  active:`${P('M3 22c0-4 2-6 4-9l3-5c1-1.5 3-1 3 .5 0 2 2 3 4 3h3c3 0 9 3 9 8v3H3z',C.t)}${R(3,22,26,5,C.w,2)}${R(3,25,26,2,C.s,1)}${P('M11 15c4 1 8 1 13 3',C.m,'fill="none" stroke="'+C.m+'" stroke-width="2.6" stroke-linecap="round"')}${O(15,11,1.2,C.cr)}${O(17,13,1.2,C.cr)}`,
  soft:`${R(3,12,11,8,C.i,4)}${R(18,12,11,8,C.i,4)}${R(13,13,6,2.4,C.m,1.2)}${R(1,12,4,2.4,C.m,1.2)}${R(27,12,4,2.4,C.m,1.2)}${P('M5 14.5l3-1.5',C.w,'stroke="#fff" stroke-width="1.6" stroke-linecap="round" opacity=".7"')}${P('M20 14.5l3-1.5',C.w,'stroke="#fff" stroke-width="1.6" stroke-linecap="round" opacity=".7"')}${P('M23 2c.6 3 1.6 4 4.5 4.5-2.9.5-3.9 1.5-4.5 4.5-.6-3-1.6-4-4.5-4.5 2.9-.5 3.9-1.5 4.5-4.5z',C.t)}`,
  /* interests and categories */
  art:`${P('M16 4C8.5 4 3 9.3 3 15.5S8.5 28 15 28c2 0 2.5-1.5 1.8-3-1-2 .5-3.5 2.5-3.5H23c3.5 0 6-2.2 6-5.6C29 9.3 23.2 4 16 4z',C.s)}${O(10,13,2.6,C.t)}${O(15.5,9,2.6,C.m)}${O(21.5,11,2.6,C.teal)}${O(9.5,20,2.6,C.leaf)}`,
  food:`${E(16,20,13,7,C.w)}${E(16,19.5,10.5,5,C.cr)}${E(14,18,7,3.5,'#E0673A')}${O(11,17,.9,C.td)}${O(14,16.5,.9,C.td)}${O(16,18.5,.9,C.td)}${E(21,19.5,3,2,C.m)}${E(23.5,18,3,2,C.md)}`,
  books:`${R(5,22,22,5,C.t,1.5)}${R(7,16,19,6,C.teal,1.5)}${R(4,10,20,6,C.m,1.5)}${R(8,12,9,1.6,C.w,.8,'opacity=".6"')}${R(9,24,11,1.6,C.w,.8,'opacity=".5"')}`,
  music:`${O(16,16,13,C.i)}${O(16,16,9,'#3E2E27')}${O(16,16,4.5,C.t)}${O(16,16,1.3,C.cr)}${P('M8 10a10 10 0 0 1 6-4',C.w,'fill="none" stroke="#fff" stroke-width="1.6" stroke-linecap="round" opacity=".5"')}`,
  water:`${O(22,10,5,C.m)}${P('M3 18c3-3 5-3 8 0s5 3 8 0 5-3 8 0 2 1.5 2 1.5V29H3z',C.water)}${P('M3 23c3-3 5-3 8 0s5 3 8 0 5-3 8 0 2 1.5 2 1.5V29H3z',C.waterD)}`,
  shopping:`${P('M6 11h20l-1.5 16a2 2 0 0 1-2 1.8H9.5a2 2 0 0 1-2-1.8z',C.t)}${P('M11 13V9a5 5 0 0 1 10 0v4',C.m,'fill="none" stroke="'+C.m+'" stroke-width="2.6" stroke-linecap="round"')}${R(9,18,14,3,C.m,1.5)}`,
  tech:`${R(6,6,20,14,C.i,2.5)}${R(8,8,16,10,C.teal,1)}${R(10,10,7,2,C.tealL,1)}${P('M3 22h26l-2 4H5z',C.s)}`,
  outdoors:`${P('M15 28c0-7 1-13 4-18',C.brown,'fill="none" stroke="'+C.brown+'" stroke-width="2.8" stroke-linecap="round"')}${P('M19 10c-4-3-9-2-12 1 4-.5 7 0 9 2zM19 10c3-4 8-4 11-1-4 0-7 1-9 3zM19 10c-1-4 1-7 4-8-1 3-1 6-2 8z',C.leaf)}${P('M19 10c-3 1-6 4-6 8 2-3 4-5 7-6z',C.leafD)}${E(16,28,10,2,C.water)}`
};
IC.outdoorsCat = IC.outdoors;
const CAT_ICON = {food:'food', fine:'fine', art:'art', books:'books', shopping:'shopping', outdoors:'outdoors', beach:'beach', tech:'tech', music:'music'};
function ic(name, size=24, label){const a=label?`role="img" aria-label="${label}"`:'aria-hidden="true"';return `<svg class="ic" width="${size}" height="${size}" viewBox="0 0 32 32" ${a} focusable="false">${IC[name]||''}</svg>`}

/* ---- illustration kit (side view) ---- */
function sky(w,h,top=C.sky,bot=C.skyL,id='sk'){return `<defs><linearGradient id="${id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${top}"/><stop offset="1" stop-color="${bot}"/></linearGradient></defs>${R(0,0,w,h,`url(#${id})`)}`}
function cloud(x,y,s=1,f='#fff'){return `<g class="drift" style="--dd:${(18+((x*7)%17))}s"><g transform="translate(${x} ${y}) scale(${s})">${P('M0 20c0-8 7-12 13-10 2-7 10-11 17-7 5-4 14-1 14 7 6 0 9 4 9 10z',f)}${P('M0 20h53c0 2-2 3-4 3H4c-2 0-4-1-4-3z',C.sky,'opacity=".55"')}</g></g>`}
function sun(x,y,r){return `${O(x,y,r*1.55,'#FFF4D6','opacity=".55" class="glow"')}${O(x,y,r,C.m)}${O(x-r*.3,y-r*.3,r*.35,C.ml,'opacity=".7"')}`}
function shadow(x,y,w){return E(x,y,w,w*.16,C.i,'opacity=".12"')}

function person(x,base,s=1,o={}){
  const r=rng(o.seed||x+'p'+base);const skin=o.skin||pick(r,['#7A4A32','#5C3A28','#8E5A3C','#A86E4A','#4A2E22']);
  const top=o.top||pick(r,[C.t,C.m,C.teal,C.rose,C.leaf,'#F3EBDD',C.plum]);const bot=o.bot||pick(r,[C.i,'#3E4F6B','#6A4029',C.clay,'#2F4A47']);
  const hair=o.hair||pick(r,['afro','gele','cap','braids','low','scarf']);const wave=o.wave;const dress=o.dress??(r()<.35);
  let h='';
  h+=shadow(0,0,15);
  // legs
  if(!dress){h+=R(-6,-30,5,30,bot,2.5)+R(1,-30,5,30,bot,2.5)}else{h+=R(-5,-16,4,16,skin,2)+R(1.5,-16,4,16,skin,2)}
  h+=R(-8,-3,8,4,C.i,2)+R(0.5,-3,8,4,C.i,2);
  // body
  if(dress){h+=P('M-9 -58h18l5 44h-28z',top)+P('M-11 -28h22l3 14h-28z',bot,'opacity=".9"')}else{h+=P('M-10 -58h20l2 30h-24z',top)}
  h+=P('M-10 -58h6l-1 30h-7z',C.i,'opacity=".08"');
  // arms
  if(wave){h+=`<g class="wave"><g transform="rotate(18 11 -58)">${R(9,-82,5.5,28,skin,2.75)}${O(11.7,-83,4,skin)}</g></g>`}else{h+=R(9,-57,5.5,26,top,2.75,'transform="rotate(-8 11 -57)"')+O(13.5,-31,3.6,skin)}
  h+=R(-14.5,-57,5.5,26,top,2.75,'transform="rotate(8 -11 -57)"')+O(-13.5,-31,3.6,skin);
  if(o.bag)h+=R(-20,-38,10,12,o.bag,3)+P('M-17 -38c0-8 6-8 6 0',o.bag,'fill="none" stroke="'+o.bag+'" stroke-width="1.6"');
  if(o.phone)h+=R(11,-38,6,10,C.i,1.5);
  // neck + head
  h+=R(-3,-63,6,7,skin,2)+O(0,-71,9,skin);
  if(hair==='afro')h+=O(0,-75,11,C.i)+O(-8,-70,5,C.i)+O(8,-70,5,C.i)+O(0,-69,8,skin);
  if(hair==='gele')h+=P('M-13 -74c2-12 22-14 27-4 2 5-3 7-7 4-5-3-14-3-20 0z',o.gele||pick(r,[C.m,C.t,C.plum,C.teal]))+P('M-10 -79c6-6 15-6 19-1',C.w,'fill="none" stroke="#fff" stroke-width="1.4" opacity=".45"');
  if(hair==='cap')h+=P('M-9 -74a9 8 0 0 1 18 0z',o.cap||pick(r,[C.t,C.i,C.teal,C.m]))+R(4,-75.5,10,3,o.cap||C.i,1.5);
  if(hair==='braids')h+=P('M-9 -73a9 9 0 0 1 18 0v14h-3v-10h-12v10h-3z',C.i)+O(0,-82,4,C.i);
  if(hair==='low')h+=P('M-9 -72a9 9 0 0 1 18 0c-3-3-15-3-18 0z',C.i);
  if(hair==='scarf')h+=P('M-10 -71a10 10 0 0 1 20 0c0 4-2 6-3 7l-1-6h-12l-1 6c-2-1-3-3-3-7z',o.gele||pick(r,[C.rose,C.teal,C.m]));
  h+=O(-3,-71,1.1,C.i)+O(3,-71,1.1,C.i)+P('M-2.5 -66.5q2.5 2 5 0',C.i,'fill="none" stroke="'+C.i+'" stroke-width="1.1" stroke-linecap="round"');
  return `<g transform="translate(${x} ${base}) scale(${s}${o.flip?' ,1':''})${o.flip?' scale(-1 1)':''}">${h}</g>`;
}
function palm(x,base,hgt=120,s=1,lean=8){
  const tx=x+lean*s, ty=base-hgt*s;let h='';
  h+=shadow(x,base,22*s);
  h+=P(`M${x-4*s} ${base}C${x-3*s} ${base-hgt*.5*s} ${tx-4*s} ${ty+hgt*.25*s} ${tx-3*s} ${ty}h${6*s}C${tx+1*s} ${ty+hgt*.25*s} ${x+5*s} ${base-hgt*.5*s} ${x+5*s} ${base}z`,C.brown);
  for(let k=1;k<7;k++){const yy=base-k*hgt*s/7;h+=R(x+(lean*s*k/7)-4*s,yy,9*s,1.6*s,C.brownD,.8,'opacity=".5"')}
  const fr=(a,len,col)=>{const rad=a*Math.PI/180,ex=tx+Math.cos(rad)*len*s,ey=ty+Math.sin(rad)*len*s,cx=tx+Math.cos(rad-.5)*len*.6*s,cy=ty+Math.sin(rad-.5)*len*.6*s-12*s;return P(`M${tx} ${ty}Q${cx} ${cy} ${ex} ${ey}Q${(tx+ex)/2} ${(ty+ey)/2+4*s} ${tx} ${ty+3*s}z`,col)};
  [[200,55,C.leafD],[-20,55,C.leafD],[160,50,C.leaf],[20,52,C.leaf],[230,40,C.leaf],[-50,40,C.leaf],[120,38,C.leafL],[60,40,C.leafL],[270,30,C.leafD]].forEach(f=>h+=fr(...f));
  h+=O(tx,ty+2*s,4*s,C.brownD)+O(tx+4*s,ty+4*s,3*s,C.brown);
  return h;
}
function tree(x,base,r=26,col=C.leaf){return shadow(x,base,r*.8)+R(x-3,base-r*1.2,6,r*1.2,C.brown,2)+O(x,base-r*1.6,r,col)+O(x-r*.35,base-r*1.85,r*.55,C.leafL,'opacity=".55"')+O(x+r*.45,base-r*1.35,r*.5,C.leafD,'opacity=".35"')}
function lamp(x,base,h=110){return R(x-2,base-h,4,h,C.i,2)+P(`M${x} ${base-h}h14`,C.i,'stroke="'+C.i+'" stroke-width="4" stroke-linecap="round"')+R(x+10,base-h,10,5,C.m,2)}
function danfo(x,base,s=1,o={}){
  let h='';const f=o.flip?' scale(-1 1)':'';
  h+=E(0,0,72,7,C.i,'opacity=".14"');
  h+=P('M-70 -10v-42c0-7 5-12 12-12h104c9 0 14 4 17 11l9 20c2 4 2 6 2 10v13z',C.danfo);
  h+=R(-70,-33,144,7,C.i)+R(-70,-20,146,4,C.i);
  h+=P('M-70 -52c0-7 5-12 12-12h104c6 0 10 2 13 6h-129z',C.danfoD,'opacity=".5"');
  for(let k=0;k<5;k++)h+=R(-62+k*22,-58,17,20,k===3?C.i:'#3E2E27',3)+P(`M${-60+k*22} ${-41}l8 -15`,C.w,'stroke="#fff" stroke-width="2" opacity=".25"');
  h+=P('M52 -58h6c4 0 7 2 9 6l7 16h-22z',C.glass)+P('M55 -55l10 18',C.w,'stroke="#fff" stroke-width="2" opacity=".5"');
  h+=R(72,-22,6,5,C.ml,2)+R(-72,-22,5,5,C.t,2);
  h+=O(-42,-6,12,C.i)+O(-42,-6,5,C.zinc)+O(46,-6,12,C.i)+O(46,-6,5,C.zinc);
  h+=R(-58,-70,100,6,C.i,2)+R(-50,-76,30,6,C.t,2)+R(-14,-76,22,6,C.teal,2);
  if(o.conductor!==false){h+=`<g transform="translate(18 -14) scale(.62)">${person(0,0,1,{wave:true,hair:'cap',cap:C.t,top:C.w,seed:'cond'+x})}</g>`;}
  return `<g transform="translate(${x} ${base}) scale(${s})${f}"><g class="idle">${h}</g></g>`;
}
function keke(x,base,s=1,flip){let h=E(0,0,34,5,C.i,'opacity=".14"');h+=P('M-30 -8v-34c0-8 8-14 18-14h18c12 0 22 10 24 22l2 18z',C.danfo)+R(-30,-28,62,5,C.leaf)+P('M-20 -50h22v22h-22z',C.glass,'opacity=".9"')+R(-34,-60,52,6,C.i,3)+O(-20,-4,8,C.i)+O(-20,-4,3,C.zinc)+O(24,-4,8,C.i)+O(24,-4,3,C.zinc);return `<g transform="translate(${x} ${base}) scale(${flip?-s:s} ${s})">${h}</g>`}
function stall(x,base,s=1,c1=C.t,c2=C.m){let h=shadow(0,0,40)+R(-2,-70,4,70,C.i,2)+P('M-44 -64Q0 -96 44 -64z',c1)+P('M-44 -64Q-22 -90 0 -80Q-14 -76 -22 -66z',c2)+P('M0 -80Q22 -90 44 -64L22 -66Q14 -76 0 -80z',c2)+R(-30,-28,60,4,C.brown,1)+R(-26,-24,4,24,C.brownD)+R(22,-24,4,24,C.brownD);
  h+=O(-18,-33,5,C.m)+O(-8,-33,5,C.t)+O(2,-34,5,C.leaf)+R(12,-40,14,10,C.s,2);return `<g transform="translate(${x} ${base}) scale(${s})">${h}</g>`}
function tank(x,y,s=1){return `<g transform="translate(${x} ${y}) scale(${s})">${R(-9,-16,18,16,C.i,3)}${R(-9,-12,18,2,'#4A3A33')}${R(-9,-6,18,2,'#4A3A33')}${R(-7,-18,14,3,'#4A3A33',1.5)}</g>`}
function bldg(x,base,w,h,o={}){
  const r=rng(o.seed||(x+'b'+w+h));const wall=o.wall||pick(r,['#F4B48A','#F6E3C6','#E8B54A','#EE8A6B','#F3C4C0','#FFF1DE','#D9C3A5','#C9DCC8']);
  const dark=o.dark||'rgba(42,28,22,.10)';let g='';
  g+=E(x+w/2,base,w*.6,5,C.i,'opacity=".08"');
  g+=R(x,base-h,w,h,wall);g+=R(x+w*.78,base-h,w*.22,h,dark);
  const roof=o.roof||pick(r,['flat','pitch','parapet','flat']);
  if(roof==='pitch'){g+=P(`M${x-6} ${base-h}L${x+w/2} ${base-h-w*.28}L${x+w+6} ${base-h}z`,o.roofc||pick(r,[C.zinc,C.t,'#B5552F',C.clay]));g+=P(`M${x+w/2} ${base-h-w*.28}L${x+w+6} ${base-h}h-${w*.35}z`,C.i,'opacity=".12"')}
  if(roof==='parapet'){g+=R(x-3,base-h-6,w+6,8,o.roofc||C.cr,2);g+=tank(x+w*.75,base-h-6,1)}
  if(roof==='flat'){g+=R(x-2,base-h-4,w+4,5,'rgba(42,28,22,.18)',2);if(r()<.6)g+=tank(x+w*.3,base-h-4,.9)}
  const fl=o.floors||Math.max(1,Math.floor((h-34)/26));const cols=Math.max(1,Math.floor((w-10)/22));const cw=(w-12)/cols;
  const style=o.win||pick(r,['louvre','shutter','louvre','curtain']);const shc=pick(r,[C.teal,C.t,C.leaf,'#5C7FA3',C.md]);
  for(let f=0;f<fl;f++)for(let c=0;c<cols;c++){const wx=x+6+c*cw+cw*.18,wy=base-h+10+f*26,ww=cw*.64;
    if(wy>base-40)continue;const rr=r();
    if(style==='louvre'){g+=R(wx,wy,ww,15,C.glass,2);for(let k=1;k<4;k++)g+=R(wx,wy+k*3.8,ww,1.1,C.glassD)}
    else if(style==='shutter'){g+=R(wx,wy,ww,15,'#3E2E27',2);if(rr<.7){g+=R(wx,wy,ww/2-.5,15,shc,1.5)+R(wx+ww/2+.5,wy,ww/2-.5,15,shc,1.5)+R(wx+ww/4-.5,wy+3,1,9,C.i,0,'opacity=".25"')+R(wx+ww*.75-.5,wy+3,1,9,C.i,0,'opacity=".25"')}else{g+=R(wx-2,wy,3,15,shc,1)+R(wx+ww-1,wy,3,15,shc,1)+R(wx+2,wy+9,ww-4,6,C.leaf,3)}}
    else{g+=R(wx,wy,ww,15,'#FFF4DE',2)+P(`M${wx} ${wy}h${ww}v6q-${ww/4} 5 -${ww/2} 0q-${ww/4} 5 -${ww/2} 0z`,pick(r,[C.rose,C.m,C.teal]))}
    g+=R(wx-1.5,wy+14,ww+3,2.2,C.i,1,'opacity=".18"');
    if(o.balcony&&f===0)g+=R(wx-2,wy+14,ww+4,3,C.i,1.5);
  }
  // ground floor shop
  if(o.shop!==false){const sc=o.awn||pick(r,[C.t,C.m,C.teal,C.leaf,C.rose]);
    g+=R(x+4,base-30,w-8,30,'#3E2E27',2);g+=R(x+8,base-26,w*.38,26,o.shopIn||pick(r,[C.ml,C.b,C.tealL,C.s]));
    const n=Math.max(3,Math.floor(w/10));for(let k=0;k<n;k++)g+=P(`M${x+2+k*(w-4)/n} ${base-38}h${(w-4)/n}v8c0 3-${(w-4)/n} 3-${(w-4)/n} 0z`,k%2?C.w:sc);
    if(o.sign)g+=R(x+w*.15,base-50,w*.7,11,o.signc||C.i,2)+`<text x="${x+w/2}" y="${base-41.6}" text-anchor="middle" font-size="7.5" font-weight="700" font-family="Figtree,sans-serif" fill="${o.signt||C.m}" letter-spacing=".3">${o.sign}</text>`;
  }
  if(o.ac)g+=R(x+w-18,base-h+30,12,8,C.w,1.5)+R(x+w-16,base-h+32,8,1,C.zinc);
  return g;
}
function birds(x,y,n=3){let g='';for(let k=0;k<n;k++)g+=P(`M${x+k*16} ${y+(k%2)*6}q4 -4 8 0q4 -4 8 0`,'none','stroke="'+C.i+'" stroke-width="1.6" stroke-linecap="round" opacity=".55"');return `<g class="flap">${g}</g>`}
function bunting(x1,x2,y,cols){let g=P(`M${x1} ${y}Q${(x1+x2)/2} ${y+18} ${x2} ${y}`,'none','stroke="'+C.i+'" stroke-width="1" opacity=".4"');const n=Math.floor((x2-x1)/18);for(let k=1;k<n;k++){const t=k/n,x=x1+(x2-x1)*t,yy=y+18*4*t*(1-t)*.5*2;g+=P(`M${x-5} ${yy}h10l-5 9z`,cols[k%cols.length])}return `<g class="sway">${g}</g>`}
function pot(x,base,c){return R(x-7,base-12,14,12,c,3)+E(x,base-20,9,10,C.leaf)+E(x-4,base-24,5,6,C.leafL)}
function hills(w,y,col,amp=18,seed='h'){const r=rng(seed);let d=`M0 ${y}`;for(let x=0;x<=w;x+=60)d+=`Q${x+30} ${y-amp-r()*amp} ${x+60} ${y}`;return P(d+`V${y+400}H0z`,col)}
function skyline(w,base,col,seed='sl'){const r=rng(seed);let g='';let x=-10;while(x<w){const bw=18+r()*34,bh=30+r()*90;g+=R(x,base-bh,bw,bh,col);if(r()<.3)g+=R(x+bw*.4,base-bh-12,3,12,col);x+=bw+2}return g}
function water(x,y,w,h,id='wt'){let g=`<defs><linearGradient id="${id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${C.water}"/><stop offset="1" stop-color="${C.waterD}"/></linearGradient></defs>`+R(x,y,w,h,`url(#${id})`);const r=rng(id);for(let k=0;k<Math.floor(w*h/1800);k++)g+=R(x+r()*w,y+6+r()*(h-10),10+r()*24,2,C.w,1,'opacity=".35"');return g}
function canoe(x,y,s=1){return `<g transform="translate(${x} ${y}) scale(${s})">${P('M-30 0q30 10 60 0l-6 6h-48z',C.brownD)}${R(-2,-34,2,34,C.i)}${P('M0 -34l18 26h-18z',C.cr)}${person(-14,0,.32,{seed:'cn'+x,top:C.t})}</g>`}
function thirdMainland(y,w){let g=R(0,y,w,8,'#E9E1D4')+R(0,y+8,w,3,'#CFC5B6');for(let x=20;x<w;x+=46)g+=R(x,y+11,5,26,'#D8CFC1');return g}
function cableBridge(x,base,w,s=1){let g=R(x,base,w,9,'#EFE7DA')+R(x,base+9,w,3,'#CFC5B6');const px=x+w*.55;g+=R(px-5,base-110*s,10,120*s,C.cr)+R(px-5,base-110*s,10,10,C.t);for(let k=1;k<=6;k++){g+=P(`M${px} ${base-105*s+k*8}L${px-k*w*.075} ${base}`,C.i,'stroke="'+C.i+'" stroke-width="1" opacity=".45"');g+=P(`M${px} ${base-105*s+k*8}L${px+k*w*.065} ${base}`,C.i,'stroke="'+C.i+'" stroke-width="1" opacity=".45"')}for(let k=0;k<w;k+=40)g+=R(x+k,base+12,5,30,'#D8CFC1');return g}
function frame(x,y,w,h,col){return R(x,y,w,h,C.i,2)+R(x+3,y+3,w-6,h-6,col)}

/* ---- scenes ---- */
const SCN = {
onboard1(){const W=390,H=440;let g=sky(W,H,'#BFE5EA','#FFF1E2','ob1');
  g+=sun(300,90,30)+cloud(30,70,1)+cloud(220,40,.7);
  g+=skyline(W,300,'#E5D2C2','ob1s');
  g+=bldg(-10,330,90,170,{seed:'a1',roof:'parapet',wall:'#F4B48A',sign:'PHONES',awn:C.teal});
  g+=bldg(84,330,70,120,{seed:'a2',roof:'pitch',wall:'#FFF1DE',awn:C.t,sign:'BUKA'});
  g+=bldg(158,330,110,200,{seed:'a3',roof:'flat',wall:'#E8B54A',awn:C.rose,ac:true});
  g+=bldg(272,330,80,140,{seed:'a4',roof:'parapet',wall:'#EE8A6B',awn:C.m,sign:'FABRICS',signc:C.cr,signt:C.t});
  g+=bldg(354,330,60,110,{seed:'a5',roof:'pitch',wall:'#C9DCC8',awn:C.t});
  g+=R(0,330,W,22,C.walk)+R(0,352,W,88,'#D9CDBD')+R(0,394,W,4,C.w,0,'opacity=".7" stroke-dasharray="18 14"');
  for(let x=0;x<W;x+=40)g+=R(x+8,394,20,3,C.w,1.5,'opacity=".8"');
  g+=bunting(84,354,212,[C.t,C.m,C.teal,C.rose]);
  g+=palm(30,352,150,1,10)+stall(330,350,.9,C.teal,C.m)+pot(70,352,C.t)+pot(250,352,C.teal);
  g+=person(120,352,.9,{seed:'pa',hair:'gele',gele:C.t,top:C.m,dress:true,bag:C.teal})+person(150,352,.9,{seed:'pb',hair:'low',top:C.teal,phone:true})+person(270,352,.85,{seed:'pc',hair:'braids',top:C.rose,flip:true,wave:true});
  g+=danfo(205,428,1.15,{});
  return `<svg viewBox="0 0 ${W} ${H}" preserveAspectRatio="xMidYMax slice" aria-hidden="true">${g}</svg>`},
onboard2(){const W=390,H=440;let g=sky(W,H,'#FFD9B8','#FFF4E8','ob2');
  g+=sun(80,110,38)+cloud(240,60,.8)+cloud(-20,40,.6);
  g+=skyline(W,250,'#F0C9AE','ob2s')+water(0,250,W,190,'ob2w');
  g+=thirdMainland(262,W);
  g+=canoe(90,330,1.1)+canoe(320,300,.7);
  // paper receipt held by a character on a jetty
  g+=R(160,370,240,16,C.brown)+R(170,386,6,60,C.brownD)+R(360,386,6,60,C.brownD);
  g+=`<g class="float"><g transform="translate(262 372) rotate(-6)">${P('M-46 -170h92v150l-8-6-8 6-8-6-8 6-8-6-8 6-8-6-8 6-8-6-8 6-8-6z',C.w)}${R(-46,-170,92,16,C.m)}<text x="0" y="-158" text-anchor="middle" font-size="9" font-weight="700" fill="${C.i}" font-family="Figtree,sans-serif">YOUR SATURDAY</text>${[0,1,2,3].map(k=>R(-36,-142+k*22,46,5,k===0?C.t:C.s,2.5)+R(18,-142+k*22,18,5,C.s,2.5)).join('')}${R(-36,-50,72,2,C.i,1,'opacity=".3"')}${R(-36,-42,30,6,C.i,3)}${R(14,-42,22,6,C.t,3)}</g></g>`;
  g+=person(205,370,1.05,{seed:'rc',hair:'afro',top:C.t,bot:C.i,wave:true})+person(322,370,1,{seed:'rd',hair:'gele',gele:C.teal,top:C.m,dress:true,flip:true});
  return `<svg viewBox="0 0 ${W} ${H}" preserveAspectRatio="xMidYMax slice" aria-hidden="true">${g}</svg>`},
name(){const W=390,H=380;let g=sky(W,H,'#FFD9B8','#FFF6EE','nm');
  g+=cloud(40,50,.7)+cloud(270,30,.55)+sun(320,90,26)+skyline(W,250,'#F0D2BC','nms');
  g+=bldg(120,300,190,170,{seed:'door',roof:'parapet',wall:'#EE8A6B',shop:false,floors:2,win:'shutter'});
  g+=R(178,190,74,110,'#3E2E27',6)+R(184,196,62,104,'#FFE7C9',4)+P('M184 196h26v104h-26z',C.t)+O(205,250,2.6,C.m)+R(170,296,90,6,C.clay,2);
  g+=R(0,300,W,80,C.walk)+R(0,330,W,50,'#E8DCCB');
  g+=person(232,318,1.05,{seed:'nmp',hair:'braids',top:C.m,bot:C.i,wave:true,bag:C.teal});
  g+=palm(70,318,150,1,12)+stall(345,322,.62,C.teal,C.m)+keke(40,360,.55,true);
  return `<svg viewBox="0 0 ${W} ${H}" preserveAspectRatio="xMidYMax slice" aria-hidden="true">${g}</svg>`},
street(){const W=1600,H=250,base=196;const r=rng('dkstreet');let g='';
  g+=skyline(W,150,'#F3DCCB','dks')+cloud(220,26,.8)+cloud(980,14,.7)+cloud(1380,40,.6);
  let x=-20;const walls=['#F6E3C6','#F3C4C0','#E8C27A','#CFE5E8','#FFF1DE','#F4B48A','#E9D6CF'];const signs=['BUKA','BOOKS','SUYA','HUB','PHONES','','',''];let k=0;
  while(x<W){const w=90+r()*80,h=70+r()*90;if(k%4===2){g+=palm(x+30,base,110+r()*30,.85,r()<.5?-8:8);x+=60;k++;continue}
    g+=bldg(x,base,w,h,{seed:'dk'+k,roof:pick(r,['flat','pitch','parapet']),wall:pick(r,walls),awn:pick(r,[C.t,C.teal,C.m,C.rose]),sign:pick(r,signs)});x+=w+6;k++}
  g+=bunting(120,640,112,[C.t,C.m,C.teal,C.w])+bunting(900,1420,104,[C.m,C.rose,C.teal,C.w]);
  g+=R(0,base,W,10,'#EADFD1')+R(0,base+10,W,H-base-10,'#DDD2C2');for(let xx=20;xx<W;xx+=70)g+=R(xx,base+30,34,4,'#fff',2,'opacity=".8"');
  for(let i=0;i<14;i++){const px=40+i*112+r()*40;g+=person(px,base+4,.62,{seed:'dp'+i,wave:i%3===0})}
  for(let i=0;i<5;i++)g+=stall(180+i*300+r()*60,base+6,.62,pick(r,[C.t,C.teal,C.m]),C.w);
  g+=`<g class="dkbus">${danfo(0,base+46,.62,{conductor:true})}</g><g class="dkkeke">${keke(0,base+40,.6,true)}</g>`;
  return `<svg viewBox="0 0 ${W} ${H}" preserveAspectRatio="xMidYMax slice" aria-hidden="true">${g}</svg>`},
desktop(){const W=520,H=360;let g=sky(W,H,'#BFE5EA','#FFF6EE','dk');
  g+=cloud(40,40,.8)+cloud(380,60,.6)+sun(450,70,24);
  g+=skyline(W,230,'#E5D2C2','dks')+R(0,230,W,40,C.walk)+R(0,270,W,90,'#D9CDBD');
  g+=bldg(20,230,90,120,{seed:'d1',roof:'pitch',awn:C.t,sign:'BUKA'})+bldg(380,230,110,150,{seed:'d2',roof:'parapet',awn:C.teal});
  g+=danfo(250,300,1,{});g+=palm(150,232,110,.9,6);
  g+=person(440,262,.8,{seed:'dp1',hair:'gele',dress:true,top:C.m})+person(470,262,.8,{seed:'dp2',hair:'cap',top:C.t,flip:true});
  return `<svg viewBox="0 0 ${W} ${H}" preserveAspectRatio="xMidYMid slice" aria-hidden="true">${g}</svg>`},
emptyLib(){const W=300,H=200;let g=E(150,176,110,14,C.s);g+=P('M100 80h100l-8 92h-84z',C.t)+P('M118 82c0-30 64-30 64 0',C.m,'fill="none" stroke="'+C.m+'" stroke-width="7" stroke-linecap="round"')+R(118,110,64,8,C.m,4)+person(232,176,.8,{seed:'el',hair:'low',top:C.teal,wave:true})+palm(50,178,100,.8,8);return `<svg viewBox="0 0 ${W} ${H}" aria-hidden="true">${g}</svg>`},
emptyLogs(){const W=300,H=200;let g=E(150,176,120,14,C.s);g+=R(90,60,120,110,C.w,6)+R(90,60,120,18,C.m,6)+R(104,92,70,6,C.s,3)+R(104,108,90,6,C.s,3)+R(104,124,50,6,C.s,3);
  [[60,170],[78,160],[56,150],[74,140]].forEach(([x,y],k)=>g+=E(x,y,6,9,C.td,`opacity="${.25+k*.12}" transform="rotate(-20 ${x} ${y})"`));g+=person(240,176,.8,{seed:'eg',hair:'gele',dress:true,top:C.rose,gele:C.m});return `<svg viewBox="0 0 ${W} ${H}" aria-hidden="true">${g}</svg>`},
noResults(){const W=300,H=180;let g=E(150,164,110,12,C.s);g+=`<g transform="translate(140 150) rotate(-12)">${IC.search.replace(/<path d="M20 20l7 7"[^>]*\/>/,'')}</g>`;g+=`<g transform="translate(110 60) scale(2.6)">${IC.search}</g>`+person(225,164,.75,{seed:'nr',hair:'afro',top:C.m,flip:true});return `<svg viewBox="0 0 ${W} ${H}" aria-hidden="true">${g}</svg>`},
win(){const W=300,H=260;const rr=rng('win');let g=O(150,140,112,'#FDEEE4')+O(150,140,84,'#FBE1D2','opacity=".6"')+sun(232,62,18);
  for(let k=0;k<22;k++){const a=rr()*Math.PI*2,d=70+rr()*80;g+=R(150+Math.cos(a)*d,130+Math.sin(a)*d*.8,5,9,pick(rr,[C.t,C.m,C.teal,C.rose]),1.5,`transform="rotate(${(rr()*90).toFixed(0)} ${(150+Math.cos(a)*d).toFixed(0)} ${(130+Math.sin(a)*d*.8).toFixed(0)})" class="tw" style="animation-delay:-${(rr()*3).toFixed(1)}s"`)}
  g+=`<g transform="translate(96 70) rotate(-6)">${P('M0 0h66v104l-5.5-4-5.5 4-5.5-4-5.5 4-5.5-4-5.5 4-5.5-4-5.5 4-5.5-4-5.5 4-5.5-4z','#fff','stroke="#EADFD1" stroke-width="1.5"')}${R(8,10,34,5,C.t,2)}${[0,1,2].map(i=>R(8,24+i*14,38,4,'#EADFD1',2)+R(50,24+i*14,8,4,'#EADFD1',2)).join('')}</g>`;
  g+=`<g transform="translate(176 92) rotate(12)">${R(-30,-16,60,32,'none',8,'stroke="'+C.t+'" stroke-width="3"')}${R(-25,-11,50,22,'none',5,'stroke="'+C.t+'" stroke-width="1.5"')}<text x="0" y="5" text-anchor="middle" font-size="13" font-weight="800" fill="${C.t}" style="font-family:var(--head)">DONE</text></g>`;
  g+=E(150,236,90,8,C.i,'opacity=".08"')+person(112,236,.95,{seed:'w1',hair:'afro',top:C.t,wave:true})+person(188,236,.95,{seed:'w2',hair:'gele',top:C.m,dress:true,wave:true});
  return `<svg viewBox="0 0 ${W} ${H}" aria-hidden="true">${g}</svg>`},
done(){const W=300,H=220;let g=sky(W,H,'#FFD9B8','#FFF6EE','dn')+sun(150,90,40)+water(0,140,W,80,'dnw')+canoe(70,170,.7);g+=person(150,210,1,{seed:'dn1',hair:'afro',top:C.t,wave:true})+person(190,210,.95,{seed:'dn2',hair:'gele',dress:true,top:C.m,wave:true,flip:true});return `<svg viewBox="0 0 ${W} ${H}" preserveAspectRatio="xMidYMax slice" aria-hidden="true">${g}</svg>`},
};
/* neighbourhood vignettes: each one built differently */
function hoodArt(id){const W=300,H=190;let g='';const base=160;
  if(id==='yaba'){g=sky(W,H,'#BFE5EA','#FFF1E2','hy')+cloud(200,20,.6)+skyline(W,130,'#E5D2C2','hys');g+=bldg(10,base,70,120,{seed:'y1',roof:'flat',wall:C.glass,awn:C.teal,sign:'HUB'})+bldg(84,base,64,80,{seed:'y2',roof:'pitch',awn:C.t,sign:'BUKA'})+bldg(152,base,80,100,{seed:'y3',roof:'parapet',awn:C.m});g+=R(0,base,W,30,C.walk)+danfo(230,184,.62,{})+person(60,176,.55,{seed:'yp1',phone:true,top:C.teal})+person(90,176,.55,{seed:'yp2',hair:'gele',dress:true})+palm(280,170,100,.8,-6)}
  if(id==='surulere'){g=sky(W,H,'#FFE1C2','#FFF6EE','hs')+sun(240,50,20);g+=P('M20 150Q150 60 280 150z','#E8D7C4')+P('M40 150Q150 80 260 150z','#D9734E')+R(60,60,4,90,C.i)+R(236,60,4,90,C.i)+R(52,56,20,10,C.m,2)+R(228,56,20,10,C.m,2);g+=R(0,150,W,40,C.walk)+bldg(10,170,60,60,{seed:'s1',roof:'pitch',sign:'AMALA',awn:C.t})+person(130,180,.6,{seed:'sp',hair:'cap'})+person(170,180,.6,{seed:'sp2',hair:'gele',dress:true})+keke(250,182,.7)}
  if(id==='ikoyi'){g=sky(W,H,'#CDEBEA','#F7F3EA','hi')+water(0,110,W,40,'hiw')+cableBridge(-10,108,320,.6);g+=R(0,150,W,40,C.walk)+tree(30,160,22)+tree(270,160,24,C.leafD)+bldg(70,162,150,70,{seed:'i1',roof:'flat',wall:'#F6E3C6',awn:C.i,sign:'BOOKS · VINYL',signc:C.t,signt:C.cr});g+=person(240,180,.55,{seed:'ip',hair:'braids',bag:C.m})}
  if(id==='vi'){g=sky(W,H,'#C9E6EE','#FFF1E2','hv')+skyline(W,140,'#D7C7BA','hvs');g+=R(30,40,110,120,C.w)+R(30,40,110,10,C.i)+frame(42,60,40,30,C.t)+frame(90,58,38,46,C.m)+frame(44,98,36,30,C.teal)+R(150,70,120,90,'#F6E3C6')+frame(162,84,44,34,C.plum)+frame(214,84,44,34,C.rose);g+=R(0,160,W,30,C.walk)+person(110,182,.55,{seed:'vp',hair:'gele',dress:true,gele:C.plum})+person(200,182,.55,{seed:'vp2',hair:'low',top:C.m})}
  if(id==='lekki'){g=sky(W,H,'#BFE5EA','#FFF1E2','hl')+sun(60,40,18)+water(0,100,W,50,'hlw')+cableBridge(120,98,200,.7);g+=R(0,150,W,40,'#F4E2C8')+palm(40,165,120,.8,10)+palm(80,170,90,.7,-8)+R(150,120,120,40,C.w)+R(150,116,120,6,C.t)+frame(160,128,22,22,C.m)+frame(190,128,22,22,C.teal)+frame(220,128,22,22,C.t)+person(260,182,.55,{seed:'lp',hair:'braids',top:C.rose})}
  if(id==='gbagada'){g=sky(W,H,'#D5EEE6','#FFF6EE','hg');g+=tree(30,150,24)+bldg(50,150,70,60,{seed:'g1',roof:'pitch',roofc:C.t,shop:false})+bldg(130,150,80,70,{seed:'g2',roof:'pitch',roofc:C.zinc,awn:C.m,sign:'KITCHEN'})+bldg(218,150,70,56,{seed:'g3',roof:'pitch',roofc:C.clay,shop:false})+tree(285,150,20,C.leafD);g+=R(0,150,W,40,C.walk)+keke(80,182,.7,true)+person(200,180,.55,{seed:'gp',hair:'scarf'})}
  if(id==='ikeja'){g=sky(W,H,'#CFEAF0','#FFF6EE','hk')+cloud(30,20,.5)+skyline(W,120,'#E5D2C2','hks');g+=R(150,70,140,90,'#F6E3C6')+R(150,64,140,10,C.t)+`<text x="220" y="88" text-anchor="middle" font-size="12" font-weight="800" font-family="Figtree,sans-serif" fill="${C.t}">MALL</text>`+[0,1,2,3].map(k=>R(162+k*32,98,22,28,C.glass,2)).join('');g+=bldg(10,160,110,90,{seed:'ik1',roof:'parapet',awn:C.teal,sign:'PHONES',signc:C.i,signt:C.m});g+=R(0,160,W,30,C.walk);g+=stall(140,180,.55,C.teal,C.m)+stall(250,182,.5,C.t,C.m)+person(190,184,.55,{seed:'ikp',phone:true,hair:'cap'})+person(110,184,.55,{seed:'ikp2',hair:'gele',dress:true})+keke(282,186,.6)}
  if(id==='ebute'){g=sky(W,H,'#E2EEE4','#FFF6EE','he');g+=bldg(20,140,110,80,{seed:'e1',roof:'pitch',roofc:C.zinc,balcony:true,shop:false,wall:'#F3C4C0'})+bldg(140,140,90,70,{seed:'e2',roof:'pitch',roofc:C.t,shop:false,wall:'#F6E3C6'});g+=R(0,140,W,50,C.walk)+R(0,160,W,4,C.zincD)+R(0,172,W,4,C.zincD);for(let x=0;x<W;x+=16)g+=R(x,158,6,20,C.brown,1);g+=R(150,120,130,36,C.t,6)+R(150,138,130,4,C.m)+[0,1,2,3].map(k=>R(160+k*30,126,20,10,C.glass,2)).join('')}
  return `<svg viewBox="0 0 ${W} ${H}" preserveAspectRatio="xMidYMax slice" aria-hidden="true">${g}</svg>`}
/* place header scenes, by category and seeded per place */
function placeArt(p){if(p.dir&&p.cat==='music')return outingArt({id:p.id,scene:'dj'});return placeArt0(p)}
function placeArt0(p){const r=rng(p.id);const W=390,H=170;let g='';const base=150;
  if(p.id==='lagoon-front'){g=sky(W,H,'#FFD9B8','#FFF4E8','pa'+p.id)+sun(300,50,22)+water(0,90,W,80,'pw'+p.id)+thirdMainland(100,W)+canoe(120,140,.8)+tree(20,160,26)+person(70,165,.6,{seed:'lf',hair:'braids',top:C.t})+person(95,165,.6,{seed:'lf2',hair:'low',top:C.teal})}
  else if(p.id==='link-bridge'){g=sky(W,H,'#BFE5EA','#FFF1E2','pa'+p.id)+water(0,100,W,70,'pw'+p.id)+cableBridge(0,96,W,.9)+person(120,96,.42,{seed:'lb1',top:C.t})+person(150,96,.42,{seed:'lb2',top:C.m,hair:'cap'})}
  else if(p.cat==='food'){g=sky(W,H,'#FFE1C2','#FFF6EE','pa'+p.id)+skyline(W,110,'#EBD5C4','ps'+p.id)+bldg(20,base,150,100,{seed:p.id,roof:pick(r,['pitch','parapet']),awn:pick(r,[C.t,C.teal,C.m]),sign:p.name.toUpperCase().slice(0,16),signc:C.cr,signt:C.t})+R(0,base,W,30,C.walk)+stall(230,base+4,.8,pick(r,[C.t,C.teal]),C.m)+E(320,base-8,24,10,C.i)+E(320,base-14,20,6,C.amala)+person(190,base+10,.6,{seed:p.id+'a'})+person(290,base+12,.62,{seed:p.id+'b',hair:'gele',dress:true})}
  else if(p.cat==='fine'){g=R(0,0,W,H,'#2F2422');for(let k=0;k<7;k++)g+=E(30+k*56,24,18,10,'#FFD9A0','opacity=".25"')+R(28+k*56,0,4,20,'#5A463D');g+=R(0,110,W,60,'#4A3631')+R(30,96,330,10,'#7A5A4E',3);[[90,96],[200,96],[310,96]].forEach(([x,y],k)=>{g+=E(x,y,34,5,C.w)+E(x,y-3,22,6,pick(r,[C.t,C.md,C.leaf]))+R(x+40,y-34,3,30,C.glass,1)+E(x+41.5,y-36,7,9,C.glass,'opacity=".7"')});g+=frame(150,26,80,50,C.m)+person(30,170,.62,{seed:p.id+'w',top:C.i,hair:'low'})+person(360,170,.62,{seed:p.id+'g',hair:'gele',dress:true,gele:C.m,top:C.plum,flip:true})}
  else if(p.cat==='beach'){g=sky(W,H,'#BFE5EA','#FFF1E2','pa'+p.id)+sun(320,40,18)+water(0,70,W,50,'pw'+p.id)+R(0,112,W,58,'#F3E3C2')+P('M0 112q50 -8 100 0t100 0 100 0 100 0v6H0z',C.w,'opacity=".7"');for(let k=0;k<4;k++)g+=stall(50+k*95,156,.62,pick(r,[C.t,C.teal,C.m,C.rose]),C.w);g+=palm(370,165,110,.8,-10)+person(150,165,.55,{seed:'lb1',top:C.m})+person(240,165,.55,{seed:'lb2',hair:'braids',top:C.teal})}
  else if(p.cat==='art'){g=R(0,0,W,H,'#FFF1DE')+R(0,base-10,W,40,'#E8D7C4');const cols=[C.t,C.m,C.teal,C.plum,C.rose,C.leaf];for(let k=0;k<5;k++){const w=40+r()*40,h=40+r()*50;g+=frame(20+k*74,30+r()*30,w,h,pick(r,cols))}g+=person(150,base+18,.62,{seed:p.id+'v',hair:'gele',dress:true})+person(260,base+18,.62,{seed:p.id+'w',hair:'low',flip:true})}
  else if(p.cat==='books'||p.cat==='music'){g=R(0,0,W,H,'#F6E3C6');for(let s=0;s<3;s++){g+=R(10,30+s*40,W-20,5,C.brown);let x=16;while(x<W-30){const bw=6+r()*10;g+=R(x,30+s*40-24-r()*8,bw,30,pick(r,[C.t,C.m,C.teal,C.plum,C.leaf,C.i]),1);x+=bw+1}}if(p.cat==='music'){g+=O(320,120,34,C.i)+O(320,120,12,C.t)}g+=person(80,base+18,.62,{seed:p.id+'r',hair:'braids',top:C.m})}
  else if(p.cat==='shopping'){g=sky(W,H,'#FFE1C2','#FFF6EE','pa'+p.id)+bldg(10,base,370,120,{seed:p.id,roof:'flat',wall:'#F6E3C6',floors:3,shop:false})+R(0,base,W,30,C.walk);for(let k=0;k<4;k++)g+=stall(50+k*95,base+10,.7,pick(r,[C.t,C.teal,C.m,C.rose]),pick(r,[C.m,C.leaf,C.plum]));g+=person(140,base+20,.6,{seed:'tj1',hair:'gele',dress:true,bag:C.m})}
  else if(p.cat==='tech'){g=sky(W,H,'#CDEBEA','#F7F3EA','pa'+p.id)+bldg(100,base,190,140,{seed:p.id,roof:'flat',wall:C.glass,awn:C.teal,sign:'294',signc:C.t,signt:C.cr})+R(0,base,W,30,C.walk)+danfo(60,base+20,.5,{})+person(320,base+18,.6,{seed:'tc',phone:true,hair:'cap'})}
  else {g=sky(W,H)+R(0,base,W,30,C.walk)+tree(80,base,26)}
  return `<svg viewBox="0 0 ${W} ${H}" preserveAspectRatio="xMidYMax slice" aria-hidden="true">${g}</svg>`}
/* outing art: small strip illustration used on receipts and plan rows */

/* ---------- scene kit for plans and events ---------- */
function crowd(r,y,col,n=16,lights){let g='';for(let k=0;k<n;k++){const x=k*(410/(n-1))-10+r()*8-4,h=r()*12;g+=R(x-12,y-20-h,24,44,col,11)+O(x,y-30-h,9,col);if(r()<.32){g+=P(`M${x+7} ${y-22-h}l11 -24`,'none',`stroke="${col}" stroke-width="5.5" stroke-linecap="round"`);if(lights&&r()<.6)g+=O(x+19,y-48-h,3,'#FFF4C2')+O(x+19,y-48-h,8,'#FFF4C2','opacity=".25"')}}return g}
function stars(r,n,h=90){let g='';for(let k=0;k<n;k++)g+=O(r()*390,r()*h,.8+r()*1.4,'#FFF6E0',`opacity="${(.4+r()*.5).toFixed(2)}"`);return g}
function beam(x,y,w,len,col,op=.16){return P(`M${x} ${y}L${x-w} ${y+len}L${x+w} ${y+len}Z`,col,`opacity="${op}"`)}
function stringLights(r,y,cols){let g=P(`M-10 ${y}Q100 ${y+26} 200 ${y}T410 ${y}`,'none','stroke="#1A1410" stroke-width="1.5" opacity=".6"');for(let x=8;x<390;x+=22){const t=x/390,yy=y+Math.sin(t*Math.PI*2)*-1+ (x<200?26*4*(x/200)*(1-x/200)*.5:26*4*((x-200)/210)*(1-(x-200)/210)*.5);g+=O(x,yy+3,3.4,pick(r,cols))+O(x,yy+3,8,pick(r,cols),'opacity=".2"')}return g}
function candle(x,base,h){return R(x-6,base-h,12,h,'#F6EEE3',2)+R(x-6,base-h,12,4,'#E9DDCC',2)+O(x,base-h-10,14,'#FFC861','opacity=".22" class="glow"')+P(`M${x} ${base-h-18}q6 8 0 13q-6 -5 0 -13z`,'#FFB43A')+P(`M${x} ${base-h-12}q3 4 0 7q-3 -3 0 -7z`,'#FFF1B8')}
function mask(x,y,s,col){return `<g transform="translate(${x} ${y}) scale(${s})">${E(0,0,13,18,col)}${E(-5,-3,3.5,2,C.i)}${E(5,-3,3.5,2,C.i)}${R(-4,7,8,3,C.i,1.5)}${P('M-13 -6h-5M13 -6h5','none','stroke="'+C.i+'" stroke-width="1.5"')}${R(-1,-18,2,-0,C.i)}</g>`}
function sceneArt(o,r,W,H){const id='sc'+o.id;let g='';switch(o.scene){
  case 'concert':{const pal=pick(r,[['#1E1B3A','#3A2A5C',C.m],['#2A1230','#5A2346',C.rose],['#10273A','#1F4A5E',C.tealL]]);g=sky(W,H,pal[0],pal[1],id);
    for(let k=0;k<5;k++){const x=50+k*72;g+=beam(x,14,34+r()*14,120,k%2?pal[2]:'#FFF1C9',.17)}
    g+=R(20,8,350,7,'#4A4A55',2);for(let k=0;k<5;k++)g+=O(50+k*72,16,5,'#FFF1C9');
    g+=R(36,46,26,40,'#14111B',3)+R(328,46,26,40,'#14111B',3)+O(49,58,6,'#2A2533')+O(49,74,8,'#2A2533')+O(341,58,6,'#2A2533')+O(341,74,8,'#2A2533');
    g+=R(30,86,330,9,'#14111B')+person(195,86,.42,{seed:'pf'+o.id,wave:true})+crowd(r,156,'#0D0A12',17,true);break}
  case 'festival':{g=sky(W,H,'#F27E55','#FFC995',id)+sun(330,30,16);g+=P('M40 112L195 6L350 112Z',C.t)+P('M195 6L350 112H262Z',C.td)+R(52,104,286,12,'#3A2430')+bunting(-10,400,6,[C.m,C.teal,C.w,C.rose])+bunting(-10,400,40,[C.w,C.m,C.teal]);
    g+=palm(22,150,110,.7,6)+palm(372,150,96,.6,-8)+R(180,10,3,26,C.i)+P('M183 10l18 6l-18 6z',C.m);g+=crowd(r,156,'#3A2430',16,true);break}
  case 'theatre':{g=sky(W,H,'#2B2350','#7A5585',id)+stars(r,26,70);g+=E(195,124,150,20,'#1F1A33','opacity=".5"')+E(195,116,128,22,'#D8D0C2')+P('M85 116Q195 6 305 116Z','#F1ECE2');for(let k=-4;k<=4;k++)g+=P(`M${195+k*6} 32Q${195+k*22} 70 ${195+k*24} 114`,'none','stroke="#D2C9B9" stroke-width="2"');
    g+=R(110,98,170,7,'#FFD98A',3)+R(0,128,W,22,'#1F1A33');for(let k=0;k<7;k++)g+=person(30+k*55,150,.33,{seed:'th'+k});break}
  case 'jazz':{g=sky(W,H,'#163430','#2F5C50',id)+stringLights(r,18,[C.m,'#FFE7A8',C.rose]);g+=tree(24,150,30,C.leafD)+tree(368,150,28,C.leafD)+R(70,112,250,9,'#6B4A3A',2)+R(70,121,250,29,'#4A3329');
    g+=person(150,112,.46,{seed:'jz1'})+P('M162 72q10 2 8 22q-1 10 -9 8l4 -4q5 0 4 -6l-4 -18z',C.m)+person(240,112,.46,{seed:'jz2'})+E(262,92,11,16,C.brown)+R(260,48,3,36,C.brownD)+E(262,96,6,4,C.brownD);
    for(let k=0;k<4;k++)g+=P(`M${110+k*50} ${50-k*6}v-10l8 -2v10`,'none','stroke="#FFE7A8" stroke-width="2"')+O(108+k*50,50-k*6,3,'#FFE7A8');break}
  case 'carnival':{g=sky(W,H,'#BFE5EA','#FFF1E2',id)+bunting(0,390,16,[C.t,C.m,C.teal,C.rose,C.plum])+R(0,126,W,24,C.walk);
    for(let k=0;k<4;k++){const x=50+k*98,c1=pick(r,[C.t,C.plum,C.teal,C.rose]),c2=pick(r,[C.m,C.w,C.leafL]);for(let f=0;f<9;f++){const a=-Math.PI+f*Math.PI/8;g+=E(x+Math.cos(a)*26,82+Math.sin(a)*30,7,18,f%2?c1:c2,`transform="rotate(${(a*180/Math.PI+90).toFixed(0)} ${(x+Math.cos(a)*26).toFixed(1)} ${(82+Math.sin(a)*30).toFixed(1)})"`)}g+=person(x,140,.5,{seed:'cv'+k,top:c1,dress:true,wave:k%2===0})}
    for(let k=0;k<30;k++)g+=R(r()*W,r()*120,4,7,pick(r,[C.t,C.m,C.teal,C.rose]),1,`transform="rotate(${(r()*90).toFixed(0)})" opacity=".8"`);break}
  case 'strings':{g=sky(W,H,'#2A1C16','#4A3127',id);for(let k=0;k<9;k++)g+=candle(24+k*44,150-(k%3)*4,18+((k*7)%5)*8);
    g+=`<g transform="translate(205 76) rotate(-24)">${E(0,14,22,17,'#B5652F')}${E(0,-12,18,14,'#B5652F')}${E(0,2,10,6,'#8B4A22')}${R(-3,-62,6,48,'#3A2018',2)}${R(-5,-70,10,10,'#3A2018',3)}${P('M-1 -62V28M1 -62V28','none','stroke="#F6EEE3" stroke-width=".7"')}</g>`+P('M240 30l70 -16','none','stroke="#D8B48A" stroke-width="2.5" stroke-linecap="round"');
    g+=P('M300 40v-14l10 -3v14','none','stroke="#FFE7A8" stroke-width="2"')+O(298,40,3.2,'#FFE7A8')+O(308,37,3.2,'#FFE7A8');break}
  case 'rnb':{g=sky(W,H,'#3A1438','#7A2F5E',id)+beam(195,0,70,150,'#FFD9F0',.16)+beam(195,0,40,150,'#FFFFFF',.12);
    g+=R(193,62,4,80,'#1A1018')+E(195,142,22,5,'#1A1018')+P('M195 62l-16 -10','none','stroke="#1A1018" stroke-width="4" stroke-linecap="round"')+E(176,50,8,10,'#2E2230')+E(176,48,5,6,'#5A4A5E');
    for(let k=0;k<7;k++){const x=40+r()*310,y=20+r()*90;g+=P(`M${x} ${y+4}c-6 -9 -14 0 0 8c14 -8 6 -17 0 -8z`,pick(r,[C.rose,'#FFB3C7',C.m]),'opacity=".85"')}g+=crowd(r,160,'#200A1E',12,false);break}
  case 'dj':{g=sky(W,H,'#0E1626','#1E2A44',id);[['#4FD1C5',-1],['#E98AD9',1],['#F2A93B',-1],['#7FB2FF',1]].forEach(([c,d],k)=>{g+=P(`M${d<0?0:390} ${10+k*8}L${195+d*-40+k*12} 150`,'none',`stroke="${c}" stroke-width="2" opacity=".65"`)});
    g+=person(195,92,.44,{seed:'dj'+o.id,wave:true})+R(100,88,190,30,'#22222C',4)+R(100,88,190,5,'#3A3A48',3)+O(150,103,16,'#0E0E14')+O(150,103,5,C.t)+O(240,103,16,'#0E0E14')+O(240,103,5,C.m)+R(186,96,18,14,'#3A3A48',2);
    g+=crowd(r,160,'#070A12',16,true);break}
  case 'xmas':{g=sky(W,H,'#17352A','#2E5A47',id)+stringLights(r,12,[C.m,C.t,'#FFE7A8',C.tealL]);
    for(let k=0;k<4;k++)g+=P(`M${110-k*0} ${36+k*24}L${80-k*10} ${76+k*24}H${140+k*10}Z`,k%2?C.leaf:C.leafD);g+=R(104,134,12,16,C.brown)+P('M110 22l3 8h8l-6 5 2 8-7-5-7 5 2-8-6-5h8z',C.m);
    for(let k=0;k<10;k++)g+=O(78+r()*64,52+r()*76,3.5,pick(r,[C.t,C.m,C.w,C.rose]));
    g+=R(258,60,4,86,'#10221B')+E(260,146,20,4,'#10221B')+E(260,52,8,11,'#3A4A44')+person(310,150,.52,{seed:'xm',dress:true,top:C.t,wave:true});break}
  case 'bonfire':{g=sky(W,H,'#141C36','#3A2F5A',id)+stars(r,30,60)+R(0,92,W,18,'#355C7A')+P('M0 110H390V150H0Z','#C9A56B');
    g+=O(195,112,46,'#FFB43A','opacity=".18" class="glow"')+R(170,118,50,7,C.brownD,3,'transform="rotate(12 195 121)"')+R(170,118,50,7,C.brown,3,'transform="rotate(-12 195 121)"')+P('M180 118q-4 -26 15 -44q-2 18 10 26q4 -12 0 -20q16 14 6 38z','#F2A93B')+P('M188 118q-2 -16 8 -26q0 12 8 18q2 -6 0 -10q8 10 2 18z','#FFE08A');
    for(let k=0;k<6;k++){const x=k<3?60+k*36:230+(k-3)*36;g+=person(x,146,.4,{seed:'bf'+k})}break}
  case 'campus':{g=sky(W,H,'#CFEAF0','#F6F0E6',id)+cloud(60,20,.6)+cloud(280,14,.5);g+=R(80,52,230,78,'#F3E3C9')+P('M70 54L195 18L320 54Z','#C8664A');for(let k=0;k<7;k++)g+=R(96+k*30,62,10,62,'#FFF8EC')+R(96+k*30,62,10,4,'#E2D2B8');
    g+=R(0,130,W,20,C.walk)+tree(34,140,26)+tree(360,140,30,C.leafD)+person(150,148,.44,{seed:'cp1'})+person(228,148,.44,{seed:'cp2',wave:true})+R(158,118,10,12,C.t,1);break}
  case 'museum':{g=R(0,0,W,H,'#F6EEE3')+R(0,112,W,38,'#E9DCC8');for(let k=0;k<3;k++){const x=80+k*115;g+=R(x-22,82,44,36,'#FFFDF8')+R(x-26,78,52,6,'#E2D2B8')+R(x-30,24,60,30,'#FFF',0,'opacity=".35"');}
    g+=`<g transform="translate(80 60)">${E(0,0,13,17,'#8A5A2A')}${E(-5,-3,3,2,C.i)}${E(5,-3,3,2,C.i)}${R(-12,-18,24,8,'#6F4520',3)}${R(-8,14,16,8,'#8A5A2A',3)}</g>`+mask(195,60,1,'#C8664A')+`<g transform="translate(310 62)">${R(-14,-14,28,32,'#4C9A5E',4)}${O(0,-2,6,C.m)}${R(-14,8,28,4,C.m)}</g>`+frame(20,14,40,30,C.teal)+frame(330,12,44,32,C.rose)+person(250,148,.44,{seed:'ms'});break}
  case 'shrine':{g=R(0,0,W,H,'#2A1A12');for(let k=0;k<12;k++)g+=P(`M${k*34} 0l17 30l17 -30`,pick(r,[C.t,C.m,C.teal,C.rose]),'opacity=".55"');g+=stringLights(r,40,[C.m,'#FFE7A8']);
    g+=R(40,104,310,9,'#6B4A3A')+person(160,104,.46,{seed:'sh1',top:C.m})+P('M172 66q10 2 8 22q-1 10 -9 8l4 -4q5 0 4 -6l-4 -18z',C.ml)+person(230,104,.46,{seed:'sh2',top:C.t,wave:true})+E(300,96,12,9,'#8B5A3C')+R(296,80,8,10,'#6A4029',2);
    g+=crowd(r,162,'#150C08',14,false);break}
  case 'park':{g=sky(W,H,'#CFEAF0','#EEF8F4',id)+cloud(90,16,.5)+R(0,100,W,50,'#9CCB7A')+P('M0 150Q195 92 390 150Z','#EFE6D3');g+=tree(40,112,26)+tree(110,106,22,C.leafD)+tree(300,108,28)+tree(360,114,22,C.leafD);
    g+=R(170,108,60,6,C.brown,2)+R(174,114,4,10,C.brownD)+R(222,114,4,10,C.brownD)+person(200,108,.4,{seed:'pk1'})+person(140,146,.44,{seed:'pk2',wave:true})+person(258,146,.44,{seed:'pk3'});break}
  case 'boat':{g=sky(W,H,'#BFE5EA','#FFF1E2',id)+sun(64,34,16)+water(0,78,W,72,'bw'+o.id);g+=P('M250 90Q320 60 390 70V92Z','#F2E2BF')+palm(300,82,60,.5,-6)+palm(340,80,70,.55,8)+palm(372,82,56,.45,-4);
    g+=`<g transform="translate(150 112)">${P('M-70 0q70 22 140 0l-12 14h-116z','#F5F1EA')}${P('M-70 0q70 22 140 0','none','stroke="'+C.t+'" stroke-width="4"')}${R(-40,-30,80,6,C.m,2)}${R(-34,-24,3,24,C.i)}${R(31,-24,3,24,C.i)}</g>`+person(130,112,.34,{seed:'bt1'})+person(162,112,.34,{seed:'bt2',wave:true})+P('M60 130q20 -6 40 0','none','stroke="#fff" stroke-width="2" opacity=".7"');break}
  case 'crafts':{g=R(0,0,W,H,'#FFF1DE')+R(0,0,W,18,C.t)+R(0,18,W,6,C.td);for(let k=0;k<8;k++)g+=P(`M${k*50} 24h50l-25 16z`,k%2?C.m:C.teal);
    for(let k=0;k<5;k++)g+=mask(40+k*78,64,.9,pick(r,[C.brown,'#C8664A',C.m,'#8A5A2A']));for(let k=0;k<6;k++)g+=R(10+k*64,96,54,54,pick(r,[C.t,C.teal,C.m,C.plum,C.rose]),3)+P(`M${10+k*64} ${108}h54M${10+k*64} ${124}h54`,'none','stroke="#fff" stroke-width="2.5" stroke-dasharray="6 5" opacity=".7"');
    g+=person(200,150,.5,{seed:'cr',dress:true});break}
  case 'stadium':{g=sky(W,H,'#BFE5EA','#F6F0E6',id)+E(195,112,190,50,'#D9734E')+E(195,114,160,36,'#8BC47A')+P('M195 80v68','none','stroke="#fff" stroke-width="2" opacity=".8"')+O(195,114,12,'none','stroke="#fff" stroke-width="2" opacity=".8"');
    for(let k=0;k<60;k++){const a=Math.PI+r()*Math.PI,rr=172+r()*14;g+=O(195+Math.cos(a)*rr,112+Math.sin(a)*rr*.32,2.4,pick(r,[C.t,C.m,C.teal,C.w,C.leaf]))}
    g+=R(20,10,4,70,'#6E6A66')+R(10,6,24,10,'#FFF4C2',2)+R(366,10,4,70,'#6E6A66')+R(356,6,24,10,'#FFF4C2',2);break}
  case 'vinyl':{g=R(0,0,W,H,'#F6E3C6')+R(0,112,W,38,'#E2C69C');g+=R(60,78,140,40,'#8B5A3C',6)+O(120,80,36,'#1E1612')+O(120,80,12,C.t)+O(120,80,2.5,C.w)+P('M175 64l-30 20','none','stroke="#D8D0C2" stroke-width="3" stroke-linecap="round"');
    for(let k=0;k<8;k++)g+=R(230+k*14,60+(k%3)*4,12,58-(k%3)*4,pick(r,[C.t,C.m,C.teal,C.plum,C.i,C.rose]),1);g+=frame(250,10,70,40,C.m);break}
  case 'city':{g=sky(W,H,'#FFD9B8','#FFF4E8',id)+skyline(W,96,'#E3C7B3','cy'+o.id);for(let k=0;k<6;k++){const x=20+k*64,h=40+r()*44;g+=R(x,96-h,44,h,pick(r,['#CFE5E8','#F3D9C4','#E9D6CF']))+R(x+4,100-h,36,h-8,'#FFF',0,'opacity=".25"')}
    g+=water(0,96,W,22,'cw'+o.id)+R(0,118,W,32,C.walk)+danfo(130,146,.5)+person(280,146,.44,{seed:'cyp',wave:true});break}
  case 'mall':{g=sky(W,H,'#CFEAF0','#F6F0E6',id)+R(40,30,310,96,'#CFE5E8')+R(40,30,310,10,C.t);for(let a=0;a<3;a++)for(let b=0;b<8;b++)g+=R(50+b*37,48+a*24,30,18,'#FFFFFF',0,'opacity=".55"');
    g+=R(0,126,W,24,C.walk)+person(120,148,.44,{seed:'ml1'})+R(132,128,12,14,C.m,2)+person(260,148,.44,{seed:'ml2',dress:true})+R(272,128,12,14,C.t,2);break}
  default:return null}
  return g}

function outingArt(o){const W=390,H=150;let g='';const r=rng(o.id);const sa=sceneArt(o,r,W,H);if(sa!==null)return `<svg viewBox="0 0 ${W} ${H}" preserveAspectRatio="xMidYMid slice" aria-hidden="true">${sa}</svg>`;
  if(o.scene==='lagoon'){g=sky(W,H,'#FFD9B8','#FFF4E8','oa'+o.id)+sun(250,40,20)+water(0,80,W,70,'ow'+o.id)+thirdMainland(90,W)+canoe(90,122,.6)+P('M120 150Q200 120 300 126T390 118V150z','#BFDDAA')+P('M150 150Q220 132 300 136T390 132V150z','#9CCB7A')+palm(350,142,80,.6,-8)+tree(300,140,12,C.leafD)+person(205,146,.42,{seed:'ol',hair:'braids',top:C.t})+person(228,146,.42,{seed:'ol2',hair:'low',top:C.m,flip:true})}
  else if(o.scene==='amala'){g=R(0,0,W,H,'#FFE7CF');for(let y=8;y<H;y+=22)for(let x=(y/22%2)*11;x<W;x+=22)g+=O(x,y,3,C.t,'opacity=".14"');for(let k=0;k<3;k++){const x=70+k*125;g+=E(x,110,50,14,C.w)+E(x,104,40,18,pick(r,[C.t,C.md,C.teal]))+E(x,98,30,10,C.amala)+P(`M${x-24} 100c10 6 30-2 48 2`,C.leaf,'fill="none" stroke="'+C.leaf+'" stroke-width="4" stroke-linecap="round"')}}
  else if(o.scene==='market'){g=sky(W,H,'#FFE1C2','#FFF6EE','oa'+o.id)+bldg(0,118,W,90,{seed:'mk'+o.id,roof:'flat',wall:'#F6E3C6',floors:3,shop:false,win:'shutter'})+R(0,118,W,32,C.walk);for(let k=0;k<4;k++)g+=stall(50+k*95,140,.75,pick(r,[C.t,C.teal,C.m,C.rose]),pick(r,[C.m,C.leaf,C.plum]));g+=person(150,148,.5,{seed:'mk1',hair:'gele',dress:true,bag:C.m})+person(250,148,.5,{seed:'mk2',hair:'cap',flip:true})}
  else if(o.scene==='gallery'){g=R(0,0,W,H,'#FFF1DE');for(let k=0;k<5;k++)g+=frame(16+k*76,20+r()*30,44+r()*20,50+r()*30,pick(r,[C.t,C.m,C.teal,C.plum,C.rose]));g+=person(200,148,.55,{seed:'og'})}
  else if(o.scene==='bridge'){g=sky(W,H,'#BFE5EA','#FFF1E2','oa'+o.id)+water(0,90,W,60,'ow'+o.id)+cableBridge(0,88,W,.8)+person(150,88,.4,{seed:'ob'})}
  else if(o.scene==='fine'){g=R(0,0,W,H,'#2F2422');for(let k=0;k<7;k++)g+=E(30+k*56,20,16,9,'#FFD9A0','opacity=".25"')+R(28+k*56,0,4,16,'#5A463D');g+=R(0,100,W,50,'#4A3631')+R(20,88,350,10,'#7A5A4E',3);[[80,88],[195,88],[310,88]].forEach(([x,y])=>{g+=E(x,y,32,5,C.w)+E(x,y-3,20,6,pick(r,[C.t,C.md,C.leaf]))+R(x+38,y-32,3,28,C.glass,1)+E(x+39.5,y-34,7,9,C.glass,'opacity=".7"')})}
  else if(o.scene==='beach'){g=sky(W,H,'#FFD0A8','#FFF1E2','oa'+o.id)+sun(300,60,26)+water(0,78,W,40,'ow'+o.id)+R(0,112,W,38,'#F3E3C2');for(let k=0;k<3;k++)g+=stall(60+k*110,146,.55,pick(r,[C.t,C.teal,C.m]),C.w);g+=palm(360,150,100,.7,-10)+person(200,148,.45,{seed:'ob1',top:C.t})+person(225,148,.45,{seed:'ob2',hair:'gele',dress:true,flip:true})}
  else if(o.scene==='party'){g=R(0,0,W,H,'#3A2430');for(let k=0;k<26;k++)g+=O(r()*W,r()*90,2+r()*3,pick(r,[C.m,C.t,C.rose,C.teal]),'opacity=".8"');for(let k=0;k<6;k++)g+=person(40+k*62,150,.55,{seed:'pt'+k,wave:k%2===0})}
  return `<svg viewBox="0 0 ${W} ${H}" preserveAspectRatio="xMidYMid slice" aria-hidden="true">${g}</svg>`}

function avatarArt(seed='you'){const r=rng(seed);const skin=pick(r,['#8E5A3C','#7A4A32','#A86E4A','#5C3A28']);return `<svg viewBox="0 0 64 64" aria-hidden="true"><rect width="64" height="64" fill="#FBE1D7"/><circle cx="52" cy="12" r="7" fill="#F8CB7A" opacity=".8"/>${P('M10 64c2-14 11-20 22-20s20 6 22 20z',C.t)}${P('M24 44h16l-2 7h-12z',skin)}<circle cx="32" cy="30" r="12" fill="${skin}"/>${P('M19 29c0-10 6-15 13-15s13 5 13 15c-2-5-6-7-13-7s-11 2-13 7z',C.i)}<circle cx="27.5" cy="31" r="1.5" fill="${C.i}"/><circle cx="36.5" cy="31" r="1.5" fill="${C.i}"/>${P('M28.5 36q3.5 3 7 0','none','stroke="'+C.i+'" stroke-width="1.6" stroke-linecap="round"')}<circle cx="24" cy="35" r="2.4" fill="${C.rose}" opacity=".5"/><circle cx="40" cy="35" r="2.4" fill="${C.rose}" opacity=".5"/></svg>`}
