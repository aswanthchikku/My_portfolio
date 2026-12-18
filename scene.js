/* ═══════════════════════════════════════════════════════════
   scene.js: every Three.js scene on the page
   1) the five interactive 3D labs (skills network, vector space,
      data lab, AI robot, GenAI pipeline)
   2) the 3D hero (orb, wireframe shell, rings, dust)
   Self-contained: it brings its own helpers, so it does not depend
   on main.js and can load before or after it.
   ═══════════════════════════════════════════════════════════ */

/* ───────── 1) labs ───────── */
(function () {
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const still=matchMedia('(prefers-reduced-motion: reduce)').matches;
/* labs.js: shared 3D helpers + the five interactive 3D labs (skills network, vector space, data lab, AI robot, GenAI) */

/* 3D helper */
const css=getComputedStyle(document.documentElement),col=v=>new THREE.Color(css.getPropertyValue(v).trim());
function mk3d(box,fov,z,setup){if(!box||!window.THREE)return;try{
const R=new THREE.WebGLRenderer({antialias:true,alpha:true});R.setPixelRatio(Math.min(devicePixelRatio,2));box.appendChild(R.domElement);
const S=new THREE.Scene(),C=new THREE.PerspectiveCamera(fov,1,.1,100);C.position.z=z;const G=new THREE.Group();S.add(G);
const m={x:0,y:0};let draw;const tick=setup(S,G,m,()=>draw&&draw(),still,{C,R,box})||(()=>{});
const size=()=>{const w=box.clientWidth,h=box.clientHeight;R.setSize(w,h,false);C.aspect=w/h;C.updateProjectionMatrix()};new ResizeObserver(size).observe(box);size();
box.addEventListener('pointermove',e=>{const r=box.getBoundingClientRect();m.x=((e.clientX-r.left)/r.width-.5)*1.2;m.y=((e.clientY-r.top)/r.height-.5)*.7});
box.addEventListener('pointerleave',()=>{m.x=m.y=0});
let vis=true;new IntersectionObserver(e=>vis=e[0].isIntersecting).observe(box);
const t0=performance.now();draw=()=>{tick(still?0:(performance.now()-t0)/1000);G.rotation.x+=(m.y-G.rotation.x)*.06;R.render(S,C)};
draw();if(!still)(function l(){requestAnimationFrame(l);if(vis&&!document.hidden)draw()})();
}catch(e){box.style.display='none'}}
const gs=()=>(Math.random()+Math.random()+Math.random()-1.5);
const gtex=!window.THREE?null:(()=>{const c=document.createElement('canvas');c.width=c.height=64;const x=c.getContext('2d'),g=x.createRadialGradient(32,32,0,32,32,32);g.addColorStop(0,'rgba(255,255,255,1)');g.addColorStop(.25,'rgba(255,255,255,.55)');g.addColorStop(1,'rgba(255,255,255,0)');x.fillStyle=g;x.fillRect(0,0,64,64);return new THREE.CanvasTexture(c)})();
const glowPts=(geo,o)=>new THREE.Points(geo,new THREE.PointsMaterial(Object.assign({map:gtex,transparent:true,depthWrite:false,blending:THREE.AdditiveBlending},o)));
/* 3D colour palette for the hero brain, AI lab and GenAI lab: change colours here */
const P3=!window.THREE?{}:{rim1:new THREE.Color(0xFF6A00),rim2:new THREE.Color(0xFFC36B),brain:0xFFA040,brainE:0xD25A00,spec:0xFFE8CC,net:[0xFFE2A8,0xFFFFFF,0xFFB347,0xFF8A5B],bead:0xFFF3DC,bolt:0xFFF1D9,ray:0xFFC36B,halo:0xFF9A3C,glow:0xFF9A3C,edge:0xFFB347,node:0xFFE2A8};

/* skills: interactive 3D neural network */
mk3d($('#nn'),42,11,(S,G,m,redraw,still,cx)=>{
const {C,box}=cx,sm=innerWidth<700,cl=new THREE.Color();
const D=[
{n:'Python & tools',s:'Python & tools',c:col('--warm'),k:['Python','NumPy','Pandas','Scikit-learn','NLTK']},
{n:'Data Analytics',s:'Data Analytics',c:col('--da'),k:['SQL','MySQL','Data Cleaning','EDA','Excel (Pivot Tables)','Power BI']},
{n:'Business Analysis',s:'Business Analysis',c:new THREE.Color(0x34D399),k:['Requirements Analysis','BRD / FRD','Agile / Scrum','JIRA','Stakeholder Communication','Business Insights']},
{n:'Machine Learning',s:'ML',c:col('--ai'),k:['Supervised Learning','Unsupervised Learning','K-Means Clustering','Statistics']},
{n:'Natural Language Processing',s:'NLP',c:new THREE.Color(0xF472B6),k:['Text Preprocessing','TF-IDF','Intent Classification','Conversational AI']},
{n:'Deep Learning',s:'Deep Learning',c:new THREE.Color(0x8B5CF6),k:['Neural Networks','PyTorch / TensorFlow'],L:1},
{n:'Generative AI',s:'GenAI',c:new THREE.Color(0x60A5FA),k:['LLMs','Prompt Engineering','RAG','Embeddings','LangChain'],L:1},
{n:'Artificial Intelligence',s:'AI',c:new THREE.Color(0xF1F7F4),k:['Artificial Intelligence']}];
const N=[],hits=[],E=[];
const lay=D.map((d,li)=>d.k.map((name,i)=>{const n=d.k.length,p=new THREE.Vector3((li-(D.length-1)/2)*1.75,(i-(n-1)/2)*Math.min(1.15,4.2/n),Math.sin(i*2.1+li*1.3)*.9);
const me=new THREE.Mesh(new THREE.SphereGeometry(.17,d.L?10:18,d.L?8:18),new THREE.MeshBasicMaterial({color:d.c,wireframe:!!d.L})),ha=new THREE.Mesh(new THREE.SphereGeometry(.3,14,14),new THREE.MeshBasicMaterial({color:d.c,transparent:true,opacity:.14,depthWrite:false})),hit=new THREE.Mesh(new THREE.SphereGeometry(.38,8,8),new THREE.MeshBasicMaterial({visible:false}));
me.position.copy(p);ha.position.copy(p);hit.position.copy(p);hit.userData.i=N.length;G.add(me,ha,hit);hits.push(hit);const o={p,d:li,name,me,ha,out:[],in:[],sc:1};N.push(o);return o}));
for(let l=0;l<D.length-1;l++){const A=lay[l],B=lay[l+1],ry=(a,i)=>a.length>1?i/(a.length-1):.5,pr=new Set();
A.forEach((a,i)=>B.map((b,j)=>[Math.abs(ry(A,i)-ry(B,j)),j]).sort((x,y)=>x[0]-y[0]).slice(0,3).forEach(x=>pr.add(i+'_'+x[1])));
B.forEach((b,j)=>{if(![...pr].some(k=>+k.split('_')[1]===j))pr.add(A.map((a,i)=>[Math.abs(ry(A,i)-ry(B,j)),i]).sort((x,y)=>x[0]-y[0])[0][1]+'_'+j)});
pr.forEach(k=>{const [i,j]=k.split('_').map(Number),a=A[i],b=B[j],mat=new THREE.LineBasicMaterial({color:D[l].c,transparent:true,opacity:.28});
G.add(new THREE.Line(new THREE.BufferGeometry().setFromPoints([a.p,b.p]),mat));const e={a,b,mat,src:D[l].c};E.push(e);a.out.push(e);b.in.push(e)})}
const lab=(txt,c)=>{const cv=document.createElement('canvas');cv.width=300;cv.height=64;const x=cv.getContext('2d');x.font='700 30px "DM Sans",sans-serif';x.textAlign='center';x.fillStyle='#'+c.getHexString();x.fillText(txt,150,42);const sp=new THREE.Sprite(new THREE.SpriteMaterial({map:new THREE.CanvasTexture(cv),transparent:true,depthWrite:false}));sp.scale.set(1.75,.38,1);return sp};
D.forEach((d,li)=>{const sp=lab(d.s,d.c);sp.position.set((li-(D.length-1)/2)*1.75,2.7,0);G.add(sp)});
const B=Array.from({length:sm?12:28},()=>({e:E[Math.floor(Math.random()*E.length)],t:Math.random(),s:.4+Math.random()*.4}));
const bg=new THREE.BufferGeometry(),bp=new THREE.BufferAttribute(new Float32Array(B.length*3),3),bc=new THREE.BufferAttribute(new Float32Array(B.length*3),3);bg.setAttribute('position',bp);bg.setAttribute('color',bc);G.add(glowPts(bg,{size:.36,vertexColors:true,opacity:.95}));
B.forEach((b,i)=>bc.setXYZ(i,b.e.src.r,b.e.src.g,b.e.src.b));
/* interaction */
const tip=$('#nnTip'),info=$('#nnInfo'),dms=$('#dms'),def='Hover or tap a node, or pick a domain above. Drag to rotate.';let hov=-1,hd=-1,yaw=0,drag=null,lt=0;
info.textContent=def;
dms.innerHTML=D.map((d,i)=>`<button class="dm" data-d="${i}" aria-pressed="false" style="--c:#${d.c.getHexString()}"><i></i>${d.n}</button>`).join('');
const dmb=$$('.dm',dms),sel=()=>hov>=0||hd>=0;
const lvl=o=>{if(hov>=0){const h=N[hov];return o===h?2:(h.out.some(e=>e.b===o)||h.in.some(e=>e.a===o))?1:0}return hd>=0?(o.d===hd?2:0):1};
const lit=e=>hov>=0?(e.a===N[hov]||e.b===N[hov]):hd>=0?(e.a.d===hd||e.b.d===hd):false;
const rc=new THREE.Raycaster(),mv=new THREE.Vector2();
const pick=e=>{const r=box.getBoundingClientRect();mv.set((e.clientX-r.left)/r.width*2-1,-(e.clientY-r.top)/r.height*2+1);rc.setFromCamera(mv,C);const h=rc.intersectObjects(hits,false);return h.length?h[0].object.userData.i:-1};
const show=(i,e)=>{hov=i;box.style.cursor=i>=0?'pointer':'grab';if(i<0){tip.classList.remove('on');info.textContent=hd>=0?domInfo(hd):def;return}
hd=-1;dmb.forEach(b=>b.setAttribute('aria-pressed','false'));const o=N[i],d=D[o.d],tx=d.n+(d.L?' · currently learning':'');
info.innerHTML=`<b>${o.name}</b> · ${tx}`;if(e){const r=box.parentElement.getBoundingClientRect();tip.innerHTML=`<b>${o.name}</b><span>${tx}</span>`;tip.style.left=Math.max(8,Math.min(e.clientX-r.left+14,r.width-190))+'px';tip.style.top=Math.max(8,e.clientY-r.top-50)+'px';tip.classList.add('on')}};
const domInfo=i=>`<b>${D[i].n}</b>: ${D[i].k.join(', ')}${D[i].L?' (currently learning)':''}`;
dmb.forEach(b=>b.onclick=()=>{const i=+b.dataset.d;hd=hd===i?-1:i;hov=-1;tip.classList.remove('on');dmb.forEach(x=>x.setAttribute('aria-pressed',String(+x.dataset.d===hd)));if(hd>=0)info.innerHTML=domInfo(hd);else info.textContent=def;redraw()});
box.addEventListener('pointerdown',e=>{drag={x:e.clientX};try{box.setPointerCapture(e.pointerId)}catch(_){}if(e.pointerType!=='mouse')show(pick(e),e);redraw()});
box.addEventListener('pointermove',e=>{if(drag){yaw+=(e.clientX-drag.x)*.008;drag.x=e.clientX}else if(e.pointerType==='mouse')show(pick(e),e);redraw()});
const up=()=>{drag=null};box.addEventListener('pointerup',up);box.addEventListener('pointercancel',up);
box.addEventListener('pointerleave',()=>{if(!drag&&hov>=0){show(-1);redraw()}});
return t=>{let dt=t-lt;lt=t;if(dt<0||dt>.2)dt=.016;const sp=still?1:.12;C.position.z=Math.max(11.8,24/C.aspect);if(!drag)yaw*=.996;G.rotation.y=yaw+(still?0:Math.sin(t*.35)*.22)+m.x*.28;
N.forEach(o=>{const l=lvl(o);o.sc+=((sel()?[.75,1.2,1.6][l]:1)*(o.d===D.length-1?1.5:1)-o.sc)*sp;o.me.scale.setScalar(o.sc);o.ha.scale.setScalar(o.sc);o.ha.material.opacity=sel()?[.04,.18,.3][l]:.14});
E.forEach(e=>{const f=lit(e);e.mat.opacity+=((sel()?(f?.95:.07):.28)-e.mat.opacity)*sp;e.mat.color.set(f?0xFFFFFF:e.src)});
B.forEach((b,i)=>{b.t+=dt*b.s;if(b.t>=1){const n=b.e.b,o=n.out.length?n.out:lay[0][Math.floor(Math.random()*lay[0].length)].out;b.e=o[Math.floor(Math.random()*o.length)];b.t=0;bc.setXYZ(i,b.e.src.r,b.e.src.g,b.e.src.b)}
const p=b.e.a.p,q=b.e.b.p;bp.setXYZ(i,p.x+(q.x-p.x)*b.t,p.y+(q.y-p.y)*b.t,p.z+(q.z-p.z)*b.t)});bp.needsUpdate=true;bc.needsUpdate=true}});

/* learning: vector space (embeddings / RAG) */
mk3d($('#vec'),45,8.5,(S,G,m)=>{
const cc=[[-2,1.1,0],[2,1.3,-.8],[0,-1.8,.9],[1.9,-1.4,-1.2]],cs=[col('--ai'),col('--da'),col('--warm'),new THREE.Color(0xC4B5FD)],P=[],pos=[],cr=[];
cc.forEach((c,k)=>{for(let i=0;i<20;i++){const v=new THREE.Vector3(c[0]+gs()*.9,c[1]+gs()*.9,c[2]+gs()*.9);P.push(v);pos.push(v.x,v.y,v.z);cr.push(cs[k].r,cs[k].g,cs[k].b)}});
const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(pos,3));g.setAttribute('color',new THREE.Float32BufferAttribute(cr,3));
G.add(new THREE.Points(g,new THREE.PointsMaterial({size:.22,vertexColors:true})));
G.add(new THREE.Mesh(new THREE.IcosahedronGeometry(3.3,2),new THREE.MeshBasicMaterial({color:col('--da'),wireframe:true,transparent:true,opacity:.07})));
const q=new THREE.Mesh(new THREE.OctahedronGeometry(.3),new THREE.MeshBasicMaterial({color:0xffffff}));G.add(q);
const K=6,lg=new THREE.BufferGeometry();lg.setAttribute('position',new THREE.BufferAttribute(new Float32Array(K*6),3));G.add(new THREE.LineSegments(lg,new THREE.LineBasicMaterial({color:col('--warm')})));
const tg=new THREE.Vector3(),cur=new THREE.Vector3(cc[0][0]*.9,cc[0][1]*.9,cc[0][2]*.9);
return t=>{const c=cc[Math.floor(t/3.5)%4];tg.set(c[0]*.9,c[1]*.9,c[2]*.9);cur.lerp(tg,.04);q.position.copy(cur);q.rotation.y=t*2;
const d=P.map((p,i)=>[p.distanceTo(cur),i]).sort((a,b)=>a[0]-b[0]).slice(0,K),a=lg.attributes.position;
d.forEach((x,j)=>{const p=P[x[1]];a.setXYZ(j*2,cur.x,cur.y,cur.z);a.setXYZ(j*2+1,p.x,p.y,p.z)});a.needsUpdate=true;G.rotation.y=t*.25+m.x}});

/* data lab: interactive K-Means and dashboard */
mk3d($('#lab3d'),42,10,(S,G,m,redraw,still)=>{
const cc=[[-2.3,.9,.4],[2.1,1.2,-.6],[-.5,-1.1,1.7],[1.7,-1.2,-1.4]],cs=[col('--ai'),col('--da'),col('--warm'),new THREE.Color(0xC4B5FD)],gray=new THREE.Color(0x7E8F8A);
const P=[],n=180,pos=new Float32Array(n*3),c3=new Float32Array(n*3);
for(let i=0;i<n;i++){const c=cc[i%4],v=new THREE.Vector3(c[0]+gs()*1.1,c[1]+gs()*1.1,c[2]+gs()*1.1);P.push(v);pos.set([v.x,v.y,v.z],i*3);gray.toArray(c3,i*3)}
const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.BufferAttribute(pos,3));g.setAttribute('color',new THREE.BufferAttribute(c3,3));
const pm=new THREE.PointsMaterial({size:.2,vertexColors:true,transparent:true});G.add(new THREE.Points(g,pm));
const grid=new THREE.GridHelper(9,18,0x2A3B37,0x2A3B37);grid.position.y=-2.6;G.add(grid);
const cen=cs.map(c=>{const o=new THREE.Mesh(new THREE.OctahedronGeometry(.3),new THREE.MeshBasicMaterial({color:c}));o.add(new THREE.LineSegments(new THREE.EdgesGeometry(o.geometry),new THREE.LineBasicMaterial({color:0xffffff})));o.scale.setScalar(.0001);G.add(o);return o});
const H=[2.6,1.7,3.3,2.2],bars=cs.map((c,k)=>{const b=new THREE.Mesh(new THREE.BoxGeometry(.9,1,.9),new THREE.MeshBasicMaterial({color:c,transparent:true,opacity:.9}));b.position.x=-2.4+k*1.6;b.visible=false;G.add(b);return b});
let st='raw',kt=0,bs=0,lt=0,S0=[];const rs=()=>S0=cc.map(()=>new THREE.Vector3((Math.random()-.5)*3,(Math.random()-.5)*3,(Math.random()-.5)*3));rs();
const cap={raw:'Raw customer data: 180 synthetic points, no labels yet.',kmeans:'K-Means in action: centroids move and every point joins its nearest one (k = 4).',bars:'Dashboard view: segment sizes ready for retention and targeting decisions.'};
$$('#labBtns button').forEach(b=>b.onclick=()=>{st=b.dataset.s;if(st==='kmeans'){kt=0;rs()}$$('#labBtns button').forEach(x=>{x.classList.toggle('on',x===b);x.setAttribute('aria-pressed',x===b)});$('#labCap').textContent=cap[st];redraw()});
return t=>{let dt=t-lt;lt=t;if(dt<0||dt>.2)dt=.016;const sp=still?1:.08;kt+=still?9:dt;const e=1-Math.pow(1-Math.min(kt/3.2,1),3);
const ce=cc.map((c,k)=>S0[k].clone().lerp(new THREE.Vector3(c[0],c[1],c[2]),e));
cen.forEach((o,k)=>{o.position.copy(ce[k]);o.rotation.y=t;o.scale.setScalar(o.scale.x+((st==='kmeans'?1:0.0001)-o.scale.x)*sp)});
const ca=g.attributes.color;for(let i=0;i<n;i++){let tc=gray;if(st==='kmeans'){let b=0,bd=1e9;ce.forEach((c,k)=>{const d=c.distanceToSquared(P[i]);if(d<bd){bd=d;b=k}});tc=cs[b]}else if(st==='bars')tc=cs[i%4];
ca.setXYZ(i,ca.getX(i)+(tc.r-ca.getX(i))*sp,ca.getY(i)+(tc.g-ca.getY(i))*sp,ca.getZ(i)+(tc.b-ca.getZ(i))*sp)}ca.needsUpdate=true;
bs+=((st==='bars'?1:0)-bs)*sp;pm.opacity+=((st==='bars'?.3:1)-pm.opacity)*sp;
bars.forEach((b,k)=>{const h=Math.max(.001,H[k]*bs);b.scale.y=h;b.position.y=-2.6+h/2;b.visible=bs>.01});
G.rotation.y=Math.sin(t*.4)*.7+m.x}});

/* realistic models: studio lighting, human brain, hand and microchip */
function studio(S,sm){S.add(new THREE.HemisphereLight(0xFFF6EE,0x2A2420,.45));const k=new THREE.DirectionalLight(0xFFF1E4,.85);k.position.set(-4,6,6);k.castShadow=!sm;k.shadow.mapSize.set(1024,1024);const c=k.shadow.camera;c.left=c.bottom=-7;c.right=c.top=7;c.near=.5;c.far=26;k.shadow.bias=-.0005;S.add(k);
const f=new THREE.DirectionalLight(0xFFFFFF,.22);f.position.set(5,2,4);S.add(f);const r=new THREE.DirectionalLight(0xFFFFFF,.3);r.position.set(0,3,-6);S.add(r)}
function realism(R,sm){R.toneMapping=THREE.ACESFilmicToneMapping;R.toneMappingExposure=1.0;R.shadowMap.enabled=!sm;R.shadowMap.type=THREE.PCFSoftShadowMap}
/* AI lab: a friendly AI assistant robot that follows the cursor */
mk3d($('#ai3d'),38,13,(S,G,m,redraw,still,cx)=>{
const {C,R}=cx,sm=innerWidth<700;realism(R,sm);studio(S,sm);
const white=new THREE.MeshStandardMaterial({color:0xF1F3F7,roughness:.28,metalness:.12}),dark=new THREE.MeshStandardMaterial({color:0x0D1117,roughness:.12,metalness:.6}),metal=new THREE.MeshStandardMaterial({color:0x8E97A6,roughness:.35,metalness:.85}),cor=col('--ai'),sky=new THREE.Color(0x62E6FF);
const sh=o=>{o.castShadow=o.receiveShadow=true;return o};G.position.y=-.2;
const HD=new THREE.Group();G.add(HD);
const skull=sh(new THREE.Mesh(new THREE.SphereGeometry(1,64,48),white));skull.scale.set(1.55,1.35,1.4);HD.add(skull);
const face=sh(new THREE.Mesh(new THREE.SphereGeometry(1,48,36),dark));face.scale.set(1.22,.84,.5);face.position.set(0,.04,1.0);HD.add(face);
const eyeM=new THREE.MeshBasicMaterial({color:sky,toneMapped:false}),eyes=[-1,1].map(sx=>{const e=new THREE.Mesh(new THREE.SphereGeometry(1,24,16),eyeM);e.position.set(sx*.46,.17,1.47);HD.add(e);return e});
const mouthM=new THREE.MeshBasicMaterial({color:sky,toneMapped:false}),bars=Array.from({length:7},(_,i)=>{const b=new THREE.Mesh(new THREE.BoxGeometry(.09,1,.05),mouthM);b.position.set((i-3)*.17,-.3,1.45);HD.add(b);return b});
const earRings=[],waves=[];
[-1,1].forEach(sx=>{const e=sh(new THREE.Mesh(new THREE.CylinderGeometry(.36,.36,.26,32),metal));e.rotation.z=Math.PI/2;e.position.set(sx*1.58,0,0);HD.add(e);
const r=new THREE.Mesh(new THREE.TorusGeometry(.27,.04,10,40),new THREE.MeshBasicMaterial({color:cor,toneMapped:false}));r.rotation.y=Math.PI/2;r.position.set(sx*1.72,0,0);HD.add(r);earRings.push(r);
for(let j=0;j<3;j++){const w=new THREE.Mesh(new THREE.TorusGeometry(.4,.014,6,48),new THREE.MeshBasicMaterial({color:cor,transparent:true,opacity:0}));w.rotation.y=Math.PI/2;w.position.set(sx*1.8,0,0);HD.add(w);waves.push({w,sx,j})}});
const stem=sh(new THREE.Mesh(new THREE.CylinderGeometry(.05,.05,.55,12),metal));stem.position.set(0,1.58,0);HD.add(stem);
const tip=new THREE.Mesh(new THREE.SphereGeometry(.12,16,12),new THREE.MeshBasicMaterial({color:cor,toneMapped:false}));tip.position.set(0,1.9,0);HD.add(tip);
const neck=sh(new THREE.Mesh(new THREE.CylinderGeometry(.5,.62,.6,32),metal));neck.position.y=-1.62;G.add(neck);
const shd=sh(new THREE.Mesh(new THREE.SphereGeometry(1,48,32),white));shd.scale.set(2.4,.62,1.3);shd.position.y=-2.2;G.add(shd);
const fl=new THREE.Mesh(new THREE.PlaneGeometry(14,14),new THREE.ShadowMaterial({opacity:.4}));fl.rotation.x=-Math.PI/2;fl.position.y=-2.75;fl.receiveShadow=true;G.add(fl);
const bub=t=>{const cv=document.createElement('canvas');cv.width=300;cv.height=96;const x=cv.getContext('2d');x.fillStyle='rgba(255,255,255,.95)';x.beginPath();if(x.roundRect)x.roundRect(6,6,288,72,34);else x.rect(6,6,288,72);x.fill();x.fillStyle='#0B1110';x.font='700 34px "DM Sans",sans-serif';x.textAlign='center';x.fillText(t,150,54);const sp=new THREE.Sprite(new THREE.SpriteMaterial({map:new THREE.CanvasTexture(cv),transparent:true,opacity:0,depthTest:false}));sp.scale.set(1.6,.5,1);sp.renderOrder=10;G.add(sp);return sp};
const BB=['Hello!','Intent found','Here you go'].map(bub);
let st='idle',lt=0,nb=2,bs=-9;
const cap={idle:'Meet the assistant: the kind of conversational AI I build with NLP. Move your mouse and it follows you.',listen:'Listening: the message arrives, then gets tokenized and stemmed before anything else.',respond:'Responding: the intent is classified with TF-IDF, then a reply is sent, or a fallback if unsure.'};
$$('#aiBtns button').forEach(b=>b.onclick=()=>{st=b.dataset.s;$$('#aiBtns button').forEach(x=>{x.classList.toggle('on',x===b);x.setAttribute('aria-pressed',x===b)});$('#aiCap').textContent=cap[st];redraw()});
return t=>{let dt=t-lt;lt=t;if(dt<0||dt>.2)dt=.016;const k=still?1:.08;
HD.rotation.y+=(m.x*1.5+(still?0:Math.sin(t*.6)*.12)-HD.rotation.y)*k;HD.rotation.x+=(m.y*1.2-HD.rotation.x)*k;HD.rotation.z+=((st==='listen'?.12:0)-HD.rotation.z)*k;HD.position.y=Math.sin(t*1.3)*.06;
if(t>nb){bs=t;nb=t+2.8+Math.random()*2.2}const ph=(t-bs)/.2,bl=ph<1?1-Math.sin(Math.max(0,ph)*Math.PI):1,es=(st==='listen'?1.15:1);
eyes.forEach(e=>e.scale.set(.2*es,Math.max(.03,.27*es*bl),.06));
bars.forEach((b,i)=>{const h=st==='respond'?.08+.24*Math.abs(Math.sin(t*9+i*1.3)):st==='listen'?.05:.06+.015*Math.sin(t*2+i);b.scale.y+=(h-b.scale.y)*(still?1:.3)});
earRings.forEach(r=>{const s=st==='listen'?1+.14*Math.sin(t*6):1;r.scale.setScalar(s)});
waves.forEach(o=>{const q=((t*.9+o.j/3)%1),on=st==='listen';o.w.scale.setScalar(1+q*1.7);o.w.position.x=o.sx*(1.8+q*.8);o.w.material.opacity=on?(1-q)*.75:0});
BB.forEach((s,j)=>{const q=((t*.5+j/3)%1),on=st==='respond';s.position.set(1.7+j*.3,-.4+q*2.2,1.7);s.material.opacity=on?Math.min(1,q*5)*(1-q):0});
tip.scale.setScalar(1+.18*Math.sin(t*3));C.position.z=Math.max(10,8.6/C.aspect)}});

/* GenAI lab: prompt, attention, generate */
mk3d($('#gen3d'),42,11,(S,G,m,redraw,still,cx)=>{
const {C}=cx,sm=innerWidth<700,pu=new THREE.Color(0x8B5CF6),ac=new THREE.Color(0xF472B6),da=new THREE.Color(0x67E8F9);
const tex=(t,c)=>{const cv=document.createElement('canvas');cv.width=256;cv.height=96;const x=cv.getContext('2d');x.fillStyle='rgba(10,16,15,.92)';x.strokeStyle='#'+c.getHexString();x.lineWidth=5;x.beginPath();if(x.roundRect)x.roundRect(6,6,244,84,18);else x.rect(6,6,244,84);x.fill();x.stroke();x.fillStyle='#F1F7F4';x.font='700 38px "DM Sans",sans-serif';x.textAlign='center';x.fillText(t,128,60);return new THREE.CanvasTexture(cv)};
const tok=(t,c,x,y)=>{const o=new THREE.Mesh(new THREE.PlaneGeometry(1.7,.64),new THREE.MeshBasicMaterial({map:tex(t,c),transparent:true,side:THREE.DoubleSide,depthWrite:false}));o.position.set(x,y,0);G.add(o);return o};
const IN=['Explain','RAG','simply'].map((t,i)=>tok(t,ac,-5,1.1-i*1.1)),OUT=['Retrieve','Augment','Generate','Answer'].map((t,i)=>{const o=tok(t,da,5,1.65-i*1.1);o.scale.setScalar(.0001);return o});
const mk=(x,y,z)=>({p:new THREE.Vector3(x,y,z),out:[]}),L=[IN.map(o=>mk(-4.15,o.position.y,0))],xs=[-1.9,0,1.9],gv=[-1.2,-.4,.4,1.2];
xs.forEach(x=>{const l=[];gv.forEach(y=>gv.forEach(z=>l.push(mk(x,y,z))));L.push(l);
const pl=new THREE.Mesh(new THREE.PlaneGeometry(3.2,3.2),new THREE.MeshBasicMaterial({color:pu,transparent:true,opacity:.07,side:THREE.DoubleSide,depthWrite:false}));pl.rotation.y=Math.PI/2;pl.position.x=x;G.add(pl);
const ed=new THREE.LineSegments(new THREE.EdgesGeometry(pl.geometry),new THREE.LineBasicMaterial({color:pu,transparent:true,opacity:.6}));ed.rotation.y=Math.PI/2;ed.position.x=x;G.add(ed);
l.forEach(n=>{const d=new THREE.Mesh(new THREE.SphereGeometry(.07,10,10),new THREE.MeshBasicMaterial({color:0xC4B5FD}));d.position.copy(n.p);G.add(d)})});
L.push(OUT.map(o=>mk(4.15,o.position.y,0)));
const E=[],LP=[];for(let l=0;l<L.length-1;l++)L[l].forEach(a=>{L[l+1].map(b=>[Math.hypot(a.p.y-b.p.y,a.p.z-b.p.z)+(l>0&&l<3?0:Math.random()*.6),b]).sort((x,y)=>x[0]-y[0]).slice(0,l===0?5:l===L.length-2?2:2).forEach(([_,b])=>{const e={a,b};E.push(e);a.out.push(e);LP.push(a.p,b.p)})});
G.add(new THREE.LineSegments(new THREE.BufferGeometry().setFromPoints(LP),new THREE.LineBasicMaterial({color:pu,transparent:true,opacity:.22})));
/* attention arcs between prompt tokens */
const arcs=[[0,1],[1,2],[0,2]].map(([i,j])=>{const a=IN[i].position,b=IN[j].position,c=new THREE.QuadraticBezierCurve3(new THREE.Vector3(-5.2,a.y,.05),new THREE.Vector3(-5.2,(a.y+b.y)/2,1.7),new THREE.Vector3(-5.2,b.y,.05)),l=new THREE.Line(new THREE.BufferGeometry().setFromPoints(c.getPoints(24)),new THREE.LineBasicMaterial({color:ac,transparent:true,opacity:0}));G.add(l);return l});
const B=Array.from({length:sm?16:34},()=>({e:L[0][Math.floor(Math.random()*3)].out[0],t:Math.random(),s:.45+Math.random()*.4}));
const bg=new THREE.BufferGeometry(),bp=new THREE.BufferAttribute(new Float32Array(B.length*3),3);bg.setAttribute('position',new THREE.BufferAttribute(new Float32Array(B.length*3),3));
const bpa=bg.attributes.position,bmat=glowPts(bg,{size:.34,color:ac,opacity:0});G.add(bmat);
let st='prompt',gt=0,lt=0;const cap={prompt:'Prompt: my words become tokens the model can read. (Illustration)',attention:'Attention: tokens look at each other while the layers pass signals forward.',generate:'Generate: the answer is written one token at a time. In RAG, retrieval comes first.'};
$$('#genBtns button').forEach(b=>b.onclick=()=>{st=b.dataset.s;gt=0;$$('#genBtns button').forEach(x=>{x.classList.toggle('on',x===b);x.setAttribute('aria-pressed',x===b)});$('#genCap').textContent=cap[st];redraw()});
return t=>{let dt=t-lt;lt=t;if(dt<0||dt>.2)dt=.016;gt+=still?9:dt;const k=still?1:.1;C.position.z=Math.max(10.5,20/C.aspect);G.rotation.y=Math.sin(t*.35)*.4+m.x*.4;
const run=st!=='prompt';bmat.material.opacity+=((run?.95:0)-bmat.material.opacity)*k;
arcs.forEach((a,i)=>{a.material.opacity+=((st==='attention'?.5+.4*Math.sin(t*3+i):st==='generate'?.15:0)-a.material.opacity)*k});
OUT.forEach((o,i)=>{const v=st==='generate'&&gt>i*.6?1:.0001;o.scale.setScalar(o.scale.x+(v-o.scale.x)*(still?1:.18))});
B.forEach((b,i)=>{if(run)b.t+=dt*b.s;if(b.t>=1){const n=b.e.b,o=n.out.length?n.out:L[0][Math.floor(Math.random()*3)].out;b.e=o[Math.floor(Math.random()*o.length)];b.t=0}
const p=b.e.a.p,q=b.e.b.p;bpa.setXYZ(i,p.x+(q.x-p.x)*b.t,p.y+(q.y-p.y)*b.t,p.z+(q.z-p.z)*b.t)});bpa.needsUpdate=true}});
})();

/* ───────── 2) hero ───────── */
/* ═══════════════════════════════════════════════════════════
   hero-scene.js: 3D hero
   A dark liquid-metal orb inside a wireframe shell, with orbit
   rings, glowing nodes, a studio floor grid and drifting dust.
   Adapted from the supplied reference portfolio (scene.js) and
   re-coloured with this project's palette (coral + sky).
   Needs: Three.js (r128), <canvas id="gl"> inside <section id="home">
   ═══════════════════════════════════════════════════════════ */
(function () {
  'use strict';

  if (typeof THREE === 'undefined') {
    console.warn('Three.js failed to load: the hero keeps its static background.');
    return;
  }

  const canvas = document.getElementById('gl');
  const hero = document.getElementById('home');
  if (!canvas || !hero) return;

  const reduceMq = window.matchMedia('(prefers-reduced-motion: reduce)');
  let prefersReduced = reduceMq.matches;

  /* palette: change these to re-colour the whole scene */
  const ACCENT = 0xFF8A5B;   /* coral  (--ai) */
  const COOL   = 0x4CC9F0;   /* sky    (--da) */
  const BG     = 0x0B1110;   /* page background (--bg) */
  const css = (n) => '#' + n.toString(16).padStart(6, '0');
  const rgba = (n, a) => `rgba(${(n >> 16) & 255},${(n >> 8) & 255},${n & 255},${a})`;

  const small = window.innerWidth < 700;           /* fewer vertices and particles on phones */

  /* ── Renderer ────────────────────────────────────────────── */
  let renderer;
  try {
    renderer = new THREE.WebGLRenderer({ canvas, antialias: !small, alpha: true, powerPreference: 'high-performance' });
  } catch (err) {
    console.warn('WebGL unavailable: the hero keeps its static background.');
    return;
  }
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, small ? 1.5 : 2));
  renderer.outputEncoding = THREE.sRGBEncoding;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.05;

  const scene = new THREE.Scene();
  scene.fog = new THREE.FogExp2(BG, 0.05);

  const camera = new THREE.PerspectiveCamera(42, 1, 0.1, 120);
  let baseZ = 7.2;
  camera.position.set(0, 0, baseZ);

  /* ── Procedural studio environment (equirect canvas) ─────── */
  function makeEnvTexture() {
    const w = 1024, h = 512;
    const c = document.createElement('canvas');
    c.width = w; c.height = h;
    const g = c.getContext('2d');
    const base = g.createLinearGradient(0, 0, 0, h);
    base.addColorStop(0, '#101514');
    base.addColorStop(0.45, '#0a0e0d');
    base.addColorStop(0.62, '#18201e');
    base.addColorStop(1, '#050807');
    g.fillStyle = base;
    g.fillRect(0, 0, w, h);
    const blob = (x, y, r, color, alpha) => {
      const rg = g.createRadialGradient(x, y, 0, x, y, r);
      rg.addColorStop(0, color);
      rg.addColorStop(1, 'rgba(0,0,0,0)');
      g.globalAlpha = alpha;
      g.fillStyle = rg;
      g.fillRect(x - r, y - r, r * 2, r * 2);
      g.globalAlpha = 1;
    };
    blob(w * 0.26, h * 0.26, w * 0.2, 'rgba(255,255,255,1)', 0.9);     /* key softbox */
    blob(w * 0.62, h * 0.36, w * 0.17, rgba(ACCENT, 1), 0.34);          /* accent fill */
    blob(w * 0.86, h * 0.5, w * 0.15, rgba(COOL, 1), 0.38);             /* cool rim */
    blob(w * 0.42, h * 0.78, w * 0.22, 'rgba(255,255,255,1)', 0.12);    /* low bounce */
    g.globalAlpha = 0.9;
    g.fillStyle = '#ffffff';
    g.fillRect(0, h * 0.11, w, h * 0.022);                              /* hard strip lights */
    g.globalAlpha = 0.35;
    g.fillRect(0, h * 0.31, w, h * 0.012);
    g.globalAlpha = 1;
    const tex = new THREE.CanvasTexture(c);
    tex.mapping = THREE.EquirectangularReflectionMapping;
    tex.encoding = THREE.sRGBEncoding;
    return tex;
  }
  try { scene.environment = makeEnvTexture(); } catch (err) { console.warn('Environment map skipped:', err); }

  /* ── Lights ──────────────────────────────────────────────── */
  const keyLight = new THREE.DirectionalLight(0xffffff, 1.35);
  const rimLight = new THREE.DirectionalLight(COOL, 0.8);
  const fillLight = new THREE.DirectionalLight(ACCENT, 0.6);
  scene.add(keyLight, rimLight, fillLight, new THREE.AmbientLight(0xffffff, 0.22));
  const accent = new THREE.PointLight(ACCENT, 2.2, 18, 2);
  scene.add(accent);

  /* ── Soft radial sprites (glow + particles) ──────────────── */
  function radialTexture(inner, outer) {
    const c = document.createElement('canvas');
    c.width = c.height = 128;
    const g = c.getContext('2d');
    const rg = g.createRadialGradient(64, 64, 0, 64, 64, 64);
    rg.addColorStop(0, inner);
    rg.addColorStop(0.35, outer);
    rg.addColorStop(1, 'rgba(0,0,0,0)');
    g.fillStyle = rg;
    g.fillRect(0, 0, 128, 128);
    const t = new THREE.CanvasTexture(c);
    t.encoding = THREE.sRGBEncoding;
    return t;
  }
  const softTex = radialTexture('rgba(255,255,255,1)', 'rgba(255,255,255,0.35)');
  const glowTex = radialTexture('rgba(255,255,255,0.95)', rgba(ACCENT, 0.35));

  /* Welded icosphere: identical vertices are merged so displacement and
     recomputed normals shade smoothly (and cost far fewer vertices). */
  function weldSmooth(radius, detail) {
    const src = new THREE.IcosahedronGeometry(radius, detail);
    const p = src.attributes.position.array;
    const n = p.length / 3;
    const map = new Map();
    const verts = [];
    const index = new Uint32Array(n);
    for (let i = 0; i < n; i++) {
      const x = p[i * 3], y = p[i * 3 + 1], z = p[i * 3 + 2];
      const key = Math.round(x * 1e4) + '_' + Math.round(y * 1e4) + '_' + Math.round(z * 1e4);
      let id = map.get(key);
      if (id === undefined) { id = verts.length / 3; map.set(key, id); verts.push(x, y, z); }
      index[i] = id;
    }
    src.dispose();
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.Float32BufferAttribute(verts, 3));
    g.setIndex(new THREE.BufferAttribute(index, 1));
    g.computeVertexNormals();
    return g;
  }

  const rig = new THREE.Group();
  scene.add(rig);

  /* ── Main orb ────────────────────────────────────────────── */
  const DETAIL = small ? 11 : 22;
  const blobGeo = weldSmooth(1.6, DETAIL);
  const basePos = blobGeo.attributes.position.array.slice();
  const posAttr = blobGeo.attributes.position;
  const blob = new THREE.Mesh(
    blobGeo,
    new THREE.MeshStandardMaterial({ color: 0x101010, metalness: 1, roughness: 0.19, envMapIntensity: 1.1 })
  );
  rig.add(blob);

  /* fresnel rim shell */
  const rimMat = new THREE.ShaderMaterial({
    uniforms: {
      uColor: { value: new THREE.Color(ACCENT) },
      uPower: { value: 2.6 },
      uIntensity: { value: 0.85 },
    },
    vertexShader: `
      varying vec3 vN;
      varying vec3 vV;
      void main() {
        vec4 mv = modelViewMatrix * vec4(position, 1.0);
        vN = normalize(normalMatrix * normal);
        vV = normalize(-mv.xyz);
        gl_Position = projectionMatrix * mv;
      }
    `,
    fragmentShader: `
      uniform vec3 uColor;
      uniform float uPower;
      uniform float uIntensity;
      varying vec3 vN;
      varying vec3 vV;
      void main() {
        float f = pow(1.0 - clamp(dot(normalize(vN), normalize(vV)), 0.0, 1.0), uPower);
        gl_FragColor = vec4(uColor * f * uIntensity, f);
      }
    `,
    transparent: true,
    blending: THREE.AdditiveBlending,
    depthWrite: false,
    side: THREE.FrontSide,
  });
  const rim = new THREE.Mesh(new THREE.IcosahedronGeometry(1.78, small ? 3 : 4), rimMat);
  rig.add(rim);

  /* inner wireframe core + soft bloom sprite */
  const core = new THREE.Mesh(
    new THREE.IcosahedronGeometry(0.72, 2),
    new THREE.MeshBasicMaterial({ color: ACCENT, wireframe: true, transparent: true, opacity: 0.18 })
  );
  rig.add(core);

  const glow = new THREE.Sprite(new THREE.SpriteMaterial({
    map: glowTex, color: ACCENT, transparent: true, opacity: 0.3,
    blending: THREE.AdditiveBlending, depthWrite: false, depthTest: false,
  }));
  glow.scale.set(6.4, 6.4, 1);
  rig.add(glow);

  /* outer wireframe shell with a glowing node on every vertex */
  const shellGeo = new THREE.IcosahedronGeometry(2.22, 1);
  const shell = new THREE.Mesh(
    shellGeo,
    new THREE.MeshBasicMaterial({ color: COOL, wireframe: true, transparent: true, opacity: 0.22 })
  );
  rig.add(shell);

  const nodePos = [];
  {
    const a = shellGeo.attributes.position.array, seen = new Set();
    for (let i = 0; i < a.length; i += 3) {
      const k = Math.round(a[i] * 1e3) + '_' + Math.round(a[i + 1] * 1e3) + '_' + Math.round(a[i + 2] * 1e3);
      if (!seen.has(k)) { seen.add(k); nodePos.push(a[i], a[i + 1], a[i + 2]); }
    }
  }
  const nodeGeo = new THREE.BufferGeometry();
  nodeGeo.setAttribute('position', new THREE.Float32BufferAttribute(nodePos, 3));
  shell.add(new THREE.Points(nodeGeo, new THREE.PointsMaterial({
    map: softTex, color: COOL, size: 0.12, transparent: true, opacity: 0.85, depthWrite: false,
  })));

  /* three brighter sparks on the shell (like the reference) */
  const sparks = [];
  [[0, ACCENT, 0.7], [14, ACCENT, 0.5], [29, COOL, 0.6]].forEach(([vi, color, size]) => {
    const i = (vi % (nodePos.length / 3)) * 3;
    const s = new THREE.Sprite(new THREE.SpriteMaterial({
      map: glowTex, color, transparent: true, opacity: 0.95,
      blending: THREE.AdditiveBlending, depthWrite: false,
    }));
    s.position.set(nodePos[i], nodePos[i + 1], nodePos[i + 2]);
    s.scale.set(size, size, 1);
    s.userData.size = size;
    shell.add(s);
    sparks.push(s);
  });

  /* ── Orbit rings ─────────────────────────────────────────── */
  const rings = [];
  for (let i = 0; i < 3; i++) {
    const r = new THREE.Mesh(
      new THREE.TorusGeometry(2.6 + i * 0.4, 0.006, 6, small ? 96 : 160),
      new THREE.MeshBasicMaterial({
        color: i === 1 ? ACCENT : COOL,
        transparent: true,
        opacity: i === 1 ? 0.6 : 0.26,
      })
    );
    r.rotation.x = Math.PI / 2.4 + i * 0.35;
    r.rotation.y = i * 0.9;
    rings.push(r);
    rig.add(r);
  }

  /* ── Studio floor grid ───────────────────────────────────── */
  let grid = null;
  try {
    grid = new THREE.GridHelper(44, 44, ACCENT, 0x1c2a27);
    grid.position.y = -2.75;
    grid.material.transparent = true;
    grid.material.opacity = 0.1;
    grid.material.depthWrite = false;
    grid.material.fog = true;
    scene.add(grid);
  } catch (err) { /* optional */ }

  /* ── Dust layers ─────────────────────────────────────────── */
  function dust(count, spread, size, opacity, seedY, color) {
    const geo = new THREE.BufferGeometry();
    const arr = new Float32Array(count * 3);
    const seed = new Float32Array(count);
    for (let i = 0; i < count; i++) {
      arr[i * 3] = (Math.random() - 0.5) * spread[0];
      arr[i * 3 + 1] = (Math.random() - 0.5) * spread[1] + seedY;
      arr[i * 3 + 2] = (Math.random() - 0.5) * spread[2] - 2;
      seed[i] = Math.random() * Math.PI * 2;
    }
    geo.setAttribute('position', new THREE.BufferAttribute(arr, 3));
    const points = new THREE.Points(geo, new THREE.PointsMaterial({
      map: softTex, color, size, transparent: true, opacity, depthWrite: false, sizeAttenuation: true,
    }));
    scene.add(points);
    return { points, geo, arr, seed, count };
  }
  const farDust = dust(small ? 220 : 520, [26, 15, 12], 0.05, 0.55, 0, COOL);
  const nearDust = dust(small ? 50 : 110, [16, 9, 8], 0.16, 0.18, 0.4, ACCENT);

  /* ── Pointer ─────────────────────────────────────────────── */
  const mouse = { x: 0, y: 0, tx: 0, ty: 0 };
  window.addEventListener('pointermove', (e) => {
    mouse.tx = (e.clientX / window.innerWidth) * 2 - 1;
    mouse.ty = (e.clientY / window.innerHeight) * 2 - 1;
  }, { passive: true });

  /* ── Value noise (smooth, dependency free) ───────────────── */
  function hash(x, y, z) {
    let h = (x * 374761393 + y * 668265263 + z * 1274126177) | 0;
    h = (h ^ (h >>> 13)) | 0;
    h = Math.imul(h, 1274126177) | 0;
    return ((h ^ (h >>> 16)) >>> 0) / 4294967295;
  }
  const smooth = (t) => t * t * (3 - 2 * t);
  function vnoise(x, y, z) {
    const xi = Math.floor(x), yi = Math.floor(y), zi = Math.floor(z);
    const xf = smooth(x - xi), yf = smooth(y - yi), zf = smooth(z - zi);
    const c000 = hash(xi, yi, zi), c100 = hash(xi + 1, yi, zi);
    const c010 = hash(xi, yi + 1, zi), c110 = hash(xi + 1, yi + 1, zi);
    const c001 = hash(xi, yi, zi + 1), c101 = hash(xi + 1, yi, zi + 1);
    const c011 = hash(xi, yi + 1, zi + 1), c111 = hash(xi + 1, yi + 1, zi + 1);
    const x00 = c000 + (c100 - c000) * xf, x10 = c010 + (c110 - c010) * xf;
    const x01 = c001 + (c101 - c001) * xf, x11 = c011 + (c111 - c011) * xf;
    const y0 = x00 + (x10 - x00) * yf, y1 = x01 + (x11 - x01) * yf;
    return y0 + (y1 - y0) * zf;
  }
  function fbm(x, y, z) {
    return vnoise(x, y, z) * 0.62 + vnoise(x * 2.13, y * 2.13, z * 2.13) * 0.26 + vnoise(x * 4.31, y * 4.31, z * 4.31) * 0.12;
  }

  /* ── Animate ─────────────────────────────────────────────── */
  const clock = new THREE.Clock();
  let scrollY = 0, prevScrollY = -1;
  let camZ = baseZ, camX = 0, camY = 0, camRoll = 0;
  let frame = 0;
  let heroVisible = true, pageVisible = true;

  function tick() {
    requestAnimationFrame(tick);
    if (!heroVisible || !pageVisible) return;

    const dt = Math.min(clock.getDelta(), 0.05);
    const t = clock.elapsedTime;
    const heroH = Math.max(hero.clientHeight, 1);
    frame++;

    scrollY = window.scrollY;
    prevScrollY = scrollY;

    if (!prefersReduced) {
      mouse.x += (mouse.tx - mouse.x) * (1 - Math.exp(-3.2 * dt));
      mouse.y += (mouse.ty - mouse.y) * (1 - Math.exp(-3.2 * dt));

      /* orb displacement (every other frame on phones) */
      if (!small || frame % 2 === 0) {
        const tOff = t * 0.28;
        const amp = 0.24 - Math.min(scrollY / heroH, 1) * 0.05;
        const arr = posAttr.array;
        for (let i = 0; i < posAttr.count; i++) {
          const ix = i * 3;
          const x = basePos[ix], y = basePos[ix + 1], z = basePos[ix + 2];
          const n = fbm(x * 0.5 + tOff, y * 0.5, z * 0.5 - tOff) - 0.5;
          const d = 1 + n * amp * 2;
          arr[ix] = x * d; arr[ix + 1] = y * d; arr[ix + 2] = z * d;
        }
        posAttr.needsUpdate = true;
        blobGeo.computeVertexNormals();
      }

      blob.rotation.y = t * 0.1;
      blob.rotation.x = Math.sin(t * 0.17) * 0.14;
      blob.rotation.z = Math.sin(t * 0.09) * 0.06;
      core.rotation.y = -t * 0.28;
      core.rotation.x = t * 0.12;
      shell.rotation.y = t * 0.07;
      shell.rotation.x = -t * 0.04;
      rim.rotation.y = -blob.rotation.y * 0.6;
      rim.rotation.x = blob.rotation.x * 0.4;

      rings.forEach((r, i) => {
        r.rotation.z = t * (0.09 + i * 0.06) * (i % 2 ? -1 : 1);
        r.rotation.x = Math.PI / 2.4 + i * 0.35 + Math.sin(t * 0.1 + i) * 0.12;
      });

      sparks.forEach((s, i) => {
        const k = 1 + Math.sin(t * 1.6 + i * 2.1) * 0.22;
        s.scale.set(s.userData.size * k, s.userData.size * k, 1);
      });

      glow.material.opacity = 0.22 + Math.sin(t * 0.8) * 0.05;
      const breathe = 1 + Math.sin(t * 0.6) * 0.05;
      glow.scale.set(5.8 * breathe, 5.8 * breathe, 1);
      rimMat.uniforms.uIntensity.value = 0.55 + Math.sin(t * 0.5) * 0.14;

      accent.position.set(Math.cos(t * 0.45) * 4.2, Math.sin(t * 0.62) * 2.1, Math.sin(t * 0.33) * 3.4 + 1.5);
      keyLight.position.set(Math.cos(t * 0.22) * 6, 5.5, 6.5);
      fillLight.position.set(-5 + Math.sin(t * 0.3) * 1.5, -2.5, 4);

      for (let d = 0; d < 2; d++) {
        const layer = d === 0 ? farDust : nearDust;
        for (let i = 0; i < layer.count; i++) {
          layer.arr[i * 3 + 1] += Math.sin(t * 0.4 + layer.seed[i]) * 0.0016;
        }
        layer.geo.attributes.position.needsUpdate = true;
        layer.points.rotation.y = t * (d === 0 ? 0.012 : 0.03);
      }
      if (grid) grid.position.z = -scrollY * 0.02;
    }

    /* camera: dolly with scroll + pointer drift */
    const p = Math.min(scrollY / heroH, 1);
    const ease = prefersReduced ? 1 : 1 - Math.exp(-3.4 * dt);
    camZ += (baseZ - p * 1.9 - camZ) * ease;
    camX += (mouse.x * 0.42 - camX) * ease;
    camY += ((0.12 - mouse.y * 0.22 - p * 0.25) - camY) * ease;
    camRoll += ((prefersReduced ? 0 : mouse.x * 0.022 + Math.sin(t * 0.23) * 0.012) - camRoll) * ease;
    camera.position.set(camX, camY, camZ);
    camera.lookAt(0, -0.1, 0);
    camera.rotation.z += camRoll;

    if (!prefersReduced) {
      rig.rotation.y = mouse.x * 0.3;
      rig.rotation.x = mouse.y * 0.2;
      rig.position.y = 0.12 - p * 0.35;
    }

    renderer.render(scene, camera);
  }

  /* ── Resize: follows the hero box, keeps the orb in frame ── */
  function resize() {
    const w = Math.max(hero.clientWidth, 1);
    const h = Math.max(hero.clientHeight, 1);
    const aspect = w / h;
    camera.aspect = aspect;
    baseZ = aspect < 1 ? 7.2 + (1 - aspect) * 5.2 : 7.2;   /* pull back on tall (phone) screens */
    rig.scale.setScalar(aspect < 1 ? 0.92 : 1);
    camera.updateProjectionMatrix();
    renderer.setSize(w, h, false);
    if (prefersReduced) { camZ = baseZ; renderer.render(scene, camera); }
  }
  if ('ResizeObserver' in window) new ResizeObserver(resize).observe(hero);
  window.addEventListener('resize', resize);

  /* ── Visibility / battery guards ─────────────────────────── */
  if ('IntersectionObserver' in window) {
    new IntersectionObserver(([entry]) => { heroVisible = entry.isIntersecting; }, { threshold: 0.01 }).observe(hero);
  }
  document.addEventListener('visibilitychange', () => { pageVisible = !document.hidden; });
  canvas.addEventListener('webglcontextlost', (e) => { e.preventDefault(); }, false);

  /* ── Boot ────────────────────────────────────────────────── */
  resize();
  camZ = baseZ;
  tick();

  if (reduceMq.addEventListener) {
    reduceMq.addEventListener('change', (e) => {
      prefersReduced = e.matches;
      if (prefersReduced) renderer.render(scene, camera);
    });
  }
})();
