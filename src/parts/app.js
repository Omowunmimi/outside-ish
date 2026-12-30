/* ---------- APP ---------- */
const $=(s,el=document)=>el.querySelector(s), $$=(s,el=document)=>[...el.querySelectorAll(s)];
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const pad=n=>String(n).padStart(2,'0');
const NOW=new Date(), TODAY=`${NOW.getFullYear()}-${pad(NOW.getMonth()+1)}-${pad(NOW.getDate())}`;
const MON=['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'], DAY=['Sun','Mon','Tue','Wed','Thu','Fri','Sat'];
const fmtDate=ts=>{const d=new Date(ts);return `${DAY[d.getDay()]} ${d.getDate()} ${MON[d.getMonth()]}`};
const dayOf=s=>{const d=new Date(s+'T12:00');return `${DAY[d.getDay()]} ${d.getDate()} ${MON[d.getMonth()]}`};
const PL=Object.fromEntries(PLACES.map(p=>[p.id,p])), HD=Object.fromEntries(HOODS.map(h=>[h.id,h])), EV=Object.fromEntries(EVENTS.map(e=>[e.id,e])), MD=Object.fromEntries(MOODS.map(m=>[m.id,m])), IN=Object.fromEntries(INTERESTS.map(i=>[i.id,i]));
const MOODBG={chill:'#DDEFEA',hungry:'#FBE1D7',curious:'#FDF0D9',social:'#F7DCD6',party:'#F6E0EC',date:'#FADADD',active:'#E3EFD8',soft:'#EFE4F2',broke:'#EEE6DA'};
const k=n=>n>=1000?(n%1000===0?n/1000:(n/1000).toFixed(1))+'k':String(n);
const moneyT=t=>t.unkp&&t.spend?(t.spend[0]>0?`From ₦${k(t.spend[0])}`:`Free to ₦${k(t.spend[1])}+`):money(t.spend);
const money=r=>{if(!r)return 'Not known yet';const [a,b]=r;return a===0&&b===0?'Free':a===b?`₦${k(a)}`:a===0?`Free to ₦${k(b)}`:`₦${k(a)} to ₦${k(b)}`};
const mins=m=>m<60?`${m} min`:(m%60===0?`${m/60} hr${m>60?'s':''}`:`${(m/60).toFixed(1).replace('.0','')} hrs`);
const span=([a,b])=>a===b?mins(a):(a<60&&b<60?`${a} to ${b} min`:`${mins(a)} to ${mins(b)}`);
const evLive=e=>e.end>=TODAY;
const outLive=o=>!o.until||o.until>=TODAY;
const uid=()=>Math.random().toString(36).slice(2,9);
const chevron=`<span class="chev">${''}</span>`;
const addDays=(s,n)=>{const d=new Date(s+'T12:00');d.setDate(d.getDate()+n);return `${d.getFullYear()}-${pad(d.getMonth()+1)}-${pad(d.getDate())}`};
function windows(){const d=new Date(TODAY+'T12:00'),wd=d.getDay();const sat=wd===6?TODAY:wd===0?addDays(TODAY,-1):addDays(TODAY,6-wd);const nextMon=addDays(TODAY,((8-wd)%7)||7);const nm=new Date(d.getFullYear(),d.getMonth()+1,1),nme=new Date(d.getFullYear(),d.getMonth()+2,0);const iso=x=>`${x.getFullYear()}-${String(x.getMonth()+1).padStart(2,'0')}-${String(x.getDate()).padStart(2,'0')}`;return {today:[TODAY,TODAY],weekend:[sat,addDays(sat,1)],next:[nextMon,addDays(nextMon,6)],month:[iso(nm),iso(nme)]}}
const inWin=(o,w)=>!o.eventId||(EV[o.eventId].start<=w[1]&&EV[o.eventId].end>=w[0]);
const BIG=['ev-dettyfest','ev-flytime'];
const SITE='https://outside-ish.vercel.app/';
const MOODSCENE={chill:'lagoon',hungry:'amala',broke:'park',curious:'museum',social:'city',party:'concert',date:'strings',active:'stadium',soft:'boat'};
const BIGX=['ev-dettyfest','ev-flytime','ev-etiosa'];
function banners(){const out=[];
  EVENTS.filter(e=>BIGX.includes(e.id)&&e.start<=addDays(TODAY,1)&&e.end>=TODAY).forEach(e=>out.push({k:'Heads-up · '+(e.start>TODAY?'from tomorrow':'on now'),icon:'alert',t:e.name,p:`Busy roads near ${e.where.split(',').pop().trim()}. Leave extra time.`,ev:e.id}));
  EVENTS.filter(e=>!BIGX.includes(e.id)&&e.start<=TODAY&&e.end>=TODAY).forEach(e=>out.push({k:'On today',icon:'party',t:e.name,p:e.where,ev:e.id,live:true}));
  out.push({k:'New on the map',icon:'map',t:'Ikeja, Gbagada and Surulere',p:'Plus Tarkwa Bay. Tap to look around.',go:'map'});
  return out}
let HBT=null;
function bannerHTML(){const B=banners();return `<div class="hb" role="region" aria-roledescription="carousel" aria-label="Heads-up and news"><div class="hbt" id="hbT">${B.map((b,i)=>`<button class="hbi" data-hb="${i}" aria-label="${esc(b.k+': '+b.t+'. '+b.p)}"><span class="hbic">${ic(b.icon,26)}</span><span class="hbx"><small class="${b.live?'live':''}">${esc(b.k)}</small><b>${esc(b.t)}</b><span>${esc(b.p)}</span></span></button>`).join('')}</div>${B.length>1?`<div class="hbd" aria-hidden="true">${B.map((_,i)=>`<i class="${i?'':'on'}"></i>`).join('')}</div>`:''}</div>`}
function wireBanner(el){clearInterval(HBT);const t=$('#hbT',el);if(!t)return;const B=banners();const dots=$$('.hbd i',el);let cur=0,hold=0;
  const set=i=>{cur=i;dots.forEach((d,k)=>d.classList.toggle('on',k===i))};
  t.addEventListener('scroll',()=>{const i=Math.round(t.scrollLeft/Math.max(1,t.clientWidth));if(i!==cur)set(i)},{passive:true});
  t.addEventListener('pointerdown',()=>hold=Date.now());
  $$('[data-hb]',t).forEach(b=>b.onclick=()=>{const x=B[+b.dataset.hb];if(x.ev)openEvent(x.ev);else if(x.go==='map'){goTab('explore');mapFocus(560,460,.42)}});
  if(B.length>1&&!matchMedia('(prefers-reduced-motion: reduce)').matches)HBT=setInterval(()=>{if(!t.isConnected){clearInterval(HBT);return}if(Date.now()-hold<8000||document.hidden)return;const n=(cur+1)%B.length;t.scrollTo({left:n*t.clientWidth,behavior:'smooth'})},4500)}
function activeAlert(){return EVENTS.filter(e=>BIGX.includes(e.id)&&e.start<=addDays(TODAY,1)&&e.end>=TODAY&&!S.dismissed.includes(e.id))[0]}
function alertText(e){return {t:e.start>TODAY?`${e.name} starts tomorrow`:`${e.name} is on`,p:`Roads near ${e.where.split(',').pop().trim()} get busy. Leave extra time.`}}
function evBadge(o){if(!o.eventId)return '';const e=EV[o.eventId];if(e.start<=TODAY&&e.end>=TODAY)return e.start===e.end?'Today':'On now';return e.start===e.end?dayOf(e.start):'From '+dayOf(e.start)}

/* storage: everything lives on this device */
const KEY='outsideish.v3';
const fresh=()=>({name:'',onboarded:false,savedPlaces:[],savedAt:{},dismissed:[],savedPlans:[],logs:[],run:null,prefs:{mood:null,time:null,budget:null,ints:[],start:null}});
let S=(()=>{try{const v=Object.assign(fresh(),JSON.parse(localStorage.getItem(KEY)||'{}'));v.prefs=Object.assign(fresh().prefs,v.prefs||{});v.savedAt=v.savedAt||{};v.dismissed=v.dismissed||[];return v}catch(e){return fresh()}})();
let PIC=null;try{PIC=localStorage.getItem(KEY+'.pic')}catch(e){}
function persist(){try{localStorage.setItem(KEY,JSON.stringify(S));return true}catch(e){return false}}
function commit(fn,ok){const prev=JSON.stringify(S);fn(S);if(persist()){if(ok)toast(ok);return true}S=JSON.parse(prev);toast('Could not save on this phone. Storage may be full or blocked, so nothing changed.',true);return false}

/* toast */
let tT;function toast(msg,err,action){const t=$('#toast');t.className=err?'err':'';t.innerHTML=`${ic(err?'info':'check',22)}<span>${esc(msg)}</span>${action?`<button type="button">${esc(action.label)}</button>`:''}`;if(action)t.querySelector('button').onclick=()=>{t.classList.remove('on');action.fn()};requestAnimationFrame(()=>t.classList.add('on'));clearTimeout(tT);tT=setTimeout(()=>t.classList.remove('on'),action?6000:2600)}

/* plan model */
function planFromOuting(o){return {id:uid(),base:o.id,name:o.name,scene:o.scene,hood:o.hood,moods:o.moods,why:o.why,stops:o.stops.map(s=>typeof s==='string'?{pid:s}:{event:s.event,name:s.name,spend:s.spend,time:s.time}),created:Date.now()}}
function fullArea(p){const h=HD[p.hood].name;return p.area.toLowerCase().endsWith(h.toLowerCase())||p.area===h?p.area:`${p.area}, ${h}`}
function stopInfo(s){if(s.pid){const p=PL[s.pid];return {name:p.name,sub:`${HD[p.hood].name} · ${p.area}`,spend:p.spend,time:p.time,place:p}}if(s.event){const e=EV[s.event];return {name:s.name,sub:`${e.when} · ${e.where}`,spend:s.spend,time:s.time,ev:e}}return {name:s.custom,sub:'Your own stop',spend:null,time:null,custom:true}}
function totals(pl){let a=0,b=0,ta=0,tb=0,cust=0,unk=0,unkp=0;pl.stops.forEach(s=>{const i=stopInfo(s);if(i.custom){cust++;return}if(i.time){ta+=i.time[0];tb+=i.time[1]}if(!i.spend){if(i.ev)unk++;else unkp++;return}a+=i.spend[0];b+=i.spend[1]});return {spend:(a||b||!unkp)?[a,b]:null,time:[ta,tb],cust,unk,unkp}}
const onMap=pl=>pl.stops.some(s=>s.pid&&PL[s.pid].map);
const sceneOf=pl=>({...(OUTINGS.find(x=>x.id===pl.base)||{id:pl.id}),scene:pl.scene});
const liveOutings=()=>{const L=OUTINGS.filter(outLive);return [...L.filter(o=>o.eventId).sort((a,b)=>EV[a.eventId].start.localeCompare(EV[b.eventId].start)),...L.filter(o=>!o.eventId)]};

/* ---------- router ---------- */
const R0={tab:'discover',stack:[]};
const pagesEl=$('#pages');
const TABS=['discover','explore','library','logs'];
TABS.forEach(t=>{const d=document.createElement('section');d.className='scr';d.id='t-'+t;d.hidden=true;d.setAttribute('aria-label',t);$('#tabs').appendChild(d)});
$$('#nav button').forEach(b=>{b.querySelector('.pill').innerHTML=ic(b.dataset.tab==='explore'?'explore':b.dataset.tab,26);b.onclick=()=>goTab(b.dataset.tab)});
function goTab(t){closeAll();R0.tab=t;R0.stack=[];render()}
function go(kind,p={}){closeAll();R0.stack.push({kind,...p});render(true)}
function back(){closeAll();R0.stack.pop();if(SHARED&&!R0.stack.length)R0.stack=[{kind:'shared',plan:SHARED}];render()}
function replaceTop(kind,p={}){R0.stack.pop();R0.stack.push({kind,...p});render(true)}
let libTab='plans';
function render(anim){
  TABS.forEach(t=>{$('#t-'+t).hidden=t!==R0.tab});
  $$('#nav button').forEach(b=>{if(b.dataset.tab===R0.tab)b.setAttribute('aria-current','page');else b.removeAttribute('aria-current')});
  if(R0.tab==='discover')renderDiscover();if(R0.tab==='library')renderLibrary();if(R0.tab==='logs')renderLogs();if(R0.tab==='explore')initMap();
  pagesEl.innerHTML='';pagesEl.hidden=!R0.stack.length;
  let tint=false;
  if(R0.stack.length){const top=R0.stack[R0.stack.length-1];const el=document.createElement('section');el.className='scr'+(anim?(top.kind==='search'?' openup':' page'):'');pagesEl.appendChild(el);PAGES[top.kind](el,top);tint=el.classList.contains('tint');const h=el.querySelector('h1');if(h&&anim){h.tabIndex=-1;h.focus({preventScroll:true})}}
  const sb=$('#sbar');sb.classList.toggle('clear',!R0.stack.length&&R0.tab==='explore');sb.classList.toggle('tint',tint);
  updateRunbar();
}
const backBtn=`<button class="ibtn" data-back aria-label="Back">${ic('back',22)}</button>`;
function wireBack(el){$$('[data-back]',el).forEach(b=>b.onclick=back)}
function updateRunbar(){const rb=$('#runbar');const top=R0.stack[R0.stack.length-1];document.body.classList.toggle('navless',!!top&&(top.kind==='run'||top.kind==='done'));const show=S.run&&!SHARED&&!(top&&top.kind==='run');rb.hidden=!show;$('#app').style.setProperty('--rb',show?'88px':'0px');
  if(show){const r=S.run,n=r.plan.stops.length,ix=Math.min(r.ix,n-1),pct=n>1?ix/(n-1)*100:0,cur=stopInfo(r.plan.stops[ix]);const prev=rb.dataset.pct!==undefined?+rb.dataset.pct:pct;rb.dataset.pct=pct;
    const bus=`<svg viewBox="0 0 44 26" aria-hidden="true"><ellipse cx="22" cy="24" rx="18" ry="2" fill="#2A1C16" opacity=".15"/><rect x="3" y="4" width="38" height="16" rx="5" fill="#F5B700"/><rect x="3" y="12" width="38" height="3" fill="#2A1C16"/><rect x="7" y="7" width="6" height="4" rx="1" fill="#BFE3EA"/><rect x="15" y="7" width="6" height="4" rx="1" fill="#BFE3EA"/><rect x="23" y="7" width="6" height="4" rx="1" fill="#BFE3EA"/><rect x="32" y="6" width="7" height="6" rx="1.5" fill="#BFE3EA"/><rect x="8" y="1" width="16" height="3" rx="1" fill="#B8462F"/><g class="whl"><circle cx="12" cy="20" r="3.6" fill="#2A1C16"/><circle cx="12" cy="20" r="1.3" fill="#C9C2B8"/></g><g class="whl"><circle cx="33" cy="20" r="3.6" fill="#2A1C16"/><circle cx="33" cy="20" r="1.3" fill="#C9C2B8"/></g></svg>`;
    rb.innerHTML=`<div class="rbroad" aria-hidden="true"><i class="rl"></i><i class="rd" style="width:${pct}%"></i>${r.plan.stops.map((s,k)=>`<i class="rs${k<ix||r.done.includes(k)?' on':''}${k===ix?' cur':''}" style="left:${n>1?k/(n-1)*100:0}%"></i>`).join('')}<span class="rbus" style="left:${prev}%">${bus}</span></div><div class="rbtop"><span><b>${esc(r.plan.name)}</b><small>Stop ${ix+1} of ${n} · ${esc(cur.name)}</small></span><button class="btn sm pri" id="rbGo">Continue</button></div>`;
    const b=$('.rbus',rb);if(prev!==pct)requestAnimationFrame(()=>requestAnimationFrame(()=>b.style.left=pct+'%'));
    $('#rbGo').onclick=()=>go('run')}}

/* ---------- discover ---------- */
const hello=()=>{const h=NOW.getHours();return h<12?'Good morning':h<17?'Good afternoon':'Good evening'};
function prc(o){const pl=planFromOuting(o),t=totals(pl),b=evBadge(o);return `<button class="prc" data-out="${o.id}"><span class="thumb">${outingArt(o)}</span><span>${b?`<span class="datec">${esc(b)}</span>`:''}<h3>${esc(o.name)}</h3><span class="meta"><span>${pl.stops.length} stops</span><span>${moneyT(t)}${t.unk?' + tickets':''} <span class="est">est.</span></span></span></span>${ic('next',16).replace('class="ic"','class="ic chev"')}</button>`}
function tcPlace(p){return `<button class="tc" data-place="${p.id}"><span class="art">${placeArt(p)}</span><span class="tx"><b>${esc(p.name)}</b><small>${p.dir?'New find · ':''}${HD[p.hood].name} · ${CATS[p.cat]}</small></span></button>`}
function renderDiscover(){
  const el=$('#t-discover');const outs=liveOutings();
  const picks=['nike','nok','lagoon-front','jazzhole','landmark-beach','tejuosho','itan'].map(i=>PL[i]);
  el.innerHTML=`
  <div class="dh"><div><div class="eb">Hey ${S.name?esc(S.name):'you'}</div><h1>Where are we going today?</h1></div>
   <button class="ava" id="avaBtn" aria-label="${S.name?'Your profile':'Add your name'}">${PIC?`<img src="${PIC}" alt="">`:avatarArt(S.name||'you')}</button></div>
  ${bannerHTML()}
  <button class="sbtn" id="sOpen">${ic('search',22)}<span>Search places, areas, amala...</span></button>
  <div class="sh"><h2>What's the vibe?</h2></div>
  <div class="car" role="list" aria-label="Moods">${MOODS.map((m,i)=>`<button class="mood" role="listitem" data-mood="${m.id}" style="background:${MOODBG[m.id]};--i:${i}">${ic(m.id,38)}<div><b>${m.name}</b><span>${m.line}</span></div></button>`).join('')}</div>
  <div class="duo">
    <button class="entry surp" id="eSurp"><b>Surprise me</b><span>Leave it to us</span><svg class="art" viewBox="0 0 180 100" preserveAspectRatio="xMidYMax meet" aria-hidden="true">${E(96,93,74,6,'#C9821C')}${R(-10,90,200,20,'#E39A2E')}${danfo(96,88,.56,{conductor:true})}<g class="tw" style="animation-delay:-.6s">${`<g transform="translate(146 30) scale(.8)">${IC.sparkle}</g>`}</g><g class="tw"><g transform="translate(18 52) scale(.45)">${IC.sparkle}</g></g></svg></button>
    <button class="entry mk" id="eMake"><b>Make a plan</b><span>Your day, your way</span><svg class="art" viewBox="0 0 180 100" preserveAspectRatio="xMidYMax meet" aria-hidden="true">${R(-10,90,200,20,'#A33D28')}<g class="float"><g transform="translate(122 36) rotate(8) scale(.62)">${P('M-30 0h60v90l-6-4-6 4-6-4-6 4-6-4-6 4-6-4-6 4-6-4-6 4z',C.w)}${R(-30,0,60,10,C.m)}${[0,1,2].map(i=>R(-22,20+i*16,30,4,i?C.s:C.t,2)+R(14,20+i*16,10,4,C.s,2)).join('')}</g></g><g class="bobs"><g transform="translate(52 70)">${E(0,17,9,3,'#7E2A1A','opacity=".5"')}${P('M0 -22a15 15 0 0 1 15 15c0 11-15 24-15 24S-15 4-15 -7A15 15 0 0 1 0 -22z','#fff')}${O(0,-7,6,C.m)}</g></g><g transform="translate(74 70) scale(.62)">${IC.coin}</g></svg></button>
  </div>
  ${(()=>{const pid=S.savedPlaces.find(id=>PL[id]&&!S.logs.some(l=>l.pid===id)&&!S.dismissed.includes('n-'+id)&&Date.now()-(S.savedAt[id]||Date.now())>2*864e5);if(!pid)return '';const p=PL[pid];return `<div class="nudge"><span class="thumb">${placeArt(p)}</span><div><b>Been to ${esc(p.name)} yet?</b><p>You saved it a few days ago.</p><div class="row"><button class="btn sm pri" id="nudgeYes" data-pid="${pid}">I've been</button><button class="btn sm sec" id="nudgeNo" data-pid="${pid}">Not yet</button></div></div></div>`})()}
  <div class="sh"><h2>Plans to steal</h2><button class="btn sm ghost" id="seeAll">See all ${outs.length}</button></div>
  <div class="pad stag">${outs.slice(0,4).map((o,i)=>prc(o).replace('<button class="prc"',`<button style="--i:${i}" class="prc"`)).join('')}</div>
  <div class="sh"><h2>Happening in Lagos</h2></div>
  <div class="car evc">${EVENTS.filter(e=>e.end>=TODAY).sort((x,y)=>x.start<y.start?-1:x.start>y.start?1:0).slice(0,12).map(e=>`<button class="tc tce" data-ev="${e.id}"><span class="art">${outingArt({id:e.id,scene:e.kind||'party'})}<span class="dchip">${esc(evBadge({eventId:e.id}))}</span></span><span class="tx"><b>${esc(e.name)}</b><small>${esc(e.where)}</small></span></button>`).join('')}</div>
  <div class="sh"><h2>Neighbourhoods</h2></div>
  <div class="car">${HOODS.filter(h=>!h.hidden).map(h=>`<button class="tc" data-hood="${h.id}"><span class="art">${hoodArt(h.id)}</span><span class="tx"><b>${h.name}</b><small>${esc(h.line)}</small></span></button>`).join('')}</div>
  <div class="sh"><h2>Worth leaving the house for</h2></div>
  <div class="car">${picks.map(tcPlace).join('')}</div>
  <div class="foot"><p class="note">${ic('info',20)}<span>Every place here is real, with links on its page. Spend and time are our estimates, not prices. Last checked ${CHECKED}.</span></p></div>`;
  $('#avaBtn').onclick=()=>go('profile');
  $('#sOpen').onclick=()=>go('search');
  $('#eSurp').onclick=()=>go('surprise',{seed:Date.now()});
  $('#eMake').onclick=()=>go('plan');
  $('#seeAll').onclick=()=>go('all');
  wireBanner(el);
  const nb=$('#nudgeYes',el);if(nb)nb.onclick=()=>{const pid=nb.dataset.pid;const log={id:uid(),type:'place',pid,date:Date.now(),note:'',feel:null};if(commit(s=>s.logs.unshift(log),'Nice. It\'s in your Logs now.'))renderDiscover()};
  const nn=$('#nudgeNo',el);if(nn)nn.onclick=()=>{if(commit(s=>s.dismissed.push('n-'+nn.dataset.pid)))renderDiscover()};
  $$('[data-mood]',el).forEach(b=>b.onclick=()=>go('mood',{id:b.dataset.mood}));
  wireCommon(el);
}
function wireCommon(el){
  $$('[data-out]',el).forEach(b=>b.onclick=()=>go('receipt',{plan:planFromOuting(OUTINGS.find(o=>o.id===b.dataset.out)),mode:'draft',fresh:true}));
  $$('[data-place]',el).forEach(b=>b.onclick=()=>openPlace(b.dataset.place,{from:'list'}));
  $$('[data-hood]',el).forEach(b=>b.onclick=()=>go('hood',{id:b.dataset.hood}));
  $$('[data-ev]',el).forEach(b=>b.onclick=()=>openEvent(b.dataset.ev));
}

/* ---------- pages ---------- */
const PAGES={};
PAGES.all=(el,st)=>{const f=st.f||'all';const W=windows();const F=[['all','All'],['today','Today'],['weekend','This weekend'],['next','Next week'],['month','Next month']];
  const list=liveOutings().filter(o=>f==='all'||inWin(o,W[f]));const ev=list.filter(o=>o.eventId),any=list.filter(o=>!o.eventId);
  el.innerHTML=`<div class="top">${backBtn}<h1>Plans to steal</h1></div><div class="fbar"><div class="fchips" role="group" aria-label="When">${F.map(([k,n])=>`<button class="fch" data-f="${k}" aria-pressed="${f===k}">${n}</button>`).join('')}</div></div><div class="pad">
  ${ev.length?`<p class="secth">${f==='all'?'Happening soon':'Happening then'}</p><div class="stag">${ev.map((o,i)=>planCard(o,null,i)).join('')}</div>`:(f!=='all'?`<p class="note">${ic('info',20)}<span>No dated events then, but these work any day.</span></p>`:'')}
  <p class="secth">Any day</p><div class="stag">${any.map((o,i)=>planCard(o,null,i)).join('')}</div><div style="height:24px"></div></div>`;
  wireBack(el);wirePlanCards(el);$$('[data-f]',el).forEach(b=>b.onclick=()=>{st.f=b.dataset.f;render(false)})};
PAGES.mood=(el,{id})=>{const m=MD[id];const list=liveOutings().filter(o=>o.moods.includes(id));
  el.innerHTML=`<div class="top">${backBtn}<h1>${esc(m.name)}</h1></div>
  <div class="mban">${outingArt({id:'mood-'+id,scene:MOODSCENE[id]||'city'})}<div class="mbtx"><span class="mbic">${ic(id,30)}</span><div><h1>For a ${esc(m.name.toLowerCase())} day</h1><p>${esc(m.line)} · ${list.length} plan${list.length===1?'':'s'}</p></div></div></div>
  <div class="pad" style="margin-top:16px"><div class="stag">${list.length?list.map((o,i)=>planCard(o,null,i)).join(''):`<p class="note">${ic('info',20)}Nothing written for this vibe yet. Make your own below.</p>`}</div>${(()=>{const nf=PLACES.filter(p=>p.dir&&p.moods.includes(id)).slice(0,10);return nf.length?`<div class="sh" style="padding:0;margin-top:22px"><h2>New finds</h2></div><p style="color:var(--mut);font-size:14px;margin:-6px 0 12px">Fresh spots around town for this vibe. Times change, so check before you head out.</p><div class="car" style="margin:0 -20px;padding:0 20px">${nf.map(tcPlace).join('')}</div>`:''})()}</div>
  <div class="sticky"><button class="btn pri wide" id="ownPlan">${ic('receipt',22)}Make my own plan</button></div>`;
  wireBack(el);wirePlanCards(el);wireCommon(el);$('#ownPlan',el).onclick=()=>{S.prefs.mood=id;persist();go('plan')}};
PAGES.hood=(el,{id})=>{const h=HD[id];const ps=PLACES.filter(p=>p.hood===id);const os=liveOutings().filter(o=>o.hood===id||o.stops.some(s=>typeof s==='string'&&PL[s].hood===id));
  el.innerHTML=`<div class="top">${backBtn}<h1>${h.name}</h1></div>
  <div class="pad"><div class="pimg" style="height:200px;border-radius:24px;margin-top:0">${hoodArt(id)}</div><p style="font-size:16px;margin:0">${esc(h.story)}</p>
  ${ps.some(p=>p.map)?`<button class="btn sec" id="hMap" style="margin-top:14px">${ic('map',22)}See ${h.name} on the map</button>`:''}</div>
  ${ps.length?`<div class="sh"><h2>Places</h2></div><div class="car">${ps.map(tcPlace).join('')}</div>`:`<div class="pad" style="margin-top:18px"><p class="note">${ic('info',20)}We're still checking places in ${h.name}. Nothing goes up without a source.</p></div>`}
  ${os.length?`<div class="sh"><h2>Plans that pass through</h2></div><div class="pad">${os.map(prc).join('')}</div>`:''}<div style="height:30px"></div>`;
  wireBack(el);wireCommon(el);const hm=$('#hMap',el);if(hm)hm.onclick=()=>{const p=ps.find(p=>p.map);goTab('explore');mapFocus(p.map.x,p.map.y,.45)}};

PAGES.search=(el,st)=>{
  el.innerHTML=`<div class="top">${backBtn}<label class="sfield"><span class="sr">Search Outsideish</span>${ic('search',20)}<input id="q" type="search" autocomplete="off" placeholder="Places, areas, vibes..." value="${esc(st.q||'')}"><button class="x" id="qx" aria-label="Clear search" hidden>${ic('close',24)}</button></label></div><div class="pad" id="sres" aria-live="polite"></div>`;
  wireBack(el);const q=$('#q',el), x=$('#qx',el);
  let dt=null;const run=()=>{st.q=q.value;x.hidden=!q.value;$('#sres',el).innerHTML=searchHTML(q.value)+'<div id="dirres"></div>';clearTimeout(dt);const qq=q.value.trim();if(qq.length>=3)dt=setTimeout(()=>dirSearch(qq,$('#dirres',el)),350);wireCommon($('#sres',el));$$('[data-q]',el).forEach(b=>b.onclick=()=>{q.value=b.dataset.q;run();q.focus()});const sm=$('#sSurp',el);if(sm)sm.onclick=()=>go('surprise',{seed:Date.now()})};
  q.oninput=run;x.onclick=()=>{q.value='';run();q.focus()};run();setTimeout(()=>q.focus(),80)};
const norm=s=>String(s).toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'');
function searchAll(qs){const q=norm(qs.trim());if(!q)return null;const terms=q.split(/\s+/);
  const hay=p=>norm([p.name,p.area,HD[p.hood].name,CATS[p.cat],p.what,p.on,...p.ints.map(i=>IN[i].name),...p.moods.map(m=>MD[m].name)].join(' '));
  const m=t=>terms.every(w=>t.includes(w));
  return {places:PLACES.filter(p=>m(hay(p))),hoods:HOODS.filter(h=>!h.hidden&&m(norm(h.name+' '+h.line))),outs:liveOutings().filter(o=>m(norm([o.name,o.why,HD[o.hood].name,...o.moods.map(x=>MD[x].name),...o.ints.map(x=>IN[x].name)].join(' ')))),evs:EVENTS.filter(evLive).filter(e=>m(norm(e.name+' '+e.where)))}}
const mrow=(attr,icon,t,s)=>`<button class="mrow" ${attr}><span class="pi">${ic(icon,26)}</span><span><h3>${esc(t)}</h3><small>${esc(s)}</small></span></button>`;
function searchHTML(q){const r=searchAll(q);
  if(!r)return `<div class="pq" style="margin-top:8px"><h2>Try a vibe</h2><div class="ochips" style="margin-top:10px">${MOODS.map(m=>`<button class="och" data-q="${m.name}">${ic(m.id,26)}${m.name}</button>`).join('')}</div></div><div class="pq"><h2>Or an interest</h2><div class="ochips" style="margin-top:10px">${INTERESTS.map(i=>`<button class="och" data-q="${i.name}">${ic(i.id,26)}${i.name}</button>`).join('')}</div></div><div class="pq"><h2>Or a neighbourhood</h2><div class="ochips" style="margin-top:10px">${HOODS.map(h=>`<button class="och noic" data-q="${h.name}">${h.name}</button>`).join('')}</div></div><p class="note" style="margin:24px 0">${ic('info',20)}Search looks through the places, areas and plans inside Outsideish. It isn't a web search, and it doesn't know where you are.</p>`;
  const n=r.places.length+r.hoods.length+r.outs.length+r.evs.length;
  if(!n)return `<div class="empty">${SCN.noResults()}<h2>No "${esc(q)}" in our Lagos yet</h2><p>We only list places we've checked. Try one of these.</p><div class="ochips" style="justify-content:center">${['amala','art','Yaba','beach','fine dining'].map(s=>`<button class="och noic" data-q="${s}">${s}</button>`).join('')}</div><div style="margin-top:18px"><button class="btn pri" id="sSurp">${ic('sparkle',22)}Surprise me instead</button></div></div>`;
  let h=`<p style="margin:6px 0 0;color:var(--mut);font-size:14px">${n} result${n>1?'s':''}</p>`;
  const grp=(t,html)=>`<div class="grp"><h3>${t}</h3>${html}</div>`;
  if(r.places.length)h+=grp('Places',r.places.map(p=>mrow(`data-place="${p.id}"`,CAT_ICON[p.cat],p.name,`${HD[p.hood].name} · ${CATS[p.cat]}`)).join(''));
  if(r.outs.length)h+=grp('Plans',r.outs.map(o=>mrow(`data-out="${o.id}"`,'receipt',o.name,`${o.stops.length} stops · ${HD[o.hood].name}`)).join(''));
  if(r.evs.length)h+=grp('Happening soon',r.evs.map(e=>mrow(`data-ev="${e.id}"`,'party',e.name,e.when)).join(''));
  if(r.hoods.length)h+=grp('Neighbourhoods',r.hoods.map(x=>mrow(`data-hood="${x.id}"`,'map',x.name,x.line)).join(''));
  return h+'<div style="height:24px"></div>'}

PAGES.surprise=(el,st)=>{const r=rng(st.seed);const pool=liveOutings().slice().sort(()=>r()-.5).slice(0,6);
  el.innerHTML=`<div class="top">${backBtn}<h1>Surprise me</h1><button class="btn sm sec" id="shuf">${ic('shuffle',20)}Shuffle</button></div>
  <div class="pad"><p style="margin:0 0 14px;color:var(--mut)">Six picks, no questions asked. Peek at one, or make it your plan.</p><div class="stag">${pool.map((o,i)=>planCard(o,null,i)).join('')}</div><div style="height:24px"></div></div>`;
  wireBack(el);wirePlanCards(el);$('#shuf',el).onclick=()=>{st.seed=Date.now();render(false);toast('Fresh picks, coming up.')}};
function planCard(o,fit,i=0){const pl=planFromOuting(o),t=totals(pl),b=evBadge(o);
  return `<article class="pc" style="--i:${i}"><span class="art">${outingArt(o)}</span><div class="bd"><div class="tags">${b?`<span class="tag t">${ic('party',16)}${esc(b)}</span>`:''}${fit?`<span class="tag ${fit.ok?'t':'m'}">${fit.ok?'Great match':'Close match'}</span>`:''}${o.dir?'<span class="tag m">New find</span>':''}${!b&&!fit&&!o.dir?o.moods.slice(0,2).map(m=>`<span class="tag">${MD[m].name}</span>`).join(''):''}</div>
  <h3>${esc(o.name)}</h3><span class="meta"><span>${ic('receipt',18)}${pl.stops.length} stops</span><span>${ic('coin',18)}${moneyT(t)}${t.unk?' + tickets':''} <span class="est">est.</span></span><span>${ic('clock',18)}${span(t.time)}</span></span>
  ${fit&&!fit.ok?`<div class="why">${ic('info',18)}<span>${esc(fit.miss.join(' · '))}</span></div>`:''}<p>${esc(o.why)}</p>
  <div class="acts"><button class="btn sm pri" data-pick="${o.id}">This sounds like me</button><button class="btn sm sec" data-peek="${o.id}" aria-expanded="false">Take a peek</button></div>
  <ol class="peek" id="pk-${o.id}" hidden>${pl.stops.map(s=>{const x=stopInfo(s);return `<li><button ${s.pid?`data-place="${s.pid}"`:`data-ev="${s.event}"`}><b>${esc(x.name)}</b><small>${esc(x.sub)}</small></button><span class="c">${x.spend?money(x.spend):''}</span></li>`}).join('')}</ol></div></article>`}
function wirePlanCards(el){wireCommon(el);$$('[data-pick]',el).forEach(b=>b.onclick=()=>go('receipt',{plan:planFromOuting(OUTINGS.find(o=>o.id===b.dataset.pick)),mode:'draft',fresh:true}));
  $$('[data-peek]',el).forEach(b=>b.onclick=()=>{const l=$('#pk-'+b.dataset.peek,el);l.hidden=!l.hidden;if(!l.hidden)l.style.animation='rise .3s var(--ease)';b.setAttribute('aria-expanded',String(!l.hidden));b.textContent=l.hidden?'Take a peek':'Hide stops'})}

const TIMES=[{id:'short',name:'A couple of hours',max:180},{id:'half',name:'Half a day',max:330},{id:'eve',name:'An evening',max:420,evening:true},{id:'all',name:'All day',max:9999}];
const BUDGETS=[{id:'b10',name:'Under ₦10k',min:0,max:10000},{id:'b30',name:'₦10k to ₦30k',min:10000,max:30000},{id:'b50',name:'₦30k to ₦50k',min:30000,max:50000},{id:'b100',name:'₦50k to ₦100k',min:50000,max:100000},{id:'b100p',name:'₦100k and up',min:100000,max:1e9},{id:'any',name:'Money no be problem',min:0,max:1e9}];
PAGES.plan=(el)=>{const p=S.prefs;
  const chipRow=(arr,key,multi,icon)=>`<div class="ochips">${arr.map(x=>`<button class="och${icon?'':' noic'}" data-k="${key}" data-v="${x.id}" aria-pressed="${multi?p[key].includes(x.id):p[key]===x.id}">${icon?ic(x.id,26):''}${esc(x.name)}</button>`).join('')}</div>`;
  el.innerHTML=`<div class="top">${backBtn}<h1>Make a plan</h1></div><div class="pad">
  <p style="margin:0;color:var(--mut)">Answer what you like and skip the rest.</p>
  <div class="pq"><h2>What's the vibe?</h2><p>Pick one, or none.</p>${chipRow(MOODS,'mood',false,true)}</div>
  <div class="pq"><h2>How much time do you have?</h2><p>All day gets you plans with more stops.</p>${chipRow(TIMES,'time')}</div>
  <div class="pq"><h2>Budget per person</h2><p>Roughly what you'd spend at the stops. Getting around isn't included.</p>${chipRow(BUDGETS,'budget')}</div>
  <div class="pq"><h2>Into anything?</h2><p>Pick as many as you like.</p>${chipRow(INTERESTS,'ints',true,true)}</div>
  <div class="pq"><h2>Starting from</h2><p>We'll lean towards plans on the same side of the lagoon. No GPS, no distances.</p>${chipRow(HOODS.filter(h=>!h.hidden),'start')}</div>
  </div><div class="sticky"><button class="btn pri wide" id="showPlans">Show me plans</button><button class="btn ghost" id="skipAll" style="align-self:center">Skip all this, surprise me</button></div>`;
  wireBack(el);
  $$('[data-k]',el).forEach(b=>b.onclick=()=>{const key=b.dataset.k,v=b.dataset.v;if(key==='ints'){p.ints=p.ints.includes(v)?p.ints.filter(x=>x!==v):[...p.ints,v];b.setAttribute('aria-pressed',String(p.ints.includes(v)))}else{p[key]=p[key]===v?null:v;$$(`[data-k="${key}"]`,el).forEach(o=>o.setAttribute('aria-pressed',String(p[key]===o.dataset.v)))}persist()});
  $('#showPlans',el).onclick=()=>go('results');$('#skipAll',el).onclick=()=>go('surprise',{seed:Date.now()})};
function rank(){const p=S.prefs;const side=p.start?HD[p.start].side:null;
  return liveOutings().map(o=>{const pl=planFromOuting(o),t=totals(pl);const miss=[];let sc=0;
    if(p.mood){if(o.moods.includes(p.mood))sc+=4;else miss.push(`Less ${MD[p.mood].name.toLowerCase()}`)}
    if(p.ints.length){const hit=p.ints.filter(i=>o.ints.includes(i)).length;sc+=hit*1.5;if(!hit)miss.push('Different interests')}
    if(p.time){const T=TIMES.find(x=>x.id===p.time);if(T.evening){if(o.evening)sc+=1.5;else miss.push('More of a daytime plan')}else if(T.id==='all'){if(pl.stops.length>=3)sc+=1+(pl.stops.length-3)*.5;else miss.push('Shorter than a full day')}else if(t.time[0]<=T.max)sc+=1;else miss.push('Takes longer')}
    if(p.budget){const B=BUDGETS.find(x=>x.id===p.budget);if(t.spend[0]<=B.max&&t.spend[1]>=B.min)sc+=1;else miss.push(t.spend[0]>B.max?'Likely over budget':'Costs less than that')}
    if(side){if(HD[o.hood].side===side)sc+=1;else miss.push(`On the ${side==='island'?'mainland':'island'}`)}
    if(o.eventId)sc+=.3;
    return {o,sc,miss,ok:!miss.length}}).sort((a,b)=>b.sc-a.sc)}
PAGES.results=(el)=>{const p=S.prefs;const list=rank();const any=p.mood||p.time||p.budget||p.ints.length||p.start;
  const picks=[p.mood&&MD[p.mood].name,p.time&&TIMES.find(x=>x.id===p.time).name,p.budget&&BUDGETS.find(x=>x.id===p.budget).name,...p.ints.map(i=>IN[i].name),p.start&&'From '+HD[p.start].name].filter(Boolean);
  const fits=list.filter(x=>x.ok).length;
  el.innerHTML=`<div class="top">${backBtn}<h1>${any?'Plans for you':'Every plan we have'}</h1></div><div class="pad">
  ${any?`<div class="tags">${picks.map(x=>`<span class="tag">${esc(x)}</span>`).join('')}<button class="btn sm ghost" data-back style="height:26px">Change</button></div>`:''}
  <p style="color:var(--mut);margin:12px 0 16px;font-size:15px">${any?(fits?`${fits} plan${fits>1?'s fit':' fits'} everything you picked. The rest come close, and we say why.`:`Nothing fits everything you picked, so here's the closest we have, and why.`):'You skipped the questions, so here is everything, best first.'}</p>
  <div class="stag">${list.map((x,i)=>planCard(x.o,any?x:null,i)).join('')}</div><div id="fresh"></div><div style="height:24px"></div></div>`;wireBack(el);wirePlanCards(el);loadFresh($('#fresh',el))};

/* receipt */
function zig(flip){let d='M0 '+(flip?0:10);for(let x=0;x<=400;x+=10)d+=`L${x+5} ${flip?10:0}L${x+10} ${flip?0:10}`;d+=flip?'V0Z':'V10Z';return `<svg class="zig" viewBox="0 0 400 10" preserveAspectRatio="none" aria-hidden="true"><path d="${d}" fill="#fff"/></svg>`}
function barcode(seed){const r=rng(seed);let x=0,g='';while(x<196){const w=1+Math.floor(r()*3);g+=R(x,0,w,30,C.i);x+=w+1+Math.floor(r()*3)}return `<svg class="bars" viewBox="0 0 200 30" preserveAspectRatio="none" aria-hidden="true">${g}</svg>`}
function receiptHTML(pl,{edit=false,when,print,saved,stamp}={}){const t=totals(pl);
  return `<div class="rcpt${print?' print':''}">${zig(false)}<div class="rin">${stamp?stampHTML(stamp):''}<div class="rart">${outingArt(sceneOf(pl))}</div>
  <div class="rlogo"><b>Outsideish</b><span>${esc(when||('Drafted '+fmtDate(pl.created)))}</span></div><h2>${esc(pl.name)}</h2>
  ${edit?`<div class="editbar">${ic('edit',20)}<span>Drag ${ic('grip',16)} to reorder. Change, remove or add stops.${saved?' This plan is saved, so changes save straight away.':''}</span></div>`:'<hr class="rule" style="margin:12px 0 0">'}
  ${pl.stops.map((s,ix)=>{const i=stopInfo(s);return `<div class="rline${edit?' ed':''}" data-ix="${ix}" style="--i:${ix}"><span class="n">${ix+1}</span><span><b>${esc(i.name)}</b><small>${esc(i.sub)}</small>${i.time?`<small>About ${span(i.time)}</small>`:''}${edit?`<span class="redit"><button class="btn sm ghost" data-swap="${ix}">${ic('swap',18)}Change</button><button class="btn sm ghost" data-rm="${ix}" ${pl.stops.length<2?'disabled aria-disabled="true"':''}>${ic('remove',18)}Remove</button></span>`:''}</span><span class="c">${i.spend?money(i.spend):i.ev?'<small>Price TBC</small>':'<small>No estimate</small>'}</span>${edit?`<button class="grip" data-grip="${ix}" aria-label="Move ${esc(i.name)}. Use the up and down arrow keys.">${ic('grip',22)}</button>`:''}</div>`}).join('')}
  ${edit?`<button class="addrow" id="addStop"><span class="pl">${ic('add',22)}</span>Add a stop</button>`:''}
  <hr class="rule" style="margin:12px 0 8px">
  <div class="rtot"><span>Est. total per person</span><b>${moneyT(t)}</b></div>
  <div class="rtot"><span>Est. time at stops</span><b style="font-size:16px">${span(t.time)}</b></div>
  ${t.cust?`<div class="rtot" style="font-size:13px;color:var(--mut)"><span>Plus ${t.cust} stop${t.cust>1?'s':''} of your own, not estimated</span></div>`:''}${t.unk?`<div class="rtot" style="font-size:13px;color:var(--mut)"><span>Plus tickets, price not out yet</span></div>`:''}${t.unkp?`<div class="rtot" style="font-size:13px;color:var(--mut)"><span>Plus spend at ${t.unkp>1?t.unkp+' new finds':'the new find'}</span></div>`:''}
  <p class="rfoot">Estimates only. Travel between stops isn't included, and times can change.</p>${barcode(pl.id)}</div>${zig(true)}</div>`}
PAGES.receipt=(el,st)=>{el.classList.add('tint');const pl=st.plan;const isSaved=S.savedPlans.some(x=>x.id===pl.id);const ro=st.mode==='log'||st.mode==='view';
  el.innerHTML=`<div class="top">${backBtn}<h1>${ro?'Receipt':'Your plan'}</h1>${!ro?(st.edit?`<button class="btn sm pri" id="editT">Done</button>`:`<button class="btn sm sec" id="editT">${ic('edit',18)}Edit</button>`):''}</div>
  <div class="rwrap">${receiptHTML(pl,{edit:st.edit&&!ro,when:st.when,print:st.fresh,saved:isSaved,stamp:st.mode==='log'?S.logs.find(x=>x.id===st.logId):null})}</div>
  ${!ro&&activeAlert()?(()=>{const e=activeAlert(),t=alertText(e);return `<button class="hbar" data-ev="${e.id}">${ic('alert',24)}<span><b>Busy roads ahead.</b> ${esc(t.t)}. Leave extra time.</span></button>`})():''}
  ${ro?'':`<div class="racts"><button class="btn pri wide" id="startP">${ic('play',24)}Start this plan</button><div class="row" style="grid-template-columns:1fr 1fr 1fr"><button class="btn sec" id="saveP" aria-pressed="${isSaved}">${ic(isSaved?'saved':'save',22)}${isSaved?'Saved':'Save'}</button><button class="btn sec" id="shareP">${ic('share',22)}Share</button><button class="btn sec" id="mapP" ${onMap(pl)?'':'disabled aria-disabled="true"'}>${ic('map',22)}Map</button></div></div>`}
  ${st.mode==='log'?`<div class="pad" style="margin-top:16px">${howCard(S.logs.find(x=>x.id===st.logId)||{})}</div>`:''}<div style="height:30px"></div>`;
  st.fresh=false;
  wireBack(el);if(ro){wireHow(el,st.logId);return}
  $('#editT',el).onclick=()=>{st.edit=!st.edit;render(false);if(!st.edit)toast(isSaved?'Saved plan updated.':'Plan updated.')};
  const keepSaved=()=>{const i=S.savedPlans.findIndex(x=>x.id===pl.id);if(i>-1)commit(s=>s.savedPlans[i]=JSON.parse(JSON.stringify({...pl,saved:s.savedPlans[i].saved})))};
  $$('[data-rm]',el).forEach(b=>b.onclick=()=>{if(pl.stops.length<2)return;const ix=+b.dataset.rm;const gone=stopInfo(pl.stops[ix]).name;pl.stops.splice(ix,1);keepSaved();render(false);toast(`Removed ${gone}.`)});
  $$('[data-swap]',el).forEach(b=>b.onclick=()=>openPicker('Change this stop',s=>{pl.stops[+b.dataset.swap]=s;keepSaved();render(false);toast('Changed.')}));
  const ad=$('#addStop',el);if(ad)ad.onclick=()=>openPicker('Add a stop',s=>{pl.stops.push(s);keepSaved();render(false);toast('Added to the end.')});
  $('#saveP',el).onclick=()=>{const i=S.savedPlans.findIndex(x=>x.id===pl.id);if(i>-1)commit(s=>s.savedPlans.splice(i,1),'Removed from your Library.');else commit(s=>s.savedPlans.unshift(JSON.parse(JSON.stringify({...pl,saved:Date.now()}))),'Saved to your Library, on this phone.');render(false)};
  $('#mapP',el).onclick=()=>{if(onMap(pl))showPlanOnMap(pl)};
  $('#shareP',el).onclick=()=>openShare(pl);$$('.hbar',el).forEach(b=>b.onclick=()=>openEvent(b.dataset.ev));
  $$('[data-grip]',el).forEach(g=>{const ix=+g.dataset.grip;
    g.onkeydown=e=>{if(e.key!=='ArrowUp'&&e.key!=='ArrowDown')return;e.preventDefault();const to=ix+(e.key==='ArrowUp'?-1:1);if(to<0||to>=pl.stops.length)return;const [s]=pl.stops.splice(ix,1);pl.stops.splice(to,0,s);keepSaved();render(false);const n=$(`#pages [data-grip="${to}"]`);if(n)n.focus();toast(`Moved to stop ${to+1}.`)};
    g.onpointerdown=e=>{e.preventDefault();const lines=$$('#pages .rline');const row=lines[ix];const mids=lines.map(l=>{const b=l.getBoundingClientRect();return b.top+b.height/2});const y0=e.clientY;let to=ix;row.classList.add('dragging');try{g.setPointerCapture(e.pointerId)}catch(_){}
      g.onpointermove=ev=>{const dy=ev.clientY-y0;row.style.transform=`translateY(${dy}px)`;const y=mids[ix]+dy;to=mids.filter(m=>m<y).length-(mids[ix]<y?1:0);to=Math.max(0,Math.min(pl.stops.length-1,to))};
      g.onpointerup=g.onpointercancel=()=>{g.onpointermove=g.onpointerup=g.onpointercancel=null;row.classList.remove('dragging');row.style.transform='';if(to!==ix){const [s]=pl.stops.splice(ix,1);pl.stops.splice(to,0,s);keepSaved();render(false);toast(`Moved to stop ${to+1}.`)}}}});
  $('#startP',el).onclick=()=>{const start=()=>{if(commit(s=>s.run={plan:JSON.parse(JSON.stringify(pl)),ix:0,done:[],started:Date.now()}))replaceTop('run')};
    if(S.run&&S.run.plan.id!==pl.id)dialog('You\'re already on a plan',`"${S.run.plan.name}" is still going. Drop it and start this one?`,'Start this one',start);else if(S.run&&S.run.plan.id===pl.id)replaceTop('run');else start()}};

/* sharing: the plan travels in the link itself */
function shareCode(pl){const o=OUTINGS.findIndex(x=>x.id===pl.base);const parts=pl.stops.filter(s=>!s.custom).map(s=>s.pid?'p'+PLACES.findIndex(p=>p.id===s.pid):'e'+EVENTS.findIndex(e=>e.id===s.event));return 'r-'+(o>-1?'o'+o:'x')+'-'+parts.join('-')}
function planFromCode(code){const m=/^r-(o\d+|x)-([pe\d-]+)$/.exec(code);if(!m)return null;const o=m[1]==='x'?null:OUTINGS[+m[1].slice(1)];const stops=m[2].split('-').map(t=>{const n=+t.slice(1);if(t[0]==='p'&&PLACES[n])return {pid:PLACES[n].id};if(t[0]==='e'&&EVENTS[n]){const e=EVENTS[n];const src=OUTINGS.flatMap(x=>x.stops).find(s=>s.event===e.id);return {event:e.id,name:src?src.name:e.name,spend:src?src.spend:null,time:src?src.time:[120,180]}}return null}).filter(Boolean);if(!stops.length)return null;return {id:uid(),base:o?o.id:null,name:o?o.name:'A plan from a friend',scene:o?o.scene:'market',hood:o?o.hood:'yaba',moods:o?o.moods:[],stops,created:Date.now()}}
function openShare(pl){const code=shareCode(pl);const url=SITE+'#'+code;const cust=pl.stops.some(s=>s.custom);
  const sh=sheet(`<h2 style="margin-top:8px;padding-right:50px">Send this plan</h2><p style="margin:4px 0 0;color:var(--mut)">They'll see the receipt only, and can start it or add it to their own plans.</p><div class="share-url">${esc(url)}</div>${cust?`<p class="note" style="margin-bottom:12px">${ic('info',20)}<span>Your own stops aren't included in the link yet.</span></p>`:''}<button class="btn pri wide" id="cpS">${ic('link',22)}Copy link</button><button class="btn sec wide" id="pvS" style="margin-top:10px">Preview what they'll see</button><p style="font-size:12.5px;color:var(--mut);margin:12px 0 0;text-align:center">On a phone, Share will open your usual share menu.</p>`,{label:'Send this plan'});
  $('#cpS',sh).onclick=async()=>{try{if(navigator.share){try{await navigator.share({title:pl.name,url});toast('Shared.');return}catch(_){}}await navigator.clipboard.writeText(url);toast('Link copied. Paste it anywhere.')}catch(e){const u=$('.share-url',sh);const r=document.createRange();r.selectNodeContents(u);const s=getSelection();s.removeAllRanges();s.addRange(r);toast('Copying is blocked here. The link is selected, so copy it yourself.',true)}};
  $('#pvS',sh).onclick=()=>{closeAll();openShared(code)}}
let SHARED=null;
function openShared(code){const pl=planFromCode(code);if(!pl){toast('That plan link looks broken.',true);return}SHARED=pl;document.body.classList.add('sharedmode');R0.tab='discover';R0.stack=[{kind:'shared',plan:pl}];closeAll();render(true)}
function leaveShared(to){SHARED=null;document.body.classList.remove('sharedmode');try{history.replaceState(null,'',location.pathname+location.search)}catch(e){}if(to)goTab(to)}
PAGES.shared=(el,st)=>{el.classList.add('tint');const pl=st.plan;
  el.innerHTML=`<div class="top"><h1 style="text-align:center;color:var(--t)">Outsideish</h1></div><div class="pad"><p style="margin:0 0 4px;text-align:center;color:var(--mut)">Someone sent you a plan.</p></div><div class="rwrap">${receiptHTML(pl,{when:'Sent to you',print:true})}</div>
  <div class="racts"><button class="btn pri wide" id="shStart">${ic('play',24)}Start this plan</button><button class="btn sec wide" id="shAdd" style="margin-top:10px">${ic('save',22)}Add to my plans</button></div><div style="height:30px"></div>`;
  const needName=f=>{if(S.onboarded)return f();onboarding(0,f)};
  $('#shStart',el).onclick=()=>needName(()=>{if(commit(s=>{s.onboarded=true;s.run={plan:JSON.parse(JSON.stringify(pl)),ix:0,done:[],started:Date.now()}})){R0.stack=[{kind:'run'}];render(true)}});
  $('#shAdd',el).onclick=()=>needName(()=>{if(commit(s=>{s.onboarded=true;s.savedPlans.unshift(JSON.parse(JSON.stringify({...pl,saved:Date.now()})))},'Added to your plans.')){leaveShared('library')}});};
/* stop picker for add / swap */
function openPicker(title,onPick){const sh=sheet(`<h2 style="padding-right:50px;margin-top:8px">${esc(title)}</h2><p style="margin:4px 0 14px;color:var(--mut);font-size:14px">Pick any place, or type one that isn't listed.</p><label class="sfield"><span class="sr">Find a stop</span>${ic('search',20)}<input id="pq" type="search" autocomplete="off" placeholder="Search places"></label><div id="pr" style="margin-top:8px"></div>`,{label:title});
  const q=$('#pq',sh),out=$('#pr',sh);
  const draw=()=>{const v=q.value.trim();const r=v?searchAll(v).places:PLACES;out.innerHTML=(v?mrow('data-custom="1"','add',`Add "${v}"`,"As your own stop. No estimate, no map spot."):'')+r.map(p=>mrow(`data-pp="${p.id}"`,CAT_ICON[p.cat],p.name,`${HD[p.hood].name} · ${money(p.spend)} est.`)).join('');
    $$('[data-pp]',out).forEach(b=>b.onclick=()=>{closeAll();onPick({pid:b.dataset.pp})});const c=$('[data-custom]',out);if(c)c.onclick=()=>{closeAll();onPick({custom:v.slice(0,60)})}};
  q.oninput=draw;draw();setTimeout(()=>q.focus(),60)}

/* doing a plan */
let justDone=-1;
PAGES.run=(el)=>{const r=S.run;if(!r){el.innerHTML=`<div class="top">${backBtn}<h1>No plan running</h1></div>`;wireBack(el);return}
  const pl=r.plan;const n=pl.stops.length;const pct=n>1?Math.min(r.ix,n-1)/(n-1)*100:0;
  const bus=`<svg viewBox="0 0 44 26" aria-hidden="true"><ellipse cx="22" cy="24" rx="18" ry="2" fill="#2A1C16" opacity=".15"/><rect x="3" y="4" width="38" height="16" rx="5" fill="#F5B700"/><rect x="3" y="12" width="38" height="3" fill="#2A1C16"/><rect x="7" y="7" width="6" height="4" rx="1" fill="#BFE3EA"/><rect x="15" y="7" width="6" height="4" rx="1" fill="#BFE3EA"/><rect x="23" y="7" width="6" height="4" rx="1" fill="#BFE3EA"/><rect x="32" y="6" width="7" height="6" rx="1.5" fill="#BFE3EA"/><rect x="8" y="1" width="16" height="3" rx="1" fill="#B8462F"/><circle cx="12" cy="20" r="3.6" fill="#2A1C16"/><circle cx="33" cy="20" r="3.6" fill="#2A1C16"/></svg>`;
  const thumb=i=>i.place?placeArt(i.place):i.ev?outingArt({id:i.ev.id,scene:i.ev.kind||'party'}):outingArt({id:'cu',scene:'city'});
  el.innerHTML=`<div class="top">${backBtn}<h1>${esc(pl.name)}</h1><button class="ibtn" id="rcV" aria-label="View the receipt">${ic('receipt',24)}</button>${onMap(pl)?`<button class="ibtn" id="rcM" aria-label="See this plan on the map">${ic('map',24)}</button>`:''}</div>
  <div class="pad"><div class="runcard"><div class="rcart">${outingArt(sceneOf(pl))}</div></div>
  <ol class="rtl">${pl.stops.map((s,ix)=>{const i=stopInfo(s);const st=r.done.includes(ix)?'done':ix===r.ix?'cur':'next';
    if(st==='cur')return `<li class="cur"><span class="dot" aria-hidden="true">${ix+1}</span><div class="rcur"><div class="rcth">${thumb(i)}</div><span class="stat">You are here${i.time?` · about ${span(i.time)}`:''}</span><h3>${esc(i.name)}</h3><p>${esc(i.place?i.place.on:i.sub)}</p><div class="row"><button class="btn pri" id="doneB">Done here</button>${i.place?`<button class="btn sec" data-place="${i.place.id}">Details</button>`:i.ev?`<button class="btn sec" data-ev="${i.ev.id}">Details</button>`:''}</div></div></li>`;
    return `<li class="${st}"><span class="dot${ix===justDone?' pop':''}" aria-hidden="true">${st==='done'?ic('check',26):ix+1}</span><div class="rrow"><span class="stat">${st==='done'?'Done':ix===r.ix+1?'Up next':'Later'}${st!=='done'&&i.time?` · about ${span(i.time)}`:''}</span><h3>${esc(i.name)}</h3></div></li>`}).join('')}</ol>
  <div style="text-align:center"><button class="btn ghost sm" id="endRun" style="margin:6px 0 30px;color:var(--mut)">Stop this plan</button></div></div>`;
  justDone=-1;
  wireBack(el);wireCommon(el);$('#rcV',el).onclick=()=>go('receipt',{plan:pl,mode:'view',when:'Started '+fmtDate(r.started)});
  const rm=$('#rcM',el);if(rm)rm.onclick=()=>showPlanOnMap(pl);
  $('#endRun',el).onclick=()=>dialog('Stop this plan?','Your progress will be cleared and nothing goes into Logs.','Stop plan',()=>{if(commit(s=>s.run=null,'Plan stopped.'))back()});
  const db=$('#doneB',el);if(db)db.onclick=()=>{const last=r.done.length+1>=n;
    if(!last){justDone=r.ix;if(commit(s=>{s.run.done.push(s.run.ix);s.run.ix++}))render(false);return}
    const log={id:uid(),type:'plan',plan:JSON.parse(JSON.stringify(pl)),date:Date.now(),note:'',feel:null};
    if(commit(s=>{s.logs.unshift(log);s.run=null},'Plan finished. It\'s in your Logs.')){replaceTop('done',{logId:log.id});setTimeout(()=>openHow(log.id),450)}}};
PAGES.done=(el,{logId})=>{const l=S.logs.find(x=>x.id===logId);el.innerHTML=`<div class="win"><div class="winmid"><div class="winart">${SCN.win()}</div><h1>You went outside. Proud of you.</h1><p>${l?esc(l.plan.name)+' is in your Logs, with today\'s date.':'It\'s in your Logs.'}</p></div><div class="winbtns"><button class="btn pri wide" id="toLogs">See it in Logs</button><button class="btn sec wide" id="toHome">Back to Discover</button></div></div>`;$('#toLogs',el).onclick=()=>{leaveShared();goTab('logs')};$('#toHome',el).onclick=()=>{leaveShared();goTab('discover')}};

/* how was it */
const FEELS=[{id:'loved',name:'Loved it',icon:'heart'},{id:'fine',name:'It was fine',icon:'thumb'},{id:'meh',name:'Not for me',icon:'rain'}];
function openHow(logId){const l=S.logs.find(x=>x.id===logId);if(!l)return;let feel=l.feel;
  const sh=sheet(`<h2 style="margin-top:8px;padding-right:50px">How was it?</h2><p style="margin:4px 0 0;color:var(--mut)">${esc(l.type==='plan'?l.plan.name:PL[l.pid].name)}</p>
  <div class="faces" role="group" aria-label="How it felt">${FEELS.map(f=>`<button class="face" data-f="${f.id}" aria-pressed="${feel===f.id}">${ic(f.icon,34)}${f.name}</button>`).join('')}</div>
  <label class="field"><span>A few words for future you</span><textarea id="nt" class="inp" placeholder="What to order, who to bring, what to skip...">${esc(l.note)}</textarea></label><div class="err" id="nerr"></div>
  <button class="btn pri wide" id="nSave">Save to my log</button>`,{label:'How was it?'});
  $$('[data-f]',sh).forEach(b=>b.onclick=()=>{feel=feel===b.dataset.f?null:b.dataset.f;$$('[data-f]',sh).forEach(x=>x.setAttribute('aria-pressed',String(x.dataset.f===feel)));$('#nerr',sh).textContent=''});
  $('#nt',sh).oninput=()=>$('#nerr',sh).textContent='';
  $('#nSave',sh).onclick=()=>{const v=$('#nt',sh).value.trim();if(!v&&!feel){$('#nerr',sh).textContent='Pick how it felt or write a note first.';return}
    if(commit(s=>{const x=s.logs.find(q=>q.id===logId);x.note=v;x.feel=feel},'Saved to your log.')){closeAll();render(false)}}}

/* library + logs */
const deviceNote=`<p class="note" style="margin-top:16px">${ic('info',20)}<span>Saved on this phone only. No account and no backup, so clearing your browser clears these.</span></p>`;
function renderLibrary(){const el=$('#t-library');const plans=S.savedPlans, places=S.savedPlaces.map(id=>PL[id]).filter(Boolean);
  el.innerHTML=`<div class="ttl"><h1>Library</h1><p>The places and plans you're keeping for later.</p></div>
  <div class="seg2" role="tablist" aria-label="Library"><button role="tab" id="lt-plans" aria-selected="${libTab==='plans'}" aria-controls="lp">Plans · ${plans.length}</button><button role="tab" id="lt-places" aria-selected="${libTab==='places'}" aria-controls="lp">Places · ${places.length}</button></div>
  <div class="pad" id="lp" role="tabpanel" style="margin-top:16px"><div class="stag">
  ${libTab==='plans'?(plans.length?plans.map((pl,i)=>{const t=totals(pl);return `<div class="lc" style="--i:${i}"><button class="lrow" data-sp="${pl.id}"><span class="thumb">${outingArt(sceneOf(pl))}</span><span><h3>${esc(pl.name)}</h3><span class="meta"><span>${pl.stops.length} stops</span><span>${moneyT(t)}${t.unk?' + tickets':''} <span class="est">est.</span></span></span></span>${ic('next',16).replace('class="ic"','class="ic chev"')}</button></div>`}).join(''):emptyState(SCN.emptyLib(),'No plans saved yet','When a plan sounds like you, save it. It will wait here as a receipt.','Find a plan'))
  :(places.length?places.map((p,i)=>{const been=S.logs.some(l=>l.pid===p.id);return `<div class="lc" style="--i:${i}"><button class="lrow" data-place="${p.id}"><span class="thumb">${placeArt(p)}</span><span><h3>${esc(p.name)}</h3><span class="meta"><span>${HD[p.hood].name} · ${CATS[p.cat]}</span></span></span>${ic('next',16).replace('class="ic"','class="ic chev"')}</button><div class="lfoot">${been?`<span>${ic('visited',20)}Been here</span><button class="btn sm sec" data-unbeen="${p.id}">Not yet</button>`:`<span>Been yet?</span><button class="btn sm sec" data-been="${p.id}">I've been</button>`}</div></div>`}).join(''):emptyState(SCN.emptyLib(),'No places saved yet','Save anywhere you might want to go. Saved means maybe. Been there goes to Logs.','Find a place'))}</div>
  ${plans.length||places.length?deviceNote:''}<div style="height:24px"></div></div>`;
  $('#lt-plans').onclick=()=>{libTab='plans';renderLibrary();$('#lt-plans').focus()};$('#lt-places').onclick=()=>{libTab='places';renderLibrary();$('#lt-places').focus()};
  $$('[data-unbeen]',el).forEach(b=>b.onclick=()=>unvisit(b.dataset.unbeen,renderLibrary));$$('[data-been]',el).forEach(b=>b.onclick=()=>{const pid=b.dataset.been;const log={id:uid(),type:'place',pid,date:Date.now(),note:'',feel:null};if(commit(s=>s.logs.unshift(log),'Nice. It\'s in your Logs now.'))renderLibrary()});
  $$('[data-sp]',el).forEach(b=>b.onclick=()=>{const pl=S.savedPlans.find(x=>x.id===b.dataset.sp);go('receipt',{plan:pl,mode:'saved',when:'Saved '+fmtDate(pl.saved||Date.now())})});
  wireCommon(el);const eb=$('#emptyGo',el);if(eb)eb.onclick=()=>{if(libTab==='plans')go('all');else goTab('explore')}}
const emptyState=(art,h,p,btn)=>`<div class="empty">${art}<h2>${h}</h2><p>${p}</p><button class="btn pri" id="emptyGo">${btn}</button></div>`;
function renderLogs(){const el=$('#t-logs');const L=S.logs;
  el.innerHTML=`<div class="ttl"><h1>Logs</h1><p>${L.length?`Everywhere you've been. ${L.length} so far.`:'Everywhere you\'ve been, all in one place.'}</p></div><div class="pad" style="margin-top:16px"><div class="stag">
  ${L.length?L.map((l,i)=>{const isP=l.type==='plan';const p=isP?null:PL[l.pid];const feel=l.feel&&FEELS.find(f=>f.id===l.feel);
    return `<div class="lc" style="--i:${i}"><button class="lrow" data-log="${l.id}"><span class="thumb">${isP?outingArt(sceneOf(l.plan)):placeArt(p)}</span><span><h3>${esc(isP?l.plan.name:p.name)}</h3><span class="meta"><span>${isP?`Plan · ${l.plan.stops.length} stops`:`Place · ${HD[p.hood].name}`}</span><span>${fmtDate(l.date)}</span></span></span>${ic('next',16).replace('class="ic"','class="ic chev"')}</button>
    <div class="lfoot">${l.note||feel?`<span>${feel?ic(feel.icon,20)+esc(feel.name):''}${l.note?`${feel?' · ':''}${ic('edit',18)}Note added`:''}</span>`:`<span>How did it go?</span><button class="btn sm sec" data-how="${l.id}">How was it?</button>`}</div></div>`}).join('')
  :emptyState(SCN.emptyLogs(),'No footprints yet','Finish a plan or mark a place as been-there and it shows up here, with the date.','Find somewhere to go')}</div>${L.length?deviceNote:''}<div style="height:24px"></div></div>`;
  $$('[data-how]',el).forEach(b=>b.onclick=()=>openHow(b.dataset.how));$$('[data-log]',el).forEach(b=>b.onclick=()=>openLog(b.dataset.log));const g=$('#emptyGo',el);if(g)g.onclick=()=>goTab('discover')}
function stampHTML(l){const f=l.feel&&FEELS.find(x=>x.id===l.feel);return `<div class="stamp ${f?'s-'+f.id:'s-done'}" aria-label="${f?f.name:'Done'}, ${fmtDate(l.date)}">${f&&f.id==='loved'?ic('heart',18):''}<b>${f?f.name:'Done'}</b><span>${fmtDate(l.date)}</span></div>`}
function howCard(l){const feel=l.feel&&FEELS.find(f=>f.id===l.feel);
  if(!feel&&!l.note)return `<div class="howc"><h3>How was it?</h3><p>Tap one. It saves straight away.</p><div class="hfaces" role="group" aria-label="How it felt">${FEELS.map(f=>`<button class="hface" data-qf="${f.id}">${ic(f.icon,32)}<span>${f.name}</span></button>`).join('')}</div><button class="btn ghost sm hadd" data-editnote>${ic('edit',18)}Add a few words</button></div>`;
  return `<div class="howc done"><div class="hrow">${feel?`<span class="hbig f-${feel.id}">${ic(feel.icon,30)}</span>`:''}<span><b>${feel?feel.name:'Your note'}</b><small>${fmtDate(l.date)}</small></span><button class="btn sm sec" data-editnote>${ic('edit',18)}Edit</button></div>${l.note?`<p class="hnote">${esc(l.note)}</p>`:`<button class="btn ghost sm hadd" data-editnote>${ic('edit',18)}Add a few words</button>`}</div>`}
function wireHow(el,id){$$('[data-editnote]',el).forEach(b=>b.onclick=()=>openHow(id));$$('[data-qf]',el).forEach(b=>b.onclick=()=>{const f=b.dataset.qf;if(commit(s=>{const x=s.logs.find(q=>q.id===id);if(x)x.feel=f},'Saved to your log.'))render(false)})}
function noteBlock(l){const feel=l.feel&&FEELS.find(f=>f.id===l.feel);return l.note||feel?`<div class="pad" style="margin-top:20px"><div class="sh" style="padding:0;margin:0 0 6px"><h2>How it was</h2><button class="btn sm sec" data-editnote>${ic('edit',18)}Edit</button></div>${feel?`<span class="tag t">${ic(feel.icon,18)}${feel.name}</span>`:''}${l.note?`<div class="notebox">${esc(l.note)}</div>`:''}</div>`:`<div class="pad" style="margin-top:18px"><button class="btn pri wide" data-editnote>How was it?</button></div>`}
function unvisit(pid,after){dialog('Not been here yet?',`This takes ${PL[pid].name} out of your Logs, along with any note you wrote.`,'Remove the visit',()=>{if(commit(s=>{s.logs=s.logs.filter(l=>!(l.type==='place'&&l.pid===pid))},'Removed from your Logs.'))after&&after()})}
function openLog(id){const l=S.logs.find(x=>x.id===id);if(!l)return;if(l.type==='plan')go('receipt',{plan:l.plan,mode:'log',when:'Done '+fmtDate(l.date),logId:id});else go('memory',{id})}
PAGES.memory=(el,{id})=>{const l=S.logs.find(x=>x.id===id);const p=PL[l.pid];
  el.innerHTML=`<div class="top">${backBtn}<h1>${esc(p.name)}</h1></div><div class="memo"><div class="mart">${placeArt(p)}</div><div class="mtx"><span class="tag t">${ic('visited',18)}You were here</span><h2 style="font-size:24px;margin-top:12px">${fmtDate(l.date)}</h2><p style="margin:4px 0 0;color:var(--mut)">${esc(fullArea(p))}</p></div></div><div class="pad" style="margin-top:18px">${howCard(l)}</div><div class="pad" style="margin-top:12px"><button class="btn sec wide" data-place="${p.id}">Open ${esc(p.name)}</button><button class="btn ghost wide" id="unV" style="margin-top:6px;color:var(--mut)">I haven't been here</button></div><div style="height:30px"></div>`;
  wireBack(el);wireCommon(el);wireHow(el,id);$('#unV',el).onclick=()=>unvisit(l.pid,()=>{R0.stack.pop();render(false)})};

/* profile + name */
PAGES.name=(el,st)=>{el.innerHTML=nameHTML();wireBack(el);wireName(el,()=>{if(st.then){S.onboarded=true;persist();R0.stack.pop();st.then()}else replaceTop('profile')})};
const nameHTML=(onb)=>`${onb?'':`<div class="top" style="position:absolute;left:0;right:0;top:var(--sb);background:none;z-index:95">${backBtn}</div>`}<div class="onb" style="position:${onb?'absolute':'relative'};min-height:100%"><div class="art" style="flex-basis:44%">${SCN.name()}</div><div class="tx"><h1>Who's heading out?</h1><p>What should we call you? It stays on this phone.</p><label class="field"><span>Your name</span><input class="inp" id="nmI" maxlength="30" autocomplete="given-name" placeholder="e.g. Tolu" value="${esc(S.name)}"></label><div class="err" id="nmE"></div><button class="btn pri wide" id="nmOk">That's me</button>${onb?`<button class="btn ghost" id="nmSkip" style="display:flex;margin:8px auto 0">Skip for now</button>`:''}</div></div>`;
function wireName(el,done){const i=$('#nmI',el);i.oninput=()=>$('#nmE',el).textContent='';$('#nmOk',el).onclick=()=>{const v=i.value.trim();if(!v){$('#nmE',el).textContent='Type a name first, or skip for now.';i.focus();return}if(commit(s=>s.name=v,`Nice to meet you, ${v}.`))done()};i.onkeydown=e=>{if(e.key==='Enter')$('#nmOk',el).click()}}
PAGES.profile=(el)=>{const plans=S.logs.filter(l=>l.type==='plan').length,pl=S.logs.filter(l=>l.type==='place').length;
  el.innerHTML=`<div class="top">${backBtn}<h1>You</h1></div><div class="pad" style="text-align:center">
  <div class="pava"><span class="ava">${PIC?`<img src="${PIC}" alt="Your picture">`:avatarArt(S.name||'you')}</span><input type="file" id="picI" accept="image/*" class="sr"><label for="picI" aria-label="${PIC?'Change picture':'Add a picture'}">${ic('camera',22)}</label></div>
  <h2 style="font-size:26px;margin-top:14px${S.name?'':';color:var(--mut2)'}">${esc(S.name||'Your name')}</h2>
  <div style="display:flex;gap:8px;justify-content:center;margin-top:10px"><button class="btn sm sec" id="nmEd">${ic('edit',18)}${S.name?'Edit name':'Add your name'}</button>${PIC?`<button class="btn sm sec" id="picX">Remove photo</button>`:''}</div>
  <div class="stats"><div>${ic('receipt',28)}<span><small>Plans done</small><b>${plans}</b></span></div><div>${ic('visited',28)}<span><small>Places visited</small><b>${pl}</b></span></div><div>${ic('saved',28)}<span><small>Plans saved</small><b>${S.savedPlans.length}</b></span></div><div>${ic('library',28)}<span><small>Places saved</small><b>${S.savedPlaces.length}</b></span></div></div>
  <p class="note" style="margin-top:16px;text-align:left">${ic('info',20)}<span>Your name, photo, saves and logs live on this phone only. No account, no sync, no backup.</span></p>
  <div class="ptools" style="margin-top:20px;text-align:left"><p class="secth">Prototype tools (not part of the app)</p><div style="display:flex;gap:8px;flex-wrap:wrap"><button class="btn sm sec" id="ptOnb">Replay onboarding</button><button class="btn sm sec" id="ptReset">Clear test data</button></div></div><div style="height:24px"></div></div>`;
  const po=$('#ptOnb',el);if(po)po.onclick=()=>$('#pOnb').click();const pr=$('#ptReset',el);if(pr)pr.onclick=()=>$('#pReset').click();
  wireBack(el);$('#nmEd',el).onclick=()=>go('name');
  $('#picI',el).onchange=e=>{const f=e.target.files[0];if(!f)return;const img=new Image();const u=URL.createObjectURL(f);img.onload=()=>{const c=document.createElement('canvas');const s=Math.min(img.width,img.height);c.width=c.height=220;c.getContext('2d').drawImage(img,(img.width-s)/2,(img.height-s)/2,s,s,0,0,220,220);const d=c.toDataURL('image/jpeg',.82);URL.revokeObjectURL(u);try{localStorage.setItem(KEY+'.pic',d);PIC=d;toast('Photo saved on this phone.');render(false)}catch(err){toast('That photo could not be saved on this phone.',true)}};img.onerror=()=>toast('That file does not look like a photo.',true);img.src=u};
  const px=$('#picX',el);if(px)px.onclick=()=>{try{localStorage.removeItem(KEY+'.pic');PIC=null;toast('Photo removed.');render(false)}catch(e){toast('Could not remove the photo.',true)}}};

/* ---------- overlays ---------- */
let lastFocus=null;
function closeAll(){const o=$('#over');if(o.innerHTML){o.innerHTML='';mapSel(null);if(lastFocus&&document.contains(lastFocus))lastFocus.focus({preventScroll:true})}}
function sheet(html,{light=false,label='Details'}={}){const o=$('#over');const keep=o.querySelector('.sheet');
  if(keep&&keep.dataset.light===String(light)){keep.setAttribute('aria-label',label);const b=keep.querySelector('.sbody');b.innerHTML=html;b.scrollTop=0;b.classList.remove('swap');void b.offsetWidth;b.classList.add('swap');const h=keep.querySelector('h2');if(h)h.setAttribute('tabindex','-1');return keep}
  if(!keep)lastFocus=document.activeElement;
  o.innerHTML=`<div class="dim${light?' light':''}"></div><div class="sheet" data-light="${light}" role="dialog" aria-modal="${!light}" aria-label="${esc(label)}"><div class="grab"></div><button class="ibtn sx" aria-label="Close">${ic('close',30)}</button><div class="sbody">${html}</div></div>`;
  if(!light)o.querySelector('.dim').onclick=closeAll;o.querySelector('.sx').onclick=closeAll;const sh=o.querySelector('.sheet');(sh.querySelector('h2')||sh).setAttribute('tabindex','-1');(sh.querySelector('h2')||sh).focus({preventScroll:true});return sh}
function dialog(title,text,ok,fn){const o=$('#over');lastFocus=document.activeElement;o.innerHTML=`<div class="dim"></div><div class="dialog" role="alertdialog" aria-modal="true" aria-labelledby="dgt"><h2 id="dgt" tabindex="-1">${esc(title)}</h2><p style="margin:0;color:var(--mut)">${esc(text)}</p><div class="row"><button class="btn sec" id="dgN">Keep it</button><button class="btn pri" id="dgY">${esc(ok)}</button></div></div>`;$('#dgt').focus();$('#dgN').onclick=closeAll;o.querySelector('.dim').onclick=closeAll;$('#dgY').onclick=()=>{o.innerHTML='';fn()}}
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&$('#over').innerHTML){closeAll()}if(e.key==='Tab'){const box=$('#over .sheet:not([aria-modal=false]),#over .dialog');if(!box)return;const f=$$('button,input,textarea,a[href]',box).filter(x=>!x.disabled&&x.offsetParent);if(!f.length)return;if(e.shiftKey&&document.activeElement===f[0]){e.preventDefault();f[f.length-1].focus()}else if(!e.shiftKey&&document.activeElement===f[f.length-1]){e.preventDefault();f[0].focus()}}});

function linksHTML(p){const L=[];if(p.web)L.push(`<li><a href="${esc(p.web.u)}" target="_blank" rel="noopener">${ic('link',24)}<span>Website<small>${esc(p.web.t)}</small></span>${ic('next',14)}</a></li>`);if(p.maps)L.push(`<li><a href="${esc(p.maps)}" target="_blank" rel="noopener">${ic('map',24)}<span>Open in Google Maps<small>Directions from where you are</small></span>${ic('next',14)}</a></li>`);p.src.forEach(s=>L.push(`<li><a href="${esc(s.u)}" target="_blank" rel="noopener">${ic('books',24)}<span>Read about it<small>${esc(s.t)}</small></span>${ic('next',14)}</a></li>`));return `<div class="grp"><h3>Links · ${p.dir?(p.checked?'listed '+esc(fmtDate(p.checked)):'from the directory'):'checked '+CHECKED}</h3><ul class="links">${L.join('')}</ul></div>`}
function placeSheetHTML(p,from){const saved=S.savedPlaces.includes(p.id);const vis=S.logs.find(l=>l.type==='place'&&l.pid===p.id);const ins=liveOutings().filter(o=>o.stops.includes(p.id));
  return `<div class="pimg">${placeArt(p)}</div><h2 style="padding-right:50px">${esc(p.name)}</h2><div class="sub">${ic('pin',18)}${esc(fullArea(p))}</div>
  <div class="tags" style="margin-top:10px"><span class="tag t">${CATS[p.cat]}</span>${p.dir?'<span class="tag m">Not checked yet</span>':''}${p.moods.slice(0,3).map(m=>`<span class="tag" style="background:${MOODBG[m]}">${MD[m].name}</span>`).join('')}</div>
  <div class="acts3"><button class="act" id="psSave" aria-pressed="${saved}">${ic(saved?'saved':'save',26)}${saved?'Saved':'Save'}</button><button class="act" id="psVis" aria-pressed="${!!vis}">${ic(vis?'visited':'visit',26)}${vis?'Been here':'Mark visited'}</button>${from!=='map'&&p.map?`<button class="act" id="psMap">${ic('map',26)}On the map</button>`:`<button class="act" id="psPlan">${ic('receipt',26)}Plan around it</button>`}</div>
  <div class="grp"><h3>What it is</h3><p>${esc(p.what)}</p></div><div class="grp"><h3>What goes on there</h3><p>${esc(p.on)}</p></div>
  <div class="esti"><div>${ic('coin',28)}<span><small>Est. spend</small><b>${money(p.spend)}</b></span></div><div>${ic('clock',28)}<span><small>Est. time</small><b>${span(p.time)}</b></span></div></div>
  <p class="note" style="margin-top:12px">${ic('info',20)}<span>${esc(p.know)}</span></p>
  ${from!=='map'||!p.map?`<button class="btn pri wide" id="psPlan2" style="margin-top:14px">${ic('receipt',22)}Plan around it</button>`:''}
  ${ins.length?`<div class="grp"><h3>In these plans</h3>${ins.map(o=>mrow(`data-out="${o.id}"`,'receipt',o.name,`${o.stops.length} stops`)).join('')}</div>`:''}
  ${linksHTML(p)}`}
let sheetFrom=null;
function openPlace(pid,{from='list'}={}){const p=PL[pid];sheetFrom=from;const sh=sheet(placeSheetHTML(p,from),{light:from==='map',label:p.name});
  if(from==='map'){mapSel(pid);if(MAP&&p.map){const H=MAP.vp.clientHeight,sy=MAP.y+p.map.y*MAP.z;if(sy>H*.4||sy<120){MAP.y=H*.32-p.map.y*MAP.z;MAP.apply(true)}}}
  $('#psSave',sh).onclick=()=>{const was=S.savedPlaces.includes(pid);commit(s=>{s.savedPlaces=was?s.savedPlaces.filter(x=>x!==pid):[pid,...s.savedPlaces];if(!was)s.savedAt[pid]=Date.now()},was?'Removed from your Library.':'Saved to your Library, on this phone.');refreshSheet(pid);refreshTab()};
  $('#psVis',sh).onclick=()=>{const v=S.logs.find(l=>l.type==='place'&&l.pid===pid);if(v){unvisit(pid,()=>{refreshTab();openPlace(pid,{from})});return}const log={id:uid(),type:'place',pid,date:Date.now(),note:'',feel:null};if(commit(s=>s.logs.unshift(log),'Marked as visited. It\'s in your Logs.')){refreshSheet(pid);refreshTab()}};
  const m=$('#psMap',sh);if(m)m.onclick=()=>{closeAll();goTab('explore');mapFocus(p.map.x,p.map.y,.9);setTimeout(()=>openPlace(pid,{from:'map'}),120)};
  [$('#psPlan',sh),$('#psPlan2',sh)].forEach(b=>{if(b)b.onclick=()=>{closeAll();go('receipt',{plan:planAround(pid),mode:'draft',fresh:true})}});
  $$('[data-out]',sh).forEach(b=>b.onclick=()=>{closeAll();go('receipt',{plan:planFromOuting(OUTINGS.find(o=>o.id===b.dataset.out)),mode:'draft',fresh:true})})}
function planAround(pid){const p=PL[pid];const side=HD[p.hood].side;const food=['food','fine'].includes(p.cat);
  const pool=PLACES.filter(q=>q.id!==pid&&HD[q.hood].side===side);const score=q=>(q.hood===p.hood?3:0)+(food?(['food','fine'].includes(q.cat)?-5:2):(['food','fine'].includes(q.cat)?3:0))+(q.moods.some(m=>p.moods.includes(m))?1:0)+(q.cat===p.cat?-2:0);
  const pick2=pool.sort((a,b)=>score(b)-score(a)).slice(0,2);const stops=food?[pid,...pick2.map(q=>q.id)]:[pid,...pick2.map(q=>q.id)];
  return {id:uid(),base:null,name:`A day around ${p.name}`,scene:food?'amala':p.cat==='beach'?'beach':p.cat==='art'?'gallery':['outdoors'].includes(p.cat)?'lagoon':'market',hood:p.hood,moods:p.moods,stops:stops.map(x=>({pid:x})),created:Date.now()}}
function refreshSheet(pid){const sh=$('#over .sheet');if(!sh)return;const sc=$('.sbody',sh).scrollTop;openPlace(pid,{from:sheetFrom});const b=$('#over .sbody');b.classList.remove('swap');b.scrollTop=sc}
function refreshTab(){if(R0.tab==='library')renderLibrary();if(R0.tab==='logs')renderLogs()}
function openEvent(id){const e=EV[id];const o=OUTINGS.find(x=>x.eventId===id&&outLive(x));const sh=sheet(`<div class="pimg">${outingArt({id:e.id,scene:e.kind||'party'})}</div><span class="tag t">${ic('party',16)}${esc(evBadge({eventId:id}))}</span><h2 style="margin-top:8px;padding-right:50px">${esc(e.name)}</h2><div class="sub">${ic('clock',18)}${esc(e.when)}</div><div class="sub">${ic('pin',18)}${esc(e.where)}</div><div class="sub">${ic('coin',18)}${esc(e.price)}</div>
  ${o?`<button class="btn pri wide" id="evO" style="margin-top:16px">${ic('receipt',22)}Build a plan around it</button>`:''}${e.placeId?`<button class="btn sec wide" id="evP" style="margin-top:10px">About ${esc(PL[e.placeId].name)}</button>`:''}
  <p class="note" style="margin-top:14px">${ic('info',20)}<span>${e.fromApi?`From our events feed${e.source?` (${esc(e.source)})`:''}${e.checked?`, last checked ${esc(fmtDate(e.checked))}`:''}.`:'From a published listing.'} Line-ups, prices and times can change, so check the organiser's page before you buy.</span></p>
  ${e.link?`<div class="grp"><h3>Link to this event</h3><ul class="links"><li><a href="${esc(e.link.u)}" target="_blank" rel="noopener">${ic('link',24)}<span>${esc(e.link.t)}<small>${e.fromApi?'Opens the organiser or ticket page':'No official ticket link published yet'}</small></span>${ic('next',14)}</a></li></ul></div>`:''}`,{label:e.name});
  const a=$('#evP',sh);if(a)a.onclick=()=>openPlace(e.placeId);const b=$('#evO',sh);if(b)b.onclick=()=>{closeAll();go('receipt',{plan:planFromOuting(o),mode:'draft',fresh:true})}}

/* ---------- explore (map) ---------- */
let MAP=null;const mapFilter=new Set();
function pinSVG(p,on){const col=on?C.i:p.dir?'#9A857A':C.t;return `<svg viewBox="0 0 46 54" aria-hidden="true">${E(23,51,8,2.6,C.i,'opacity=".22"')}${P('M23 2a19 19 0 0 1 19 19c0 12.5-19 30-19 30S4 33.5 4 21A19 19 0 0 1 23 2z',col)}${O(23,21,13.5,C.w)}<g class="pico"><svg x="11" y="9" width="24" height="24" viewBox="0 0 32 32">${IC[CAT_ICON[p.cat]]}</svg></g></svg>`}
function initMap(){if(MAP)return;const el=$('#t-explore');el.style.paddingTop='0';
  el.innerHTML=`<div class="vp" id="vp" aria-label="Illustrated map of Lagos, from Ikeja down to Surulere and the island. Use the list button for a text list of places."><div class="world" id="world">${buildMap()}${PLACES.filter(p=>p.map).map((p,i)=>`<button class="pinb${p.dir?' dirpin':''}" data-pin="${p.id}" style="left:${p.map.x}px;top:${p.map.y}px;--d:${.15+i*.04}s" aria-pressed="false" aria-label="${esc(p.name)}, ${CATS[p.cat]}">${pinSVG(p)}<span class="nm">${esc(p.name)}</span></button>`).join('')}</div></div>
  <div class="mapbar"><label class="sfield"><span class="sr">Search the map</span>${ic('search',20)}<input id="mq" type="search" autocomplete="off" placeholder="Search the map"></label><button class="ibtn" id="mF" aria-label="Filters">${ic('filter',24)}</button><button class="ibtn" id="mL" aria-label="List of places on the map">${ic('list',24)}</button></div>
  <div class="mres" id="mres" hidden></div>
  <div class="zoom"><button id="zin" aria-label="Zoom in">${ic('plus',22)}</button><button id="zout" aria-label="Zoom out">${ic('minus',22)}</button></div>`;
  const vp=$('#vp'),w=$('#world');MAP={x:0,y:0,z:.4,vp,w};
  // New finds are placed from their real coordinates. If one lands in the water on the drawing, walk it toward its
  // neighbourhood's centre until it sits on land; if it never does, take its pin off the map.
  try{const off={core:OY,north:0,south:OY+CORE_H},land=$$('#mapsvg [data-land]');const onLand=(x,y)=>land.some(pa=>{try{return pa.isPointInFill(new DOMPoint(x,y-off[pa.dataset.land]))}catch(_){return true}});const F=hoodFrames();
    if(land.length&&onLand(F.yaba?F.yaba.cx:0,F.yaba?F.yaba.cy:0))PLACES.filter(p=>p.dir&&p.map).forEach(p=>{const f=F[p.hood];let {x,y}=p.map,ok=onLand(x,y);for(let k=1;!ok&&f&&k<=10;k++){x=p.map.x+(f.cx-p.map.x)*k/10;y=p.map.y+(f.cy-p.map.y)*k/10;ok=onLand(x,y)}
      const b=$(`.pinb[data-pin="${p.id}"]`,el);if(!ok){p.map=null;b&&b.remove();return}p.map={x:Math.round(x),y:Math.round(y)};if(b){b.style.left=p.map.x+'px';b.style.top=p.map.y+'px'}})}catch(_){}
  const clamp=()=>{const W=vp.clientWidth,H=vp.clientHeight;const mz=Math.max(W/MAPW,H/MAPH);MAP.z=Math.min(2,Math.max(mz,MAP.z));const sh=!!$('#over .sheet')&&sheetFrom==='map';MAP.x=Math.min(0,Math.max(W-MAPW*MAP.z,MAP.x));MAP.y=Math.min(0,Math.max((sh?H*.45:H)-MAPH*MAP.z,MAP.y))};
  MAP.apply=(anim)=>{clamp();w.style.transition=anim?'transform .45s cubic-bezier(.2,.8,.2,1)':'none';w.style.transform=`translate(${MAP.x}px,${MAP.y}px) scale(${MAP.z})`;w.style.setProperty('--iz',(1/MAP.z).toFixed(4));w.classList.toggle('lbl',MAP.z>=.75)};
  MAP.zoomAt=(f,cx,cy,anim)=>{const nz=Math.min(2,Math.max(.01,MAP.z*f));const wx=(cx-MAP.x)/MAP.z,wy=(cy-MAP.y)/MAP.z;MAP.z=nz;MAP.x=cx-wx*nz;MAP.y=cy-wy*nz;MAP.apply(anim)};
  requestAnimationFrame(()=>{if(!MAP.focused)mapFocus(640,1820,.5)});
  const pts=new Map();let moved=0,start=null,pinch=null;
  vp.addEventListener('pointerdown',e=>{if(e.button>0)return;pts.set(e.pointerId,{x:e.clientX,y:e.clientY});moved=0;start={x:e.clientX,y:e.clientY,mx:MAP.x,my:MAP.y};if(pts.size===2){const [a,b]=[...pts.values()];pinch={d:Math.hypot(a.x-b.x,a.y-b.y),z:MAP.z}}});
  vp.addEventListener('pointermove',e=>{if(!pts.has(e.pointerId))return;pts.set(e.pointerId,{x:e.clientX,y:e.clientY});
    if(pts.size===2&&pinch){const [a,b]=[...pts.values()];const r=vp.getBoundingClientRect();const d=Math.hypot(a.x-b.x,a.y-b.y);moved=99;MAP.zoomAt((pinch.z*d/pinch.d)/MAP.z,(a.x+b.x)/2-r.left,(a.y+b.y)/2-r.top);return}
    const dx=e.clientX-start.x,dy=e.clientY-start.y;if(!moved&&Math.hypot(dx,dy)<7)return;if(!moved){vp.classList.add('drag');try{vp.setPointerCapture(e.pointerId)}catch(_){}}moved=Math.max(moved,Math.hypot(dx,dy));MAP.x=start.mx+dx;MAP.y=start.my+dy;MAP.apply()});
  const up=e=>{pts.delete(e.pointerId);if(pts.size<2)pinch=null;if(!pts.size)vp.classList.remove('drag');if(pts.size===1){const [a]=[...pts.values()];start={x:a.x,y:a.y,mx:MAP.x,my:MAP.y}}};
  let downPin=null;vp.addEventListener('pointerdown',e=>{downPin=e.target.closest('.pinb')},true);
  vp.addEventListener('pointerup',e=>{const wasTap=moved<7&&pts.size===1;const tgt=e.target.closest('.pinb')||(wasTap?downPin:null);up(e);if(wasTap&&tgt&&!tgt.hidden){MAP.tapAt=Date.now();openPlace(tgt.dataset.pin,{from:'map'});return}if(wasTap&&!tgt&&$('#over .sheet')&&sheetFrom==='map')closeAll()});
  vp.addEventListener('pointercancel',up);
  vp.addEventListener('wheel',e=>{e.preventDefault();const r=vp.getBoundingClientRect();MAP.zoomAt(e.deltaY<0?1.12:1/1.12,e.clientX-r.left,e.clientY-r.top)},{passive:false});
  $$('.pinb',el).forEach(b=>b.addEventListener('click',e=>{if(moved>=7||Date.now()-(MAP.tapAt||0)<700){e.preventDefault();return}openPlace(b.dataset.pin,{from:'map'})}));
  const zc=f=>MAP.zoomAt(f,vp.clientWidth/2,vp.clientHeight/2,true);$('#zin').onclick=()=>zc(1.4);$('#zout').onclick=()=>zc(1/1.4);
  const mq=$('#mq'),mr=$('#mres');
  mq.oninput=()=>{const v=mq.value.trim();if(!v){mr.hidden=true;return}const r=searchAll(v).places;mr.hidden=false;
    mr.innerHTML=r.length?r.map(p=>mrow(`data-mp="${p.id}"`,CAT_ICON[p.cat],p.name,`${HD[p.hood].name} · ${CATS[p.cat]}`)).join(''):`<p style="padding:12px 2px;margin:0;color:var(--mut)">Nothing called "${esc(v)}" on the map. Try amala, beach or art.</p>`;
    $$('[data-mp]',mr).forEach(b=>b.onclick=()=>{const p=PL[b.dataset.mp];mr.hidden=true;mq.value='';mq.blur();mapFocus(p.map.x,p.map.y,.9);openPlace(p.id,{from:'map'})})};
  mq.onkeydown=e=>{if(e.key==='Escape'){mq.value='';mr.hidden=true}};
  $('#mF').onclick=openFilters;$('#mL').onclick=openMapList;
  window.addEventListener('resize',()=>MAP&&MAP.apply());
}
function mapFocus(x,y,z){initMap();MAP.focused=true;MAP.z=z;const W=MAP.vp.clientWidth||370,H=MAP.vp.clientHeight||700;MAP.x=W/2-x*z;MAP.y=H*0.42-y*z;MAP.apply(true)}
function mapSel(pid){if(!MAP)return;$$('.pinb').forEach(b=>{const on=b.dataset.pin===pid;if((b.getAttribute('aria-pressed')==='true')===on)return;b.setAttribute('aria-pressed',String(on));b.querySelector('svg').outerHTML=pinSVG(PL[b.dataset.pin],on)})}
function applyFilter(){$$('.pinb').forEach(b=>{b.hidden=mapFilter.size>0&&!mapFilter.has(PL[b.dataset.pin].cat)});const n=mapFilter.size;const f=$('#mF');f.innerHTML=ic('filter',24)+(n?`<span class="badge">${n}</span>`:'');f.setAttribute('aria-label',n?`Filters, ${n} on`:'Filters')}
function openFilters(){const cats=[...new Set(PLACES.filter(p=>p.map).map(p=>p.cat))];const tmp=new Set(mapFilter);
  const count=()=>PLACES.filter(p=>p.map&&(!tmp.size||tmp.has(p.cat))).length;
  const sh=sheet(`<h2 style="margin-top:8px">Filter the map</h2><p style="margin:4px 0 16px;color:var(--mut)">Only show the kinds of places you want.</p><div class="ochips">${cats.map(c=>`<button class="och" data-fc="${c}" aria-pressed="${tmp.has(c)}">${ic(CAT_ICON[c],26)}${CATS[c]}</button>`).join('')}</div><div style="display:grid;grid-template-columns:1fr 2fr;gap:10px;margin-top:22px"><button class="btn sec" id="fClr">Clear</button><button class="btn pri" id="fGo">Show ${count()} places</button></div>`,{label:'Filters'});
  const upd=()=>{$$('[data-fc]',sh).forEach(b=>b.setAttribute('aria-pressed',String(tmp.has(b.dataset.fc))));$('#fGo',sh).textContent=`Show ${count()} places`};
  $$('[data-fc]',sh).forEach(b=>b.onclick=()=>{tmp.has(b.dataset.fc)?tmp.delete(b.dataset.fc):tmp.add(b.dataset.fc);upd()});
  $('#fClr',sh).onclick=()=>{tmp.clear();upd()};$('#fGo',sh).onclick=()=>{mapFilter.clear();tmp.forEach(c=>mapFilter.add(c));applyFilter();closeAll();toast(mapFilter.size?`Showing ${count()} places.`:'Showing every place.')}}
function openMapList(){const ps=PLACES.filter(p=>p.map&&(!mapFilter.size||mapFilter.has(p.cat)));const sh=sheet(`<h2 style="margin-top:8px">Places on the map</h2><p style="margin:4px 0 8px;color:var(--mut)">${ps.length} places${mapFilter.size?', filtered':''}. Pick one to fly there.</p>${ps.map(p=>mrow(`data-lp="${p.id}"`,CAT_ICON[p.cat],p.name,`${HD[p.hood].name} · ${CATS[p.cat]}`)).join('')}`,{label:'Places on the map'});
  $$('[data-lp]',sh).forEach(b=>b.onclick=()=>{const p=PL[b.dataset.lp];mapFocus(p.map.x,p.map.y,.9);openPlace(p.id,{from:'map'})})}
function showPlanOnMap(pl){const ret={tab:R0.tab,stack:R0.stack.slice()};const ps=pl.stops.filter(s=>s.pid&&PL[s.pid].map).map(s=>PL[s.pid]);if(!ps.length)return;
  closeAll();R0.tab='explore';R0.stack=[];render();
  const xs=ps.map(p=>p.map.x),ys=ps.map(p=>p.map.y);const W=MAP.vp.clientWidth,H=MAP.vp.clientHeight;const z=Math.min(.9,Math.max(.12,Math.min((W-90)/(Math.max(...xs)-Math.min(...xs)+1),(H*.4)/(Math.max(...ys)-Math.min(...ys)+1))));
  mapFilter.clear();applyFilter();MAP.z=z;MAP.x=W/2-(Math.min(...xs)+Math.max(...xs))/2*z;MAP.y=H*.26-(Math.min(...ys)+Math.max(...ys))/2*z;MAP.focused=true;MAP.apply(true);
  const sh=sheet(`<h2 style="margin-top:8px;padding-right:50px">${esc(pl.name)}</h2><p style="margin:4px 0 6px;color:var(--mut);font-size:14px">The stops, in order. The map is illustrated and not to scale, so this isn't a route.</p>${pl.stops.map((s,i)=>{const x=stopInfo(s);const on=s.pid&&PL[s.pid].map;return `<button class="mrow" ${on?`data-lp="${s.pid}"`:'disabled'}><span class="pi" style="font-family:var(--head);font-weight:800;color:var(--t)">${i+1}</span><span><h3>${esc(x.name)}</h3><small>${on?'Tap to see it':'Not on the map'}</small></span></button>`}).join('')}<button class="btn sec wide" id="backPlan" style="margin-top:14px">${ic('back',20)}Back to your plan</button>`,{light:true,label:pl.name});
  sheetFrom='map';
  $$('[data-lp]',sh).forEach(b=>b.onclick=()=>{const p=PL[b.dataset.lp];mapFocus(p.map.x,p.map.y,.9);openPlace(p.id,{from:'map'})});
  $('#backPlan',sh).onclick=()=>{closeAll();R0.tab=ret.tab;R0.stack=ret.stack;render(true)}}

/* ---------- onboarding ---------- */
let ONB_THEN=null;
function onboarding(step=0,then,dir){if(then!==undefined)ONB_THEN=then;const o=$('#over');lastFocus=null;$('#sbar').classList.add('clear');
  const slides=[{art:SCN.onboard1(),h:'Lagos is bigger than your usual three spots.',p:'Find real places worth leaving the house for, from amala on the mainland to galleries on the island.'},{art:SCN.onboard2(),h:'Pick a vibe. Get a plan. Tick it off.',p:'Every plan comes as a receipt, so you know roughly what the day costs before you step out.'}];
  if(step<2){const s=slides[step];o.innerHTML=`<div class="onb${dir?' in-'+dir:''}" role="dialog" aria-modal="true" aria-label="Welcome to Outsideish"><button class="btn sm sec skip" id="obSkip">Skip</button><div class="art">${s.art}</div><div class="tx"><div class="dots">${[0,1,2].map(i=>`<button class="${i===step?'on':''}" data-od="${i}" aria-label="Step ${i+1} of 3"${i===step?' aria-current="step"':''}></button>`).join('')}</div><h1 tabindex="-1">${s.h}</h1><p>${s.p}</p><button class="btn pri wide" id="obNext">${step===0?'Show me around':'Next'}</button></div></div>`;
    $('#obNext').onclick=()=>onboarding(step+1,undefined,'r');$('#obSkip').onclick=finishOnb;$$('[data-od]',o).forEach(b=>b.onclick=()=>{const n=+b.dataset.od;if(n!==step)onboarding(n,undefined,n>step?'r':'l')});swipeOnb(o,step);$('.onb h1').focus()}
  else{o.innerHTML=`<div role="dialog" aria-modal="true" aria-label="Who's heading out?" style="position:absolute;inset:0;z-index:90" class="${dir?'in-'+dir:''}">${nameHTML(true)}</div>`;wireName($('#over'),finishOnb);$('#nmSkip').onclick=finishOnb;swipeOnb(o,2);if(!dir)$('#nmI').focus()}}
function swipeOnb(o,step){let s=null;o.onpointerdown=e=>{if(e.target.closest('input,textarea'))return;s={x:e.clientX,y:e.clientY}};o.onpointerup=e=>{if(!s)return;const dx=e.clientX-s.x,dy=e.clientY-s.y;s=null;if(Math.abs(dx)<50||Math.abs(dx)<Math.abs(dy)*1.3)return;if(dx<0&&step<2)onboarding(step+1,undefined,'r');else if(dx>0&&step>0)onboarding(step-1,undefined,'l')};o.onpointercancel=()=>s=null}
function finishOnb(){S.onboarded=true;if(!persist())toast('Could not save on this phone, so you may see the welcome again.',true);const o=$('#over');o.innerHTML='';o.onpointerdown=o.onpointerup=o.onpointercancel=null;const t=ONB_THEN;ONB_THEN=null;if(t)t();else render(false)}

/* ---------- desktop message ---------- */
function desktop(show){const d=$('#desk');d.hidden=!show;if(!show){d.innerHTML='';return}
  const url=SITE+(location.hash&&location.hash.startsWith('#r-')?location.hash:'');const short=url.replace(/^https:\/\//,'').replace(/\/$/,'');
  const mood=['chill','hungry','party'].map(k=>`<span class="dkm" style="background:${MOODBG[k]}">${ic(k,22)}<b>${MD[k].name}</b></span>`).join('');
  d.innerHTML=`${window.OSX_PROD?'':`<button class="btn sec dkback" id="dkB">${ic('back',20)}Back to the phone preview</button>`}<div class="dk2">
  <header class="dkh"><span class="dklogo"><svg viewBox="0 0 512 512" aria-hidden="true"><rect width="512" height="512" rx="120" fill="#B8462F"/><path d="M256 96a120 120 0 0 1 120 120c0 84-120 200-120 200S136 300 136 216A120 120 0 0 1 256 96z" fill="#fff"/><circle cx="256" cy="214" r="46" fill="#F2A93B"/></svg>Outsideish</span><span class="dkpill">${ic('heart',16)}Made for your phone</span></header>
  <main class="dkmain"><div class="dktx"><span class="dkeb">Lagos is bigger than your usual three spots</span><h1>Outsideish happens outside. Your laptop is very much <em>inside.</em></h1><p>We built this for the phone in your pocket, the one that comes with you to the bukas, the galleries and the beach. Open it there and let's go.</p>
    <div class="dkqr"><div class="code" id="qrc" role="img" aria-label="QR code that opens ${esc(short)}"></div><div><b>Scan with your phone</b><span>Point your camera at the code and tap the link.</span><div class="dklink"><span>${esc(short)}</span><button class="btn sm sec" id="cpL">${ic('link',16)}Copy</button></div></div></div></div>
    <div class="dkvis" aria-hidden="true"><div class="dkph"><div class="dkscr"><small>Hey you</small><h4>Where are we going today?</h4><div class="dkban"><span>${ic('alert',18)}</span><div><i>Heads-up</i><b>Detty December Fest</b></div></div><div class="dkmoods">${mood}</div><div class="dkduo"><span class="s">Surprise me</span><span class="m">Make a plan</span></div><div class="dkcard"><span class="th">${outingArt({id:'dk1',scene:'lagoon'})}</span><div><b>Lunch, a browse and the lagoon</b><small>3 stops · ₦3k to ₦18k</small></div></div></div></div>
    <div class="dkrc"><b>Outsideish</b><span>A full Yaba day</span><hr><p><i>1</i>CcHUB<em>Free</em></p><p><i>2</i>Amala Hajia<em>₦3k</em></p><p><i>3</i>Unilag books<em>₦5k</em></p><p><i>4</i>Lagoon Front<em>Free</em></p><hr><p><b>Est. total</b><b>₦3k to ₦18k</b></p><div class="dkst">${ic('heart',14)}Loved it</div></div></div></main>
  <div class="dkstreet" aria-hidden="true">${SCN.street()}</div></div>`;
  if($('#dkB'))$('#dkB').onclick=()=>desktop(false);
  try{const q=qrcode(0,'M');q.addData(url);q.make();$('#qrc').innerHTML=q.createSvgTag({cellSize:4,margin:0,scalable:true})}catch(e){$('#qrc').innerHTML='<span style="font-size:13px;color:var(--mut);padding:8px;text-align:center">QR code unavailable. Copy the link instead.</span>'}
  $('#cpL').onclick=async()=>{try{await navigator.clipboard.writeText(url);$('#cpL').innerHTML=ic('check',16)+'Copied'}catch(e){const s=$('.dklink span');const rg=document.createRange();rg.selectNodeContents(s);const se=getSelection();se.removeAllRanges();se.addRange(rg);toast('Copying is blocked here. The link is selected, so copy it yourself.',true)}}}

/* ---------- prototype panel + clock ---------- */
$('#pDesk').onclick=()=>desktop(true);
$('#pRestart').onclick=()=>{leaveShared();closeAll();try{localStorage.removeItem(KEY);localStorage.removeItem(KEY+'.pic')}catch(e){}S=fresh();PIC=null;mapFilter.clear();if(MAP)applyFilter();goTab('discover');onboarding(0,null)};
$('#pShare').onclick=()=>{const code=shareCode(planFromOuting(OUTINGS.find(o=>o.id==='o-sunset')));openShared(code)};
const bleedQ=matchMedia('(max-width:560px), (pointer:coarse) and (max-width:900px)');
const PROD=!!window.OSX_PROD;
function fit(){document.body.classList.toggle('bleed',bleedQ.matches);if(PROD){document.body.classList.add('prod');const dk=!bleedQ.matches;if(dk!==!$('#desk').hidden)desktop(dk);return}if(bleedQ.matches)return;const box=$('#phoneBox');const wrapW=$('.wrap').clientWidth-40;const s=Math.min(1,wrapW/414,Math.max(.62,(innerHeight-40)/868));$('#phone').style.transform=`scale(${s})`;box.style.width=414*s+'px';box.style.height=868*s+'px'}
addEventListener('resize',()=>{fit();if(MAP)MAP.apply()});fit();
addEventListener('hashchange',()=>{const h=location.hash.slice(1);if(h.startsWith('r-'))openShared(h)});
$('#pOnb').onclick=()=>{goTab('discover');onboarding(0)};
const tick=()=>{const d=new Date();$('#clock').textContent=`${d.getHours()%12||12}:${pad(d.getMinutes())}`};tick();setInterval(tick,15000);

/* ---------- boot ---------- */
render(false);
{const h=location.hash.slice(1);if(h.startsWith('r-'))openShared(h);else if(!S.onboarded)onboarding(0)}
if(PROD&&'serviceWorker' in navigator){const had=!!navigator.serviceWorker.controller;let done=false;navigator.serviceWorker.addEventListener('controllerchange',()=>{if(had&&!done){done=true;location.reload()}});addEventListener('load',()=>navigator.serviceWorker.register('/sw.js').catch(()=>{}))}
/* pull down to refresh: a danfo drives past, then the app reloads (new deploys come with it) */
(()=>{const ptr=document.createElement('div');ptr.id='ptr';ptr.setAttribute('aria-hidden','true');ptr.innerHTML=`<div class="ptrroad"></div><svg class="ptrbus" viewBox="0 0 44 26"><rect x="3" y="4" width="38" height="16" rx="5" fill="#F5B700"/><rect x="3" y="12" width="38" height="3" fill="#2A1C16"/><rect x="7" y="7" width="6" height="4" rx="1" fill="#BFE3EA"/><rect x="15" y="7" width="6" height="4" rx="1" fill="#BFE3EA"/><rect x="23" y="7" width="6" height="4" rx="1" fill="#BFE3EA"/><rect x="32" y="6" width="7" height="6" rx="1.5" fill="#BFE3EA"/><rect x="8" y="1" width="16" height="3" rx="1" fill="#B8462F"/><circle cx="12" cy="20" r="3.6" fill="#2A1C16"/><circle cx="33" cy="20" r="3.6" fill="#2A1C16"/></svg><span class="ptrtx">Pull to refresh</span>`;$('#app').appendChild(ptr);
  let y0=null,pull=0,busy=false;const MAX=86,GO=64;
  const sc=e=>{const s=e.target.closest('#tabs > section, #tabs > div, .layer > *');return s};
  document.addEventListener('touchstart',e=>{if(busy||$('#over').innerHTML||document.body.classList.contains('navless'))return;const s=e.target.closest('#tabs .tab, #tabs > *');if(!s||s.scrollTop>0||R0.stack.length||R0.tab==='explore'){y0=null;return}y0=e.touches[0].clientY;pull=0},{passive:true});
  document.addEventListener('touchmove',e=>{if(y0===null||busy)return;const dy=e.touches[0].clientY-y0;if(dy<=0){pull=0;ptr.style.height='0px';$('#tabs').style.transform='';return}pull=Math.min(MAX,dy*.5);ptr.style.height=pull+'px';$('#tabs').style.transform=`translateY(${pull}px)`;ptr.classList.toggle('ready',pull>=GO);$('.ptrtx',ptr).textContent=pull>=GO?'Let go to refresh':'Pull to refresh';$('.ptrbus',ptr).style.left=(8+pull/MAX*30)+'%'},{passive:true});
  document.addEventListener('touchend',()=>{if(y0===null||busy)return;y0=null;if(pull<GO){ptr.style.height='0px';$('#tabs').style.transition='transform .25s';$('#tabs').style.transform='';setTimeout(()=>$('#tabs').style.transition='',300);return}busy=true;ptr.classList.add('go');$('.ptrtx',ptr).textContent='Checking for updates...';
    const done=()=>{if(PROD)location.reload();else{ptr.classList.remove('go','ready');ptr.style.height='0px';$('#tabs').style.transition='transform .25s';$('#tabs').style.transform='';setTimeout(()=>$('#tabs').style.transition='',300);busy=false;render(false);toast('You have the newest version.')}};
    const up=(PROD&&navigator.serviceWorker)?navigator.serviceWorker.getRegistration().then(r=>r&&r.update()).catch(()=>{}):Promise.resolve();Promise.all([up,new Promise(r=>setTimeout(r,1100))]).then(done)});
})();
/* Events feed: /api/events on the live site (the key stays on the server). Saved on the phone for offline use. */
const EVKEY=KEY+'.events';
const normT=s=>String(s||'').toLowerCase().replace(/[^a-z0-9]+/g,' ').trim();
function addEvents(list){let n=0;(list||[]).forEach(e=>{if(!e||!e.id||!e.name||!/^\d{4}-\d{2}-\d{2}$/.test(e.start||'')||EV[e.id]||e.end<TODAY)return;const k=normT(e.name);
  if(EVENTS.some(x=>{const xk=normT(x.name);return xk===k||(x.start<=e.end&&x.end>=e.start&&(xk.includes(k)||k.includes(xk)))}))return;
  if(!MOODS.some(m=>(e.moods||[]).includes(m.id)))e.moods=['social'];EVENTS.push(e);EV[e.id]=e;n++});return n}
function refreshAfterEvents(){if(!R0.stack.length&&R0.tab==='discover'&&!$('#over').innerHTML)renderDiscover();else if(R0.stack.length&&R0.stack[R0.stack.length-1].kind==='all'&&!$('#over').innerHTML)render(false)}
(()=>{try{const c=JSON.parse(localStorage.getItem(EVKEY)||'null');if(c&&c.events&&Date.now()-c.at<7*864e5&&addEvents(c.events))refreshAfterEvents()}catch(e){}
  if(!PROD||!window.fetch)return;
  fetch('/api/events',{headers:{accept:'application/json'}}).then(r=>r.ok?r.json():null).then(d=>{if(!d||!Array.isArray(d.events))return;try{localStorage.setItem(EVKEY,JSON.stringify({at:Date.now(),events:d.events}))}catch(e){}if(addEvents(d.events))refreshAfterEvents()}).catch(()=>{})})();
/* Open places directory and day suggestions, through /api/places and /api/suggest on the live site. */
const DIRC={};
function dirSearch(q,box){if(!PROD||!box)return;const show=d=>{if(!box.isConnected||!d||!d.places||!d.places.length)return;box.innerHTML=`<div class="grp dirg"><h3>More places around town</h3><p class="dirnote">${ic('info',18)}<span>Fresh spots around town. Times change, so check before you head out.</span></p><ul class="links">${d.places.slice(0,8).map((p,i)=>`<li><button class="dirrow" data-dir="${i}">${ic('pin',22)}<span><b>${esc(p.name)}</b><small>${esc([p.category,p.address||p.area].filter(Boolean).join(' · '))}</small></span>${ic('next',14)}</button></li>`).join('')}</ul></div>`;$$('[data-dir]',box).forEach(b=>b.onclick=()=>openDir(d.places[+b.dataset.dir],d.attribution))};
  if(DIRC[q])return show(DIRC[q]);fetch('/api/places?q='+encodeURIComponent(q)+'&limit=8').then(r=>r.ok?r.json():null).then(d=>{if(d){DIRC[q]=d;show(d)}}).catch(()=>{})}
function dirPlan(names,title){return {id:uid(),base:null,name:title,scene:'city',moods:[],stops:names.slice(0,4).map(n=>({custom:n})),created:Date.now()}}
function openDir(p,attr){const rows=[p.hours&&`<li><span class="lk">${ic('clock',22)}<span>${esc(p.hours)}<small>Opening hours, as listed</small></span></span></li>`,
    p.phone&&`<li><a href="tel:${esc(p.phone.replace(/\s/g,''))}">${ic('info',22)}<span>${esc(p.phone)}<small>Call</small></span>${ic('next',14)}</a></li>`,
    p.website&&`<li><a href="${esc(p.website)}" target="_blank" rel="noopener">${ic('link',22)}<span>Website<small>${esc(p.website.replace(/^https?:\/\//,'').replace(/\/$/,''))}</small></span>${ic('next',14)}</a></li>`,
    p.maps&&`<li><a href="${esc(p.maps)}" target="_blank" rel="noopener">${ic('map',22)}<span>Open in Google Maps<small>Directions from where you are</small></span>${ic('next',14)}</a></li>`].filter(Boolean).join('');
  const sh=sheet(`<div class="pimg">${outingArt({id:p.id||p.name,scene:'city'})}</div>${p.category?`<span class="tag t">${esc(p.category)}</span>`:''}<h2 style="margin-top:8px;padding-right:50px">${esc(p.name)}</h2>${p.address||p.area?`<div class="sub">${ic('pin',18)}${esc([p.address,p.area].filter(Boolean).join(', '))}</div>`:''}
    <button class="btn pri wide" id="dirPl" style="margin-top:16px">${ic('receipt',22)}Plan a trip here</button>
    <p class="note" style="margin-top:14px">${ic('info',20)}<span>A fresh find. Opening times can change, so give them a call or check before you head out.</span></p>
    ${rows?`<div class="grp"><h3>Details</h3><ul class="links">${rows}</ul></div>`:''}`,{label:p.name});
  $('#dirPl',sh).onclick=()=>{closeAll();go('receipt',{plan:dirPlan([p.name],`Out to ${p.name}`),mode:'draft',fresh:true})}}
function loadFresh(box){if(!PROD||!box)return;const b=BUDGETS.find(x=>x.id===S.prefs.budget);const qs=`day=${TODAY}${b&&b.max<1e9?'&budget='+b.max:''}`;
  fetch('/api/suggest?'+qs).then(r=>r.ok?r.json():null).then(d=>{if(!d||!box.isConnected||(!(d.events||[]).length&&!(d.groups||[]).length))return;
    const pick=[...(d.events||[]).slice(0,1).map(e=>e.name),...(d.groups||[]).slice(0,3).map(g=>g.places[0].name)];
    box.innerHTML=`<div class="fresh"><h2>Fresh ideas for today</h2><p>What's on today, plus fresh spots around town.</p>
    ${(d.events||[]).length?`<h3>Happening</h3><ul class="links">${d.events.slice(0,5).map(e=>`<li>${e.url?`<a href="${esc(e.url)}" target="_blank" rel="noopener">`:'<span class="lk">'}${ic('party',22)}<span><b>${esc(e.name)}</b><small>${esc([e.when,e.where,e.price].filter(Boolean).join(' · '))}</small></span>${e.url?ic('next',14)+'</a>':'</span>'}</li>`).join('')}</ul>`:''}
    ${(d.groups||[]).map((g,gi)=>`<h3>${esc(g.category)}</h3><div class="ochips">${g.places.map((p,pi)=>`<button class="och noic" data-fg="${gi}" data-fp="${pi}">${esc(p.name)}</button>`).join('')}</div>`).join('')}
    ${pick.length>1?`<button class="btn sec wide" id="freshPlan" style="margin-top:16px">${ic('receipt',22)}Make a plan from these</button>`:''}</div>`;
    $$('[data-fg]',box).forEach(x=>x.onclick=()=>{const g=d.groups[+x.dataset.fg];openDir({...g.places[+x.dataset.fp],category:g.category},d.attribution)});
    const fp=$('#freshPlan',box);if(fp)fp.onclick=()=>go('receipt',{plan:dirPlan(pick,'Fresh ideas for today'),mode:'draft',fresh:true})}).catch(()=>{})}
/* Directory places across the app: /api/catalog on the live site. Marked "Not checked yet" wherever they show. */
const CATKEY=KEY+'.catalog';
const HOODGEO={ikeja:[6.6018,3.3515],gbagada:[6.5531,3.3906],yaba:[6.5095,3.3711],surulere:[6.4969,3.3536],lagosisland:[6.4541,3.3947],ikoyi:[6.4520,3.4350],vi:[6.4281,3.4219],lekki:[6.4474,3.4723]};
function hoodFrames(){const F={};Object.keys(HOODGEO).forEach(h=>{const ps=PLACES.filter(p=>p.hood===h&&p.map&&!p.dir&&p.cat!=='beach');if(!ps.length)return;const cx=ps.reduce((s,p)=>s+p.map.x,0)/ps.length,cy=ps.reduce((s,p)=>s+p.map.y,0)/ps.length;
  const r=Math.max(140,Math.min(320,Math.max(...ps.map(p=>Math.hypot(p.map.x-cx,p.map.y-cy)))+60));F[h]={cx,cy,r}});return F}
function dirPlace(d,F){if(!d||!d.id||PL[d.id]||!HD[d.hood]||!CATS[d.cat])return null;const dn=normT(d.name).replace(/\b(lagos|the|restaurant|lounge|museum|park)\b/g,'').trim();if(dn.length>2&&PLACES.some(q=>{const qn=normT(q.name).replace(/\b(lagos|the|restaurant|lounge|museum|park)\b/g,'').trim();return qn.length>2&&(qn.includes(dn)||dn.includes(qn))}))return null;const g=HOODGEO[d.hood],f=F[d.hood];
  let map=null;if(f&&g){const kx=(d.lon-g[1])*111*Math.cos(g[0]*Math.PI/180),ky=(g[0]-d.lat)*111;let x=f.cx+kx*f.r/2.5,y=f.cy+ky*f.r/2.5;const dd=Math.hypot(x-f.cx,y-f.cy);if(dd>f.r){x=f.cx+(x-f.cx)*f.r/dd;y=f.cy+(y-f.cy)*f.r/dd}
    for(let k=0;k<12&&PLACES.some(p=>p.map&&Math.hypot(p.map.x-x,p.map.y-y)<46);k++){x+=Math.cos(k*2.4)*30;y+=Math.sin(k*2.4)*30}map={x:Math.round(x),y:Math.round(y)}}
  return {id:d.id,dir:true,name:d.name,hood:d.hood,area:d.address||HD[d.hood].name,cat:d.cat,moods:(d.moods||['social']).filter(m=>MD[m]),ints:[],
    what:`${d.category||CATS[d.cat]} in ${HD[d.hood].name}.`,on:d.hours?`Opening hours, as listed: ${d.hours}.`:'Opening hours aren\'t listed.',
    spend:null,time:d.time||[60,120],know:`A fresh find${d.phone?`. Phone: ${d.phone}`:''}. Opening times can change, so give them a call or check before you head out.`,
    web:d.website?{t:d.website.replace(/^https?:\/\//,'').replace(/\/$/,''),u:d.website}:null,src:[],maps:d.maps,checked:d.checked,map}}
function dirOutings(){const out=[];const side=h=>HD[h].side;
  const near=(h,cats,excl)=>{const same=PLACES.filter(p=>!p.dir&&p.spend&&cats.includes(p.cat)&&!excl.includes(p.id));return same.filter(p=>p.hood===h)[0]||same.filter(p=>side(p.hood)===side(h))[0]||null};
  Object.keys(HOODGEO).forEach(h=>{const ds=PLACES.filter(p=>p.dir&&p.hood===h&&p.map);if(!ds.length)return;
    const dayFind=ds.find(p=>['art','outdoors','shopping','books','beach'].includes(p.cat));
    if(dayFind){const food=near(h,['food'],[]),extra=near(h,['art','outdoors','books','shopping','music'],food?[food.id]:[]);
      if(food&&extra)out.push({id:'dirday-'+h,dir:true,name:`${HD[h].name}, with a new find`,hood:h,moods:[...new Set([...dayFind.moods,...food.moods])].slice(0,3),ints:[],scene:dayFind.cat==='outdoors'?'park':dayFind.cat==='art'?'museum':dayFind.cat==='beach'?'boat':'city',
        why:`${extra.name}, then ${dayFind.name}, a ${dayFind.what.split(' in ')[0].toLowerCase()} we just found, and food at ${food.name}.`,stops:[extra.id,dayFind.id,food.id]})}
    const barFind=ds.find(p=>p.cat==='music')||ds.find(p=>['food','fine'].includes(p.cat));
    if(barFind){const dinner=near(h,['food','fine'],[]),start=near(h,['art','outdoors','books','music','shopping'],dinner?[dinner.id]:[]);
      if(dinner&&start)out.push({id:'dirnight-'+h,dir:true,name:`${HD[h].name} after dark`,hood:h,moods:['party','date','social'],ints:['music'],scene:'dj',
        why:`Start at ${start.name}, dinner at ${dinner.name}, then end the night at ${barFind.name}, a new find.`,stops:[start.id,dinner.id,barFind.id]})}});return out}
function addCatalog(list){const F=hoodFrames();let n=0;(list||[]).forEach(d=>{const p=dirPlace(d,F);if(p){PLACES.push(p);PL[p.id]=p;n++}});
  if(n){dirOutings().forEach(o=>{if(!OUTINGS.find(x=>x.id===o.id))OUTINGS.push(o)});if(MAP)addDirPins()}return n}
function addDirPins(){const w=$('#world');if(!w)return;PLACES.filter(p=>p.dir&&p.map&&!$(`[data-pin="${p.id}"]`,w)).forEach(p=>{const b=document.createElement('button');b.className='pinb dirpin';b.dataset.pin=p.id;b.style.left=p.map.x+'px';b.style.top=p.map.y+'px';b.setAttribute('aria-pressed','false');b.setAttribute('aria-label',`${p.name}, ${CATS[p.cat]}, not checked yet`);b.innerHTML=`${pinSVG(p)}<span class="nm">${esc(p.name)}</span>`;b.addEventListener('click',e=>{if(Date.now()-(MAP.tapAt||0)<700)return;openPlace(p.id,{from:'map'})});w.appendChild(b)});applyFilter()}
(()=>{try{const c=JSON.parse(localStorage.getItem(CATKEY)||'null');if(c&&c.places&&Date.now()-c.at<14*864e5&&addCatalog(c.places))refreshAfterEvents()}catch(e){}
  // The private prototype can't reach the live feed, so it carries a snapshot of the real directory instead.
  if(!PROD&&Array.isArray(window.OSX_CAT_SNAP)){const M={food:['hungry','social','broke'],fine:['date','soft','hungry'],music:['party','social','date'],art:['curious','date'],outdoors:['chill','broke','active'],beach:['chill','social','active'],books:['curious','chill'],shopping:['chill','social']},T={food:[45,90],fine:[90,150],music:[120,240],art:[45,120],outdoors:[45,120],beach:[120,300],books:[30,75],shopping:[60,150]};
    if(addCatalog(window.OSX_CAT_SNAP.map(([id,name,hood,cat,category,address,lat,lon,website,phone,hours])=>({id,name,hood,cat,category,address,lat,lon,website,phone,hours,moods:M[cat],time:T[cat],maps:`https://www.google.com/maps/search/?api=1&query=${lat},${lon}`,checked:null}))))refreshAfterEvents();return}
  if(!PROD||!window.fetch)return;fetch('/api/catalog').then(r=>r.ok?r.json():null).then(d=>{if(!d||!Array.isArray(d.places))return;try{localStorage.setItem(CATKEY,JSON.stringify({at:Date.now(),places:d.places}))}catch(e){}if(addCatalog(d.places))refreshAfterEvents()}).catch(()=>{})})();
