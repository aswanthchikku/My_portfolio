/* ═══════════════════════════════════════════════════════════
   main.js: everything on the page that is not 3D
   SETTINGS (edit first) · helpers · skills and projects text ·
   project wheel · contact form · background effects · menu,
   typing line, scroll effects
   ═══════════════════════════════════════════════════════════ */

/* ───────── SETTINGS: edit this block first ───────── */
const SITE = {
  name: 'Aswanth S',
  email: 'chikkuaswanth5@gmail.com',
  phone: '+917603913575',
  github: 'https://github.com/aswanthchikku',
  linkedin: 'https://linkedin.com/in/aswanth7',
  /* opened by the "View all projects" buttons */
  repos: 'https://github.com/aswanthchikku?tab=repositories',
  /* paste each project's exact repository URL here; empty ones fall back to `repos` */
  projectRepos: {
    'chatbot': '',
    'segmentation': '',
    'bus-buddy': '',
    'college-site': ''
  }
};
const repoOf = (id) => SITE.projectRepos[id] || SITE.repos;

/* ───────── helpers ───────── */
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const still=matchMedia('(prefers-reduced-motion: reduce)').matches;

/* ───────── skills and projects (your text) ───────── */
const REPOS=SITE.repos;
const SK=[
 ['ai-c','fa-wand-magic-sparkles','ai','Python & AI libraries',['Python','Scikit-learn','NumPy','Pandas','NLTK']],
 ['ai-c','fa-brain','ai','Machine learning & AI',['Machine Learning','Supervised & Unsupervised Learning','K-Means Clustering','Elbow Method','Statistics','NLP','TF-IDF','Text Preprocessing','Intent Classification','Conversational AI (Chatbots)']],
 ['da-c','fa-database','da','Data & databases',['Advanced SQL','MySQL','Data Cleaning','Data Validation','EDA','Feature Engineering','Outlier Detection']],
 ['da-c','fa-chart-line','da','BI & visualization',['Power BI','Excel (Pivot Tables)','Data Visualization','Interactive Dashboards']],
 ['ba-c','fa-briefcase','ba','Business analysis & reporting',['Requirements Analysis','Requirements Documentation (BRD/FRD)','Agile/Scrum','JIRA','Data Analysis','Business Intelligence','Reporting','Dashboards','Business Insights','Data-Driven Decision Making','Customer Segmentation']],
 ['cs-c','fa-code','','Computer science fundamentals',['Data Structures & Algorithms','Object-Oriented Programming','Problem Solving','REST APIs (basics)','Git/GitHub']],
 ['pro-c','fa-cloud','','Cloud & professional skills',['AWS','Problem Solving','Communication','Stakeholder Communication','Ownership','Team Collaboration']]
];
$('#skillGrid').innerHTML=SK.map(([c,i,t,n,l])=>`<div class="card sk ${c}"><h3 class="${t}"><i class="fas ${i}"></i>${n}</h3><div class="chips">${l.map(x=>`<span class="chip">${x}</span>`).join('')}</div></div>`).join('');
$('#learn .chips').innerHTML=['Deep Learning (Neural Networks, PyTorch/TensorFlow)','Large Language Models (LLMs)','Generative AI','Prompt Engineering','RAG','Embeddings','Vector Databases','LangChain','FastAPI','Docker','MLOps basics','Tableau','Process Modeling (BPMN)','Wireframing','Confluence'].map(x=>`<span class="chip">${x}</span>`).join('');
const PR=[
 {k:'a',tag:'AI / NLP',m:[['100+','queries automated'],['60%','less manual workload']],i:'fa-robot',t:'AI Chatbot for University Admissions',d:'Dec 2025 – Mar 2026',tags:['Python','NLTK','NLP','TF-IDF'],h:['Developed an NLP-powered conversational AI chatbot using Python and NLTK, automating 100+ admission queries and reducing manual response workload by 60%.','Built a text preprocessing pipeline (tokenization, stemming, TF-IDF vectorization) that improved intent classification accuracy.','Designed structured conversation flows with fallback handling for context-aware query resolution.'],repo:repoOf('chatbot')},
 {k:'d',tag:'ML / DATA',m:[['3,000+','transactions'],['4','behavioral profiles']],i:'fa-chart-pie',t:'E-Commerce Customer Segmentation',d:'Jun 2025 – Nov 2025',tags:['Python','Pandas','NumPy','Scikit-learn','Power BI'],h:['Owned an end-to-end ML project on 3,000+ customer transactions: data cleaning, outlier detection and feature engineering using Pandas and NumPy.','Applied K-Means clustering with the Elbow Method to segment customers into 4 behavioral profiles for targeted marketing.','Built an interactive Power BI dashboard turning clustering results into actionable insights for customer retention strategies.'],repo:repoOf('segmentation')},
 {k:'w',tag:'WEB',m:[['3','technologies']],t:'Bus Buddy',d:'Web project',tags:['HTML','CSS','JavaScript'],h:['Web application that provides real-time city bus information, including schedules and fare details.','Built with HTML, CSS and JavaScript.','Intuitive interface for quick access to accurate bus timings and fare estimates.','Aimed at making daily commutes more efficient.'],repo:repoOf('bus-buddy')},
 {k:'w',tag:'WEB',m:[['4','technologies']],t:'College Website',d:'Web project',tags:['HTML','CSS','JavaScript','PHP'],h:['Comprehensive college website with application forms, blog, placement info, contact section and email query handling.','Designed and developed with HTML, CSS, JavaScript and PHP.','Hosted on an open-source platform with full backend functionality.','Supports seamless user interaction and content management.'],repo:repoOf('college-site')}
];

const VIS={
a:`<svg viewBox="0 0 300 120" aria-hidden="true"><defs><linearGradient id="ga" x1="0" x2="1"><stop offset="0" stop-color="#4CC9F0"/><stop offset="1" stop-color="#8B5CF6"/></linearGradient></defs><g stroke="url(#ga)" stroke-width="1.2" opacity=".6" fill="none"><path d="M40 28L112 60L40 94M112 60L190 32M112 60L190 90M190 32L262 60M190 90L262 60"/></g><g fill="#4CC9F0"><circle cx="40" cy="28" r="5"/><circle cx="40" cy="94" r="5"/><circle cx="112" cy="60" r="7"/></g><g fill="#8B5CF6"><circle cx="190" cy="32" r="6"/><circle cx="190" cy="90" r="6"/></g><circle cx="262" cy="60" r="8" fill="#FF8A5B"/><rect x="58" y="6" width="74" height="20" rx="10" fill="rgba(76,201,240,.18)" stroke="#4CC9F0"/><rect x="170" y="98" width="82" height="18" rx="9" fill="rgba(255,138,91,.18)" stroke="#FF8A5B"/></svg>`,
d:`<svg viewBox="0 0 300 120" aria-hidden="true"><g fill="#A78BFA"><circle cx="50" cy="40" r="5"/><circle cx="68" cy="54" r="4"/><circle cx="44" cy="62" r="4"/><circle cx="64" cy="30" r="3"/></g><g fill="#4CC9F0"><circle cx="120" cy="84" r="5"/><circle cx="138" cy="96" r="4"/><circle cx="108" cy="98" r="4"/><circle cx="132" cy="74" r="3"/></g><g fill="#FF8A5B"><circle cx="170" cy="36" r="5"/><circle cx="186" cy="50" r="4"/><circle cx="160" cy="52" r="4"/><circle cx="180" cy="26" r="3"/></g><g fill="#D4F25A"><rect x="226" y="70" width="14" height="36"/><rect x="246" y="50" width="14" height="56"/><rect x="266" y="62" width="14" height="44"/></g></svg>`,
w:`<svg viewBox="0 0 300 120" aria-hidden="true"><rect x="50" y="14" width="200" height="92" rx="8" fill="#0B1110" stroke="#D4F25A" stroke-width="1.5"/><path d="M50 36H250" stroke="#D4F25A" stroke-width="1.2" opacity=".6"/><g fill="#D4F25A"><circle cx="64" cy="25" r="3"/><circle cx="76" cy="25" r="3"/><circle cx="88" cy="25" r="3"/></g><rect x="64" y="48" width="70" height="44" rx="4" fill="rgba(212,242,90,.18)" stroke="#D4F25A"/><g stroke="#D4F25A" stroke-width="3" stroke-linecap="round" opacity=".7"><path d="M148 54H234M148 68H210M148 82H224"/></g></svg>`,
c:`<svg viewBox="0 0 300 120" aria-hidden="true"><g fill="none" stroke="#FF8A5B" stroke-width="1.2" opacity=".7"><circle cx="150" cy="60" r="34"/><circle cx="150" cy="60" r="50" stroke-dasharray="3 6"/></g><g fill="#FF8A5B"><circle cx="100" cy="60" r="4"/><circle cx="200" cy="60" r="4"/><circle cx="150" cy="10" r="4"/></g></svg><i class="fab fa-github" style="position:absolute;font-size:2.2rem;color:#F1F7F4"></i>`};

/* ───────── behaviours ───────── */
/* main.js: project wheel, contact form, background effects, menu, typing line, scroll effects */

/* projects: 3D wheel (barrel) carousel with expandable details */
(()=>{const car=$('#pcar');if(!car)return;
const items=PR.concat([{cta:1,k:'c',t:'More projects',tag:'GITHUB',repo:REPOS}]),n=items.length,step=360/n,fine=matchMedia('(hover:hover) and (pointer:fine)').matches&&!still;
const stats=p=>`<div class="stats">${p.m.map(([a,b])=>`<div><b>${a}</b><span>${b}</span></div>`).join('')}<small>${p.d}</small></div>`,chips=p=>`<div class="chips">${p.tags.map(x=>`<span class="chip">${x}</span>`).join('')}</div>`;
const wheel=document.createElement('div');wheel.className='pwheel';
wheel.innerHTML=items.map((p,i)=>`<article class="card proj ${p.k}" data-i="${i}" style="--i:${i}" role="group" aria-roledescription="slide" aria-label="${p.t}, ${i+1} of ${n}"><div class="ph"><h3>${p.t}</h3><span class="ptag">${p.tag}</span></div><div class="vis">${VIS[p.k]}</div>${p.cta?'<p style="color:var(--mut)">Browse every repository on my GitHub profile.</p>':stats(p)+chips(p)}<div class="btns"><button class="btn main" data-det>${p.cta?'Open':'Details'}</button>${p.cta?'':`<a class="btn" href="${p.repo}" target="_blank" rel="noopener" aria-label="View ${p.t} on GitHub"><i class="fab fa-github"></i></a>`}</div></article>`).join('');
car.insertAdjacentHTML('afterbegin','<div class="prim t"></div><div class="prim b"></div>');car.appendChild(wheel);car.insertAdjacentHTML('beforeend','<div class="pfloor"></div>');
const cards=$$('.proj',car),det=$('#pdet'),pdi=$('#pdi'),dots=$('#pdots');
dots.innerHTML=items.map((p,i)=>`<button aria-label="Show ${p.t}" data-g="${i}"></button>`).join('');
const lay=()=>{const w=parseFloat(getComputedStyle(car).getPropertyValue('--w'))||300;car.style.setProperty('--R',Math.round(w/2/Math.tan(Math.PI/n))+110+'px');car.style.setProperty('--step',step+'deg')};lay();addEventListener('resize',lay);
const detail=p=>p.cta?`<div class="pdc c"><div><h3>More projects</h3><p>Browse every repository on my GitHub profile.</p><div class="btns"><a class="btn main" href="${REPOS}" target="_blank" rel="noopener"><i class="fab fa-github"></i> View all projects</a><button class="btn" data-close>Close</button></div></div></div>`:`<div class="pdc ${p.k}"><div><h3>${p.t}<span class="ptag">${p.tag}</span></h3>${stats(p)}${chips(p)}<div class="btns"><a class="btn main" href="${p.repo}" target="_blank" rel="noopener"><i class="fab fa-github"></i> View Project</a><button class="btn" data-close>Close</button></div></div><ul>${p.h.map(x=>`<li>${x}</li>`).join('')}</ul></div>`;
let a=0,ang=0,open=false,down=false,hover=false;
const upd=()=>{wheel.style.setProperty('--rot',ang+'deg');cards.forEach((c,i)=>{const d=((i*step+ang+180)%360+360)%360-180;c.style.setProperty('--o',Math.max(.22,1-Math.abs(d)/115));c.classList.toggle('act',i===a);c.style.visibility=Math.abs(d)>105?'hidden':'visible';c.setAttribute('aria-hidden',i===a?'false':'true')})};
const render=()=>{upd();$$('button',dots).forEach((b,i)=>b.classList.toggle('on',i===a));det.classList.toggle('open',open);if(open)pdi.innerHTML=detail(items[a])};
const go=i=>{const k=((i%n)+n)%n;let d=k-a;if(d>n/2)d-=n;if(d<-n/2)d+=n;ang-=d*step;a=k;render()};
$('#pprev').onclick=()=>go(a-1);$('#pnext').onclick=()=>go(a+1);dots.onclick=e=>{const b=e.target.closest('[data-g]');if(b)go(+b.dataset.g)};
det.addEventListener('click',e=>{if(e.target.closest('[data-close]')){open=false;render()}});
car.addEventListener('keydown',e=>{if(e.key==='ArrowLeft'){go(a-1);e.preventDefault()}else if(e.key==='ArrowRight'){go(a+1);e.preventDefault()}else if((e.key==='Enter'||e.key===' ')&&e.target===car){open=!open;render();e.preventDefault()}});
let sx=0,dx=0,sa=0,tgt=null;
car.addEventListener('pointerdown',e=>{down=true;sx=e.clientX;dx=0;sa=ang;tgt=e.target;wheel.classList.add('drag')});
addEventListener('pointermove',e=>{if(!down)return;dx=e.clientX-sx;if(Math.abs(dx)>6){ang=sa+dx*.32;upd()}});
addEventListener('pointerup',()=>{if(!down)return;down=false;wheel.classList.remove('drag');
if(Math.abs(dx)>8){const k=Math.round(-ang/step);ang=-k*step;a=((k%n)+n)%n;render()}
else if(tgt&&!tgt.closest('a')){const c=tgt.closest('.proj');if(c){const i=+c.dataset.i;if(i===a){open=!open;render()}else{go(i);open=true;render()}}}tgt=null});
const reset=()=>cards.forEach(c=>{c.classList.remove('tilting');c.style.setProperty('--rx','0deg');c.style.setProperty('--ry','0deg')});
if(fine){car.addEventListener('pointermove',e=>{if(down)return;const c=$('.proj.act',car);if(!c)return;const r=c.getBoundingClientRect(),x=(e.clientX-r.left)/r.width,y=(e.clientY-r.top)/r.height;if(x<0||x>1||y<0||y>1){reset();return}c.classList.add('tilting');c.style.setProperty('--ry',(x-.5)*10+'deg');c.style.setProperty('--rx',(.5-y)*8+'deg')});}
car.addEventListener('click',e=>{if(e.detail!==0)return;const b=e.target.closest('[data-det]');if(!b)return;const i=+b.closest('.proj').dataset.i;if(i===a){open=!open;render()}else{go(i);open=true;render()}});
car.addEventListener('pointerenter',()=>hover=true);car.addEventListener('pointerleave',()=>{hover=false;reset()});
let vis=true;new IntersectionObserver(e=>vis=e[0].isIntersecting).observe(car);
if(!still)setInterval(()=>{if(vis&&!hover&&!open&&!down&&!document.hidden&&!car.contains(document.activeElement))go(a+1)},5500);
render()})();

/* contact: compose a message that opens in the visitor's email app */
(()=>{const f=$('#cform');if(!f)return;f.addEventListener('submit',e=>{e.preventDefault();const m=$('#cm').value.trim(),st=$('#cst');if(!m){st.textContent='Please write a short message first.';$('#cm').focus();return}
const nm=$('#cn').value.trim(),sub=$('#cs').value,body=(nm?`Hi Aswanth,\n\n${m}\n\nRegards,\n${nm}`:`Hi Aswanth,\n\n${m}`);
st.textContent='Opening your email app...';location.href=`mailto:${SITE.email}?subject=${encodeURIComponent(sub)}&body=${encodeURIComponent(body)}`})})();

/* projects frame: drifting network background */
(()=>{const c=$('#pbg');if(!c)return;const x=c.getContext('2d'),sm=innerWidth<700,P=Array.from({length:sm?16:34},()=>({x:Math.random(),y:Math.random(),vx:(Math.random()-.5)*.00014,vy:(Math.random()-.5)*.00014,c:Math.random()<.5?'76,201,240':'139,92,246'}));let w=0,h=0,vis=true;
const fit=()=>{const r=c.getBoundingClientRect(),d=Math.min(devicePixelRatio,2);w=c.width=r.width*d;h=c.height=r.height*d;draw()};
const draw=()=>{x.clearRect(0,0,w,h);for(let i=0;i<P.length;i++){const a=P[i];for(let j=i+1;j<P.length;j++){const b=P[j],d=Math.hypot((a.x-b.x)*w,(a.y-b.y)*h),L=w*.2;if(d<L){x.strokeStyle=`rgba(${a.c},${.35*(1-d/L)})`;x.lineWidth=1;x.beginPath();x.moveTo(a.x*w,a.y*h);x.lineTo(b.x*w,b.y*h);x.stroke()}}x.fillStyle=`rgba(${a.c},.9)`;x.beginPath();x.arc(a.x*w,a.y*h,2.2,0,6.283);x.fill()}};
new ResizeObserver(fit).observe(c);new IntersectionObserver(e=>vis=e[0].isIntersecting).observe(c);
if(!still)(function l(){requestAnimationFrame(l);if(!vis||document.hidden)return;P.forEach(p=>{p.x+=p.vx*16;p.y+=p.vy*16;if(p.x<0||p.x>1)p.vx*=-1;if(p.y<0||p.y>1)p.vy*=-1});draw()})()})();

/* ticker */
(()=>{const L=['Python','Scikit-learn','NLTK','NLP','TF-IDF','K-Means','Pandas','NumPy','SQL','MySQL','Power BI','Excel','JIRA','Agile / Scrum','BRD / FRD','AWS','Git/GitHub'],h=L.map(x=>`<span><i class="fas fa-bolt"></i>${x}</span>`).join('');const t=$('#tick');if(t)t.innerHTML=h+h})();

/* page background: drifting network that reacts to the cursor */
(()=>{const c=$('#bgnet');if(!c)return;const x=c.getContext('2d'),N=innerWidth<700?20:48,P=Array.from({length:N},()=>({x:Math.random(),y:Math.random(),vx:(Math.random()-.5)*.00009,vy:(Math.random()-.5)*.00009,c:Math.random()<.6?'76,201,240':'255,138,91'}));let w=0,h=0,mx=-1,my=-1,vis=true;
const fit=()=>{const d=Math.min(devicePixelRatio,1.5);w=c.width=innerWidth*d;h=c.height=innerHeight*d;draw()};
addEventListener('pointermove',e=>{mx=e.clientX/innerWidth;my=e.clientY/innerHeight},{passive:true});
const draw=()=>{x.clearRect(0,0,w,h);const L=Math.min(w,h)*.22;for(let i=0;i<N;i++){const a=P[i];for(let j=i+1;j<N;j++){const b=P[j],d=Math.hypot((a.x-b.x)*w,(a.y-b.y)*h);if(d<L){x.strokeStyle=`rgba(${a.c},${.16*(1-d/L)})`;x.lineWidth=1;x.beginPath();x.moveTo(a.x*w,a.y*h);x.lineTo(b.x*w,b.y*h);x.stroke()}}
if(mx>=0){const d=Math.hypot((a.x-mx)*w,(a.y-my)*h);if(d<L*1.3){x.strokeStyle=`rgba(${a.c},${.3*(1-d/(L*1.3))})`;x.beginPath();x.moveTo(a.x*w,a.y*h);x.lineTo(mx*w,my*h);x.stroke()}}
x.fillStyle=`rgba(${a.c},.55)`;x.beginPath();x.arc(a.x*w,a.y*h,2,0,6.283);x.fill()}};
addEventListener('resize',fit);fit();document.addEventListener('visibilitychange',()=>vis=!document.hidden);
if(!still)(function l(){requestAnimationFrame(l);if(!vis)return;P.forEach(p=>{p.x+=p.vx*16;p.y+=p.vy*16;if(p.x<0||p.x>1)p.vx*=-1;if(p.y<0||p.y>1)p.vy*=-1});draw()})()})();

/* ui.js: typing line, mobile menu, reveal on scroll, active link, progress bar, back to top, copy buttons */
/* typing */
const W=['Generative AI Developer','Data Analyst','Business Analyst','Python Developer','AI/ML Enthusiast'],ty=$('#type');
if(!matchMedia('(prefers-reduced-motion: reduce)').matches){let w=0,c=0,d=false;(function t(){const s=W[w];ty.textContent=s.slice(0,c);if(!d&&c===s.length){d=true;return setTimeout(t,1500)}if(d&&c===0){d=false;w=(w+1)%W.length}c+=d?-1:1;setTimeout(t,d?35:75)})()}
/* menu */
const bg=$('#burger'),lk=$('#links');bg.onclick=()=>{const o=lk.classList.toggle('open');bg.setAttribute('aria-expanded',o)};
$$('#links a').forEach(a=>a.onclick=()=>{lk.classList.remove('open');bg.setAttribute('aria-expanded',false)});
/* reveal + active link */
const io=new IntersectionObserver(e=>e.forEach(x=>{if(x.isIntersecting){x.target.classList.add('in');io.unobserve(x.target)}}),{threshold:.1});$$('.rv').forEach(e=>io.observe(e));
const so=new IntersectionObserver(e=>e.forEach(x=>{if(x.isIntersecting)$$('#links a,.rail a').forEach(a=>a.classList.toggle('on',a.hash==='#'+(x.target.dataset.nav||x.target.id)))}),{rootMargin:'-45% 0px -50% 0px'});$$('main section').forEach(s=>so.observe(s));
/* progress + top */
const up=$('#up');addEventListener('scroll',()=>{const h=document.documentElement.scrollHeight-innerHeight;$('#bar').style.width=(h>0?scrollY/h*100:0)+'%';up.classList.toggle('show',scrollY>600)},{passive:true});
up.onclick=()=>scrollTo({top:0,behavior:'smooth'});
/* copy */
$$('.cp').forEach(b=>b.onclick=async()=>{const o=b.innerHTML;try{await navigator.clipboard.writeText(b.dataset.c);b.innerHTML='<i class="fas fa-check"></i>'}catch(e){b.innerHTML='<i class="fas fa-xmark"></i>'}setTimeout(()=>b.innerHTML=o,1600)});

/* ───────── resume chooser ───────── */
(()=>{const dlg=$('#resumeDlg');if(!dlg)return;
const show=()=>typeof dlg.showModal==='function'?dlg.showModal():dlg.setAttribute('open',''),hide=()=>typeof dlg.close==='function'?dlg.close():dlg.removeAttribute('open');
$$('[data-resume]').forEach(b=>b.addEventListener('click',e=>{e.preventDefault();show()}));
dlg.addEventListener('click',e=>{if(e.target===dlg||e.target.closest('[data-close]'))hide();else if(e.target.closest('a.ropt'))setTimeout(hide,350)});
})();
