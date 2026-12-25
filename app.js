{
const $=i=>document.getElementById(i);
const h=(t,a={},...c)=>{const e=document.createElement(t);for(const k in a)k==='on'?e.onclick=a.on:k==='cls'?e.className=a.cls:e.setAttribute(k,a[k]);e.append(...c.filter(x=>x!=null&&x!==false));return e};
const store={get:k=>{try{return localStorage.getItem(k)}catch{return null}},set:(k,v)=>{try{localStorage.setItem(k,v)}catch{}}};
const LI={en:0,ku:1,ar:2};let lang=store.get('dz-lang');if(!(lang in LI))lang='en';
const T=k=>TEXT[k][LI[lang]],nm=n=>n[LI[lang]];

/* ---- categories: colour and 24px line icon ---- */
const CAT={food:['#c2491d','M7 3v7a2 2 0 0 0 4 0V3M9 12v9M17 21V3c-3 2-3 7-3 10h3'],cafe:['#8a5a2b','M4 9h12v5a5 5 0 0 1-5 5H9a5 5 0 0 1-5-5zM16 10h2a2 2 0 0 1 0 5h-2M8 3v3M12 3v3'],hotel:['#6a4bb0','M3 19V6M3 16h18v3M21 16v-3a3 3 0 0 0-3-3h-8v6M6.500 11.500h.01'],health:['#cf2142','M12 5v14M5 12h14'],shop:['#0d7f86','M5 8h14l-1 12H6zM9 8a3 3 0 0 1 6 0'],fuel:['#3f5561','M5 21V5h8v16M3 21h12M5 11h8M13 9l4 3v5a2 2 0 0 0 4 0V9l-3-3'],school:['#2461b8','M2 9l10-5 10 5-10 5zM6 11v5c3 3 9 3 12 0'],sight:['#a01c6b','M4 8h4l2-3h4l2 3h4v11H4zM12 16a3 3 0 1 0 0-6 3 3 0 0 0 0 6'],worship:['#2b7d4b','M5 20v-6c0-4 5-5 7-9 2 4 7 5 7 9v6zM10 20v-3a2 2 0 0 1 4 0v3'],service:['#7a4a8c','M14 7a4 4 0 0 0-5 5l-6 6 3 3 6-6a4 4 0 0 0 5-5l-3 2-2-2z'],lot:['#2b62a8','M8 20V4h5a4 4 0 0 1 0 9H8'],bld:['#6d6459','M5 21V4h14v17M9 8h.01M15 8h.01M9 12h.01M15 12h.01M10 21v-4h4v4'],bank:['#58651f','M3 9l9-5 9 5zM5 20h14M7 10v7M12 10v7M17 10v7'],gov:['#4b5563','M5 21V4h9l-1 3 1 3H5'],peak:['#6b5138','M2 19l7-12 4 6 2-3 7 9z']};
const svg=(d)=>{const s=document.createElementNS('http://www.w3.org/2000/svg','svg');s.setAttribute('viewBox','0 0 24 24');s.setAttribute('aria-hidden','true');const p=document.createElementNS(s.namespaceURI,'path');p.setAttribute('d',d);s.append(p);return s};
const dot=k=>{const e=h('span',{cls:'dot'},svg(CAT[k]?CAT[k][1]:'M12 21c5-6 7-8 7-11a7 7 0 0 0-14 0c0 3 2 5 7 11z'));e.style.background=CAT[k]?CAT[k][0]:'#16514f';return e};

/* ---- my own places: one saved record each ---- */
const KIND={star:'M12 3l2.700 5.800 6.300.8-4.600 4.300 1.200 6.300L12 17.100 6.400 20.200l1.200-6.300L3 9.600l6.300-.8z',house:'M3 11l9-7 9 7M6 9v11h12V9M10 20v-6h4v6',work:'M3 8h18v11H3zM9 8V5h6v3M3 13h18',store:CAT.shop[1],person:'M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8M4 21c0-9 16-9 16 0',other:'M12 21c5-6 7-8 7-11a7 7 0 0 0-14 0c0 3 2 5 7 11z'};
const RD={light:['#1d2623','M9 3h6a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H9a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2zM12 7.500h.01M12 12h.01M12 16.500h.01'],bump:['#f2b705','M2 17h4c2-8 10-8 12 0h4'],cam:['#d3202f','M3 8l13-3 2 6-13 3zM9 13l-2 5H3M18 7l3 2-2 2']};
const REP={jam:['#d2600a','M4 15l2-6h12l2 6v4H4zM7 19v2M17 19v2M7.500 15h.01M16.500 15h.01M9 5h6'],crash:['#a8142c','M12 3l2.500 5.500L20 7l-2.500 5 3 4.500-5.500-.5L12 21l-3-5-5.500.5 3-4.500L4 7l5.500 1.500z'],danger:['#d9a400','M12 4l9 16H3zM12 10v4M12 17h.01'],closed:['#a8142c','M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18M7.500 12h9']};
const TINT={pomegranate:['#b8173a','#ff6d84'],river:['#0f5fa8','#6db8ff'],mountain:['#1f6b45','#74d19c'],newroz:['#b34700','#ff9d57']};
let tint=store.get('dz-tint');if(!Object.hasOwn(TINT,tint||''))tint='pomegranate';
let paste={text:'',open:false,busy:false},reports=[],atlas=[],fx=null,sound=store.get('dz-sound')!=='off',base=null;
const canEdit=()=>!self.dzHost||dzHost.admin();
const AREA={duhok:[42.85,36.81,43.10,36.92],zakho:[42.60,37.09,42.78,37.20]};
let timings=[],details=[],added=[],hidden=new Set,tool='bump',camLimit='',undo=[],rdMsg='',showRd=true,drv=null;
const MINE='#0b5cad';let mine=[],mState='wait',edit=null;

/* ---- map colours, day and night ---- */
const DAY={bg:'#eceee4',relief:[200,'#dfe8cf',450,'#ebefdc',750,'#f3f0e0',1100,'#ecdfc6',1600,'#dcc8ae',2100,'#e9e0d8',2700,'#ffffff'],hs:'#6a5a4c',hl:'#ffffff',hx:.4,water:'#7cc7e8',waterline:'#5fb3d8',land:['#efeae2','#e6e3e6','#e6ebc4','#bfe0a2','#bfe6ab','#a5dba4','#f3e6c4','#f8d8d8','#cbdcc4','#a9d198','#d3e2b6','#ddd3c4'],lo:.8,case:'#b9ae9f',minor:'#ffffff',major:['#ff9f43','#ffb24d','#ffc970','#ffe39a','#fffdf8'],track:'#b59a77',bld:'#ddd2c4',bldl:'#c4b6a4',ext:'#eae1d6',border:'#7a2a4a',mask:'#f7f8f4',mo:.5,ink:'#1b2826',halo:'#ffffff',wink:'#0f6d96',route:'#b8173a',rcase:'#ffffff',sky:'#a9d6ea',hor:'#f4f1e4',walk:'#dcd8cf',line:'#ffffff',line2:'#c3bfb6',mid:'#fff3c4'};
const NIGHT={bg:'#0e1d1c',relief:[200,'#10211f',450,'#142925',750,'#1a332d',1100,'#234138',1600,'#305045',2100,'#456358',2700,'#7d948b'],hs:'#020807',hl:'#7ba395',hx:.5,water:'#0f5a74',waterline:'#1b7391',land:['#26332f','#2a3336','#1c3526','#1b402b','#1c4730','#1f5236','#3a3a2a','#43292e','#22382d','#183b28','#1c3628','#2e3733'],lo:.6,case:'#07110f',minor:'#48605a',major:['#e58a2e','#cf8a36','#b48743','#8f7a4b','#667a72'],track:'#5e6d5c',bld:'#33473f',bldl:'#46605a',ext:'#4b645b',border:'#e58aa9',mask:'#071110',mo:.55,ink:'#f2f7f4',halo:'#0b1817',wink:'#8fd6ee',route:'#ff6d84',rcase:'#2a060d',sky:'#0a1a2a',hor:'#1f3a3a',walk:'#2a3c38',line:'#dfeae5',line2:'#9fb3ac',mid:'#ffd675'};
// the driving view is always dark, so it does not dazzle at night and the green path stands out by day
const DRIVE={bg:'#1c2535',relief:[200,'#1a2333',450,'#1c2637',750,'#1f2a3d',1100,'#243146',1600,'#2b3a52',2100,'#374861',2700,'#4c5f7c'],hs:'#080b15',hl:'#52628c',hx:.28,water:'#123f68',waterline:'#184f7d',land:['#1f2939','#222b3d','#1c2937','#1b3a3a','#1c423f','#1f4844','#25304a','#302b40','#20333b','#1b3b3b','#20353a','#252f3e'],lo:.75,case:'#a9b8dc',minor:'#4a5670',major:['#6b7893','#67748f','#626f8a','#5d6a84','#57637d'],track:'#4d587a',bld:'#2b3554',bldl:'#36426a',ext:'#33406a',border:'#e58aa9',mask:'#141a2b',mo:.45,ink:'#f4f7ff',halo:'#141a2c',wink:'#9fd2f2',route:'#12c27f',rcase:'#b4ffe2',sky:'#050a1c',hor:'#28396b',walk:'#36435c',line:'#f2f6ff',line2:'#dfe7fa',mid:'#ffcf52'};
const dark=()=>{if(drv)return true;const t=document.documentElement.dataset.theme;return t?t==='dark':matchMedia('(prefers-color-scheme: dark)').matches};
let C;const paint=()=>{const i=dark()?1:0,a=TINT[tint][i];C=drv?DRIVE:{...(i?NIGHT:DAY),route:a};document.documentElement.style.setProperty('--acc',a)};paint();

/* ---- compact file format: zigzag base-64 deltas ---- */
const A64={};[...'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789-_'].forEach((c,i)=>A64[c]=i);
const dec=(s,q=1e5)=>{const o=[];let i=0,x=0,y=0;const n=()=>{let r=0,m=1,v;do{v=A64[s[i++]];r+=(v&31)*m;m*=32}while(v>31);return r&1?-(r+1)/2:r/2};while(i<s.length){x+=n();y+=n();o.push([42+x/q,36+y/q])}return o};
const ring=(s,q)=>{const c=dec(s,q);c.push(c[0]);return c};
const feat=(type,coordinates,properties={},id)=>({type:'Feature',geometry:{type,coordinates},properties,...(id==null?{}:{id})});
const fc=features=>({type:'FeatureCollection',features});
const SIZE={'border':10,'buildings-duhok':1838,'buildings-zakho':1130,'districts':12,'land':2310,'places':297,'region':5,'road-names':168,'roads-major':1268,'roads-minor':3184,'settlements':121,'signals':1,'water':908};
const first=['region','districts','border','water','roads-major','settlements','places','road-names','signals'];
let got=0,goal=first.reduce((a,k)=>a+SIZE[k]*1024,0);
async function load(n){const r=await fetch(`data/${n}.json`);if(!r.ok)throw Error(n);
  if(!r.body)return r.json();
  const rd=r.body.getReader(),d=new TextDecoder;let s='';for(;;){const{done,value}=await rd.read();if(done)break;got+=value.length;$('bar').value=Math.min(98,got/goal*100);s+=d.decode(value,{stream:true})}
  return JSON.parse(s+d.decode())}

/* ---- labels: drawn by the browser so Kurdish and Arabic letters join correctly ---- */
const FONT='Vazirmatn,"Segoe UI",Tahoma,sans-serif';
const LAB={k0:[700,18],k1:[700,14.5],k2:[500,12.5],k3:[500,12],k4:[600,12.5],poi:[600,12],road:[500,11.5],water:[600,12.5]};
const cv=document.createElement('canvas'),cx=cv.getContext('2d',{willReadFrequently:true});
function wrap(t,max){if(cx.measureText(t).width<=max)return[t];const w=t.split(' ');let l=[''];for(const x of w){const c=(l[l.length-1]+' '+x).trim();if(cx.measureText(c).width>max&&l[l.length-1])l.push(x);else l[l.length-1]=c}
  if(l.length>2){l=l.slice(0,2);l[1]+='…'}return l}
function image(id){
  const S=2;
  if(id.startsWith('rp|')){const k=id.slice(3),n=30;cv.width=cv.height=n*S;cx.scale(S,S);for(const[r,c]of[[15,'#fff'],[13,REP[k][0]]]){cx.fillStyle=c;cx.beginPath();cx.arc(15,15,r,0,7);cx.fill()}cx.translate(6,6);cx.scale(.75,.75);cx.strokeStyle='#fff';cx.lineWidth=2.200;cx.lineCap=cx.lineJoin='round';cx.stroke(new Path2D(REP[k][1]));return cx.getImageData(0,0,n*S,n*S)}
  if(id==='zebra'){cv.width=128;cv.height=60;cx.fillStyle='#fff';for(let x=5;x<124;x+=17)cx.fillRect(x,3,10,54);return cx.getImageData(0,0,128,60)}
  if(id==='larr'){cv.width=128;cv.height=44;cx.fillStyle=drv?'#f2f6ff':'#ffffff';cx.beginPath();cx.moveTo(4,17);cx.lineTo(80,17);cx.lineTo(80,3);cx.lineTo(125,22);cx.lineTo(80,41);cx.lineTo(80,27);cx.lineTo(4,27);cx.closePath();cx.fill();return cx.getImageData(0,0,128,44)}
  if(id==='chev'||id==='head'){const n=64;cv.width=cv.height=n;cx.lineJoin='round';if(id==='chev'){const g=cx.createLinearGradient(0,8,0,56);g.addColorStop(0,'#5dffc4');g.addColorStop(1,'rgba(60,240,175,.25)');cx.fillStyle=g;cx.beginPath();cx.moveTo(32,8);cx.lineTo(60,34);cx.lineTo(60,52);cx.lineTo(32,27);cx.lineTo(4,52);cx.lineTo(4,34);cx.closePath();cx.fill()}else{cx.beginPath();cx.moveTo(32,6);cx.lineTo(58,56);cx.lineTo(6,56);cx.closePath();cx.fillStyle='#fff';cx.strokeStyle='#1d6fe0';cx.lineWidth=7;cx.stroke();cx.fill()}return cx.getImageData(0,0,n,n)}
  if(id==='rd|cam'){const n=28;cv.width=cv.height=n*S;cx.scale(S,S);for(const[r,c]of[[14,'#d3202f'],[11,'#fff']]){cx.fillStyle=c;cx.beginPath();cx.arc(14,14,r,0,7);cx.fill()}cx.translate(6,5.500);cx.scale(.68,.68);cx.strokeStyle=cx.fillStyle='#14181f';cx.lineWidth=2.200;cx.lineCap=cx.lineJoin='round';const q=new Path2D('M3 8l13-3 2 6-13 3zM9 13l-2 5H3M18 7l3 2-2 2');cx.stroke(q);cx.fill(new Path2D('M3 8l13-3 2 6-13 3z'));return cx.getImageData(0,0,n*S,n*S)}
  if(id.startsWith('rd|')){const k=id.slice(3),n=28;cv.width=cv.height=n*S;cx.scale(S,S);const b=(r,c)=>{cx.fillStyle=c;cx.beginPath();if(k==='bump'){cx.moveTo(14,14-r);cx.lineTo(14+r,14);cx.lineTo(14,14+r);cx.lineTo(14-r,14);cx.closePath()}else cx.roundRect(14-r*.9,14-r*.9,r*1.8,r*1.8,5);cx.fill()};
    b(14,'#fff');b(k==='bump'?12:12,RD[k][0]);
    if(k==='light')['#ff4b3e','#ffc42e','#3fd46b'].forEach((c,i)=>{cx.fillStyle=c;cx.beginPath();cx.arc(14,7.200+i*6.800,2.700,0,7);cx.fill()});
    else{const z=k==='bump'?.55:.72;cx.translate(14-12*z,14-(k==='bump'?14:13)*z);cx.scale(z,z);cx.strokeStyle=k==='bump'?'#1d1a08':'#fff';cx.lineWidth=k==='bump'?3:2.400;cx.lineCap=cx.lineJoin='round';cx.stroke(new Path2D(RD[k][1]))}
    return cx.getImageData(0,0,n*S,n*S)}
  if(id.startsWith('pin|')||id.startsWith('my|')){const my=id[0]==='m',k=id.slice(my?3:4),n=26;cv.width=cv.height=n*S;cx.scale(S,S);cx.fillStyle=dark()?'#0b1817':'#fff';cx.beginPath();cx.arc(13,13,12.500,0,7);cx.fill();cx.fillStyle=my?MINE:CAT[k][0];cx.beginPath();cx.arc(13,13,11,0,7);cx.fill();
    cx.translate(5.5,5.5);cx.scale(.625,.625);cx.strokeStyle='#fff';cx.lineWidth=2.300;cx.lineCap=cx.lineJoin='round';cx.stroke(new Path2D(my?KIND[k]:CAT[k][1]));return cx.getImageData(0,0,n*S,n*S)}
  const i=id.indexOf('|'),k=id.slice(0,i),t=id.slice(i+1),[w,z]=LAB[k]||LAB.poi;
  const f=`${w} ${z}px ${FONT}`;cx.font=f;
  const L=k==='road'?[t]:wrap(t,k==='k0'?220:130),lh=z*1.35,W=Math.ceil(Math.max(...L.map(x=>cx.measureText(x).width)))+8,H=Math.ceil(lh*L.length)+6;
  cv.width=W*S;cv.height=H*S;cx.scale(S,S);cx.font=f;cx.textAlign='center';cx.textBaseline='middle';cx.lineJoin='round';
  cx.strokeStyle=C.halo;cx.lineWidth=k==='k0'?4.500:3.500;cx.fillStyle=k==='water'?C.wink:C.ink;cx.direction=/[\u0600-\u06ff]/.test(t)?'rtl':'ltr';
  for(const p of['strokeText','fillText'])L.forEach((x,j)=>cx[p](x,W/2,3+lh*(j+.5)));
  return cx.getImageData(0,0,W*S,H*S)}

/* ---- terrain tiles ---- */
const demImg=new Map;
const demBuf=(z,x,y)=>fetch(`dem/${z}-${x}-${y}.png`).then(r=>{if(!r.ok)throw Error('no tile');return r.arrayBuffer()});
maplibregl.addProtocol('dem',async p=>{const[z,x,y]=p.url.slice(6).split('/');return{data:await demBuf(z,x,y)}});
async function elevation([lng,lat]){
  const Z=10,n=2**Z,fx=(lng+180)/360*n,r=lat*Math.PI/180,fy=(1-Math.asinh(Math.tan(r))/Math.PI)/2*n,x=fx|0,y=fy|0,k=x+'-'+y;
  if(!demImg.has(k))demImg.set(k,demBuf(Z,x,y).then(b=>createImageBitmap(new Blob([b],{type:'image/png'}),{colorSpaceConversion:'none',premultiplyAlpha:'none'})).then(b=>{const c=document.createElement('canvas');c.width=c.height=512;const g=c.getContext('2d',{willReadFrequently:true});g.drawImage(b,0,0);return g.getImageData(0,0,512,512).data}).catch(()=>null));
  const d=await demImg.get(k);if(!d)return null;const i=4*(((fy-y)*512|0)*512+((fx-x)*512|0));return d[i]*256+d[i+1]-32768}

/* ---- map ---- */
const BOX={duhok:[[42.93,36.832],[43.075,36.888]],zakho:[[42.645,37.118],[42.735,37.170]],all:[[42.38,36.42],[44.08,37.36]]};
const empty=fc([]),D={};
// the big layers are cut into tiles by a helper (tiles.js), so the page never holds all their shapes: [first zoom, last zoom]
const BIG={land:[7,14],water:[7,14],major:[7,14],minor:[10,14],rlab:[11,14],bzakho:[13,15],bduhok:[13,15],lane:[14,15]},SPAN=[41.2,36,45.3,38];
const helper=fetch('tiles.js?v=90173930').then(r=>{if(!r.ok)throw Error('tiles');return r.text()}).then(t=>{const w=new Worker(URL.createObjectURL(new Blob([t],{type:'text/javascript'})));w.onmessage=({data:m})=>{const q=asked.get(m.id);asked.delete(m.id);if(q)m.e?q[1](Error(m.e)):q[0]({data:m.b})};return w});
const asked=new Map;let askN=0,nameV=0;const tell2=(m,t)=>helper.then(w=>w.postMessage(m,t||[]));
maplibregl.addProtocol('vt',(p,ac)=>new Promise((ok,no)=>{const[name,,z,x,y]=p.url.slice(5).split('/'),id=++askN;asked.set(id,[ok,no]);tell2({get:id,name,z:+z,x:+x,y:+y}).catch(no);
  ac.signal.addEventListener('abort',()=>{if(asked.delete(id)){tell2({drop:id});no(new DOMException('aborted','AbortError'))}})}));
const vt=k=>[`vt://${k}/${k==='rlab'?nameV:0}/{z}/{x}/{y}`];
const SRC={wlab:empty,mask:empty,dist:empty,border:empty,settle:empty,poi:empty,route:empty,mine:empty,rd:empty,rep:empty,alt:empty,tarr:empty,zebra:empty,arms:empty};
const w=(...s)=>['interpolate',['exponential',1.5],['zoom'],...s];
const by=(a)=>['match',['get','k'],...a.flatMap((c,i)=>i<a.length-1?[i,c]:[]),a[a.length-1]];
const poiFilter=()=>cat?['==',['get','k'],cat]:['!',['in',['get','k'],['literal',['bld','lot']]]];
let cat=null,three=false;
function style(){const D3=three||!!drv;
  const S={dem:{type:'raster-dem',tiles:['dem://{z}/{x}/{y}'],tileSize:512,minzoom:8,maxzoom:10,encoding:'terrarium',bounds:[41.49,36.04,44.64,38.26]},dem3:{type:'raster-dem',tiles:['dem://{z}/{x}/{y}'],tileSize:512,minzoom:8,maxzoom:10,encoding:'terrarium',bounds:[41.49,36.04,44.64,38.26]}};
  for(const k in SRC)S[k]={type:'geojson',data:SRC[k],maxzoom:14,tolerance:.25};
  for(const k in BIG)S[k]={type:'vector',tiles:vt(k),minzoom:BIG[k][0],maxzoom:BIG[k][1],bounds:SPAN};
  const line=(id,source,filter,paint,o={})=>({id,type:'line',source,filter,paint,layout:{'line-cap':'round','line-join':'round'},...o});
  const mj=(e)=>['interpolate',['exponential',1.5],['zoom'],8,['match',['get','k'],0,1.6+e,1,1.500+e,2,1.1+e*.6,3,.7,.4],12,['match',['get','k'],0,4+e*1.500,1,3.8+e*1.500,2,3+e*1.500,3,2.4+e*1.500,1.6+e],16,['match',['get','k'],0,16+e*2,1,15+e*2,2,13+e*2,3,11+e*2,9+e*2],19,['match',['get','k'],0,96+e*3,1,90+e*3,2,78+e*3,3,64+e*3,54+e*3]];
  const lab=(id,source,filter,minzoom,layout,o={})=>({id,type:'symbol',source,filter,minzoom,layout:{'icon-image':['get','i'],'icon-padding':3,'symbol-sort-key':['get','s'],...layout},...o});
  const Y={version:8,sources:S,...(three?{terrain:{source:'dem3',exaggeration:1.300}}:{}),
  sky:{'sky-color':C.sky,'horizon-color':C.hor,'fog-color':C.hor,'fog-ground-blend':.7,'horizon-fog-blend':.6,'sky-horizon-blend':.8},
  light:{anchor:'viewport',intensity:.3,color:'#ffffff'},
  layers:[
  {id:'bg',type:'background',paint:{'background-color':C.bg}},
  {id:'relief',type:'color-relief',source:'dem',paint:{'color-relief-color':['interpolate',['linear'],['elevation'],...C.relief]}},
  {id:'land',type:'fill',source:'land',paint:{'fill-color':by(C.land),'fill-opacity':w(8,C.lo*.5,13,C.lo)}},
  {id:'hill',type:'hillshade',source:'dem',paint:{'hillshade-shadow-color':C.hs,'hillshade-highlight-color':C.hl,'hillshade-accent-color':C.hs,'hillshade-exaggeration':['interpolate',['linear'],['zoom'],8,C.hx,12,C.hx*.8,15,.15]}},
  {id:'mask',type:'fill',source:'mask',paint:{'fill-color':C.mask,'fill-opacity':['interpolate',['linear'],['zoom'],8,C.mo,13,C.mo*.5]}},
  line('stream','water',['all',['==',['get','t'],'l'],['==',['get','k'],1]],{'line-color':C.waterline,'line-width':w(10,.3,13,.9,17,3),'line-opacity':.75},{minzoom:10}),
  line('river','water',['all',['==',['get','t'],'l'],['==',['get','k'],0]],{'line-color':C.water,'line-width':w(7,1,11,2,16,7)}),
  {id:'lake',type:'fill',source:'water',filter:['==',['get','t'],'p'],paint:{'fill-color':C.water}},
  {id:'bld',type:'fill',source:'bduhok',minzoom:13.500,paint:{'fill-color':C.bld,'fill-outline-color':C.bldl},layout:{visibility:D3?'none':'visible'}},
  {id:'bld2',type:'fill',source:'bzakho',minzoom:13.500,paint:{'fill-color':C.bld,'fill-outline-color':C.bldl},layout:{visibility:D3?'none':'visible'}},
  line('walk-minor','minor',['<',['get','k'],8],{'line-color':C.walk,'line-width':w(15,5.5,17,20,19,56),'line-opacity':['interpolate',['linear'],['zoom'],15,0,15.6,1]},{minzoom:15}),
  line('walk-major','major',['all',['>',['get','k'],1],['<',['get','k'],5]],{'line-color':C.walk,'line-width':mj(9),'line-opacity':['interpolate',['linear'],['zoom'],15,0,15.6,1]},{minzoom:15}),
  line('minor-case','minor',['<',['get','k'],9],{'line-color':C.case,'line-width':w(13,1.6,15,4.600,17,14,19,42),'line-opacity':.7},{minzoom:13}),
  line('major-case','major',['!=',['get','k'],14],{'line-color':C.case,'line-width':mj(drv?.9:1.2),'line-opacity':drv?.85:1},{layout:{'line-cap':'butt','line-join':'round','line-sort-key':['-',0,['get','k']]}}),
  line('path','minor',['>=',['get','k'],9],{'line-color':C.track,'line-width':w(11,.5,14,1.200,18,3),'line-dasharray':[2,1.600]},{minzoom:11.500,layout:{'line-join':'round'}}),
  line('minor','minor',['<',['get','k'],9],{'line-color':C.minor,'line-width':w(10.500,.4,13,1,15,3.300,17,12,19,38)},{minzoom:10.500}),
  line('major','major',['!=',['get','k'],14],{'line-color':by(C.major),'line-width':mj(0)},{layout:{'line-cap':'round','line-join':'round','line-sort-key':['-',0,['get','k']]}}),
  line('rail','major',['==',['get','k'],14],{'line-color':C.track,'line-width':1.500,'line-dasharray':[4,2]}),
  line('dist','dist',['has','n'],{'line-color':C.border,'line-width':1.200,'line-dasharray':[3,3],'line-opacity':.45}),
  line('border','border',['literal',true],{'line-color':C.border,'line-width':w(8,1.6,14,3),'line-dasharray':[5,2,1,2],'line-opacity':.8},{layout:{'line-join':'round'}}),
  ...['bduhok','bzakho'].map(s=>({id:s+'3',type:'fill-extrusion',source:s,minzoom:13.500,layout:{visibility:D3?'visible':'none'},paint:{'fill-extrusion-color':drv?['interpolate',['linear'],['coalesce',['get','h'],['get','e']],6,'#36466a',6.800,'#44587d',7.600,'#3c4f74',8.400,'#4c628a',9.200,'#566f99',14,'#5d76a3',40,'#7a93c0']:C.ext,'fill-extrusion-height':['coalesce',['get','h'],['get','e']],'fill-extrusion-opacity':drv?.82:.92,'fill-extrusion-vertical-gradient':true}})),
  line('alt','alt',['literal',true],{'line-color':C.case,'line-width':w(8,4,16,9),'line-opacity':drv?0:.95}),
  line('route-case','route',['literal',true],{'line-color':C.rcase,'line-width':drv?w(8,6,14,13,16,22,17,35,18,58,19,100):w(8,7,16,14),'line-opacity':drv?.95:1}),
  line('route-glow','route',['literal',true],{'line-color':C.rcase,'line-width':w(14,20,17,58,19,180),'line-blur':w(14,14,17,40,19,120),'line-opacity':drv?.28:0}),
  line('route','route',['literal',true],{'line-color':C.route,'line-width':drv?w(8,5,14,10,16,18,17,30,18,52,19,92):w(8,4,16,9),'line-opacity':1}),
  // painted lines. How many lanes a road has is not in the data, so they follow the kind of road
  ...(()=>{const W16=[16,15,13,11,9],W19=[96,90,78,64,54],off=f=>['interpolate',['exponential',1.5],['zoom'],16,['match',['get','k'],...W16.slice(0,4).flatMap((x,i)=>[i,x*f]),W16[4]*f],19,['match',['get','k'],...W19.slice(0,4).flatMap((x,i)=>[i,x*f]),W19[4]*f]],
    P=(id,f,o,c,x={},n=1)=>line(id,'lane',f,{'line-color':c,'line-width':w(15.8,.35*n,17,1.250*n,19,4.500*n),'line-offset':off(o),'line-opacity':['interpolate',['linear'],['zoom'],15.7,0,16.200,drv?.9:.95],...x},{minzoom:15.7,layout:{'line-cap':'butt','line-join':'round'}}),
    one=['==',['get','o'],1],K=(op,n)=>[op,['get','k'],n],col=['match',['get','k'],[0,1,2,3],C.line,C.line2],dash={'line-dasharray':[7,8]};
    return[P('edge-r',K('<',5),.425,col),P('edge-l',K('<',5),-.425,col),P('lane-a',['all',one,K('<',2)],.142,col,dash),P('lane-b',['all',one,K('<',2)],-.142,col,dash),P('lane-m',['all',one,K('>',1),K('<',5)],0,col,dash),
      P('mid-a',['all',['!',one],K('<',3)],.028,C.mid),P('mid-b',['all',['!',one],K('<',3)],-.028,C.mid),P('mid-d',['all',['!',one],K('>',2),K('<',5)],0,drv?C.mid:col,dash),
      {id:'zebra',type:'symbol',source:'zebra',minzoom:16,layout:{'icon-image':'zebra','icon-rotate':['get','b'],'icon-rotation-alignment':'map','icon-pitch-alignment':'map','icon-allow-overlap':true,'icon-ignore-placement':true,'icon-size':['interpolate',['exponential',1.5],['zoom'],16,['match',['get','k'],0,.25,1,.234,2,.203,3,.172,4,.14,.1],19,['match',['get','k'],0,1.500,1,1.400,2,1.220,3,1,4,.84,.6]]},paint:{'icon-opacity':.92}},
      {id:'larrow',type:'symbol',source:'lane',minzoom:16.300,filter:['all',one,K('<',5),['>',['get','d'],45]],layout:{'icon-image':'larr','symbol-placement':'line','symbol-spacing':300,'icon-rotation-alignment':'map','icon-pitch-alignment':'map','icon-keep-upright':false,'icon-ignore-placement':true,'icon-allow-overlap':true,'icon-size':['interpolate',['exponential',1.7],['zoom'],16,.12,17,.24,19,.9]},paint:{'icon-opacity':drv?.85:.75}}]})(),
  line('tarr-case','tarr',['==',['geometry-type'],'LineString'],{'line-color':'#1d6fe0','line-width':w(14,7,17,19,19,50)},{layout:{'line-cap':'butt','line-join':'round'}}),
  line('tarr','tarr',['==',['geometry-type'],'LineString'],{'line-color':'#ffffff','line-width':w(14,4,17,12,19,34)},{layout:{'line-cap':'butt','line-join':'round'}}),
  {id:'tarr-head',type:'symbol',source:'tarr',filter:['==',['geometry-type'],'Point'],layout:{'icon-image':'head','icon-rotate':['get','r'],'icon-rotation-alignment':'map','icon-pitch-alignment':'map','icon-allow-overlap':true,'icon-ignore-placement':true,'icon-size':['interpolate',['exponential',2],['zoom'],14,.25,17,1.250,19,4]}},
  lab('rlab','rlab',drv?['all',['<=',['get','s'],5],['!',['in',['get','x'],['literal',drv.r?[...new Set(drv.r.segs.map(q=>q.n).filter(n=>n!=null))]:[]]]]]:['literal',true],11.500,{'symbol-placement':'line','symbol-spacing':drv?900:420,'icon-rotation-alignment':'map','icon-pitch-alignment':'viewport','icon-keep-upright':true}),
  lab('wlab-l','wlab',['==',['geometry-type'],'LineString'],9,{'symbol-placement':'line','symbol-spacing':600,'icon-rotation-alignment':'map','icon-keep-upright':true}),
  lab('wlab-p','wlab',['==',['geometry-type'],'Point'],9.500,{}),
  lab('hood','settle',['==',['get','k'],4],12.500,{}),
  {id:'pin',type:'symbol',source:'poi',minzoom:cat?7:12,filter:poiFilter(),layout:{visibility:drv?'none':'visible','icon-image':['concat','pin|',['get','k']],'icon-size':['interpolate',['linear'],['zoom'],9,.75,14,1],'icon-allow-overlap':!!cat,'icon-padding':cat?0:4,'symbol-sort-key':['get','s']}},
  lab('poi','poi',poiFilter(),cat?11:14,{visibility:drv?'none':'visible','icon-anchor':'top','icon-offset':[0,13]}),
  lab('village','settle',['in',['get','k'],['literal',[2,3]]],11,{}),
  lab('town','settle',['==',['get','k'],1],7.500,{}),
  lab('city','settle',['==',['get','k'],0],6,{'icon-padding':6},{maxzoom:15}),
  {id:'rd',type:'symbol',source:'rd',minzoom:10.500,layout:{visibility:showRd?'visible':'none','icon-image':['concat','rd|',['get','k']],'icon-size':['interpolate',['linear'],['zoom'],11,.5,14,.75,17,1.100],'icon-allow-overlap':['step',['zoom'],false,13,true],'icon-padding':0},paint:{'icon-opacity':['step',['zoom'],1,16.200,['case',['==',['get','a'],1],0,1]]}},
  lab('bname','poi',['==',['get','k'],'bld'],16,{visibility:drv?'none':'visible'}),
  {id:'lots',type:'symbol',source:'poi',minzoom:15.500,filter:['==',['get','k'],'lot'],layout:{'icon-image':'pin|lot','icon-size':.8}},
  {id:'rep',type:'symbol',source:'rep',minzoom:7,layout:{'icon-image':['concat','rp|',['get','k']],'icon-size':['interpolate',['linear'],['zoom'],8,.6,14,1],'icon-allow-overlap':true}},
  {id:'arms',type:'symbol',source:'arms',minzoom:16.200,layout:{visibility:drv?'none':'visible','icon-image':'rd|light','icon-size':['interpolate',['linear'],['zoom'],16,.62,18,1],'icon-allow-overlap':true,'icon-ignore-placement':true}},
  lab('mlab','mine',['literal',true],9,{'icon-anchor':'top','icon-offset':[0,16]}),
  {id:'mine',type:'symbol',source:'mine',layout:{'icon-image':['concat','my|',['get','k']],'icon-size':1.200,'icon-allow-overlap':true}},
  ]};
  for(const l of Y.layers)if(BIG[l.source])l['source-layer']=l.source;return Y}
const wide=()=>innerWidth>=700;
const pad=()=>wide()?{top:30,bottom:40,[document.dir==='rtl'?'right':'left']:410,[document.dir==='rtl'?'left':'right']:80}:{top:150,bottom:innerHeight*.42+30,left:20,right:20};
// flyTo keeps any padding it is given, which would then add to the next fitBounds; an offset does not
const shift=()=>{const p=pad();return[(p.left-p.right)/2,(p.top-p.bottom)/2]};
const start=BOX[location.hash.slice(1)]?location.hash.slice(1):'all';
document.dir=lang==='en'?'ltr':'rtl';
const still=matchMedia('(prefers-reduced-motion: reduce)').matches;
const map=new maplibregl.Map({container:'map',style:style(),bounds:BOX[start],fitBoundsOptions:{padding:pad()},minZoom:7.500,maxZoom:18.500,maxPitch:72,maxTileCacheZoomLevels:1,maxTileCacheSize:6,pixelRatio:Math.min(devicePixelRatio,2),maxBounds:[[41.2,36.05],[45.3,37.95]],canvasContextAttributes:{antialias:devicePixelRatio<2},attributionControl:false,fadeDuration:150});
self.dzMap=map;
map.addControl(new maplibregl.AttributionControl({compact:true,customAttribution:'© <a href="https://www.openstreetmap.org/copyright">OpenStreetMap contributors</a>, <a href="https://overturemaps.org">Overture Maps Foundation</a>. Terrain: Mapzen, SRTM and others on AWS Open Data. Car: <a href="https://github.com/KhronosGroup/glTF-Sample-Assets/tree/main/Models/CarConcept">CarConcept</a> by Eric Chadwick and DGG, CC BY 4.0, simplified'}),'bottom-right');
map.once('idle',()=>{if(innerWidth<1000)document.querySelector('.maplibregl-ctrl-attrib')?.classList.remove('maplibregl-compact-show')});
map.addControl(new maplibregl.ScaleControl({maxWidth:110}),'bottom-right');
map.on('styleimagemissing',e=>{if(!map.hasImage(e.id))try{map.addImage(e.id,image(e.id),{pixelRatio:2})}catch(x){console.warn('label',e.id,x)}});
map.on('error',e=>{if(!/no tile/.test(e.error?.message))console.warn(e.error)});
const put=(k,v)=>{SRC[k]=v;map.getSource(k)?.setData(v)};
// repaint in place: nothing has to load again
function restyle(){paint();const s=style();
  for(const l of s.layers){if(!map.getLayer(l.id))continue;for(const k in l.paint||{})map.setPaintProperty(l.id,k,l.paint[k]);const v=l.layout?.visibility;if(v&&l.id!=='rd')map.setLayoutProperty(l.id,'visibility',v);if(l.id==='rlab'){map.setFilter(l.id,l.filter);map.setLayoutProperty(l.id,'symbol-spacing',l.layout['symbol-spacing'])}if(l.id==='rd')map.setFilter(l.id,drv?['!=',['get','k'],'light']:null)}
  map.setSky(s.sky);for(const id of map.listImages()){const m=image(id),o=map.getImage(id)?.data;if(o&&o.width===m.width&&o.height===m.height)map.updateImage(id,m);else{map.removeImage(id);map.addImage(id,m,{pixelRatio:2})}}}
const themeWatch=new MutationObserver(restyle);themeWatch.observe(document.documentElement,{attributes:true,attributeFilter:['data-theme']});
matchMedia('(prefers-color-scheme: dark)').addEventListener('change',restyle);

/* ---- data to layers ---- */
function labels(){
  if(!D.settlements)return;
  put('settle',fc(D.settlements.map((s,i)=>feat('Point',s.c,{k:s.k,i:`k${s.k}|${nm(s.n)}`,s:s.k*1e6-s.p,x:i}))));
  put('poi',fc(D.places.map((p,i)=>feat('Point',p.c,{k:p.k,i:`poi|${nm(p.n)}`,s:-p.s*100-(p.k==='sight'||p.k==='health'?20:0),x:i}))));
  put('wlab',fc(D.water.filter(r=>r.n).flatMap(r=>{const p={i:`water|${nm(r.n)}`,s:-(r.a||0)};
    if(r.t==='l')return r.k?[]:r.xy.map(c=>feat('LineString',c,p));
    if(r.a<-6)return[];const c=r.xy[0][0];let x0=99,x1=0,y0=99,y1=0;for(const q of c){x0=Math.min(x0,q[0]);x1=Math.max(x1,q[0]);y0=Math.min(y0,q[1]);y1=Math.max(y1,q[1])}
    return x1-x0>.3&&(y1-y0)<.4&&!/dam|sed|بح|gol|lake/i.test(r.n.join())?[]:[feat('Point',inside(c,x0,x1,y0,y1),p)]})));
  nameV++;tell2({names:D.names.map(n=>nm(n))}).catch(()=>{});map.getSource('rlab')?.setTiles(vt('rlab'));
}
// widest horizontal slice through a lake, so its name sits on water
function inside(c,x0,x1,y0,y1){let best=0,at=[(x0+x1)/2,(y0+y1)/2];for(let i=1;i<12;i++){const y=y0+(y1-y0)*i/12,X=[];for(let j=1;j<c.length;j++){const a=c[j-1],b=c[j];if(a[1]>y!==b[1]>y)X.push(a[0]+(y-a[1])/(b[1]-a[1])*(b[0]-a[0]))}X.sort((a,b)=>a-b);for(let j=0;j+1<X.length;j+=2)if(X[j+1]-X[j]>best){best=X[j+1]-X[j];at=[(X[j]+X[j+1])/2,y]}}return at}
// roads stay packed until directions are needed
const unpack=()=>{const a=[...D.major,...D.minor].map(r=>({k:r.k,n:r.n,o:r.o,v:r.v,x:r.x,c:dec(r.g)}));D.major=D.minor=[];return a};
const hand=(set,how,rows)=>tell2({set,how,rows});
const tick=()=>new Promise(r=>setTimeout(r));
async function boot(){
  try{await Promise.race([Promise.all([document.fonts.load('600 14px Vazirmatn','Dدێ'),document.fonts.load('500 14px Vazirmatn','Dدێ'),document.fonts.load('700 14px Vazirmatn','Dدێ')]),new Promise(r=>setTimeout(r,3500))])}catch{}
  const[reg,dist,bor,water,major,settlements,places,names,signals]=await Promise.all(first.map(load));
  // only waters with a name are needed here, to place it
  for(const r of water)if(r.n)r.xy=r.t==='p'?r.g.slice(0,1).map(p=>p.map(s=>ring(s))):r.k?[]:r.g.map(s=>dec(s));
  base={settlements,places,names};settlements.forEach(s=>s.ref='s'+refOf(s.c));places.forEach(p=>p.ref='p'+p.k+refOf(p.c));Object.assign(D,{signals,water,major});merge();hand('water','water',water.map(({t,k,g})=>({t,k,g})));hand('major','roads',major);
  put('mask',fc([feat('Polygon',[[[38,33],[49,33],[49,40],[38,40],[38,33]],ring(reg[0].g)])]));
  put('dist',fc(dist.map(d=>feat('MultiPolygon',d.g.map(p=>p.map(s=>ring(s))),{n:1}))));
  put('border',fc(bor.map(b=>feat('LineString',dec(b.g)))));
  D.water=water.filter(r=>r.n).map(({g,...r})=>r);labels();index();setRd();render();
  $('load').querySelector('p').dataset.t='streets';words();
  const rest=['land','roads-minor','buildings-zakho','buildings-duhok'];got=0;goal=rest.reduce((a,k)=>a+SIZE[k]*1024,0);
  const use={land:a=>hand('land','land',a),'roads-minor':a=>{for(const r of a)r.m=1;D.minor=a;hand('minor','roads',a);setArms()},'buildings-zakho':a=>hand('bzakho','build',a),'buildings-duhok':a=>hand('bduhok','build',a)};
  await Promise.all(rest.map(async n=>{const a=await load(n);await tick();use[n](a);if(n==='roads-minor'&&rt.a&&rt.b)go()}));
  $('load').hidden=true;self.dzReady=true;
  // the 3D models come in quietly now, so a drive starts at once and also works with no signal
  setTimeout(()=>{self.DriveScene?.load().catch(()=>{});if(!D.trees)load('trees').then(a=>{D.trees=dec(a[0].g)},()=>{})},4000)}

/* ---- search ---- */
let IDX=[];
const norm=s=>s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f\u064b-\u065f\u0640\u200c-\u200f]/g,'').replace(/[يىێ]/g,'ی').replace(/ك/g,'ک').replace(/[أإآ]/g,'ا').replace(/[ةەھ]/g,'ه').replace(/ۆ/g,'و').replace(/ڤ/g,'ف').replace(/ڕ/g,'ر').replace(/ڵ/g,'ل').replace(/ı/g,'i').replace(/['’`]/g,'').trim();
const sightRows=SIGHTS.map(s=>({t:'v',v:s[0],c:[s[1],s[2]],n:s.slice(3)}));
function index(){IDX=[...mine.map(x=>({x,w:0})),...sightRows.filter(x=>x.v!=='hill'&&x.v!=='temple').map(x=>({x,w:2.5})),...D.settlements.map(s=>({x:{t:'s',...s},w:s.k+1})),...D.places.filter(p=>p.k!=='lot').map(p=>({x:{t:'p',...p},w:p.k==='bld'||p.k==='lot'?6:4}))];
  const alias={Duhok:'dohuk dihok dahuk',Zakho:'zaxo zaho zaxô',Amedi:'amadiya amedy imadiya',Akre:'aqrah akra',Simele:'semel sumel summel'};
  IDX.forEach(r=>{r.all=[...new Set([...r.x.n.map(norm),...(alias[r.x.n[0]]||'').split(' ').map(norm)])].filter(Boolean);r.bone=r.all.map(bone);r.s=norm([...new Set(r.x.n),alias[r.x.n[0]]||''].join(' | '))})}
// spelling skeleton: Amediya, Amadiya and Amêdî all reduce to the same consonants
const bone=s=>s.replace(/ch/g,'c').replace(/kh|x|gh/g,'h').replace(/q/g,'k').replace(/sh/g,'s').replace(/w/g,'v').replace(/[aeiouy\s-]/g,'').replace(/(.)\1+/g,'$1');
function search(q){const g=q.match(/^\s*(-?\d+\.\d+)\s*[,،\s]\s*(-?\d+\.\d+)\s*$/);
  if(g){let a=+g[1],b=+g[2];if(a>b)[a,b]=[b,a];return a>36&&a<38&&b>41&&b<45.500?[{t:'m',c:[b,a]}]:[]}
  const k=norm(q);if(k.length<2)return[];const o=[];for(const r of IDX){const i=r.s.indexOf(k);if(i<0)continue;const st=i===0||' |'.includes(r.s[i-1]),en=i+k.length>=r.s.length||r.s[i+k.length]===' ';o.push([r.w+(st?0:10)-(st&&en?6:0)-(r.all.includes(k)?8:0),r.x])}
  if(!o.length&&/[a-z]/.test(k)){const b=bone(k);if(b.length>1)for(const r of IDX)if(r.bone.some(x=>x===b))o.push([r.w,r.x])}
  return o.sort((a,b)=>a[0]-b[0]).slice(0,40).map(r=>r[1])}

/* ---- panel ---- */
let view='home',sel=null,rt={a:null,b:null,on:null,r:null},pins=[];
const label=x=>x.t==='r'||x.t==='q'?T(x.k+'1'):x.n?nm(x.n):T('point');
const kind=x=>x.t==='q'?T('reported'):x.t==='n'?T('street'):x.t==='r'?T(x.id?'own':'osm'):x.t==='u'?T(x.k):x.t==='v'?T(x.v):x.t==='s'?T('k'+x.k):x.t==='p'?T(x.k):T('point');
const rdDot=k=>{const I=RD[k]||REP[k],e=h('span',{cls:'dot'},svg(I[1]));e.style.background=I[0];if(k==='bump')e.style.color='#1d1a08';return e};
const icon=x=>x.t==='u'?myDot(x.k):dot(x.t==='v'?'sight':x.k);
const myDot=k=>{const e=h('span',{cls:'dot'},svg(KIND[k]));e.style.background=MINE;return e};
const row=(x,on)=>h('li',{},h('button',{on},icon(x),h('span',{},h('b',{dir:'auto'},label(x)),h('small',{},x.n?kind(x):`${x.c[1].toFixed(5)}, ${x.c[0].toFixed(5)}`))));
const xbtn=f=>h('button',{cls:'x','aria-label':T('close'),on:f},svg('M6 6l12 12M18 6L6 18'));
const num=(n,d=0)=>n.toLocaleString('en',{maximumFractionDigits:d});
const km=d=>d<950?`${num(Math.round(d/10)*10)} ${T('m')}`:`${num(d/1000,d<2e4?1:0)} ${T('km')}`;
const time=s=>{const m=Math.max(1,Math.round(s/60));return m<60?`${m} ${T('min')}`:`${m/60|0} ${T('h')} ${m%60} ${T('min')}`};
const home=()=>{view='home';sel=null;cat=null;rt={a:null,b:null,on:null,r:null};put('route',empty);put('alt',empty);$('q').value='';setCat();mark();render()};
function mark(){pins.forEach(p=>p.remove());pins=[];const add=(c,k,up=-4)=>{const e=h('div');e.append(h('div',{cls:'pin '+k}));pins.push(new maplibregl.Marker({element:e,anchor:'bottom',offset:[0,up]}).setLngLat(c).addTo(map));return pins[pins.length-1]};
  if(view==='form'){const p=add(edit.c,'');p.setDraggable(true);p.on('dragend',()=>{const l=p.getLngLat();edit.c=[l.lng,l.lat]});return}
  if(view==='route'){if(rt.a)add(rt.a.c,'a');if(rt.b)add(rt.b.c,'')}else if(sel)add(sel.c,'',sel.t==='u'?-15:-4)}
function setCat(){for(const l of['pin','poi'])if(map.getLayer(l))map.setFilter(l,poiFilter());
  if(map.getLayer('pin')){map.setLayerZoomRange('pin',cat?7:12,24);map.setLayerZoomRange('poi',cat?11:14,24);map.setLayoutProperty('pin','icon-allow-overlap',!!cat)}}
function open(x,fly=true){
  if(view==='pick'){form({c:x.c,name:x.n?nm(x.n):'',phone:x.ph||''},fly);return}
  if(view==='route'&&rt.on){rt[rt.on]=x;rt.on=!rt.a?'a':!rt.b?'b':null;$('q').value='';mark();render();if(rt.a&&rt.b)go();return}
  sel=x;view='place';mark();render();$('body').classList.remove('shut');
  if(fly)map.flyTo({center:x.c,zoom:Math.max(map.getZoom(),x.t==='s'?[13,14,14.500,14.500,15][x.k]:x.k==='peak'?12.500:x.t==='r'&&x.k==='light'?17.300:15.500),offset:shift(),speed:1.600,essential:false})}
/* ---- saving ---- */
const dbReady=(async()=>{try{return await self.claude?.use('db')||null}catch{return null}})();
const fromDoc=(id,d)=>{const s=v=>typeof v==='string'?v:'';return Number.isFinite(d?.lng)&&Number.isFinite(d?.lat)&&s(d.name)?{t:'u',id,k:Object.hasOwn(KIND,d.kind)?d.kind:'other',c:[d.lng,d.lat],n:[d.name,d.name,d.name],note:s(d.note),ph:s(d.phone)}:null};
function setMine(a){mine=a.sort((x,y)=>x.n[0].localeCompare(y.n[0]));put('mine',fc(mine.map((p,i)=>feat('Point',p.c,{k:p.k,i:`poi|${p.n[0]}`,s:i,x:i}))));if(D.settlements)index();
  if(sel?.t==='u'){sel=mine.find(p=>p.id===sel.id)||null;if(!sel&&view==='place')view='home';mark()}
  if(view==='home'||view==='place'&&sel?.t==='u')render()}
dbReady.then(db=>{
  if(!db){mState='off';if(view==='home')render();return}
  const slow=setTimeout(()=>{if(mState==='wait'){mState='off';if(view==='home')render()}},10000);
  db.collection('roads').onSnapshot(s=>{added=[];hidden=new Set;timings=[];s.docs.forEach(d=>{const v=d.data();if(v?.kind==='timing'){if(typeof v.ref==='string'&&v.cycle>=20&&v.cycle<=400&&v.green>=3&&v.green<v.cycle&&Number.isFinite(v.at)&&Number.isFinite(v.dir))timings.push({...v,id:d.id})}else if(v?.kind==='junction'){if(typeof v.ref==='string'&&v.cycle>=20&&v.cycle<=600&&Number.isFinite(v.at)&&Array.isArray(v.arms)&&v.arms.length>1&&v.arms.every(a=>Number.isFinite(a?.dir)&&(a.s===null||a.s>=0)&&a.g>=3)&&(v.y==null||v.y>=0&&v.y<=10))timings.push({...v,id:d.id})}else if(v?.kind==='hide'&&typeof v.ref==='string')hidden.add(v.ref);else if(Object.hasOwn(RD,v?.kind)&&Number.isFinite(v.lng)&&Number.isFinite(v.lat))added.push({t:'r',id:d.id,k:v.kind,c:[v.lng,v.lat],v:Number.isFinite(v.limit)?v.limit:undefined})});setRd();if(view==='home'||view==='survey'&&!paste.busy&&document.activeElement?.id!=='rdpaste')render()},e=>console.warn(e));
  db.collection('atlas').onSnapshot(s=>{atlas=s.docs.map(d=>({id:d.id,...d.data()}));if(base){merge();labels();index();if(view==='home')render()}},e=>console.warn(e));
  db.collection('places').onSnapshot(s=>{clearTimeout(slow);mState='ok';setMine(s.docs.map(d=>fromDoc(d.id,d.data())).filter(Boolean))},()=>{clearTimeout(slow);mState='off';if(view==='home')render()})});
function form(e,fly){edit={id:null,name:'',kind:'star',phone:'',note:'',...e};view='form';sel=null;$('q').value='';mark();render(true);$('body').classList.remove('shut');
  if(fly)map.flyTo({center:edit.c,zoom:Math.max(map.getZoom(),15.500),offset:shift(),speed:1.600});if(wide())$('f-name').focus()}
async function save(msg,btn){
  const e=edit,name=e.name.trim();if(!name){msg.textContent=T('noname');$('f-name').focus();return}
  btn.disabled=true;msg.textContent=T('saving');
  const id=e.id||Date.now().toString(36)+Math.random().toString(36).slice(2,8);
  const d={name:name.slice(0,120),kind:e.kind,phone:e.phone.trim().slice(0,40),note:e.note.trim().slice(0,1000),lng:+e.c[0].toFixed(6),lat:+e.c[1].toFixed(6)};
  try{const db=await dbReady;if(!db)throw Error('no db');await db.doc('places/'+id).set(d);
    if(edit!==e)return;edit=null;sel=fromDoc(id,d);view='place';if(!mine.some(p=>p.id===id))mine.push(sel);else mine=mine.map(p=>p.id===id?sel:p);setMine(mine);mark();render()}
  catch(x){console.warn(x);btn.disabled=false;msg.textContent=T('nosave')}}
function formView(){
  const e=edit,field=(k,el)=>h('label',{cls:'field'},h('span',{},T(k),k!=='name'?h('small',{},` (${T('optional')})`):null),el);
  const msg=h('p',{cls:'msg',role:'status'});
  const inp=(id,k,a={},tag='input')=>{const i=h(tag,{id,autocomplete:'off',dir:'auto',...a});i.value=e[k];i.oninput=()=>{e[k]=i.value;msg.textContent=''};return i};
  const btn=h('button',{cls:'go',type:'submit'},T('save'));
  const kinds=h('div',{cls:'kinds',role:'group','aria-label':T('type')},...Object.keys(KIND).map(k=>{const b=h('button',{type:'button','aria-pressed':String(e.kind===k)},myDot(k),T(k));b.onclick=()=>{e.kind=k;[...kinds.children].forEach(c=>c.setAttribute('aria-pressed',String(c===b)))};return b}));
  const f=h('form',{},h('p',{cls:'soft'},T('move')),field('name',inp('f-name','name',{maxlength:120})),kinds,field('phone',inp('f-phone','phone',{type:'tel',maxlength:40})),field('note',inp('f-note','note',{rows:2,maxlength:1000},'textarea')),msg,
    h('div',{cls:'acts'},btn,h('button',{type:'button',on:()=>{const back=mine.find(p=>p.id===e.id);edit=null;sel=back||null;view=back?'place':'home';mark();render()}},T('cancel'))));
  f.onsubmit=v=>{v.preventDefault();save(msg,btn)};
  return[h('h2',{},T(e.id?'editp':'newp')),f]}
const startAdd=()=>{cat=null;setCat();view='pick';sel=null;$('q').value='';mark();render();$('body').classList.remove('shut')};
self.claude?.hot?.snapshot?.(()=>({edit:view==='form'?edit:null}));
self.claude?.hot?.ready?.(d=>{if(d?.edit?.c)form(d.edit,true)});
async function go(){
  view='route';rt.r=undefined;rt.ways=null;render();mark();
  if(!D.minor)return;await tick();await tick();
  if(!Router.ready())Router.build(unpack());
  const A=rt.a,B=rt.b,r=Router.find(A.c,B.c);if(rt.a!==A||rt.b!==B)return;rt.r=r;
  if(r){r.lights=along(r).filter(x=>x.k==='light').length;rt.ways=[r];}
  showWay();render();if(!r)return;
  tick().then(()=>{const o=Router.others(A.c,B.c,r);if(!o.length||rt.a!==A||rt.b!==B||view!=='route')return;o.forEach(x=>x.lights=along(x).filter(q=>q.k==='light').length);rt.ways=[r,...o];if(!drv){showWay();render()}});
  heights(r);const b=new maplibregl.LngLatBounds;r.line.forEach(p=>b.extend(p));map.fitBounds(b,{padding:pad(),maxZoom:15.500,animate:!still})}
function showWay(){put('route',rt.r?fc([feat('LineString',rt.r.line)]):empty);put('alt',fc((rt.ways||[]).filter(x=>x!==rt.r).map(x=>feat('LineString',x.line,{x:rt.ways.indexOf(x)}))))}
const lightsN=n=>`${n} ${T(n===1?'lightone':'lights')}`;
const takeWay=x=>{rt.r=x;showWay();render();heights(x)};
async function heights(r){if(r.e)return;
  const n=90,L=[0];for(let i=1;i<r.line.length;i++)L.push(L[i-1]+Router.dist(r.line[i-1],r.line[i]));
  const e=[];let j=1;for(let i=0;i<=n;i++){const d=r.d*i/n;while(j<L.length-1&&L[j]<d)j++;const f=L[j]>L[j-1]?Math.min(1,(d-L[j-1])/(L[j]-L[j-1])):0,a=r.line[j-1],q=r.line[j]||a;e.push(await elevation([a[0]+(q[0]-a[0])*f,a[1]+(q[1]-a[1])*f]))}
  if(e.every(v=>v!=null)){r.e=e;if(rt.r===r&&view==='route')render()}}
function profile(e){const lo=Math.min(...e),hi=Math.max(...e),a=lo-(hi-lo)*.15-5,s=document.createElementNS('http://www.w3.org/2000/svg','svg');s.id='prof';s.setAttribute('viewBox','0 0 300 90');s.setAttribute('preserveAspectRatio','none');s.setAttribute('role','img');s.setAttribute('aria-label',`${T('climb')}: ${num(lo)}–${num(hi)} ${T('m')}`);
  const p=e.map((v,i)=>`${(i/(e.length-1)*300).toFixed(1)},${(88-(v-a)/(hi-a)*82).toFixed(1)}`),P=document.createElementNS(s.namespaceURI,'path');P.setAttribute('d',`M0,90L${p.join('L')}L300,90Z`);P.style.cssText='fill:var(--acc);stroke:none;opacity:.85';s.append(P);
  return[s,h('p',{cls:'soft'},`${T('climb')}: ${num(lo)} ${T('m')} – ${num(hi)} ${T('m')}`)]}
function render(force){
  if((view==='form'&&$('f-name')||view==='fix'&&$('x-en'))&&!force&&!$('q').value.trim())return;
  const b=$('body'),out=[h('button',{id:'fold','aria-label':'Resize panel',on:()=>b.classList.toggle('shut')})];const q=$('q').value.trim();
  if(q.length>1&&D.settlements){const r=search(q);out.push(r.length?h('ul',{cls:'list'},...r.map(x=>row(x,()=>{$('q').value='';$('q').blur();open(x)}))):h('p',{cls:'soft'},T('none')))}
  else if(view==='survey')out.push(...surveyView());
  else if(view==='fix')out.push(...fixView());
  else if(view==='form')out.push(...formView());
  else if(view==='pick')out.push(h('div',{cls:'head'},h('h2',{},T('add')),xbtn(home)),h('p',{cls:'soft',style:'margin-top:8px'},T('tap')));
  else if(view==='place'&&sel){const x=sel,o=[...new Set(x.n||[])].filter(n=>n!==nm(x.n)),ev=h('dd',{},'…');elevation(x.c).then(v=>ev.textContent=v==null?'–':`${num(v)} ${T('m')}`);
    const cb=h('button',{on:async()=>{try{await navigator.clipboard.writeText(`${x.c[1].toFixed(5)}, ${x.c[0].toFixed(5)}`);cb.textContent=T('copied')}catch{}}},T('copy'));
    const f=(k,v)=>v?[h('dt',{},T(k)),v instanceof Node?v:h('dd',{dir:'ltr'},v)]:[];
    out.push(h('div',{cls:'head'},h('div',{},h('h2',{dir:'auto'},label(x)),(x.n||x.t==='r')&&h('p',{cls:'soft'},kind(x)),o.length?h('p',{cls:'other'},o.join('  ·  ')):null),xbtn(()=>{sel=null;view='home';mark();render()})),
      h('dl',{cls:'facts'},...f('limit',x.t==='r'&&x.v?`${x.v} ${T('kmh')}`:0),...f('ago',x.t==='q'?`${Math.max(0,Math.round((Date.now()-x.at)/60000))} ${T('minago')}`:0),...f('height',ev),...f('people',x.p?num(x.p):0),...f('phone',x.ph),...f('site',x.w&&/^https?:/.test(x.w)?h('dd',{dir:'ltr'},h('a',{href:x.w,target:'_blank',rel:'noopener'},x.w.replace(/^https?:\/\/(www\.)?/,'').split('/')[0])):0),...f('coords',`${x.c[1].toFixed(5)}, ${x.c[0].toFixed(5)}`)),
      h('div',{cls:'acts'},h('button',{cls:'go',on:()=>plan('b',x)},T('to')),h('button',{on:()=>plan('a',x)},T('from')),
        ...(x.t==='u'?[h('button',{on:()=>form({id:x.id,name:x.n[0],kind:x.k,phone:x.ph,note:x.note,c:x.c})},T('edit')),delBtn(x)]:[h('button',{on:()=>form({c:x.c,name:x.n?nm(x.n):'',phone:x.ph||''})},T('keep')),x.t==='r'&&canEdit()&&rdDel(x),...(x.t==='q'?voteBtns(x):[]),canEdit()&&(x.ref||x.aid)&&h('button',{on:()=>openFix(x)},T('fix')),canEdit()&&x.t==='m'&&h('button',{on:()=>openFix({c:x.c})},T('addall'))]),cb));
    if(x.t==='r'&&x.k==='light'){const top=out.findIndex(e=>e?.classList?.contains('head'))+1;if(canEdit())out.splice(top,0,timerBox(x,null));if(!timed(x))out.splice(top,0,h('div',{cls:'untimed'},h('p',{},T('notimer')),h('button',{type:'button','aria-pressed':String(demo===refOf(x.c)),on:()=>{demo=demo===refOf(x.c)?null:refOf(x.c);setArms();render()}},T(demo===refOf(x.c)?'demooff':'demoon'))))}
    if(x.t==='m'&&self.dzReports)out.push(h('h3',{},T('report')),repBtns(k=>sendReport(k,x.c)));
    if(x.note)out.splice(2,0,h('p',{cls:'note',dir:'auto'},x.note))}
  else if(view==='route'){const nmE=e=>e?(e.n?nm(e.n):T('point')):T('pick'),end=k=>h('button',{'aria-pressed':String(rt.on===k),on:()=>{rt.on=rt.on===k?null:k;render()}},h('span',{},T(k)),nmE(rt[k]));
    out.push(h('div',{cls:'head'},h('h2',{},T('route')),xbtn(home)),h('div',{cls:'ends'},h('div',{},end('a'),end('b')),h('button',{cls:'swap','aria-label':T('swap'),on:()=>{[rt.a,rt.b]=[rt.b,rt.a];if(rt.on&&!(rt.a&&rt.b))rt.on=rt.a?'b':'a';mark();rt.a&&rt.b?go():render()}},svg('M8 4v16M8 20l-4-4M8 20l4-4M16 20V4M16 4l-4 4M16 4l4 4'))));
    if(rt.a&&rt.b){const r=rt.r;if(r===undefined)out.push(h('p',{cls:'soft',style:'margin-top:16px'},T('wait')));else if(!r)out.push(h('p',{cls:'soft',style:'margin-top:16px'},T('noroute')));else{
      out.push(h('div',{cls:'big'},h('strong',{},time(r.t)),h('span',{},km(r.d))));
      if(rt.ways?.length>1)out.push(h('div',{cls:'ways',role:'group'},...rt.ways.map(x=>{const q=Math.round((x.t-rt.ways[0].t)/60);return h('button',{'aria-pressed':String(x===r),on:()=>takeWay(x)},h('b',{},time(x.t)),h('span',{},x===rt.ways[0]?T('best'):q<1?T('sametime'):`+${q} ${T('moremin')}`),h('small',{},`${km(x.d)} · ${lightsN(x.lights)}`))})));
      const on=along(r);out.push(h('div',{cls:'onway'},...Object.keys(RD).map(k=>h('span',{title:T(k)},rdDot(k),h('b',{},self.dzHost?.counts&&k!=='light'?'?':String(on.filter(x=>x.k===k).length)),h('small',{},T(k))))),h('div',{cls:'acts',style:'margin-top:12px'},h('button',{cls:'go',on:startDrive},T('drive')),h('button',{on:()=>{if(self.dzHost&&!dzHost.active()){dzHost.show();return}Voice.wake();if(lang==='ku')Voice.load();begin(rt.r,true)}},T('seeprev'))),h('p',{cls:'msg',id:'gpsmsg',role:'status'}));if(r.e)out.push(...profile(r.e));
      if(r.turns.length)out.push(h('details',{cls:'steps'},h('summary',{},`${T('steps')} (${r.turns.length})`),h('ol',{},...r.turns.map(t=>h('li',{},arrow(t.type),h('span',{},turnText(t),t.n!=null&&h('small',{dir:'auto'},nm(D.names[t.n]))),h('span',{cls:'soft'},km(t.at)))))));
      const m=new Map;r.ways.forEach(x=>{if(x.n!=null){const k=nm(D.names[x.n]);m.set(k,(m.get(k)||0)+x.d)}});const l=[...m].filter(x=>x[1]>Math.max(300,r.d*.02)).slice(0,8);
      if(l.length)out.push(h('h3',{},T('via')),h('ul',{cls:'way'},...l.map(([n,d])=>h('li',{},h('span',{dir:'auto'},n),h('span',{},km(d))))));
      out.push(h('p',{cls:'soft',style:'margin-top:10px'},T('est')))}}}
  else{const fit=k=>()=>{history.replaceState(null,'','#'+k);map.fitBounds(BOX[k],{padding:pad(),pitch:three?55:0,animate:!still});if(!wide())b.classList.add('shut')};
    out.push(h('div',{cls:'cities'},...['duhok','zakho','all'].map(k=>h('button',{on:fit(k)},T(k)))),
      h('div',{cls:'head',style:'margin-top:18px'},h('h3',{style:'margin:0'},T('rd')),h('label',{cls:'sw'},(()=>{const i=h('input',{type:'checkbox',id:'rdshow'});i.checked=showRd;i.onchange=()=>{showRd=i.checked;map.setLayoutProperty('rd','visibility',showRd?'visible':'none')};return i})(),T('show'))),
      h('table',{},h('thead',{},h('tr',{},h('th'),...['duhok','zakho','region'].map(k=>h('th',{scope:'col'},T(k))))),h('tbody',{},...Object.keys(RD).map(k=>h('tr',{},h('th',{scope:'row'},rdDot(k),T(k)),...[AREA.duhok,AREA.zakho,null].map((a,i)=>h('td',{},String(details.filter(x=>x.k===k&&(!a||x.c[0]>a[0]&&x.c[0]<a[2]&&x.c[1]>a[1]&&x.c[1]<a[3])).length+(self.dzHost?.counts?.[k]?.[i]||0)))))))),
      h('div',{cls:'acts col',style:'margin-top:10px'},h('button',{cls:'go',on:startDrive},T('drive')),h('button',{on:openTimers},svg('M9 2h6M12 6a8 8 0 1 0 0 16a8 8 0 0 0 0-16M12 10v4l2.500 2'),T('timers')),(!self.dzHost||dzHost.admin())&&h('button',{id:'survey',on:startSurvey},svg('M12 5v14M5 12h14'),T('rdadd'))),self.dzHost&&!dzHost.active()&&h('p',{cls:'soft locked'},T(dzHost.native?'lockedapp':'locked')),h('p',{cls:'msg',id:'gpsmsg',role:'status'}),
      h('h3',{style:'margin-top:4px'},T('mine')),mine.length?h('ul',{cls:'list'},...mine.map(x=>row(x,()=>open(x)))):h('p',{cls:'soft'},T(mState==='ok'?'addhint':mState==='wait'?'mwait':'moff')),
      h('div',{cls:'acts',style:'margin-top:10px'},h('button',{on:startAdd},svg('M12 5v14M5 12h14'),T('add'))),h('h3',{},T('show')),
      h('div',{cls:'cats'},...['sight','food','cafe','hotel','health','shop','fuel','service','school','worship','bank','lot','gov','peak'].map(k=>h('button',{'aria-pressed':String(cat===k),on:()=>{cat=cat===k?null:k;setCat();render()}},dot(k),T(k)))));
    if(cat&&D.places){const c=map.getCenter(),l=D.places.filter(p=>p.k===cat).map(p=>[Router.dist([c.lng,c.lat],p.c),p]).sort((a,b)=>a[0]-b[0]).slice(0,40);out.push(h('h3',{},T(cat)),h('ul',{cls:'list'},...l.map(([,p])=>row({t:'p',...p},()=>open({t:'p',...p})))))}
    else out.push(h('h3',{},T('visit')),h('ul',{cls:'list'},...sightRows.map(x=>row(x,()=>open(x)))));
    out.push(h('h3',{},T('colour')),h('div',{cls:'tints'},...Object.keys(TINT).map(k=>{const b=h('button',{'aria-label':k,'aria-pressed':String(tint===k),on:()=>{tint=k;store.set('dz-tint',k);restyle();render(true)}});b.style.background=TINT[k][0];return b})),
      h('div',{cls:'acts',style:'margin-top:16px'},h('button',{on:()=>{Voice.wake();const q=sound;sound=true;tell(['in200','turnl'],`${T('inm')} ${km(200)}, ${T('turnl')}`,'turn',true);sound=q}},svg('M4 9h4l5-4v14l-5-4H4zM17 8a6 6 0 0 1 0 8'),T('hear'))),
      self.dzExport&&h('div',{cls:'acts',style:'margin-top:16px'},(()=>{const b=h('button',{on:async()=>{try{await navigator.clipboard.writeText(dzExport());b.textContent=T('copied')}catch{}}},T('copymine'));return b})()));
    out.push(h('p',{cls:'soft',style:'margin-top:16px'},T('about')),self.DZ_FREE&&h('p',{style:'margin-top:8px'},h('a',{href:'privacy.html',style:'color:inherit'},T('privacy'))))}
  const st=b.scrollTop,same=b.dataset.v===view+(q?'q':'');b.replaceChildren(...out.filter(Boolean));b.dataset.v=view+(q?'q':'');b.scrollTop=same?st:0}
function delBtn(x){let armed=false;const b=h('button',{on:async()=>{if(!armed){armed=true;b.textContent=T('del2');b.classList.add('warn');setTimeout(()=>{armed=false;b.textContent=T('del');b.classList.remove('warn')},4000);return}
  b.disabled=true;try{const db=await dbReady;if(!db)throw Error('no db');await db.doc('places/'+x.id).delete();sel=null;view='home';mark();setMine(mine.filter(p=>p.id!==x.id))}catch(e){console.warn(e);b.disabled=false;b.after(h('p',{cls:'msg',role:'status'},T('nosave')))}}},T('del'));return b}
function plan(k,x){const o=k==='a'?'b':'a';if(!rt[o]){rt.on=o}rt[k]=x;view='route';sel=null;mark();rt.a&&rt.b?(rt.on=null,go()):render()}
function words(){document.documentElement.lang=lang;document.dir=lang==='en'?'ltr':'rtl';document.querySelectorAll('[data-t]').forEach(e=>e.textContent=T(e.dataset.t));$('q').placeholder=T('search');$('q').setAttribute('aria-label',T('search'));$('me').setAttribute('aria-label',T('me'));document.querySelectorAll('#lang button').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.l===lang)));if(drv)labelsHud()}
document.querySelectorAll('#lang button').forEach(b=>b.onclick=()=>{const was=document.dir;lang=b.dataset.l;store.set('dz-lang',lang);words();if(wide()&&was!==document.dir)map.panBy([document.dir==='rtl'?330:-330,0],{animate:!still});labels();render(true)});
$('q').oninput=()=>{$('body').classList.remove('shut');render()};
$('q').onkeydown=e=>{if(e.key==='Enter'){const r=search($('q').value);if(r[0]){$('q').value='';$('q').blur();open(r[0])}}if(e.key==='Escape'){$('q').value='';render()}};
/* ---- where am I: a blue dot that moves with the phone, until it is switched off ---- */
let me=null;
function meOff(){if(!me)return;clearTimeout(me.t);if(me.w!=null)navigator.geolocation.clearWatch(me.w);me.m?.remove();me=null;$('me').setAttribute('aria-pressed','false')}
const meGo=()=>map.flyTo({center:me.c,zoom:Math.max(map.getZoom(),16.200),offset:shift(),speed:1.800,essential:false});
// the pale circle shows how sure the phone is, in real size on the map
const meSize=()=>{if(me?.m){const r=me.a/(78271.5*Math.cos(me.c[1]*Math.PI/180)/2**map.getZoom());me.ring.style.width=me.ring.style.height=Math.min(900,r*2).toFixed(0)+'px';me.ring.hidden=r<14}};
function meOn(){if(!navigator.geolocation){toast(T('nome'));return}const M=me={w:null};$('me').setAttribute('aria-pressed','true');toast(T('gps'));
  const no=e=>{if(me!==M||M.c)return;meOff();toast(T(e?.code===1||/denied/i.test(e?.message||'')?'medenied':'nome'))};M.t=setTimeout(no,30000);
  const yes=p=>{if(me!==M)return;const c=[p.coords.longitude,p.coords.latitude];if(!Number.isFinite(c[0])||!Number.isFinite(c[1]))return;const first=!M.c;M.c=c;M.a=p.coords.accuracy||0;
    if(first){clearTimeout(M.t);if(c[0]<41.2||c[0]>45.3||c[1]<36.05||c[1]>37.95){meOff();toast(T('meout'));return}
      M.ring=h('i',{});M.m=new maplibregl.Marker({element:h('div',{cls:'me',role:'img','aria-label':T('me')},M.ring,h('b',{}))}).setLngLat(c).addTo(map);$('toast').hidden=true;meGo()}else M.m.setLngLat(c);meSize()};
  try{M.w=navigator.geolocation.watchPosition(yes,no,{enableHighAccuracy:true,maximumAge:5000,timeout:25000})}catch(e){no(e)}}
// first tap finds you, a tap when you have moved the map away comes back, and a tap when you are in the middle switches it off
$('me').onclick=()=>{if(!me){meOn();return}if(!me.c){meOff();$('toast').hidden=true;return}const a=map.project(me.c),b=map.project(map.getCenter()),s=shift();Math.hypot(a.x-b.x-s[0],a.y-b.y-s[1])<70&&map.getZoom()>15.5?meOff():meGo()};
map.on('zoom',meSize);document.addEventListener('visibilitychange',()=>{if(document.hidden)meOff()});
$('zin').onclick=()=>map.zoomIn();$('zout').onclick=()=>map.zoomOut();$('north').onclick=()=>map.easeTo({bearing:0,pitch:three?55:0});
map.on('rotate',()=>$('north').firstElementChild.style.rotate=-map.getBearing()+'deg');
$('d3').onclick=()=>{three=!three;$('d3').setAttribute('aria-pressed',String(three));map.setTerrain(three?{source:'dem3',exaggeration:1.300}:null);
  for(const l of['bld','bld2'])map.setLayoutProperty(l,'visibility',three?'none':'visible');for(const l of['bduhok3','bzakho3'])map.setLayoutProperty(l,'visibility',three?'visible':'none');
  map.easeTo({pitch:three?60:0,bearing:three?-18:0,duration:still?0:1200})};
map.on('click',e=>{if(drv)return;if(view==='survey'){dropRd(e);return}if(view==='form'){edit.c=[e.lngLat.lng,e.lngLat.lat];mark();return}const p=e.point,f=map.queryRenderedFeatures([[p.x-6,p.y-6],[p.x+6,p.y+6]],{layers:['alt','rep','arms','mine','mlab','rd','pin','poi','lots','bname','city','town','village','hood','rlab'].filter(l=>map.getLayer(l))})[0];
  if(f&&f.layer.source==='alt'&&view==='route'&&rt.ways)takeWay(rt.ways[f.properties.x]);
  else if(f&&f.layer.source==='mine')open(mine[f.properties.x],false);
  else if(f&&f.layer.source==='arms')open(details[f.properties.x]);
  else if(f&&f.layer.source==='rep')open(reports[f.properties.x],false);
  else if(f&&f.layer.source==='rlab')open({t:'n',ref:'r'+f.properties.x,n:D.names[f.properties.x],c:[e.lngLat.lng,e.lngLat.lat]},false);
  else if(f&&f.layer.source==='rd')open(details[f.properties.x],f.properties.k==='light');
  else if(f&&f.layer.source==='poi')open({t:'p',...D.places[f.properties.x]},false);
  else if(f&&f.layer.source==='settle')open({t:'s',...D.settlements[f.properties.x]},false);
  else open({t:'m',c:[e.lngLat.lng,e.lngLat.lat]},false)});
for(const l of['mine','mlab','rd','pin','poi','city','town','village','hood']){map.on('mouseenter',l,()=>map.getCanvas().style.cursor='pointer');map.on('mouseleave',l,()=>map.getCanvas().style.cursor='')}
addEventListener('hashchange',()=>{const k=location.hash.slice(1);if(BOX[k])map.fitBounds(BOX[k],{padding:pad(),animate:!still})});
/* ---- lights, bumps and cameras ---- */
const refOf=c=>c[0].toFixed(5)+','+c[1].toFixed(5);
function setRd(){if(!D.signals)return;details=[...D.signals.map(s=>({t:'r',k:'light',c:s.c})).filter(x=>!hidden.has(refOf(x.c))),...added];put('rd',fc(details.map((x,i)=>feat('Point',x.c,{k:x.k,x:i,a:x.k==='light'&&armsOf(x).length?1:0}))));
  if(map.getZoom()>16)setArms();
  if(sel?.t==='r'&&!details.some(x=>refOf(x.c)===refOf(sel.c)&&x.k===sel.k)){sel=null;if(view==='place')view='home';mark();render()}}
const graph=()=>{if(!Router.ready()&&D.minor)Router.build(unpack());return Router.ready()};
// the painted lines come in the first time someone is close enough to see them
function markings(){if(D.lanes)return;D.lanes=1;
  load('lanes').then(a=>hand('lane','lane',a)).catch(e=>{console.warn(e);D.lanes=0});
  load('crossings').then(a=>put('zebra',fc(a.map(z=>feat('Point',z.c,{b:z.b,k:z.k})))),()=>{})}
map.on('zoomend',()=>{if(map.getZoom()>14.6)markings()});
const newId=()=>Date.now().toString(36)+Math.random().toString(36).slice(2,8);
function startSurvey(){cat=null;setCat();view='survey';sel=null;undo=[];rdMsg='';showRd=true;map.setLayoutProperty('rd','visibility','visible');mark();render();$('body').classList.remove('shut')}
function surveyView(){
  const kinds=h('div',{cls:'kinds',role:'group','aria-label':T('type')},...Object.keys(RD).map(k=>h('button',{type:'button','aria-pressed':String(tool===k),on:()=>{tool=k;render()}},rdDot(k),T(k+'1'))));
  const lim=h('input',{id:'rdlimit',inputmode:'numeric',type:'number',min:10,max:140,step:10});lim.value=camLimit;lim.oninput=()=>camLimit=lim.value;
  return[h('div',{cls:'head'},h('h2',{},T('rdadd')),xbtn(home)),h('p',{cls:'soft',style:'margin-top:6px'},T('rdhint')),kinds,tool==='cam'&&h('label',{cls:'field'},h('span',{},T('rdlimit'),h('small',{},` (${T('optional')})`)),lim),
    h('p',{cls:'msg ok',id:'rdmsg',role:'status'},rdMsg),pasteBox(),h('div',{cls:'acts'},h('button',{cls:'go',on:home},T('done')),h('button',{on:undoRd,...(undo.length?{}:{disabled:''})},T('undo')))].filter(Boolean)}
const say=t=>{rdMsg=t;const e=$('rdmsg');if(e)e.textContent=t};
async function dropRd(e){
  const c=[e.lngLat.lng,e.lngLat.lat];if(map.getZoom()<15){say(T('rdzoom'));map.easeTo({center:c,zoom:16.500,offset:shift(),animate:!still});return}
  say(T('saving'));const k=tool,ok=await addRd(k,c,+camLimit);rdMsg=ok?`${T('rdsaved')}: ${T(k+'1')} (${details.filter(y=>y.k===k).length})`:T('nosave');if(view==='survey')render()}
async function addRd(k,c,lim){
  const s=graph()?Router.near(c):null,p=s&&s.away<25?s.c:c,id=newId(),d={kind:k,lng:+p[0].toFixed(6),lat:+p[1].toFixed(6),at:new Date().toISOString()};if(k==='cam'&&lim>=10&&lim<=140)d.limit=lim;
  const x={t:'r',id,k,c:[d.lng,d.lat],v:d.limit};added.push(x);setRd();
  try{const db=await dbReady;if(!db)throw Error('no db');await db.doc('roads/'+id).set(d);undo.push(id);return true}
  catch(q){console.warn(q);added=added.filter(y=>y.id!==id);setRd();return false}}
async function undoRd(){const id=undo.pop();if(!id)return;try{const db=await dbReady;await db.doc('roads/'+id).delete();added=added.filter(y=>y.id!==id);setRd();rdMsg=''}catch(q){undo.push(id);rdMsg=T('nosave')}render()}
function rdDel(x){const b=h('button',{on:async()=>{b.disabled=true;try{const db=await dbReady;if(!db)throw Error('no db');
  if(x.id){await db.doc('roads/'+x.id).delete();added=added.filter(y=>y.id!==x.id)}else{const ref=refOf(x.c);await db.doc('roads/hide-'+ref.replace(/[.,]/g,'_')).set({kind:'hide',ref});hidden.add(ref)}setRd()}
  catch(q){console.warn(q);b.disabled=false;b.after(h('p',{cls:'msg',role:'status'},T('nosave')))}}},T(x.id?'del':'gone'));return b}
// where a point falls along a route: [metres from the start, metres off the line]
function project(r,p,from=0,to=r.line.length-1){let best=1e12,at=0,w=0;const cx=Math.cos(p[1]*Math.PI/180);
  for(let i=Math.max(1,from);i<=to;i++){const a=r.line[i-1],b=r.line[i],ax=(a[0]-p[0])*cx,ay=a[1]-p[1],dx=(b[0]-a[0])*cx,dy=b[1]-a[1],l=dx*dx+dy*dy,t=l?Math.max(0,Math.min(1,-(ax*dx+ay*dy)/l)):0,d=(ax+t*dx)**2+(ay+t*dy)**2;if(d<best){best=d;at=r.at[i-1]+(r.at[i]-r.at[i-1])*t;w=i}}
  return[at,Math.sqrt(best)*111320,w]}
function along(r){let x0=99,x1=0,y0=99,y1=0;for(const p of r.line){x0=Math.min(x0,p[0]);x1=Math.max(x1,p[0]);y0=Math.min(y0,p[1]);y1=Math.max(y1,p[1])}const e=.0005;
  return[...details,...reports].filter(x=>x.c[0]>x0-e&&x.c[0]<x1+e&&x.c[1]>y0-e&&x.c[1]<y1+e).map(x=>{const[at,off]=project(r,x.c);return{...x,at,off}}).filter(x=>x.off<(x.k==='light'?30:15)).sort((a,b)=>a.at-b.at)}

/* ---- driving ---- */
const bearing=(a,b)=>{const q=Math.cos(a[1]*Math.PI/180);return(Math.atan2((b[0]-a[0])*q,b[1]-a[1])*180/Math.PI+360)%360};
const turn=(a,b)=>Math.abs((a-b+540)%360-180);
const pointAt=(r,m)=>{let lo=1,hi=r.at.length-1;while(lo<hi){const c=lo+hi>>1;r.at[c]<m?lo=c+1:hi=c}const s=r.at[lo]-r.at[lo-1],f=s?Math.max(0,Math.min(1,(m-r.at[lo-1])/s)):0,a=r.line[lo-1],b=r.line[lo]||a;return[[a[0]+(b[0]-a[0])*f,a[1]+(b[1]-a[1])*f],lo]};
const segAt=(r,i)=>{let s=r.segs[0];for(const q of r.segs){if(q.i<i)s=q;else break}return s};
// the light nearest to me, or to the middle of the map, with the timing tool open
function openTimers(){const m=map.getCenter(),c=me?.c||[m.lng,m.lat];const x=details.filter(x=>x.k==='light').map(x=>[Router.dist(c,x.c),x]).sort((a,b)=>a[0]-b[0])[0]?.[1];if(x){open(x);const t=document.querySelector('.timer');if(t){t.open=true;t.scrollIntoView({block:'start'})}}}
function startDrive(){
  if(drv)return;if(self.dzHost&&!dzHost.active()){dzHost.show();return}const r=view==='route'&&rt.r?rt.r:null,b=this,msg=$('gpsmsg');
  Voice.wake();if(lang==='ku')Voice.load();
  const fail=()=>{b.disabled=false;if(r)begin(r,true);else if(msg)msg.textContent=T('nogps')};
  if(!navigator.geolocation){fail();return}
  b.disabled=true;if(msg)msg.textContent=T('gps');let done=false;const once=f=>v=>{if(!done){done=true;clearTimeout(t);f(v)}};const t=setTimeout(once(fail),60000);
  try{navigator.geolocation.getCurrentPosition(once(p=>{b.disabled=false;begin(r,false,p)}),once(fail),{enableHighAccuracy:true,timeout:14000})}catch{once(fail)()}}
const CAR='<svg viewBox="0 0 48 88"><defs><linearGradient id="cg" x1="0" x2="1"><stop offset="0" stop-color="#aab3c4"/><stop offset=".22" stop-color="#fff"/><stop offset=".78" stop-color="#e9edf5"/><stop offset="1" stop-color="#8d97ab"/></linearGradient></defs><ellipse cx="24" cy="47" rx="23" ry="41" fill="#0007"/><rect x="5" y="4" width="38" height="78" rx="14" fill="url(#cg)"/><path d="M10 28q14-9 28 0l-3 11q-11-4-22 0z" fill="#1c2436"/><path d="M12 42h24v20H12z" fill="#2d3850"/><path d="M12 64q12 5 24 0l3 9q-15 6-30 0z" fill="#1c2436"/><path d="M7 77q17 7 34 0v3q-17 6-34 0z" fill="#ff3b3b"/><path d="M9 9q4-3 9-3l-1 4q-5 0-8 3zM39 9q-4-3-9-3l1 4q5 0 8 3z" fill="#fff6c9"/><path d="M2 32l5-1v5l-5 1zM46 32l-5-1v5l5 1z" fill="#c5ccda"/></svg>';
function begin(r,sim,p){
  meOff();graph();markings();const ring=h('div',{cls:'ring'},...['north','east','south','west'].map(k=>h('i',{cls:k},lang==='en'?T(k)[0]:T(k))));
  drv={r,sim,on:r?along(r):[],at:0,w:0,speed:0,head:null,last:null,off:0,rung:new Set,now:Date.now(),flat:false,over:false,lm:new Map,vm:0,vc:null,z:null,ft:performance.now(),hudAt:0,
    st:{c:null,head:0,size:1,brake:0,lights:[],trees:[],chev:[]},ring:new maplibregl.Marker({element:ring})};
  const d=drv;document.documentElement.classList.add('driving');document.querySelector('.maplibregl-ctrl-attrib')?.classList.remove('maplibregl-compact-show');$('hud').hidden=false;pins.forEach(m=>m.remove());$('simnote').hidden=!sim;$('turn').hidden=!r;$('rail').hidden=!r;$('park').hidden=!r;labelsHud();restyle();

  map.moveLayer('rlab','route-glow');
  try{self.DZScreen?.awake(true)}catch{}
  try{navigator.wakeLock?.request('screen').then(l=>{if(drv)drv.lock=l;else l.release()}).catch(()=>{})}catch{}
  // the 3D car and signals; if this phone cannot draw them, flat drawings take their place
  const flat=e=>{console.warn('3D',e);if(drv!==d)return;const el=h('div',{cls:'car'});el.innerHTML=CAR.replace('<svg ','<svg preserveAspectRatio="none" ');d.car=new maplibregl.Marker({element:el,rotationAlignment:'map',pitchAlignment:'map'});if(d.pos)d.car.setLngLat(d.pos).addTo(map);labelsHud()};
  (self.DriveScene?DriveScene.load():Promise.reject(Error('missing'))).then(()=>{if(drv!==d)return;try{d.scene=DriveScene.layer(d.st);map.addLayer(d.scene)}catch(e){d.scene=null;flat(e)}},flat);
  if(!D.trees)load('trees').then(a=>{D.trees=dec(a[0].g)},()=>{});
  rail();
  if(sim){d.head=bearing(r.line[0],pointAt(r,20)[0]);place(r.line[0],segAt(r,1))}
  else{fix(p);d.watch=navigator.geolocation.watchPosition(fix,()=>{},{enableHighAccuracy:true,maximumAge:500})}
  if(r)tell(['start'],T('sayready'),'ok');
  setArms();requestAnimationFrame(frame)}
const ease=(dt,k)=>1-Math.exp(-dt*k),swing=(a,b)=>((b-a+540)%360+360)%360-180;
/* one step of the picture: the car glides between GPS positions, and the camera follows softly behind it */
function frame(t){const d=drv;if(!d)return;requestAnimationFrame(frame);const dt=Math.min(.12,Math.max(.001,(t-d.ft)/1000));d.ft=t;if(!d.sim)d.now=Date.now();
  if(d.sim&&!d.done){const L=d.on.find(x=>x.k==='light'&&x.at>d.at-5);simulate(dt*(L&&L.at-d.at<220?1:3));if(!drv)return}
  // a phone that cannot keep up gets a lighter picture, in two steps
  if(!self.dzFull&&d.lite!==2&&!document.hidden){d.avg=(d.avg??dt)+(dt-(d.avg??dt))*.02;d.fr=(d.fr||0)+1;if(d.fr>120&&d.avg>.048){d.fr=0;d.avg=null;d.lite=(d.lite||0)+1;if(d.lite===1){map.setPixelRatio(Math.min(devicePixelRatio,1.250));d.st.trees=[]}else for(const l of['bduhok3','bzakho3','route-glow'])map.setLayoutProperty(l,'visibility','none')}}
  if(!d.pos)return;const V=innerHeight,v0=d.sv??d.speed;d.sv=v0+(d.speed-v0)*ease(dt,3);const acc=(d.speed-(d.pv??d.speed))/dt;d.pv=d.speed;d.br=(d.br||0)+((acc<-5||d.speed<1.5?1:0)-(d.br||0))*ease(dt,6);
  let c,H;const lead=Math.min(1.600,(t-(d.fixT||t))/1000);
  if(d.r&&!d.offroad){const goal=Math.min(d.r.d,d.at+(d.sim?0:d.speed/3.6*lead)),gap=goal-d.vm;if(Math.abs(gap)>90||d.sim)d.vm=goal;else d.vm+=Math.max(0,d.speed/3.6*dt+gap*ease(dt,1.600));d.vm=Math.min(d.r.d,d.vm);
    c=pointAt(d.r,d.vm)[0];const a=pointAt(d.r,Math.max(0,d.vm-4))[0],b=pointAt(d.r,Math.min(d.r.d,d.vm+7))[0];if(Router.dist(a,b)>1)d.want=bearing(a,b);const f=pointAt(d.r,Math.min(d.r.d,d.vm+Math.max(24,d.speed*.6)))[0];if(Router.dist(c,f)>4)d.look=bearing(c,f)}
  else{const q=d.speed/3.6*lead,h0=(d.head||0)*Math.PI/180,g=[d.pos[0]+Math.sin(h0)*q/(111320*Math.cos(d.pos[1]*Math.PI/180)),d.pos[1]+Math.cos(h0)*q/111320];if(!d.vc||Router.dist(d.vc,g)>90)d.vc=g;else{const e=ease(dt,3);d.vc=[d.vc[0]+(g[0]-d.vc[0])*e,d.vc[1]+(g[1]-d.vc[1])*e]}c=d.vc;d.want=d.look=d.head||0}
  H=d.want??d.head??0;d.ch=d.ch==null?H:d.ch+swing(d.ch,H)*ease(dt,6);d.cb=d.cb==null?(d.look??H):d.cb+swing(d.cb,d.look??H)*ease(dt,2.400);
  const next=d.r?(d.r.turns.find(x=>x.at>d.at+4)?.at??1e9)-d.at:1e9,zw=d.flat?16.900:d.sv>90?16.500:d.sv>62&&next>260?17.100:next<130?18.250:17.800,pw=d.flat?0:67;d.z=d.z==null?zw:d.z+(zw-d.z)*ease(dt,.9);d.p=d.p==null?pw:d.p+(pw-d.p)*ease(dt,2.500);
  if(!d.over)map.jumpTo({center:c,bearing:d.cb,pitch:d.p,zoom:d.z,padding:{top:V*(d.flat?.2:.4),bottom:0,left:0,right:0}});
  const z=map.getZoom(),mpp=78271.5*Math.cos(c[1]*Math.PI/180)/2**z,S=d.st;S.c=c;S.head=d.ch;S.brake=d.br;S.size=(d.over?30:d.flat?34:60)*mpp/2.540;S.path=(z<17?30:30*2**((z-17)*.8))*mpp;
  if(d.r){const p=still?.5:(t/1000*.32)%1;S.chev=d.over?[]:[0,1,2,3].map(i=>{const m=d.vm+S.size*4+(i+p)*S.size*7.500;if(m>d.r.d-6)return null;const[a]=pointAt(d.r,m),[b]=pointAt(d.r,m+S.size);return{c:a,head:bearing(a,b),o:Math.max(0,Math.min(1,(i+p)*2,(4-i-p)*1.200))}});turnArrow(d)}
  if(D.trees&&!d.lite&&(!d.tr||Router.dist(d.tr,c)>40)){d.tr=c;S.trees=D.trees.map(q=>[Math.abs(q[0]-c[0])+Math.abs(q[1]-c[1]),q]).filter(q=>q[0]<.0062).sort((a,b)=>a[0]-b[0]).slice(0,160).map(q=>q[1])}
  d.vpos=c;d.ring.setLngLat(c);d.car?.setLngLat(c).setRotation(d.ch);const B=map.getBearing(),R=d.over||d.flat?56:88,q=d.over||d.flat?1:.42;d.ring.getElement().childNodes.forEach((e,i)=>{const a=(i*90-B)*Math.PI/180;e.style.transform=`translate(-50%,-50%) translate(${Math.sin(a)*R}px,${-Math.cos(a)*R*q}px)`});
  lamps();if(d.over)map.triggerRepaint()}
function simulate(dt){const d=drv,r=d.r;d.now+=dt*1000;const [,i]=pointAt(r,d.at),s=segAt(r,i);let want=(s.v||Router.kmh(s.k))*.97;
  const b=d.on.find(x=>x.k==='bump'&&x.at>d.at-5&&x.at<d.at+60);if(b)want=Math.min(want,18);const a=pointAt(r,Math.min(r.d,d.at+45))[0],p0=pointAt(r,d.at)[0],q=pointAt(r,Math.max(0,d.at-25))[0];if(d.at>30&&turn(bearing(q,p0),bearing(p0,a))>40)want=Math.min(want,28);want=Math.min(want,8+Math.sqrt(Math.max(0,r.d-d.at))*6);
  const L=d.on.find(x=>x.k==='light'&&(x.stop??x.at)>d.at+3),st=L&&lightNow(L);if(st&&!st.go){const q=(L.stop??L.at)-d.at-7;if(q<70)want=Math.min(want,q<=1?0:q*.9)}
  d.speed=Math.max(0,d.speed+Math.max(-38*dt,Math.min(9*dt,want-d.speed)));d.at=Math.min(r.d,d.at+d.speed/3.6*dt);const[c]=pointAt(r,d.at),n=pointAt(r,Math.min(r.d,d.at+18))[0];if(d.at<r.d-2)d.head=bearing(c,n);d.pos=c;if(performance.now()-d.hudAt>240||d.at>=r.d-3){d.hudAt=performance.now();place(c,s)}if(d.at>=r.d-3)arrive()}
function fix(p){const d=drv;if(!d||d.sim)return;const c=[p.coords.longitude,p.coords.latitude],t=p.timestamp;let v=p.coords.speed;
  if(d.last){const m=Router.dist(d.last.c,c),s=(t-d.last.t)/1000;if((v==null||v<0)&&s>0)v=m/s;if(m>4)d.head=p.coords.heading>=0&&p.coords.heading!=null?p.coords.heading:bearing(d.last.c,c);if(m>4||s>4)d.last={c,t}}else d.last={c,t};
  if(v!=null&&v>=0&&v<90)d.speed=v*3.6;d.fixT=performance.now();d.offroad=!!d.r
  let s=null,at=c;
  if(d.r){let[m,off,w]=project(d.r,c,d.w-5,Math.min(d.r.line.length-1,d.w+400));if(off>50)[m,off,w]=project(d.r,c);
    if(off<50){d.off=0;d.offroad=false;d.at=m;d.w=w;s=segAt(d.r,w);at=pointAt(d.r,m)[0];if(m>=d.r.d-25){place(at,s);arrive();return}}
    else if(++d.off>=3){d.off=0;const r=Router.find(c,rt.b.c);if(r){d.r=r;rt.r=r;rt.a={t:'m',c};newWay(r);tell(['reroute'],T('sayreroute'),'ok',true)}}}
  if(!s&&Router.ready()){const n=Router.near(c);if(n.away<30)s=n}
  place(at,s)}
function newWay(r){const d=drv;d.r=r;rt.r=r;map.setFilter('rlab',style().layers.find(l=>l.id==='rlab').filter);d.on=along(r);d.at=0;d.vm=0;d.w=0;d.rung.clear();d.said=null;d.key=null;put('route',fc([feat('LineString',r.line)]));rail()}
function place(c,s){const d=drv;d.pos=c;if(!d.shown){d.shown=1;d.ring.setLngLat(c).addTo(map);d.car?.setLngLat(c).addTo(map)}
  const v=Math.round(d.speed);
  const next=d.r?d.on.find(x=>x.at>d.at+4&&(x.k!=='light'||!lightNow(x))):[...details,...reports].map(x=>({...x,at:d.at+Router.dist(c,x.c)})).filter(x=>x.at-d.at<600&&(d.head==null||turn(bearing(c,x.c),d.head)<30)&&(x.k!=='light'||d.head==null||!stateAt(x,d.head,Date.now()))).sort((a,b)=>a.at-b.at)[0];
  const m=next?next.at-d.at:1e9,show=next&&m<(next.k==='cam'?600:300),lim=show&&next.k==='cam'&&next.v?next.v:s?.v;
  $('v').textContent=v;$('hud').classList.toggle('over',!!lim&&v>lim+2);$('lim').hidden=!lim;$('lim').textContent=lim||'';
  if(lim&&v>lim+5){d.fast=d.fast||performance.now();if(performance.now()-d.fast>2500&&performance.now()-(d.told||-1e6)>25000){d.told=performance.now();tell(['slow'],T('slow'),'slow')}}else d.fast=0;
  const st=s&&s.n!=null?nm(D.names[s.n]):'';$('street').textContent=st;$('street').hidden=!st;const a=$('alert');a.hidden=!show;a.dataset.k=show?next.k:'';
  if(show){const key=next.k+refOf(next.c);if(a.dataset.key!==key){a.dataset.key=key;$('aicon').replaceChildren(rdDot(next.k))}$('atext').textContent=T(next.k+'1')+(next.k==='light'?' · '+T('notimer'):'');$('adist').textContent=km(Math.max(10,m));if(!d.rung.has(key)){d.rung.add(key);if(next.k!=='light')tell([next.k],`${T(next.k+'1')}. ${T('inm')} ${km(Math.max(10,m))}`,'alert')}}
  else a.dataset.key='';
  guideTo(d);
  if(d.r){const left=d.r.t*(1-d.at/d.r.d),n=d.on.filter(x=>x.k==='light'&&x.at>d.at).length;$('eta').textContent=`${km(d.r.d-d.at)}  ${time(left)}`+(n?`  ·  ${lightsN(n)}`:'');
    $('arr').textContent=`${T('arrat')} ${new Date(Date.now()+left*1000).toLocaleTimeString('en-GB',{hour:'2-digit',minute:'2-digit'})}`;
    // the path behind the car disappears
    const[q,w]=pointAt(d.r,d.at);put('route',fc([feat('LineString',[q,...d.r.line.slice(w)].length>1?[q,...d.r.line.slice(w)]:[q,q])]));
    const f=Math.min(100,d.at/d.r.d*100);$('here').style.bottom=f+'%';$('ahead').style.height=100-f+'%'}
  else{$('eta').textContent=st||T('clear');$('arr').textContent=''}}
/* trip bar at the side: what is still to come */
function rail(){const r=drv.r;if(!r)return;$('marks').replaceChildren(...drv.on.filter(x=>x.k!=='bump').slice(0,60).map(x=>{const e=h('i',{cls:x.k});e.style.bottom=x.at/r.d*100+'%';return e}))}
/* the white arrow lying on the next turn */
function turnArrow(d){const t=d.r.turns.find(x=>x.at>d.at-5),key=t&&t.at-d.at<700?t.at:null;if(d.key===key)return;d.key=key;if(key==null){put('tarr',empty);return}
  const e=Math.min(d.r.d,(t.to&&t.to<t.at+90?t.to:t.at)+30),L=[];for(let m=Math.max(0,t.at-32);m<e;m+=3)L.push(pointAt(d.r,m)[0]);const z=pointAt(d.r,e)[0],y=L[L.length-1];L.push(z);put('tarr',fc([feat('LineString',L),feat('Point',z,{i:'head',r:bearing(y,z)})]))}

/* ---- traffic light countdowns: only for lights someone has timed in the last 3 hours ---- */
const FRESH=3*36e5,YELLOW=3;
// every light stands at a junction: one signal for each road that leads into it
const ARMS=new Map;
function armsOf(x){const k=refOf(x.c);let a=ARMS.get(k);if(!a&&Router.ready()){a=Router.arms(x.c);ARMS.set(k,a)}return a||[]}
const armNear=(A,h)=>{let b=-1,t=52;A.forEach((a,i)=>{const q=turn(a.dir??a.h,h);if(q<t){t=q;b=i}});return b};
// what one road's light shows now. A junction's roads share one clock, so when one is green the others are red
function armState(J,i,now){const a=J.arms[i];if(a.s==null)return null;const y=J.y??YELLOW,s=((((now-J.at)/1000-a.s)%J.cycle)+J.cycle)%J.cycle;if(s<a.g)return{go:true,left:a.g-s,all:a.g};const red=J.cycle-a.g-y;return s<a.g+y?{go:false,wait:true,left:a.g+y-s,all:y,till:J.cycle-s}:{go:false,left:J.cycle-s,all:red,till:J.cycle-s}}
// examples for the preview only: the roads take turns, one after another
function sample(x){const A=armsOf(x);let h0=0;for(const c of refOf(x.c))h0=h0*31+c.charCodeAt(0)>>>0;const n=Math.max(2,A.length),g=n>3?17:n>2?21:28,step=g+YELLOW+1;return{at:h0%9e4,cycle:step*n,arms:(A.length>1?A.map(a=>a.h):[0,180]).map((h,i)=>({dir:h,s:i*step,g}))}}
// is there a timing for this junction that still counts?
const timed=x=>timings.some(t=>t.ref===refOf(x.c)&&(!t.arms||t.arms.some(a=>a.s!=null))&&Date.now()-t.at<=FRESH&&Date.now()>=t.at-2000);
// the junction whose example timers are switched on, on the ordinary map only
let demo=null;
function stateAt(x,h,now){const d=drv;if(d?.sim||!d&&demo&&demo===refOf(x.c)&&!timed(x)){const J=x.J||=sample(x),i=armNear(J.arms,h);return armState(J,i<0?0:i,now)}
  // the newest timing that covers this road: a whole junction, or one direction saved by an earlier version
  const ref=refOf(x.c);let b=null,J=null,i=0;for(const t of timings){if(t.ref!==ref||now-t.at>FRESH||now<t.at-2000||b&&t.at<=b.at)continue;const q=t.kind==='junction'?armNear(t.arms,h):turn(t.dir,h)<46?0:-1;if(q>=0){b=t;i=q}}
  if(b)J=b.kind==='junction'?b:{at:b.at,cycle:b.cycle,arms:[{s:0,g:b.green}]};return J?armState(J,i,now):null}
function lightNow(x){const d=drv;if(x.dir==null)x.dir=d.r?bearing(pointAt(d.r,Math.max(0,x.at-55))[0],pointAt(d.r,Math.max(1,x.at-22))[0]):d.head||0;return stateAt(x,x.dir,d.sim?d.now:Date.now())}
const RINGC=2*Math.PI*21;
const PILL='<svg class="old" viewBox="0 0 20 44"><rect x="1" y="1" width="18" height="42" rx="7" fill="#1a1e28" stroke="#8c97ad" stroke-width="1.500"/><circle cx="10" cy="10" r="5.200"/><circle cx="10" cy="22" r="5.200"/><circle cx="10" cy="34" r="5.200"/></svg><span hidden><svg class="ringp" viewBox="0 0 50 50"><circle cx="25" cy="25" r="21"/><circle class="p" cx="25" cy="25" r="21"/><path d="M25 14v22M16 23l9-9 9 9"/></svg><b dir="ltr"></b></span>';
const pillFor=(M,k)=>{let m=M.get(k);if(!m){const e=h('div',{cls:'lamp'});e.innerHTML=PILL;$('pills').append(e);m={e,p:e.querySelector('.p'),b:e.querySelector('b'),s:e.querySelector('span'),a:e.querySelector('path')};M.set(k,m)}return m};
const fill=(m,s,cls,rot)=>{m.e.className='lamp '+(s?s.go?'go':s.wait?'wait':'no':'')+cls;m.s.hidden=!s;if(s){const n=String(Math.max(0,Math.ceil(s.left)));if(m.b.textContent!==n)m.b.textContent=n;m.p.style.strokeDashoffset=RINGC*(1-Math.max(0,Math.min(1,s.left/s.all)))}m.a.style.transform=rot?`rotate(${rot}deg)`:''};
// half of a road's drawn width, in metres, so that signals stand at its edge
const roadHalf=(k,z,mpp)=>{const a=[16,15,13,11,9,7,6,6][k]??6,b=[96,90,78,64,54,38,38,38][k]??38,f=Math.max(0,Math.min(1.300,(1.5**(z-16)-1)/2.375));return(a+(b-a)*f)/2*mpp};
const letter=s=>s?s.go?'g':s.wait?'a':'r':null;
const lightAhead=()=>{const d=drv,p=d.vpos||d.pos;let b=null,m=330;for(const x of details){if(x.k!=='light'||Math.abs(x.c[1]-p[1])>.004||Math.abs(x.c[0]-p[0])>.005)continue;const q=Router.dist(p,x.c);if(q<m&&(q<18||turn(bearing(p,x.c),d.head)<48)){m=q;b=x}}return b};
function lamps(){const d=drv;if(!d)return;const L=d.r?d.on.filter(x=>x.k==='light'&&x.at>d.vm-26&&x.at<d.at+900).slice(0,2):[],keep=new Set,z=map.getZoom(),mpp=78271.5*Math.cos(d.vpos[1]*Math.PI/180)/2**z,now=d.sim?d.now:Date.now(),B=map.getBearing();let tip='',top=null;d.st.lights=[];
  const place3=(k,c,hd,off,s,big,cls,rot)=>{keep.add(k);const m=pillFor(d.lm,k);if(d.scene&&!d.over)d.st.lights.push({key:k,c,head:hd,k:letter(s),off,lite:!big});fill(m,s,cls+(d.scene&&!d.over?' three':''),rot);
    let q=null;if(d.scene&&!d.over){const t=d.scene.tips.get(k);if(t)q=[t[0]*innerWidth,t[1]*innerHeight]}else if(big||z>16){const o=map.project(c);q=[o.x,o.y]}
    // my own countdown always stays readable: another one that would lie on it moves above
    if(q&&big&&!top&&s)top=q;else if(q&&!big&&top&&Math.abs(q[0]-top[0])<92&&q[1]-top[1]<46&&top[1]-q[1]<44)q=[q[0],top[1]-46];
    m.e.style.visibility=q&&q[1]>(d.tip?205:155)&&q[1]<innerHeight-150&&q[0]>-20&&q[0]<innerWidth+20?'visible':'hidden';if(q)m.e.style.transform=`translate(${q[0].toFixed(1)}px,${q[1].toFixed(1)}px)`};
  L.forEach((x,i)=>{const k=refOf(x.c),s=lightNow(x),A=armsOf(x),mine=armNear(A,x.dir);
    // my own signal, on the road I come from, facing me
    const stop=x.stop??=mine>=0?Math.max(0,Math.min(x.at-6,project(d.r,A[mine].p)[0])):Math.max(0,x.at-14),here=Math.max(stop,Math.min(d.vm+4,x.at-3)),[c]=pointAt(d.r,here),hd=bearing(pointAt(d.r,Math.max(0,stop-12))[0],pointAt(d.r,Math.min(d.r.d,stop+3))[0]);
    // it stays in sight while waiting a little past the line, until the car is really in the junction
    if(d.vm<x.at-5)place3(k,c,hd,Math.max(roadHalf(mine>=0?A[mine].k:3,z,mpp)+1.500*mpp,(d.st.path||0)*.62),s,true,i?' far':'',0);
    // the junction's other signals, each facing its own road, with its own clock
    if(!i&&x.at-d.vm<330&&!d.over)A.forEach((a,q)=>{if(q!==mine)place3(k+'/'+q,a.p,a.h,roadHalf(a.k,z,mpp)*(a.o?1:.9)+1.500*mpp,stateAt(x,a.h,now),false,' side',((a.h-B)%360+360)%360)});
    // advice never asks for more speed: only "ease off", or that this speed is right
    if(s&&!i){const far=stop-d.at,v=Math.max(d.speed,18)/3.6,eta=far/v;if(far>45&&far<600&&d.speed>15){const go=s.go?eta<s.left-2:eta>s.till+1;tip=go?'tipgreen':'tipred';if(!go&&far<320&&d.warned!==k&&d.tip==='tipred'){d.warned=k;tell(['tipred'],T('tipred'),'ok')}}else if(far>-3&&far<=45&&!s.go&&s.till<6)tip='tipgo'}});
  // driving without a route: the junction straight ahead, with my light chosen by the way the car points
  if(!d.r&&d.head!=null){const x=lightAhead();if(x){const k=refOf(x.c),A=armsOf(x),mine=armNear(A,d.head);
    A.forEach((a,q)=>{const s=stateAt(x,a.h,now);if(q!==mine){if(!d.over)place3(k+'/'+q,a.p,a.h,roadHalf(a.k,z,mpp)*(a.o?1:.9)+1.500*mpp,s,false,' side',((a.h-B)%360+360)%360);return}
      place3(k,a.p,a.h,roadHalf(a.k,z,mpp)+1.500*mpp,s,true,'',0);const far=Router.dist(d.vpos,a.p);if(s&&d.speed>15&&far>45&&turn(bearing(d.vpos,a.p),d.head)<40){const eta=far/(d.speed/3.6);tip=(s.go?eta<s.left-2:eta>s.till+1)?'tipgreen':'tipred'}})}}
  for(const[k,m]of d.lm)if(!keep.has(k)){m.e.remove();d.lm.delete(k)}
  if(tip!==d.tip){if(!d.tipT||performance.now()-d.tipT>900){d.tip=tip;d.tipT=performance.now()}}else d.tipT=performance.now();tip=d.tip||'';
  const e=$('tip');if(d.speed>(+$('lim').textContent||999)+2&&tip==='tipgreen')tip='';e.hidden=!tip;if(tip&&e.dataset.k!==tip){e.dataset.k=tip;e.textContent=T(tip)}else if(!tip)e.dataset.k=''}
// Taps of "this road just turned green", over three rounds -> one clock for the junction. Uneven lights are refused, since the numbers would be wrong.
function readRounds(ev,n){const g=Array.from({length:n},()=>[]);for(const e of ev)g[e.i].push(e.t/1000);const on=g.map((x,i)=>[i,x]).filter(([,x])=>x.length>1);if(on.length<2)return null;
  const D=on.flatMap(([,x])=>x.slice(1).map((v,q)=>v-x[q]));let cycle=D.reduce((a,b)=>a+b,0)/D.length;if(Math.max(...D)-Math.min(...D)>5||cycle<20||cycle>600)return{uneven:true};if(Math.abs(cycle-Math.round(cycle))<.5)cycle=Math.round(cycle);
  // each road's start, as seconds into the round, averaged over all rounds
  const base=on.reduce((a,b)=>b[1][0]<a[1][0]?b:a)[1][0],S=on.map(([i,x])=>[i,x.reduce((a,v,q)=>a+(v-base-q*cycle),0)/x.length]).sort((a,b)=>a[1]-b[1]);
  // roads that start together share the green. A green ends 4 seconds before the next road's: yellow, then a moment of red for all
  const starts=[];for(const q of S)if(!starts.length||q[1]-starts[starts.length-1]>3)starts.push(q[1]);if(starts.length<2)return null;
  const arms=S.map(([i,v])=>{let m=0;starts.forEach((t,q)=>{if(Math.abs(t-v)<=3)m=q});const next=m+1<starts.length?starts[m+1]:starts[0]+cycle;return{i,s:+(starts[m]-starts[0]).toFixed(1),g:+Math.max(3,next-starts[m]-YELLOW-1).toFixed(1)}}),rounds=Math.max(...on.map(([,x])=>x.length))-1;
  return{cycle:+cycle.toFixed(1),at:Math.round((base+starts[0]+rounds*cycle)*1000),arms}}
self.dzRounds=readRounds;
function timerBox(x,facing){graph();const A=armsOf(x);let ev=[],rounds=0;const box=h('details',{cls:'timer'}),msg=h('p',{cls:'msg ok',role:'status'}),B=facing==null?map.getBearing():facing;
  const id='j'+hashId(refOf(x.c)).slice(1),keep=async d=>{try{const db=await dbReady;if(!db)throw Error('no db');await db.doc('roads/'+id).set(d);timings=timings.filter(q=>q.id!==id);timings.push({...d,id});msg.textContent=T('timed');draw1();liveArms();if(timed(x))document.querySelector('#body .untimed')?.remove();return true}catch(e){console.warn(e);msg.textContent=T('nosave')}};
  const saved=()=>timings.find(q=>q.id===id),again=()=>!!saved()&&saved().arms.every(a=>a.s!=null)&&!ev.length&&Date.now()-saved().at>6e4;
  const tap=i=>{const J=saved();if(again()&&J.arms.length===A.length&&!box.redo){const a=J.arms[armNear(J.arms,A[i].h)];if(a){const{id:_,...d}=J;keep({...d,at:Math.round(Date.now()-a.s*1000)});return}}
    ev.push({i,t:Date.now()});const c=A.map((_,q)=>ev.filter(e=>e.i===q).length),seen=c.filter(v=>v);rounds=Math.max(...c)-1;msg.textContent=`${Math.max(0,rounds)} / 2 ${T('rounds')}`;
    if(rounds>=2&&seen.length>1&&seen.every(v=>v>1)){const t=readRounds(ev,A.length);ev=[];if(!t||t.uneven)msg.textContent=T('uneven');else keep({kind:'junction',ref:refOf(x.c),cycle:t.cycle,at:t.at,arms:t.arms.map(a=>({dir:Math.round(A[a.i].h),s:a.s,g:a.g}))})}draw1()};
  const grid=h('div',{cls:'armsg'}),hint=h('p',{cls:'soft'}),acts=h('div',{cls:'acts'});
  const draw1=()=>{const J=saved(),G=again()&&!box.redo;hint.textContent=T(G?'againhint':'timehint');
    grid.replaceChildren(...A.map((a,i)=>{const n=ev.filter(e=>e.i===i).length,b=h('button',{type:'button',on:()=>tap(i)},svg('M12 20V5M5.500 11.500L12 5l6.500 6.500'),h('b',{},T('turnedg')),h('small',{dir:'auto'},a.n!=null?nm(D.names[a.n]):T(['north','east','south','west'][Math.round(a.h/90)%4])),h('i',{},'●'.repeat(n)||' '));b.firstChild.style.transform=`rotate(${a.h-B}deg)`;return b}));
    acts.replaceChildren(...(ev.length?[h('button',{type:'button',on:()=>{ev=[];msg.textContent='';draw1()}},T('restart'))]:[]),...(J&&G?[h('button',{type:'button',on:()=>{box.redo=true;draw1()}},T('restart'))]:[]))};
  if(A.length<2)box.append(h('summary',{},T('time')),h('p',{cls:'soft'},T('noarms')));else{draw1();
    const measure=h('div',{hidden:''},hint,grid,msg,acts),type=typeBox(x,A,B,saved,keep),tabs=h('div',{cls:'tabs',role:'group'},...[['typesec',type],['measure',measure]].map(([k,e])=>h('button',{type:'button','aria-pressed':String(e===type),on:v=>{for(const b of tabs.children)b.setAttribute('aria-pressed',String(b===v.currentTarget));type.hidden=e!==type;measure.hidden=e!==measure}},T(k))));
    box.append(h('summary',{},T('time')),tabs,type,measure)}if(facing!=null)box.open=true;return box}

/* Typing the seconds. Green, yellow and red give the length of a round; one tap, when a road changes, says where in the round it is now. */
const digits=v=>{const t=String(v).replace(/[\u0660-\u0669]/g,c=>c.charCodeAt(0)-0x660).replace(/[\u06f0-\u06f9]/g,c=>c.charCodeAt(0)-0x6f0).replace(/[\u066b,]/,'.').trim();return/^\d+(\.\d+)?$/.test(t)?+t:NaN};
// seconds two roads would be green together
function together(a,b,cycle){let n=0;for(let t=.5;t<cycle;t++)if(((t-a.s)%cycle+cycle)%cycle<a.g&&((t-b.s)%cycle+cycle)%cycle<b.g)n++;return n}
function typeBox(x,A,B,saved,keep){const J=saved(),own=J?A.map(a=>J.arms[armNear(J.arms,a.h)]):[],y0=J?.y??YELLOW,num1=v=>v==null?'':String(+v.toFixed(1));
  const V={y:J?num1(y0):'3',g:A.map((_,i)=>num1(own[i]?.g)),r:A.map((_,i)=>own[i]?num1(J.cycle-y0-own[i].g):'')};let each=J?new Set(V.g).size>1:false,last=null;
  const msg=h('p',{cls:'msg ok',role:'status'}),rows=h('div',{cls:'secs'}),head=h('div',{cls:'secs'}),box=h('div',{},head,msg,h('p',{cls:'soft'},T('typehint')),rows),say2=t=>{msg.textContent=t;toast(t)};
  const field=(k,get,set)=>{const i=h('input',{inputmode:'numeric',autocomplete:'off',maxlength:5,dir:'ltr','aria-label':T(k)});i.value=get();i.oninput=()=>{set(i.value);msg.textContent=''};i.onfocus=()=>i.select();return h('label',{cls:'sec '+k},h('span',{},T(k)),i)};
  // the numbers as typed, or a message that says what is wrong with them
  const read=()=>{const y=digits(V.y),g=A.map((_,i)=>digits(V.g[each?i:0])),r=A.map((_,i)=>digits(V.r[each?i:0]));if(![...g,...r].every(v=>v>=3&&v<=300)||!(y>=0&&y<=10))return{bad:T('badnum')};const c=g.map((v,i)=>v+y+r[i]);if(Math.max(...c)-Math.min(...c)>.05)return{bad:`${T('badsum')} ${c.map(num1).join(' · ')}`};if(c[0]<20)return{bad:T('badnum')};return{y,g,cycle:+c[0].toFixed(1)}};
  const old=n=>{const J=saved();return J&&Math.abs(J.cycle-n.cycle)<.05&&(J.y??YELLOW)===n.y&&A.every((a,i)=>{const q=J.arms[armNear(J.arms,a.h)];return q&&Math.abs(q.g-n.g[i])<.05})?J:null};
  const put1=(n,at,s)=>keep({kind:'junction',ref:refOf(x.c),cycle:n.cycle,y:n.y,at:Math.round(at),arms:A.map((a,i)=>({dir:Math.round(a.h)%360,s:s[i]==null?null:+s[i].toFixed(1)%n.cycle,g:n.g[i]}))});
  const save=async()=>{const n=read();if(n.bad){say2(n.bad);return}const J=old(n);if(await put1(n,J?J.at:Date.now(),A.map((a,i)=>J?J.arms[armNear(J.arms,a.h)].s:null)))say2(T('secsaved'));else say2(T('nosave'))};
  const now=async(i,go)=>{const n=read();if(n.bad){say2(n.bad);return}const t=Date.now(),J=old(n),live=J&&t-J.at<=FRESH,S=A.map(a=>J?J.arms[armNear(J.arms,a.h)].s:null),into=go?0:n.g[i]+n.y;let at=J?J.at:t;const mod=v=>((v%n.cycle)+n.cycle)%n.cycle;
    if(S[i]!=null&&!(last?.i===i&&t-last.t<6e4))at=t-(S[i]+into)*1000;                       // a road that was running: all roads move with it
    else{if(!live||S.every((s,q)=>s==null||q===i)){S.fill(null);at=t-into*1000;S[i]=0}else S[i]=mod((t-at)/1000-into)
      const hit=A.some((a,q)=>q!==i&&S[q]!=null&&Math.abs(90-turn(a.h,A[i].h))<45&&together({s:S[i],g:n.g[i]},{s:S[q],g:n.g[q]},n.cycle)>3);if(hit){say2(T('clash'));return}}
    last={i,t};say2(T(await put1(n,at,S)?'timed':'nosave'))};
  const name=a=>a.n!=null?nm(D.names[a.n]):T(['north','east','south','west'][Math.round(a.h/90)%4]);let L=[];
  const draw=()=>{const f=(k,i)=>field(k==='g'?'green':'red',()=>V[k][i],v=>{V[k][i]=v});
    head.replaceChildren(h('div',{cls:'three'},...(each?[]:[f('g',0),f('r',0)]),field('yellow',()=>V.y,v=>{V.y=v})),h('label',{cls:'eachr'},(()=>{const c=h('input',{type:'checkbox'});c.checked=each;c.onchange=()=>{each=c.checked;if(each)for(const k of['g','r'])V[k]=V[k].map((v,i)=>v||V[k][0]);draw()};return c})(),h('span',{},T('eachroad'))),h('button',{type:'button',cls:'go',on:save},T('savesec')));
    L=[];rows.replaceChildren(...A.map((a,i)=>{const w=svg('M12 20V5M5.500 11.500L12 5l6.500 6.500'),l=h('b',{cls:'live',dir:'ltr'});w.style.transform=`rotate(${a.h-B}deg)`;L.push(l);return h('div',{cls:'road'},h('div',{cls:'rname'},w,h('span',{dir:'auto'},name(a)),l),each&&h('div',{cls:'three'},f('g',i),f('r',i)),h('div',{cls:'two'},h('button',{type:'button',cls:'gnow',on:()=>now(i,true)},T('gnow')),h('button',{type:'button',cls:'rnow',on:()=>now(i,false)},T('rnow'))))}))};
  draw();const tick1=()=>{A.forEach((a,i)=>{const J=saved(),q=J&&Date.now()-J.at<=FRESH?armState(J,armNear(J.arms,a.h),Date.now()):null;L[i].textContent=q?String(Math.ceil(q.left)):'';L[i].dataset.k=q?q.go?'g':q.wait?'y':'r':''})};tick1();
  const iv=setInterval(()=>{if(box.isConnected||!box.seen){if(box.isConnected)box.seen=true;tick1()}else clearInterval(iv)},400);return box}

/* the same signals on the ordinary map: one for every road, and running clocks where the junction has been timed */
const lamp2=new Map;let armView=[];
function setArms(){if(drv||map.getZoom()<16||!D.minor){if(armView.length){armView=[];put('arms',empty);liveArms()}return}if(!Router.ready()){graph();setRd();return}const b=map.getBounds(),v=details.map((x,i)=>[x,i]).filter(([x])=>x.k==='light'&&b.contains(x.c)).slice(0,14);
  armView=v.flatMap(([x,i])=>armsOf(x).map((a,q)=>{const t=(a.h+90)*Math.PI/180,o=a.o?7:5;return{x,i,q,h:a.h,c:[a.p[0]+Math.sin(t)*o/(111320*Math.cos(a.p[1]*Math.PI/180)),a.p[1]+Math.cos(t)*o/111320]}}));put('arms',fc(armView.map(a=>feat('Point',a.c,{x:a.i}))));liveArms()}
function liveArms(){const keep=new Set;if(!drv)for(const a of armView){const s=stateAt(a.x,a.h,Date.now());if(!s)continue;const k=refOf(a.x.c)+a.q,m=pillFor(lamp2,k),o=map.project(a.c);keep.add(k);fill(m,s,' side flat2',((a.h-map.getBearing())%360+360)%360);m.e.style.transform=`translate(${o.x.toFixed(1)}px,${(o.y-12).toFixed(1)}px)`}
  // a junction nobody has timed says so, and a tap opens it
  if(!drv)for(const x of new Set(armView.map(a=>a.x))){const ex=demo===refOf(x.c);if(timed(x))continue;const k='n'+refOf(x.c),o=map.project(x.c),low=Math.max(...armView.filter(a=>a.x===x).map(a=>map.project(a.c).y));let m=lamp2.get(k);if(!m){m={e:h('button',{type:'button',tabindex:'-1',cls:'jnote',on:()=>open(x)})};$('pills').append(m.e);lamp2.set(k,m)}keep.add(k);const w=T(ex?'example':'notimer');if(m.e.textContent!==w)m.e.textContent=w;m.e.style.transform=`translate(${o.x.toFixed(1)}px,${(low+16).toFixed(1)}px) translateX(-50%)`}
  for(const[k,m]of lamp2)if(!keep.has(k)){m.e.remove();lamp2.delete(k)}}
map.on('moveend',setArms);map.on('move',()=>{if(lamp2.size)liveArms()});setInterval(()=>{if(lamp2.size||armView.length)liveArms()},500);

function arrive(){const d=drv;if(!d||d.done)return;d.done=true;$('tdist').textContent='';$('ttext').textContent=T('arrived');$('alert').hidden=true;$('v').textContent='0';$('eta').textContent=T('arrived');$('arr').textContent='';tell(['arrive'],T('arrived'),'arrive',true);if(d.watch!=null)navigator.geolocation.clearWatch(d.watch)}
function endDrive(){const d=drv;if(!d)return;drv=null;$('addm').hidden=true;Voice.rest();try{self.DZScreen?.awake(false)}catch{}if(d.watch!=null)navigator.geolocation.clearWatch(d.watch);d.lock?.release?.().catch?.(()=>{});d.car?.remove();d.ring.remove();d.lm.forEach(m=>m.e.remove());if(d.scene&&map.getLayer('scene3d'))map.removeLayer('scene3d');put('tarr',empty);map.moveLayer('rlab','wlab-l');map.setPadding({top:0,bottom:0,left:0,right:0});if(d.lite)map.setPixelRatio(Math.min(devicePixelRatio,2));map.setLayoutProperty('route-glow','visibility','visible');document.documentElement.classList.remove('driving');$('hud').hidden=true;$('hud').classList.remove('over');restyle();showWay();mark();render();setArms();
  if(rt.r){const b=new maplibregl.LngLatBounds;rt.r.line.forEach(p=>b.extend(p));map.fitBounds(b,{padding:pad(),maxZoom:15.500,pitch:three?55:0,bearing:0,animate:!still})}else map.easeTo({pitch:three?55:0,bearing:0,zoom:15,offset:[0,0]})}
function labelsHud(){const d=drv;if(!d)return;$('flat').textContent=T(d.flat?'view3':'view2');d.car?.getElement().classList.toggle('flat',d.flat||d.over);$('whole').textContent=T(d.over?'recentre':'whole');$('whole').setAttribute('aria-pressed',String(d.over));$('end').setAttribute('aria-label',T('stop'));$('plus').setAttribute('aria-label',T('mark'))}
$('flat').onclick=()=>{drv.flat=!drv.flat;drv.over=false;drv.z=map.getZoom();drv.p=map.getPitch();labelsHud()};
$('whole').onclick=()=>{const d=drv;d.over=!d.over;labelsHud();if(!d.over){d.z=map.getZoom();d.p=map.getPitch();d.cb=map.getBearing()}else{map.setPadding({top:0,bottom:0,left:0,right:0});if(d.r){const b=new maplibregl.LngLatBounds;[pointAt(d.r,d.at)[0],...d.r.line.slice(pointAt(d.r,d.at)[1])].forEach(p=>b.extend(p));map.fitBounds(b,{padding:{top:190,bottom:190,left:100,right:70},pitch:0,bearing:0,maxZoom:16})}else map.easeTo({pitch:0,bearing:0,zoom:14})}};
map.on('dragstart',()=>{if(drv&&!drv.over){drv.over=true;labelsHud()}});
$('park').onclick=()=>{const d=drv;if(!d?.r||!rt.b)return;const l=D.places.filter(p=>p.k==='lot').map(p=>[Router.dist(p.c,rt.b.c),p]).filter(p=>p[0]<900).sort((a,b)=>a[0]-b[0])[0];if(!l){toast(T('nopark'));return}const r=Router.find(d.pos,l[1].c);if(!r){toast(T('noroute'));return}rt.b={t:'p',...l[1]};newWay(r);toast(`${T('parked')}: ${km(l[0])}`);tell(['park'],T('parked'),'ok')};
$('end').onclick=endDrive;
const ARW={turnl:'M18 20v-6a4 4 0 0 0-4-4H5M9 6l-4 4 4 4',turnr:'M6 20v-6a4 4 0 0 1 4-4h9M15 6l4 4-4 4',slightl:'M15 21v-7L7 5M7 11V5h6',slightr:'M9 21v-7l8-9M17 11V5h-6',keepl:'M14 21v-6L8 5M8 11V5h5M18 5l-3 6',keepr:'M10 21v-6l6-10M16 11V5h-5M6 5l3 6',uturn:'M17 21V10a5 5 0 0 0-10 0v6M3.500 12.500L7 16l3.500-3.500',round:'M12 21v-6M12 15a4.500 4.500 0 1 1 4.500-4.500M16.500 10.500H21M18.500 8l2.500 2.500-2.500 2.500',end:'M7 21V4M7 5h10l-2 3 2 3H7'};
const arrow=k=>svg(ARW[k]);
const turnText=t=>T(t.type)+(t.exit?' '+t.exit:'');
// Badini speaks with its own clips; English and Arabic with the phone's voice where it has one. Every message starts with a bell.
function tell(keys,text,bell,urgent){if(!sound)return;if(lang==='ku'){Voice.clip(keys,bell,urgent);return}
  if(urgent)Voice.stop();const wait=Voice.bell(bell);try{const v=self.speechSynthesis?.getVoices().find(v=>v.lang.toLowerCase().startsWith(lang));if(!v)return;const u=new SpeechSynthesisUtterance(text);u.voice=v;u.lang=v.lang;setTimeout(()=>{if(sound)speechSynthesis.speak(u)},wait*1000)}catch{}}
const turnKey=t=>t.type==='round'?'round'+Math.min(5,t.exit):t.type;
function guideTo(d){
  const e=$('turn'),t=d.r&&(d.r.turns.find(x=>x.at>d.at+4)||{at:d.r.d,type:'end'});e.hidden=!t;if(!t)return;
  const m=Math.max(0,t.at-d.at),txt=t.type==='end'?T('arrived').replace(/^You have arrived$/,'Destination'):turnText(t),key=t.at+t.type;
  if(d.done)return;if(e.dataset.key!==key){e.dataset.key=key;$('ticon').replaceChildren(arrow(t.type))}
  $('tdist').textContent=km(Math.max(10,m));$('ttext').textContent=txt;$('tname').textContent=t.n!=null?nm(D.names[t.n]):t.type==='end'&&rt.b?label(rt.b):'';
  if(t.type==='end')return;const far=Math.max(180,d.speed*5),step=m<Math.max(35,d.speed*.9)?3:m<far?2:m<1100&&m>700&&d.speed>70?1:0;
  if(step&&(d.said?.key!==key||d.said.step<step)){d.said={key,step};const name=t.n!=null&&lang==='en'&&/^[ -~]+$/.test(nm(D.names[t.n]))?', '+nm(D.names[t.n]):'';
    if(step===3)tell([turnKey(t)],txt,'near',true);else tell([Voice.dist(m),turnKey(t)],`${T('inm')} ${km(m>950?1000:Math.round(m/50)*50||50)}, ${txt}${name}`,'turn')}}
const toast=t=>{const e=$('toast');e.textContent=t;e.hidden=false;clearTimeout(toast.t);toast.t=setTimeout(()=>e.hidden=true,Math.max(2600,t.length*85))};
const snd=()=>{const b=$('sound');b.setAttribute('aria-label',T(sound?'soundon':'soundoff'));b.replaceChildren(svg(sound?'M4 9h4l5-4v14l-5-4H4zM17 8a6 6 0 0 1 0 8M19.500 5.500a9.500 9.500 0 0 1 0 13':'M4 9h4l5-4v14l-5-4H4zM17 9.500l5 5M22 9.500l-5 5'))};
$('sound').onclick=()=>{sound=!sound;store.set('dz-sound',sound?'on':'off');snd();if(!sound)Voice.stop();else Voice.bell('ok')};snd();

/* ---- one tap to mark a spot while driving (for the passenger) ---- */
const markBtn=(k,f)=>h('button',{type:'button',on:()=>f(k)},rdDot(k),T(k+'1'));
const repBtns=f=>h('div',{cls:'kinds two'},...Object.keys(REP).map(k=>markBtn(k,f)));
$('plus').onclick=()=>{const e=$('addm');if(!e.hidden){e.hidden=true;return}
  const c=drv?.pos,run=f=>async k=>{e.hidden=true;if(!c){toast(T('nofix'));return}await f(k,c)};
  e.replaceChildren(h('b',{},T('mark')),canEdit()&&h('div',{cls:'kinds'},...Object.keys(RD).map(k=>markBtn(k,run(async(k,c)=>{const ok=await addRd(k,c);toast(ok?`${T('rdsaved')}: ${T(k+'1')}`:T('nosave'))})))),self.dzReports&&repBtns(run(sendReport)),(()=>{const L=drv&&canEdit()&&c&&!drv.sim&&details.filter(x=>x.k==='light').map(x=>[Router.dist(c,x.c),x]).sort((a,b)=>a[0]-b[0])[0];return L&&L[0]<130&&drv.speed<6?timerBox(L[1],drv.head||0):null})());
  [...e.childNodes].forEach(n=>{if(n.nodeType===3)n.remove()});e.hidden=false};

/* ---- drivers' reports: everyone sees them, and they fade by themselves ---- */
async function sendReport(k,c){try{await self.dzReports.add(k,c);toast(`${T('thanks')}: ${T(k+'1')}`);if(view==='place'&&sel?.t==='m'){sel=null;view='home';mark();render()}}catch(e){console.warn(e);toast(T('norep'))}}
const voteBtns=x=>[['still',true],['cleared',false]].map(([t,y])=>h('button',{on:async()=>{try{await self.dzReports.vote(x.id,y);toast(T('thanks'));sel=null;view='home';mark();render()}catch{toast(T('norep'))}}},T(t)));
function setReports(a){reports=a.filter(r=>Object.hasOwn(REP,r.k)&&Number.isFinite(r.c?.[0])&&Number.isFinite(r.c?.[1])).map(r=>({t:'q',...r}));put('rep',fc(reports.map((r,i)=>feat('Point',r.c,{k:r.k,x:i}))));
  if(drv?.r)drv.on=along(drv.r);if(sel?.t==='q'&&!reports.some(r=>r.id===sel.id)){sel=null;if(view==='place')view='home';mark();render()}}
const LIFE={jam:45,crash:120,danger:240,closed:720};
// where the page has shared storage but no report server, reports live in that storage
dbReady.then(db=>{if(db&&!self.dzHost&&!self.DZ_FREE&&!self.dzReports){let all=[];const live=()=>all.filter(r=>r.until>Date.now()&&r.no<r.yes+2);const show=()=>setReports(live());
  self.dzReports={add:async(k,c)=>{const near=live().find(r=>r.k===k&&Router.dist(r.c,c)<120);if(near)return self.dzReports.vote(near.id,true);const at=Date.now();await db.doc('reports/'+newId()).set({kind:k,lng:+c[0].toFixed(5),lat:+c[1].toFixed(5),at,until:at+LIFE[k]*6e4,yes:0,no:0})},
    vote:async(id,y)=>{const r=all.find(r=>r.id===id);if(!r)return;await db.doc('reports/'+id).set({kind:r.k,lng:r.c[0],lat:r.c[1],at:r.at,until:y?Math.max(r.until,Date.now()+LIFE[r.k]*3e4):r.until,yes:r.yes+(y?1:0),no:r.no+(y?0:1)})}};
  db.collection('reports').onSnapshot(s=>{all=s.docs.map(d=>{const v=d.data()||{};return{id:d.id,k:v.kind,c:[v.lng,v.lat],at:+v.at||0,until:+v.until||0,yes:+v.yes||0,no:+v.no||0}});show()},e=>console.warn(e));setInterval(show,60000);if(view==='place')render()}
  else self.dzReports?.on?.(setReports)});

/* ---- corrections and new public places ---- */
const hashId=s=>{let a=5381,b=52711;for(let i=0;i<s.length;i++){a=(a*33^s.charCodeAt(i))>>>0;b=(b*31^s.charCodeAt(i))>>>0}return'e'+a.toString(36)+b.toString(36)};
const trio=n=>{const s=i=>typeof n?.[i]==='string'?n[i].trim().slice(0,120):'',d=s(0)||s(1)||s(2);return d?[s(0)||d,s(1)||s(2)||d,s(2)||s(1)||d]:null};
function merge(){const E=new Map,hide=new Set,extra=[];
  for(const a of atlas){if(a.kind==='hide')hide.add(a.ref);else if(a.kind==='fix'&&trio(a.names))E.set(a.ref,a);else if(a.kind==='place'&&trio(a.names)&&Object.hasOwn(CAT,a.cat)&&Number.isFinite(a.lng)&&Number.isFinite(a.lat))extra.push({k:a.cat,n:trio(a.names),c:[a.lng,a.lat],s:1,ph:typeof a.phone==='string'&&a.phone||undefined,aid:a.id})}
  const ap=x=>{const e=E.get(x.ref);return e?{...x,n:trio(e.names),...(Object.hasOwn(CAT,e.cat||'')&&x.k in CAT?{k:e.cat}:{}),...(e.phone?{ph:String(e.phone)}:{})}:x};
  D.settlements=base.settlements.filter(x=>!hide.has(x.ref)).map(ap);D.places=[...base.places.filter(x=>!hide.has(x.ref)).map(ap),...extra];D.names=base.names.map((n,i)=>E.has('r'+i)?trio(E.get('r'+i).names):n);
  if(sel&&(sel.ref||sel.aid)){const y=[...D.settlements,...D.places].find(p=>sel.aid?p.aid===sel.aid:p.ref===sel.ref);if(y)sel={...sel,...y}}}
function openFix(x){const n=x.n||['','',''];fx={x,ref:x.ref,aid:x.aid,isNew:!x.n,cat:x.k in CAT?x.k:x.n?'':'shop',ph:x.ph||'',n:[n[0],n[1]===n[0]?'':n[1],n[2]===n[0]||n[2]===n[1]?'':n[2]]};view='fix';sel=x.n?x:{t:'m',c:x.c};mark();render(true);$('body').classList.remove('shut')}
function fixView(){const e=fx,msg=h('p',{cls:'msg',role:'status'}),inp=(id,i,l,dir)=>{const b=h('input',{id,dir,autocomplete:'off',maxlength:120});b.value=e.n[i];b.oninput=()=>{e.n[i]=b.value;msg.textContent=''};return h('label',{cls:'field'},T(l),b)};
  const go=h('button',{cls:'go',type:'submit'},T('save')),leave=()=>{const x=e.x;fx=null;sel=x.n?x:null;view=x.n?'place':'home';mark();render(true)};
  const put1=async(id,d,then)=>{go.disabled=true;msg.textContent=T('saving');try{const db=await dbReady;if(!db)throw Error('no db');d?await db.doc('atlas/'+id).set(d):await db.doc('atlas/'+id).delete();atlas=atlas.filter(a=>a.id!==id);if(d)atlas.push({id,...d});merge();labels();index();fx=null;then()}catch(q){console.warn(q);go.disabled=false;msg.textContent=T('nosave')}};
  const sl=h('select',{id:'x-cat'},...Object.keys(CAT).filter(k=>k!=='peak').map(k=>{const o=h('option',{value:k},T(k));o.selected=e.cat===k;return o}));sl.onchange=()=>e.cat=sl.value;const ph=h('input',{id:'x-ph',type:'tel',dir:'ltr',maxlength:40});ph.value=e.ph;ph.oninput=()=>e.ph=ph.value;const pl=e.isNew||e.cat;
  const f=h('form',{},inp('x-en',0,'nen','ltr'),inp('x-ku',1,'nku','rtl'),inp('x-ar',2,'nar','rtl'),pl&&h('label',{cls:'field'},T('type'),sl),pl&&h('label',{cls:'field'},T('phone'),ph),msg,h('div',{cls:'acts'},go,h('button',{type:'button',on:leave},T('cancel')),!e.isNew&&e.x.t!=='n'&&h('button',{type:'button',on:()=>e.aid?put1(e.aid,null,()=>{sel=null;view='home';mark();render(true)}):put1(hashId('h'+e.ref),{kind:'hide',ref:e.ref},()=>{sel=null;view='home';mark();render(true)})},T('offmap'))));
  f.onsubmit=v=>{v.preventDefault();const n=trio(e.n);if(!n){msg.textContent=T('oneis');return}const extra={...(pl?{cat:e.cat}:{}),...(e.ph.trim()?{phone:e.ph.trim()}:{})};
    const back=c=>()=>{sel=[...D.places,...D.settlements].map(p=>({t:p.p!=null?'s':'p',...p})).find(p=>e.aid||e.isNew?p.aid===c:p.ref===e.ref)||{...e.x,n};view='place';mark();render(true)};
    if(e.isNew||e.aid){const id=e.aid||newId(),c=e.x.c;put1(id,{kind:'place',names:n,lng:+c[0].toFixed(6),lat:+c[1].toFixed(6),...extra},back(id))}else put1(hashId(e.ref),{kind:'fix',ref:e.ref,names:n,...extra},back())};
  return[h('div',{cls:'head'},h('h2',{},T(e.isNew?'addall':'fix')),xbtn(leave)),f]}

/* ---- a pasted list of lights, bumps and cameras ---- */
function readLine(s){s=s.replace(/[٠-٩]/g,c=>'٠١٢٣٤٥٦٧٨٩'.indexOf(c));const k=/cam|radar|كامير|کامێر|كامێر|رادار/i.test(s)?'cam':/bump|hump|مطب|طسة|تاسە|کۆسپ|كۆسپ/i.test(s)?'bump':/light|signal|گلۆپ|ترافیک|إشارة|اشارة|ترفك/i.test(s)?'light':null;
  const m=s.match(/!3d(-?\d+\.\d+)!4d(-?\d+\.\d+)/)||s.match(/(\d{2}\.\d{2,})[^\d.]{1,6}(\d{2}\.\d{2,})/);if(!m)return null;let a=+m[1],b=+m[2];if(a>b)[a,b]=[b,a];if(!(a>36&&a<37.600&&b>42&&b<44.500))return null;
  const r=s.replace(/https?:\S+/g,' ').replace(m[0],' ').match(/(?:^|\D)(\d{2,3})(?!\d|\.)/),l=r&&+r[1];return{k:k||tool,c:[b,a],v:l>=20&&l<=140?l:0}}
self.dzReadLine=readLine;
function pasteBox(){const t=h('textarea',{id:'rdpaste',rows:4,dir:'ltr',placeholder:'bump, 36.85450, 42.99200\ncamera 60, 36.86210, 42.95030'}),b=h('button',{type:'button',on:async()=>{const L=t.value.split('\n').map(x=>x.trim()).filter(Boolean),bad=[];let n=0;b.disabled=true;paste.busy=true;for(const l of L){const r=readLine(l);if(r&&await addRd(r.k,r.c,r.v))n++;else bad.push(l);say(`${n} ${T('added')}`)}
    paste.busy=false;paste.text=bad.join('\n');rdMsg=`${n} ${T('added')}`+(bad.length?`. ${bad.length} ${T('bad')}`:'');if(view==='survey')render()}},T('pastego'));
  t.value=paste.text;t.oninput=()=>paste.text=t.value;
  const box=h('details',{cls:'paste',...(paste.open?{open:''}:{})},h('summary',{},T('paste')),h('p',{cls:'soft'},T('pastehint')),h('label',{cls:'field'},t),h('div',{cls:'acts',style:'margin-top:8px'},b));box.ontoggle=()=>paste.open=box.open;return box}self.dzRender=()=>{if(!drv)render()};
words();render();
boot().catch(e=>{console.error(e);$('load').hidden=false;$('load').querySelector('p').dataset.t='fail';words();$('bar').hidden=true});
}
