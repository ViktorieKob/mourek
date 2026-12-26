/* POMOC: po nezdaru se hra v tom místě zpomalí a po třetím (nebo po dlouhé době) nabídne přeskočení. Úroveň tak jde vždycky dohrát. */
const ULEH={g:null,i:0,r:-1,n:{},t:0,
 uloha:()=>g&&L&&g.cp<L.sec.length-1&&!L.sec[g.cp].hot,
 chyba(k){if(g)ULEH.n[g.cp]=(ULEH.n[g.cp]||0)+k},
 tempo(){if(mode!='hra'||!g)return 1;const n=ULEH.n[g.cp]||0,j=g.jz?.92:1;return n>=4?j*.66:n>=3?j*.72:n>=2?j*.8:n>=1?j*.9:j},
 krok(dt){if(mode!='hra'||!g){ULEH.b(0);return}if(ULEH.g!==g){if(ULEH.i!=L.i)ULEH.n={};ULEH.g=g;ULEH.i=L.i;ULEH.t=0;ULEH.r=-1}if(ULEH.r!=g.cp){ULEH.r=g.cp;ULEH.t=0}ULEH.t+=dt;ULEH.b(!g.au&&!g.kon&&ULEH.uloha()&&((ULEH.n[g.cp]||0)>=3||ULEH.t>120))},
 b(v){const e=$('skp');if(e&&e.hidden==!!v)e.hidden=!v},
 preskoc(){if(mode!='hra'||!ULEH.uloha()||g.au||g.kon)return;const n=g.cp,m='Přeskočeno. Úkol si můžeš kdykoli zahrát znovu.';if(g.jz)JZD.konec(g.jz.o,g.jz.s,20.4,m);if(!L.sec[n].hot)hotovo(n,m);for(const o of L.sec[n].ob)if(o.t=='branka')o.s.o=o.s.a=1;for(const p of[g.p.D,g.p.M]){p.vec=null;p.zam=0;p.on=null}inp.x=inp.y=inp.a=0;g.cp=n+1;postav(n+1);ULEH.n[n]=0;ukol();uiHra()}};
{const a0=au;au=function(m){if(g&&!g.au)ULEH.chyba(1);a0(m)};const j0=JZD.au;JZD.au=function(...q){ULEH.chyba(.34);return j0.apply(JZD,q)};
const e=document.createElement('button');e.id='skp';e.hidden=true;e.textContent='Přeskočit tenhle kousek';document.getElementById('hud').appendChild(e);e.addEventListener('click',v=>{v.preventDefault();v.stopPropagation();ULEH.preskoc()});e.addEventListener('pointerdown',v=>v.stopPropagation());
const c=document.createElement('style');c.textContent='#skp{position:absolute;left:50%;bottom:12px;transform:translateX(-50%);z-index:6;pointer-events:auto;font:800 15px "Baloo 2",Nunito,sans-serif;color:#3b2618;background:#ffd98a;border:2px solid #3b2618;border-radius:999px;padding:8px 18px;min-height:44px}#skp[hidden]{display:none}';document.head.appendChild(c)}
/* POMOC PŘI DOSKOKU: kdo mine plošku jen o kousek, toho to ve vzduchu dosune */
const DOSKOK=dt=>{if(!g||g.jz||g.au||g.kon)return;const p=akt();if(p.gr||p.vk||p.zed||p.let>9||p.vy<-7)return;const Z=[...PLOSINY(p.x-6,p.x+6),...PEVNE(p.x-6,p.x+6)].filter(q=>q.y>p.y-1.6&&!(q.x-.1<p.x&&q.x+q.w+.1>p.x&&q.y<p.y-.05));let b=null;for(const q of Z){const D=p.vy*p.vy+2*GV*(q.y-p.y);if(D<0)continue;const t=(-p.vy+Math.sqrt(D))/GV;if(t<=.03||t>.9)continue;const x=p.x+p.vx*t;if(x>q.x-.05&&x<q.x+q.w+.05){if(q.y<=p.y+4)return;continue}const d=x<=q.x?q.x+.12-x:q.x+q.w-.12-x;if(abs(d)<.9&&(!b||abs(d)<abs(b.d)))b={d,t}}if(b){const v=cl(b.d/b.t,-3,3);if(abs(p.vx)>1||abs(b.d)<.3)p.x+=v*dt}};
{const k0=krok;krok=function(dt){k0(dt);if(mode=='hra')DOSKOK(dt)}}
