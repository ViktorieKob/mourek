/* POMOC: když se někde nedaří, hra se v tom místě zpomalí a po třetím nezdaru (nebo po dlouhé době) nabídne přeskočení.
   Úroveň tak jde vždycky dohrát. A plošky s okrajem navíc (m): kdo dopadne na kraj, dosune se na pevné místo. */
const ULEH={g:null,r:-1,n:{},t:0,d:0,
 kde(){const a=g.cat,f=Math.floor((a.y+a.h/2)/8),x=a.x+a.w/2;return L.rooms.findIndex(q=>q.f==f&&x>=q.a&&x<q.b)},
 uloha:r=>r>0&&r<L.rooms.length-1&&!['start','goal','boss'].includes(L.rooms[r].n),
 /* rychlost hry: v náročných jízdách o kousek klidnější, po nezdarech čím dál pomalejší */
 tempo(){if(mode!='play'||!g)return 1;const n=ULEH.n[ULEH.r]||0,j=g.cat.nj?.92:1;return ULEH.r>0?j*[1,.9,.8,.72,.66][Math.min(4,n)]:1},
 krok(dt){if(mode!='play'||!g){ULEH.b(0);return}if(ULEH.g!==g){/* úroveň od začátku po ztrátě všech životů si nezdary pamatuje */if(!ULEH.g||ULEH.id!=L.id)ULEH.n={};ULEH.g=g;ULEH.id=L.id;ULEH.t=0;ULEH.d=0;ULEH.r=-1}
  const u=g.die>0&&g.die<9;if(u&&!ULEH.d&&ULEH.r>=0){ULEH.n[ULEH.r]=(ULEH.n[ULEH.r]||0)+1}ULEH.d=u;if(!u){const r=ULEH.kde();if(r>=0&&r!=ULEH.r){ULEH.r=r;ULEH.t=0}}ULEH.t+=dt;ULEH.b(!g.win&&!u&&ULEH.uloha(ULEH.r)&&((ULEH.n[ULEH.r]||0)>=3||ULEH.t>100))},
 b(v){const e=$('skp');if(e&&e.hidden==!!v)e.hidden=!v},
 preskoc(){if(mode!='play'||!ULEH.uloha(ULEH.r)||g.win||g.die)return;const r=ULEH.r,R=L.rooms[r],N=L.rooms[r+1],v=q=>(p=>p[0]>q.a-.6&&p[0]<q.b+.6&&p[1]>q.f*8&&p[1]<=q.f*8+8.1);L.doors.forEach((d,i)=>{if(d.x>R.a-1.2&&d.x<R.b+1.2&&d.y>R.f*8-1&&d.y<R.f*8+8.5)g.door[i].open=1});
  let i=L.cps.findIndex((c,j)=>j>=g.cp&&v(N)(c)&&!v({...R,a:R.a+1,b:R.b-1})(c));if(i<0){const D=N.f==R.f?(N.a>=R.b-1?1:-1):(R.a+R.b>N.a+N.b?1:-1);L.cps.push([D>0?N.a+1.2:N.b-1.2,N.f*8+8]);i=L.cps.length-1}
  puff(g.cat.x+.4,g.cat.y+.4,18,'#ffd98a',4,1.2);zv('zvonek',.4,1.1);g.grab=-1;g.cp=i;g.die=.701;ULEH.d=1;ULEH.n[r]=0;ULEH.t=0;S.st.skp=(S.st.skp||0)+1;say('Přeskočeno. Vrátit se sem můžeš kdykoli.',3)},
 okraj(dt){const a=g?.cat;if(!a||!a.gr||a.nj||a.sn||g.die||g.win)return;const x=a.x+a.w/2,p=ones().find(q=>q.m&&Math.abs(q.y-a.y-a.h)<.05&&x>q.x-.45&&x<q.x+q.w+.45);if(!p)return;const A=p.x+p.m+.12,B=p.x+p.w-p.m-.12;if(x<A)a.x+=Math.min(A-x,3.4*dt);else if(x>B)a.x-=Math.min(x-B,3.4*dt)}};
{const s0=step;step=function(dt){s0(dt);if(mode=='play')ULEH.okraj(dt)}}
{const e=document.createElement('button');e.id='skp';e.hidden=true;e.textContent='Přeskočit tenhle kousek';document.getElementById('hud').parentNode.appendChild(e);const f=v=>{v.preventDefault();v.stopPropagation();ULEH.preskoc()};e.addEventListener('click',f);
const c=document.createElement('style');c.textContent='#skp{position:absolute;left:50%;bottom:14px;transform:translateX(-50%);z-index:6;pointer-events:auto;font:800 15px "Baloo 2",Nunito,sans-serif;color:#2a1c3a;background:#ffd98a;border:2px solid #2a1c3a;border-radius:999px;padding:8px 18px;min-height:44px}#skp[hidden]{display:none}';document.head.appendChild(c)}
/* POMOC PŘI DOSKOKU: kdo nad propastí mine plošku jen o kousek, toho to ve vzduchu dosune */
const DOSKOK=dt=>{const a=g?.cat;if(!a||a.gr||a.nj||a.sn||a.sv||a.tvar||a.lq||a.dj||g.die||g.win||a.gv<0||(a.gk||1)!=1||a.vy<-9)return;const x=a.x+a.w/2,y=a.y+a.h,H=L.holes.find(([h,w,f])=>x>h-.6&&x<h+w+.6&&y>8*f&&y<8*f+8.6);if(!H)return;const Z=[...ones(),...L.sol.filter(q=>q.k!='dno'&&q.x<x+7&&q.x+q.w>x-7&&q.y>8*H[2]&&q.y<8*H[2]+8.3)];let b=null;for(const q of Z){if(Math.abs(q.x+q.w/2-x)>7+q.w/2||q.y<y-3)continue;const D=a.vy*a.vy+64*(q.y-y);if(D<0)continue;const t=(-a.vy+Math.sqrt(D))/32;if(t<=.03||t>.9)continue;const X=x+a.vx*t;if(X>q.x-.15&&X<q.x+q.w+.15){if(q.y<8*H[2]+8.3)return;continue}const d=X<q.x?q.x+.1-X:q.x+q.w-.1-X;if(Math.abs(d)<.8&&(!b||Math.abs(d)<Math.abs(b.d)))b={d,t}}if(b&&(Math.abs(a.vx)>1||Math.abs(b.d)<.3)){const n={...a,x:a.x+cl(b.d/b.t,-2.6,2.6)*dt};if(!hit(n,a))a.x=n.x}};
{const s1=step;step=function(dt){s1(dt);if(mode=='play')DOSKOK(dt)}}
