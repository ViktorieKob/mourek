/* Jak se co ovládá: jakmile Mourka něco chytí (lano, vozík, terč), sama se jednou ukáže rada k ovládání.
   skokT = štítek SKOK přímo ve hře, zároveň bliká opravdové tlačítko Skok; ok = teď je správná chvíle */
let SKOK9=0,SKOK8=0;
const skokT=(x,y,ok,t)=>{SKOK9=ok?2:1;const p=ok?1.12+.05*sin(t*18):1;c.save();c.translate(x,y);c.scale(p,p);bx(c,-1.55,-.42,3.1,.84,.4,ok?'#5fd07a':'#ffb45e',.07);N(c,[-1.12,.2,-1.12,-.18],.11,'#331303');N(c,[-1.3,-.02,-1.12,-.2,-.94,-.02],.11,'#331303');txt(c,ok?'SKOK TEĎ!':'ČEKEJ…',.34,.15,.41);c.restore()};
{const s0=step,d0=draw;step=function(dt){const a=g.cat,n0=a.nj,r0=s0(dt),A=g.cat;if(A.nj&&!n0&&!g.die&&!g.win&&cur>=0){const r=L.rooms[cur];g.nap9=g.nap9||{};if(r&&r.hint&&!g.nap9[cur]){g.nap9[cur]=1;say(r.hint,10)}}return r0};
 draw=function(...q){SKOK9=0;const r=d0(...q);if(SKOK9!=SKOK8){SKOK8=SKOK9;const b=$('bj');b.classList.toggle('ted',SKOK9==2);b.classList.toggle('ceka',SKOK9==1)}return r}}
