/* SPOLEČNÉ DÍLY pro světy 11 až 21: pozadí po vrstvách, řeka, pohyblivé plošiny, nebezpečí v rytmu */
const HOT=o=>L.sec[o.sec].hot,VMI=o=>g.cp==o.sec&&!L.sec[o.sec].hot&&!(g.au>0&&g.au<9),ZACNI=(o,s)=>{if(!s.z0&&g.cp==o.sec){s.z0=1;if(!HOT(o))g.sleduj=false}},
/* pozadí: g barvy oblohy, n počet hvězd, k kotouč [x,y,r,barva], v vrstvy [rychlost,šířka,kresba(k,x,b,i)] */
POZ=(k,W,H,cam,U,o)=>{const hz=H/2-cam.y*U;k.fillStyle=GR(k,0,hz-H,0,hz,...o.g);k.fillRect(0,0,W,H);k.save();k.scale(U,U);const VW=W/U,b=hz/U;if(o.n)for(let i=0;i<o.n;i++)alfa(k,.4+.4*sin(T*1.5+i),()=>E(k,rnd(i)*VW,b-8+rnd(i+70)*6.5,.03,.03,'#fff'));if(o.k){const[x,y,r,f]=o.k;E(k,VW*x,b-y,r*1.5,r*1.5,f+'30');E(k,VW*x,b-y,r,r,f)}for(const[sp,w,F]of o.v||[]){const q=cam.x*sp,i0=Math.floor(q/w)-1;for(let i=i0;(i-i0)*w<VW+w*3;i++)F(k,i*w-q,b,i)}k.restore()},
OBRAZ=(a,b)=>[cam.x-W/U/2-(a||2),cam.x+W/U/2+(b||2)],
/* opakování po šířce, i je stálé pořadí */
RADA=(w,F,x0=0)=>{const[a,b]=OBRAZ(w,w);for(let i=Math.floor((a-x0)/w);i*w+x0<b;i++)F(i*w+x0,i)},
SVN=(n,jm,mista,kar,map)=>SVETY.push({n:jm,mista,pohled(k){TEMA[n].nebe(k,W,H,cam,U);k.setTransform(U,0,0,U,W/2-cam.x*U,H/2-cam.y*U);kar(k)},mapa(){const VW=W/U,VH=H/U;c.setTransform(DPR,0,0,DPR,0,0);TEMA[n].nebe(c,W,H,{x:3,y:.9},U*.9);c.setTransform(DPR*U,0,0,DPR*U,0,0);map(c,x=>x*VW,y=>y*VH,VW,VH)}}),
CESTA=(k,P,X,Y,f1,f2)=>{for(const[w,f]of[[.5,f1],[.34,f2]]){k.beginPath();P.forEach(([x,y],i)=>i?k.lineTo(X(x),Y(y)):k.moveTo(X(x),Y(y)));k.lineWidth=w;k.lineJoin=k.lineCap='round';k.strokeStyle=f;k.stroke()}},
KRUH=(k,x,y,r,f,w=.06)=>{k.beginPath();k.arc(x,y,Math.max(0,r),0,7);k.lineWidth=w;k.strokeStyle=f;k.stroke()},
MERAK=(jm,u,f='#8ad07a')=>{const x=cam.x-2.6,y=cam.y+H/U/2-.55;BO(c,x,y-.24,5.2,.48,.2,'#fffaf0',.04);TX(c,jm,x+.85,y+.12,.3);B(c,x+1.7,y-.09,3.25,.18,.07,'#d8d4c8');B(c,x+1.7,y-.09,3.25*cl(u,0,1),.18,.07,f)},
BUBL=(k,x,y,t)=>{const w=t.length*.15+.4;BO(k,x-w/2,y-.34,w,.5,.16,'#fffaf0',.035);TX(k,t,x,y+.02,.27)},
VZD=(p,x,y)=>Math.hypot(p.x-x,p.y-PSI[p.w].h/2-y);
Object.assign(OBJ,{
/* řeka přes celou výšku: f = barvy hladina, hloubka; po vyřešení přes ni leží most */
reka:{init:()=>({m:0}),step(o,s,dt){ZACNI(o,s);s.m=lerp(s.m,HOT(o)?1:0,Math.min(1,dt*3));if(!HOT(o)&&g.cp==o.sec)for(const p of obaP())if(p.y>.42&&p.x>o.x&&p.x<o.x+o.w&&!g.au){zv(o.zv||'voda',.5,1);puff(p.x,.1,14,o.f[2]||'#d8f4ff',4);au(o.msg)}},pl:(o,s)=>HOT(o)?[{x:o.x-.1,y:0,w:o.w+.2}]:[],
 pred(o,s){const x=o.x,w=o.w;c.fillStyle=GR(c,0,.3,0,3,o.f[0],o.f[1]);const P=[x,3.2];for(let i=0;i<=w*2;i++)P.push(x+i/2,.34+sin(i*1.1+T*2.2)*.05);P.push(x+w,3.2);c.beginPath();for(let i=0;i<P.length;i+=2)c.lineTo(P[i],P[i+1]);c.fill();C(c,P.slice(2,-2),.05,o.f[2]||'#ffffffb0');if(s.m>.02)alfa(c,s.m,()=>{BO(c,x-.15,-.0,w+.3,.16,.04,o.fm||'#c88a4c',.04);for(let i=1;i<w*1.6;i++)C(c,[x+i/1.6,.02,x+i/1.6,.14],.025,'#00000040')})}},
/* plošina: P(t) dává posun [dx,dy], V(t) jestli unese; kr kreslí */
plos:{poz(o,t){const[a,b]=o.P?o.P(t):[0,0];return{x:o.x+a,y:-(o.h||0)+b,w:o.w,ok:o.V?o.V(t):1}},init:()=>({r:{}}),step(o,s,dt){ZACNI(o,s);const q=OBJ.plos.poz(o,g.t),r=s.r;r.px=r.x??q.x;r.py=r.y??q.y;r.x=q.x;r.y=q.y;r.w=q.w;s.ok=q.ok},pl:(o,s)=>s.r.y!==undefined&&s.ok?[s.r]:[],draw(o,s){if(s.r.y!==undefined)o.kr(c,s.r.x,s.r.y,o.w,s,o)}},
/* nebezpečí v rytmu: per, od, do (podíl periody), pole [l,w], výška v */
rytm:{akt:(o,t)=>{const u=((t/o.per+(o.fz||0))%1+1)%1;return u>=o.od&&u<o.do},u:(o,t)=>((t/o.per+(o.fz||0))%1+1)%1,init:()=>({}),step(o,s,dt){ZACNI(o,s);const a=!HOT(o)&&(!o.kdy||o.kdy())&&OBJ.rytm.akt(o,g.t);if(a&&!s.a&&abs(o.x-cam.x)<9&&o.zv)zv(...o.zv);s.a=a;if(a&&VMI(o)){const p=akt(),y0=-(o.h||0);if(p.x+PSI[p.w].w*.3>o.x-o.w/2&&p.x-PSI[p.w].w*.3<o.x+o.w/2&&p.y>y0-o.v&&p.y-PSI[p.w].h<y0)au(o.msg)}},zad(o,s){o.zd?.(c,o.x,-(o.h||0),o,s)},draw(o,s){o.kr?.(c,o.x,-(o.h||0),OBJ.rytm.u(o,g.t),s.a,o)}}});
