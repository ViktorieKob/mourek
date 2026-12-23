/* ŽIVÝ POKOJÍČEK: hlazení, krmení, udička a Micka, která tu od třetího světa bydlí */
Object.assign(H,{ud:null,mis:null,hl:null,mk:null});
const DOBR=[['Lososek','#ff9a7a'],['Granulky','#a8623a'],['Smetana','#fff8ec'],['Tuňák','#c97a8a']];
const hSrd=(x,y)=>H.fx.push({s:'♥',x:x+(Math.random()-.5)*.5,y,vx:(Math.random()-.5)*.4,vy:-.9,l:1.3,m:1.3,c:'#ff5d73'});
const mkNova=()=>({x:H.W*.72,d:-1,idle:1,sp:0,ph:0,sw:0,mw:0,h:0,f:'sed',t:0,T:4,to:0,k:null,z:0});
/* kočka jde k bodu; vrací true, když tam je */
function mkJdi(m,x,v,dt){const D=x-m.x;if(Math.abs(D)<.1){m.sp=0;return true}m.d=Math.sign(D);m.x+=m.d*Math.min(Math.abs(D),v*dt);m.sp=v>3?5:2.6;m.ph=(m.ph+dt*1.5)%1;m.idle=0;return false}
function mkKrok(dt){if(!mickaJe()){H.mk=null;return}const m=H.mk=H.mk||mkNova();m.t+=dt;m.sw=Math.max(0,m.sw-dt);m.mw=Math.max(0,m.mw-dt);m.x=cl(m.x,.6,H.W-.6);if(H.edit){m.sp=0;return}
 const klid=()=>{m.f='sed';m.t=0;m.T=4+Math.random()*5;m.k=null;m.idle=.1},pr0=H.a?.f=='dela'&&DOM[H.a.k]?.[5]=='schov'||H.a?.f=='dela'&&DOM[H.a.k]?.[5]=='tunel';m.gr=true;
 if(H.hl?.k=='m'){m.sp=0;m.h=0;m.idle=H.hl.n>5?6.3+(m.t*.35%2.6):4.7;m.nz=4;m.f='sed';return}
 if(H.hl?.k=='h'){m.z=0;m.k=null;m.f='sed';m.t=0;m.h=Math.max(0,m.h-dt*4);const s=m.x<H.x?-1:1;if(Math.abs(m.x-H.x)<1.55){m.x=cl(m.x+s*2.4*dt,.6,H.W-.6);m.sp=2.6;m.d=s;m.ph=(m.ph+dt*1.5)%1;m.idle=0}else{m.sp=0;m.d=-s;m.idle=4.7}return}
 if(H.ud){m.k=null;m.h=Math.max(0,m.h);honP(m,dt,-1);return}
 if(H.mis&&H.mis.s>0){m.h=Math.max(0,m.h-dt*4);if(mkJdi(m,H.mis.x+.85,4.6,dt)){m.d=-1;m.f='ji';m.mw=.25+.25*sin(H.t*9+1);m.idle=0}return}if(m.f=='ji')klid();
 if(m.f=='sed'){m.sp=0;m.h=Math.max(0,m.h-dt*4);m.idle+=dt;if(m.t>m.T){const q=Math.random(),L=venku().filter(k=>DOM[k][5]=='spi'&&H.a?.k!=k);m.t=0;if(q<.4&&!pr0){m.f='kM'}else if(q<.62&&L.length){m.f='kP';m.k=L[Math.floor(Math.random()*L.length)]}else if(q<.8&&HM().put.okno){m.f='kO'}else{m.f='jen';m.to=1+Math.random()*(H.W-2)}}return}
 if(m.f=='jen'){if(mkJdi(m,m.to,2.4,dt))klid();return}
 if(m.f=='kO'){if(mkJdi(m,cl(hx('okno')+.9,.6,H.W-.6),2.4,dt)){m.idle=4.7;m.d=-1;if(m.t>9)klid()}return}
 /* přijde k Mourkovi a přitulí se */
 if(m.f=='kM'){if(pr0){klid();return}const s=m.x<H.x?-1:1,X=cl(H.x+s*.95,.6,H.W-.6);if(H.h>.1&&m.t>8){klid();return}if(m.t<9&&!m.z){if(mkJdi(m,X,2.8,dt)){m.z=.001;m.d=-s;zv('kote1',.3,1.05)}}else if(m.z){m.z+=dt;m.idle=H.a?.f=='dela'&&DOM[H.a.k]?.[5]=='spi'?50:4.7;if(!H.a)H.d=s;if(Math.random()<dt*1.6)hSrd((m.x+H.x)/2,4.9-H.h);if(m.z>(m.idle>9?14:4.5)){m.z=0;klid()}}else klid();return}
 if(m.f=='kP'){const D=DOM[m.k];if(!D||!HM().put[m.k]||H.a?.k==m.k){klid();return}if(!m.z){if(mkJdi(m,cl(hx(m.k),.6,H.W-.6),2.4,dt)){m.z=.001}}else{m.z+=dt;m.h=lerp(m.h,D[6],Math.min(1,dt*7));m.x=lerp(m.x,hx(m.k)+(D[6]?D[7]:.2),Math.min(1,dt*6));m.idle=m.z<1.4?36+m.z:46+m.z;if(m.z>16){m.z=0;klid()}}}}
/* honění pírka na udičce */
function honP(q,dt,o){const u=H.ud,X=cl(u.px+o*(u.py>4.6?1:.5),.6,H.W-.6);if(q.h>0||q.vy){q.vy=(q.vy||0)-24*dt;q.h+=q.vy*dt;q.x+=q.d*1.6*dt;q.gr=false;if(q.h<=0){q.h=0;q.vy=0;q.gr=true}else return}q.gr=true;if(mkJdi(q,X,5.2,dt)){q.d=u.px>q.x?1:-1;q.idle=4.6;q.cd=(q.cd||0)-dt;if(q.cd<=0){q.cd=.7+Math.random()*.9;if(u.py<4.9&&u.py>1.4){q.vy=Math.min(9.5,Math.sqrt(48*Math.max(.3,5.1-u.py)));q.h=.01;zv('skok',.2,1.1)}else{q.sw=.32;zv('saze',.2,1.6)}if(Math.hypot(q.x-u.px,(5.6-q.h)-u.py)<1.3){u.ch=(u.ch||0)+1;if(u.ch%4==0)hSrd(q.x,4.8-q.h)}}}}
/* vrací true, když Mourka teď vede něco jiného než jeho vlastní nápady */
function domZiv(dt){mkKrok(dt);const u=H.ud;if(u){u.ax+=(u.x-u.px)*60*dt;u.ay+=(u.y-u.py)*60*dt+3*dt;u.ax*=1-6*dt;u.ay*=1-6*dt;u.px+=u.ax*dt;u.py=Math.min(6.3,u.py+u.ay*dt);u.a+=((u.ax*.12)-u.a)*Math.min(1,dt*6)}
 if(H.mis){const s=H.mis;s.t+=dt;if(s.y<0){s.v+=30*dt;s.y=Math.min(0,s.y+s.v*dt);if(s.y==0)zv('klik',.5,.8)}if(s.s<=0&&s.t>2.5+s.e)H.mis=null}
 if(H.edit)return false;
 if(H.hl){H.hl.t+=dt;if(H.hl.k=='h'){H.sp=0;H.h=0;H.a=null;H.idle=H.hl.n>5?6.3+(H.hl.t*.35%2.6):4.7;H.nzz=4;return true}}else H.nzz=1;
 if(u){if(H.a?.f=='dela'&&/hudba|kolob/.test(DOM[H.a.k]?.[5]))H.st[H.a.k].on=0;H.a=null;honP(H,dt,1);H.grr=H.gr;return true}else if(H.vy){H.vy=0;H.gr=true}
 const s=H.mis;if(s&&s.s>0){H.a=null;H.h=Math.max(0,H.h-dt*4);if(mkJdi(H,s.x-.85,5,dt)){H.d=1;H.idle=0;H.mw=.25+.25*sin(H.t*9);s.s-=dt*(H.mk?.f=='ji'?.3:.2);if(Math.floor(H.t*1.8)!=s.k){s.k=Math.floor(H.t*1.8);zv('klik',.15,1.5+Math.random()*.3)}if(s.s<=0){s.e=s.t;H.mw=0;hSrd(H.x,4.9);if(H.mk)hSrd(H.mk.x,4.9);mluv(zv('predeni',.6));H.idle=5.6;H.a=null}}return true}
 return false}
function mkKresli(k,t){const m=H.mk;if(m){k.save();const on=m.f=='kP'&&m.z&&DOM[m.k]&&DOM[m.k][2]!='zed',Y=on?lerp(6.62,hy(m.k),cl(m.h*3,0,1))-m.h:6.66-m.h;if(!m.h)E(k,m.x,6.67,.55,.07,'#00000035');k.translate(m.x,Y);k.scale(1.1,1.1);drawCat(k,{sp:m.sp||0,gr:m.gr!==false,vy:-(m.vy||0),d:m.d,idle:m.sp?0:m.idle%60,nz:m.nz||2,sq:0,sw:m.sw,mw:m.mw,push:0,ph:m.ph},{wear:micW()});if(m.idle>47)for(let i=0;i<3;i++){const z=(t*.33+i/3)%1;k.globalAlpha=sin(z*PI);txt(k,'z',m.d*.5+z*.5,-.75-z*1.1,.28+z*.28,'#fff');k.globalAlpha=1}k.restore()}
 const s=H.mis;if(s){k.save();k.translate(s.x,6.72+s.y);if(s.s<=0)k.globalAlpha=cl(3.5+s.e-s.t,0,1);E(k,0,.02,.6,.08,'#00000035');if(s.s>0)for(let i=0;i<9;i++)oe(k,-.32+i*.08,-.3-(i%3)*.06*s.s,.075,.055*s.s+.02,DOBR[s.k0][1]);ob(k,[-.56,-.02,-.44,-.32,.44,-.32,.56,-.02],'#ff8fb5');hrt(k,0,-.17,.09);k.restore()}
 const u=H.ud;if(u){const x0=u.px+1.6,y0=-.2;N(k,[x0+1.4,y0-1,x0,y0+.6],.12,OL);N(k,[x0+1.4,y0-1,x0,y0+.6],.07,'#d8a062');N(k,[x0,y0+.6,(x0+u.px)/2+u.a,(y0+u.py)/2+.4,u.px,u.py],.03,'#fff',1);k.save();k.translate(u.px,u.py);k.rotate(cl(u.a,-1.2,1.2));oe(k,0,0,.09,.09,'#ffd23f');for(const[a,f]of[[-.45,'#ff6d8d'],[0,'#4aa8ff'],[.45,'#5fcf6a']]){k.save();k.rotate(a+sin(t*9+a)*.1);oe(k,0,.36,.11,.32,f);N(k,[0,.08,0,.62],.025,'#ffffffa0');k.restore()}k.restore()}}
/* ovládání */
$('hkr').onclick=()=>{audio();if(H.mis&&H.mis.s>0)return;if(H.ud)udOff();const i=Math.floor(Math.random()*DOBR.length);H.a=null;H.h=0;H.mis={x:cl(H.W*.5,2,H.W-2),y:-6,v:0,t:0,s:1,e:0,k0:i};H.mw=.6;meowS()};
const udOff=()=>{H.ud=null;$('hud2').classList.remove('go');for(const q of[H,H.mk])if(q){q.vy=0;q.h=0;q.gr=true;q.idle=.1}if(H.mk){H.mk.f='sed';H.mk.t=0}};
$('hud2').onclick=()=>{audio();if(H.ud){udOff();return}H.mis=null;H.a=null;H.h=0;H.ud={x:H.W/2,y:4,px:H.W/2,py:1,ax:0,ay:0,a:0};$('hud2').classList.add('go')};
{const q=$('hcv'),P=e=>{const[x,y]=pos(e),r=1/(H.U/DPR);return[x*r,y*r]};
 q.addEventListener('pointerdown',e=>{if(H.edit)return;const[x,y]=P(e);if(H.ud){H.ud.x=x;H.ud.y=cl(y,.8,6.1);H.ud.drz=1;e.stopImmediatePropagation();return}const m=H.mk,k=Math.hypot(H.x-x,6-H.h-y)<.95?'h':m&&Math.hypot(m.x-x,6-m.h-y)<.95?'m':null;if(k&&!(H.mis&&H.mis.s>0)){H.hl={k,x,y,t:0,n:0,s:0};e.stopImmediatePropagation();audio();hSrd(x,4.9);mluv(zv('predeni',.8));try{q.setPointerCapture(e.pointerId)}catch(_){}}},true);
 q.addEventListener('pointermove',e=>{const[x,y]=P(e);if(H.ud&&(H.ud.drz||e.pointerType=='mouse')){H.ud.x=x;H.ud.y=cl(y,.8,6.1);return}const h=H.hl;if(!h)return;h.s+=Math.hypot(x-h.x,y-h.y);h.x=x;h.y=y;if(h.s>.7){h.s=0;h.n++;const c0=h.k=='h'?H:H.mk;hSrd(c0.x,4.9-c0.h);if(h.n%14==0)mluv(zv('predeni',.8))}});
 for(const n of['pointerup','pointercancel'])q.addEventListener(n,()=>{if(H.ud)H.ud.drz=0;if(H.hl){if(H.hl.k=='h')H.idle=.1;H.hl=null}})}
/* Micka u pelíšku na konci úrovně */
function mickaKonec(c0,x,y,w,t){if(!mickaJe()||L.w==12)return;const u=PE(P1(w,.9,2.3)),X=lerp(x-4.6,x-1.75,u);c0.save();c0.translate(X,y);E(c0,0,-.01,.42,.05,'#00000045');drawCat(c0,{...KZ,...(u<1?jde(w):{idle:w<3.4?4.7:47+w})},{wear:micW()});c0.restore();if(w>2.4)hrt(c0,x-.9,y-1.5-sin(t*3)*.08,.17)}
/* oblékání Micky */
const MSL=[['head','Na hlavu'],['neck','Na krk'],['face','Na obličej'],['back','Na záda'],['paws','Na tlapky'],['tail','Na ocásek']];
function mickaSat(){const L0=MSL.flatMap(([s])=>S.own.filter(k=>ITEM[k]?.s==s)),W=micW();$('hvz').innerHTML='';$('hit').innerHTML=L0.length?L0.map(k=>`<button data-m="${k}" class="v0" aria-pressed="${W[ITEM[k].s]==k}"><canvas></canvas>${ITEM[k].n}</button>`).join(''):'<p style="grid-column:1/-1;font-size:14px">Micka si může půjčovat věci z Mourkova šatníku. Zatím v něm nic není.</p>';$('hit').querySelectorAll('button').forEach(b=>thumb(b.firstChild,ITEM[b.dataset.m].s,b.dataset.m));$('hbt').innerHTML='<p>Ťukni na věc z šatníku a Micka si ji oblékne.</p>'}
{const q=domUI;domUI=function(){const j=DTAB.findIndex(d=>d[0]=='mic');if(mickaJe()&&j<0)DTAB.push(['mic','Micka']);if(!mickaJe()&&j>=0)DTAB.splice(j,1);if(H.ud&&H.edit)udOff();$('hkr').hidden=$('hud2').hidden=H.edit;if(H.edit&&H.tab=='mic'){wal();$('hpan').hidden=false;$('hed').textContent='Hotovo';$('hmn').hidden=$('hfo').hidden=true;$('htabs').innerHTML=DTAB.map(([k,n])=>`<button data-t="${k}" aria-pressed="${H.tab==k}">${n}</button>`).join('');const y=$('hit').scrollTop;mickaSat();$('hit').scrollTop=y;return}q()};
 $('hit').addEventListener('click',e=>{const b=e.target.closest('button[data-m]');if(!b)return;e.stopImmediatePropagation();audio();const k=b.dataset.m,s=ITEM[k].s;S.mic={...(S.mic||{}),[s]:micW()[s]==k?0:k};save(true);domUI()},true)}
const zivStart=()=>{H.ud=null;H.mis=null;H.hl=null;H.mk=null;H.vy=0;H.gr=true;$('hud2').classList.remove('go')};
