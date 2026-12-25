// 3D models for the driving view: the car, traffic lights and trees, drawn into the map with three.js.
// Units inside the scene are metres: x east, y up, z south. The car's own model faces +z.
self.DriveScene=(()=>{
const T=()=>self.THREE;
const bytes=s=>Uint8Array.from(atob(s),c=>c.charCodeAt(0));
let parts=null,lib=null;
// loaded only when a drive starts, so the map itself opens as fast as before
const load=()=>lib||=Promise.all([new Promise((ok,no)=>{if(self.THREE)return ok();const s=document.createElement('script');s.src='lib/three-lite.js';s.onload=ok;s.onerror=()=>no(Error('three'));document.head.append(s)}),fetch('data/car.json').then(r=>{if(!r.ok)throw Error('car');return r.json()})]).then(r=>{parts=r[1]}).catch(e=>{lib=null;throw e});

function glowTexture(stops){const c=document.createElement('canvas');c.width=c.height=128;const g=c.getContext('2d'),r=g.createRadialGradient(64,64,0,64,64,64);stops.forEach(([o,v])=>r.addColorStop(o,v));g.fillStyle=r;g.fillRect(0,0,128,128);const t=new(T().CanvasTexture)(c);t.colorSpace=T().SRGBColorSpace;return t}
// a night sky with a few soft strips of light, which is what the paint and glass reflect
function sky(renderer){const H=T(),s=new H.Scene,box=(c,i,w,h,x,y,z)=>{const m=new H.Mesh(new H.BoxGeometry(w,h,.1),new H.MeshBasicMaterial({color:new H.Color(c).multiplyScalar(i),side:H.DoubleSide}));m.position.set(x,y,z);m.lookAt(0,0,0);s.add(m)};
  const d=new H.Mesh(new H.SphereGeometry(40,24,16),new H.MeshBasicMaterial({side:H.BackSide,vertexColors:true})),p=d.geometry.attributes.position,col=[];for(let i=0;i<p.count;i++){const y=p.getY(i)/40,c=new H.Color(y>0?'#5b74ad':'#141a2a').lerp(new H.Color(y>0?'#b9cbf0':'#070a12'),Math.abs(y)**.7);col.push(c.r,c.g,c.b)}d.geometry.setAttribute('color',new H.Float32BufferAttribute(col,3));s.add(d);
  box('#ffffff',7,16,3,0,18,4);box('#dbe7ff',4,3,12,-20,9,0);box('#dbe7ff',4,3,12,20,9,0);box('#ffffff',3,22,2,0,9,-24);
  const g=new H.PMREMGenerator(renderer),t=g.fromScene(s,.02).texture;g.dispose();return t}

function car(){const H=T(),g=new H.Group,mat={paint:new H.MeshPhysicalMaterial({color:'#f3f6fc',metalness:.12,roughness:.26,clearcoat:1,clearcoatRoughness:.06}),trim:new H.MeshStandardMaterial({color:'#1a1f2b',metalness:.55,roughness:.38}),black:new H.MeshStandardMaterial({color:'#0b0d13',roughness:.75}),
    glass:new H.MeshPhysicalMaterial({color:'#0a101d',metalness:.35,roughness:.05,clearcoat:1}),tail:new H.MeshStandardMaterial({color:'#5a0206',emissive:'#ff1414',emissiveIntensity:1.6,roughness:.4,toneMapped:false}),signal:new H.MeshStandardMaterial({color:'#4a2000',emissive:'#ff8a1a',emissiveIntensity:.25}),head:new H.MeshStandardMaterial({color:'#dfeaff',emissive:'#dcebff',emissiveIntensity:2}),tire:new H.MeshStandardMaterial({color:'#101216',roughness:.85}),rim:new H.MeshStandardMaterial({color:'#c3cad8',metalness:.9,roughness:.28})};
  for(const o of parts){const b=new H.BufferGeometry,p=new Int16Array(bytes(o.p).buffer),q=new Float32Array(p.length);for(let i=0;i<p.length;i++)q[i]=p[i]/12000;b.setAttribute('position',new H.BufferAttribute(q,3));b.setAttribute('normal',new H.BufferAttribute(new Int8Array(bytes(o.n).buffer),3,true));b.setIndex(new H.BufferAttribute(new Uint16Array(bytes(o.i).buffer),1));const m=new H.Mesh(b,mat[o.part]);m.renderOrder=3;g.add(m);if(o.part==='tail'){b.computeBoundingBox();const e=b.boundingBox,l=new H.Mesh(new H.BoxGeometry((e.max.x-e.min.x)*.96,.05,.06),mat.tail);l.position.set(0,(e.min.y+e.max.y)/2-.02,e.min.z+.02);l.renderOrder=3;g.add(l);g.tailAt=[l.position.y,l.position.z-.12]}}
  const flat=(tex,w,l,z,o,add)=>{const m=new H.Mesh(new H.PlaneGeometry(w,l),new H.MeshBasicMaterial({map:tex,transparent:true,opacity:o,depthWrite:false,...(add?{blending:H.AdditiveBlending}:{})}));m.rotation.x=-Math.PI/2;m.position.set(0,.02,z);m.renderOrder=add?1:2;g.add(m);return m};
  flat(glowTexture([[0,'rgba(0,0,0,.95)'],[.45,'rgba(0,0,0,.75)'],[1,'rgba(0,0,0,0)']]),4.2,6.6,.2,.9);
  // headlight beam on the road
  const c=document.createElement('canvas');c.width=128;c.height=256;const k=c.getContext('2d'),r=k.createLinearGradient(0,256,0,0);r.addColorStop(0,'rgba(205,225,255,.75)');r.addColorStop(.35,'rgba(190,215,255,.28)');r.addColorStop(1,'rgba(180,205,255,0)');k.filter='blur(7px)';k.fillStyle=r;for(const x of[44,84]){k.beginPath();k.moveTo(x-8,250);k.lineTo(x+8,250);k.lineTo(x+34,8);k.lineTo(x-34,8);k.fill()}
  const t=new H.CanvasTexture(c);t.colorSpace=H.SRGBColorSpace;const beam=flat(t,5.4,11,7.4,.6,true);beam.rotation.z=Math.PI;
  const red=new H.Sprite(new H.SpriteMaterial({map:glowTexture([[0,'rgba(255,50,40,.9)'],[.3,'rgba(255,30,30,.35)'],[1,'rgba(255,0,0,0)']]),blending:H.AdditiveBlending,depthWrite:false,transparent:true}));red.scale.set(3.4,1.3,1);red.position.set(0,...(g.tailAt||[.72,-2.1]));red.renderOrder=4;g.add(red);
  g.brake=v=>{mat.tail.emissiveIntensity=1.3+v*3;red.material.opacity=.22+v*.75};g.brake(0);return g}

const LAMP=['#ff2f26','#ffb81c','#1fe06f'];
// a signal on a pole with an arm over the road; the driver looks along +z, so lamps face -z
function signal(glow,lite){const H=T(),g=new H.Group,steel=new H.MeshStandardMaterial({color:'#8b95a9',metalness:.7,roughness:.42}),shell=new H.MeshStandardMaterial({color:'#12151d',metalness:.2,roughness:.5}),board=new H.MeshStandardMaterial({color:'#0a0c12',roughness:.65}),edge=new H.MeshStandardMaterial({color:'#f2f5fb',roughness:.5,emissive:'#aab4c8',emissiveIntensity:.35});
  const add=(geo,m,x,y,z,rx=0,rz=0)=>{const o=new H.Mesh(geo,m);o.position.set(x,y,z);o.rotation.set(rx,0,rz);g.add(o);return o};
  add(new H.CylinderGeometry(.1,.15,6.1,14),steel,0,3.05,0);add(new H.CylinderGeometry(.32,.36,.22,18),steel,0,.11,0);if(!lite)add(new H.CylinderGeometry(.07,.095,3.9,12),steel,1.85,5.75,0,0,Math.PI/2+.05);add(new H.SphereGeometry(.13,12,8),steel,0,6.1,0);
  const lamps=[],head=(x,y,s)=>{const q=new H.Group;q.position.set(x,y,-.12);q.scale.setScalar(s);g.add(q);const put=(geo,m,px,py,pz,rx=0)=>{const o=new H.Mesh(geo,m);o.position.set(px,py,pz);o.rotation.x=rx;q.add(o);return o};
    put(new H.BoxGeometry(1.02,2.32,.05),edge,0,0,.03);put(new H.BoxGeometry(.92,2.22,.07),board,0,0,.01);put(new H.BoxGeometry(.6,1.86,.34),shell,0,0,-.14);
    const L=LAMP.map((c,i)=>{const y=.59-i*.59,m=new H.MeshStandardMaterial({color:'#05060a',emissive:c,emissiveIntensity:.1,roughness:.25,toneMapped:false,envMapIntensity:.35}),d=put(new H.SphereGeometry(.235,24,14,0,Math.PI*2,0,Math.PI/2),m,0,y,-.3,-Math.PI/2);d.scale.y=.45;
      const hood=put(new H.CylinderGeometry(.275,.275,.34,20,1,true,-Math.PI/2-.35,Math.PI+.7),new H.MeshStandardMaterial({color:'#0b0d13',roughness:.7,side:H.DoubleSide}),0,y,-.44,Math.PI/2);hood.rotation.y=Math.PI;
      const s=new H.Sprite(new H.SpriteMaterial({map:glow,color:c,blending:H.AdditiveBlending,transparent:true,depthWrite:false,depthTest:false,opacity:0}));s.position.set(0,y,-.62);s.scale.setScalar(2.1);s.renderOrder=6;q.add(s);return{m,s}});lamps.push(L)};
  if(lite)head(0,5.1,1.05);else{head(3.55,5.35,1.12);head(0,3.5,.82)}
  const line=new H.Mesh(new H.PlaneGeometry(1,.45),new H.MeshBasicMaterial({color:'#f4f7ff',transparent:true,opacity:.88,depthWrite:false}));line.rotation.x=-Math.PI/2;line.position.y=.03;g.add(line);g.line=line;
  const sh=new H.Mesh(new H.PlaneGeometry(2,2),new H.MeshBasicMaterial({map:glowTexture([[0,'rgba(0,0,0,.8)'],[1,'rgba(0,0,0,0)']]),transparent:true,depthWrite:false}));sh.rotation.x=-Math.PI/2;sh.position.y=.02;g.add(sh);
  // which lamp is lit: 'r', 'a', 'g', or null when the timing is not known, which shows all three softly and claims nothing
  g.show=k=>{if(g.k===k)return;g.k=k;for(const L of lamps)L.forEach(({m,s},i)=>{const on=k==='rag'[i],q=k==null;m.emissiveIntensity=on?1.02:q?.62:.07;s.material.opacity=on?.8:0})};g.k=0;g.show(null);return g}

function tree(){const H=T();return[new H.InstancedMesh(new H.IcosahedronGeometry(1.7,1),new H.MeshStandardMaterial({color:'#2f8f63',roughness:.85,flatShading:true}),160),new H.InstancedMesh(new H.CylinderGeometry(.16,.24,2.2,7),new H.MeshStandardMaterial({color:'#5b4a43',roughness:.9}),160)]}

/** MapLibre custom layer. state: {c:[lng,lat], head, size, brake, lights:[{key,c,head,k,off}], trees:[[lng,lat]]} */
function layer(state){const H=T();let map,renderer,scene,cam,body,trees,glow,env,chev=[];const sig=new Map,RAD=Math.PI/180;
  const L={id:'scene3d',type:'custom',renderingMode:'3d',tips:new Map,
  onAdd(m,gl){map=m;renderer=new H.WebGLRenderer({canvas:m.getCanvas(),context:gl,antialias:true});renderer.autoClear=false;renderer.toneMapping=H.ACESFilmicToneMapping;renderer.toneMappingExposure=1.15;
    scene=new H.Scene;cam=new H.Camera;env=sky(renderer);scene.environment=env;scene.environmentIntensity=.95;scene.add(new H.HemisphereLight('#c9d8ff','#1b2236',.7));const s=new H.DirectionalLight('#ffffff',1.7);s.position.set(-4,9,5);scene.add(s);
    glow=glowTexture([[0,'rgba(255,255,255,1)'],[.18,'rgba(255,255,255,.55)'],[.5,'rgba(255,255,255,.13)'],[1,'rgba(255,255,255,0)']]);body=car();scene.add(body);{const c=document.createElement('canvas');c.width=c.height=256;const g=c.getContext('2d'),r=g.createLinearGradient(0,20,0,236);r.addColorStop(0,'rgba(255,255,255,1)');r.addColorStop(1,'rgba(200,255,232,.12)');g.fillStyle=r;g.beginPath();g.moveTo(128,26);g.lineTo(244,142);g.lineTo(244,214);g.lineTo(128,102);g.lineTo(12,214);g.lineTo(12,142);g.fill();const t=new H.CanvasTexture(c);t.colorSpace=H.SRGBColorSpace;t.anisotropy=8;
      for(let i=0;i<4;i++){const m=new H.Mesh(new H.PlaneGeometry(1,1),new H.MeshBasicMaterial({map:t,transparent:true,depthWrite:false,toneMapped:false}));m.rotation.order='YXZ';m.rotation.x=-Math.PI/2;m.renderOrder=0;m.visible=false;chev.push(m);scene.add(m)}}
    trees=tree();trees.forEach(t=>{t.frustumCulled=false;t.count=0;scene.add(t)});renderer.resetState()},
  onRemove(){env?.dispose();scene?.traverse(o=>{o.geometry?.dispose();if(o.material)[o.material].flat().forEach(m=>{m.map?.dispose();m.dispose()})});sig.clear()},
  render(gl,args){const S=state;if(!S.c)return;const M=self.maplibregl.MercatorCoordinate,o=M.fromLngLat(S.c),u=o.meterInMercatorCoordinateUnits(),at=c=>{const q=M.fromLngLat(c);return[(q.x-o.x)/u,(q.y-o.y)/u]};
    const full=new H.Matrix4().fromArray(args.defaultProjectionData.mainMatrix).multiply(new H.Matrix4().makeTranslation(o.x,o.y,o.z||0)).multiply(new H.Matrix4().makeScale(u,-u,u)).multiply(new H.Matrix4().makeRotationX(Math.PI/2));
    // the map gives one matrix for everything; the eye's place is worked out so that reflections are right
    const eye=new H.Vector3,inv=full.clone().invert(),n=new H.Vector4(0,0,1,0).applyMatrix4(inv),F=full.elements,d=new H.Vector3(F[3],F[7],F[11]).normalize();const b=map.getBearing()*RAD;
    eye.set(n.x/n.w,n.y/n.w,n.z/n.w);const view=new H.PerspectiveCamera;view.position.copy(eye);view.up.set(0,1,0);if(Math.abs(d.y)>.999)view.up.set(Math.sin(b),0,-Math.cos(b));view.lookAt(eye.clone().add(d));view.updateMatrixWorld(true);
    cam.matrixAutoUpdate=false;cam.matrixWorldAutoUpdate=false;cam.matrixWorld.copy(view.matrixWorld);cam.matrixWorldInverse.copy(view.matrixWorld).invert();cam.projectionMatrix.copy(full).multiply(view.matrixWorld);{const e=cam.projectionMatrix.elements,s=1/Math.abs(e[11]);for(let i=0;i<16;i++)e[i]*=s;e[11]=-1;e[3]=e[7]=e[15]=0}cam.projectionMatrixInverse.copy(cam.projectionMatrix).invert();
    body.scale.setScalar(S.size);body.rotation.y=Math.PI-S.head*RAD;body.brake(S.brake||0);
    const keep=new Set;L.tips.clear();for(const l of S.lights||[]){keep.add(l.key);let g=sig.get(l.key);if(!g){g=signal(glow,l.lite);sig.set(l.key,g);scene.add(g)}const[x,z]=at(l.c),h=l.head*RAD,k=S.size*(l.lite?.78:.9);g.scale.setScalar(k);
      // right-hand traffic: the pole stands at the right edge and the arm reaches back over the lane
      const w=l.off;g.position.set(x+Math.cos(h)*w,0,z+Math.sin(h)*w);g.rotation.y=Math.PI-h;g.show(l.k);g.line.scale.x=w*1.7/k;g.line.position.x=w/k;
      const p=new H.Vector4(l.lite?0:3.55,l.lite?6.5:6.75,-.2,1).applyMatrix4(g.updateMatrixWorld()||g.matrixWorld).applyMatrix4(full);L.tips.set(l.key,p.w>0?[(p.x/p.w+1)/2,(1-p.y/p.w)/2,p.w]:null)}
    for(const[k,g]of sig)if(!keep.has(k)){scene.remove(g);sig.delete(k)}
    chev.forEach((m,i)=>{const q=S.chev?.[i];m.visible=!!q;if(q){const[x,z]=at(q.c);m.position.set(x,.05,z);m.rotation.y=-q.head*RAD;m.scale.setScalar(S.path*.95);m.material.opacity=q.o}});
    {const m=new H.Matrix4,q=(S.trees||[]).slice(0,160);q.forEach((c,i)=>{const[x,z]=at(c),r=1+((c[0]*1e5|0)%7)/12;trees[0].setMatrixAt(i,m.makeScale(r,r*1.15,r).setPosition(x,3.3*r,z));trees[1].setMatrixAt(i,m.makeScale(1,r,1).setPosition(x,1.1*r,z))});trees.forEach(t=>{t.count=q.length;t.instanceMatrix.needsUpdate=true})}
    renderer.resetState();
    // trees keep their place behind buildings; the car and the signals are always in sight
    body.visible=false;sig.forEach(g=>g.visible=false);trees.forEach(t=>t.visible=true);const cv=chev.map(m=>m.visible);chev.forEach(m=>m.visible=false);renderer.render(scene,cam);
    renderer.clearDepth();body.visible=true;sig.forEach(g=>g.visible=true);trees.forEach(t=>t.visible=false);chev.forEach((m,i)=>m.visible=cv[i]);renderer.render(scene,cam);renderer.resetState()}};
  return L}
return{load,layer,_parts:()=>({car,signal,sky,glowTexture})};
})();
