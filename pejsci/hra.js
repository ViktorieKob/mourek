/* HERNÍ ZÁKLAD: pohyb dvou psů, předměty, kamera a ovládání. x roste doprava, y dolů, tráva je v y = 0. */
const $=i=>document.getElementById(i);
let L=null,g=null,mode='doma',cam={x:4,y:-2.1},W=844,H=390,U=50,DPR=1,inp={x:0,y:0,a:0},buf=0,cv,c;
const GV=30,OBJ={},SEK={};
/* ---------- zvuky: jen skutečné nahrávky ---------- */
let AC=null;const BUF={};
function audio(){if(AC)return AC.state=='suspended'?AC.resume():0;try{AC=new(window.AudioContext||webkitAudioContext)();for(const k in ZV){const b=atob(ZV[k]),u=new Uint8Array(b.length);for(let i=0;i<b.length;i++)u[i]=b.charCodeAt(i);AC.decodeAudioData(u.buffer).then(q=>BUF[k]=q).catch(()=>{})}}catch(e){}}
function zv(k,v=.6,r=1,d=0){if(!S.snd||!AC||!BUF[k])return;const s=AC.createBufferSource(),q=AC.createGain();s.buffer=BUF[k];s.playbackRate.value=r;q.gain.value=v;s.connect(q).connect(AC.destination);s.start(AC.currentTime+d);return s}
const haf=w=>zv('pes',.6,w=='D'?1.42+Math.random()*.08:.84+Math.random()*.05),jing=()=>{zv('zvonek',.45,1);zv('zvonek',.35,1.26,.13)};
/* ---------- úroveň ---------- */
function stavba(i){const P=PRIP[i-1];L={i,sv:svet(i),P,sol:[],pl:[],ob:[],sec:[],kost:[],mic:[],vyk:[],deco:[],w:0,plan:[]};let x=0;
 if(P.volno)L.vys=VYS(L,1+P.sek.filter(q=>q[0]!='Kd'&&q[0]!='K').length); P.sek.forEach(([t,d],n)=>{const X0=x,s={a:x,t,d,hot:0,ob:[],sto:P.volno&&t!='Kd'&&t!='K'};L.sec.push(s);const b={w:14,n,X:l=>X0+l,
  sol(l,h,w,v,k='zed'){const q={x:X0+l,y:-(h+v),w,h:v,k};L.sol.push(q);return q},pl(l,h,w,k='prkno'){const q={x:X0+l,y:-h,w,k};L.pl.push(q);return q},
  ob(t,o){const q={t,sec:n,...o};if(o.l!==undefined)q.x=X0+o.l;q.X0=X0;L.ob.push(q);s.ob.push(q);return q},
  vykop(l,w,v){L.vyk.push([X0+l,w,v])},kost(...a){for(const[l,h]of a)L.kost.push([X0+l,-h])},mic(l,h){L.mic.push([X0+l,-h])},deco(k,l,o){L.deco.push([k,X0+l,o])},msg(m,r){s.msg=m;s.rad=r},kroky(...k){s.kr=k},plan(...p){p.forEach(q=>L.plan.push([n,...q]))}};
  SEK[t](b,d,P);x=X0+b.w;s.b=x;if(n<P.sek.length-1&&(!P.volno||P.sek[n][0]=='Kd'||P.sek[n][0]=='Pg')&&!b.bezB){b.ob('branka',{l:b.w-.35});}});
 L.w=x;/* tráva se skládá z kusů mezi výkopy */let a=-14;for(const[vx,vw]of L.vyk.sort((p,q)=>p[0]-q[0])){L.sol.push({x:a,y:0,w:vx-a,h:9,k:'zem'});a=vx+vw}L.sol.push({x:a,y:0,w:L.w+14-a,h:9,k:'zem'});L.sol.push({x:-1.4,y:-20,w:1,h:20,k:'neviditelny'},{x:L.w-.2,y:-20,w:1,h:20,k:'neviditelny'});return L}
const pesN=(w,x)=>({w,x,y:0,vx:0,vy:0,gr:true,d:1,ph:0,sp:0,on:null,t0:0,cich:0,sed:0,stek:0,hrab:0,okl:0,mok:0,nese:null,vrch:0,ko:0,tah:0,rad:0,leh:0});
function hrat(i,n=0){stavba(i);const R=rec(i);g={prv:!R.done,t:0,p:{D:pesN('D',1.2),M:pesN('M',2.6)},kdo:'M',sleduj:false,cp:0,fx:[],chyb:0,kon:0,zp:null,cel:0};for(const o of L.ob)o.s=OBJ[o.t].init?.(o)||{};mode='hra';if(n){for(let q=0;q<n;q++){L.sec[q].hot=1;for(const o of L.sec[q].ob)if(o.t=='branka')o.s.o=o.s.a=1}g.cp=n;postav(n)}cam.x=g.p.M.x+3;cam.y=-2.1;zobraz('hra');ukol();say(cis(i)+(L.sv>1?'. úroveň: ':'. případ: ')+L.P.n+(L.P.volno?'. První stopa: '+STOPY[L.vys.T[0]](L.vys.O[L.vys.c][L.vys.T[0]]):''),L.P.volno?6:3);const s=L.sec[g.cp];const g0=g;setTimeout(()=>{if(mode=='hra'&&g===g0&&g.cp==n&&s.msg)say(s.msg,7)},n?100:L.P.volno?6000:2600);cnt();void R}
function postav(n){g.jz=null;const s=L.sec[n],x=s.a;g.p.D=pesN('D',x+1);g.p.M=pesN('M',x+2.3)}
/* začne místnost znovu, vyřešené místnosti a posbírané věci zůstanou */
function znovu(m){const n=g.cp,s=L.sec[n];if(!s.hot)for(const o of s.ob)o.s=OBJ[o.t].init?.(o)||{};postav(n);g.sleduj=false;if(m)say(m,4)}
function au(m){if(g.au)return;g.auP=[g.p.D.x,g.p.D.y,g.p.M.x,g.p.M.y].map(v=>+v.toFixed(1)).join();g.au=.001;g.auM=m;g.chyb++;zv('ne',.5,.9)}
function hotovo(n,m){const s=L.sec[n];if(s.hot)return;s.hot=1;ukol();for(const o of s.ob)if(o.t=='branka'){o.s.o=1;puff(o.x+.3,-1.6,16,'#ffe27a',5)}jing();g.sleduj=true;g.oslav=1.6;const st=L.P.volno&&stopaZa(n);say(st?'Nová stopa: '+st:m||'Hotovo! Branka je otevřená.',st?8:4);uiHra()}
const puff=(x,y,n,f,v=3,z=.08,gr=6)=>{for(let i=0;i<n;i++)g.fx.push({x,y,vx:(Math.random()-.5)*v,vy:-Math.random()*v,t:0,l:.5+Math.random()*.5,z:z*(.6+Math.random()*.8),f,gr})};
/* krátký úkol místnosti, svítí nahoře pořád */
const UKOL={S:'Dostaňte se obě za bránu',A:['Hoď míček do koše','Hoď míček do koše','Dostaňte míček do jamky'],R:'Prohrab se k lanu a zatáhni',H:'Vystřel Džejnu k lanu',P:'Dostaňte se nahoru k lanu',W:'Zalijte všechny květiny',C:'Jdi po stopě a vyhrab věc',Q:'Vyřeš hádanku na vývěsce',Z:'Zažeňte straku k zrcátku',K:'Dones ztracenou věc majiteli',O:['Zažeň ovečky do ohrady','Zažeňte ovečky doprostřed','Bílé doprava, černé doleva'],V:['Vyvez Džejnu k lanu','Vyvez Meggie k lanu','Vyvaž koše a dostaň Džejnu k lanu'],U:'Doveď kuřátka ke slepičce',B:'Projdi k lanu',E:'Dostaň Džejnu k lanu',G:'Naveď kozla do tří kopek sena'};
/* kroky: [hotovo?, co teď udělat, kde] – nahoře je vždycky první nesplněný */
const krokT=()=>{const s=L.sec[g.cp];return s.kr&&!s.hot?s.kr.find(k=>!k[0]())||null:null};
function ukol(){const s=L.sec[g.cp],u=UKOL[s.t],e=$('uko'),kt=krokT();g.kt=kt;if(kt){e.textContent=kt[1];return}const V=L.P.volno?L.sec.filter(q=>q.sto):0,z=V?V.filter(q=>q.hot).length:0;e.textContent=s.hot?(V?(z==V.length?'Všechny stopy máte, běžte k nástěnce':`Stopy ${z} z ${V.length}, pátrejte dál`):'Hotovo, běžte doprava'):'Úkol: '+(Array.isArray(u)?u[(s.d||1)-1]:u||'')}
let sayT=0;function say(m,t=4){const e=$('zpr');e.textContent=m;e.hidden=!m;sayT=t}
/* ---------- srážky ---------- */
const PRES=(a,b)=>a.x<b.x+b.w&&a.x+a.w>b.x&&a.y<b.y+b.h&&a.y+a.h>b.y;
function PEVNE(x0,x1){const o=[];for(const s of L.sol)if(s.x<x1&&s.x+s.w>x0)o.push(s);for(const q of L.ob)if(OBJ[q.t].sol)for(const s of OBJ[q.t].sol(q,q.s))if(s.x<x1&&s.x+s.w>x0)o.push(s);return o}
function PLOSINY(x0,x1){const o=[];for(const s of L.pl)if(s.x<x1&&s.x+s.w>x0)o.push(s);for(const q of L.ob)if(OBJ[q.t].pl)for(const s of OBJ[q.t].pl(q,q.s))if(s.x<x1&&s.x+s.w>x0)o.push(s);return o}
const obr=p=>{const q=PSI[p.w];return{x:p.x-q.w/2,y:p.y-q.h,w:q.w,h:q.h}};
/* zeď, kterou tenhle pes neprojde: nízké dírky pustí jen Džejnu, to vyjde z rozměrů samo */
function pohyb(p,dt){const q=PSI[p.w],dx=p.vx*dt,S0=[...PEVNE(p.x-2.5,p.x+2.5).filter(s=>!s.jenM),...ZEDP(p)];
 if(p.on){const o=p.on,ny=o.y,mx=o.px===undefined?0:o.x-o.px;if(p.x>o.x-q.w*.45&&p.x<o.x+o.w+q.w*.45){p.x+=mx;p.y=ny}else p.on=null}
 {p.x+=dx;if(dx)p.zed=0;for(const s of S0){const r=obr(p);r.y+=.02;r.h-=.05;if(!PRES(r,s))continue;const v=p.y-s.y;/* malý schůdek vyjde */if(p.gr&&v>0&&v<.3&&!S0.some(z=>PRES({x:r.x,y:s.y-q.h+.02,w:r.w,h:q.h-.06},z))){p.y=s.y;continue}const lv=p.x+q.w/2-s.x,pv=s.x+s.w-p.x+q.w/2,le=Math.abs(lv-pv)<.02?dx>0:lv<pv;p.x=le?s.x-q.w/2-.001:s.x+s.w+q.w/2+.001;if(dx&&le==(dx>0)){p.zed=Math.sign(dx);p.zs=s;p.vx=0}}}
 const y0=p.y;p.vy=Math.min(p.vy+GV*dt,17);p.y+=p.vy*dt;const g0=p.gr;p.gr=false;let na=null;
 for(const s of S0){const r=obr(p);r.x+=.03;r.w-=.06;if(!PRES(r,s))continue;if(p.vy>=0&&y0<=s.y+.32){p.y=s.y;p.gr=true;na=s}else if(p.vy<0&&y0-q.h>=s.y+s.h-.3){p.y=s.y+s.h+q.h+.001;p.vy=0;p.hl=.1}}
 if(p.vy>=0&&!p.dolu){const J=PLOSINY(p.x-1.2,p.x+1.2);if(p.w=='D'){const m=g.p.M;if(m.gr&&!m.nafl||m.nadV&&m.vy>=0&&p.on===ZM)J.push(zadaM(m))}for(const s of J)if(!(s.jenW&&s.jenW!=p.w)&&p.x+q.w*.36>s.x&&p.x-q.w*.36<s.x+s.w&&y0<=s.y+(s.rampa&&g0?.4:.12)+Math.max(0,(s.py??s.y)-s.y)&&p.y>=s.y-.02&&(!p.gr||s.y<p.y)){p.y=s.y;p.gr=true;na=s}}
 if(p.gr){if(!g0){p.dop=p.vy;if(p.vy>6){puff(p.x,p.y,5,'#e8dcb0',2,.06);zv('dopad',.3,p.w=='D'?1.3:.9)}na?.dopad?.(p,p.vrch0-0)}p.vy=0;p.vrch=p.y;p.vrch0=p.y}else{p.vrch0=Math.min(p.vrch0??p.y,p.y)}p.on=na&&na.px!==undefined?na:null}
/* Meggiina záda jako schůdek pro Džejnu */
const ZM={x:0,y:0,w:1.05,px:0,py:0};const zadaM=m=>{ZM.x=m.x-.58;ZM.y=m.y-1.05;ZM.m=1;return ZM};
/* ---------- jeden psí krok ---------- */
function pesKrok(p,dt,ix,skok){const q=PSI[p.w],mok=1,stoj=p.okl>0||p.hrab>0||p.zam>0;if(p.zam>0)p.zam-=dt;const v=stoj||p.vk?0:(Math.abs(ix)<.18?0:Math.sign(ix)*(Math.abs(ix)>.72?q.rych:q.rych*.5))*(p.pom||1)*mok;p.vx+=(v-p.vx)*Math.min(1,dt*(p.gr?p.klz||13:p.let?5:7));if(Math.abs(p.vx)<.03)p.vx=0;p.klz=0;if(v)p.d=Math.sign(v);
 p.ko=p.gr?.09:Math.max(0,p.ko-dt);if(skok&&p.ko>0&&!stoj){p.vy=-Math.sqrt(2*GV*q.skok);p.gr=false;p.ko=0;p.on=null;p.let=0;zv('skok',.22,p.w=='D'?1.25:.85);puff(p.x,p.y,3,'#e8dcb0',1.5,.05)}
 pohyb(p,dt);if(p.gr)p.let=0;p.pom=1;
 p.sp=lerp(p.sp,p.gr?Math.abs(p.vx):0,Math.min(1,dt*14));if(p.vk&&p.kol){p.d=Math.sign(p.kol);p.sp=lerp(p.sp,abs(p.kol),Math.min(1,dt*24))}p.kol=0;p.ph=(p.ph+p.sp*dt*cyk(p.w,p.sp))%1;const kl=p.gr&&p.sp<.15&&!stoj;p.t0=kl?p.t0+dt:0;p.stek=Math.max(0,p.stek-dt*4);p.okl=Math.max(0,p.okl-dt);p.hrab=Math.max(0,p.hrab-dt);p.mok=Math.max(0,p.mok-dt/(p.mT||8));p.tah=Math.max(0,p.tah-dt*4)}
/* druhý pes: čeká, kde ho necháš, nebo jde za tebou */
function partak(p,v,dt){if(!g.sleduj||p.w==g.kdo){return[0,0]}const q=PSI[p.w],dx=v.x-p.x,D=Math.sign(dx),dy=v.y-p.y;if(Math.abs(dx)<1.25&&Math.abs(dy)<.6||Math.abs(dx)<.5)return[0,0];if(!p.gr)return[p.kam??D,0];
 const vz=Math.max(.3,Math.abs(p.vx)*.12)+q.w/2,S0=[...PEVNE(p.x-6,p.x+6).filter(s=>!s.jenM),...ZEDP(p)],PL=PLOSINY(p.x-6,p.x+6).filter(s=>!s.jenW||s.jenW==p.w),r={x:p.x+D*vz-.05,y:p.y-q.h+.05,w:.1,h:q.h-.36},zd=S0.filter(s=>PRES(r,s));let sk=0;p.kam=D;
 if(zd.length){const vr=Math.min(...zd.map(s=>s.y)),vy=p.y-vr;if(vy<q.skok-.05&&!S0.some(s=>PRES({x:p.x-.2,y:vr-q.h,w:q.w,h:q.h-.05},s)))sk=1;else return[0,0]}
 else{const pod=x=>{let y=99;for(const s of S0)if(x>s.x&&x<s.x+s.w&&s.y>p.y-.4)y=Math.min(y,s.y);for(const s of PL)if(x>s.x&&x<s.x+s.w&&s.y>p.y-.1)y=Math.min(y,s.y);return y};const y1=pod(p.x+D*(q.w/2+.25));if(y1>p.y+1.6){const dl=q.rych*2*Math.sqrt(2*q.skok/GV)*.85;let ok=0;for(let i=1;i<=10;i++)if(pod(p.x+D*dl*i/10)<p.y+.6)ok=1;if(ok)sk=1;else if(!(dy>1.2&&y1<20))return[0,0]}}
 if(dy<-.7&&Math.abs(dx)<2.6&&[...PL,...S0].some(s=>s.y<p.y-.3&&s.y>p.y-q.skok+.05&&p.x+D*1>s.x-.4&&p.x+D*1<s.x+s.w+.4))sk=1;return[Math.abs(dx)>2.2?D:D*.6,sk]}
/* ---------- krok hry ---------- */
const akt=()=>g.p[g.kdo],dal=()=>g.p[g.kdo=='D'?'M':'D'];
function prepni(){if(mode!='hra'||g.kon||g.jz)return;const a=akt();a.t0=0;g.kdo=g.kdo=='D'?'M':'D';g.sleduj=false;zv('klik',.35,1.2);inp.a=0;uiHra()}
function stekni(){const p=akt();if(mode!='hra'||g.kon||p.stek>.3)return;p.stek=1;p.t0=0;haf(p.w);g.fx.push({kruh:1,x:p.x+p.d*.7,y:p.y-PSI[p.w].h,t:0,l:.5,vx:0,vy:0,gr:0});for(const o of L.ob)OBJ[o.t].haf?.(o,o.s,p)}
function krok(dt){g.t+=dt;barvyKrok(dt);if(sayT>0&&(sayT-=dt)<=0)$('zpr').hidden=true;
 if(g.au){g.au+=dt;if(g.au>.75&&g.au<9){znovu(g.auM);g.au=10}if(g.au>10.3)g.au=0;if(g.au&&g.au<9)return}
 for(const o of L.ob)OBJ[o.t].step?.(o,o.s,dt);if((g.kz=(g.kz||0)-dt)<0){g.kz=.2;if(L.sec[g.cp].kr&&krokT()!==g.kt){if(g.kt&&!L.sec[g.cp].hot)zv('ton',.25,1.3);ukol()}}
 const a=akt(),b=dal(),sk=buf>0;buf=Math.max(0,buf-dt);
 {const m=g.p.M;ZM.px=ZM.x;ZM.py=ZM.y}
 const poradi=[g.p.M,g.p.D];/* jízda řídí oba psy sama */if(g.jz)g.nab=[(q=>typeof q=='function'?q(g.jz.o,g.jz.s):q||'Akce')(OBJ[g.jz.o.t].ak),g.jz.o];for(const p of poradi){if(g.jz){p.vx=p.vy=0;p.gr=true;p.on=null;p.t0=0;p.cich=0;p.stek=Math.max(0,p.stek-dt*4);continue}if(p===a){const j=sk&&p.ko>0;if(j)buf=0;if(!g.kon)akce(p,dt);pesKrok(p,dt,g.kon?0:inp.x,j)}else{const[x,j]=partak(p,a,dt);p.cich=lerp(p.cich,0,Math.min(1,dt*6));pesKrok(p,dt,x,j)}if(p.w=='M'){const D0=g.p.D;if(D0.on===ZM){ZM.px=ZM.x}zadaM(p)}}
 for(const p of poradi){const ji=p===a,o=p===a?b:a,bl=Math.hypot(o.x-p.x,o.y-p.y)<1.7;p.sed=lerp(p.sed,p.t0>(ji?3.5:1.1)&&!(p.w=='M'&&(bl||g.p.D.on===ZM))&&!p.cich&&!g.lez?1:0,Math.min(1,dt*7));p.rad=lerp(p.rad,g.oslav>0||g.kon?1:p.t0>1?.35:0,Math.min(1,dt*4));if(p.y>8.5&&!g.jz)au('Hop! Zkusíme to znovu.')}
 if(g.oslav>0)g.oslav-=dt;
 /* koupená stopa za psem */for(const p of poradi){const s=VEC[S.wear[p.w].stopa];if(s&&p.sp>1.2&&(p.sT=(p.sT||0)-dt*p.sp)<0){p.sT=.42;g.fx.push({dr:s.f,i:g.sN=(g.sN||0)+1,x:p.x-p.d*PSI[p.w].w*.55,y:p.y-.14,vx:0,vy:0,t:0,l:1.3,gr:0})}}
 for(const p of poradi){const y=p.y-PSI[p.w].h/2;L.kost.forEach(([x,Y],i)=>{const R=rec(L.i);if(!R.k.includes(i)&&Math.abs(x-p.x)<.75&&Math.abs(Y-y)<.85){R.k.push(i);puff(x,Y,8,'#fff4d8',3);zv('ryba',.4,1.2);cnt();uloz()}});L.mic.forEach(([x,Y],i)=>{const R=rec(L.i);if(!R.m.includes(i)&&Math.abs(x-p.x)<.8&&Math.abs(Y-y)<.95){R.m.push(i);puff(x,Y,12,'#d4e44a',4);jing();cnt();uloz()}})}
 const n=L.sec.findIndex(s=>a.x>=s.a+.6&&a.x<s.b+.6);const za=n>0&&L.sec[n-1].hot,vol=L.P.volno&&n>=0&&n!=g.cp&&(n<g.cp||!L.ob.some(o=>o.t=='branka'&&o.sec<n&&!o.s.o));if(vol&&!za){g.cp=n;ukol();if(L.sec[n].msg&&!L.sec[n].hot)say(L.sec[n].msg,7);uiHra()}else if(n>g.cp&&za||vol){g.cp=n;ukol();const s=L.sec[n];if(s.msg&&!s.hot)say(s.msg,7);const q=b;/* parťačka doběhne, i když zůstala daleko mimo obraz */if(q.x<s.a-7){q.x=s.a-5.5;q.y=0;q.vy=0;q.on=null}g.sleduj=true;uiHra()}
 if(g.sleduj&&g.cp&&L.sec[g.cp-1].hot&&b.x<L.sec[g.cp].a-1&&a.x>L.sec[g.cp].a+2){g.zp=(g.zp||0)+dt;if(g.zp>2.5&&b.x<cam.x-W/U/2-1){b.x=Math.max(b.x,L.sec[g.cp].a-1.5);b.y=0;b.vy=0;b.on=null;g.zp=0}}else g.zp=0;
 for(const f of g.fx){f.t+=dt;f.x+=f.vx*dt;f.y+=f.vy*dt;f.vy+=(f.gr??6)*dt}g.fx=g.fx.filter(f=>f.t<f.l);if(g.kon){g.kon+=dt;if(g.kon>4.6&&mode=='hra')konec()}}
/* tlačítko Akce: podle toho, co je zrovna u čumáku */
function nabidka(p){for(const o of L.ob){const m=OBJ[o.t].can?.(o,o.s,p);if(m)return[m,o]}return['Čichej',null]}
function akce(p,dt){const[m,o]=g.nab=nabidka(p),dr=inp.a;p.cich=lerp(p.cich,dr&&!o&&p.gr&&Math.abs(p.vx)<q0(p)?1:0,Math.min(1,dt*8));if(dr&&!o){if((g.cT=(g.cT||0)-dt)<0){g.cT=.34;zv('vitr',.1,2.6)}p.pom=.42;p.t0=0}
 if(dr&&o){const F=OBJ[o.t];if(F.drz)F.drz(o,o.s,p,dt);else if(!g.aP)F.act(o,o.s,p)}g.aP=dr}
const q0=p=>PSI[p.w].rych;
/* ---------- kreslení ---------- */
const vidi=(x,r)=>Math.abs(x-cam.x)<W/U/2+r;
/* bahno na psovi */
const zabahni=(o,w,b)=>{const M=w=='M',a=o.pod,n=o.naHlavu;o.pod=k=>{a?.(k);k.save();OBL(k,OBR[w]);k.clip();alfa(k,b,()=>{for(const[x,y,r]of M?[[-.3,-.9,.2],[.1,-.7,.24],[.45,-.85,.2],[.3,-.45,.22],[-.1,-.5,.16]]:[[-.15,-.55,.13],[.1,-.4,.17],[.28,-.55,.12],[-.1,-.28,.13]])E(k,x,y,r*1.25,r,'#7a5030')});k.restore()};o.naHlavu=(k,t)=>{alfa(k,b*.92,()=>{for(const[x,y,r]of M?[[-.14,.14,.09],[.02,-.17,.06],[.2,.21,.05]]:[[-.09,.12,.07],[-.02,-.12,.05]])E(k,x,y,r*1.2,r,'#7a5030')});n?.(k,t)}};
function kresliPsa(p){if(g.jz)return;const a=akt()===p,o=satH(p.w),n=g.au>0&&g.au<9?g.au:0;c.save();c.translate(p.x,p.y+.02);if(p.gr&&p.y<.05&&!n)E(c,0,-.0,PSI[p.w].w*.62,.06,'#2b3a1a40');if(p.lez)c.rotate(-p.d*.9);/* válení na zádech */if(p.val>0){const u=1.1-p.val,q=hl(0,.28,u)*(1-hl(.85,1.1,u)),h=p.w=='M'?.46:.3;p.lv=q;c.translate(sin(u*20)*.07*q,-h*(1+q*.12));c.rotate(p.d*(PI*q+sin(u*22)*.13*q));c.translate(0,h)}if(p.bl>0)zabahni(o,p.w,p.bl);BARPES(c,p,{...p,leh:p.val>0?p.lv:0,jaz:p.w=='M'?(p.t0>.6&&p.t0<99&&!p.sed?.8:p.sp>4?.5:0):p.sed>.5?.5:0,nese:p.nese,okl:p.okl>0?cl(p.okl*4,0,1):0,stek:p.stek>.35?sin((1-p.stek)/.65*PI):0,slysi:0,blaz:n?1:0,tah:p.tah},o);c.restore();if(a&&!g.kon){const y=p.y-PSI[p.w].h-(p.w=='D'?.55:.75)+sin(T*4)*.05;PG(c,[p.x-.14,y-.16,p.x+.14,y-.16,p.x,y],'#fff');PG(c,[p.x-.09,y-.135,p.x+.09,y-.135,p.x,y-.03],PSI[p.w].obo)}}
const TEM=(k,f)=>TEMA[L.sv]?.[k]||f;
function kresli(dt){JEM=1;kresli0(dt);SVETLO();JEM=0}
function kresli0(dt){const a=akt();let tx=a.x+a.d*1.1,ty=Math.min(-2.1,a.y-1.1);if(a.y>.4)ty=Math.max(-2.1,a.y-2.2);const bo=g.bos;if(bo){tx=lerp(tx,bo.x,bo.y?.8:.45);if(bo.y)ty=bo.y}if(g.jz?.cam)[tx,ty]=g.jz.cam;const vw=W/U/2;tx=cl(tx,vw-1.6,Math.max(vw-1.6,L.w-vw+.4));cam.x=lerp(cam.x,tx,Math.min(1,dt*4));cam.y=lerp(cam.y,ty,Math.min(1,dt*3.4));
 c.setTransform(DPR,0,0,DPR,0,0);TEM('nebe',nebe)(c,W,H,cam,U);c.setTransform(DPR*U,0,0,DPR*U,(W/2-cam.x*U)*DPR,(H/2-cam.y*U)*DPR);TEM('zad',svetZ)(c);
 for(const s of L.deco)if(vidi(s[1],4))DEK[s[0]]?.(c,s[1],s[2]);
 for(const o of L.ob)if(vidi(o.x??o.X0,14))OBJ[o.t].zad?.(o,o.s);svetP(c);for(const o of L.ob)if(vidi(o.x??o.X0,14))OBJ[o.t].draw?.(o,o.s);
 const R=rec(L.i);L.kost.forEach(([x,y],i)=>{if(!R.k.includes(i)&&vidi(x,1)){zare(c,x,y,.62,'#ffd890');KOST(c,x,y+sin(T*2.6+i)*.05,.24,-.5+sin(T*1.4+i)*.12)}});L.mic.forEach(([x,y],i)=>{if(!R.m.includes(i)&&vidi(x,1)){alfa(c,.35,()=>E(c,x,y,.36+.04*sin(T*3),.36+.04*sin(T*3),'#fff9b0'));MICEK(c,x,y+sin(T*2.4+i)*.05,.19,T)}});
 if(g.kt&&g.kt[2]!==undefined&&!L.sec[g.cp].hot){const x=L.sec[g.cp].a+g.kt[2],y=-(g.kt[3]||0)-1.75+sin(T*4)*.12;alfa(c,.95,()=>{PO(c,[x-.24,y-.3,x+.24,y-.3,x+.24,y-.02,x+.42,y-.02,x,y+.42,x-.42,y-.02,x-.24,y-.02],'#ffd24a',.055)})}barvyZem();const p1=dal(),p2=akt();kresliPsa(p1);kresliPsa(p2);for(const o of L.ob)if(vidi(o.x??o.X0,14))OBJ[o.t].pred?.(o,o.s);TEM('pred',svetF)(c);
 for(const f of g.fx){const u=1-f.t/f.l;if(f.kruh){alfa(c,u*.8,()=>{for(let i=0;i<3;i++){c.beginPath();c.arc(f.x,f.y,.3+f.t*3+i*.22,0,7);c.lineWidth=.05;c.strokeStyle='#fff';c.stroke()}})}else if(f.dr)alfa(c,u*1.4,()=>{c.save();c.translate(f.x,f.y);c.scale(1.3,1.3);f.dr(c,1-u,f.i);c.restore()});else if(f.srd)alfa(c,u,()=>SRD(c,f.x,f.y,f.z));else alfa(c,Math.min(1,u*2),()=>E(c,f.x,f.y,f.z,f.z,f.f))}
 {const[m,o]=g.nab||['',0];const e=$('bA');if(e.dataset.m!=m){e.dataset.m=m;e.querySelector('span').textContent=m;e.classList.toggle('sviti',!!o)}}}
const SRD=(k,x,y,r,f='#ff5a7a')=>{k.beginPath();k.moveTo(x,y+r);k.bezierCurveTo(x-r*2,y-r*.3,x-r*.9,y-r*1.6,x,y-r*.5);k.bezierCurveTo(x+r*.9,y-r*1.6,x+r*2,y-r*.3,x,y+r);k.fillStyle=f;k.fill()},
KOST=(k,x,y,r,n=0)=>{k.save();k.translate(x,y);k.rotate(n);k.scale(r,r);for(const[w,f]of[[.22,OB],[0,'#fff6e2']]){k.beginPath();for(const e of[-1,1])for(const q of[-1,1])k.moveTo(e*.8+.34,q*.24),k.arc(e*.8,q*.24,.32+w/2,0,7);k.fillStyle=f;k.fill();B(k,-.8,-.2-w/2,1.6,.4+w,.1,f)}k.restore()};
