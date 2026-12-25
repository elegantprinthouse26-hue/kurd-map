// Driving directions computed in the browser on the road network itself.
const Router=(()=>{
const KMH=[85,65,54,45,37,28,21,14,14,10,8];
let N,E,off,adj,main;
const M=111320,R=Math.PI/180;
const dist=(a,b)=>{const c=Math.cos((a[1]+b[1])/2*R);return M*Math.hypot((a[0]-b[0])*c,a[1]-b[1])};
function build(roads){
  const use=new Map,key=p=>Math.round((p[0]-42)*1e5+3e4)*3e5+Math.round((p[1]-36)*1e5+5e4);
  const rs=roads.filter(r=>r.k<=9&&!r.x);
  for(const r of rs)r.c.forEach((p,i)=>{const k=key(p);use.set(k,(use.get(k)||0)+(i&&i<r.c.length-1?1:2))});
  const id=new Map;N=[];E=[];
  const node=p=>{const k=key(p);let i=id.get(k);if(i===undefined){i=N.length;id.set(k,i);N.push(p)}return i};
  for(const r of rs){let s=0,d=0;const c=r.c;
    for(let i=1;i<c.length;i++){d+=dist(c[i-1],c[i]);
      if(i===c.length-1||use.get(key(c[i]))>1){E.push({a:node(c[s]),b:node(c[i]),c:c.slice(s,i+1),d,t:d/KMH[r.k]*3.6+(r.k>4?2:.5),o:r.o,n:r.n,k:r.k,v:r.v});s=i;d=0}}}
  off=new Int32Array(N.length+1);for(const e of E){off[e.a+1]++;off[e.b+1]++}
  for(let i=1;i<off.length;i++)off[i]+=off[i-1];
  const pos=off.slice();adj=new Int32Array(E.length*2);E.forEach((e,i)=>{adj[pos[e.a]++]=i;adj[pos[e.b]++]=i});
  // largest connected network, so a start point never lands on an isolated lane
  const comp=new Int32Array(N.length).fill(-1);let best=0,size=0,c=0;
  for(let s=0;s<N.length;s++){if(comp[s]>=0)continue;const st=[s];comp[s]=c;let n=0;
    while(st.length){const u=st.pop();n++;for(let j=off[u];j<off[u+1];j++){const e=E[adj[j]],v=e.a===u?e.b:e.a;if(comp[v]<0){comp[v]=c;st.push(v)}}}
    if(n>size){size=n;best=c}c++}
  main=e=>comp[e.a]===best;
  rings();
}
const brg=(a,b)=>Math.atan2((b[0]-a[0])*Math.cos(a[1]*R),b[1]-a[1])/R;
const bend=(a,b)=>((b-a+540)%360+360)%360-180;           // + is right, - is left
// a point m metres along a line, from its start or its end
const reach=(c,back,m)=>{let i=back?c.length-1:0,p=c[i];const s=back?-1:1;while(c[i+s]){const d=dist(c[i],c[i+s]);if(d>=m&&d>0){const f=m/d;return[c[i][0]+(c[i+s][0]-c[i][0])*f,c[i][1]+(c[i+s][1]-c[i][1])*f]}m-=d;i+=s;p=c[i]}return p};
const leave=(e,fw,m=18)=>brg(fw?e.c[0]:e.c[e.c.length-1],reach(e.c,!fw,m)),arrive=(e,fw,m=18)=>brg(reach(e.c,fw,m),fw?e.c[e.c.length-1]:e.c[0]);
// roundabouts are not marked in the data: they are small, round, one-way loops that turn left all the way
function rings(){let n=0;
  for(const e0 of E){if(!e0.o||e0.q||e0.d>160)continue;const path=[e0];let e=e0,len=e0.d,ok=false;
    while(len<420&&path.length<24){if(e.b===e0.a){ok=true;break}let best=null,tb=60;const h=arrive(e,true,6);
      for(let j=off[e.b];j<off[e.b+1];j++){const x=E[adj[j]];if(!x.o||x.a!==e.b||x===e)continue;const t=bend(h,leave(x,true,6));if(t<tb&&t>-130){tb=t;best=x}}
      if(!best||path.includes(best))break;path.push(best);e=best;len+=best.d}
    if(!ok)continue;const c=path.flatMap(x=>x.c.slice(1)),k=Math.cos(c[0][1]*R);let A=0;for(let i=0;i<c.length;i++){const a=c[i],b=c[(i+1)%c.length];A+=((a[0]-c[0][0])*(b[1]-c[0][1])-(b[0]-c[0][0])*(a[1]-c[0][1]))*k}
    // where two divided roads cross there is a one-way square too, but with sharp corners
    let sharp=0;for(let i=0;i<c.length;i++)sharp=Math.max(sharp,Math.abs(bend(brg(c[(i+c.length-1)%c.length],c[i]),brg(c[i],c[(i+1)%c.length]))));
    A=A/2*M*M;if(A>0&&len>32&&sharp<62&&4*Math.PI*A/len**2>.78){n++;path.forEach(x=>x.q=n)}}
  rings.n=n}
// what to tell the driver: [{at, type, n: road after, exit}]
function guide(path,at){const T=[],out=(e,u)=>{const r=[];for(let j=off[u];j<off[u+1];j++){const x=E[adj[j]];if(x===e||x.o&&x.a!==u)continue;r.push([x,x.a===u])}return r};
  for(let j=1;j<path.length;j++){const A=path[j-1],B=path[j],a=A.e,b=B.e,u=B.fw?b.a:b.b,m=at[B.li];
    if(b.q&&a.q!==b.q){let x=0,i=j;for(i=j+1;i<path.length;i++){const p=path[i],v=p.fw?p.e.a:p.e.b;x+=out(path[i-1].e,v).filter(([y])=>y.q!==b.q&&y.k<9).length?1:0;if(p.e.q!==b.q)break}
      if(path[i])T.push({at:m,type:'round',exit:Math.max(1,x),n:path[i].e.n,to:at[path[i].li]});j=Math.max(j,i);continue}
    const h=arrive(a,A.fw),o=leave(b,B.fw),t=bend(h,o),s=Math.abs(t),alt=out(a,u).filter(([x])=>x!==b&&x.k<9).map(([x,f])=>({k:x.k,t:bend(h,leave(x,f)),n:x.n})),same=a.n!=null&&a.n===b.n;
    if(!alt.length)continue;
    const near=alt.filter(x=>Math.abs(x.t-t)<42&&Math.abs(x.t)<60),straight=alt.some(x=>Math.abs(x.t)<s-6);
    if(s<22){const f=near.find(x=>Math.abs(x.t)<s+9&&x.k<=Math.max(3,b.k));if(f&&b.k<=4&&!same)T.push({at:m,t:0,type:f.t>t?'keepl':'keepr',n:b.n});continue}
    if(s<50&&!(straight||near.length&&!same))continue;
    if(s>=50&&!straight&&(same||a.k===b.k&&alt.every(x=>x.k>b.k+1)))continue;
    T.push({at:m,t,type:'turn',n:b.n})}
  // the two halves of one junction, such as crossing a divided road, become a single instruction
  const O=[];for(const x of T){const p=O[O.length-1];if(p&&p.type==='turn'&&x.type==='turn'&&x.at-p.at<38){p.t+=x.t;p.n=x.n}else O.push({...x})}
  return O.filter(x=>x.type!=='turn'||Math.abs(x.t)>=22).map(x=>{if(x.type==='turn'){const s=Math.abs(x.t),d=x.t<0?'l':'r';x.type=s>150?'uturn':s>=50?'turn'+d:'slight'+d}delete x.t;return x})}
function snap(p){
  let best=1e9,r;const cx=Math.cos(p[1]*R);
  E.forEach((e,i)=>{if(!main(e))return;const c=e.c;
    for(let j=1;j<c.length;j++){const ax=(c[j-1][0]-p[0])*cx,ay=c[j-1][1]-p[1],bx=(c[j][0]-p[0])*cx,by=c[j][1]-p[1],dx=bx-ax,dy=by-ay,l=dx*dx+dy*dy;
      const t=l?Math.max(0,Math.min(1,-(ax*dx+ay*dy)/l)):0,x=ax+t*dx,y=ay+t*dy,d=x*x+y*y;
      if(d<best){best=d;r={e:i,j,p:[c[j-1][0]+(c[j][0]-c[j-1][0])*t,c[j-1][1]+(c[j][1]-c[j-1][1])*t]}}}});
  const e=E[r.e];let f=0;for(let j=1;j<r.j;j++)f+=dist(e.c[j-1],e.c[j]);f+=dist(e.c[r.j-1],r.p);
  r.f=e.d?Math.min(1,f/e.d):0;r.away=Math.sqrt(best)*M;return r;
}
// avoid: roads that already belong to another suggestion count as slower, so a different way can win
function find(A,B,avoid){
  const cost=e=>avoid?.has(e)?e.t*1.8:e.t;
  const s=snap(A),g=snap(B),es=E[s.e],eg=E[g.e];
  const T=new Float64Array(N.length).fill(Infinity),from=new Int32Array(N.length).fill(-1);
  const H=[],push=(k,u)=>{let i=H.length;H.push([k,u]);while(i){const p=i-1>>1;if(H[p][0]<=k)break;H[i]=H[p];i=p}H[i]=[k,u]};
  const pop=()=>{const r=H[0],x=H.pop();if(H.length){let i=0;for(;;){let c=2*i+1;if(c>=H.length)break;if(c+1<H.length&&H[c+1][0]<H[c][0])c++;if(H[c][0]>=x[0])break;H[i]=H[c];i=c}H[i]=x}return r};
  const h=u=>dist(N[u],g.p)/100*3.6;
  const seed=(u,t)=>{if(t<T[u]){T[u]=t;push(t+h(u),u)}};
  seed(es.b,cost(es)*(1-s.f));if(!es.o)seed(es.a,cost(es)*s.f);
  let best=Infinity,end=-1;
  if(s.e===g.e&&(g.f>=s.f||!es.o)){best=es.t*Math.abs(g.f-s.f);end=-2}
  while(H.length){const[k,u]=pop();if(k>=best)break;if(k>T[u]+h(u)+1e-9)continue;
    if(u===eg.a&&T[u]+cost(eg)*g.f<best){best=T[u]+cost(eg)*g.f;end=u}
    if(u===eg.b&&!eg.o&&T[u]+cost(eg)*(1-g.f)<best){best=T[u]+cost(eg)*(1-g.f);end=u}
    for(let j=off[u];j<off[u+1];j++){const i=adj[j],e=E[i];if(e.o&&e.a!==u)continue;const v=e.a===u?e.b:e.a,t=T[u]+cost(e);if(t<T[v]){T[v]=t;from[v]=i;push(t+h(v),v)}}}
  if(end===-1)return null;
  const part=(e,q,toB)=>toB?[q.p,...e.c.slice(q.j)]:[q.p,...e.c.slice(0,q.j).reverse()];
  let line=[],ways=[],segs=[],path=[];const seg=(e,n)=>segs.push({i:n,v:e.v,n:e.n,k:e.k});
  if(end===-2){line=g.f>=s.f?[s.p,...es.c.slice(s.j,g.j),g.p]:[s.p,...es.c.slice(g.j,s.j).reverse(),g.p];seg(es,0)}
  else{const seq=[];let u=end;while(from[u]>=0){const e=E[from[u]];const v=e.a===u?e.b:e.a;seq.push([e,e.b===u]);u=v}
    seq.reverse();const sf=u===es.b&&!(u===es.a&&!es.o&&s.f<.5);line=part(es,s,sf);path.push({e:es,fw:sf,li:0});seg(es,0);
    for(const[e,fw]of seq){seg(e,line.length-1);path.push({e,fw,li:line.length-1});const c=fw?e.c:[...e.c].reverse();for(let i=1;i<c.length;i++)line.push(c[i]);
      const l=ways[ways.length-1];if(l&&l.n===e.n)l.d+=e.d;else ways.push({n:e.n,d:e.d})}
    seg(eg,line.length-1);path.push({e:eg,fw:end===eg.a,li:line.length-1});line.push(...part(eg,g,end===eg.b).reverse())}
  let d=0;const at=[0];for(let i=1;i<line.length;i++)at.push(d+=dist(line[i-1],line[i]));
  return{line,at,segs,turns:path.length?guide(path,at):[],d,t:avoid&&path.length?path.reduce((q,p,i)=>q+p.e.t*(i?i<path.length-1?1:p.fw?g.f:1-g.f:p.fw?1-s.f:s.f),0):best,edges:new Set(path.map(p=>p.e)),ways,away:Math.max(s.away,g.away)};
}
const near=p=>{const s=snap(p),e=E[s.e];return{c:s.p,away:s.away,v:e.v,n:e.n,k:e.k}};
const kmh=k=>KMH[k];
// up to two other ways that are really different and not much slower
function others(A,B,r){const out=[],used=new Set(r.edges);if(r.d<1200)return out;
  for(let i=0;i<2;i++){const x=find(A,B,used);if(!x)break;const all=[r,...out],same=y=>{let q=0;for(const e of x.edges)if(y.edges.has(e))q+=e.d;return q/x.d};
    if(x.t<r.t*1.4+60&&all.every(y=>same(y)<.72))out.push(x);x.edges.forEach(e=>used.add(e))}
  return out.sort((a,b)=>a.t-b.t)}
// the roads that lead into a junction, each with the place where its signal stands: [{p, h: heading of the cars, k, n}]
function arms(c,rad=30){const A=[],kx=Math.cos(c[1]*R)*M;
  for(const e of E){if(e.k>7)continue;const q=e.c[0],reach=e.d+rad+30;if(Math.abs(q[0]-c[0])*kx>reach||Math.abs(q[1]-c[1])*M>reach)continue;
    for(let i=1;i<e.c.length;i++){const a=e.c[i-1],b=e.c[i],da=dist(c,a),db=dist(c,b);if(da>rad===db>rad)continue;const into=da>rad;if(!into&&e.o)continue;
      let lo=0,hi=1;for(let j=0;j<14;j++){const m=(lo+hi)/2,p=[a[0]+(b[0]-a[0])*m,a[1]+(b[1]-a[1])*m];dist(c,p)>rad===into?lo=m:hi=m}
      const p=[a[0]+(b[0]-a[0])*lo,a[1]+(b[1]-a[1])*lo],h=(into?brg(a,b):brg(b,a))+360;if(Math.abs(bend(h,brg(p,c)))<62)A.push({p,h:h%360,k:e.k,n:e.n,o:e.o?1:0})}}
  A.sort((a,b)=>a.k-b.k);const O=[];for(const x of A){if(x.k>5&&O.length>2||O.length>4)continue;if(O.every(y=>Math.abs(bend(x.h,y.h))>38))O.push(x)}
  // roads are recognised 30 m out, where they are apart; the signals stand 7 m closer in
  for(const x of O)x.p=[x.p[0]+Math.sin(x.h*R)*7/kx,x.p[1]+Math.cos(x.h*R)*7/M];
  return O.sort((a,b)=>a.h-b.h)}
return{arms,others,rings:()=>rings.n,build,find,dist,near,kmh,ready:()=>!!E};
})();
