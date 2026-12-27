/* Halaman menyamping. Tata letak seluruhnya dari CSS; berkas ini hanya mengukur letak panel,
   menggeser gulungan mengikuti gulir, dan menghidupkan lukisannya. Satuan dunia: 1 = tinggi kertas (P). */
(()=>{
const {$,$$,akar,diam,clamp,lerp,sst,io,buatMesin,buatRol,buatUdara,tapak,angka,pilihUkuran,SIHIR}=MJP;
const jalan=$('.jalan'),panggung=$('.panggung'),kain=$('.kain'),untai=$('.untai'),lukisC=$('#lukis'),awal=$('.awal'),segel=$('.segel'),cap=$('.segel .cap'),bekas=$('.bekas'),petik=$('.petik'),bilah=$('.bawah');
const berSegel=!!awal&&(window.SITUS.efek||{}).segel!==false&&!window.SITUS.bingkai,hashAwal=location.hash.length>1,panel=[...untai.children].filter(e=>!e.hidden);if(awal&&!berSegel)awal.remove();
const mulaiTengah=jalan.dataset.mulai==='tengah',awalGulir=()=>mulaiTengah?gulirKe(P0.t):0;const TATA=(SITUS.letak||{}).umum||{};
// panel gelap yang tidak diatur sendiri mengikuti letak tulisan bawaan
function arahkan(){for(const e of $$('.babak[data-arah]',untai)){if('sendiri'in e.dataset){e._ikut=null;continue}if(e.dataset.arah==='0'||e._ikut!=null&&e.dataset.arah===e._ikut)e.dataset.arah=e._ikut={kanan:'4',tengah:'5'}[TATA.panel]||'0'}}
let TEPI=.1,HENTI=[];let P0,vw,vh,tp,P,hv,R1,Rm,R0,dpr,L,panjang,c0,c1,hp,mutu=1,ADEGAN=[],TINTA=[],KASUMI=[],ISI=[];
const gambarE=$$('.lukisan',untai).filter(e=>e.dataset.g),MEGA_ON=SITUS.sini==='index.html'&&(SITUS.efek||{}).awan!==false;

/* ---------- ukur ---------- */
// di HP, gambar pasangan masuk ke kolom pertama supaya kolom berikutnya memakai tinggi penuh
function susunHP(){for(const p of $$('.padu',untai)){const k=$('.kolom',p),m=$('.lukisan,.foto:not(.selip)',p);if(!k||!m)continue;if(hp&&m.parentNode!==k)k.prepend(m);else if(!hp&&m.parentNode===k)p.prepend(m)}}
/* Foto dibagi rata ke setiap lajur. Lajur yang isinya lebih sedikit diletakkan di tengah tingginya, dan lajur itu sendiri di tengah album, supaya jumlah ganjil tetap seimbang. */
function albumkan(){for(const a of $$('.album',untai)){a.style.removeProperty('--fh');const F=[...a.children].filter(e=>{e.style.gridRow='';return getComputedStyle(e).display!=='none'}),b=Math.max(1,parseInt(getComputedStyle(a).getPropertyValue('--b'))||2),n=F.length,K=Math.ceil(n/b);if(b<2||!n){a.style.gridTemplateRows='';continue}
  const isi=Array(K).fill(Math.floor(n/K)),luar=[...isi.keys()].sort((x,y)=>Math.abs(y-(K-1)/2)-Math.abs(x-(K-1)/2)||x-y),pakai=Math.max(...isi)+(n%K?1:0);for(let i=0;i<n%K;i++)isi[luar[i]]++;
  a.style.gridTemplateRows='repeat('+2*pakai+',auto)';let q=0;for(const m of isi)for(let i=0;i<m;i++)F[q++].style.gridRow=(pakai-m+1+2*i)+'/span 2';
  // album yang sedikit lebih lebar dari layar dikecilkan supaya terlihat utuh
  const lb=(2*hv-2*TEPI)*P;for(let i=0;i<2&&!hp;i++){const L=a.offsetWidth,g=$('img',F[0]);if(L<=lb||L>lb*1.3||!g)break;a.style.setProperty('--fh',g.offsetHeight*lb/L*.985+'px')}}}
function kolomkan(){
  for(const k of $$('.kolom',untai)){if(k._gaya==null)k._gaya=k.getAttribute('style')||'';k.style.cssText=k._gaya;
    if(!hp&&(TATA.kolom==='lebar'||TATA.jarak>1)){const p=k.closest('.padu'),m=p&&$('.lukisan,.foto:not(.selip)',p);if(m){const a=m.getBoundingClientRect(),b=k.getBoundingClientRect(),muat=(2*hv-2*TEPI)*P,sisa=muat-a.width-Math.max(b.left-a.right,a.left-b.right);if(b.width>sisa&&sisa>280)k.style.width=sisa+'px'}}
    const cw=k.clientWidth,cs=getComputedStyle(k),kg=parseFloat(cs.columnGap)||44;k._cw=cw;k._kg=kg;
    const mx=P-2*(P<420?16:hp?32:46);let n=1;
    // di HP setiap layar diisi penuh dari atas; di komputer kolomnya dibagi rata
    const gb=hp?$$(':scope>.foto,:scope>.lukisan',k):[];for(const m of gb)m.style.zoom='';
    if(hp&&k.offsetHeight>mx){const f0=parseFloat(cs.fontSize);if(gb.length&&k.offsetHeight/mx%1<.24&&k.offsetHeight>mx)for(const m of gb)m.style.zoom=.84;for(const f of[1,.97,.945,.93]){const isi=k.offsetHeight/mx;if(isi%1>.26||isi<=1)break;k.style.fontSize=f0*f+'px'}      // halaman terakhir jangan hanya berisi beberapa baris
      if(gb.length&&k.offsetHeight>mx&&k.offsetHeight/mx<1.13)for(const z of[.74,.64]){for(const m of gb)m.style.zoom=z;if(k.offsetHeight<=mx)break}
      if(k.offsetHeight<=mx)continue;k.style.height=mx+'px';k.style.columnFill='auto';k.style.columnWidth=cw+'px';for(let i=0;i<3;i++){const m=Math.max(1,Math.round((k.scrollWidth+kg)/(cw+kg)));if(m<=n)break;n=m;k.style.width=n*cw+(n-1)*kg+'px'}continue}
    while(k.offsetHeight>mx&&n<14){n++;k.style.columnCount=n;k.style.width=n*cw+(n-1)*kg+'px'}
    // isi yang tidak bisa dipecah jangan sampai terpotong
    if(k.offsetHeight>mx)k.style.fontSize=parseFloat(cs.fontSize)*Math.max(.8,mx/k.offsetHeight)+'px'}
  // kolom tulisan yang bersebelahan rata atas
  for(let i=0;i<panel.length;i++){if(!panel[i].matches('.kolom'))continue;let j=i;while(panel[j+1]&&panel[j+1].matches('.kolom'))j++;if(j>i&&!hp){const G=panel.slice(i,j+1),H=Math.max(...G.map(e=>e.offsetHeight));for(const e of G){e.style.alignSelf='flex-start';e.style.marginTop=(P-H)/2+'px'}}i=j}
  for(const b of $$('.babak>.muncul',untai)){const i=$('.isi',b);if(!i)continue;i.style.fontSize='';let f=1;while(b.offsetHeight>P-44&&f>.78){f-=.04;i.style.fontSize=f+'rem';i.style.lineHeight=1.55}}
}
function ukur(lagi){arahkan();const kakiE=$('.kakiGulungan',untai);if(kakiE&&lagi!==1)kakiE.style.width='';const IDEAL={sempit:420,sedang:500,lebar:600}[TATA.kolom]||500;
  vw=akar.clientWidth;vh=panggung.clientHeight;const gs=getComputedStyle(akar);tp=parseFloat(gs.getPropertyValue('--tp'));P=vh-2*tp;hv=vw/2/P;dpr=Math.min(devicePixelRatio||1,2);hp=vw<700;akar.classList.toggle('sempit',hv<.8);
  R1=parseFloat(gs.getPropertyValue('--r1'));Rm=R1*(hp?.74:.46);R0=Math.min(vh*.17,vw*(hp?.22:.27),150);akar.style.setProperty('--r0',R0+'px');akar.style.setProperty('--sg',R0*1.6+'px');
  // lebar kolom dihitung supaya sejumlah kolom utuh pas mengisi layar di antara dua batang
  const bt=R1*(hp?1.86:1.52),mg=hp?clamp(vw*.078,24,44):clamp(vw*.052,34,104),kg=hp?2*mg:clamp(vw*.056,46,96);TEPI=(bt+mg)/P;const dalam=vw-2*(bt+mg),nk=hp?1:Math.max(1,Math.round((dalam+kg)/(IDEAL+kg)));akar.style.setProperty('--kw',(dalam-(nk-1)*kg)/nk+'px');akar.style.setProperty('--kg',kg+'px');akar.style.setProperty('--dalam',dalam+'px');
  susunHP();albumkan();kolomkan();
  const u=untai.getBoundingClientRect(),kotak=e=>{const b=e.getBoundingClientRect();return{x:(b.left-u.left)/P,y:(b.top-u.top)/P,w:b.width/P,h:b.height/P}};
  L=untai.scrollWidth/P;
  const lama=new Map(ADEGAN.map(a=>[a.el,a.lahir]));
  ADEGAN=gambarE.filter(e=>e.offsetWidth).map((e,i)=>{const d=e.dataset,k=kotak(e),asp=+d.w/+d.h,fx=d.fx?+d.fx:.5,fy=d.fy?+d.fy:.5,q=k.w/k.h;let sx=1,sy=1;if(q<asp)sx=q/asp;else sy=asp/q;const pot=[(1-sx)*fx,(1-sy)*fy,sx,sy];
    const sb=e.previousElementSibling,kiri=e.classList.contains('sambung')&&sb&&sb.offsetWidth?-1:1,nx=e.nextElementSibling,penuh=k.h>.95;
    for(const t of e.querySelectorAll('[data-xy]')){const[a,b]=angka(t.dataset.xy);const X=(a-pot[0])/sx,Y=(b-pot[1])/sy;t.style.left=X*100+'%';t.style.top=Y*100+'%';t.style.display=X<.03||X>.97?'none':''}
    return{el:e,...k,asp,pot,src:'img/'+pilihUkuran(d.g,k.w*P/sx*Math.min(dpr,1.5)),pancar:'pancar'in d,sihir:SIHIR[d.sihir||'emas'],nsihir:d.sihir||'emas',daun:d.daun||'sakura',lebat:d.lebat?+d.lebat:.4,pusar:angka(d.pusar),bulan:angka(d.bulan),alir:d.alir?[...angka(d.alir),0]:undefined,pijar:d.pijar?+d.pijar:1,mega:MEGA_ON&&k.h>.95?{jenis:'pancar'in d?0:e.classList.contains('peta')||e.querySelector('.tanda')?2:1,kuat:+(SITUS.efek||{}).awanU||1}:null,rusakkan:'rusak'in d,tembus:!!e.closest('[data-celup]'),tepi:e.querySelector('.pintu')?[0,0,0,0]:[kiri,1,nx&&nx.classList.contains('sambung')?0:1,1],penuh,lahir:lama.get(e)}});
  const cA={tsukiyomi:[.055,.115,.215],kosei:[.135,.145,.065],yamiyo:[.085,.045,.135]}[akar.dataset.asrama],celup=d=>{return cA||(d.sihir==='hijau'?[.115,.125,.055]:d.sihir==='ungu'?[.085,.045,.135]:angka(d.celup))};      // tinta cokelat bawaan mengikuti warna asrama
  TINTA=$$('[data-celup]',untai).filter(e=>e.offsetWidth).map(e=>{const k=kotak(e),d=e.dataset,lb=hp?.012:.055,w=k.w+2*lb,o={x:k.x-lb,y:0,w,h:1,celup:celup(d),sihir:SIHIR[d.sihir||'emas'],lahir:lama.get(e)};
    if(d.latar){const asp=d.lasp?+d.lasp:1.79,fx=d.fx?+d.fx:.5,fy=d.fy?+d.fy:.5;let sx=1,sy=1;if(w<asp)sx=w/asp;else sy=asp/w;o.pot=[(1-sx)*fx,(1-sy)*fy,sx,sy];o.src='img/'+pilihUkuran(d.latar,w*P*.8);o.arahG=hp||hv<.8?d.arah==='3'?3:1:+(d.arah||0)}return o});
  KASUMI=[];ADEGAN.forEach((a,i)=>{if(!a.penuh||a.pancar||a.el.dataset.awan==='0'||a.el.querySelector('.pintu'))return;const r=(i*37%11)/11;KASUMI.push([a.x+a.w-.10+r*.06,.03,.62+.3*r,i%2,1.1],[a.x+a.w-.02,.965,.7+.4*(1-r),(i+1)%2,1.17]);if(a.tepi[0]>0)KASUMI.push([a.x+.02+r*.08,.95,.7+.3*r,i%2,1.13]);else KASUMI.push([a.x+.2,.985,1.1,1,1.2],[a.x+.22,.0,.9,0,1.1])});if(hp)KASUMI.forEach(k=>k[2]*=.62);if(MEGA_ON)KASUMI=KASUMI.filter(k=>k[1]<.5);      // kaki lukisannya sudah dipenuhi awan
  // awan emas tidak boleh berada di belakang tulisan: digeser menjauh, dikecilkan, atau dibuang kalau tempatnya terlalu sempit
  const TULISAN=$$('.kolom,.rumah,.langkah,.album,.tigaLambang',untai).filter(e=>e.offsetWidth).map(e=>{const k=kotak(e);return[k.x-.05,k.x+k.w+.05]});
  KASUMI=KASUMI.map(k=>{let a=k[0]-k[2]/2,b=k[0]+k[2]/2;for(const[p,q]of TULISAN){if(b<=p||a>=q)continue;if(k[0]<(p+q)/2)b=p;else a=q;if(b-a<.16)return null}const w=Math.min(k[2],b-a);return[k[0]<(a+b)/2?a+w/2:b-w/2,k[1],w,k[3],k[4]]}).filter(Boolean);
  ISI=$$('.muncul',untai).map(e=>({e,...kotak(e),on:e.classList.contains('ada')}));
  panel.forEach(e=>{const k=kotak(e);e._x=k.x;e._w=k.w});
  P0=kotak(panel[0]);P0.t=P0.x+P0.w/2;c0=mulaiTengah||P0.w<2*hv?Math.min(hv,P0.t):hv;
  c1=Math.max(c0,L-hv);panjang=(c1-c0)*P;
  const s=Math.min(dpr,1.5)*mutu;lukisC.width=Math.round(vw*s);lukisC.height=Math.round(P*s);udara.ukur();udara.batas=[0,tp,vw,P];
  const E=Math.min(tp*.55,34,hp?R1*1.5:99);for(const r of [rolKi,rolKa])if(r)r.ukur(2*(tutup&&berSegel?R0:R1)+(tutup&&berSegel?120:60),P,E,dpr);
  HENTI=susunHenti(kotak);
  // di ujung gulungan, panel kaki dilebarkan seperlunya supaya tidak ada kolom yang terpotong di tepi kiri
  if(kakiE&&lagi!==1&&!hp&&c1>c0){const xl=c1-hv+TEPI,b=susunHenti.B.find(b=>b[2]!==kakiE&&(!b[3]||b[2].matches('.babak'))&&b[0]<xl-.015&&b[1]>xl+.015),n=b?b[1]+.02-(c1-hv+TEPI*.62):0;if(n>0&&n<hv*1.7){kakiE.style.width=kakiE.offsetWidth+n*P+'px';return ukur(1)}}
  jalan.style.height=vh+panjang+'px';      // terakhir, supaya gulirnya tidak sempat terpotong saat panel kaki diukur ulang
  if(tanda)tanda();kotor=true;
}
/* ---------- tempat berhenti: setiap halaman berisi kolom, foto, dan panel yang utuh ---------- */
function susunHenti(kotak){const B=[],muat=2*hv-2*TEPI+.012;      // potongan yang tidak boleh terbelah: [kiri, kanan, panel, sendiri]
  for(const e of panel){if(!e.offsetWidth)continue;const k=kotak(e),kl=e.matches('.kolom')?e:e.matches('.padu')?$('.kolom',e):null;
    if(kl){const b=kotak(kl),cw=kl._cw/P,g=kl._kg/P,n=Math.max(1,Math.round((b.w+g)/(cw+g)));if(kl!==e&&!hp){const m=$('.lukisan,.foto:not(.selip)',e);if(m){const q=kotak(m);B.push([q.x,q.x+q.w,e])}}for(let i=0;i<n;i++)B.push([b.x+i*(cw+g),b.x+i*(cw+g)+cw,e])}
    else if(e.matches('.album,.langkahBaris,.tigaLambang')){const L=[...e.children].map(kotak).sort((a,b)=>a.x-b.x);let a=null;for(const q of L){if(a&&q.x<a[1]-.02)a[1]=Math.max(a[1],q.x+q.w);else B.push(a=[q.x,q.x+q.w,e])}
      if(e.matches('.album')&&L.length>1){const x0=Math.min(...L.map(q=>q.x)),x1=Math.max(...L.map(q=>q.x+q.w));if(x1-x0<=muat){while(B.length&&B[B.length-1][2]===e)B.pop();B.push([x0,x1,e])}}}
    else B.push([k.x,k.x+k.w,e,1])}
  B.sort((a,b)=>a[0]-b[0]);susunHenti.B=B;const H=[];for(let i=0;i<B.length;){const[a,z,e,s]=B[i];if(s){const l=z-a;if(l<=2*hv*(e.matches('.lukisan')?1.55:1.3))H.push({c:(a+z)/2,e});else{const N=Math.ceil(l/(2*hv*.92));for(let q=0;q<N;q++)H.push({c:a+hv+q*(l-2*hv)/(N-1),e})}i++;continue}
    let j=i;while(j+1<B.length&&!B[j+1][3]&&B[j+1][1]-a<=muat)j++;H.push({c:(a+B[j][1])/2,e,n:B.slice(i,j+1).map(b=>b[2])});i=j+1}
  return H.map(h=>({...h,c:clamp(h.c,c0,c1)})).filter((h,i,A)=>!i||h.c-A[i-1].c>.03||h.e!==A[i-1].e)}
let anim=0,arahG=0,camHenti=0,jedaH=0,sentuhan=false;const batalH=()=>{anim=0};
function luncurKe(c,lama=760){if(diam){scrollTo({top:gulirKe(c),behavior:'instant'});return}const s0=scrollY,s1=gulirKe(c),t0=performance.now(),id=anim=t0;if(Math.abs(s1-s0)<2)return;const f=w=>{if(anim!==id)return;const t=clamp((w-t0)/lama),e=1-Math.pow(1-t,3.2);scrollTo({top:s0+(s1-s0)*e,behavior:'instant'});if(t<1)requestAnimationFrame(f);else{anim=0;camHenti=c}};requestAnimationFrame(f)}
const terdekat=c=>HENTI.reduce((a,h)=>Math.abs(h.c-c)<Math.abs(a.c-c)?h:a,HENTI[0]);
function rapatkan(){if(tutup||tarik||sentuhan||anim||luncur||SITUS.sunting||!HENTI.length)return;const c=camDari(scrollY),d=c-camHenti,A=HENTI;let h=terdekat(c);
  if(Math.abs(d)>hv*.16){const maju=d>0?A.find(x=>x.c>c-.02&&x.c>camHenti+.02):[...A].reverse().find(x=>x.c<c+.02&&x.c<camHenti-.02);if(maju&&Math.abs(maju.c-c)<hv*1.75)h=maju}
  if(Math.abs(h.c-c)*P>2)luncurKe(h.c,clamp(Math.abs(h.c-c)*620,420,900));else camHenti=h.c}
const tungguH=()=>{clearTimeout(jedaH);if(!anim)jedaH=setTimeout(rapatkan,hp?190:170)};addEventListener('scroll',tungguH,{passive:true});
for(const k of['wheel','touchstart','pointerdown'])addEventListener(k,batalH,{passive:true});addEventListener('touchstart',()=>{sentuhan=true},{passive:true});for(const k of['touchend','touchcancel'])addEventListener(k,()=>{sentuhan=false;tungguH()},{passive:true});
const camDari=s=>c0+s/P,gulirKe=c=>(clamp(c,c0,c1)-c0)*P;

/* ---------- batang ---------- */
let tutup=true,buka=0,asalRot=0,rolKi=null,rolKa=null,kotor=true;const S={ki:0,kr:0,ikat:berSegel?1:0};
const udara=buatUdara($('#udara'));
for(const[k,a]of[['kiri',-1],['kanan',1]])try{const r=buatRol($('.rol.'+k),a,true);if(a<0)rolKi=r;else rolKa=r;if(r)r.muat.then(()=>kotor=true)}catch(e){console.warn(e)}
function letakRol(){
  const f=clamp(c1>c0?(cam-c0)/(c1-c0):0),rk=Math.sqrt(lerp(R1*R1,Rm*Rm,f)),ri=Math.sqrt(lerp(Rm*Rm,R1*R1,f)),e=buka,c=vw/2,Ra=berSegel?R0:R1;
  const xk=lerp(c+(berSegel?0:R1*.8),vw-rk*.86,e),xi=lerp(c-(berSegel?0:R1*.8),ri*.86,e),Rk=lerp(Ra,rk,Math.pow(e,.8)),Ri=lerp(Rm,ri,e);if(tutup)asalRot=xk-c;const gs=(cam-c0)*P,y=tp+P/2,Lc=R0*1.58+26;
  if(rolKa)rolKa.lukis(xk,y,{R:Rk,rot:asalRot+gs,Lc,ki:S.ki,kr:S.kr,ikat:S.ikat,t:waktu});
  if(rolKi){$('.rol.kiri').style.opacity=e>.002||!berSegel?1:0;rolKi.lukis(xi,y,{R:Ri,rot:R0*5-gs,Lc})}
  kain.style.clipPath=tutup?`inset(0 ${Math.max(0,vw-xk)}px 0 ${Math.max(0,xi)}px)`:'';
}

/* ---------- tangan ---------- */
let tahan=false,mulai=0,tarik=null,luncur=0,mx=0,my=0,tmx=0,tmy=0;const tangan={x:9,y:9,z:0,mau:0,sx:0,sy:0},ki=[];
if(berSegel){
  const pegang=()=>{if(mulai)return;if(diam)return langsung();tahan=true;awal.classList.add('tahan')};      // sekali disentuh, segel terus terbuka
  segel.addEventListener('pointerdown',e=>{if(e.button)return;e.preventDefault();pegang()});segel.addEventListener('contextmenu',e=>e.preventDefault());
  segel.addEventListener('keydown',e=>{if(e.key===' '||e.key==='Enter'){e.preventDefault();if(!e.repeat)pegang()}});segel.addEventListener('click',e=>{if(e.detail===0&&!tahan)pegang()});$('.lewat').onclick=()=>langsung();
  const kursor=$('.kursor');awal.addEventListener('pointermove',e=>{if(e.pointerType!=='mouse')return;const b=segel.getBoundingClientRect(),d=Math.hypot(e.clientX-b.left-b.width/2,e.clientY-b.top-b.height/2);awal.classList.toggle('arah',d<b.width*.62);kursor.style.transform=`translate3d(${e.clientX}px,${e.clientY}px,0)`})}
const antar='a,button,input,.kartu';let seretT=-1e9;
panggung.addEventListener('pointerdown',e=>{const q=e.target.closest(antar+(e.pointerType==='mouse'?',.kolom':''));if(tutup||e.button||q&&!q.matches('.pintu'))return;luncur=0;tarik={pintu:!!q,x:e.clientX,y:e.clientY,s:scrollY,j:0,id:e.pointerId,v:0,t:e.timeStamp,lx:e.clientX};tangan.sx=e.clientX;tangan.sy=e.clientY;tangan.mau=1});
addEventListener('pointermove',e=>{tangan.sx=e.clientX;tangan.sy=e.clientY;if(e.pointerType==='mouse'){tangan.mau=1;tmx=e.clientX/vw*2-1;tmy=e.clientY/vh*2-1}
  if(tarik&&e.pointerId===tarik.id){const dx=e.clientX-tarik.x;tarik.j=Math.max(tarik.j,Math.hypot(dx,e.clientY-tarik.y));const dt=Math.max(1,e.timeStamp-tarik.t);tarik.v=tarik.v*.6+(e.clientX-tarik.lx)/dt*.4;tarik.lx=e.clientX;tarik.t=e.timeStamp;if(Math.abs(dx)>8){panggung.classList.add('seret');scrollTo({top:tarik.s-dx*1.1,behavior:'instant'})}}},{passive:true});
const usai=e=>{if(!tarik||e.pointerId!==tarik.id){if(e.pointerType!=='mouse')tangan.mau=0;return}if(e.type==='pointerup'){if(tarik.j>=10)seretT=performance.now();if(tarik.j<10){if(tarik.pintu)tapak(e.clientX,e.clientY);else sihir(e.clientX,e.clientY)}else if(panggung.classList.contains('seret')&&e.timeStamp-tarik.t<80)luncur=clamp(-tarik.v*1.1,-2.6,2.6)}tarik=null;panggung.classList.remove('seret');if(e.pointerType!=='mouse')tangan.mau=0};
addEventListener('pointerup',usai);addEventListener('pointercancel',usai);document.addEventListener('mouseleave',()=>tangan.mau=0);
panggung.addEventListener('wheel',e=>{luncur=0;if(Math.abs(e.deltaX)>Math.abs(e.deltaY)&&!e.ctrlKey){e.preventDefault();scrollBy({top:e.deltaX,behavior:'instant'})}},{passive:false});
addEventListener('keydown',e=>{if(e.target.closest&&e.target.closest('input,.kartu')||tutup)return;const l=e.key==='ArrowRight'?1:e.key==='ArrowLeft'?-1:0;const L=l||(e.key==='PageDown'||e.key===' '&&!e.shiftKey&&!e.target.closest('a,button')?1:e.key==='PageUp'||e.key===' '&&e.shiftKey?-1:0);if(L){e.preventDefault();const c=anim?camHenti:camDari(scrollY),h=L>0?HENTI.find(x=>x.c>c+.03):[...HENTI].reverse().find(x=>x.c<c-.03);if(h){anim=0;camHenti=h.c;luncurKe(h.c)}}});
const dekat=()=>{let b=ADEGAN[0],j=1e9;for(const a of ADEGAN){const d=Math.max(0,a.x-cam,cam-a.x-a.w);if(d<j){j=d;b=a}}return b?{a:b,j}:null};
function sihir(x,y){const Y=(y-tp)/P;if(Y<0||Y>1||diam)return;ki.push({x:cam+(x-vw/2)/P,y:Y,a:0});if(ki.length>6)ki.shift();const d=dekat();udara.percik(x,y,26,1.5,d?d.a.nsihir:'emas');udara.burung(x,y,(.034+Math.random()*.012)*P,Math.random()<.5?-1:1);tapak(x,y)}

/* ---------- pembukaan ---------- */
let asal=null,lahir=0;
function terbang(t){const im=$('.merek img');if(!im)return;const tj=im.getBoundingClientRect();if(!asal)asal=segel.getBoundingClientRect();const e=io(t),ax=asal.left+asal.width/2,ay=asal.top+asal.height/2;cap.style.transform=`translate3d(${lerp(0,tj.left+tj.width/2-ax,e)}px,${lerp(0,tj.top+tj.height/2-ay,e)-Math.sin(e*Math.PI)*vh*.05}px,0) scale(${lerp(1,tj.width/asal.width,e)})`;segel.style.setProperty('--bay',clamp(1-t*4))}
function bentangkan(){if(mulai||!tutup)return;mulai=performance.now();if(berSegel){awal.classList.remove('tahan');awal.classList.add('mulai');udara.percik(vw/2,vh/2,90,2.6)}}
function selesai(){if(!tutup)return;tutup=false;akar.classList.remove('tutup');S.ki=0;S.ikat=0;buka=1;kain.style.clipPath='';if(bekas)bekas.style.opacity=0;ukur();try{sessionStorage.mjpDibuka='1'}catch(_){}
  if(!diam&&berSegel&&ADEGAN[0]){const m=vw/2;for(let i=0;i<3;i++)udara.burung(m+(-.55+i*.2)*Math.min(P,vw),tp+P*(.44-i*.05),(.022+i*.006)*P,1,.5)}}
function langsung(){if(!tutup)return;selesai();if(!lahir)lahir=performance.now()}

/* ---------- lompat ke bagian ---------- */
const nyata=e=>{while(e&&!e.offsetWidth)e=e.nextElementSibling;return e};
function lompat(id,halus=true){const e=nyata(document.getElementById(id));if(!e)return false;const kl=hp&&(e.matches('.kolom')?e:e.matches('.padu')&&$('.kolom',e)),b=(kl||e).getBoundingClientRect(),u=untai.getBoundingClientRect(),ak=!hp&&e.matches('.padu')&&e.lastElementChild.getBoundingClientRect(),x=(b.left-u.left)/P,w=(kl?kl._cw:ak?ak.right-b.left:b.width)/P;
  const tj=HENTI.find(h=>h.e===e||h.n&&h.n.includes(e)||h.e.contains(e)),c=tj?tj.c:w<2*hv-(R1*3.4)/P?x+w/2:x+hv-TEPI,s=gulirKe(c),jauh=Math.abs(s-scrollY)>vw*2.4;luncur=0;
  const pindah=()=>{camHenti=c;scrollTo({top:s,behavior:'instant'});cam=camL=clamp(camDari(s),c0,c1);F=Math.max(F,cam-hv*.9);kotor=true};
  if(!halus||diam)pindah();else if(jauh){anim=0;camHenti=c;kain.classList.add('lompat');setTimeout(()=>{pindah();kain.classList.remove('lompat')},280)}else{anim=0;camHenti=c;luncurKe(c)}
  history.replaceState(null,'','#'+id);return true}
document.addEventListener('click',e=>{const a=e.target.closest('a[href^="#"]');if(!a)return;const id=decodeURIComponent(a.getAttribute('href').slice(1));if(lompat(id)){e.preventDefault();tutupDaftar();const t=document.getElementById(id);t.setAttribute('tabindex','-1');t.style.outline='none';setTimeout(()=>t.focus({preventScroll:true}),320)}});
addEventListener('hashchange',()=>lompat(decodeURIComponent(location.hash.slice(1))));
untai.addEventListener('focusin',e=>{if(tutup)return;const b=e.target.getBoundingClientRect();untai.parentElement.scrollLeft=0;panggung.scrollLeft=0;if(b.left<R1*2||b.right>vw-R1*2){const u=untai.getBoundingClientRect();if(b.width<vw)scrollTo({top:gulirKe((b.left+b.width/2-u.left)/P),behavior:'instant'})}});
kain.addEventListener('scroll',()=>{kain.scrollLeft=0;kain.scrollTop=0});

/* ---------- bilah bawah: daftar isi dan penanda ---------- */
let bab=[],tanda=null;const daftarE=document.createElement('nav');daftarE.className='isiDaftar';daftarE.hidden=true;daftarE.setAttribute('aria-label','Daftar isi halaman');
const tutupDaftar=()=>{daftarE.hidden=true;const b=$('.bawah .buka');if(b)b.setAttribute('aria-expanded',false)};
if(bilah){
  bab=$$('[data-nama]',untai).filter(e=>!e.closest('[hidden]'));daftarE.innerHTML=bab.map(b=>`<a href="#${b.id}"${'bab'in b.dataset?' class="bab"':''}>${b.dataset.nama}</a>`).join('');document.body.append(daftarE);
  bilah.innerHTML='<button type="button" class="buka" aria-expanded="false"><i></i>'+MJP.kata('daftarIsi')+'</button><div class="laju" aria-hidden="true"><i></i></div><span class="kini"></span>';
  const tb=$('.buka',bilah),lj=$('.laju',bilah);tb.onclick=()=>{daftarE.hidden=!daftarE.hidden;tb.setAttribute('aria-expanded',!daftarE.hidden);if(!daftarE.hidden){const d=$('.di',daftarE);if(d)d.scrollIntoView({block:'nearest'})}};
  document.addEventListener('click',e=>{if(!daftarE.hidden&&!e.target.closest('.isiDaftar,.buka'))tutupDaftar()});addEventListener('keydown',e=>{if(e.key==='Escape'&&!daftarE.hidden){tutupDaftar();tb.focus()}});
  let g=null;const geser=e=>{const b=lj.getBoundingClientRect();luncur=0;scrollTo({top:clamp((e.clientX-b.left)/b.width)*panjang,behavior:'instant'})};lj.addEventListener('pointerdown',e=>{g=1;lj.setPointerCapture(e.pointerId);geser(e)});lj.addEventListener('pointermove',e=>g&&geser(e));lj.addEventListener('pointerup',()=>g=null);lj.style.touchAction='none';
  tanda=()=>{const u=untai.getBoundingClientRect();bab.forEach(b=>b._bx=((nyata(b)||b).getBoundingClientRect().left-u.left)/P);$$('s',lj).forEach(s=>s.remove());bab.filter(b=>'bab'in b.dataset||bab.length<14).forEach(b=>{const s=document.createElement('s');s.style.left=clamp((b._bx+hv*.5-c0)/(c1-c0||1))*100+'%';lj.append(s)})}}
let babKini=null;
function perbaruiBilah(){if(!bilah||!bab.length)return;$('.laju i',bilah).style.left=clamp((cam-c0)/(c1-c0||1))*100+'%';let k=bab[0];for(const b of bab)if(b._bx<cam+hv*.12)k=b;if(k!==babKini){babKini=k;$('.kini',bilah).textContent=k.dataset.nama;$$('a',daftarE).forEach((a,i)=>a.classList.toggle('di',bab[i]===k))}}

/* ---------- putaran gambar ---------- */
let G=null,cam=0,camL=0,To=0,F=-9,waktu=0,lalu=0,siap=false,rata=16,nn=0,ganti=0,sayu=0;const kiA=new Float32Array(18);
function bingkai(w){
  requestAnimationFrame(bingkai);if(document.hidden){lalu=0;return}
  const ms=lalu?Math.min(w-lalu,tutup?400:60):16,dt=Math.min(ms,60)/16.67,sd=ms/1000;lalu=w;if(!diam)waktu+=Math.min(sd,.06);
  if(tutup){
    if(berSegel&&!mulai){S.ki=clamp(S.ki+(tahan?ms/1100:-ms/700));awal.style.setProperty('--ki',S.ki);S.kr=S.ki*S.ki*P*.62+R0*.4*S.ki;
      if(tahan){const q=S.ki;if(Math.random()<.5+.5*q)udara.percik(vw/2+(Math.random()-.5)*R0*1.7,vh/2+(Math.random()-.5)*S.kr*1.5,1+(q*3|0),.6+q*.7);if(q>=1&&siap)bentangkan()}}
    else if(berSegel){const e=(w-mulai)/1000;S.ikat=clamp(1-e/.62);S.kr=P*.9+e*900;S.ki=clamp(1-(e-.7)/1.1);buka=io(clamp((e-.5)/2.3));awal.style.setProperty('--ki',clamp(1-e/.5));
      if(e<.7)udara.percik(vw/2+(Math.random()-.5)*R0*1.8,vh/2+(Math.random()<.5?-1:1)*R0*1.02,3,.9);if(buka>.02&&buka<.97)for(const k of[-1,1])if(Math.random()<.7)udara.percik(vw/2+k*(vw/2)*buka,tp+Math.random()*P,1,.6);
      bekas.style.opacity=.8*sst(.6,1.3,e)*(1-sst(1.9,3.1,e));if(e>1.35&&!lahir)lahir=w;terbang(clamp((e-.5)/1.5));if(e>=2.8)selesai()}
    else if(mulai){const e=(w-mulai)/1000;buka=io(clamp(e/1.05));if(e>.3&&!lahir)lahir=w;if(e>=1.05)selesai()}
    else if(siap)bentangkan()}
  if(luncur&&!tarik){scrollBy({top:luncur*ms,behavior:'instant'});luncur*=Math.exp(-ms/340);if(Math.abs(luncur)<.02)luncur=0}
  const tuju=clamp(camDari(scrollY),c0,c1);cam=diam?tuju:cam+(tuju-cam)*(1-Math.exp(-sd*(tarik?16:6.5)));if(Math.abs(tuju-cam)<.0002)cam=tuju;const gs=(cam-camL)*P;camL=cam;
  if(lahir){const e=(w-lahir)/1000,cp=berSegel?1:1.7;To=diam?9:(e*.42+Math.max(0,e-1.3)*.38)*cp;
    if(SITUS.sunting)F=1e6;if(e>(berSegel?2.6:.7)||diam){F=Math.max(F,cam+hv*.35);if(F<cam+hv+.9)F=diam?cam+hv+3:F+sd*(.42+.7*Math.max(0,cam+hv*.8-F))}
    if(petik){petik.classList.toggle('ada',e>(berSegel?4.2:1.8)&&Math.abs(cam-awalCam)<.06&&!sayu);if(Math.abs(cam-awalCam)>.2)sayu=1}
    const kiri=cam-hv,kanan=cam+hv;for(const t of ISI){if(t.on)continue;const nama=t.e.closest('[data-pancar]'),ok=nama?e>(berSegel?2.6:.9):F>t.x+Math.min(.3,t.w*.4);if((ok||diam)&&t.x<kanan-.08&&t.x+t.w>kiri){t.on=true;t.e.classList.add('ada');if(diam)t.e.classList.add('jadi')}}}
  if(nn%8===0){const dkt=hv*2.6,buang=hv*7+3;const simpan=new Set();for(const a of ADEGAN){const d=Math.max(0,a.x-cam-hv,cam-hv-a.x-a.w);if(d<buang)simpan.add(a.src);if(G&&d<dkt+(a.x>cam?hv*1.5:0)&&(siap||a===ADEGAN[0]||d<.1))G.muat(a.src,a.alir)}for(const a of TINTA)if(a.src){const d=Math.max(0,a.x-cam-hv,cam-hv-a.x-a.w);if(d<buang)simpan.add(a.src);if(G&&d<dkt&&siap)G.muat(a.src)}if(G&&nn%120===0)G.lepas(simpan);
    for(const e of panel){const far=e._x>cam+hv*3+1||e._x+e._w<cam-hv*3-1;if(far!==e._j){e._j=far;e.classList.toggle('jauh',far)}}perbaruiBilah()}
  if(lahir)for(const a of ADEGAN)if(!a.on&&(a.pancar?(w-lahir)/1000>(berSegel?2.6:1):F>a.x+a.w*.6)){a.on=true;a.el.classList.add('ada')}
  for(const a of ADEGAN)if(a.rusakkan)a.rusak=.85*sst(a.x-hv*.1,a.x+a.w*.35,cam)*(1-sst(a.x+a.w*.72,a.x+a.w+hv*.6,cam));
  mx+=(tmx-mx)*(1-Math.exp(-sd*3));my+=(tmy-my)*(1-Math.exp(-sd*3));
  const hx=cam+(tangan.sx-vw/2)/P,hy=(tangan.sy-tp)/P;if(tangan.z<.02){tangan.x=hx;tangan.y=hy}tangan.x+=(hx-tangan.x)*(1-Math.exp(-sd*12));tangan.y+=(hy-tangan.y)*(1-Math.exp(-sd*12));tangan.z+=((tutup?0:tangan.mau)-tangan.z)*(1-Math.exp(-sd*5));
  for(const k of ki)k.a+=sd;for(let i=0;i<6;i++){const k=ki[i];kiA[i*3]=k?k.x:0;kiA[i*3+1]=k?k.y:0;kiA[i*3+2]=k&&k.a<9?k.a:-1}
  if(G)G.gambar({cam,hv,t:waktu,To,F,mx:diam?0:mx,my:diam?0:my,tx:tangan.x,ty:tangan.y,tz:tangan.z,ki:kiA,adegan:ADEGAN,tinta:TINTA,kasumi:KASUMI,diam,umur:lahir?(w-lahir)/1000:0,awan:lahir?diam?1:sst(berSegel?2.4:.9,berSegel?5:2.6,(w-lahir)/1000):0});
  untai.style.transform=`translate3d(${vw/2-cam*P}px,0,0)`;
  if(tutup||kotor||Math.abs(gs)>.01){letakRol();kotor=false}
  const d=dekat(),leb=d?d.a.lebat*(1-.5*clamp(d.j/.7)):.45;udara.lukis(dt,gs,d?d.a.daun:'sakura',tutup||diam?0:(hp?26:54)*leb);
  nn++;rata=rata*.94+Math.min(ms,120)*.06;if(!tutup&&nn>120&&rata>27&&mutu>.5&&w-ganti>1800){ganti=w;mutu*=.82;ukur();rata=18}
}
let awalCam=0;
function mulaiSemua(){
  history.scrollRestoration='manual';
  const lewati=!berSegel||hashAwal||(()=>{try{const n=performance.getEntriesByType('navigation')[0];return sessionStorage.mjpDibuka==='1'&&!(n&&n.type==='reload')}catch(_){return false}})();
  ukur();const s0=awalGulir();scrollTo(0,s0);cam=camL=camDari(s0);awalCam=camHenti=cam;
  try{G=buatMesin(lukisC,{mega:MEGA_ON})}catch(e){console.warn(e);G=null}
  const datar=()=>{G=null;akar.classList.add('datar');for(const a of ADEGAN)if(!$('.cadang',a.el)){const i=new Image();i.className='cadang';i.loading='lazy';i.alt='';i.src=a.src;a.el.prepend(i)}for(const e of $$('[data-latar]',untai))e.style.setProperty('--latar',`url(img/${e.dataset.latar}-k.webp)`);siap=true};
  const mulaiLah=()=>{if(siap)return;siap=true;if(berSegel&&lewati||SITUS.sunting)langsung();if(hashAwal){const j=()=>{F=Math.max(F,cam-hv);lompat(decodeURIComponent(location.hash.slice(1)),false);awalCam=99};j();setTimeout(j,1200)}};
  if(G){lukisC.addEventListener('webglcontextlost',e=>{e.preventDefault();datar()});const p=ADEGAN[0]&&ADEGAN[0].el===panel[0]?ADEGAN[0]:null;Promise.all([G.siap,hurufSiap.then(()=>{if(!siap){ukur();const s=awalGulir();scrollTo({top:s,behavior:'instant'});cam=camL=camDari(s);awalCam=camHenti=cam}})]).then(()=>p&&!hashAwal?Promise.race([G.muat(p.src,p.alir),new Promise(r=>setTimeout(r,6000))]):0).then(mulaiLah,()=>{datar();mulaiLah()})}else{datar();siap=false;mulaiLah()}
  // ukur ulang tanpa menggeser bacaan: pegang panel yang sedang dilihat
  const ulang=()=>{const p=panel.find(e=>e._x+e._w>cam)||panel[0],f=(cam-p._x)/(p._w||1),awal=Math.abs(cam-awalCam)<.02&&!hashAwal;ukur();const c=awal?mulaiTengah?P0.t:c0:p._x+f*p._w;scrollTo({top:gulirKe(c),behavior:'instant'});cam=camL=clamp(c,c0,c1);if(awal)awalCam=cam;camHenti=cam;tungguH()};
  let tt;addEventListener('resize',()=>{clearTimeout(tt);tt=setTimeout(()=>{if(akar.clientWidth!==vw||Math.abs(panggung.clientHeight-vh)>=2)ulang()},120)});
  if(window.ResizeObserver){let t2;new ResizeObserver(()=>{clearTimeout(t2);t2=setTimeout(()=>{if(Math.abs(untai.scrollWidth/P-L)>.004||ubahLetak())ulang()},60)}).observe(untai);for(const e of panel)ro(e)}
  function ro(e){(ro.o=ro.o||new ResizeObserver(()=>{clearTimeout(ro.t);ro.t=setTimeout(()=>{if(Math.abs(untai.scrollWidth/P-L)>.004||ubahLetak())ulang()},60)})).observe(e)}
  function ubahLetak(){const u=untai.getBoundingClientRect();return ADEGAN.some(a=>Math.abs((a.el.getBoundingClientRect().left-u.left)/P-a.x)>.004)}
  if(document.fonts)document.fonts.ready.then(ulang);
  for(const e of $$('.muncul',untai))e.addEventListener('transitionend',v=>{if(v.target===e&&e.classList.contains('ada'))e.classList.add('jadi')});
  requestAnimationFrame(bingkai);
}
addEventListener('pageshow',e=>{if(e.persisted)lalu=0});
const hurufSiap=(()=>{if(!document.fonts||!document.fonts.load)return Promise.resolve();const s=[...new Set((untai.textContent+(awal?awal.textContent:'')).replace(/\s/g,''))].join('');return Promise.race([Promise.all(['600 20px "Cormorant SC"','500 20px "Cormorant Garamond"','600 20px "Cormorant Garamond"','500 17px "Shippori Mincho"','700 17px "Shippori Mincho"','400 40px "Yuji Boku"'].map(f=>document.fonts.load(f,s).catch(()=>0))),new Promise(r=>setTimeout(r,3500))])})();
// dasar gulungan ikut dihinggapi salju atau daun, sepotong demi sepotong mengikuti kertasnya
const DASARNYA={};MJP.permukaan.push(()=>{const o=[],i0=Math.floor((cam-hv)*2),i1=Math.ceil((cam+hv)*2);for(let i=i0;i<i1;i++)o.push({kunci:DASARNYA[i]||(DASARNYA[i]={}),x:vw/2+(i/2-cam)*P,y:tp+P-9,w:P/2,sambung:1,dunia:i*P/2,maks:13});return o});
window.MJP.susur={lompat,get s(){return{cam,To,F,L,hv,P,rata,mutu,siap,buka,tutup,n:ADEGAN.length,c0,c1}},udara,ukur,luncurKe,get henti(){return HENTI},get bab(){return babKini&&babKini.id},get ADEGAN(){return ADEGAN},get hp(){return hp}};
mulaiSemua();

/* ---------- pintu ruang: ditekan untuk membuka, ditekan lagi untuk menutup. Terbuka sendiri saat pengunjung berhenti di depannya. ---------- */
const pintu=$$('.pintu').map(b=>({b,f:b.closest('.lukisan'),n:0,tahan:false,nama:(b.getAttribute('aria-label')||'').replace(/^(buka|tutup) pintu\s*/i,'')}));
if(pintu.length){const terbuka=p=>p.f.classList.contains('terbuka'),sebut=p=>{const l=MJP.kata(terbuka(p)?'tutupPintu':'bukaPintu');p.b.setAttribute('aria-expanded',terbuka(p));p.b.setAttribute('aria-label',(l+' '+p.nama).trim());p.b.title=l};
  const percik=(p,celah)=>{const r=p.f.getBoundingClientRect(),x=r.left+r.width/2;if(diam||x<0||x>innerWidth)return;if(!celah)return udara.percik(x,r.top+r.height/2,40,2.2);for(let i=0;i<9;i++)udara.percik(x,r.top+r.height*(i+.5)/9,4,.9)};
  // tahan: ditutup dengan tangan, jadi tidak terbuka sendiri lagi sampai pintunya meninggalkan layar
  const atur=(p,buka)=>{if(terbuka(p)===buka)return;clearTimeout(p.jam);p.f.classList.remove('rapat');p.f.classList.toggle('terbuka',buka);p.f.classList.toggle('menutup',!buka);p.tahan=!buka;p.n=0;sebut(p);if(buka)percik(p);else p.jam=setTimeout(()=>{p.f.classList.remove('menutup');p.f.classList.add('rapat');percik(p,1)},diam?0:900)};
  pintu.forEach(p=>{sebut(p);p.b.onclick=()=>{if(performance.now()-seretT>80)atur(p,!terbuka(p))}});
  setInterval(()=>{if(tutup)return;const sendiri=(window.SITUS.efek||{}).pintuOtomatis!==false||diam;for(const p of pintu){const r=p.f.getBoundingClientRect(),m=r.left+r.width/2;if(r.right<0||r.left>vw)p.tahan=false;if(!sendiri||p.tahan||terbuka(p))continue;if(m>vw*.12&&m<vw*.80){if(++p.n>=(diam?1:4))atur(p,true)}else p.n=0}},260)}
})();
