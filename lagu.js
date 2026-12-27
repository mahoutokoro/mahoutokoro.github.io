/* Musik yang tidak terputus saat berpindah halaman. Dimuat suasana.js.
   Peramban mematikan semua suara setiap kali halaman berganti. Karena itu, selama musik menyala, halaman berikutnya dibuka di dalam bingkai
   sepenuh layar (panggung) di atas jendela yang sama: pemutarnya tetap hidup di jendela luar, sedangkan isi, alamat, judul, dan tombol kembali
   tetap berjalan seperti pindah halaman biasa. Kalau musiknya dimatikan, tautan bekerja seperti biasa tanpa panggung. */
(()=>{
const {$,akar,diam,clamp}=MJP,S=window.SITUS||{},M=Object.assign({aktif:true,otomatis:true,volume:.5,lagu:{}},S.musik),tm=$('.tombolMusik'),laguIni=(M.lagu||{})[S.sini]||(M.lagu||{}).utama||'';
if(S.bingkai||S.sunting){if(tm)tm.remove();return}
// jam milik jendela luar; nomornya dicatat supaya tidak ikut dimatikan saat halaman pertama dibekukan
const LUAR=S.dalam?parent:window,TETAP=new Set(),jT=LUAR.setTimeout.bind(LUAR),jI=LUAR.setInterval.bind(LUAR),jC=LUAR.clearInterval.bind(LUAR);
const nanti=(f,ms)=>{const i=jT(()=>{TETAP.delete(i);f()},ms);TETAP.add(i);return i},ulangi=(f,ms)=>{const i=jI(f,ms);TETAP.add(i);return i},stop=i=>{jC(i);TETAP.delete(i)};

/* ---------- pemutar: hanya satu, tinggal di jendela luar ---------- */
function buatPemutar(){
  const A=new Audio();A.loop=true;A.preload='auto';let mati=!M.otomatis,tunggu=false,kini='',naik=0,urut=0,rusak=false;const B=new Map();let POS={};
  try{const k=localStorage.mjpMusik;if(k)mati=k==='mati'}catch(_){}
  try{const s=JSON.parse(sessionStorage.mjpLagu||'0');if(s&&s.p&&Date.now()-s.w<18e5)POS=s.p}catch(_){}      // dimuat ulang: lanjut dari detik yang sama
  const catat=()=>{if(kini&&A.currentTime)POS[kini]=A.currentTime},simpan=()=>{catat();try{sessionStorage.mjpLagu=JSON.stringify({p:POS,w:Date.now()})}catch(_){}};
  const pudar=(ke,l)=>new Promise(y=>{stop(naik);const d=A.volume,t0=performance.now();if(Math.abs(d-ke)<.005){A.volume=ke;y();return}naik=ulangi(()=>{const t=Math.min(1,(performance.now()-t0)/l);A.volume=clamp(d+(ke-d)*t);if(t>=1){stop(naik);y()}},40)});
  const kabar=()=>{try{o.tampil&&o.tampil()}catch(_){}};
  // Lagu disimpan sebagai data (bukan berkas audio) supaya program pengunduh milik pengunjung tidak menyambarnya dan menawarkan unduhan
  const alamat=l=>{if(!B.has(l))B.set(l,(async()=>{if(!/\.json$/.test(l))return new URL(l,location.href).href;const r=await fetch(l,{cache:'force-cache'});if(!r.ok)throw Error('lagu');const j=await r.json();return URL.createObjectURL(await(await fetch('data:'+j.jenis+';base64,'+j.isi)).blob())})().catch(e=>{B.delete(l);throw e}));return B.get(l)};
  function putar(){if(mati||!A.src||document.hidden)return;const mulai=A.paused;if(mulai)A.volume=0;const p=A.play();if(p)p.then(()=>{tunggu=false;if(mati){A.pause();return}pudar(clamp(+M.volume),mulai?900:400);kabar()}).catch(e=>{if(!mati&&e.name==='NotAllowedError')tunggu=true;kabar()})}
  // lagu yang sama diteruskan; lagu yang berbeda berganti halus dan mengingat detik terakhirnya
  async function pasang(l){const no=++urut;if(l===kini){if(l&&(A.paused||A.volume<M.volume))putar();return}catat();if(kini&&!A.paused)await pudar(0,650);if(no!==urut)return;A.pause();kini=l;rusak=false;if(!l||mati){A.removeAttribute('src');kabar();return}      // selama dimatikan, lagunya tidak diunduh
    try{const u=await alamat(l);if(no!==urut)return;A.addEventListener('loadedmetadata',()=>{const t=POS[l];if(t&&A.duration)A.currentTime=t%A.duration},{once:true});A.src=u;putar()}catch(e){if(no!==urut)return;console.warn('musik: '+e.message);rusak=true;kini='';kabar()}}
  const o={tampil:null,pasang,catat:simpan,get mati(){return mati},get rusak(){return rusak},get s(){return{mati,tunggu,bunyi:!A.paused,t:A.currentTime,v:A.volume,lagu:kini}},
    sentuh(){if(tunggu&&!mati)putar()},
    saklar(){if(tunggu&&!mati){putar();return}mati=!mati;try{localStorage.mjpMusik=mati?'mati':'nyala'}catch(_){}kabar();if(mati){tunggu=false;pudar(0,450).then(()=>{if(mati)A.pause();kabar()})}else if(A.src)putar();else{const l=kini;kini='';pasang(l||laguIni)}}};
  addEventListener('pagehide',simpan);document.addEventListener('visibilitychange',()=>{simpan();if(mati||tunggu)return;if(document.hidden)pudar(0,300).then(()=>{if(document.hidden)A.pause()});else putar()});
  A.addEventListener('error',()=>{if(!A.getAttribute('src'))return;rusak=true;tunggu=false;kabar()});return o}
let P;try{P=S.dalam?LUAR.MJPpanggung.pemutar:buatPemutar()}catch(e){console.warn(e);if(tm)tm.remove();return}

/* ---------- tombol di palang atas ---------- */
if(tm){if(!M.aktif||!laguIni)tm.remove();else{const tulis=()=>{const s=P.s,n=!s.mati,k=MJP.kata(n?'musikNyala':'musikMati');tm.hidden=P.rusak;tm.setAttribute('aria-pressed',n);tm.setAttribute('aria-label',k);tm.title=k;tm.classList.toggle('mati',!n);tm.classList.toggle('bunyi',n&&s.bunyi)};P.tampil=tulis;tulis();tm.onclick=e=>{e.stopPropagation();P.saklar()}}}
for(const k of['pointerup','touchend','click','keydown'])addEventListener(k,e=>{if(!(e.target.closest&&e.target.closest('.tombolMusik')))P.sentuh()},true);      // peramban baru mengizinkan suara setelah layar disentuh
P.pasang(M.aktif?laguIni:'');MJP.musik={get s(){return P.s}};
if(!M.aktif&&!S.dalam)return;

/* ---------- panggung: halaman berikutnya dibuka tanpa mematikan jendela ini ---------- */
function buatPanggung(){
  let kini=null,beku=false,no=0,garis=null;const isi=()=>kini?kini.contentWindow:window,tidur=ms=>new Promise(y=>nanti(y,ms)),catatY=()=>{let y=0;try{y=isi().scrollY}catch(_){}history.replaceState({mjp:1,y},'',location.href)};
  const lepasGL=d=>{for(const c of d.querySelectorAll('#lukis,.rol')){try{const g=c.getContext('webgl2')||c.getContext('webgl'),x=g&&g.getExtension('WEBGL_lose_context');x&&x.loseContext()}catch(_){}}};
  // halaman pertama sudah tertutup panggung: semua gerakannya dihentikan supaya tidak memakan tenaga
  const bekukan=()=>{if(beku)return;beku=true;const tahan=e=>e.stopImmediatePropagation();for(const k of['webglcontextlost','resize','scroll','pointermove','pointerdown','pointerup','pointercancel','click','wheel','keydown','touchstart','touchend','hashchange','mouseleave'])addEventListener(k,tahan,true);
    window.requestAnimationFrame=()=>0;const akhir=jT(()=>{},0);for(let i=1;i<=akhir;i++)if(!TETAP.has(i)){clearTimeout(i);clearInterval(i)}window.setTimeout=window.setInterval=()=>0;lepasGL(document);document.body.replaceChildren();akar.classList.remove('menuBuka');akar.style.cssText+=';overflow:hidden;height:100%';document.body.style.cssText='margin:0;height:100%;overflow:hidden'};

  const samakan=()=>{try{const w=kini.contentWindow,d=w.document;if(w.location.href==='about:blank')return;if(w.location.href!==location.href)history.replaceState(history.state,'',w.location.href);if(d.title)document.title=d.title;const a=$('meta[name=theme-color]'),b=d.querySelector('meta[name=theme-color]');if(a&&b)a.content=b.content}catch(_){}};
  const siapkah=w=>{try{if(w.location.href==='about:blank'||!w.MJP||w.document.readyState==='loading')return false;const d=w.document;return w.MJP.susur?w.MJP.susur.s.siap:d.readyState==='complete'||!!w.MJP.acuan&&(!d.fonts||d.fonts.status==='loaded')}catch(_){return false}};
  async function ke(u,o={}){const ini=++no;P.catat();if(!o.sejarah){catatY();history.pushState({mjp:1,y:0},'',u)}
    const f=document.createElement('iframe');f.title='Halaman';f.allow='fullscreen';f.style.cssText='position:fixed;inset:0;width:100%;height:100%;border:0;margin:0;z-index:2147483000;opacity:0;background:#0b090a;transition:opacity '+(diam?'0s':'.5s ease');akar.append(f);f.contentWindow.location.replace(u);      // bukan lewat src: peramban menolak bingkai yang alamatnya sama dengan jendela luarnya
    if(!garis){garis=document.createElement('div');garis.style.cssText='position:fixed;z-index:2147483600;left:0;top:0;width:100%;height:2px;pointer-events:none;opacity:0;transform-origin:0 50%;background:linear-gradient(90deg,#d2a98400,#f3d9b4)';akar.append(garis)}
    const g=garis.animate([{opacity:0,transform:'scaleX(0)'},{opacity:0,transform:'scaleX(.05)',offset:.06},{opacity:1,transform:'scaleX(.5)',offset:.3},{opacity:1,transform:'scaleX(.96)'}],{duration:4200,easing:'ease-out',fill:'forwards'});
    const t0=performance.now();while(ini===no&&performance.now()-t0<(siapkah(f.contentWindow)?0:4500)){if(siapkah(f.contentWindow))break;await tidur(50)}
    g.cancel();if(ini!==no){lepasGL2(f);f.remove();return}
    const lama=kini;kini=f;samakan();f.addEventListener('load',samakan);if(o.y){for(let i=0;i<14&&ini===no;i++){try{f.contentWindow.scrollTo({top:o.y,behavior:'instant'});if(Math.abs(f.contentWindow.scrollY-o.y)<4)break}catch(_){}await tidur(90)}}
    f.style.opacity=1;try{f.contentWindow.focus()}catch(_){}await tidur(diam?20:540);if(lama){lepasGL2(lama);lama.remove()}else bekukan()}
  const lepasGL2=f=>{try{lepasGL(f.contentDocument)}catch(_){}};
  addEventListener('popstate',e=>{if(!beku&&!kini&&!(e.state&&e.state.mjp))return;ke(location.href,{sejarah:1,y:e.state&&e.state.y})});
  return{ke,samakan,pemutar:P,get aktif(){return !!kini}}}
if(!S.dalam)window.MJPpanggung=buatPanggung();
const G=LUAR.MJPpanggung;if(S.dalam){const r=history.replaceState.bind(history);history.replaceState=(...a)=>{r(...a);G.samakan()};addEventListener('hashchange',()=>G.samakan())}

/* ---------- tautan ---------- */
document.addEventListener('click',e=>{if(e.defaultPrevented||e.button||e.ctrlKey||e.metaKey||e.shiftKey||e.altKey)return;const a=e.target.closest&&e.target.closest('a[href]');if(!a||a.hasAttribute('download')||a.target&&a.target!=='_self')return;
  const u=new URL(a.href,location.href),map=x=>x.replace(/[^/]*$/,'');if(u.hash&&u.href.split('#')[0]===location.href.split('#')[0])return;
  const situs=u.origin===location.origin&&map(u.pathname)===map(location.pathname)&&/(\.html|\/)$/.test(u.pathname)&&!/developer\.html$/.test(u.pathname);
  if(situs&&(S.dalam||!P.mati)){e.preventDefault();G.ke(u.href)}else if(!situs&&S.dalam&&/^https?:$/.test(u.protocol)){e.preventDefault();LUAR.location.href=u.href}});
})();
