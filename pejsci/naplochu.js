/* NÁVOD NA IKONU NA PLOŠE: ukáže se jednou po přihlášení, jen v prohlížeči telefonu nebo tabletu. Kdo hru spouští z ikony, ten ho nevidí.
   Stejný soubor je v obou hrách, liší se podle PLO_HRA. Znovu se otevře z okna Můj účet. */
const PLO_HRA=typeof PSI=='undefined'?'mourek':'pejsci',PLO_K='naplochu-'+PLO_HRA;
let ploBox=null,ploVyz=null,ploT=0;
const ploIkona=()=>{try{return navigator.standalone===true||['standalone','fullscreen','minimal-ui'].some(m=>matchMedia(`(display-mode:${m})`).matches)&&!document.fullscreenElement}catch(e){return false}},
ploZar=()=>{const u=navigator.userAgent;return/iPhone|iPad|iPod/.test(u)||/Macintosh/.test(u)&&navigator.maxTouchPoints>1?'ios':/Android/.test(u)?'android':''},
ploJde=()=>WEB&&!!ploZar()&&!ploIkona();
addEventListener('beforeinstallprompt',e=>{e.preventDefault();ploVyz=e;if(ploBox&&!ploBox.hidden)ploKresli()});
addEventListener('appinstalled',()=>{lset(PLO_K,1);if(ploBox)ploBox.hidden=true});
const PLI={sdil:'<path d="M12 15V3M8 6.5 12 2.8l4 3.7M8 10H5.5v10.5h13V10H16"/>',plus:'<rect x="3.5" y="3.5" width="17" height="17" rx="4"/><path d="M12 8v8M8 12h8"/>',ano:'<path d="m5 12.5 4.5 4.5L19 7.5"/>',tri:'<circle cx="12" cy="5" r="1.3"/><circle cx="12" cy="12" r="1.3"/><circle cx="12" cy="19" r="1.3"/>',web:'<circle cx="12" cy="12" r="9"/><path d="m15.5 8.5-2 5-5 2 2-5z"/>'};
function ploKresli(){const z=ploZar(),u=navigator.userAgent,vApp=/FBAN|FBAV|Instagram|Messenger/.test(u),
 K=vApp?[['web','Otevři stránku v '+(z=='ios'?'Safari':'Chromu'),'Odsud ikonu uložit nejde. Volba bývá pod třemi tečkami.']]
 :z=='ios'?[['sdil','Ťukni na Sdílet','Když ho nevidíš, je schovaný pod třemi tečkami.'],['plus','Vyber Přidat na plochu','V nabídce sjeď níž.'],['ano','Potvrď Přidat','Ikona se objeví na ploše.']]
 :ploVyz?[['plus','Ťukni na tlačítko Přidat na plochu','Telefon se zeptá, stačí potvrdit.']]
 :[['tri','Otevři nabídku prohlížeče','Jsou to tři tečky u adresy.'],['plus','Vyber Přidat na plochu','Někde se to jmenuje Instalovat.'],['ano','Potvrď Přidat','Ikona se objeví na ploše.']];
 ploBox.querySelector('ol').innerHTML=K.map(([i,a,b])=>`<li><svg viewBox="0 0 24 24" aria-hidden="true">${PLI[i]}</svg><span><b>${a}</b><small>${b}</small></span></li>`).join('');
 ploBox.querySelector('#plo1').hidden=!(ploVyz&&!vApp);ploBox.querySelector('#plo2').classList.toggle('go',!ploVyz||vApp)}
function ploStav(){const P=PLO_HRA=='pejsci',st=document.createElement('style');
 st.textContent=`#plocha{position:fixed;inset:0;z-index:60;background:${P?'#2b3a1add':'#0d0719e6'};overflow:hidden}#plocha[hidden]{display:none}#plocha>div{position:absolute;left:50%;top:50%;transform:translate(-50%,-50%);box-sizing:border-box;width:min(640px,94vw);max-height:94vh;overflow:auto;background:${P?'#fffaf0':'#fff3dc'};color:#3a2119;border-radius:22px;padding:16px 20px;display:grid;grid-template-columns:150px 1fr;gap:8px 20px;align-items:center}#plocha .lev{display:grid;gap:8px;justify-items:center;text-align:center}#plocha img{width:96px;height:96px;border-radius:22px;box-shadow:0 4px 12px #0004;display:block}#plocha h2{font-size:20px;line-height:1.15;margin:0;color:inherit}#plocha ol{list-style:none;margin:0;padding:0;display:grid;gap:8px}#plocha li{display:flex;gap:12px;align-items:center}#plocha svg{flex:none;width:40px;height:40px;padding:8px;box-sizing:border-box;border-radius:11px;background:${P?'#234B4A':'#22304F'};fill:none;stroke:#fff;stroke-width:2;stroke-linecap:round;stroke-linejoin:round}#plocha li b{display:block;font-size:16px;line-height:1.2}#plocha li small{display:block;font-size:13px;line-height:1.25;opacity:.8}#plocha .poz{font-size:13px;line-height:1.3;margin:0}#plocha .tl{grid-column:1/-1;display:flex;gap:10px;justify-content:center;margin-top:2px}@media(orientation:portrait){#plocha>div{width:min(640px,92vh);max-height:94vw;transform:translate(-50%,-50%) rotate(90deg)}}`;document.head.append(st);
 ploBox=document.createElement('div');ploBox.id='plocha';ploBox.hidden=true;ploBox.setAttribute('role','dialog');ploBox.setAttribute('aria-label','Hra na plochu');const ik=document.querySelector('link[rel=apple-touch-icon]')?.href||'ikona.png';
 ploBox.innerHTML=`<div><div class="lev"><img alt="" src="${ik}"><h2>Dej si ${P?'pejsky':'Mourka'} na plochu</h2></div><div style="display:grid;gap:10px"><ol></ol><p class="poz">Hra pak poběží přes celý displej. V ikoně se jednou znovu přihlas, postup se načte sám.</p></div><div class="tl"><button class="go" id="plo1" type="button">Přidat na plochu</button><button id="plo2" type="button">Rozumím</button></div></div>`;
 document.body.append(ploBox);const zav=()=>{lset(PLO_K,1);ploBox.hidden=true};
 ploBox.querySelector('#plo2').onclick=zav;ploBox.querySelector('#plo1').onclick=async()=>{const v=ploVyz;ploVyz=null;try{v.prompt();const r=await v.userChoice;if(r?.outcome=='accepted'){zav();return}}catch(e){}ploKresli()}}
function ploUkaz(){if(!ploBox)ploStav();ploKresli();ploBox.hidden=false}
/* po přihlášení: počká, až se zavře okno účtu */
function ploPo(){clearTimeout(ploT);if(!acc||!ploJde()||lget(PLO_K))return;ploT=setTimeout(()=>{if(!acc||lget(PLO_K))return;if(ucBox&&!ucBox.hidden)return ploPo();ploUkaz()},900)}
