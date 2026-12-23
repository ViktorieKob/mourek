/* Kočičí hlas počítaný po vzorcích: harmonické tóny hlasivek tvarované rezonancí tlamičky, která se otevírá a zavírá. */
const VR=22050,ip=(P,u)=>{for(let i=1;i<P.length;i++)if(u<=P[i][0]){const a=P[i-1],b=P[i],q=(u-a[0])/(b[0]-a[0]),s=q*q*(3-2*q);return a[1]+(b[1]-a[1])*s}return P[P.length-1][1]};
const VO={
 bezny:{d:.78,f:[[0,430],[.22,640],[.42,700],[.7,560],[1,390]],s:1,n:.05,j:.012,vb:[.008,7]},
 kote:{d:.5,f:[[0,820],[.25,1180],[.5,1240],[.75,1020],[1,830]],s:1.32,n:.06,j:.02,vb:[.022,11]},
 hluboky:{d:1.05,f:[[0,215],[.2,300],[.45,345],[.75,270],[1,185]],s:.8,n:.09,j:.022,vb:[.01,5],gr:.45},
 robot:{d:.8,f:[[0,430],[.22,640],[.42,700],[.7,560],[1,390]],s:1,n:0,j:0,vb:[0,1],q:1},
 duchh:{d:1.5,f:[[0,400],[.2,520],[.5,760],[.75,600],[1,330]],s:1.05,n:.07,j:.008,vb:[.045,4.6],echo:1},
 opera:{d:1.9,f:[[0,440],[.12,523],[.3,528],[.36,659],[.52,664],[.6,880],[.88,880],[1,620]],s:1.05,n:.02,j:.004,vb:[.026,5.8],late:1,op:1}};
function meowBuf(id,r=Math.random){const v=VO[id]||VO.bezny,rnv=v.q||v.op?1:.94+r()*.13,D=v.d*(v.op?1:.9+r()*.22),n=Math.floor(D*VR),ph=[],o=new Float32Array(n+(v.echo?VR*.9|0:0));
 /* otevření tlamičky: 0 = m, 1 = a */
 const op=v.op?[[0,0],[.07,.15],[.14,.9],[.85,1],[1,.2]]:[[0,0],[.1,.08],[.27,.85],[.5,1],[.75,.6],[1,.12]];
 const F1=[[0,330],[.12,420],[.3,900],[.5,1050],[.78,720],[1,430]],F2=[[0,1500],[.13,2500],[.26,2250],[.5,1650],[.78,1150],[1,850]],F3=[[0,3000],[.2,3500],[.5,3300],[1,2900]];
 let p=0,jit=0,lp=0,b1=0,b2=0,sub=0;const hop=64;let A0=null,A1=null,f0=0,vib=0;const H=26;
 const env=i=>{const u=i/n,m=ip(op,u);let f=ip(v.f,u)*rnv;const ta=i/VR;f*=1+v.vb[0]*Math.sin(6.2832*v.vb[1]*ta)*Math.min(1,u*4);if(v.q)f=Math.round(f/70)*70;const g=[ip(F1,u)*v.s,ip(F2,u)*v.s,ip(F3,u)*v.s],bw=[170+130*m,260+120*m,420],ga=[1,.95*(.25+.75*m)+.12,.4*m+.03],a=[];for(let h=1;h<=H;h++){const q=f*h;if(q>9500){a.push(0);continue}let s=0;for(let k=0;k<3;k++){const z=(q-g[k])/bw[k];s+=ga[k]/(1+z*z)}s+=.05*(1-m)*(h==1?6:0)+.02;a.push(s*Math.pow(h,-.35)*(h==1?.75:1))}
  const at=Math.min(1,i/(VR*.05)),rl=Math.min(1,(n-i)/(VR*.16)),vol=(.28+.72*m)*at*rl*rl*(3-2*rl);return{f,a,m,vol}};
 let E0=env(0),E1=env(hop);for(let i=0;i<n;i++){const z=i%hop;if(!z&&i){E0=E1;E1=env(Math.min(n-1,i+hop))}const q=z/hop;if(i%180==0)jit=(r()-.5)*2*v.j;f0+=((E0.f+(E1.f-E0.f)*q)*(1+jit)-f0)*(i?.02:1);p+=f0/VR;let s=0;for(let h=0;h<H;h++){const a=E0.a[h]+(E1.a[h]-E0.a[h])*q;if(a>.003)s+=a*Math.sin(6.28318*p*(h+1)+h*h*.35)}
  const vo=E0.vol+(E1.vol-E0.vol)*q,m=E0.m;/* dech */const w=r()*2-1;b1+=.35*(w-b1);b2+=.12*(b1-b2);s=s*(v.gr?1-v.gr*(.5+.5*Math.sin(6.28318*p*.5))*(.4+.6*m):1)+(b1-b2)*v.n*6*(.4+m);s=Math.tanh(s*.75);if(v.q)s=Math.round(s*(.55+.45*Math.sign(Math.sin(6.2832*55*i/VR)))*14)/14;o[i]=s*vo}
 if(v.echo)for(const[d,g]of[[.16,.5],[.31,.36],[.47,.26],[.66,.17]]){const k=d*VR|0;for(let i=o.length-1;i>=k;i--)if(i-k<n)o[i]+=o[i-k]*g}
 let mx=0;for(const x of o)mx=Math.max(mx,Math.abs(x));for(let i=0;i<o.length;i++)o[i]*=.9/mx;return o}
/* předení: husté měkké záchvěvy, které se překrývají a dozvídají v těle, výdech silnější, nádech tišší */
function purrBuf(r=Math.random){const D=4.2,n=VR*D|0,o=new Float32Array(n),R=[[118,.8,.1],[187,.9,.09],[265,.8,.08],[372,.55,.068],[505,.3,.055],[690,.13,.045]];
 const breath=t=>{const u=t%1.95;return u<1.05?Math.sin(Math.PI*Math.min(1,u/1.05))**.6:u<1.15?.12:.12+.5*Math.sin(Math.PI*Math.min(1,(u-1.15)/.8))**.7};
 for(let t=.01;t<D-.1;){const inh=t%1.95>1.1,f=(inh?28:25.5)*(1+(r()-.5)*.12),A=breath(t)*(.8+r()*.4),st=t*VR|0;for(const[q,g,dc]of R){const w=6.28318*q*(inh?1.07:1)*(1+(r()-.5)*.06)/VR,ph=r()*6.28,L=Math.min(n-st,dc*4*VR|0);for(let i=0;i<L;i++){const x=i/VR;o[st+i]+=A*g*(1-Math.exp(-x*160))*Math.exp(-x/dc)*Math.sin(w*i+ph)}}t+=1/f}
 let a=0,b=0,c=0;for(let i=0;i<n;i++){const t=i/VR,w=r()*2-1;a+=.11*(w-a);b+=.11*(a-b);c+=.03*(b-c);o[i]+=(b-c)*2.6*breath(t)}
 let z=0,m=0;for(let i=0;i<n;i++){z+=.26*(o[i]-z);const t=i/VR;o[i]=z*Math.min(1,t*1.5)*Math.min(1,(D-t)*1.2);m=Math.max(m,Math.abs(o[i]))}return o.map(x=>x*.9/m)}
const vCache={};let lastV=null;
function playVoice(ac,id,vol=.55){const k=VO[id]?id:'bezny',L=vCache[k]=vCache[k]||[];let d;if(L.length<3){d=k=='predeni'?purrBuf():meowBuf(k);L.push(d)}else d=L[Math.floor(Math.random()*3)];playRaw(ac,d,vol,VO[k].q||VO[k].op?1:.97+Math.random()*.06)}
function playRaw(ac,d,vol,rate=1){const b=ac.createBuffer(1,d.length,VR);b.getChannelData(0).set(d);const s=ac.createBufferSource(),g=ac.createGain();s.buffer=b;s.playbackRate.value=rate;g.gain.value=vol;s.connect(g).connect(ac.destination);try{lastV&&lastV.stop()}catch(e){}lastV=s;s.start()}
if(typeof module!='undefined')module.exports={meowBuf,purrBuf,VO,VR};
