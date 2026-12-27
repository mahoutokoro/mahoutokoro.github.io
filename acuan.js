/* Halaman acuan: gulungan terbuka singkat ke atas dan ke bawah, kepala berlukisan, daftar isi, pencarian aturan. */
(()=>{
const {$,$$,akar,diam,clamp,lerp,sst,io,buatMesin,buatRol,buatUdara,tapak,angka,pilihUkuran,SIHIR}=MJP;
const main=$('.lembaran'),kop=$('.kop'),kanvas=$('#lukis'),udara=buatUdara($('#udara'));
let vw,vh,tp,R,W,kh,kw,dpr,docH,tutup=!diam,buka=diam?1:0,mulai=0,lahir=0,G=null,siap=false,kotor=true,mutu=1;
const adaRol=!!$('.ratas'),kecil=()=>akar.clientWidth<700,rA=buatRolAman('.ratas',-1),rB=buatRolAman('.rbawah',1);
function buatRolAman(q,a){if(!adaRol)return null;try{const r=buatRol($(q),a,false);if(r)r.muat.then(()=>kotor=true);return r}catch(e){return null}}
const d=kop?kop.dataset:{},ad=kop&&d.g?{src:'',x:0,y:0,w:1,h:1,asp:+d.w/+d.h,pot:[0,0,1,1],pancar:true,sihir:SIHIR[d.sihir||'emas'],tepi:[0,0,0,0],alir:d.alir?[...angka(d.alir),0]:undefined,pusar:angka(d.pusar),bulan:angka(d.bulan)}:null;let KAS=[],adaKop=false;
function ukur(){
  vw=akar.clientWidth;vh=innerHeight;const gs=getComputedStyle(akar);tp=parseFloat(gs.getPropertyValue('--tp'));R=parseFloat(gs.getPropertyValue('--R'));W=main.offsetWidth;dpr=Math.min(devicePixelRatio||1,2);docH=Math.max(1,akar.scrollHeight-vh);
  adaKop=!!ad&&kop.offsetWidth>0;if(adaKop&&!G&&siap)cadang();   // kepala lukisan bisa disembunyikan di HP
  if(adaKop){kw=kop.offsetWidth;kh=kop.offsetHeight;const s=Math.min(dpr,1.5)*mutu;kanvas.width=Math.round(kw*s);kanvas.height=Math.round(kh*s);ad.w=kw/kh;const q=ad.w,a=ad.asp,fy=d.fy?+d.fy:.5;let sx=1,sy=1;if(q<a)sx=q/a;else sy=a/q;ad.pot=[(1-sx)*.5,(1-sy)*fy,sx,sy];ad.src='img/'+pilihUkuran(d.g,kw/sx*Math.min(dpr,1.5));
    KAS=[]}
  udara.ukur();const E=Math.max(7,(vw-W)/2*.62);for(const r of[rA,rB])if(r)r.ukur(2*R+44,W,Math.min(E,40),dpr);kotor=true;
}
function letak(){
  const y=Math.max(0,scrollY),f=clamp(y/docH),ra=lerp(R*.72,R,f),rb=lerp(R,R*.72,f),y1=tp+R*.92,y2=vh-R*.62,m=(y1+y2)/2,a=lerp(m-R*.9,y1,buka),b=lerp(m+R*.9,y2,buka);
  if(rA)rA.lukis(vw/2,a,{R:ra,rot:400-y});if(rB)rB.lukis(vw/2,b,{R:rb,rot:(b-m)+y});
  main.style.clipPath=tutup&&adaRol&&!kecil()?`inset(${Math.max(0,a+y)}px -40px ${Math.max(0,main.offsetHeight-b-y)}px -40px)`:'';
}
const keJangkar=()=>{if(location.hash.length>1){const t=document.getElementById(decodeURIComponent(location.hash.slice(1)));if(t)t.scrollIntoView()}};
let yLalu=null,judulE=$('.slipWadah .muncul');let waktu=0,lalu=0,To=0,mx=0,my=0,tmx=0,tmy=0,hidup=true,rata=16,nn=0;const ki=[],kiA=new Float32Array(18),tg={x:9,y:9,z:0,mau:0,sx:0,sy:0};
function bingkai(w){
  const ms=lalu?Math.min(w-lalu,tutup?300:60):16,sd=ms/1000;lalu=w;let perlu=false;if(!diam)waktu+=Math.min(sd,.06);
  if(tutup&&siap&&(!adaRol||kecil()||SITUS.sunting)){tutup=false;buka=1;lahir=w;akar.classList.remove('tutup');kotor=true;perlu=true;keJangkar()}   // di HP batangnya bergerak lewat CSS
  else if(tutup&&siap){if(!mulai)mulai=w;const e=(w-mulai)/1000;buka=io(clamp(e/.95));kotor=true;perlu=true;if(e>.25&&!lahir)lahir=w;if(e>=.95){tutup=false;akar.classList.remove('tutup');main.style.clipPath='';keJangkar()}}
  else if(tutup)perlu=true;
  if(kotor){letak();kotor=false}
  const tampak=adaKop&&kop.getBoundingClientRect().bottom>tp;
  if(tampak&&!document.hidden){perlu=true;if(lahir){const e=(w-lahir)/1000;To=diam?9:e*.8+Math.max(0,e-.9)*.7}
    const b=kop.getBoundingClientRect();mx+=(tmx-mx)*(1-Math.exp(-sd*3));my+=(tmy-my)*(1-Math.exp(-sd*3));const hx=(tg.sx-b.left)/kh,hy=(tg.sy-b.top)/kh;if(tg.z<.02){tg.x=hx;tg.y=hy}tg.x+=(hx-tg.x)*(1-Math.exp(-sd*12));tg.y+=(hy-tg.y)*(1-Math.exp(-sd*12));tg.z+=(tg.mau-tg.z)*(1-Math.exp(-sd*5));
    for(const k of ki)k.a+=sd;for(let i=0;i<6;i++){const k=ki[i];kiA[i*3]=k?k.x:0;kiA[i*3+1]=k?k.y:0;kiA[i*3+2]=k&&k.a<9?k.a:-1}
    if(G&&ad)G.gambar({cam:ad.w/2,hv:ad.w/2,t:waktu,To,F:99,mx:diam?0:mx,my:diam?0:my,tx:tg.x,ty:tg.y,tz:tg.z,ki:kiA,adegan:[ad],tinta:[],kasumi:KAS,diam,awan:lahir?diam?1:sst(.7,2.2,(w-lahir)/1000):0});
    }
  if(judulE&&lahir&&(diam||w-lahir>(tampak?800:200))){judulE.classList.add('ada');judulE=null}else if(judulE)perlu=true;
  const mau=tutup||diam?0:vw<700?12:24,kc=kecil(),y1=tp+(adaRol&&!kc?R*1.9:0),y0=scrollY,gy=yLalu===null?0:y0-yLalu;yLalu=y0;udara.batas=[(vw-Math.min(vw,W))/2,y1,Math.min(vw,W),vh-y1-(kc?42:adaRol?R*1.6:0)];
  if(mau||udara.sibuk()){udara.lukis(Math.min(ms,60)/16.67,0,d.daun||'sakura',mau,gy);if(udara.sibuk())perlu=true}
  nn++;rata=rata*.94+Math.min(ms,120)*.06;if(!tutup&&nn>90&&rata>28&&mutu>.5&&tampak){mutu*=.8;nn=0;ukur()}
  if(perlu)requestAnimationFrame(bingkai);else{hidup=false;lalu=0}
}
const bangun=()=>{if(!hidup){hidup=true;requestAnimationFrame(bingkai)}};
addEventListener('scroll',()=>{kotor=true;bangun()},{passive:true});document.addEventListener('visibilitychange',()=>{lalu=0;bangun()});
addEventListener('pointermove',e=>{tg.sx=e.clientX;tg.sy=e.clientY;if(e.pointerType==='mouse'){tg.mau=1;tmx=e.clientX/vw*2-1;tmy=e.clientY/vh*2-1}},{passive:true});document.addEventListener('mouseleave',()=>tg.mau=0);
if(kop)kop.addEventListener('click',e=>{if(diam||e.target.closest('a,button'))return;const b=kop.getBoundingClientRect();ki.push({x:(e.clientX-b.left)/kh,y:(e.clientY-b.top)/kh,a:0});if(ki.length>6)ki.shift();udara.percik(e.clientX,e.clientY,26,1.5,d.sihir||'emas');udara.burung(e.clientX,e.clientY,26,Math.random()<.5?-1:1);tapak(e.clientX,e.clientY);bangun()});

/* daftar isi: menandai bagian yang sedang dibaca */
const bagian=$$('.bagian[id]').filter(e=>!e.hidden),tautan=$$('.isiSamping a').filter(a=>{const t=document.getElementById(a.getAttribute('href').slice(1));if(t&&!t.hidden)return true;a.remove()});let lembar=null;
// bilah bawah: di HP berisi Daftar isi (atau Ke atas) dan garis kemajuan; di tablet hanya tombolnya yang mengambang
const bilah=document.createElement('div');bilah.className='bilahB';bilah.innerHTML='<button type="button" class="naikD"></button><div class="laju" aria-hidden="true"><i></i></div>';document.body.append(bilah);
const naik=$('.naikD',bilah),titik=$('.laju i',bilah),laju=()=>titik.style.left=clamp(scrollY/docH)*100+'%';addEventListener('scroll',laju,{passive:true});
{const lj=$('.laju',bilah);let g=0;const geser=e=>{const b=lj.getBoundingClientRect();scrollTo({top:clamp((e.clientX-b.left)/b.width)*docH,behavior:'instant'})};lj.addEventListener('pointerdown',e=>{g=1;lj.setPointerCapture(e.pointerId);geser(e)});lj.addEventListener('pointermove',e=>g&&geser(e));for(const n of['pointerup','pointercancel'])lj.addEventListener(n,()=>g=0)}
if(!tautan.length){naik.textContent=MJP.kata('keAtas');naik.classList.add('keatas');naik.onclick=()=>scrollTo({top:0,behavior:diam?'instant':'smooth'})}
else{naik.setAttribute('aria-expanded','false');naik.innerHTML='<i></i>'+MJP.kata('daftarIsi');lembar=document.createElement('nav');lembar.className='isiDaftar';lembar.hidden=true;lembar.setAttribute('aria-label','Daftar isi halaman');lembar.innerHTML=$('.isiSamping').innerHTML;document.body.append(lembar);
  const tt=()=>{lembar.hidden=true;naik.setAttribute('aria-expanded',false)};naik.onclick=()=>{lembar.hidden=!lembar.hidden;naik.setAttribute('aria-expanded',!lembar.hidden)};document.addEventListener('click',e=>{if(!e.target.closest('.naikD,.isiDaftar')||e.target.closest('.isiDaftar a'))tt()});addEventListener('keydown',e=>{if(e.key==='Escape'&&!lembar.hidden){tt();naik.focus()}});
  const semua=[...tautan,...$$('a',lembar)];let kini='';const cek=()=>{let k=bagian[0];for(const b of bagian)if(b.getBoundingClientRect().top<vh*.42)k=b;naik.classList.toggle('ada',scrollY>(kh||300)*.7);if(k&&k.id!==kini){kini=k.id;semua.forEach(a=>a.classList.toggle('di',a.getAttribute('href')==='#'+kini));const a=$('.isiSamping .di');if(a&&a.offsetParent){const p=a.parentElement;if(a.offsetTop<p.scrollTop||a.offsetTop+a.offsetHeight>p.scrollTop+p.clientHeight)p.scrollTop=a.offsetTop-60}}};addEventListener('scroll',cek,{passive:true});setTimeout(cek,300)}
const mata=new IntersectionObserver(es=>es.forEach(e=>{if(!e.isIntersecting||tutup)return;mata.unobserve(e.target);e.target.classList.add('ada');const c=$('.capNo',e.target);if(c&&!diam){const b=c.getBoundingClientRect();setTimeout(()=>{udara.percik(b.left+b.width/2,b.top+b.height/2,14,1);bangun()},240)}}),{rootMargin:'0px 0px -12% 0px'});
const amati=()=>{if(tutup){setTimeout(amati,200);return}bagian.concat($$('.bagian:not([id])')).forEach(b=>mata.observe(b))};amati();
for(const e of $$('.muncul'))e.addEventListener('transitionend',v=>{if(v.target===e)e.classList.add('jadi')});

/* pencarian aturan */
const cari=$('.cari input');
if(cari){const ket=$('.cari span'),butir=$$('.aturan>ol>li,.aturan>ul>li').map(e=>({e,h:e.innerHTML,t:e.textContent.toLowerCase()}));let tm;
  const jalankan=()=>{const q=cari.value.trim().toLowerCase();let n=0;for(const b of butir){const ok=!q||b.t.includes(q);b.e.classList.toggle('sembunyi',!ok);if(q&&ok){n++;b.e.innerHTML=b.h;const w=document.createTreeWalker(b.e,NodeFilter.SHOW_TEXT),T=[];while(w.nextNode())T.push(w.currentNode);for(const t of T){let i=t.data.toLowerCase().indexOf(q);if(i<0)continue;const r=document.createRange();r.setStart(t,i);r.setEnd(t,i+q.length);const m=document.createElement('mark');try{r.surroundContents(m)}catch(_){}}}else if(b.e.querySelector('mark'))b.e.innerHTML=b.h}
    for(const s of $$('.bagian'))if($('.aturan',s))s.classList.toggle('sembunyi',!!q&&!$$('.aturan>ol>li,.aturan>ul>li',s).some(l=>!l.classList.contains('sembunyi')));ket.textContent=q?(n?n+' '+MJP.kata('cariHasil'):MJP.kata('cariKosong')):'';docH=Math.max(1,akar.scrollHeight-vh);kotor=true;bangun()};
  cari.addEventListener('input',()=>{clearTimeout(tm);tm=setTimeout(jalankan,90)});
  // penomoran tetap sesuai naskah walau sebagian aturan disaring
  $$('.aturan>ol').forEach(o=>[...o.children].forEach((l,i)=>l.style.counterSet='n '+(i+1)))}

const cadang=()=>{G=null;if(adaKop&&!$('.kop>img')){const i=new Image();i.src='img/'+d.g+'.webp';i.alt='';kop.prepend(i);kanvas.hidden=true}};
function mulaiSemua(){
  ukur();let tm;addEventListener('resize',()=>{clearTimeout(tm);tm=setTimeout(()=>{ukur();bangun()},100)});if(window.ResizeObserver)new ResizeObserver(()=>{docH=Math.max(1,akar.scrollHeight-innerHeight);kotor=true;bangun()}).observe(main);
  const lanjut=()=>{siap=true;if(diam){lahir=performance.now();akar.classList.remove('tutup')}};
  if(adaKop)try{G=buatMesin(kanvas)}catch(e){console.warn(e);G=null}
  if(G){kanvas.addEventListener('webglcontextlost',e=>{e.preventDefault();cadang()});G.siap.then(()=>Promise.race([G.muat(ad.src,ad.alir),new Promise(r=>setTimeout(r,3500))])).then(lanjut,()=>{cadang();lanjut()})}else{cadang();lanjut()}
  requestAnimationFrame(bingkai);
}
window.MJP.acuan={bangun,udara,ukur:()=>{docH=Math.max(1,akar.scrollHeight-innerHeight);kotor=true;bangun()},get s(){return{tutup,siap,To,rata,mutu}}};
mulaiSemua();
})();
