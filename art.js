/* Kreslicí pomůcky, kocour, rekvizity */
const PI=Math.PI,sin=Math.sin,cos=Math.cos,cl=(v,a,b)=>Math.max(a,Math.min(b,v)),lerp=(a,b,t)=>a+(b-a)*t,calm=matchMedia('(prefers-reduced-motion:reduce)').matches;let T=0;
const E=(k,x,y,a,b,f,r=0)=>{k.beginPath();k.ellipse(x,y,Math.max(0,a),Math.max(0,b),r,0,7);k.fillStyle=f;k.fill()},B=(k,x,y,w,h,r,f)=>{k.beginPath();r?k.roundRect(x,y,w,h,r):k.rect(x,y,w,h);k.fillStyle=f;k.fill()},N=(k,p,w,f,cu)=>{k.beginPath();k.moveTo(p[0],p[1]);if(cu)for(let i=2;i<p.length;i+=4)k.quadraticCurveTo(p[i],p[i+1],p[i+2],p[i+3]);else for(let i=2;i<p.length;i+=2)k.lineTo(p[i],p[i+1]);k.lineWidth=w;k.strokeStyle=f;k.lineCap=k.lineJoin='round';k.stroke()},LG=(k,x,y,X,Y,...s)=>{const q=k.createLinearGradient(x,y,X,Y);s.forEach((v,i)=>q.addColorStop(i/(s.length-1),v));return q};
const PG=(k,p,f)=>{k.beginPath();k.moveTo(p[0],p[1]);for(let i=2;i<p.length;i+=2)k.lineTo(p[i],p[i+1]);k.closePath();k.fillStyle=f;k.fill()};
const rnd=n=>{const s=sin(n*127.1)*43758.5453;return s-Math.floor(s)};
const FUR={zrzava:{a:'#ffa84f',b:'#ee7a22',d:'#c4530f',o:'#4a1f0a',c:'#fff3df',e:'#58b368'},seda:{a:'#a9b0c4',b:'#7b829b',d:'#525873',o:'#23263a',c:'#f3f5fb',e:'#e8b23a'},cerna:{a:'#4d4763',b:'#2f2a44',d:'#1d1930',o:'#0c0918',c:'#fbf4ea',e:'#ffd23f'},snehova:{a:'#ffffff',b:'#dfe3f2',d:'#c3b6d4',o:'#4d4463',c:'#ffffff',e:'#4aa8ff'},kakaova:{a:'#a86f4c',b:'#7d4a2e',d:'#54301d',o:'#28130a',c:'#f6e2c4',e:'#7fd0ff'},piskova:{a:'#ffe0a8',b:'#efbf78',d:'#c98f4a',o:'#5a3818',c:'#fffaf0',e:'#4fae5c'},hvezdna:{a:'#6f63d9',b:'#3f3597',d:'#ffd23f',o:'#15103a',c:'#d9d2ff',e:'#ffd23f'},ruzova:{a:'#ffc4d8',b:'#f493b7',d:'#d3638f',o:'#5e1f3c',c:'#fff4f8',e:'#7b6cf0'}};
function drawCat(k,a,o={}){const we=o.wear||{},F=FUR[we.fur]||FUR.zrzava,nk=we.neck,hd=we.head,fc=we.face,t=T,run=cl((a.sp-2.7)/2.6,0,1),walk=cl(a.sp/1.2,0,1),air=!a.gr,up=air?cl(-a.vy/9,-1,1):0,win=o.sleep;
 const sit=win?1:a.idle>3.5?cl((a.idle-3.5)*3,0,1):0,str=!win&&a.idle>10&&(a.idle%9)<2?sin((a.idle%9)/2*PI):0,sw=a.sw?sin((1-a.sw/.32)*PI):0,mw=a.mw?sin((1-a.mw/.6)*PI):0,br=sin(t*2.2)*.012*(1-walk),bob=walk*sin(a.ph*4*PI)*.018*(1+run),sq=a.sq*.16;
 const stL=.42+.3*cl(a.sp/5,0,1),lift=.1+.09*run;
 k.save();k.scale(a.d*1.15,1.15);k.scale(1+sq*.7,1-sq);k.translate(-.1,0);if(air)k.rotate(-up*.28),k.translate(up*.1,up*.02);
 const Hx=-.3+sit*.1,Hy=-.44+sit*.2+bob-str*.12,Sx=.2-sit*.08+(a.push?.03:0),Sy=-.46-sit*.12-bob+br+str*.2,hx=Sx+.24+a.sp*.012-(a.push?.05:0)+sw*.04,hy=Sy-.3+bob*.6+(a.push?.08:0)+(air?up*-.02:0)-mw*.05+(win?.2:0)+run*.06;
 const foot=(p,b)=>{p=((p%1)+1)%1;if(p<.6)return[b+stL*(.5-p/.6)*walk,0];const u=(p-.6)/.4;return[b+stL*(-.5+u*u*(3-2*u))*walk,-lift*sin(PI*u)*walk]};
 const off=run>.5?[0,.45,.12,.57]:[0,.25,.5,.75];// zadní blízká, přední blízká, zadní vzdálená, přední vzdálená
 const leg=(i)=>{const back=i%2==0,far=i>1,bx=back?Hx+.02+(far?.09:0):Sx+.02+(far?.09:0),by=(back?Hy:Sy)+.08;let f=foot(a.ph+off[i],bx+(back?-.02:.02));
  if(air){f=back?[bx-.2*up-.05,-.02-.12*(1-Math.abs(up))+(up>0?.06:0)]:[bx+.16+.08*up,-.1-.12*up]}
  if(sit&&back)f=[bx+.12,0];if(str&&!back)f=[bx+.22*str,0];if(!back&&!far&&sw)f=[bx+.42*sw,lerp(0,-.5,sw)];if(a.push&&!back&&o.grab)f=[bx+.2,-.42+(far?.06:0)];
  return{back,far,bx,by,f}};
 const all=[2,3,0,1].map(leg),n=26,ts=[];let tx=Hx-.16,ty=Hy-.06,th=PI+.5-run*.35-sit*1.15+(air?-up*.5:0);const am=.05+walk*.1+run*.03,w=2.2+walk*5;for(let i=0;i<=n;i++){ts.push([tx,ty,.062+.035*sin(i/n*PI)-.02*i/n]);th+=(sit?.045:.058-.038*run)+(calm?.0:sin(t*w-i*.24)*am*.4*(.4+i/n));tx+=cos(th)*.036;ty+=sin(th)*.036;if(sit||!air)ty=Math.min(ty,-.06)}
 const pass=(e,L)=>{const C=q=>L?F.o:q;
  ts.forEach(([x,y,r],i)=>E(k,x,y,r+e,r+e,C(we.tail=='ocduha'?RB[(i/4.4)|0]:F.tail||(i>21?F.c:i%7>4?(F.ds?F.ds[(i/7)|0]:F.d):F.b))));
  const drawL=l=>{const{back,far,bx,by,f}=l,kx=back?lerp(bx,f[0],.5)-.09:lerp(bx,f[0],.5)+.0-(f[1]<-.02?-.07:.03),ky=(by+f[1])/2-.01,col=C(F.leg||(far?F.ds?'#d9d2ee':F.d:F.b));if(back)E(k,bx,by+.02,.15+e,.17+e,col,-.2);N(k,[bx,by,kx,ky,f[0],f[1]-.055],.125+e*2,col,1);E(k,f[0]+.03,f[1]-.045,.088+e,.05+e,C(F.leg||(far?'#e9d6bd':F.c)));if(!L&&we.paws)sock(k,we.paws,l,kx,ky)};
  all.filter(l=>l.far).forEach(drawL);
  const gr=L?F.o:LG(k,0,-.75,0,-.12,F.a,F.b);for(let i=0;i<=12;i++){const u=i/12,x=lerp(Hx,Sx,u),y=lerp(Hy,Sy,u)-sin(u*PI)*(.01+(a.idle>0?.0:.02)-str*.06),r=.215-.03*sin(u*PI);E(k,x,y,r+e,r+e,gr)}
  if(!L){for(let i=0;i<=6;i++){const u=i/6;E(k,lerp(Hx+.08,Sx+.08,u),lerp(Hy,Sy,u)+.13,.1,.06,F.c)}
   for(let i=0;i<4;i++){const u=.08+i*.24,x=lerp(Hx,Sx,u),y=lerp(Hy,Sy,u);N(k,[x-.02,y-.195,x+.035,y-.12,x+.0,y-.03],.042,F.ds?F.ds[(i*2)%6]:F.d,1)}}
  // hruď
  if(L)E(k,Sx+.1,Sy+.02,.17+e,.2+e,F.o);else{E(k,Sx+.1,Sy+.02,.155,.19,F.b);PG(k,[Sx+.12,Sy-.16,Sx+.27,Sy-.02,Sx+.21,Sy+.03,Sx+.23,Sy+.11,Sx+.15,Sy+.12,Sx+.12,Sy+.2,Sx+.06,Sy+.1],F.c)}
  if(!L&&we.back&&BACK[we.back])BACK[we.back](k,lerp(Hx,Sx,.55),lerp(Hy,Sy,.55)-.13,t,a.sp||0,air);
  all.filter(l=>!l.far).forEach(drawL)};
 pass(.026,1);pass(0,0);if(we.tail&&TAILX[we.tail])TAILX[we.tail](k,ts,t);if(F.gl)for(let i=0;i<4;i++){const q=(t*.8+i/4)%1;star(k,lerp(Hx,Sx,rnd(i+Math.floor(t*.8+i/4)))+.05,Hy-.1+rnd(i*3)*.2,.07*sin(q*PI),'#fff')}
 // obojek
 if(nk&&NECK[nk])NECK[nk](k,hx,hy);else if(nk){const q=[hx-.24,hy+.19,hx-.06,hy+.34,hx+.17,hy+.24],col={obojek:'#3fa0ff',cerveny:'#e5483f',sala:'#5fcf6a',motylek:'#1b1030'}[nk];N(k,q,nk=='sala'?.13:.075,F.o,1);N(k,q,nk=='sala'?.095:.045,col,1);if(nk=='sala'){N(k,[hx-.14,hy+.28,hx-.26,hy+.44,hx-.2+sin(t*3)*.03,hy+.58],.13,F.o,1);N(k,[hx-.14,hy+.28,hx-.26,hy+.44,hx-.2+sin(t*3)*.03,hy+.58],.09,col,1)}else if(nk=='motylek'){for(const s of[-1,1])PG(k,[hx+.03,hy+.31,hx+.03+s*.15,hy+.23,hx+.03+s*.15,hy+.4],'#e5483f');E(k,hx+.03,hy+.31,.04,.04,'#8c1f2f')}else E(k,hx+.03,hy+.32,.05,.05,'#ffd23f')}
 // hlava
 k.save();k.translate(hx,hy);k.rotate((air?up*.18:0)+(a.push?.12:0)-mw*.22+sin(t*1.3)*.02+str*-.1+(win?.25:0));
 const tw=(t%5.2)<.18&&!calm?.05:0,hp=()=>{k.beginPath();k.moveTo(-.29,-.02);k.lineTo(-.285-tw,-.2);k.quadraticCurveTo(-.31-tw,-.4,-.255-tw,-.42);k.quadraticCurveTo(-.17,-.38,-.09,-.255);k.quadraticCurveTo(.03,-.29,.13,-.25);k.quadraticCurveTo(.2,-.37,.285,-.41);k.quadraticCurveTo(.335,-.38,.32,-.18);k.quadraticCurveTo(.35,-.08,.33,.02);k.lineTo(.37,.06);k.lineTo(.31,.09);k.lineTo(.325,.15);k.lineTo(.25,.15);k.quadraticCurveTo(.05,.29,-.17,.17);k.lineTo(-.27,.18);k.lineTo(-.26,.11);k.lineTo(-.34,.08);k.closePath()};
 hp();k.lineWidth=.052;k.lineJoin='round';k.strokeStyle=F.o;k.stroke();k.fillStyle=LG(k,0,-.35,0,.25,F.a,F.b);k.fill();
 PG(k,[-.25-tw,-.35,-.245,-.2,-.14,-.25],F.ear||'#ff9fa8');PG(k,[.275,-.35,.275,-.19,.19,-.245],F.ear||'#ff9fa8');if(F.mask)E(k,.08,.05,.2,.15,F.mask);if(F.eye){E(k,-.085,-.02,.12,.12,F.eye);E(k,.215,-.02,.12,.12,F.eye)};
 for(const x of[-.05,.04,.13])N(k,[x,-.25,x+(x-.04)*-.2,-.15],.034,F.d);N(k,[-.29,.0,-.2,.02],.032,F.d);N(k,[-.28,.07,-.2,.075],.032,F.d);N(k,[.33,0,.285,.015],.03,F.d);
 E(k,.02,.115,.1,.08,F.c);E(k,.14,.115,.1,.08,F.c);if(mw>.1){E(k,.085,.17,.05,.03+.045*mw,'#7a2136');E(k,.085,.19,.032,.02+.02*mw,'#ff8fa0')}
 const bl=win||(t%3.7<.12)||str>.3||(a.mw&&mw>.6);for(const x of[-.075,.205]){if(bl){k.beginPath();k.arc(x,-.03,.062,.25,PI-.25,!0===false);k.lineWidth=.028;k.strokeStyle=F.o;k.stroke()}else{E(k,x,-.03,.082,.095,F.o);E(k,x+.004,-.026,.07,.082,we.eyes=='ruzne'?(x<0?'#4ab0ff':'#ffae1f'):EYE[we.eyes]||F.e);if(we.eyes=='hvezdne')star(k,x+.012,-.022,.062,'#ffe98a');else E(k,x+.016,-.026,.036+(air?.018:0),.066,'#120a18');E(k,x+.038,-.062,.021,.024,'#fff');E(k,x-.012,.01,.012,.012,'#ffffffb0')}}
 PG(k,[.045,.045,.125,.045,.085,.09],'#e8607c');if(mw<=.1)N(k,[.03,.135,.06,.15,.085,.105,.11,.15,.145,.135],.018,F.o,1);
 for(const s of[-1,1])for(const j of[0,1])N(k,[.085+s*.13,.1+j*.035,.085+s*.27,.07+j*.05,.085+s*.38,.09+j*.08+sin(t*3)*.008],.011,'#fff8ec',1);
 if(fc&&MASK[fc])MASK[fc](k,t);
 if(fc=='bryle'||fc=='slunecni'){for(const x of[-.075,.205]){k.beginPath();k.arc(x,-.03,.115,0,7);k.lineWidth=.03;k.strokeStyle='#1b1030';if(fc=='slunecni'){k.fillStyle='#1b1030e0';k.fill()}k.stroke();if(fc=='slunecni')N(k,[x-.05,-.07,x+.01,-.09],.02,'#ffffffb0')}N(k,[.04,-.04,.09,-.04],.03,'#1b1030')}
 if(fc=='monokl'){k.beginPath();k.arc(.205,-.03,.12,0,7);k.lineWidth=.035;k.strokeStyle='#d8a441';k.stroke();N(k,[.31,.03,.36,.2,.28,.33],.018,'#d8a441',1)}
 if(fc=='kvitek'){for(let i=0;i<5;i++)E(k,.27+cos(i*1.257)*.055,-.3+sin(i*1.257)*.055,.045,.045,'#ff8fb5');E(k,.27,-.3,.035,.035,'#ffd23f')}
 if(hd&&HAT[hd])HAT[hd](k,t);
 if(hd=='masle'){k.save();k.translate(-.2,-.3);k.rotate(-.35);for(const s of[-1,1]){PG(k,[0,0,s*.17,-.1,s*.17,.1],'#d63a6a');PG(k,[0,0,s*.14,-.07,s*.14,.07],'#ff7fa3')}E(k,0,0,.045,.045,'#d63a6a');k.restore()}
 if(hd=='cepicka'){k.beginPath();k.moveTo(-.2,-.24);k.quadraticCurveTo(-.05,-.62,-.32,-.62+sin(t*2)*.02);k.quadraticCurveTo(.16,-.66,.2,-.25);k.closePath();k.fillStyle='#5d6be0';k.fill();N(k,[-.22,-.24,0,-.31,.22,-.25],.085,'#fff',1);E(k,-.34,-.6+sin(t*2)*.02,.065,.065,'#fff')}
 if(hd=='slamak'){E(k,.02,-.25,.4,.07,'#8a5a1a');E(k,.02,-.27,.38,.06,'#f2cf7a');B(k,-.16,-.47,.36,.2,[.12,.12,0,0],'#f2cf7a');B(k,-.16,-.33,.36,.06,0,'#e5483f')}
 if(hd=='koruna'){PG(k,[-.19,-.22,-.22,-.47,-.1,-.36,.02,-.52,.14,-.36,.26,-.47,.23,-.22],'#7a4a00');PG(k,[-.165,-.24,-.19,-.42,-.09,-.32,.02,-.47,.13,-.32,.23,-.42,.205,-.24],'#ffd23f');E(k,.02,-.29,.035,.035,'#e5483f')}
 if(hd=='kouzelnik'){PG(k,[-.22,-.24,.0,-.8,.24,-.25],'#3a2a86');E(k,.01,-.24,.34,.065,'#4a37a8');E(k,.0,-.45,.03,.03,'#ffd23f');E(k,.07,-.35,.025,.025,'#ffd23f')}
 if(o.key){k.save();k.translate(.14,.2);key(k,0,0,.8);k.restore()}
 k.restore();k.restore()}
function key(k,x,y,s){k.save();k.translate(x,y);k.scale(s,s);k.beginPath();k.arc(-.16,0,.12,0,7);k.lineWidth=.13;k.strokeStyle='#5f3a00';k.stroke();N(k,[-.04,0,.3,0,.3,.13],.13,'#5f3a00');N(k,[.18,0,.18,.1],.13,'#5f3a00');k.beginPath();k.arc(-.16,0,.12,0,7);k.lineWidth=.07;k.strokeStyle='#ffd23f';k.stroke();N(k,[-.04,0,.3,0,.3,.13],.07,'#ffd23f');N(k,[.18,0,.18,.1],.07,'#ffd23f');k.restore()}
/* rekvizity domu */
const D={
 sporak(k,x,y){B(k,x,y-1.7,1.9,1.7,.08,'#e9e2d2');B(k,x+.15,y-1.05,1.6,.8,.08,'#2c2333');B(k,x+.25,y-.95,1.4,.55,.06,'#ff9a3d66');B(k,x+.15,y-1.22,1.6,.07,.03,'#9aa0a8');for(let i=0;i<4;i++)E(k,x+.35+i*.4,y-1.45,.09,.09,'#c9543f');B(k,x-.05,y-1.78,2,.12,.04,'#5b5f6e');B(k,x+.5,y-2.2,.9,.42,.1,'#d8574a');N(k,[x+.45,y-2.1,x+.3,y-2.1],.08,'#8c2f27');N(k,[x+1.45,y-2.1,x+1.6,y-2.1],.08,'#8c2f27');E(k,x+.95,y-2.25,.42,.07,'#f08a7a')},
 lednice(k,x,y){B(k,x,y-3.6,1.6,3.6,.18,'#bfe0d6');B(k,x,y-2.4,1.6,.06,0,'#7fa89c');B(k,x+1.32,y-3.2,.1,.6,.05,'#6d8f86');B(k,x+1.32,y-2.1,.1,.9,.05,'#6d8f86');B(k,x+.3,y-3.2,.45,.5,.02,'#fff3df');E(k,x+.52,y-3,.1,.1,'#ff9a3d');B(k,x+.7,y-1.9,.3,.3,.02,'#ffd98a')},
 police(k,x,y){B(k,x,y-3.4,2.4,3.4,.06,'#5a3420');for(let r=0;r<4;r++){B(k,x+.12,y-3.28+r*.82,2.16,.7,0,'#331a12');let q=x+.18;for(let i=0;q<x+2.05;i++){const w=.12+rnd(x+r*9+i)*.12,h=.42+rnd(i+r*5+x)*.2;B(k,q,y-3.28+r*.82+.7-h,w,h,.02,['#c9543f','#e0a33e','#4f8a72','#4d6f94','#efe0c2','#8a5aa0'][Math.floor(rnd(i*3+r+x)*6)]);q+=w+.02}}},
 kreslo(k,x,y,q='#b5483f'){B(k,x+.1,y-1.9,1.7,1.7,.35,q);B(k,x-.15,y-1.1,.5,.95,.2,q);B(k,x+1.55,y-1.1,.5,.95,.2,q);B(k,x+.3,y-.85,1.3,.45,.15,'#ffffff30');B(k,x,y-.18,.15,.18,0,'#331a12');B(k,x+1.75,y-.18,.15,.18,0,'#331a12')},
 kvet(k,x,y,s=1){for(let i=0;i<7;i++){const a=-PI/2+(i-3)*.33;N(k,[x,y-.5*s,x+cos(a)*.5*s,y-.5*s+sin(a)*.8*s,x+cos(a)*1*s,y-.5*s+sin(a)*.95*s],.13*s,i%2?'#4f9a62':'#3b7d50',1)}PG(k,[x-.35*s,y-.6*s,x+.35*s,y-.6*s,x+.26*s,y,x-.26*s,y],'#c96b45');B(k,x-.4*s,y-.68*s,.8*s,.16*s,.04,'#e08a5e')},
 obraz(k,x,y,w,h,n){B(k,x,y,w,h,.05,'#d8a441');B(k,x+.1,y+.1,w-.2,h-.2,.02,n?'#294a5e':'#6e3f58');if(n){E(k,x+w*.7,y+h*.35,.14,.14,'#ffe9a8');PG(k,[x+.1,y+h-.1,x+w*.35,y+h*.45,x+w*.6,y+h*.7,x+w*.75,y+h*.55,x+w-.1,y+h-.1],'#4f8a72')}else{const X=x+w/2,Y=y+h*.58;E(k,X,Y+.22,.26,.24,'#e8ddcb');E(k,X,Y-.05,.22,.19,'#e8ddcb');PG(k,[X-.21,Y-.1,X-.19,Y-.34,X-.05,Y-.2],'#e8ddcb');PG(k,[X+.21,Y-.1,X+.19,Y-.34,X+.05,Y-.2],'#e8ddcb');E(k,X-.08,Y-.05,.025,.035,'#331a12');E(k,X+.08,Y-.05,.025,.035,'#331a12')}},
 hodiny(k,x,y){B(k,x,y-4,1.1,4,.12,'#6b3d22');PG(k,[x-.1,y-3.95,x+.55,y-4.5,x+1.2,y-3.95],'#7d4a2a');B(k,x+.2,y-2.4,.7,1.7,.08,'#2c1710');E(k,x+.55,y-3.25,.4,.4,'#fff3df');for(let i=0;i<12;i++)E(k,x+.55+cos(i*PI/6)*.31,y-3.25+sin(i*PI/6)*.31,.02,.02,'#331a12')},
 krb(k,x,y){B(k,x-1.2,y-2.3,2.4,2.3,.05,'#8a4a3c');for(let r=0;r<6;r++)for(let i=0;i<5;i++)B(k,x-1.17+i*.48+(r%2)*.1,y-2.2+r*.37,.42,.3,.03,r%3?'#a05a48':'#94503f');B(k,x-.75,y-1.5,1.5,1.5,[.7,.7,0,0],'#1a0d12');B(k,x-1.4,y-2.5,2.8,.25,.05,'#5a3420')},
 truhla(k,x,y,q='#6b3d22'){B(k,x,y-1.1,1.9,1.1,[.35,.35,.05,.05],q);B(k,x,y-.65,1.9,.08,0,'#d8a441');for(const o of[.25,1.5])B(k,x+o,y-1.1,.14,1.1,0,'#d8a441');B(k,x+.82,y-.75,.26,.3,.04,'#d8a441')},
 pav(k,x,y,s){for(let i=0;i<4;i++)N(k,[x,y,x+s*cos(i*.5),y+Math.abs(s)*sin(i*.5)],.015,'#ffffff40');for(let r=1;r<4;r++){const q=[];for(let i=0;i<4;i++)q.push(x+s*r/3.6*cos(i*.5),y+Math.abs(s)*r/3.6*sin(i*.5));N(k,q,.015,'#ffffff40')}},
 lustr(k,x,y){N(k,[x,y,x,y+.9],.04,'#331a12');PG(k,[x-.55,y+1.35,x-.25,y+.9,x+.25,y+.9,x+.55,y+1.35],'#e0a33e');E(k,x,y+1.35,.55,.07,'#fff1b8')},
 postel(k,x,y){B(k,x,y-1.5,.2,1.5,.06,'#5a3420');B(k,x+3,y-1,.2,1,.06,'#5a3420');B(k,x+.1,y-.8,3,.5,.12,'#efe0c2');B(k,x+.9,y-.95,2.2,.65,.15,'#5d6be0');B(k,x+.2,y-1.05,.8,.35,.15,'#fff')}};
function mouse(k,x,y,s,d,run){k.save();k.translate(x,y);k.scale(s*d,s);const b=run?Math.abs(sin(T*22))*.05:0;N(k,[-.3,-.12,-.5,-.02,-.62,-.18+sin(T*6)*.05],.045,'#ff9fa8',1);for(const q of[-.14,.12])E(k,q+(run?sin(T*22+q*9)*.06:0),-.02,.06,.035,'#ff9fa8');E(k,0,-.17-b,.31,.19,'#a7a3b8');E(k,.26,-.2-b,.17,.14,'#a7a3b8');E(k,.16,-.36-b,.12,.12,'#8d88a3');E(k,.16,-.36-b,.075,.075,'#ff9fa8');E(k,.32,-.23-b,.028,.034,'#17131f');E(k,.42,-.18-b,.03,.026,'#ff7f93');k.restore()}
