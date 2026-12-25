// Spoken guidance and bell tones for the driving screen.
// The Badini voice is a real speaker, in data/voice-ku.json: {k: key, t: text, a: mp3 as base64}. A phrase recorded twice is said in turn, one way and then the other.
self.Voice=(()=>{
let cx=null,out=null,clips=null,loading=null,queue=[],now=null,cur=null;
// iPhone: 'playback' lets directions be heard with the silent switch on. rest() gives the sound back to other apps
const mode=t=>{try{if(navigator.audioSession)navigator.audioSession.type=t}catch{}};
const rest=()=>{stop();cx?.suspend?.().catch(()=>{});mode('auto')};
const wake=()=>{try{mode('playback');if(!cx){cx=new(self.AudioContext||self.webkitAudioContext)();out=cx.createDynamicsCompressor();out.connect(cx.destination)}cx.resume?.().catch(()=>{});return cx}catch{return null}};
const load=()=>loading||=fetch('data/voice-ku.json').then(r=>{if(!r.ok)throw Error('voice');return r.json()}).then(a=>{clips=new Map;a.forEach(c=>{const v=clips.get(c.k)||{n:0,v:[]};v.v.push({a:c.a});clips.set(c.k,v)})}).catch(e=>{loading=null;console.warn(e)});
const sound=async k=>{const e=clips?.get(k);if(!e)return null;const c=e.v[e.n++%e.v.length];return c.b||=await cx.decodeAudioData(Uint8Array.from(atob(c.a),x=>x.charCodeAt(0)).buffer)};
/* a soft bell: a few overtones that fade at different speeds */
const TONES={turn:[[784,0],[1175,.13]],near:[[1175,0],[1175,.16]],alert:[[988,0],[1319,.12],[988,.3],[1319,.42]],slow:[[587,0],[440,.2]],arrive:[[784,0],[988,.14],[1319,.28]],ok:[[1047,0]]};
function bell(kind){if(!wake())return 0;const t0=cx.currentTime+.02,S=TONES[kind]||TONES.ok;for(const[f,d]of S)for(const[m,v,l]of[[1,.24,.75],[2,.09,.42],[3.01,.035,.24]]){const o=cx.createOscillator(),g=cx.createGain(),t=t0+d;o.frequency.value=f*m;g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(v,t+.012);g.gain.exponentialRampToValueAtTime(.0001,t+l);o.connect(g).connect(out);o.start(t);o.stop(t+l+.05)}
  return S[S.length-1][1]+.34}
const stop=()=>{queue=[];if(cur)cur.off=true;try{now?.stop()}catch{}now=null;try{self.speechSynthesis?.cancel()}catch{}};
let busy=false;
async function run(){if(busy)return;busy=true;while(queue.length){const q=cur=queue.shift();if(performance.now()-q.at>7000)continue;await new Promise(r=>setTimeout(r,bell(q.bell)*1000));
    for(const k of q.keys){let b=null;try{b=await sound(k)}catch(e){console.warn(e)}if(!b||q.off)break;await new Promise(r=>{const s=cx.createBufferSource(),g=cx.createGain();g.gain.value=1.200;s.buffer=b;s.connect(g).connect(out);s.onended=r;now=s;s.start();setTimeout(r,b.duration*1000+400)});now=null}
    await new Promise(r=>setTimeout(r,160))}busy=false}
/** keys: Badini clips to play one after another. urgent: drop whatever is waiting or being said. */
function clip(keys,kind,urgent){if(!wake())return;if(urgent)stop();if(queue.length>1)queue.shift();queue.push({keys,bell:kind,at:performance.now()});load().then(run)}
const STEPS=[50,100,150,200,300,400,500,600,800,1000,2000];
const dist=m=>'in'+STEPS.reduce((a,b)=>Math.abs(b-m)<Math.abs(a-m)?b:a);
return{wake,rest,load,clip,bell,stop,dist};
})();
