
const $=id=>document.getElementById(id),R=document.documentElement,L=(s)=>s.split('|').map(x=>x.split(':'));
$('enter').onclick=()=>$('intro').classList.add('gone');
$('nav').innerHTML=L('about:About|practice:Practice|journey:Journey|records:Records|rights:Rights|glossary:Glossary|process:Process|contact:Contact').map(a=>`<a href="#${a[0]}">${a[1]}</a> `).join('');
$('pr').innerHTML=L('⚖:Civil Litigation:Disputes over contracts, money and civil rights.|🛡:Criminal Law:Matters involving offences, bail and trial.|🏛:Corporate and Commercial:Business agreements and compliance.|📜:Constitutional Law:Fundamental rights and writ remedies.|🏠:Property and Real Estate:Title, tenancy and property documents.|👪:Family Law:Marriage, maintenance, custody and succession.').map(a=>`<div class="card tilt"><h3>${a[0]} ${a[1]}</h3>${a[2]}</div>`).join('');
$('tl').innerHTML=['Legal Education','Completion of LL.B.','Bar Council Enrolment','Beginning of Practice','Professional Development','Continuing Legal Education'].map((x,i)=>`<div class="card rv"><span class="lab">Stage ${i+1} · Sample</span><h3>${x}</h3></div>`).join('');
['Professional Recognition','Legal Education','Continuing Legal Education','Seminar Participation','Professional Workshop'].forEach(x=>{const b=document.createElement('button');b.className='card cert';b.innerHTML=`<h3>${x}</h3>SAMPLE`;b.onclick=()=>{$('dt').textContent=x;$('dlg').showModal()};$('ce').append(b)});
$('ri').innerHTML=L('Fundamental Rights:Part III of the Constitution protects equality, freedoms, life and personal liberty.|Consumer Rights:Buyers can complain about defective goods, poor service and unfair trade practices.|Cyber Safety:Never share OTPs. Report online fraud quickly on 1930 or cybercrime.gov.in.|Legal Awareness:Keep copies of agreements, receipts and notices, and note their dates.|Police Interaction:An arrested person has the right to know the grounds and to consult a lawyer.|Legal Aid:Eligible people can get free legal services through Legal Services Authorities.').map(a=>`<details><summary><b>${a[0]}</b></summary>${a[1]}</details>`).join('');
const G=L('Affidavit:A written statement sworn to be true.|Appeal:Asking a higher court to review a decision.|Bail:Release of an accused on conditions.|Cross Examination:Questioning the other side’s witness.|Defendant:The party a civil case is filed against.|Evidence:Material used to prove or disprove facts.|FIR:First Information Report recorded by police.|Injunction:A court order to do or stop something.|Jurisdiction:A court’s authority to hear a matter.|Litigation:Resolving a dispute through court.|Plaintiff:The party who files a civil suit.|Writ Petition:A request to a High Court or Supreme Court for a constitutional remedy.');
let letter='';const draw=()=>$('gl').innerHTML=G.filter(a=>a[0].startsWith(letter)&&a[0].toLowerCase().includes($('q').value.toLowerCase())).map(a=>`<details><summary>${a[0]}</summary>${a[1]}</details>`).join('')||'No matching term.';
$('q').oninput=draw;['All',...new Set(G.map(a=>a[0][0]))].forEach(l=>{const b=document.createElement('button');b.textContent=l;b.onclick=()=>{letter=l=='All'?'':l;draw()};$('az2').append(b)});draw();
$('fl').innerHTML=L('Civil dispute:Legal notice>Plaint>Written statement>Issues>Evidence>Arguments>Judgment>Appeal|Criminal process:FIR or complaint>Investigation>Chargesheet>Charge>Trial>Judgment>Appeal|Consumer complaint:Written grievance>File complaint>Admission>Reply>Hearing>Order>Appeal').map(a=>`<h3>${a[0]}</h3><div class="flow">${a[1].split('>').map(x=>`<span class="card">${x}</span>`).join('→')}</div>`).join('');
new QRCode($('qr'),{text:'BEGIN:VCARD\nVERSION:3.0\nFN:Adv. Rahul Sharma (SAMPLE)\nTEL:+910000000000\nEMAIL:advocate@example.com\nEND:VCARD',width:170,height:170});
const io=new IntersectionObserver(e=>e.forEach(x=>x.isIntersecting&&x.target.classList.add('on')));document.querySelectorAll('.rv').forEach(e=>io.observe(e));
document.querySelectorAll('.tilt').forEach(c=>{c.onmousemove=e=>{const r=c.getBoundingClientRect();c.style.transform=`perspective(600px) rotateY(${(e.clientX-r.left)/r.width*10-5}deg) rotateX(${5-(e.clientY-r.top)/r.height*10}deg)`};c.onmouseleave=()=>c.style.transform=''});
onscroll=()=>$('bar').style.width=scrollY/(R.scrollHeight-innerHeight)*100+'%';
$('dk').onclick=()=>R.classList.toggle('dark');$('hc').onclick=()=>R.classList.toggle('hc');let z=0;$('az').onclick=()=>{z=(z+1)%3;R.style.fontSize=[100,115,130][z]+'%'};
$('find').onkeydown=e=>{const v=e.target.value.toLowerCase();if(e.key!='Enter'||!v)return;const s=[...document.querySelectorAll('section')].find(s=>s.textContent.toLowerCase().includes(v));s?s.scrollIntoView():e.target.value='Not found'};
try{const box=$('three'),sc=new THREE.Scene,cam=new THREE.PerspectiveCamera(40,box.clientWidth/260,.1,50),rn=new THREE.WebGLRenderer({alpha:true,antialias:true});cam.position.z=8;rn.setSize(box.clientWidth,260);box.append(rn.domElement);
const g=new THREE.Group,m=new THREE.MeshStandardMaterial({color:0xB69A62,metalness:.7,roughness:.3});
const add=(geo,x,y,p=g)=>{const o=new THREE.Mesh(geo,m);o.position.set(x,y,0);p.add(o);return o},cyl=(a,b,h)=>new THREE.CylinderGeometry(a,b,h,32);
add(cyl(.08,.08,4),0,0);add(cyl(.7,.9,.2),0,-2);add(new THREE.SphereGeometry(.18,24,24),0,2.1);add(new THREE.BoxGeometry(4,.08,.08),0,1.7);
[-2,2].forEach(x=>{[-.6,.6].forEach(d=>add(cyl(.015,.015,1.71),x+d/2,.9).rotation.z=-Math.atan(d/1.6));add(cyl(.7,.35,.18),x,.05)});
sc.add(g,new THREE.AmbientLight(0xffffff,.6));const l=new THREE.DirectionalLight(0xffffff,1);l.position.set(3,4,5);sc.add(l);
let mx=0;onmousemove=e=>mx=e.clientX/innerWidth-.5;const still=matchMedia('(prefers-reduced-motion:reduce)').matches;
(function go(t=0){g.rotation.y=still?0:Math.sin(t/3000)*.6+mx;rn.render(sc,cam);still||requestAnimationFrame(go)})()}catch(e){$('three').textContent='⚖'}

;

addEventListener('pointermove',e=>{const c=$('cur');c.style.transform=`translate(${e.clientX}px,${e.clientY}px)`;c.classList.toggle('big',!!e.target.closest('a,button,summary,.card'))});
for(const[id,img]of[['about','#rights img'],['contact','#about img']]){const c=id=='about'?'#f3efe6ee':'#101c2ce6',el=$(id),u=document.querySelector(img).src;const set=()=>el.style.background=`linear-gradient(${id=='about'&&R.classList.contains('dark')?'#0b131fee':c},${id=='about'&&R.classList.contains('dark')?'#0b131fee':c}),url(${u}) center/cover`;set();$('dk').addEventListener('click',set);$('hc').addEventListener('click',()=>R.classList.contains('hc')?el.style.background='#000':set())}
const show=()=>$('rev').classList.add('on');$('skip').onclick=show;
try{const W=innerWidth,H=innerHeight,sc=new THREE.Scene,cam=new THREE.PerspectiveCamera(45,W/H,.1,100),rn=new THREE.WebGLRenderer({antialias:true});rn.setPixelRatio(Math.min(devicePixelRatio,1.5));rn.setSize(W,H);rn.shadowMap.enabled=true;$('stage').append(rn.domElement);
sc.background=new THREE.Color(0x070d16);sc.fog=new THREE.Fog(0x070d16,14,34);
const M=(c,me=0,ro=.6)=>new THREE.MeshStandardMaterial({color:c,metalness:me,roughness:ro}),stone=M(0xcfc6b4,0,.45),wood=M(0x3a2214,.1,.55),gold=M(0xd0ab60,.75,.25);
const add=(g,m,x,y,z,p=sc)=>{const o=new THREE.Mesh(g,m);o.position.set(x,y,z);o.castShadow=o.receiveShadow=true;p.add(o);return o},B=(w,h,d)=>new THREE.BoxGeometry(w,h,d),C=(a,b,h)=>new THREE.CylinderGeometry(a,b,h,24);
add(B(40,.2,40),M(0x1b2536,.4,.3),0,-.1,0);
[-6,-4,4,6].forEach(x=>{add(C(.4,.48,6),stone,x,3,.6);add(B(1.2,.3,1.2),stone,x,6.1,.6);add(B(1.2,.3,1.2),stone,x,.15,.6)});
add(B(13.6,.7,1.4),stone,0,6.6,.6);const roof=add(new THREE.ConeGeometry(7.2,2,4),stone,0,7.9,.6);roof.rotation.y=Math.PI/4;roof.scale.z=.2;
[-2.8,2.8].forEach(x=>add(B(1,6.2,.6),stone,x,3.1,0));
const doors=[-1,1].map(s=>{const h=new THREE.Group;h.position.set(s*2.3,0,0);sc.add(h);add(B(2.3,6,.2),wood,-s*1.15,3,0,h);[1.5,4.3].forEach(y=>add(B(1.6,2,.08),wood,-s*1.15,y,.13,h));add(new THREE.SphereGeometry(.11,16,16),gold,-s*2,3,.22,h);return h});
const g=new THREE.Group;g.position.set(0,0,-5);sc.add(g);add(C(1,1.3,.5),stone,0,.25,0,g);add(C(.09,.14,3.4),gold,0,2.2,0,g);add(new THREE.ConeGeometry(.18,.5,16),gold,0,4.2,0,g);
const beam=new THREE.Group;beam.position.y=3.75;g.add(beam);add(B(3.6,.09,.09),gold,0,0,0,beam);
const pans=[-1.8,1.8].map(x=>{const p=new THREE.Group;p.position.set(x,0,0);beam.add(p);[-.55,.55].forEach(d=>add(C(.012,.012,1.6),gold,d/2,-.75,0,p).rotation.z=Math.atan(d/1.5));add(C(.62,.25,.18),gold,0,-1.55,0,p);return p});
sc.add(new THREE.HemisphereLight(0x8fa3c4,0x20160c,.55));const sun=new THREE.DirectionalLight(0xffe2b0,.7);sun.position.set(5,9,9);sun.castShadow=true;sc.add(sun);const in_=new THREE.PointLight(0xffc45e,0,14);in_.position.set(0,4,-3);sc.add(in_);
const still=matchMedia('(prefers-reduced-motion:reduce)').matches,far=Math.max(15,11/(W/H));let mx=0,t0=null;addEventListener('pointermove',e=>mx=e.clientX/innerWidth-.5);
const ease=v=>{v=Math.min(1,Math.max(0,v));return v*v*(3-2*v)};
(function go(n){if($('intro').classList.contains('gone'))return setTimeout(()=>{rn.dispose();$('stage').innerHTML=''},1300);t0??=n||0;const t=still?9:((n||0)-t0)/1000,o=ease((t-1)/2.5),d=ease((t-2.5)/3.5);
doors[0].rotation.y=o*1.9;doors[1].rotation.y=-o*1.9;in_.intensity=.3+o*1.6;cam.position.set(mx*1.5,3.2,far-(far-3)*d);cam.lookAt(0,3+(1-d)*.6,-5);
g.rotation.y=Math.sin(t*.6)*.35+mx*.5;beam.rotation.z=Math.sin(t*1.3)*.04;pans.forEach(p=>p.rotation.z=-beam.rotation.z);rn.render(sc,cam);if(t>6)show();still||requestAnimationFrame(go)})()}catch(e){show()}
