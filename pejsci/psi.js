/* DŽEJNA A MEGGIE: kreslicí pomůcky a obě psí hrdinky. Všechno je kreslené v jednotkách, tlapky v bodě y = 0, hlava doprava. */
const PI=Math.PI,sin=Math.sin,cos=Math.cos,abs=Math.abs,cl=(v,a,b)=>Math.max(a,Math.min(b,v)),lerp=(a,b,t)=>a+(b-a)*t,hl=(a,b,x)=>{const u=cl((x-a)/(b-a),0,1);return u*u*(3-2*u)},rnd=n=>{const s=sin(n*127.1)*43758.5453;return s-Math.floor(s)},SEQ=(n,f)=>Array.from({length:n},(_,i)=>f?f(i):i);
let T=0;const OB='#3b2618';
/* měkké světlo: v krajině mají věci obrys v tmavším odstínu své barvy a jemný přechod, postavy si nechávají tmavou linku */
let JEM=0;const TMc={},HEX=f=>typeof f=='string'&&f[0]=='#'?(f.length<6?[1,2,3].map(i=>parseInt(f[i]+f[i],16)):[1,3,5].map(i=>parseInt(f.slice(i,i+2),16))):null,MIX=(a,b,q)=>{const x=HEX(a),y=HEX(b);return x&&y?'#'+x.map((v,i)=>Math.round(v+(y[i]-v)*q).toString(16).padStart(2,'0')).join(''):a},TMO=f=>TMc[f]||(TMc[f]=HEX(f)?MIX(f,'#2a1430',.62):OB),SVE={},SVET2=f=>SVE[f]||(SVE[f]=[MIX(f,'#fff4d8',.2),f,MIX(f,'#3a1c40',.2)]),
OBO=(o,f)=>JEM&&o===OB?TMO(f):o,PLN=(k,f,y,h)=>JEM&&h>.34&&typeof f=='string'&&f.length==7?GR(k,0,y,0,y+h,...SVET2(f)):f;
const E=(k,x,y,a,b,f,r=0)=>{k.beginPath();k.ellipse(x,y,Math.max(0,a),Math.max(0,b),r,0,7);k.fillStyle=f;k.fill()},
B=(k,x,y,w,h,r,f)=>{k.beginPath();r?k.roundRect(x,y,w,h,r):k.rect(x,y,w,h);k.fillStyle=f;k.fill()},
/* čára; s=1 zakulacená přes dvojice [řídicí bod, bod] */
C=(k,p,w,f,s)=>{k.beginPath();k.moveTo(p[0],p[1]);if(s)for(let i=2;i<p.length;i+=4)k.quadraticCurveTo(p[i],p[i+1],p[i+2],p[i+3]);else for(let i=2;i<p.length;i+=2)k.lineTo(p[i],p[i+1]);k.lineWidth=w;k.strokeStyle=f;k.lineCap=k.lineJoin='round';k.stroke()},
PG=(k,p,f)=>{k.beginPath();k.moveTo(p[0],p[1]);for(let i=2;i<p.length;i+=2)k.lineTo(p[i],p[i+1]);k.closePath();k.fillStyle=f;k.fill()},
/* hladký uzavřený tvar přes body */
OBL=(k,p)=>{const n=p.length/2,g=i=>[p[((i+n)%n)*2],p[((i+n)%n)*2+1]];k.beginPath();const a=g(0);k.moveTo(a[0],a[1]);for(let i=0;i<n;i++){const p0=g(i-1),p1=g(i),p2=g(i+1),p3=g(i+2);k.bezierCurveTo(p1[0]+(p2[0]-p0[0])/6,p1[1]+(p2[1]-p0[1])/6,p2[0]-(p3[0]-p1[0])/6,p2[1]-(p3[1]-p1[1])/6,p2[0],p2[1])}k.closePath()},
TV=(k,p,f,w=.045,o=OB)=>{OBL(k,p);if(w){k.lineWidth=JEM?w*.8:w;k.strokeStyle=OBO(o,f);k.lineJoin='round';k.stroke()}if(JEM&&w){let a=9,b=-9;for(let i=1;i<p.length;i+=2){if(p[i]<a)a=p[i];if(p[i]>b)b=p[i]}k.fillStyle=PLN(k,f,a,b-a)}else k.fillStyle=f;k.fill()},
EO=(k,x,y,a,b,f,r=0,w=.045,o=OB)=>{k.beginPath();k.ellipse(x,y,a,b,r,0,7);k.lineWidth=JEM?w*.8:w;k.strokeStyle=OBO(o,f);k.stroke();k.fillStyle=PLN(k,f,y-b,b*2);k.fill()},
BO=(k,x,y,w,h,r,f,l=.05,o=OB)=>{k.beginPath();k.roundRect(x,y,w,h,r);k.lineWidth=JEM?l*.8:l;k.strokeStyle=OBO(o,f);k.lineJoin='round';k.stroke();k.fillStyle=PLN(k,f,y,h);k.fill()},
PO=(k,p,f,l=.05,o=OB)=>{k.beginPath();k.moveTo(p[0],p[1]);for(let i=2;i<p.length;i+=2)k.lineTo(p[i],p[i+1]);k.closePath();k.lineWidth=JEM?l*.8:l;k.strokeStyle=OBO(o,f);k.lineJoin='round';k.stroke();if(JEM){let a=9,b=-9;for(let i=1;i<p.length;i+=2){if(p[i]<a)a=p[i];if(p[i]>b)b=p[i]}k.fillStyle=PLN(k,f,a,b-a)}else k.fillStyle=f;k.fill()},
GR=(k,x,y,X,Y,...s)=>{const q=k.createLinearGradient(x,y,X,Y);s.forEach((v,i)=>q.addColorStop(i/(s.length-1),v));return q},
TX=(k,s,x,y,z,f='#3b2618',a='center')=>{k.fillStyle=f;k.font=`700 ${z}px "Baloo 2",Nunito,sans-serif`;k.textAlign=a;k.fillText(s,x,y)};
/* krok jedné tlapky: p fáze, D jak dlouho stojí, L délka došlapu, H zdvih */
const KROK=(p,D,L,H)=>{p=((p%1)+1)%1;if(p<D)return[L*(.5-p/D),0];const u=(p-D)/(1-D);return[L*(-.5+u*u*(3-2*u)),-H*sin(PI*u**.8)]};
/* kloub mezi body a b s délkami l1 l2, s určuje, na kterou stranu se ohne */
const KL=(ax,ay,bx,by,l1,l2,s)=>{const dx=bx-ax,dy=by-ay,d=cl(Math.hypot(dx,dy),.01,l1+l2-.002),a=Math.acos(cl((l1*l1+d*d-l2*l2)/(2*l1*d),-1,1)),n=Math.atan2(dy,dx)+s*a;return[ax+cos(n)*l1,ay+sin(n)*l1]};
const PSI={
D:{jm:'Džejna',w:.8,h:.8,rych:4.5,skok:1.16,vaha:1,f:'#dcbe93',s:'#bd9c70',b:'#f4e8d2',m:'#3a2f31',u:'#8d7467',ui:'#c98f93',oko:'#4a2c1c',obo:'#e26a98',zn:'#3aa7b0',
 ky:-.42,rx:.23,px:-.27,nh:.36,no:.115,ck:2,L:[.3,.44],D:[.6,.42]},
M:{jm:'Meggie',w:1.1,h:1.2,rych:5.5,skok:2.12,vaha:3,f:'#bd8650',s:'#966339',b:'#fbf4ea',m:'#38343a',u:'#5b3b28',ui:'#33211f',oko:'#3d2416',obo:'#2b2a36',zn:'#e88a6a',
 ky:-.86,rx:.4,px:-.46,nh:.74,no:.2,ck:1.2,L:[.5,.84],D:[.6,.36]}};
/* o kolik kroků posunout fázi na jednotku dráhy, aby tlapky neklouzaly */
const cyk=(w,sp)=>{const q=PSI[w],r=hl(q.rych*.55,q.rych*.95,sp);return lerp(q.D[0],q.D[1],r)/lerp(q.L[0],q.L[1],r)};
/* pose: sp rychlost, ph fáze kroku, gr stojí na zemi, vy, cich 0..1 čumák u země, stek 0..1, sed 0..1, leh 0..1, spi 0..1, hrab fáze nebo 0, okl 0..1 oklepání, nese míček, mok 0..1, tah 0..1 táhne/tlačí, rad 0..1 vrtí ocasem, look -1..1 */
function pes(k,w,P,o){const j=JEM;JEM=0;pes0(k,w,P,o);JEM=j}
function pes0(k,w,P={},o={}){const q=PSI[w],t=o.t??T,M=w=='M',sp=P.gr===false?0:P.sp||0,beh=hl(q.rych*.55,q.rych*.95,sp),jde=cl(sp/.8,0,1),D=lerp(q.D[0],q.D[1],beh),L=lerp(q.L[0],q.L[1],beh)*jde,ph=P.ph||0,air=P.gr===false,vy=P.vy||0,si=P.sed||0,le=Math.max(P.leh||0,P.spi||0),spi=P.spi||0,ci=P.cich||0,hr=P.hrab||0,st=P.stek||0,ok=P.okl||0,z=M?1:.62,rad=P.rad||0,dy=sin(t*2.3)*.012*z*(1-jde);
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
  /* tlapka: Meggie má bílé špičky, Džejna světlé */EO(k,bx+.045*z,by-.045*z,.1*z+.02,.055*z+.012,far?q.t1||(M?'#8f6038':'#c8aa80'):q.t2||(M?'#c69060':'#ead3ae'),0,.035);if(0){k.save();k.beginPath();k.ellipse(bx+.045*z,by-.045*z,.12,.067,0,0,7);k.clip();E(k,bx+.13,by-.03,.055,.07,far?'#d8ccbb':q.b);k.restore()}if(o.boty){const b=typeof o.boty=='function'?o.boty(t):o.boty;BO(k,bx-.07*z,by-.23*z,.15*z+.01,.17*z,.03,far?b[1]:b[0],.035);EO(k,bx+.045*z,by-.05*z,.12*z+.02,.06*z+.014,far?b[1]:b[0],0,.035);B(k,bx-.06*z,by-.018*z-.004,.24*z,.025*z,.01,b[2]||'#fff')}else if(!far)for(const e of[.03,.085])C(k,[bx+e*z+.02,by-.07*z,bx+e*z+.03,by-.02*z],.014,OB)};
 noha(1,1);noha(0,1);
 /* ocásek */
 {const v=(rad?sin(t*(12+rad*6))*(.2+.35*rad):sin(t*2)*.08),A=tr(M?-.62:-.45,M?-.93:-.5);if(M){const u=cl((air?.9:0)+beh*.75+rad*.8-ci*.1,0,1.1),p=[A[0]+.05,A[1]+.02,A[0]-.2-.08*u,A[1]+.04-u*.12+v*.15,A[0]-lerp(.26,.56,u)-v*.12,Math.min(A[1]+lerp(.46,-.22,u)+v*.4,-.06)],m=[A[0]-.12,A[1]+.05-u*.04];C(k,p,.105,OB,1);C(k,[A[0]+.05,A[1]+.02,(A[0]+p[2])/2,(A[1]+p[3])/2,lerp(p[2],p[4],.3),lerp(p[3],p[5],.3)-.0],.15,OB,1);C(k,[A[0]+.05,A[1]+.02,(A[0]+p[2])/2,(A[1]+p[3])/2,lerp(p[2],p[4],.3),lerp(p[3],p[5],.3)],.105,F,1);C(k,p,.06,F,1);void m}else{EO(k,A[0]-.01,A[1]-.02+v*.05,.07,.06,F,-.6+v,.035)}}
 /* trup */
 k.save();k.translate(hx,hy);k.rotate(na);k.translate(-q.px,-q.ky);
 const d=sin(t*(P.jaz?7:2.3))*(P.jaz?.012:.01);
 if(M){const p=[-.68,-.8,-.6,-1.0,-.3,-1.04,.05,-1.06,.36,-1.15,.62,-1.05,.74,-.8,.66,-.52,.42,-.36-d,.12,-.4-d,-.14,-.53-d*.5,-.4,-.61,-.62,-.6];TV(k,p,F);k.save();OBL(k,p);k.clip();E(k,-.05,-.42,.7,.12,S0+'80');/* svaly na rameni a stehně */C(k,[.2,-.98,.12,-.72,.3,-.5],.03,S0+'90',1);C(k,[.52,-1.02,.44,-.8,.5,-.6],.025,S0+'70',1);E(k,-.25,-.99,.45,.05,'#ffffff26');/* bílá náprsenka */TV(k,[.82,-1.02,.63,-.92,.52,-.72,.57,-.6,.44,-.47,.5,-.36,.84,-.4],q.b,0);k.restore()}
 else{const p=[-.46,-.44,-.38,-.61,-.1,-.62,.18,-.68,.38,-.66,.46,-.46,.36,-.27,.08,-.22-d,-.2,-.23-d*.5,-.42,-.28];TV(k,p,F,.04);k.save();OBL(k,p);k.clip();E(k,.0,-.2,.42,.08,q.b);E(k,.42,-.36,.12,.16,q.b,.4);E(k,-.12,-.6,.28,.04,'#ffffff30');k.restore()}
 o.pod?.(k);
 /* kšíry: látka se vzorem, podšívka a přezka. [látka, vzor, střed vzoru, podšívka] */
 let predK=null;if(o.ksiry){const K=o.ksiry,z=M?1:.74,pr=(a,n)=>{C(k,a,.15*z,OB,1);C(k,a,.12*z,K[3],1);C(k,a,.086*z,K[0],1);for(let i=0;i<n;i++){const u=(i+.5)/n,v=1-u,x=v*v*a[0]+2*v*u*a[2]+u*u*a[4],y=v*v*a[1]+2*v*u*a[3]+u*u*a[5];k.save();k.translate(x,y);k.rotate(Math.atan2(2*v*(a[3]-a[1])+2*u*(a[5]-a[3]),2*v*(a[2]-a[0])+2*u*(a[4]-a[2]))+.785);B(k,-.029*z,-.029*z,.058*z,.058*z,0,K[1]);B(k,-.018*z,-.018*z,.036*z,.036*z,0,K[2]);k.restore()}};
  const OB1=M?[-.7,-.8,-.62,-1.02,-.3,-1.075,.05,-1.095,.36,-1.185,.66,-1.08,.775,-.8,.69,-.5,.42,-.33-d,.12,-.375-d,-.14,-.5-d*.5,-.4,-.58,-.64,-.58]:[-.48,-.44,-.4,-.63,-.1,-.645,.18,-.705,.4,-.685,.49,-.46,.38,-.25,.08,-.2-d,-.2,-.21-d*.5,-.44,-.27];k.save();OBL(k,OB1);k.clip();
  if(M){pr([-.02,-1.07,.2,-1.12,.42,-1.1],7);pr([.0,-1.05,-.1,-.75,.04,-.42],7);predK=()=>pr([.02,-1.12,.24,-.66,.78,-.6],8)}else{pr([-.06,-.65,.08,-.69,.24,-.69],5);pr([-.05,-.66,-.1,-.44,-.02,-.2],6);predK=()=>pr([.02,-.7,.14,-.4,.5,-.34],7)}k.restore();const p0=predK;predK=()=>{k.save();k.translate(hx,hy);k.rotate(na);k.translate(-q.px,-q.ky);OBL(k,OB1);k.clip();p0();k.restore()};
  k.save();k.translate(M?-.045:-.072,M?-.72:-.42);k.scale(z,z);BO(k,-.06,-.075,.12,.15,.025,'#24232b',.025);C(k,[-.025,-.03,-.025,.03],.018,'#6a6874');k.restore()}
 o.nazad?.(k);
 k.restore();
 noha(0,0);noha(1,0);
 /* krk a hlava */
 const kr=tr(M?.46:.3,M?-1.02:-.58);let gx=kr[0]+(M?.33:.19)+si*(M?-.1:-.02),gy=kr[1]-(M?.3:.255),gn=0;
 gx+=beh*.06*z;gy+=beh*.08*z-st*.05*z;gn-=st*.26;
 if(ci){gx=lerp(gx,kr[0]+(M?.42:.24),ci);gy=lerp(gy,(M?-.3:-.25)+sin(t*11)*.018*ci,ci);gn=lerp(gn,(M?.75:.42),ci)}
 if(hr){gx=lerp(gx,kr[0]+(M?.38:.24),.9);gy=lerp(gy,M?-.42:-.3,.9);gn=.4}
 if(P.tah){gx=lerp(gx,kr[0]+.4*z,P.tah);gy=lerp(gy,kr[1]-.05,P.tah);gn=lerp(gn,.08,P.tah)}
 if(le){gx=lerp(gx,kr[0]+(M?.36:.24),le);gy=lerp(gy,lerp(M?-.7:-.44,M?-.27:-.2,spi),le);gn=lerp(gn,spi*.12,le)}
 if(air){gn+=cl(vy*.02,-.18,.16)}if(P.look)gn-=P.look*.28;gy+=dy*.6;if(ok)gn+=sin(t*34+1.2)*.35*ok;
 {const W=M?.5:.29,q1=[kr[0]-.02*z,kr[1]+.06*z,lerp(kr[0],gx,.55)+(ci?.06*z:-.02),lerp(kr[1],gy,.35),gx-.05*z,gy+.04];C(k,q1,W+.08,OB,1);C(k,q1,W,F,1)}
 /* zakryje šev mezi krkem a trupem, ale jen uvnitř těla */
 {k.save();k.translate(hx,hy);k.rotate(na);k.translate(-q.px,-q.ky);OBL(k,M?[-.6,-.8,-.52,-.98,-.25,-1.02,.05,-1.04,.34,-1.12,.6,-1.03,.715,-.8,.64,-.53,.41,-.38,.12,-.42,-.14,-.55,-.4,-.62]:[-.4,-.44,-.34,-.585,-.1,-.6,.18,-.655,.36,-.635,.435,-.46,.34,-.29,.08,-.24,-.2,-.25,-.38,-.3]);k.clip();const Z=M?.31:.21;E(k,q.rx+(M?.02:.03),q.ky-(M?.06:.07),Z,Z,F);if(M)TV(k,[.82,-1.0,.68,-.9,.56,-.74,.6,-.6,.48,-.47,.54,-.36,.84,-.4],q.b,0);k.restore();predK?.()}
 /* obojek: široký, nízko na krku, aby byl vidět pod hlavou */
 if(o.obojek){const a=M?.2:.1,X=lerp(kr[0],gx,a)+(M?.04:.035),Y=lerp(kr[1],gy,a)+(M?.02:.0),n=Math.atan2(gy-kr[1],gx-kr[0])+PI/2,W=M?.285:.2,h=M?.105:.092,f=o.obojek;k.save();k.translate(X,Y);k.rotate(n*(ci||hr?.75:.9));const L=[-W,-.03,0,h*.75,W,.01];C(k,L,h+.05,OB,1);C(k,L,h,f,1);C(k,[-W,-.03-h*.3,0,h*.45,W,.01-h*.3],.014,'#ffffff90',1);for(let i=0;i<5;i++){const u=(i+.6)/5.4,v=1-u;EO(k,-v*v*W+u*u*W,-.03*v*v+1.5*v*u*h+.01*u*u+.006,.016,.016,'#ffe9a0',0,.008)}if(!o.bezznamky){const x=M?.1:.07,y=h*.75+.05;k.beginPath();k.arc(x,y-.01,.022,0,7);k.lineWidth=.014;k.strokeStyle='#8a8a94';k.stroke();EO(k,x,y+.055,.055,.055,q.zn,0,.024);TLAP(k,x,y+.052,.028,'#fff')}k.restore()}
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
 else{/* Meggie: tvary jsou obkreslené z její fotky (souřadnice v bodech fotky, jen zrcadlově) */
  const F=q.f,zavr=oci||P.jaz>.9,rot=(x,y,n,f)=>{const[a,b]=FT([x,y]);k.save();k.translate(a,b);k.rotate(n);k.translate(-a,-b);f();k.restore()};
  /* ouška: široce posazená, stojí do strany a překlápí se jen špička */
  rot(230,150,-uc*.3,()=>{TV(k,MG.uD,'#4a3022',.036);TV(k,MG.uDi,q.ui,0);C(k,MG.uDh,.028,q.u,1)});
  /* lebka a líce */const J=otv?MG.lebO:MG.leb;TV(k,J,F,.042);k.save();OBL(k,J);k.clip();for(const[x,y,a,b,f]of[[400,170,230,95,'#9a5c3448'],[400,140,170,60,'#9a5c3440'],[610,420,120,110,'#e2b98030'],[600,440,85,75,'#e2b98038'],[690,330,60,150,'#8a583430']]){const[X,Y]=FT([x,y]);E(k,X,Y,a/800,b/800,f)}k.restore();
  /* rýha a vrásky na čele */C(k,MG.ryha,.02,'#7a4a2e',1);C(k,MG.vr1,.012,'#8a5634',1);C(k,MG.vr2,.012,'#8a5634',1);
  /* tmavé stíny kolem očí, k obočí se táhnou nahoru */TV(k,MG.okB,'#3a2a26d8',0);TV(k,MG.okD,'#3a2a26d8',0);TV(k,MG.obB,'#3a2a2690',0);
  if(otv){const j=cl(.35+otv*.9,0,1),m=MG.tlama.map((v,i)=>i%2?.27+(v-.27)*j:v);TV(k,m,'#241b20',.03);TV(k,MG.pysk.map((v,i)=>i%2?.25+(v-.25)*j:v),'#a8505c',0);const zu=FT([432,610]);PG(k,[zu[0]-.02,.27+(zu[1]-.3)*j,zu[0]+.02,.27+(zu[1]-.3)*j,zu[0],.33+(zu[1]-.3)*j],'#f4ead4');
   if(P.jaz){const v=sin(t*7)*.012,g=MG.jazyk.map((q,i)=>i%2?.27+(q-.27)*(.55+.4*j)+v*(q>.4?1:0):q);TV(k,g,'#c98a9c',.024,'#74485a');C(k,[...FT([315,600]),...FT([240,760]),...FT([215,860])].map((q,i)=>i%2?.27+(q-.27)*(.55+.4*j):q),.014,'#a8647a',1);const h=FT([150,800]);E(k,h[0],.27+(h[1]-.27)*(.55+.4*j),.03,.07,'#e4b0be90',.3)}else TV(k,[...FT([240,575]),...FT([420,570]),...FT([400,660]),...FT([300,700]),...FT([215,650])].map((q,i)=>i%2?.27+(q-.27)*j:q),'#c98a9c',.016,'#74485a')}
  /* svraštělé líce při úsměvu */if(otv&&P.jaz)for(const a of MG.lic)C(k,a,.015,'#e8c690',1);
  /* tmavý čenich, který se u očí ztrácí do srsti */TV(k,MG.cenS,'#38343a55',0);TV(k,MG.cen,q.m,.034);k.save();OBL(k,MG.cen);k.clip();const c1=FT([330,470]);E(k,c1[0],c1[1],.16,.07,'#5a5358a0',.25);/* šediny */for(let i=0;i<46;i++){const u=rnd(i),x=130+u*400,y=(u<.35?470+rnd(i+9)*60:480+rnd(i+9)*70-Math.max(0,x-430)*.35),[X,Y]=FT([x,y]);C(k,[X,Y,X+(u-.5)*.02,Y+.016],.007,i%3?'#8e8a8e':'#b9b5b6')}k.restore();
  C(k,MG.ret,.02,'#17121499',1);if(!otv)C(k,MG.usta,.02,'#171214',1);
  /* nos */TV(k,MG.nos,'#19171b',.02);for(const[x,y,a,b]of[[142,405,20,16],[236,402,25,19]]){const[X,Y]=FT([x,y]);E(k,X,Y,a/800,b/800,'#000')}{const[X,Y]=FT([195,350]);E(k,X,Y,.055,.016,'#77747e90',.12)}C(k,[...FT([187,432]),...FT([183,530])],.014,'#0f0c0e');
  /* oči: úzké, mandlové, tmavě hnědé */for(const[x,y,z]of[[448,284,1],[181,276,.84]]){const[X,Y]=FT([x,y]);if(zavr)C(k,[X-.062*z,Y+.012,X,Y-(P.jaz>.4||P.blaz?.03:-.022),X+.062*z,Y+.012],.024,'#120c0c',1);else{TV(k,[X-.066*z,Y+.012,X-.025*z,Y-.03,X+.03*z,Y-.03,X+.064*z,Y+.008,X+.02*z,Y+.03,X-.03*z,Y+.03],'#f4e8da',.022,'#120c0c');E(k,X+.012+(P.look||0)*.008,Y-.001,.037*z,.031,'#5a3520');E(k,X+.014,Y-.001,.02*z,.021,'#0d0808');E(k,X+.024,Y-.013,.011,.011,'#fff');C(k,[X-.066*z,Y+.006,X-.02*z,Y-.043,X+.03*z,Y-.035,X+.05*z,Y-.026,X+.066*z,Y+.004],.02,'#120c0c',0)}}
  /* pár bílých vousků */for(const a of MG.vous)C(k,a,.007,'#e8e0d8',1);
  rot(650,190,uc*.35,()=>{TV(k,MG.uB,'#4a3022',.038);TV(k,MG.uBi,q.ui,0);C(k,MG.uBh,.032,q.u,1);C(k,MG.uBs,.022,OB,1)});
  if(P.nese)MICEK(k,.24,.3,.13)}
 o.naHlavu?.(k,t)}
/* body z fotky Meggie (hlava zleva zepředu) převedené na jednotky hlavy, zrcadlově, aby se dívala doprava */
const FT=a=>a.map((v,i)=>i%2?(v-330)/800:(430-v)/800),MG={
uD:FT([290,104,250,76,200,50,140,62,78,118,42,188,44,244,72,246,98,212,108,236,132,266,168,225,225,160]),uDi:FT([235,120,195,88,145,98,100,150,82,196,106,206,128,248,165,205]),uDh:FT([262,92,200,58,150,72,100,110,62,190]),
uB:FT([535,104,580,72,645,58,712,72,772,122,820,184,838,248,816,254,794,204,780,246,722,290,690,262,640,205,585,150]),uBi:FT([600,130,650,95,710,108,756,158,776,210,762,238,720,268,690,235,640,185]),uBh:FT([568,96,650,72,714,92,775,130,812,205]),uBs:FT([794,204,786,180,768,160]),
leb:FT([545,106,470,112,400,122,330,112,280,100,205,155,146,235,126,300,118,390,104,470,118,545,230,582,360,602,480,600,590,570,670,480,712,370,716,285,650,200]),
lebO:FT([545,106,470,112,400,122,330,112,280,100,205,155,146,235,126,300,118,390,104,470,118,540,260,560,420,620,520,670,610,600,676,490,712,370,716,285,650,200]),
ryha:FT([372,142,352,180,350,205]),vr1:FT([318,190,330,225,345,262]),vr2:FT([392,200,372,232,366,268]),
okB:FT([330,312,356,262,398,232,450,240,505,266,552,300,490,312,430,322,372,344]),obB:FT([362,262,376,214,412,196,440,222,430,250]),okD:FT([124,300,140,258,176,240,196,204,232,206,248,246,240,292,206,308,156,326,126,330]),
cen:FT([262,328,200,326,146,350,114,390,98,455,106,515,152,552,215,540,270,540,330,560,420,556,490,528,556,492,606,484,570,458,500,462,420,446,352,408,312,358]),cenS:FT([272,300,205,310,140,335,108,380,92,455,104,520,152,556,330,566,430,560,560,500,626,486,590,440,500,440,430,415,372,372,330,325]),
nos:FT([200,326,150,344,118,378,118,412,140,430,186,434,232,434,262,416,282,380,262,342]),ret:FT([152,552,230,524,300,552,360,566,420,556,500,528,610,486]),usta:FT([120,540,190,590,300,572,420,590,520,560,600,486,622,470,632,452]),
tlama:FT([150,548,230,534,350,560,420,552,500,512,560,494,614,516,606,588,524,684,440,768,372,822,300,800,184,690,164,612]),pysk:FT([534,536,582,512,592,560,520,642,440,692,392,694,470,604]),
jazyk:FT([232,560,330,560,424,566,384,640,358,690,346,830,310,912,246,984,176,968,108,900,90,836,112,776,172,700,206,626]),
lic:[FT([540,384,600,376,656,440]),FT([512,412,580,404,642,474]),FT([572,356,640,372,678,430])],vous:[FT([418,456,470,470,515,535]),FT([425,470,470,500,505,550]),FT([660,500,690,530,712,568])]};
const MICEK=(k,x,y,r=.17,n=0)=>{k.save();k.translate(x,y);k.rotate(n);EO(k,0,0,r,r,'#d4e44a',0,.03);k.beginPath();k.arc(-r*1.15,0,r*.95,-.85,.85);k.lineWidth=r*.16;k.strokeStyle='#fffef0';k.stroke();k.beginPath();k.arc(r*1.15,0,r*.95,PI-.85,PI+.85);k.stroke();k.restore()};
