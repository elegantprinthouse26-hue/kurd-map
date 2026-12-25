// Free version: no accounts and no server. Your own additions are saved on this phone.
{
self.DZ_FREE=true;
const K='dz-mine',L=[],read=k=>{try{return JSON.parse(localStorage.getItem(k))}catch{return null}},mine=()=>read(K)||{};
let shared=[];
const snap=c=>{const o=mine(),d=Object.entries(o).filter(([p])=>p.startsWith(c+'/')).map(([p,v])=>({id:p.slice(c.length+1),data:()=>v}));
  return{docs:c!=='places'?[...shared.filter(x=>(x.c||'roads')===c&&!o['gone/'+x.id]&&!d.some(y=>y.id===x.id)).map(x=>({id:x.id,data:()=>x.data})),...d]:d}};
const fire=()=>L.forEach(([c,f])=>f(snap(c)));
const write=o=>{localStorage.setItem(K,JSON.stringify(o));fire()};   // throws when the phone is full, and the map then says "not saved"
self.claude={use:async n=>n!=='db'?null:{collection:c=>({onSnapshot:f=>{L.push([c,f]);setTimeout(()=>f(snap(c)))}}),
  doc:p=>({set:async d=>write({...mine(),[p]:d}),delete:async()=>{const o=mine(),id=p.split('/')[1];delete o[p];if(shared.some(x=>x.id===id))o['gone/'+id]=1;write(o)}})}};
// the bumps, cameras and lights everyone gets: from the app itself, then newer ones from the website if there is a connection
const take=a=>{if(Array.isArray(a)){shared=a.filter(x=>x&&typeof x.id==='string'&&x.data&&typeof x.data==='object');fire()}};
(async()=>{const old=read('dz-shared');try{take(await(await fetch('data/details.json')).json())}catch{}if(self.DZ_DETAILS){if(old)take(old);try{const r=await fetch(self.DZ_DETAILS,{cache:'no-cache'});if(r.ok){const a=await r.json();take(a);try{localStorage.setItem('dz-shared',JSON.stringify(a))}catch{}}}catch{}}})();

// what you added, as text to send to the map's owner, in the same form as details.json
self.dzExport=()=>JSON.stringify(Object.entries(mine()).filter(([p])=>/^(roads|atlas)\//.test(p)).map(([p,data])=>({c:p.split('/')[0],id:p.split('/')[1],data})));
if(self.DZ_REPORTS&&self.makeReports)self.dzReports=makeReports(self.DZ_REPORTS);

const cap=self.capacitorExports;
if(cap?.Capacitor.isNativePlatform()){
  // the phone's own GPS and screen control, in place of the browser's
  const G=cap.registerPlugin('Geolocation'),A=cap.registerPlugin('KeepAwake'),ids={};let n=0;
  const ask=()=>G.requestPermissions().catch(()=>{});
  Object.defineProperty(navigator,'geolocation',{configurable:true,value:{
    getCurrentPosition:(ok,no,o)=>{ask().then(()=>G.getCurrentPosition(o)).then(ok,e=>no?.(e))},
    watchPosition:(ok,no,o)=>{const id=++n;ids[id]=G.watchPosition(o,(p,e)=>p?ok(p):no?.(e)).catch(e=>{no?.(e)});return id},
    clearWatch:id=>{ids[id]?.then(i=>i&&G.clearWatch({id:i}));delete ids[id]}}});
  self.DZScreen={awake:on=>{(on?A.keepAwake():A.allowSleep()).catch(()=>{})}};
}else{
  if('serviceWorker'in navigator&&isSecureContext)navigator.serviceWorker.register('sw.js').catch(()=>{});
  // iPhones have no install button, so say once how to keep the map as an app
  if(/iPhone|iPad/.test(navigator.userAgent)&&!navigator.standalone&&!read('dz-hint')){
    const X={en:['To keep this as an app: tap Share, then Add to Home Screen.','OK'],ku:['دا وەکی ئەپ بمینیت: ل Share بدە، پاشی Add to Home Screen.','باشە'],ar:['لحفظها كتطبيق: اضغط مشاركة ثم إضافة إلى الشاشة الرئيسية.','حسنًا']};
    const d=document.createElement('div'),t=document.createElement('span'),b=document.createElement('button');d.id='hint';d.append(t,b);document.getElementById('body').before(d);
    const w=()=>{const x=X[document.documentElement.lang]||X.en;t.textContent=x[0];b.textContent=x[1]};w();new MutationObserver(w).observe(document.documentElement,{attributes:true,attributeFilter:['lang']});
    b.onclick=()=>{d.remove();try{localStorage.setItem('dz-hint','1')}catch{}}}
}
}
