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
TX=(k,s,x,y,z,f='#3b2618',a='center')=>{k.fillStyle=f;k.font=`700 ${z}px "Baloo 2",Nunito,sans-serif`;k.textAlign=a;k.fillText(s,x,y)};
/* krok jedné tlapky: p fáze, D jak dlouho stojí, L délka došlapu, H zdvih */
const KROK=(p,D,L,H)=>{p=((p%1)+1)%1;if(p<D)return[L*(.5-p/D),0];const u=(p-D)/(1-D);return[L*(-.5+u*u*(3-2*u)),-H*sin(PI*u**.8)]};
/* kloub mezi body a b s délkami l1 l2, s určuje, na kterou stranu se ohne */
const KL=(ax,ay,bx,by,l1,l2,s)=>{const dx=bx-ax,dy=by-ay,d=cl(Math.hypot(dx,dy),.01,l1+l2-.002),a=Math.acos(cl((l1*l1+d*d-l2*l2)/(2*l1*d),-1,1)),n=Math.atan2(dy,dx)+s*a;return[ax+cos(n)*l1,ay+sin(n)*l1]};
const PSI={
D:{jm:'Džejna',w:.8,h:.8,rych:4.5,skok:1.16,vaha:1,f:'#dcbe93',s:'#bd9c70',b:'#f4e8d2',m:'#3a2f31',u:'#8d7467',ui:'#c98f93',oko:'#4a2c1c',obo:'#e26a98',zn:'#3aa7b0',
 ky:-.42,rx:.23,px:-.27,nh:.36,no:.115,ck:2,L:[.3,.44],D:[.6,.42]},
M:{jm:'Meggie',w:1.1,h:1.2,rych:5.5,skok:2.12,vaha:3,f:'#c08450',s:'#996238',b:'#fbf4ea',m:'#3b3233',u:'#6b4128',ui:'#3f2624',oko:'#3d2416',obo:'#2b2a36',zn:'#e88a6a',
 ky:-.86,rx:.4,px:-.46,nh:.74,no:.175,ck:1.2,L:[.5,.84],D:[.6,.36]}};
/* o kolik kroků posunout fázi na jednotku dráhy, aby tlapky neklouzaly */
const cyk=(w,sp)=>{const q=PSI[w],r=hl(q.rych*.55,q.rych*.95,sp);return lerp(q.D[0],q.D[1],r)/lerp(q.L[0],q.L[1],r)};
/* pose: sp rychlost, ph fáze kroku, gr stojí na zemi, vy, cich 0..1 čumák u země, stek 0..1, sed 0..1, leh 0..1, spi 0..1, hrab fáze nebo 0, okl 0..1 oklepání, nese míček, mok 0..1, tah 0..1 táhne/tlačí, rad 0..1 vrtí ocasem, look -1..1 */
function pes(k,w,P={},o={}){const q=PSI[w],t=o.t??T,M=w=='M',sp=P.gr===false?0:P.sp||0,beh=hl(q.rych*.55,q.rych*.95,sp),jde=cl(sp/.8,0,1),D=lerp(q.D[0],q.D[1],beh),L=lerp(q.L[0],q.L[1],beh)*jde,ph=P.ph||0,air=P.gr===false,vy=P.vy||0,si=P.sed||0,le=Math.max(P.leh||0,P.spi||0),spi=P.spi||0,ci=P.cich||0,hr=P.hrab||0,st=P.stek||0,ok=P.okl||0,z=M?1:.62,rad=P.rad||0,dy=sin(t*2.3)*.012*z*(1-jde);
 const F=q.f,S0=q.s;k.save();k.scale(P.d||1,1);if(ok){k.translate(sin(t*34)*.035*z*ok,0);k.transform(1,0,sin(t*34+.6)*.09*ok,1,0,0)}
 /* natočení těla: sed zvedne předek, hrabání ho skloní, skok naklopí */
 const hop=beh*sin(2*PI*(ph+.18))*.07*z,bob=jde*(1-beh)*abs(sin(ph*2*PI))*-.02*z;
 let na=-si*(M?.72:.62)+(hr?.3:0)+ci*.13+beh*cos(2*PI*(ph+.1))*.09+(air?cl(vy*.028,-.3,.26):0)-st*.07,hx=q.px+si*.12*z+(hr?-.04:0),hy=q.ky*(M?.98:1)+si*(M?.5:.2)+le*(M?.37:.2)+hop+bob+dy-(hr?.05*z:0);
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
  /* tlapka: Meggie má bílé špičky, Džejna světlé */EO(k,bx+.045*z,by-.045*z,.1*z+.02,.055*z+.012,far?(M?'#a8794c':'#c8aa80'):(M?'#cf9c68':'#ead3ae'),0,.035);if(M&&pred&&!o.boty){k.save();k.beginPath();k.ellipse(bx+.045*z,by-.045*z,.12,.067,0,0,7);k.clip();E(k,bx+.13,by-.03,.055,.07,far?'#d8ccbb':q.b);k.restore()}if(o.boty){const b=typeof o.boty=='function'?o.boty(t):o.boty;BO(k,bx-.07*z,by-.23*z,.15*z+.01,.17*z,.03,far?b[1]:b[0],.035);EO(k,bx+.045*z,by-.05*z,.12*z+.02,.06*z+.014,far?b[1]:b[0],0,.035);B(k,bx-.06*z,by-.018*z-.004,.24*z,.025*z,.01,b[2]||'#fff')}else if(!far)for(const e of[.03,.085])C(k,[bx+e*z+.02,by-.07*z,bx+e*z+.03,by-.02*z],.014,OB)};
 noha(1,1);noha(0,1);
 /* ocásek */
 {const v=(rad?sin(t*(12+rad*6))*(.2+.35*rad):sin(t*2)*.08),A=tr(M?-.62:-.45,M?-.93:-.5);if(M){const u=cl((air?.9:0)+beh*.75+rad*.8-ci*.1,0,1.1),p=[A[0]+.05,A[1]+.02,A[0]-.2-.08*u,A[1]+.04-u*.12+v*.15,A[0]-lerp(.26,.56,u)-v*.12,Math.min(A[1]+lerp(.46,-.22,u)+v*.4,-.06)],m=[A[0]-.12,A[1]+.05-u*.04];C(k,p,.105,OB,1);C(k,[A[0]+.05,A[1]+.02,(A[0]+p[2])/2,(A[1]+p[3])/2,lerp(p[2],p[4],.3),lerp(p[3],p[5],.3)-.0],.15,OB,1);C(k,[A[0]+.05,A[1]+.02,(A[0]+p[2])/2,(A[1]+p[3])/2,lerp(p[2],p[4],.3),lerp(p[3],p[5],.3)],.105,F,1);C(k,p,.06,F,1);void m}else{EO(k,A[0]-.01,A[1]-.02+v*.05,.07,.06,F,-.6+v,.035)}}
 /* trup */
 k.save();k.translate(hx,hy);k.rotate(na);k.translate(-q.px,-q.ky);
 const d=sin(t*(P.jaz?7:2.3))*(P.jaz?.012:.01);
 if(M){const p=[-.68,-.8,-.6,-1.0,-.3,-1.04,.05,-1.06,.36,-1.15,.62,-1.05,.74,-.8,.66,-.52,.42,-.36-d,.12,-.4-d,-.14,-.53-d*.5,-.4,-.61,-.62,-.6];TV(k,p,F);k.save();OBL(k,p);k.clip();E(k,-.05,-.42,.7,.12,S0+'80');/* svaly na rameni a stehně */C(k,[.2,-.98,.12,-.72,.3,-.5],.03,S0+'90',1);C(k,[.52,-1.02,.44,-.8,.5,-.6],.025,S0+'70',1);E(k,-.25,-.99,.45,.05,'#ffffff26');/* bílá náprsenka */TV(k,[.8,-.96,.62,-.84,.55,-.68,.6,-.56,.5,-.44,.62,-.38,.82,-.5],q.b,0);k.restore()}
 else{const p=[-.46,-.44,-.38,-.61,-.1,-.62,.18,-.68,.38,-.66,.46,-.46,.36,-.27,.08,-.22-d,-.2,-.23-d*.5,-.42,-.28];TV(k,p,F,.04);k.save();OBL(k,p);k.clip();E(k,.0,-.2,.42,.08,q.b);E(k,.42,-.36,.12,.16,q.b,.4);E(k,-.12,-.6,.28,.04,'#ffffff30');k.restore()}
 o.pod?.(k);
 /* postroj Meggie podle fotek: tmavá tkanina s růžovými kosočtverci, hnědá podšívka, černá přezka */
 if(M&&!o.bezpostroje){const pr=a=>{const n=a.length>4;C(k,a,.15,OB,n);C(k,a,.12,'#8a5334',n);C(k,a,.085,o.postroj||q.obo,n);const m=n?7:5;for(let i=0;i<m;i++){const u=(i+.5)/m,v=1-u,x=n?v*v*a[0]+2*v*u*a[2]+u*u*a[4]:lerp(a[0],a[2],u),y=n?v*v*a[1]+2*v*u*a[3]+u*u*a[5]:lerp(a[1],a[3],u);k.save();k.translate(x,y);k.rotate(.78);B(k,-.026,-.026,.052,.052,0,'#d8c4b8');B(k,-.017,-.017,.034,.034,0,'#c8606e');k.restore()}};k.save();OBL(k,[-.7,-.8,-.62,-1.02,-.3,-1.075,.05,-1.095,.36,-1.185,.66,-1.08,.775,-.8,.69,-.5,.42,-.33-d,.12,-.375-d,-.14,-.5-d*.5,-.4,-.58,-.64,-.58]);k.clip();pr([-.02,-1.07,.2,-1.12,.42,-1.1]);pr([.0,-1.05,-.1,-.75,.04,-.42]);pr([.42,-1.12,.56,-.86,.72,-.66]);k.restore();k.save();k.translate(-.045,-.72);k.rotate(.05);BO(k,-.06,-.075,.12,.15,.025,'#24232b',.025);C(k,[-.025,-.03,-.025,.03],.018,'#55535f');k.restore()}
 k.restore();
 noha(0,0);noha(1,0);
 /* krk a hlava */
 const kr=tr(M?.46:.3,M?-1.02:-.58);let gx=kr[0]+(M?.3:.17)+si*(M?-.1:-.02),gy=kr[1]-(M?.27:.2),gn=0;
 gx+=beh*.06*z;gy+=beh*.08*z-st*.05*z;gn-=st*.26;
 if(ci){gx=lerp(gx,kr[0]+(M?.42:.24),ci);gy=lerp(gy,(M?-.3:-.25)+sin(t*11)*.018*ci,ci);gn=lerp(gn,(M?.75:.42),ci)}
 if(hr){gx=lerp(gx,kr[0]+(M?.38:.24),.9);gy=lerp(gy,M?-.42:-.3,.9);gn=.4}
 if(P.tah){gx=lerp(gx,kr[0]+.4*z,P.tah);gy=lerp(gy,kr[1]-.05,P.tah);gn=lerp(gn,.08,P.tah)}
 if(le){gx=lerp(gx,kr[0]+(M?.36:.24),le);gy=lerp(gy,lerp(M?-.7:-.44,M?-.27:-.2,spi),le);gn=lerp(gn,spi*.12,le)}
 if(air){gn+=cl(vy*.02,-.18,.16)}if(P.look)gn-=P.look*.28;gy+=dy*.6;if(ok)gn+=sin(t*34+1.2)*.35*ok;
 {const W=M?.44:.29,q1=[kr[0]-.02*z,kr[1]+.06*z,lerp(kr[0],gx,.55)+(ci?.06*z:-.02),lerp(kr[1],gy,.35),gx-.05*z,gy+.04];C(k,q1,W+.08,OB,1);C(k,q1,W,F,1)}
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
 else{/* Meggie, stafordšírský teriér: široká lebka, plné líce, krátký tmavý čenich se šedinami, tmavé flíčky nad očima, růžicová ouška, úsměv od ucha k uchu */
  const zavr=oci||P.jaz>.9,ucho=(x,y,m)=>{k.save();k.translate(x,y);k.scale(m,1);k.rotate(uc*.45);TV(k,[.1,.06,.06,-.09,-.03,-.19,-.16,-.2,-.27,-.12,-.31,.03,-.285,.09,-.24,.06,-.2,-.02,-.14,.0,-.07,.09,.02,.12],q.u,.04);/* tmavý vnitřek pod přehnutou špičkou */TV(k,[.03,.04,-.03,-.07,-.11,-.1,-.19,-.06,-.2,-.02,-.14,-.0,-.07,.07],q.ui,0);C(k,[-.04,-.15,-.16,-.175,-.25,-.09],.02,'#9a6a48',1);k.restore()};
  ucho(.27,-.19,-.78);
  TV(k,[-.31,.08,-.29,-.12,-.17,-.245,.03,-.25,.12,-.235,.24,-.245,.36,-.15,.39,.02,.36,.16,.22,.26,.0,.29,-.22,.24],q.f,.045);
  k.save();OBL(k,[-.31,.08,-.29,-.12,-.17,-.245,.03,-.25,.12,-.235,.24,-.245,.36,-.15,.39,.02,.36,.16,.22,.26,.0,.29,-.22,.24]);k.clip();E(k,.12,-.2,.28,.12,'#a8683a70');for(const z of[1,.75,.5])E(k,-.16,.13,.15*z,.13*z,'#e0b88a30');k.restore();
  /* rýha na čele */C(k,[.155,-.215,.175,-.15,.17,-.09],.02,q.s,1);C(k,[.1,-.2,.125,-.16,.115,-.12],.013,q.s,1);C(k,[.225,-.2,.21,-.16,.22,-.12],.013,q.s,1);
  if(otv){const j=.1*otv+.05;/* otevřená tlama sahá až do líce */TV(k,[-.06,.07,.06,.15,.24,.17,.42,.12,.42,.2+j*.5,.34,.25+j,.18,.27+j,.03,.21+j*.6,-.06,.13],'#2a2023',.03);TV(k,[-.02,.11,.08,.17,.24,.19,.38,.16,.37,.2+j*.4,.3,.22+j*.8,.16,.23+j*.8,.04,.18+j*.5],'#b04a58',0);/* jazyk */if(P.jaz){TV(k,[.15,.2,.25,.17,.35,.18,.385,.3+j,.375,.42+j,.3,.47+j,.22,.42+j,.19,.3+j],'#d9899c',.024,'#8a4a5c');C(k,[.27,.21,.285,.32,.295,.39+j],.013,'#b8647a',1);E(k,.24,.3+j,.018,.05,'#f0b4c0')}else TV(k,[.12,.2,.26,.18,.37,.19,.34,.22+j*.7,.2,.23+j*.7],'#d9899c',0);for(const x of[.1,.4])PG(k,[x-.018,.165,x+.018,.165,x,.205],'#fff6e8')}
  else C(k,[.0,.12,.06,.19,.16,.185],.022,'#2a2023',1);
  /* tváře zvrásněné úsměvem */if(P.jaz)for(let i=0;i<3;i++)C(k,[-.06-i*.03,-.005+i*.035,-.12-i*.02,.05+i*.035,-.1-i*.02,.12+i*.03],.016,'#e6c398',1);
  /* tmavá maska kolem očí a flíčky nad nimi */for(const[x,y,z]of[[.05,-.065,1],[.295,-.07,.8]]){E(k,x,y+.005,.083*z,.052,'#3b2b28d0',-.1);TV(k,[x-.05*z,y-.06,x-.02*z,y-.115,x+.035*z,y-.105,x+.05*z,y-.05],'#3b2b28b0',0)}
  /* čenich */TV(k,[.06,.09,.09,.01,.17,-.05,.27,-.065,.37,-.045,.435,.02,.45,.11,.4,.18,.29,.19,.25,.165,.2,.195,.1,.17],q.m,.038);E(k,.24,-.005,.09,.035,'#5a4c4a90');
  /* šediny na pyscích */for(let i=0;i<13;i++){const u=i/12,x=lerp(.085,.43,u),y=.135+sin(u*PI)*.035-(abs(u-.55)<.08?.02:0)-(u>.85?.03:0);C(k,[x,y,x+(u-.5)*.014,y+.013],.009,i%3?'#8a8080':'#b0a8a6')}
  C(k,[.25,.06,.252,.165],.016,'#1b1415');C(k,[.1,.165,.18,.19,.25,.16,.32,.19,.41,.165],.018,'#1b1415',0);
  /* široký nos se dvěma nozdrami */TV(k,[.17,-.05,.21,-.085,.27,-.09,.335,-.08,.36,-.045,.33,.0,.29,.03,.25,.04,.22,.025,.185,-.0],'#1d1719',.02);for(const x of[.215,.31])E(k,x,-.018,.02,.016,'#000');E(k,.265,-.07,.045,.011,'#8a8488b0');
  /* oči: mandlové, laskavé */for(const[x,y,z]of[[.055,-.062,1],[.29,-.067,.78]]){if(zavr)C(k,[x-.055*z,y-.0,x,y+(P.jaz>.4||P.blaz?-.045:.03),x+.055*z,y+.0],.024,'#150f0e',1);else{TV(k,[x-.056*z,y+.006,x-.015*z,y-.038,x+.04*z,y-.026,x+.056*z,y+.012,x+.01*z,y+.034],'#fffaf2',.02,'#150f0e');E(k,x+.01+(P.look||0)*.008,y-.002,.034*z,.033,q.oko);E(k,x+.012,y-.002,.018*z,.021,'#120a08');E(k,x+.022,y-.015,.011,.012,'#fff')}}
  ucho(-.13,-.16,1);
  if(P.nese)MICEK(k,.3,.2,.13)}
 o.naHlavu?.(k,t)}
const MICEK=(k,x,y,r=.17,n=0)=>{k.save();k.translate(x,y);k.rotate(n);EO(k,0,0,r,r,'#d4e44a',0,.03);k.beginPath();k.arc(-r*1.15,0,r*.95,-.85,.85);k.lineWidth=r*.16;k.strokeStyle='#fffef0';k.stroke();k.beginPath();k.arc(r*1.15,0,r*.95,PI-.85,PI+.85);k.stroke();k.restore()};
