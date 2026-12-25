// Runs beside the page, as a worker. It keeps the roads, buildings, land and water as plain numbers and cuts out only the map tiles that are on screen.
// Handing the same shapes to the map library whole took hundreds of megabytes, and an iPhone closes a page like that.
const W=2**28,EX=8192,TOP=15,BUF=1024;                       // world size in units: at zoom 15 one tile is 8192 units wide
const A64=new Uint8Array(128);[...'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789-_'].forEach((c,i)=>A64[c.charCodeAt(0)]=i);
const px=l=>Math.round((l+180)/360*W),py=l=>{const s=Math.sin(l*Math.PI/180);return Math.round((.5-Math.log((1+s)/(1-s))/(4*Math.PI))*W)};
/* ---- compact storage: one list of numbers for each kind of thing ---- */
class Ints{constructor(){this.a=new Int32Array(4096);this.n=0}push(v){if(this.n===this.a.length){const b=new Int32Array(this.n*2);b.set(this.a);this.a=b}this.a[this.n++]=v}done(){this.a=this.a.slice(0,this.n);return this}}
const make=type=>({type,xy:new Ints,part:new Ints,first:new Ints,box:new Ints,prop:new Ints,low:new Ints,props:[],seen:new Map});
// first[i]: a feature's first part. part[j]: where a part starts in xy; bit 0 marks an outer ring
function begin(s,p,low=0){const key=JSON.stringify(p);let i=s.seen.get(key);if(i===undefined){i=s.props.length;s.props.push(p);s.seen.set(key,i)}s.prop.push(i);s.low.push(low);s.first.push(s.part.n);s.b=[W,W,0,0]}
const end=s=>s.b.forEach(v=>s.box.push(v));
function point(s,x,y){s.xy.push(x);s.xy.push(y);const b=s.b;if(x<b[0])b[0]=x;if(y<b[1])b[1]=y;if(x>b[2])b[2]=x;if(y>b[3])b[3]=y}
function read(s,str,q=1e5,outer=1){s.part.push(s.xy.n*2+outer);let i=0,x=0,y=0;const n=()=>{let r=0,m=1,v;do{v=A64[str.charCodeAt(i++)];r+=(v&31)*m;m*=32}while(v>31);return r&1?-(r+1)/2:r/2};while(i<str.length){x+=n();y+=n();point(s,px(42+x/q),py(36+y/q))}}
function finish(s){s.first.push(s.part.n);s.part.push(s.xy.n*2);for(const k of['xy','part','first','box','prop','low'])s[k]=s[k].done().a;s.seen=null;s.n=s.prop.length;return s}
const metres=(s,a,b)=>{let d=0;for(let i=a+2;i<b;i+=2)d+=Math.hypot(s.xy.a[i]-s.xy.a[i-2],s.xy.a[i+1]-s.xy.a[i-1]);return d*40075017*.8/W};
const areas=(s,r,p)=>{begin(s,p);for(const poly of r.g)poly.forEach((g,i)=>read(s,g,1e5,i?0:1));end(s)};
const READ={
  land:a=>{const s=make(3);for(const r of a)areas(s,r,{k:r.k});return s},
  water:a=>{const s=make(0);for(const r of a)if(r.t==='p')areas(s,r,{t:'p'});else{begin(s,{t:'l',k:r.k},r.k?10:0);for(const g of r.g)read(s,g);end(s)}return s},
  roads:a=>{const s=make(2);for(const r of a){begin(s,r.o?{k:r.k,o:1}:{k:r.k},r.m?r.k>8?11:10:0);read(s,r.g);end(s)}return s},
  build:a=>{const s=make(3);a.forEach((x,i)=>{const p={e:+(6+(i*7%5)*.8).toFixed(1)};if(typeof x!=='string')p.h=x[1];begin(s,p);read(s,typeof x==='string'?x:x[0],5e5);end(s)});return s},
  lane:a=>{const s=make(2);for(const r of a)for(const g of r.g){begin(s,{k:r.k,o:r.o,d:0});const f=s.xy.n;read(s,g,5e5);const d=metres(s,f,s.xy.n)>45?46:20;s.prop.n--;const p={k:r.k,o:r.o,d},key=JSON.stringify(p);let i=s.seen.get(key);if(i===undefined){i=s.props.length;s.props.push(p);s.seen.set(key,i)}s.prop.push(i);end(s)}return s}};
/* ---- road names: pieces with the same name are chained, so long roads carry readable names ---- */
const named=[];let names=null;
function gather(a){for(const r of a)if(r.n!=null&&r.k<9){const s=make(2);begin(s,{});read(s,r.g);named.push({n:r.n,k:r.k,c:s.xy.done().a})}}
function chain(){const g=new Map,K=(c,i)=>(c[i]-15e7)*2**24+(c[i+1]-9e7);for(const r of named){const k=r.n*16+r.k;g.has(k)?g.get(k).push(r):g.set(k,[r])}
  const s=make(2);for(const l of g.values()){const m=new Map,left=new Set(l),last=r=>K(r.c,r.c.length-2);for(const r of l){const k=K(r.c,0);m.has(k)?m.get(k).push(r):m.set(k,[r])}
    const heads=new Set(l.map(last));for(const r of[...l.filter(r=>!heads.has(K(r.c,0))),...l]){if(!left.has(r))continue;left.delete(r);begin(s,{s:r.k,x:r.n});s.part.push(s.xy.n*2+1);let c=r,n,from=0;for(;;){for(let i=from;i<c.c.length;i+=2)point(s,c.c[i],c.c[i+1]);from=2;n=(m.get(last(c))||[]).find(x=>left.has(x));if(!n)break;left.delete(n);c=n}end(s)}}
  return finish(s)}
/* ---- cutting a tile ---- */
let out=new Uint8Array(1<<16),at=0;const room=n=>{if(at+n>out.length){const b=new Uint8Array(Math.max(out.length*2,at+n));b.set(out);out=b}};
const vi=v=>{room(10);while(v>127){out[at++]=v%128|128;v=Math.floor(v/128)}out[at++]=v},zz=v=>vi(v<0?-v*2-1:v*2);
const utf=new TextEncoder,block=(tag,f)=>{vi(tag);const a=at;room(5);at+=5;f();const n=at-a-5;out[a]=n&127|128;out[a+1]=n>>>7&127|128;out[a+2]=n>>>14&127|128;out[a+3]=n>>>21&127|128;out[a+4]=n>>>28&15};
const text=(tag,s)=>{const b=utf.encode(s);vi(tag);vi(b.length);room(b.length);out.set(b,at);at+=b.length};
// fewer points when far away: drops those that would move the line by less than a quarter of a pixel
function thin(p,tol){const n=p.length;if(n<=6)return p;const t2=tol*tol,keep=new Uint8Array(n/2);keep[0]=keep[n/2-1]=1;const st=[0,n-2];while(st.length){const b=st.pop(),a=st.pop(),ax=p[a],ay=p[a+1],dx=p[b]-ax,dy=p[b+1]-ay,l=dx*dx+dy*dy;let m=t2,w=-1;for(let i=a+2;i<b;i+=2){let x=p[i]-ax,y=p[i+1]-ay;if(l){const t=Math.max(0,Math.min(1,(x*dx+y*dy)/l));x-=t*dx;y-=t*dy}const d=x*x+y*y;if(d>m){m=d;w=i}}if(w>0){keep[w/2]=1;st.push(a,w,w,b)}}
  const o=[];for(let i=0;i<n;i+=2)if(keep[i/2])o.push(p[i],p[i+1]);return o}
const LO=-BUF,HI=EX+BUF;
function cutLine(p){const R=[];let c=null;for(let i=2;i<p.length;i+=2){const ax=p[i-2],ay=p[i-1],dx=p[i]-ax,dy=p[i+1]-ay;let a=0,b=1,ok=true;for(const[q,r]of[[-dx,ax-LO],[dx,HI-ax],[-dy,ay-LO],[dy,HI-ay]]){if(!q){if(r<0){ok=false;break}}else{const t=r/q;if(q<0){if(t>b){ok=false;break}if(t>a)a=t}else{if(t<a){ok=false;break}if(t<b)b=t}}}
    if(!ok){c=null;continue}if(!c||a>0){c=[ax+dx*a,ay+dy*a];R.push(c)}c.push(ax+dx*b,ay+dy*b);if(b<1)c=null}return R}
function cutArea(p){for(let e=0;e<4&&p.length;e++){const ax=e>>1,lim=e&1?HI:LO,inside=v=>e&1?v<=lim:v>=lim,o=[];let j=p.length-2;for(let i=0;i<p.length;i+=2){const A=p[j+ax],B=p[i+ax];if(inside(A)!==inside(B)){const t=(lim-A)/(B-A);o.push(p[j]+(p[i]-p[j])*t,p[j+1]+(p[i+1]-p[j+1])*t)}if(inside(B))o.push(p[i],p[i+1]);j=i}p=o}return p}
const whole=(p,closed)=>{const o=[];for(let i=0;i<p.length;i+=2){const x=Math.round(p[i]),y=Math.round(p[i+1]),n=o.length;if(n&&o[n-2]===x&&o[n-1]===y)continue;o.push(x,y)}if(closed)while(o.length>2&&o[0]===o[o.length-2]&&o[1]===o[o.length-1])o.length-=2;return o};
const twice=p=>{let a=0;for(let i=0,j=p.length-2;i<p.length;j=i,i+=2)a+=p[j]*p[i+1]-p[i]*p[j+1];return a};
function tile(name,s,z,x,y){at=0;const sc=2**(TOP-z),ox=x*EX,oy=y*EX,x0=(ox-BUF)*sc,x1=(ox+EX+BUF)*sc,y0=(oy-BUF)*sc,y1=(oy+EX+BUF)*sc,B=s.box,tol=z>=TOP?0:z>13&&s.type===3?1.6:4,keys=new Map,vals=new Map;let any=false;
  block(26,()=>{text(10,name);vi(120);vi(2);vi(40);vi(EX);
    for(let f=0;f<s.n;f++){const b=f*4;if(B[b]>x1||B[b+2]<x0||B[b+1]>y1||B[b+3]<y0||s.low[f]>z)continue;const p=s.props[s.prop[f]],type=s.type||(p.t==='p'?3:2);
      if(type===3&&(B[b+2]-B[b])/sc<6&&(B[b+3]-B[b+1])/sc<6)continue;const inIt=B[b]>=x0&&B[b+2]<=x1&&B[b+1]>=y0&&B[b+3]<=y1,G=[];let skip=false;
      for(let j=s.first[f];j<s.first[f+1];j++){const outer=s.part[j]&1,a=s.part[j]>>>1,e=s.part[j+1]>>>1;if(!outer&&skip)continue;let c=new Array(e-a);for(let i=a,k=0;i<e;i+=2){c[k++]=s.xy[i]/sc-ox;c[k++]=s.xy[i+1]/sc-oy}
        if(type===2){if(tol)c=thin(c,tol);for(const l of inIt?[c]:cutLine(c)){const w=whole(l);if(w.length>3)G.push(w)}}
        else{if(tol)c=thin(c,tol);if(!inIt)c=cutArea(c);c=whole(c,true);const A=c.length>5?twice(c):0;if(Math.abs(A)<(tol?24:2)){if(outer)skip=true;continue}if(outer)skip=false;if(A>0!==!!outer){const r=[];for(let i=c.length-2;i>=0;i-=2)r.push(c[i],c[i+1]);c=r}G.push(c)}}
      if(!G.length)continue;any=true;
      block(18,()=>{block(18,()=>{for(const k in p){if(p[k]==null)continue;if(!keys.has(k))keys.set(k,keys.size);const v=typeof p[k]+p[k];if(!vals.has(v))vals.set(v,[vals.size,p[k]]);vi(keys.get(k));vi(vals.get(v)[0])}});vi(24);vi(type);
        block(34,()=>{let X=0,Y=0;for(const c of G){vi(9);zz(c[0]-X);zz(c[1]-Y);X=c[0];Y=c[1];vi((c.length/2-1)*8+2);for(let i=2;i<c.length;i+=2){zz(c[i]-X);zz(c[i+1]-Y);X=c[i];Y=c[i+1]}if(type===3)vi(15)}})})}
    for(const k of keys.keys())text(26,k);
    for(const[,v]of vals.values())block(34,()=>{if(typeof v==='string')text(10,v);else if(Number.isInteger(v)){vi(48);zz(v)}else{vi(25);room(8);new DataView(out.buffer).setFloat64(at,v,true);at+=8}})});
  return any?out.slice(0,at).buffer:new ArrayBuffer(0)}
/* ---- talking to the page ---- */
const sets={},open={},ready=k=>open[k]||=(()=>{let go;const p=new Promise(r=>go=r);p.go=go;return p})(),drop=new Set;let left=2;
function label(){if(!names||left)return;const s=sets.rlab||=chain();named.length=0;for(const p of s.props)p.i='road|'+names[p.x];ready('rlab').go()}
self.onmessage=async({data:m})=>{
  if(m.set){sets[m.set]=finish(READ[m.how](m.rows));if(m.how==='roads'){gather(m.rows);left--;label()}ready(m.set).go()}
  else if(m.names){names=m.names;label()}
  else if(m.drop)drop.add(m.drop);
  else if(m.get){await ready(m.name);if(drop.delete(m.get))return;try{const b=tile(m.name,sets[m.name],m.z,m.x,m.y);self.postMessage({id:m.get,b},[b])}catch(e){self.postMessage({id:m.get,e:String(e)})}}
};
