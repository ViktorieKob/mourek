/* DŽEJNA A MEGGIE: kreslicí pomůcky a obě psí hrdinky. Všechno je kreslené v jednotkách, tlapky v bodě y = 0, hlava doprava. */
const PI=Math.PI,sin=Math.sin,cos=Math.cos,abs=Math.abs,cl=(v,a,b)=>Math.max(a,Math.min(b,v)),lerp=(a,b,t)=>a+(b-a)*t,hl=(a,b,x)=>{const u=cl((x-a)/(b-a),0,1);return u*u*(3-2*u)},rnd=n=>{const s=sin(n*127.1)*43758.5453;return s-Math.floor(s)},SEQ=(n,f)=>Array.from({length:n},(_,i)=>f?f(i):i);
let T=0;const OB='#3b2618';
const E=(k,x,y,a,b,f,r=0)=>{k.beginPath();k.ellipse(x,y,Math.max(0,a),Math.max(0,b),r,0,7);k.fillStyle=f;k.fill()},
B=(k,x,y,w,h,r,f)=>{k.beginPath();r?k.roundRect(x,y,w,h,r):k.rect(x,y,w,h);k.fillStyle=f;k.fill()},
/* čára; s=1 zakulacená přes dvojice [řídicí bod, bod] */
C=(k,p,w,f,s)=>{k.beginPath();k.moveTo(p[0],p[1]);if(s)for(let i=2;i<p.length;i+=4)k.quadraticCurveTo(p[i],p[i+1],p[i+2],p[i+3]);else for(let i=2;i<p.length;i+=2)k.lineTo(p[i],p[i+1]);k.lineWidth=w;k.strokeStyle=f;k.lineCap=k.lineJoin='round';k.stroke()},
PG=(k,p,f)=>{k.beginPath();k.moveTo(p[0],p[1]);for(let i=2;i<p.length;i+=2)k.lineTo(p[i],p[i+1]);k.closePath();k.fillStyle=f;k.fill()},
/* hladký uzavřený tvar přes body */
OBL=(k,p)=>{const n=p.length/2,g=i=>[p[((i+n)%n)*2],p[((i+n)%n)*2+1]];k.beginPath();const a=g(0);k.moveTo(a[0],a[1]);for(let i=0;i<n;i++){const p0=g(i-1),p1=g(i),p2=g(i+1),p3=g(i+2);k.bezierCurveTo(p1[0]+(p2[0]-p0[0])/6,p1[1]+(p2[1]-p0[1])/6,p2[0]-(p3[0]-p1[0])/6,p2[1]-(p3[1]-p1[1])/6,p2[0],p2[1])}k.closePath()},
TV=(k,p,f,w=.045,o=OB)=>{OBL(k,p);if(w){k.lineWidth=w;k.strokeStyle=o;k.lineJoin='round';k.stroke()}k.fillStyle=f;k.fill()},
EO=(k,x,y,a,b,f,r=0,w=.045,o=OB)=>{k.beginPath();k.ellipse(x,y,a,b,r,0,7);k.lineWidth=w;k.strokeStyle=o;k.stroke();k.fillStyle=f;k.fill()},
BO=(k,x,y,w,h,r,f,l=.05,o=OB)=>{k.beginPath();k.roundRect(x,y,w,h,r);k.lineWidth=l;k.strokeStyle=o;k.lineJoin='round';k.stroke();k.fillStyle=f;k.fill()},
PO=(k,p,f,l=.05,o=OB)=>{k.beginPath();k.moveTo(p[0],p[1]);for(let i=2;i<p.length;i+=2)k.lineTo(p[i],p[i+1]);k.closePath();k.lineWidth=l;k.strokeStyle=o;k.lineJoin='round';k.stroke();k.fillStyle=f;k.fill()},
GR=(k,x,y,X,Y,...s)=>{const q=k.createLinearGradient(x,y,X,Y);s.forEach((v,i)=>q.addColorStop(i/(s.length-1),v));return q},
TX=(k,s,x,y,z,f='#3b2618',a='center')=>{k.fillStyle=f;k.font=`600 ${z}px Fredoka,Nunito,sans-serif`;k.textAlign=a;k.fillText(s,x,y)};
/* krok jedné tlapky: p fáze, D jak dlouho stojí, L délka došlapu, H zdvih */
const KROK=(p,D,L,H)=>{p=((p%1)+1)%1;if(p<D)return[L*(.5-p/D),0];const u=(p-D)/(1-D);return[L*(-.5+u*u*(3-2*u)),-H*sin(PI*u**.8)]};
/* kloub mezi body a b s délkami l1 l2, s určuje, na kterou stranu se ohne */
const KL=(ax,ay,bx,by,l1,l2,s)=>{const dx=bx-ax,dy=by-ay,d=cl(Math.hypot(dx,dy),.01,l1+l2-.002),a=Math.acos(cl((l1*l1+d*d-l2*l2)/(2*l1*d),-1,1)),n=Math.atan2(dy,dx)+s*a;return[ax+cos(n)*l1,ay+sin(n)*l1]};
const PSI={
D:{jm:'Džejna',w:.8,h:.8,rych:4.5,skok:1.16,vaha:1,f:'#dcbe93',s:'#bd9c70',b:'#f4e8d2',m:'#3a2f31',u:'#8d7467',ui:'#c98f93',oko:'#4a2c1c',obo:'#e26a98',zn:'#3aa7b0',
 ky:-.42,rx:.23,px:-.27,nh:.36,no:.115,ck:2,L:[.3,.44],D:[.6,.42]},
M:{jm:'Meggie',w:1.1,h:1.2,rych:5.5,skok:2.12,vaha:3,f:'#bd7540',s:'#985a2e',b:'#fdf3e4',m:'#4b3229',u:'#7d4826',ui:'#6b4038',oko:'#4a2814',obo:'#2f3f6e',zn:'#e88a6a',
 ky:-.86,rx:.4,px:-.46,nh:.74,no:.15,ck:1.2,L:[.5,.84],D:[.6,.36]}};
/* o kolik kroků posunout fázi na jednotku dráhy, aby tlapky neklouzaly */
const cyk=(w,sp)=>{const q=PSI[w],r=hl(q.rych*.55,q.rych*.95,sp);return lerp(q.D[0],q.D[1],r)/lerp(q.L[0],q.L[1],r)};
/* pose: sp rychlost, ph fáze kroku, gr stojí na zemi, vy, cich 0..1 čumák u země, stek 0..1, sed 0..1, leh 0..1, spi 0..1, hrab fáze nebo 0, okl 0..1 oklepání, nese míček, mok 0..1, tah 0..1 táhne/tlačí, rad 0..1 vrtí ocasem, look -1..1 */
function pes(k,w,P={},o={}){const q=PSI[w],t=o.t??T,M=w=='M',sp=P.gr===false?0:P.sp||0,beh=hl(q.rych*.55,q.rych*.95,sp),jde=cl(sp/.8,0,1),D=lerp(q.D[0],q.D[1],beh),L=lerp(q.L[0],q.L[1],beh)*jde,ph=P.ph||0,air=P.gr===false,vy=P.vy||0,si=P.sed||0,le=Math.max(P.leh||0,P.spi||0),spi=P.spi||0,ci=P.cich||0,hr=P.hrab||0,st=P.stek||0,ok=P.okl||0,z=M?1:.62,rad=P.rad||0,dy=sin(t*2.3)*.012*z*(1-jde);
 const F=q.f,S0=q.s;k.save();k.scale(P.d||1,1);if(ok){k.translate(sin(t*34)*.035*z*ok,0);k.transform(1,0,sin(t*34+.6)*.09*ok,1,0,0)}
 /* natočení těla: sed zvedne předek, hrabání ho skloní, skok naklopí */
 const hop=beh*sin(2*PI*(ph+.18))*.07*z,bob=jde*(1-beh)*abs(sin(ph*2*PI))*-.02*z;
 let na=-si*(M?.72:.62)+(hr?.3:0)+ci*.13+beh*cos(2*PI*(ph+.1))*.09+(air?cl(vy*.028,-.3,.26):0)-st*.07,hx=q.px+si*.12*z+(hr?-.04:0),hy=q.ky*(M?.98:1)+si*(M?.5:.2)+le*(M?.5:.2)+hop+bob+dy-(hr?.05*z:0);
 if(le&&!si)na*=.2;
 const ca=cos(na),sa=sin(na),tr=(x,y)=>{const X=x-q.px,Y=y-q.ky;return[hx+X*ca-Y*sa,hy+X*sa+Y*ca]};
 const lop=tr(q.rx,q.ky+(M?.06:.02)),kyc=tr(q.px,q.ky+.03),na0=q.no;
 /* tlapky */
 const noha=(pred,far)=>{const f=far?S0:F,sw=pred?.0:.5,p=beh>.5?(pred?.52:0)+(far?.11:0):sw+(far?.5:0),[X,Y]=jde>.02&&!air?KROK(ph+p,D,L,lerp(.1,.2,beh)*(M?1:.62)):[0,0];const A=pred?lop:kyc;let bx=A[0]+(pred?.02:-.03)*z+(far?.1:0)*z+X,by=Y;const l1=q.nh*(pred?.5:.52),l2=q.nh*(pred?.54:.44);
  if(air){const u=cl(-vy/9,-1,1);bx=A[0]+(pred?lerp(.12,.3,cl(u,0,1)):lerp(.1,-.34,cl(u,0,1)))*z+(far?.07:0);by=A[1]+(pred?lerp(.62,.42,cl(u,0,1)):lerp(.56,.62,cl(u,0,1)))*(M?.98:.62)}
  if(hr&&pred){const u=((hr*3.2+(far?.5:0))%1);bx=A[0]+lerp(.34,.02,u)*z;by=-.02-(u<.5?sin(u*2*PI)*.0:0)-abs(sin(u*PI))*.12*z}
  if(!pred&&si>.02){/* sed: zadní tlapka složená pod tělem */bx=lerp(bx,kyc[0]+.42*z+(far?.06:0),si);by=lerp(by,-.01,si)}
  if(le>.02){if(pred){bx=lerp(bx,A[0]+(.4+(far?.1:0))*z,le);by=lerp(by,-.035*z-.01,le)}else{bx=lerp(bx,kyc[0]+(.34+(far?.08:0))*z,le);by=lerp(by,-.02,le)}}
  if(P.pac&&pred&&!far){bx=lerp(bx,A[0]+.42*z,P.pac);by=lerp(by,A[1]+.14*z,P.pac)}
  let pts;if(pred){const e=KL(A[0],A[1],bx,by-.03,l1,l2,1);if(!air)e[1]=Math.min(e[1],-na0*.5-.02);pts=[A[0],A[1],e[0],e[1],bx-.015,by-.05*z]}else{const kx=bx-.13*z*(1-si)*(1-le)-.18*z*Math.max(si,le),ky=by-lerp(.22,.06,Math.max(si,le))*z;const e=KL(A[0],A[1],kx,ky,l1,l2,-1);pts=[A[0],A[1],e[0],e[1],kx,ky,bx-.02,by-.05*z]}
  const W=na0*(pred?1:1.02);C(k,pts,W+.05,OB);if(!pred){C(k,[pts[0],pts[1],pts[2],pts[3]],W*1.75+.05,OB);C(k,[pts[0],pts[1],pts[2],pts[3]],W*1.75,f)}C(k,pts,W,f);if(!far){if(pred)E(k,A[0],A[1]-.02*z,W*.62+.03,W*.72+.05,f);else{const u=.12;E(k,lerp(A[0],pts[2],u),lerp(A[1],pts[3],u)-.02,W*.92+.045,W*.92+.05,f)}}
  /* tlapka: Meggie má bílé špičky, Džejna světlé */EO(k,bx+.045*z,by-.045*z,.1*z+.02,.055*z+.012,far?(M?'#d9cbb8':'#c8aa80'):(M?q.b:'#ead3ae'),0,.035);if(!far)for(const e of[.03,.085])C(k,[bx+e*z+.02,by-.07*z,bx+e*z+.03,by-.02*z],.014,OB)};
 noha(1,1);noha(0,1);
 /* ocásek */
 {const v=(rad?sin(t*(12+rad*6))*(.2+.35*rad):sin(t*2)*.08),A=tr(M?-.62:-.45,M?-.93:-.5);if(M){const u=air?-.2:beh*.25-ci*.1,p=[A[0]+.04,A[1],A[0]-.28,A[1]-.06-u*.4+v*.2,A[0]-.52-.04*v,A[1]-.32+u*.5+v*.5+le*.35];C(k,p,.13,OB,1);C(k,p,.08,F,1);C(k,[A[0],A[1],A[0]-.1,A[1]-.02],.12,F)}else{EO(k,A[0]-.01,A[1]-.02+v*.05,.07,.06,F,-.6+v,.035)}}
 /* trup */
 k.save();k.translate(hx,hy);k.rotate(na);k.translate(-q.px,-q.ky);
 const d=sin(t*(P.jaz?7:2.3))*(P.jaz?.012:.01);
 if(M){TV(k,[-.66,-.84,-.55,-1.03,-.2,-1.035,.2,-1.09,.5,-1.12,.66,-.92,.6,-.68,.36,-.5-d,-.02,-.56-d*.5,-.36,-.64,-.6,-.64],F);k.save();OBL(k,[-.66,-.84,-.55,-1.03,-.2,-1.035,.2,-1.09,.5,-1.12,.66,-.92,.6,-.68,.36,-.5-d,-.02,-.56-d*.5,-.36,-.64,-.6,-.64]);k.clip();E(k,-.02,-.5,.7,.13,S0+'90');E(k,.62,-.7,.13,.2,q.b,.5);E(k,-.3,-1,.4,.05,'#ffffff22');k.restore()}
 else{const p=[-.46,-.44,-.38,-.61,-.1,-.62,.18,-.68,.38,-.66,.46,-.46,.36,-.27,.08,-.22-d,-.2,-.23-d*.5,-.42,-.28];TV(k,p,F,.04);k.save();OBL(k,p);k.clip();E(k,.0,-.2,.42,.08,q.b);E(k,.42,-.36,.12,.16,q.b,.4);E(k,-.12,-.6,.28,.04,'#ffffff30');k.restore()}
 o.pod?.(k);
 /* postroj Meggie podle fotky: tmavě modrý se vzorem */
 if(M&&!o.bezpostroje){const pr=(a)=>{C(k,a,.105,OB);C(k,a,.075,q.obo);for(let i=0;i<5;i++){const u=(i+.5)/5,x=lerp(a[0],a[2],u),y=lerp(a[1],a[3],u);k.save();k.translate(x,y);k.rotate(.78);B(k,-.018,-.018,.036,.036,0,i%2?'#f2b27a':'#e07a8c');k.restore()}};pr([.12,-1.06,.06,-.54]);pr([.4,-1.1,.6,-.72])}
 k.restore();
 noha(0,0);noha(1,0);
 /* krk a hlava */
 const kr=tr(M?.46:.3,M?-1.02:-.58);let gx=kr[0]+(M?.3:.17)+si*(M?-.1:-.02),gy=kr[1]-(M?.27:.2),gn=0;
 gx+=beh*.06*z;gy+=beh*.08*z-st*.05*z;gn-=st*.26;
 if(ci){gx=lerp(gx,kr[0]+(M?.42:.24),ci);gy=lerp(gy,(M?-.3:-.25)+sin(t*11)*.018*ci,ci);gn=lerp(gn,(M?.75:.42),ci)}
 if(hr){gx=lerp(gx,kr[0]+(M?.38:.24),.9);gy=lerp(gy,M?-.42:-.3,.9);gn=.4}
 if(P.tah){gx=lerp(gx,kr[0]+.4*z,P.tah);gy=lerp(gy,kr[1]-.05,P.tah);gn=lerp(gn,.08,P.tah)}
 if(le){gx=lerp(gx,kr[0]+(M?.36:.24),le);gy=lerp(gy,lerp(M?-.62:-.44,M?-.2:-.2,spi),le);gn=lerp(gn,spi*.12,le)}
 if(air){gn+=cl(vy*.02,-.18,.16)}if(P.look)gn-=P.look*.28;gy+=dy*.6;if(ok)gn+=sin(t*34+1.2)*.35*ok;
 {const W=M?.33:.29,q1=[kr[0]-.02*z,kr[1]+.06*z,lerp(kr[0],gx,.55)+(ci?.06*z:-.02),lerp(kr[1],gy,.35),gx-.05*z,gy+.04];C(k,q1,W+.08,OB,1);C(k,q1,W,F,1)}
 /* zakryje švy mezi krkem a trupem */E(k,kr[0]-.06*z+si*.07*z,kr[1]+.1*z+si*.05*z,(.2*z+.03)*(1-.2*si),.17*z+.03,F);
 {const a=M?.5:.42,X=lerp(kr[0],gx,a)-(M?.0:.01),Y=lerp(kr[1],gy,a)+(M?.04:.05),n=Math.atan2(gy-kr[1],gx-kr[0])+PI/2;if(!M||o.bezpostroje||o.obojek){k.save();k.translate(X,Y);k.rotate(n);const W=M?.2:.19;const f=o.obojek||q.obo;C(k,[-W,-.015,0,.045,W+.02,.01],.1*z+.045,OB,1);C(k,[-W,-.015,0,.045,W+.02,.01],.1*z+.01,f,1);if(!o.bezznamky)EO(k,.1*z+.05,.1*z+.05,.045,.045,q.zn,0,.025);k.restore()}}
 k.save();k.translate(gx,gy);k.rotate(gn);hlava(k,w,P,o,t,{beh,air,vy,ok,st,ci,spi});k.restore();
 o.nad?.(k,{gx,gy,gn});
 if(P.mok>.02)for(let i=0;i<5;i++){const u=(t*1.3+i*.37)%1;alfa(k,(1-u)*P.mok,()=>E(k,lerp(q.px,q.rx,i/4),q.ky+.2*z+u*-q.ky*.8,.018,.03,'#8fd4f0'))}
 k.restore();return{gx,gy,gn}}
const alfa=(k,a,f)=>{const g=k.globalAlpha;k.globalAlpha=g*cl(a,0,1);f();k.globalAlpha=g};
/* hlavy podle fotek */
function hlava(k,w,P,o,t,q0){const q=PSI[w],{beh,air,vy,ok,st,ci,spi}=q0,ml=(t%4.3)<.13&&!P.spi?1:0,oci=spi>.5||ml||P.blaz;const uc=(air?cl(-vy*.05,-.5,.45):0)+beh*.35+(ok?sin(t*34)*.8*ok:0)+(P.slysi?-.12*abs(sin(t*9)):0);
 const otv=st>.02?st:P.jaz?.35+.12*sin(t*7):0;
 if(w=='D'){/* francouzský buldoček: netopýří uši, černá maska, krátký čumák */
  const ucho=(x,y,n,far)=>{k.save();k.translate(x,y);k.rotate(n+uc*(far?.8:1));k.scale(1.2,.86);TV(k,[-.085,.03,-.115,-.13,-.075,-.29,.0,-.345,.075,-.29,.105,-.12,.075,.04],far?q.s:q.f,.036);if(!far){TV(k,[-.045,.0,-.07,-.12,-.045,-.25,.0,-.29,.045,-.24,.062,-.1,.04,.01],q.ui,0);E(k,-.012,-.15,.02,.1,'#a8686f')}else TV(k,[-.05,0,-.065,-.13,-.02,-.27,.03,-.24,.045,-.1],q.u,0);k.restore()};
  ucho(.06,-.15,.24,1);
  TV(k,[-.235,.03,-.2,-.16,.0,-.225,.17,-.19,.215,-.05,.22,.1,.13,.215,-.05,.215,-.2,.15],q.f,.04);
  /* vrásky */C(k,[.05,-.205,.075,-.16,.06,-.12],.014,q.s,1);C(k,[.105,-.195,.125,-.15,.11,-.11],.014,q.s,1);
  /* černá maska: kolem oka a na čumáku */E(k,.095,-.045,.085,.075,q.m+'c8',-.2);
  if(otv){TV(k,[.03,.13,.17,.15,.265,.12+.1*otv,.19,.2+.12*otv,.06,.2+.06*otv],'#7a2f38',.03);TV(k,[.1,.16,.21,.15,.235,.17+.13*otv,.16,.2+.13*otv],'#ef8a9a',0)}
  TV(k,[.05,.0,.15,-.045,.24,-.03,.285,.05,.275,.15,.16,.185,.03,.17,-.02,.09],q.m,.035);E(k,.15,.105,.1,.035,'#5a4a4a90',.05);
  /* pysk a zoubek */C(k,[.275,.09,.225,.135,.18,.115,.1,.175,.01,.15],.018,'#1d1416',1);if(!otv&&!spi)B(k,.2,.105,.022,.026,.006,'#fff');
  /* nos */TV(k,[.215,-.045,.285,-.05,.31,.0,.275,.03,.22,.015],'#1b1416',.02);E(k,.268,-.027,.018,.01,'#ffffff70');
  if(oci)C(k,[.05,-.05,.1,P.blaz?-.09:-.02,.15,-.05],.026,'#1b1416',1);else{EO(k,.1,-.05,.052,.056,'#fffaf2',0,.022,'#1b1416');E(k,.115+(P.look||0)*.01,-.047,.037,.043,q.oko);E(k,.118,-.047,.02,.026,'#140d0a');E(k,.13,-.064,.013,.014,'#fff');C(k,[.045,-.105,.1,-.13,.155,-.1],.018,'#2a2022',1)}
  ucho(-.09,-.15,-.2,0)}
 else{/* Meggie: široká hlava, sklopená růžicová ouška, tmavý čumák a úsměv */
  const ucho=(x,y,far)=>{k.save();k.translate(x,y);k.rotate((far?.1:-.12)+uc*.6);TV(k,far?[-.07,.03,-.05,-.13,.05,-.16,.14,-.1,.17,.0,.08,-.03,.05,.05]:[.09,.05,.07,-.12,-.05,-.175,-.18,-.13,-.235,.0,-.2,.085,-.13,.02,-.05,.02],far?q.s:q.u,.038);if(!far)TV(k,[.05,.0,.02,-.09,-.06,-.12,-.12,-.09,-.06,-.03],q.ui,0);k.restore()};
  ucho(.05,-.2,1);
  TV(k,[-.27,.04,-.24,-.17,-.06,-.27,.13,-.255,.24,-.12,.27,.04,.2,.2,.02,.26,-.18,.2],q.f,.045);
  /* vrásky mezi očima a na líci */C(k,[.12,-.235,.1,-.18,.13,-.13],.016,q.s,1);C(k,[.17,-.215,.155,-.17,.18,-.13],.016,q.s,1);C(k,[-.02,.02,-.05,.08,-.01,.14],.016,q.s,1);
  if(otv){const j=.13*otv+.05;TV(k,[.04,.12,.26,.15,.41,.13+j*.6,.34,.2+j,.14,.23+j*.7,.03,.18],'#6d2a34',.035);TV(k,P.jaz?[.2,.18,.36,.17,.43,.26+j,.4,.38+j,.33,.4+j,.27,.28+j]:[.18,.18,.34,.17,.39,.2+j*.8,.28,.21+j*.8],'#ea8598',P.jaz?.022:0,'#a84a5e');if(P.jaz)C(k,[.3,.2,.35,.35+j],.012,'#c8607a')}
  TV(k,[.08,-.03,.2,-.1,.34,-.1,.44,-.03,.45,.09,.36,.18,.18,.2,.04,.13],q.m,.04);E(k,.2,-.04,.12,.05,'#6b463650',-.2);E(k,.34,.1,.12,.03,'#6a504690');
  C(k,[.445,.07,.38,.135,.32,.105,.17,.2,.02,.12],.02,'#1d1210',1);for(let i=0;i<3;i++)E(k,.26+i*.045,.07+(i%2)*.025,.007,.007,'#1d1210');
  TV(k,[.345,-.095,.44,-.11,.485,-.05,.44,.01,.37,-.015],'#1b1314',.022);E(k,.425,-.08,.022,.012,'#ffffff70');
  E(k,.115,-.075,.075,.06,'#5a3625b0',-.15);if(oci||P.jaz>.9)C(k,[.06,-.07,.115,P.blaz||P.jaz>.9?-.115:-.045,.17,-.07],.028,'#1b1210',1);else{EO(k,.115,-.075,.05,.05,'#fffaf2',0,.022,'#1b1210');E(k,.13,-.072,.037,.041,q.oko);E(k,.133,-.072,.02,.025,'#140b08');E(k,.145,-.09,.013,.014,'#fff')}C(k,[.055,-.15,.12,-.17,.18,-.135],.022,'#6b3c1e',1);
  ucho(-.1,-.17,0);
  if(P.nese)MICEK(k,.38,.18,.13)}
 o.naHlavu?.(k,t)}
const MICEK=(k,x,y,r=.17,n=0)=>{k.save();k.translate(x,y);k.rotate(n);EO(k,0,0,r,r,'#d4e44a',0,.03);k.beginPath();k.arc(-r*1.15,0,r*.95,-.85,.85);k.lineWidth=r*.16;k.strokeStyle='#fffef0';k.stroke();k.beginPath();k.arc(r*1.15,0,r*.95,PI-.85,PI+.85);k.stroke();k.restore()};
