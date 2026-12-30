/* ---------- MAP: illustrated Lagos. North: Ikeja and Gbagada. Middle: Yaba, the lagoon and the island. South: Surulere and the harbour. Not to scale. ---------- */
const MAPW=2900, MAPH=3500, OY=1000, CORE_H=1800;
const WALLS=['#F4B48A','#F6E3C6','#E8C27A','#F3C4C0','#FFF1DE','#D9C3A5','#C9DCC8','#F7D6A8','#E9D6CF','#DCE6E1'];
function mapRoof(x,y,w,d,h,o,r){
  let g='';
  g+=P(`M${x+w} ${y+d}l${h*.55} ${-h*.25}V${y-h*.25+4}l-${h*.55} ${h*.25}z`,C.i,'opacity=".08"');
  g+=R(x,y+d-h,w,h,o.wall);
  g+=R(x+w*.8,y+d-h,w*.2,h,C.i,0,'opacity=".06"');
  if(h>13){const rows=Math.min(o.tall?7:3,Math.floor((h-6)/10)),cols=Math.max(1,Math.floor(w/13));for(let a=0;a<rows;a++)for(let b=0;b<cols;b++){const wx=x+4+b*(w-6)/cols,wy=y+d-h+5+a*10;if(wy+6>y+d-(o.shop?9:2))continue;g+=R(wx,wy,Math.max(3,(w-6)/cols-4),5,o.louvre?C.glass:'#6A584F',1)}}
  if(o.shop){const n=Math.max(2,Math.floor(w/8));for(let k=0;k<n;k++)g+=R(x+k*w/n,y+d-7,w/n,4,k%2?C.w:o.awn)}
  g+=R(x,y-h,w,d,o.roof,2);
  if(o.kind==='zinc'){g+=R(x,y-h,w,d/2,C.w,0,'opacity=".2"');g+=R(x,y-h+d/2-1,w,2,C.i,0,'opacity=".12"')}
  if(o.kind==='flat'){g+=R(x+3,y-h+3,w-6,d-6,C.w,1,'opacity=".25"');if(r()<.28){const tx=x+w*(.3+r()*.4),ty=y-h+d*(.3+r()*.35),tr=Math.min(4.5,d*.16);g+=O(tx,ty,tr,'#3A2E29')+O(tx,ty,tr*.55,'#5A4A42')}if(o.pool)g+=R(x+w*.15,y-h+d*.55,w*.38,d*.28,'#8FD0DA',2)}
  if(o.kind==='tile'){for(let k=3;k<d;k+=4)g+=R(x,y-h+k,w,1.2,C.i,0,'opacity=".08"')}
  return g;
}
function mapTree(x,y,s=1,col){return E(x+5*s,y+6*s,11*s,6*s,C.i,'opacity=".08"')+O(x,y,10*s,col||C.leaf)+O(x-3*s,y-3*s,5*s,C.leafL,'opacity=".6"')}
function mapPalm(x,y,s=1){let g=E(x+6*s,y+5*s,10*s,5*s,C.i,'opacity=".08"');for(let k=0;k<7;k++){const a=k*Math.PI*2/7;g+=P(`M${x} ${y}Q${x+Math.cos(a+.4)*8*s} ${y+Math.sin(a+.4)*8*s} ${x+Math.cos(a)*14*s} ${y+Math.sin(a)*14*s}Q${x+Math.cos(a-.3)*6*s} ${y+Math.sin(a-.3)*6*s} ${x} ${y}z`,k%2?C.leaf:C.leafD)}return g+O(x,y,2.4*s,C.brown)}
function mapUmbrella(x,y,c1,c2){let g=E(x+4,y+4,9,5,C.i,'opacity=".1"');for(let k=0;k<6;k++){const a=k*Math.PI/3,b=a+Math.PI/3;g+=P(`M${x} ${y}L${x+Math.cos(a)*9} ${y+Math.sin(a)*9}A9 9 0 0 1 ${x+Math.cos(b)*9} ${y+Math.sin(b)*9}z`,k%2?c1:c2)}return g+O(x,y,1.4,C.i)}
function mapPerson(x,y,c){return E(x,y+3,3.2,1.6,C.i,'opacity=".12"')+E(x,y,3,4,c)+O(x,y-4.5,2.3,'#6A4029')}
function mapDanfo(dir){if(dir==='v')return R(-9,-20,18,40,C.danfo,4)+R(-9,-6,18,4,C.i)+R(-9,4,18,3,C.i)+R(-7,-17,14,6,C.glass,2)+R(-5,8,10,8,'#3E2E27',1,'opacity=".4"');return R(-20,-9,40,18,C.danfo,4)+R(-6,-9,4,18,C.i)+R(4,-9,3,18,C.i)+R(11,-7,6,14,C.glass,2)+R(-16,-5,8,10,'#3E2E27',1,'opacity=".4"')}
function mapKeke(){return R(-6,-8,12,16,C.danfo,4)+R(-6,-1,12,3,C.leaf)+R(-4,-6,8,4,C.glass,1)}
const MAINLAND='M0 0H880C990 70 1160 90 1265 190C1310 420 1255 690 1292 900C1325 1180 1268 1480 1305 1800H0Z';
const ISLANDS={
  ikoyi:'M1985 770C2100 735 2330 730 2440 760C2470 860 2468 1060 2450 1180C2300 1205 2110 1205 1995 1195C1975 1060 1970 880 1985 770Z',
  vi:'M1960 1248C2120 1236 2380 1236 2500 1250C2530 1340 2535 1480 2520 1585H1955C1940 1470 1942 1340 1960 1248Z',
  lekki:'M2585 790C2700 760 2820 755 2900 760V1585H2565C2555 1400 2560 1100 2585 790Z',
  lagosIsland:'M1640 1330C1720 1290 1860 1290 1930 1320C1950 1420 1945 1520 1925 1585H1650C1620 1500 1620 1400 1640 1330Z'
};
const ROADS=[
  {n:'Ikorodu Road',pts:[[150,0],[205,1800]],w:46,major:true},
  {n:'Herbert Macaulay Way',pts:[[470,0],[470,1800]],w:40,major:true},
  {n:'University Road',pts:[[470,720],[960,720]],w:30,major:true},
  {n:'Ojuelegba-Itire Road',pts:[[40,1800],[470,1360]],w:32,major:true},
  {pts:[[178,300],[960,300]],w:18},{pts:[[180,520],[910,520]],w:18},{pts:[[186,890],[1140,890]],w:20},{pts:[[190,1110],[1150,1110]],w:20},
  {pts:[[470,1300],[1160,1300]],w:18},{pts:[[470,1520],[1170,1520]],w:18},{pts:[[320,0],[330,1450]],w:16},{pts:[[700,300],[700,1800]],w:20},{pts:[[900,720],[900,1800]],w:18},{pts:[[1080,890],[1080,1800]],w:16},
  {n:'Awolowo Road',pts:[[1985,950],[2450,925]],w:24,major:true},{pts:[[2120,760],[2125,1190]],w:14},{pts:[[2300,745],[2305,1190]],w:14},{pts:[[1990,1080],[2450,1070]],w:14},
  {n:'Ozumba Mbadiwe Avenue',pts:[[1960,1262],[2505,1268]],w:22,major:true},{n:'Akin Adesola Street',pts:[[2190,1262],[2195,1585]],w:18,major:true},{n:'Ahmadu Bello Way',pts:[[1958,1560],[2520,1560]],w:20,major:true},{pts:[[1960,1420],[2520,1420]],w:14},{pts:[[2060,1262],[2060,1585]],w:12},{pts:[[2360,1266],[2365,1585]],w:12},
  {n:'Admiralty Way',pts:[[2580,1000],[2900,985]],w:24,major:true},{n:'Lekki-Epe Expressway',pts:[[2565,1520],[2900,1515]],w:28,major:true},{pts:[[2700,770],[2705,1585]],w:14},{pts:[[2820,765],[2825,1585]],w:14},{pts:[[2570,1260],[2900,1255]],w:14},
  {pts:[[1650,1420],[1930,1420]],w:12},{pts:[[1780,1300],[1785,1585]],w:12}
];
const RESERVED=[[460,920,560,1010],[545,1015,640,1080],[180,1330,430,1500],[910,180,1260,720],[660,660,760,760],[850,725,920,780],[360,270,430,330],[230,1220,330,1290],[2000,1300,2090,1400],[2160,1380,2240,1440],[2250,1310,2330,1370],[2390,1460,2470,1530],[2690,1400,2780,1470],[2020,810,2100,880],[2200,900,2280,960]];
function buildCore(){
  const r=rng('yaba-map');let g='';
  g+=`<defs><linearGradient id="lag" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${C.water}"/><stop offset="1" stop-color="${C.waterD}"/></linearGradient><linearGradient id="ocn" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#6FB8C3"/><stop offset="1" stop-color="#4F9FAE"/></linearGradient></defs>`;
  g+=R(1600,1600,1300,200,'url(#ocn)');
  for(let k=0;k<120;k++){const x=1300+r()*1600,y=r()*CORE_H;g+=R(x,y,14+r()*26,2.4,C.w,1.2,'opacity=".4"')}
  for(let k=0;k<9;k++){const x=1350+r()*550,y=150+r()*1100;g+=`<g transform="translate(${x} ${y}) rotate(${r()*40-20})">${E(0,0,16,4,C.brownD)}${E(0,0,12,2.4,C.brown)}${O(-3,0,2.2,C.t)}</g>`}
  // beach + surf
  g+=R(1600,1585,1300,26,'#F2E2BF');for(let x=1610;x<2900;x+=32)g+=P(`M${x} 1622q8 -5 16 0t16 0`,'none','stroke="#fff" stroke-width="2.4" opacity=".8"');
  // land
  const lands=[MAINLAND,...Object.values(ISLANDS)];
  lands.forEach(d=>g+=P(d,'#E2D4BD','transform="translate(-6 6)"'));
  g+=P(MAINLAND,'#F3EADC','data-land="core"');Object.entries(ISLANDS).forEach(([k,d])=>g+=P(d,k==='lagosIsland'?'#EDE6DA':'#F3EADC','data-land="core"'));
  for(let k=0;k<40;k++){const x=r()*1250,y=r()*CORE_H;g+=E(x,y,60+r()*110,30+r()*55,pick(r,['#EFE3D0','#F6EFE2','#EDE6D3']),'opacity=".8"')}
  // Third Mainland Bridge, Link Bridge, Falomo
  g+=P('M1438 0V1250C1438 1330 1520 1370 1650 1380','none','stroke="#CFC5B6" stroke-width="44"')+P('M1438 0V1250C1438 1330 1520 1370 1650 1380','none','stroke="#EFE8DC" stroke-width="34"')+P('M1438 0V1250C1438 1330 1520 1370 1650 1380','none','stroke="#fff" stroke-width="2" stroke-dasharray="14 12"');
  for(let y=40;y<1240;y+=80)g+=R(1414,y,48,6,'#CFC5B6',2);
  g+=R(2440,955,150,26,'#EFE8DC')+R(2440,955,150,4,'#CFC5B6')+R(2440,977,150,4,'#CFC5B6');g+=R(2511,890,9,80,'#FBF7F0',2)+R(2511,890,9,9,C.t,2);for(let k=1;k<=5;k++)g+=P(`M2515 ${895+k*5}L${2515-k*14} 958M2515 ${895+k*5}L${2515+k*14} 958`,'none','stroke="#6E5D54" stroke-width="1" opacity=".55"');
  g+=R(2180,1190,30,62,'#EFE8DC');
  // campus + lagoon front
  g+=P('M915 190H1250C1285 400 1240 560 1268 720H915Z','#CFE3BF');
  g+=R(980,600,150,80,'#B9D6A4',6)+R(990,610,130,60,'#C8E0B4',4);
  for(let k=0;k<44;k++){const x=925+r()*320,y=200+r()*500;if(x>975&&x<1135&&y>590&&y<690)continue;if(Math.abs(x-1030)<50&&Math.abs(y-500)<40)continue;if(Math.abs(x-1080)<40&&Math.abs(y-330)<50)continue;g+=r()<.3?mapPalm(x,y,.9):mapTree(x,y,.8+r()*.5,pick(r,[C.leaf,C.leafD,'#6FAE63']))}
  g+=E(1218,430,42,60,'#BFDDAA');for(let k=0;k<4;k++)g+=R(1205+k*6,395+k*20,10,3,C.brown,1);
  // Ikoyi golf + VI park
  g+=E(2380,830,60,40,'#CFE3BF')+E(2780,880,70,40,'#CFE3BF');
  // roads
  const rp=pts=>pts.map((p,i)=>(i?'L':'M')+p[0]+' '+p[1]).join('');
  ROADS.forEach(rd=>g+=P(rp(rd.pts),'none',`stroke="${C.walk}" stroke-width="${rd.w+12}" stroke-linecap="round"`));
  ROADS.forEach(rd=>{g+=P(rp(rd.pts),'none',`stroke="${rd.major?'#E2D5C4':'#EBE1D3'}" stroke-width="${rd.w}" stroke-linecap="round"`);if(rd.major)g+=P(rp(rd.pts),'none','stroke="#fff" stroke-width="2" stroke-dasharray="14 12" opacity=".9"')});
  g+=R(392,0,16,CORE_H,'#D9CDBA');for(let y=0;y<CORE_H;y+=9)g+=R(390,y,20,3,C.brown,0,'opacity=".5"');
  g+=O(700,720,38,C.walk)+O(700,720,32,'#E2D5C4')+O(700,720,18,'#BFDDAA')+mapPalm(700,720,.9);
  [[470,700],[470,880],[470,1100],[2190,1262],[2190,1560]].forEach(([x,y])=>{for(let k=0;k<5;k++)g+=R(x-18+k*8,y-6,5,12,C.w,1,'opacity=".9"')});
  // building blocks: mainland
  const blocks=[[220,20,310,280,'m'],[345,20,380,280,'m'],[490,20,880,280,'m'],[220,320,310,505,'m'],[345,320,380,505,'m'],[490,320,890,505,'m'],[220,540,310,870,'m'],[345,540,380,870,'m'],[490,540,680,700,'m'],[720,540,900,700,'m'],[490,740,680,870,'m'],[720,740,880,870,'m'],[920,740,1140,870,'m'],[228,910,310,1090,'m'],[345,910,380,1090,'m'],[490,910,680,1090,'m'],[720,910,880,1090,'m'],[920,910,1060,1090,'m'],[1100,910,1250,1090,'m'],[240,1130,380,1300,'m'],[490,1130,680,1280,'m'],[720,1130,880,1280,'m'],[920,1130,1060,1280,'m'],[1100,1130,1260,1280,'m'],[490,1320,680,1500,'m'],[720,1320,880,1500,'m'],[920,1320,1060,1500,'m'],[1100,1320,1270,1500,'m'],[490,1540,680,1790,'m'],[720,1540,880,1790,'m'],[920,1540,1060,1790,'m'],[1100,1540,1290,1790,'m'],[300,1520,460,1790,'m'],[30,20,120,1750,'m'],
    [2000,780,2110,940,'k'],[2140,770,2290,940,'k'],[2315,770,2440,940,'k'],[2000,965,2110,1065,'k'],[2140,965,2290,1065,'k'],[2315,965,2440,1060,'k'],[2005,1090,2110,1185,'k'],[2140,1090,2290,1185,'k'],[2315,1090,2440,1175,'k'],
    [1970,1285,2050,1410,'v'],[2070,1285,2180,1410,'v'],[2205,1285,2350,1410,'v'],[2375,1285,2510,1410,'v'],[1970,1435,2050,1545,'v'],[2070,1435,2180,1545,'v'],[2205,1435,2350,1545,'v'],[2375,1435,2510,1545,'v'],
    [2590,790,2690,985,'e'],[2715,780,2810,975,'e'],[2835,780,2895,975,'e'],[2585,1015,2690,1245,'e'],[2715,1010,2810,1245,'e'],[2835,1010,2895,1245,'e'],[2580,1275,2690,1500,'e'],[2715,1270,2810,1500,'e'],[2835,1270,2895,1500,'e'],
    [1660,1340,1770,1410,'i'],[1795,1320,1920,1410,'i'],[1655,1435,1770,1575,'i'],[1795,1435,1920,1575,'i']];
  const items=[];const hit=(x,y,w,d)=>RESERVED.some(([a,b,c,e])=>x<c&&x+w>a&&y<e&&y+d>b);
  blocks.forEach(([x0,y0,x1,y1,t])=>{let y=y0+14;while(y<y1-18){let x=x0+4;const rowD=t==='v'?28+r()*20:24+r()*20;while(x<x1-14){const w=Math.min(x1-x-4,t==='v'?30+r()*40:28+r()*40),d=Math.min(rowD,y1-y-6);if(w<16||d<14){x+=w+8;continue}
        if(hit(x,y-30,w,d+30)){x+=w+8;continue}
        const treeP=t==='k'?.32:t==='e'?.2:.1;
        if(r()<treeP){items.push({y:y+d,s:r()<.4?mapPalm(x+w/2,y+d/2,.9):mapTree(x+w/2,y+d/2,.9+r()*.4)});x+=w+8;continue}
        let kind=pick(r,['flat','flat','zinc','tile','flat']),h=kind==='flat'?10+r()*30:8+r()*14,o={};
        if(t==='v'){kind='flat';h=r()<.35?40+r()*60:16+r()*24;o.louvre=r()<.6;o.tall=true}
        if(t==='k'||t==='e'){kind=r()<.55?'tile':'flat';h=10+r()*14;o.pool=r()<.3}
        const roof=kind==='zinc'?pick(r,[C.zinc,'#A9B7B5','#93A6A4']):kind==='tile'?pick(r,['#C8664A','#D27C55','#B9A08A','#9DB0AE']):pick(r,['#EFE6D8','#F5ECDD','#E7DCCB','#F2E2CC']);
        const wall=t==='v'&&o.louvre?pick(r,['#CFE5E8','#DDE9EA','#F6EEE3']):pick(r,WALLS);
        items.push({y:y+d,s:(t==='i'?'<g opacity=".55">':'')+mapRoof(x,y,w,d,h,{wall,roof,kind,shop:t!=='k'&&t!=='e'&&r()<.45,awn:pick(r,[C.t,C.teal,C.m,C.rose]),louvre:o.louvre??r()<.5,...o},r)+(t==='i'?'</g>':'')});
        x+=w+6+r()*6}y+=rowD+12}});
  const L=(y,s)=>items.push({y,s});
  L(1000,mapRoof(470,935,62,44,78,{wall:C.glass,roof:'#E3EEEE',kind:'flat',louvre:true,shop:true,awn:C.teal},r));
  L(1074,mapRoof(552,1036,64,34,15,{wall:'#FFFDF8',roof:'#F5F1EA',kind:'flat',shop:true,awn:C.t},r)+[0,1,2,3].map(k=>O(560+k*14,1080,3,pick(r,[C.t,C.teal,C.m]))).join(''));
  L(1488,mapRoof(190,1370,230,110,44,{wall:'#F6E3C6',roof:'#EADBC4',kind:'flat',shop:true,awn:C.t},r)+R(205,1336,200,8,'#DCCBB1',2));
  [[200,1500],[230,1505],[262,1498],[294,1506],[326,1500],[360,1505],[392,1498],[425,1490]].forEach(([x,y])=>L(y+10,mapUmbrella(x,y,pick(r,[C.t,C.teal,C.m,C.rose]),pick(r,[C.m,C.w,C.leaf]))));
  L(1290,[0,1,2].map(k=>P(`M${238+k*30} 1285l15-40 15 40z`,C.w)+P(`M${253+k*30} 1245l15 40h-15z`,'#E6DED2')).join(''));
  L(712,mapRoof(668,672,52,30,13,{wall:'#F7D6A8',roof:'#C8664A',kind:'tile',shop:true,awn:C.leaf},r));
  L(768,mapRoof(858,738,44,28,12,{wall:'#EE8A6B',roof:'#EFE6D8',kind:'flat',shop:true,awn:C.m},r));
  L(322,mapRoof(366,286,52,32,14,{wall:'#F3C4C0',roof:'#A9B7B5',kind:'zinc',shop:true,awn:C.t},r));
  L(522,mapRoof(1004,488,60,36,22,{wall:'#FFF1DE',roof:'#EFE6D8',kind:'flat',louvre:true},r));
  L(365,mapRoof(1060,300,40,40,120,{wall:'#F6EEE3',roof:'#E7DCCB',kind:'flat',louvre:true,tall:true},r));
  L(1395,mapRoof(2005,1340,80,50,34,{wall:'#FFF8EF',roof:'#EFE6D8',kind:'flat',shop:true,awn:C.t},r));
  L(1435,mapRoof(2165,1395,70,36,24,{wall:'#F6E3C6',roof:'#E7DCCB',kind:'flat'},r));
  L(1365,mapRoof(2255,1318,70,40,40,{wall:'#E9D6CF',roof:'#D9C3A5',kind:'flat',louvre:true},r)+mapPalm(2250,1360,.9)+mapPalm(2335,1362,.9));
  L(1525,mapRoof(2395,1475,70,46,30,{wall:'#F3D9C4',roof:'#C8664A',kind:'tile',shop:true,awn:C.i},r));
  L(1465,mapRoof(2695,1405,80,56,50,{wall:'#FFFDF8',roof:'#F1ECE4',kind:'flat',louvre:true,tall:true},r));
  L(870,mapRoof(2025,820,70,46,18,{wall:'#F6E3C6',roof:'#B9A08A',kind:'tile'},r)+mapTree(2105,850,1));
  L(955,mapRoof(2205,912,70,38,16,{wall:'#F6E3C6',roof:'#EFE6D8',kind:'flat',shop:true,awn:C.i},r));
  for(let k=0;k<12;k++)L(1600,mapUmbrella(2380+k*30,1598,pick(r,[C.t,C.teal,C.m,C.rose]),C.w));
  for(let k=0;k<140;k++){const rd=pick(r,ROADS.filter(q=>q.major));const [a,b]=rd.pts;const t=r();const x=a[0]+(b[0]-a[0])*t,y=a[1]+(b[1]-a[1])*t;const side=(r()<.5?-1:1)*(rd.w/2+4);const dx=b[1]-a[1],dy=-(b[0]-a[0]);const LL=Math.hypot(dx,dy)||1;
    const px=x+dx/LL*side,py=y+dy/LL*side;if(px>1290&&px<1960)continue;items.push({y:py,s:r()<.25?mapUmbrella(px,py,pick(r,[C.t,C.teal,C.m,C.rose]),pick(r,[C.w,C.m])):mapPerson(px,py,pick(r,[C.t,C.m,C.teal,C.rose,C.plum,C.w]))})}
  items.sort((a,b)=>a.y-b.y).forEach(it=>g+=it.s);
  [[470,1180],[470,620],[150,820],[700,1000],[2600,1000],[2200,1300]].forEach(([x,y])=>g+=`<g transform="translate(${x+14} ${y})">${mapKeke()}</g>`);
  g+=`<g class="drive dv1" style="--x:463px;--y0:-60px;--y1:1860px">${mapDanfo('v')}</g><g class="drive dv2" style="--x:177px;--y0:-60px;--y1:1860px">${mapDanfo('v')}</g><g class="drive dh1" style="--y:714px;--x0:440px;--x1:1000px">${mapDanfo('h')}</g><g class="drive dh2" style="--y:1262px;--x0:1960px;--x1:2510px">${mapDanfo('h')}</g><g class="drive dh3" style="--y:995px;--x0:2580px;--x1:2900px">${mapDanfo('h')}</g>`;
  const lab=(x,y,t,sz=26,rot=0,op=.55)=>`<text x="${x}" y="${y}" text-anchor="middle" font-size="${sz}" font-weight="800" fill="${C.i}" opacity="${op}" style="font-family:var(--head)" ${rot?`transform="rotate(${rot} ${x} ${y})"`:''} paint-order="stroke" stroke="#F3EADC" stroke-width="7" stroke-linejoin="round">${t}</text>`;
  g+=lab(590,1190,'Sabo',34)+lab(1080,262,'Akoka',34)+lab(590,620,'Onike',26)+lab(560,180,'Abule Ijesha',26)+lab(300,1570,'Tejuosho',26)+lab(760,840,'Yaba',46,0,.4);
  g+=lab(2210,1015,'Ikoyi',46,0,.45)+lab(2240,1478,'Victoria Island',38,0,.45)+lab(2745,1130,'Lekki Phase 1',36,0,.45)+lab(1785,1500,'Lagos Island',28,0,.35)+lab(1700,620,'Lagos Lagoon',40,0,.4)+lab(2250,1700,'Atlantic Ocean',36,0,.45);
  g+=lab(480,1660,'Herbert Macaulay Way',18,-90,.6)+lab(168,560,'Ikorodu Road',18,-88,.6)+lab(820,714,'University Road',17,0,.6)+lab(190,1690,'Ojuelegba-Itire Road',16,-41,.6)+lab(1437,800,'Third Mainland Bridge',18,-90,.6)+lab(1250,300,'Lagoon Front',16,0,.6)+lab(2215,944,'Awolowo Road',17,-3,.6)+lab(2330,1258,'Ozumba Mbadiwe Avenue',15,0,.6)+lab(2187,1500,'Akin Adesola Street',14,-90,.6)+lab(2080,1556,'Ahmadu Bello Way',15,0,.6)+lab(2515,1010,'Link Bridge',15,0,.65)+lab(2800,994,'Admiralty Way',16,-2,.6)+lab(2760,1512,'Lekki-Epe Expressway',16,0,.6);
  return g;
}

/* shared block filler for the north and south strips */
function fillBlocks(blocks,r,reserved,items){const hit=(x,y,w,d)=>reserved.some(([a,b,c,e])=>x<c&&x+w>a&&y<e&&y+d>b);
  blocks.forEach(([x0,y0,x1,y1,t])=>{let y=y0+14;while(y<y1-18){let x=x0+4;const rowD=24+r()*20;while(x<x1-14){const w=Math.min(x1-x-4,28+r()*40),d=Math.min(rowD,y1-y-6);if(w<16||d<14){x+=w+8;continue}
    if(hit(x,y-30,w,d+30)){x+=w+8;continue}
    if(r()<(t==='k'?.3:.1)){items.push({y:y+d,s:r()<.4?mapPalm(x+w/2,y+d/2,.9):mapTree(x+w/2,y+d/2,.9+r()*.4)});x+=w+8;continue}
    let kind=pick(r,['flat','flat','zinc','tile','flat']),h=kind==='flat'?10+r()*30:8+r()*14,o={};
    if(t==='k'){kind=r()<.55?'tile':'flat';h=10+r()*14;o.pool=r()<.2}
    const roof=kind==='zinc'?pick(r,[C.zinc,'#A9B7B5','#93A6A4']):kind==='tile'?pick(r,['#C8664A','#D27C55','#B9A08A','#9DB0AE']):pick(r,['#EFE6D8','#F5ECDD','#E7DCCB','#F2E2CC']);
    items.push({y:y+d,s:mapRoof(x,y,w,d,h,{wall:pick(r,WALLS),roof,kind,shop:t!=='k'&&r()<.45,awn:pick(r,[C.t,C.teal,C.m,C.rose]),louvre:r()<.5,...o},r)});
    x+=w+6+r()*6}y+=rowD+12}})}
function drawRoads(list){const rp=pts=>pts.map((p,i)=>(i?'L':'M')+p[0]+' '+p[1]).join('');let g='';
  list.forEach(rd=>g+=P(rp(rd.pts),'none',`stroke="${C.walk}" stroke-width="${rd.w+12}" stroke-linecap="round" stroke-linejoin="round"`));
  list.forEach(rd=>{g+=P(rp(rd.pts),'none',`stroke="${rd.major?'#E2D5C4':'#EBE1D3'}" stroke-width="${rd.w}" stroke-linecap="round" stroke-linejoin="round"`);if(rd.major)g+=P(rp(rd.pts),'none','stroke="#fff" stroke-width="2" stroke-dasharray="14 12" stroke-linejoin="round" opacity=".9"')});return g}
function roadLife(list,r,items,n){const maj=list.filter(q=>q.major);for(let k=0;k<n;k++){const rd=pick(r,maj);const s=Math.floor(r()*(rd.pts.length-1));const [a,b]=[rd.pts[s],rd.pts[s+1]];const t=r();const x=a[0]+(b[0]-a[0])*t,y=a[1]+(b[1]-a[1])*t;const side=(r()<.5?-1:1)*(rd.w/2+4);const dx=b[1]-a[1],dy=-(b[0]-a[0]);const L=Math.hypot(dx,dy)||1;
  items.push({y:y+dy/L*side,s:r()<.25?mapUmbrella(x+dx/L*side,y+dy/L*side,pick(r,[C.t,C.teal,C.m,C.rose]),pick(r,[C.w,C.m])):mapPerson(x+dx/L*side,y+dy/L*side,pick(r,[C.t,C.m,C.teal,C.rose,C.plum,C.w]))})}}
const lab2=(x,y,t,sz=26,rot=0,op=.55)=>`<text x="${x}" y="${y}" text-anchor="middle" font-size="${sz}" font-weight="800" fill="${C.i}" opacity="${op}" style="font-family:var(--head)" ${rot?`transform="rotate(${rot} ${x} ${y})"`:''} paint-order="stroke" stroke="#F3EADC" stroke-width="7" stroke-linejoin="round">${t}</text>`;
function park(x0,y0,x1,y1,r){let g=R(x0,y0,x1-x0,y1-y0,'#CFE3BF',14)+R(x0+8,y0+8,x1-x0-16,y1-y0-16,'#C3DDB0',10);const cx=(x0+x1)/2,cy=(y0+y1)/2;
  g+=P(`M${x0+10} ${cy}H${x1-10}M${cx} ${y0+10}V${y1-10}`,'none','stroke="#EFE6D3" stroke-width="10" stroke-linecap="round"')+O(cx,cy,16,'#EFE6D3')+O(cx,cy,9,'#8FD0DA');
  for(let k=0;k<14;k++){const x=x0+16+r()*(x1-x0-32),y=y0+16+r()*(y1-y0-32);if(Math.abs(x-cx)<16||Math.abs(y-cy)<16)continue;g+=r()<.3?mapPalm(x,y,.8):mapTree(x,y,.8+r()*.4,pick(r,[C.leaf,C.leafD,'#6FAE63']))}
  for(let k=0;k<3;k++)g+=mapPerson(cx-40+k*34,cy+(k%2?-22:24),pick(r,[C.t,C.m,C.teal]));return g}
const NLAND='M0 0H1500C1520 250 1500 450 1470 600C1400 800 1000 960 880 1000H0Z';
function buildNorth(){const r=rng('ikeja-map');let g='';const items=[];
  g+=P(NLAND,'#E2D4BD','transform="translate(-6 6)"')+P(NLAND,'#F3EADC','data-land="north"');
  for(let k=0;k<22;k++){const x=r()*1300,y=r()*900;g+=E(x,y,60+r()*110,30+r()*55,pick(r,['#EFE3D0','#F6EFE2','#EDE6D3']),'opacity=".8"')}
  // Third Mainland Bridge lands at Gbagada
  const tm='M1438 1000V560';g+=P(tm,'none','stroke="#CFC5B6" stroke-width="44"')+P(tm,'none','stroke="#EFE8DC" stroke-width="34"')+P(tm,'none','stroke="#fff" stroke-width="2" stroke-dasharray="14 12"');for(let y=640;y<1000;y+=80)g+=R(1414,y,48,6,'#CFC5B6',2);
  g+=park(900,165,1095,335,r)+park(680,360,870,505,r);
  const NR=[{n:'Ikorodu Road',pts:[[150,1000],[150,560],[900,560]],w:46,major:true},{pts:[[900,560],[1438,560]],w:40,major:true},{pts:[[470,1000],[470,560]],w:40,major:true},
    {pts:[[320,1000],[320,130]],w:16},{pts:[[600,560],[600,260],[0,260]],w:24,major:true},{pts:[[0,130],[1170,130]],w:30,major:true},{pts:[[1130,130],[1130,560]],w:18}];
  g+=drawRoads(NR);
  g+=R(392,0,16,1000,'#D9CDBA');for(let y=0;y<1000;y+=9)g+=R(390,y,20,3,C.brown,0,'opacity=".5"');
  const RES=[[500,0,620,104],[770,0,950,104],[200,300,300,400],[110,395,300,505],[900,160,1100,340],[680,355,875,510]];
  fillBlocks([[10,10,300,100,'m'],[420,10,1150,100,'m'],[10,160,300,235,'m'],[420,160,880,235,'m'],[10,290,300,525,'m'],[420,290,575,525,'m'],[630,160,1100,525,'m'],[1160,160,1440,525,'k'],
    [190,600,295,990,'m'],[500,600,880,975,'m'],[920,600,1380,700,'k'],[920,725,1260,800,'k'],[920,825,1120,880,'k']],r,RES,items);
  const L=(y,s)=>items.push({y,s});
  L(98,mapRoof(780,40,160,58,34,{wall:'#F6E3C6',roof:'#E7DCCB',kind:'flat',shop:true,awn:C.t,louvre:true},r)+R(800,12,120,10,C.t,3));
  L(96,mapRoof(512,44,96,48,20,{wall:'#F2A93B',roof:'#3A2E29',kind:'flat',shop:true,awn:C.leaf},r)+[0,1,2,3,4].map(k=>O(520+k*20,98,3,pick(r,[C.t,C.m,C.teal,C.rose]))).join(''));
  L(388,mapRoof(214,350,70,36,26,{wall:'#E07A55',roof:'#F5ECDD',kind:'flat',shop:false},r)+mapPalm(204,380,.9));
  for(let a=0;a<4;a++)for(let b=0;b<6;b++)L(420+a*22,R(122+b*28,404+a*22,22,14,pick(r,[C.t,C.teal,C.m,'#93A6A4','#E7DCCB']),2)+R(122+b*28,416+a*22,22,3,C.i,0,'opacity=".15"'));
  roadLife(NR,r,items,60);
  items.sort((a,b)=>a.y-b.y).forEach(it=>g+=it.s);
  [[150,700],[600,400],[1130,300]].forEach(([x,y])=>g+=`<g transform="translate(${x+14} ${y})">${mapKeke()}</g>`);
  g+=`<g class="drive dh1" style="--y:560px;--x0:180px;--x1:1420px">${mapDanfo('h')}</g>`;
  g+=lab2(250,200,'Ikeja',46,0,.42)+lab2(1000,355,'Alausa',24,0,.5)+lab2(1290,450,'Gbagada',40,0,.42)+lab2(205,605,'Computer Village',16,0,.6)+lab2(560,152,'Agidingbi',20,0,.5);
  g+=lab2(300,251,'Mobolaji Bank Anthony Way',15,0,.6)+lab2(270,121,'Obafemi Awolowo Way',16,0,.6)+lab2(332,470,'Allen Avenue',14,-90,.6)+lab2(1180,551,'Gbagada Expressway',15,0,.6)+lab2(160,800,'Ikorodu Road',18,-90,.6)+lab2(1700,520,'Lagos Lagoon',36,0,.35);
  return g}
const SLAND='M0 0H1305C1290 220 1230 470 1120 700H0Z';
function buildSouth(){const r=rng('suru-map');let g='';const items=[];
  g+=`<defs><linearGradient id="sth" gradientUnits="userSpaceOnUse" x1="1300" y1="0" x2="1700" y2="0"><stop offset="0" stop-color="#4F9FAE" stop-opacity="0"/><stop offset="1" stop-color="#4F9FAE"/></linearGradient></defs>`+R(0,0,2900,700,'url(#sth)');
  for(let k=0;k<60;k++){const x=1250+r()*1650,y=r()*700;g+=R(x,y,14+r()*26,2.4,C.w,1.2,'opacity=".35"')}
  g+=P(SLAND,'#E2D4BD','transform="translate(-6 6)"')+P(SLAND,'#F3EADC','data-land="south"');
  for(let k=0;k<16;k++){const x=r()*1100,y=r()*680;g+=E(x,y,60+r()*110,30+r()*55,pick(r,['#EFE3D0','#F6EFE2','#EDE6D3']),'opacity=".8"')}
  const SR=[{n:'Funsho Williams Avenue',pts:[[205,0],[205,700]],w:46,major:true},{pts:[[470,0],[470,180]],w:40,major:true},{pts:[[700,0],[700,180]],w:20},{pts:[[900,0],[900,180]],w:18},{pts:[[1080,0],[1080,180]],w:16},
    {n:'Bode Thomas Street',pts:[[205,180],[1200,180]],w:22,major:true},{n:'Adeniran Ogunsanya Street',pts:[[205,400],[1110,400]],w:22,major:true},{pts:[[40,0],[0,40]],w:32,major:true}];
  g+=drawRoads(SR);
  g+=R(392,0,16,700,'#D9CDBA');for(let y=0;y<700;y+=9)g+=R(390,y,20,3,C.brown,0,'opacity=".5"');
  // stadium + theatre
  g+=E(706,526,152,82,C.i,'opacity=".08"')+E(700,520,150,80,'#E7DCCB')+E(700,520,134,66,'#D9734E')+E(700,520,118,54,'#8BC47A')+P('M700 466V574','none','stroke="#fff" stroke-width="2" opacity=".8"')+O(700,520,14,'none','stroke="#fff" stroke-width="2" opacity=".8"');
  g+=E(1016,500,82,30,C.i,'opacity=".1"')+E(1010,492,80,30,'#D7D0C4')+E(1010,480,64,34,'#F4F1EA');for(let k=-3;k<=3;k++)g+=P(`M${1010+k*14} 448Q${1010+k*18} 470 ${1010+k*20} 506`,'none','stroke="#CFC7B8" stroke-width="2"');g+=E(1010,450,22,8,'#E6E0D5');
  const RES=[[540,430,865,615],[925,425,1100,525],[520,230,665,330]];
  fillBlocks([[10,60,170,690,'m'],[240,20,380,155,'m'],[500,20,680,155,'m'],[720,20,880,155,'m'],[920,20,1060,155,'m'],[1100,20,1260,155,'m'],
    [240,205,380,375,'m'],[500,205,680,375,'m'],[720,205,880,375,'m'],[920,205,1180,375,'m'],[240,425,380,690,'m'],[500,425,1080,690,'m']],r,RES,items);
  items.push({y:320,s:mapRoof(530,262,124,56,30,{wall:'#FFF1DE',roof:'#E7DCCB',kind:'flat',shop:true,awn:C.t,louvre:true},r)+R(548,236,88,9,C.t,3)});
  roadLife(SR,r,items,40);
  items.sort((a,b)=>a.y-b.y).forEach(it=>g+=it.s);
  // Tarkwa Bay islet
  g+=E(1806,196,150,62,'#4E9AA8')+E(1800,190,140,56,'#F2E2BF')+E(1800,186,104,36,'#CFE3BF');for(let k=0;k<6;k++)g+=mapPalm(1730+k*28,176+(k%2)*10,.9);for(let k=0;k<7;k++)g+=mapUmbrella(1712+k*28,226,pick(r,[C.t,C.teal,C.m,C.rose]),C.w);
  g+=`<g transform="translate(1600 120) rotate(-20)">${E(0,0,22,6,C.brownD)}${E(0,0,17,3.6,C.w)}${O(-5,0,2.5,C.t)}</g><g transform="translate(1980 260) rotate(15)">${E(0,0,22,6,C.brownD)}${E(0,0,17,3.6,C.w)}${O(-5,0,2.5,C.m)}</g>`;
  [[205,300],[700,180]].forEach(([x,y])=>g+=`<g transform="translate(${x+14} ${y})">${mapKeke()}</g>`);
  g+=`<g class="drive dv3" style="--x:191px;--y0:-60px;--y1:760px">${mapDanfo('v')}</g>`;
  g+=lab2(640,120,'Surulere',46,0,.42)+lab2(1010,560,'Iganmu',22,0,.55)+lab2(700,640,'National Stadium',18,0,.6)+lab2(1800,290,'Tarkwa Bay',24,0,.6)+lab2(1450,560,'Lagos Harbour',24,0,.4);
  g+=lab2(218,560,'Funsho Williams Avenue',16,-90,.6)+lab2(820,172,'Bode Thomas Street',15,0,.6)+lab2(820,392,'Adeniran Ogunsanya Street',15,0,.6);
  return g}
function buildMap(){let g=R(0,0,MAPW,MAPH,'url(#lag)');
  g+=buildNorth()+`<g transform="translate(0 ${OY})">${buildCore()}</g><g transform="translate(0 ${OY+CORE_H})">${buildSouth()}</g>`;
  return `<svg id="mapsvg" viewBox="0 0 ${MAPW} ${MAPH}" width="${MAPW}" height="${MAPH}" aria-hidden="true">${g}</svg>`}
