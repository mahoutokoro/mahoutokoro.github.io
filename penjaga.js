/* Dijalankan paling awal di setiap halaman, sesudah data/situs.js.
   Tugasnya: menyiapkan pengaturan, memasang warna, dan mengalihkan pengunjung dari halaman yang sedang ditutup. */
(()=>{
const S=window.SITUS=Object.assign({menu:[],halaman:{},perawatan:{},musim:{},musik:{},efek:{},warna:{},kaki:{},kata:{},pengumuman:{},tata:{}},window.SITUS);
const f=decodeURIComponent(location.pathname.split('/').pop()||'index.html'),waktu=t=>Date.parse(t||'')||0;
S.sini=/\.html$/.test(f)?f:f+'.html';
S.dev=(()=>{try{return JSON.parse(localStorage.mjpDev||'0').s>Date.now()}catch(_){return false}})();   // pengelola yang sedang masuk boleh melihat halaman tertutup
S.status=h=>{const p=S.halaman[h]||{},r=S.perawatan,n=Date.now();
  if(r.aktif&&!(r.otomatis&&r.selesai&&waktu(r.selesai)<=n)&&!(r.kecuali||[]).includes(h))return'perawatan';
  return p.status==='tutup'&&!(p.buka&&waktu(p.buka)<=n)?'tutup':'buka'};
const gaya=document.documentElement.style,W=S.warna;
if(W.merah&&W.merah!=='#7c0603'){gaya.setProperty('--merah',W.merah);gaya.setProperty('--c',W.merah)}
if(W.emas&&W.emas!=='#d2a984'){gaya.setProperty('--emas',W.emas);gaya.setProperty('--emas2',`color-mix(in srgb,${W.emas},#fff 38%)`)}
// tata letak dari ruang developer dipasang sebagai atribut dan variabel di <html>
{const L=(S.musik||{}).lagu||{};for(const k in L)L[k]=String(L[k]||'').replace(/^audio\/(utama|tsukiyomi|kosei|yamiyo)\.m4a$/,'data/lagu-$1.json')}      // nama lagu di versi lama
/* ---- perapi data: apa pun cara mengetiknya, tampilannya selalu sama ---- */
const bersihT=s=>String(s==null?'':s).normalize('NFKC').replace(/[\u200b-\u200f\ufeff]/g,'').replace(/\s+/g,' ').trim(),besar=k=>k.replace(/^([^\p{L}]*)(\p{L})/u,(_,a,b)=>a+b.toUpperCase());
const TETAPJ=/^(JP|MJP|IC|OOC|SOA|SDP|DM|FHP|GP|RP|GMT|II|III|IV|VI|VII|VIII|IX|X{1,3})$/,KECILJ=/^(dan|yang|di|dari|untuk|atau|dengan|of|the|and|in|no|to)$/;
const tgl=s=>{s=bersihT(s);let y,m,d,x;if(x=/^(\d{4})\D+(\d{1,2})\D+(\d{1,2})\D*$/.exec(s))[,y,m,d]=x;else if(x=/^(\d{1,2})\D+(\d{1,2})\D+(\d{4}|\d{2})$/.exec(s))[,d,m,y]=x;else if(x=/^(\d\d)(\d\d)(\d{4}|\d\d)$/.exec(s))[,d,m,y]=x;else return null;y=+y;m=+m;d=+d;if(y<100)y+=y>new Date().getFullYear()%100?1900:2000;const t=new Date(y,m-1,d);return t.getMonth()===m-1&&t.getDate()===d&&m>0?{y,m,d}:null};
S.rapi={
  nama:s=>bersihT(s).toLowerCase().replace(/[^\s\-/(]+/g,besar),
  jabatan:s=>{const t=bersihT(s);return t.replace(/[\p{L}\u2019']+/gu,(k,i)=>{if(TETAPJ.test(k))return k;const l=k.toLowerCase();return KECILJ.test(l)&&i&&!/[:(\/]\s*$/.test(t.slice(0,i))?l:besar(l)})},
  kanji:s=>bersihT(s).replace(/\s/g,''),
  id:s=>bersihT(s).replace(/\s/g,'').toUpperCase(),
  tanggal:s=>{const t=tgl(s);return t?`${t.y}年${t.m}月${t.d}日`:bersihT(s)},
  hariB:s=>{const t=tgl(s),z=n=>String(n).padStart(2,'0');return t?`${z(t.d)}/${z(t.m)}/${t.y}`:bersihT(s)},
  sahT:s=>!bersihT(s)||!!tgl(s),
  akun:s=>{s=bersihT(s).replace(/\s/g,'');const m=/(?:x|twitter)\.com\/@?([A-Za-z0-9_]+)/i.exec(s);return m?m[1]:/^https?:/i.test(s)?'':s.replace(/^@+/,'').replace(/[^A-Za-z0-9_].*$/,'')},
  tautX:s=>{const a=S.rapi.akun(s);return a?'https://x.com/'+a:''}};
/* Foto staf yang latarnya sudah dihapus dibingkai otomatis: puncak kepala dan garis bahu semua orang jatuh di tempat yang sama. pas = penyetelan pemilik {u: ukuran, x, y dalam persen} */
S.pasFoto=(ft,im,pas)=>{const W=ft.clientWidth,H=ft.clientHeight,iw=im.naturalWidth,ih=im.naturalHeight;if(!W||!iw)return;let K=im._bk;if(!K){const w=96,h=Math.max(8,Math.round(ih/iw*w)),c=document.createElement('canvas');c.width=w;c.height=h;const x=c.getContext('2d',{willReadFrequently:true});x.drawImage(im,0,0,w,h);const d=x.getImageData(0,0,w,h).data,L=[],T=[];let kosong=0;for(let y=0;y<h;y++){let n=0,s=0;for(let i=0;i<w;i++){if(d[(y*w+i)*4+3]>128){n++;s+=i+.5}else kosong++}L.push(n);T.push(n?s/n:0)}
    if(kosong<w*h*.04)K={polos:true};else{const mx=Math.max(...L);let a=L.findIndex((n,i)=>n>=3&&(L[i+1]||0)>=4);if(a<0)a=0;let b=0;for(let y=a+6;y<h;y++){const q=L.slice(a+3,y-1).sort((m,n)=>m-n),md=q[q.length*.6|0]||1;if(L[y]>md*1.42&&L[y]>mx*.5){b=y;break}}if(!b)b=Math.min(h-1,a+Math.round(h*.45));let sx=0,n=0;for(let y=a;y<b;y++){sx+=T[y]*L[y];n+=L[y]}const kiri=[...Array(h).keys()].some(y=>d[(y*w+1)*4+3]>128),kanan=[...Array(h).keys()].some(y=>d[(y*w+w-2)*4+3]>128);K={a:a/h,b:b/h,cx:sx/n/w,kiri,kanan}}im._bk=K}
  if(K.polos){ft.classList.remove('potong');im.style.cssText='';return}
  pas=pas||{};const u=(+pas.u||1)*(+((S.tata||{}).staf||{}).foto||1),atas=.085*H;let s=.57*H/((K.b-K.a)*ih);s=Math.max(s,(H-atas)/((1-K.a)*ih));if(K.kiri&&K.kanan)s=Math.max(s,W/iw);let l=W/2-K.cx*iw*s;if(K.kiri)l=Math.min(l,0);if(K.kanan)l=Math.max(l,W-iw*s);
  const cx=l+K.cx*iw*s,s2=s*u;l=cx-K.cx*iw*s2+(+pas.x||0)/100*W;const t=atas-K.a*ih*s2+(+pas.y||0)/100*H+(u<1?(1-u)*.5*H:0);ft.classList.add('potong');im.style.cssText=`width:${iw*s2/W*100}%;left:${l/W*100}%;top:${t/H*100}%`};
/* ---- Tata letak HP dan komputer terpisah. Setelan di elemennya (data-rata, zoom, dan seterusnya) dan di tata.umum/tata.staf adalah milik komputer.
   Milik HP ada di atribut data-hp ("rata:tengah;zoom:1.2") dan di tata.hp. Tanpa data-hp berarti sama. "HP" mencakup tablet yang dipegang tegak. ---- */
const MQ=matchMedia('(max-width:699px),(max-width:1023px) and (orientation:portrait)'),ATL=['rata','arah','balik','sendiri','lepas'],GTL=['zoom','--uk','margin-left','margin-right','margin-top','margin-bottom'];
const urai=t=>{const o={};for(const b of String(t||'').split(';')){const i=b.indexOf(':');if(i>0)o[b.slice(0,i).trim()]=b.slice(i+1).trim()}return o},rangkai=o=>[...ATL,...GTL].filter(k=>o[k]!=null).map(k=>k+':'+o[k]).join(';');
const ambil=e=>{const o={},g=urai(e.getAttribute('style'));for(const k of ATL)if(e.hasAttribute('data-'+k))o[k]=e.getAttribute('data-'+k);for(const k of GTL)if(g[k]!=null)o[k]=g[k];return o};
const pasang=(e,o)=>{if(e._gaya!=null)e.setAttribute('style',e._gaya);for(const k of ATL)o[k]!=null?e.setAttribute('data-'+k,o[k]):e.removeAttribute('data-'+k);const g=ambil(e);if(GTL.some(k=>g[k]!==o[k])){const d=(e.getAttribute('style')||'').split(';').map(x=>x.trim()).filter(x=>x&&!GTL.includes(x.split(':')[0].trim()));for(const k of GTL)if(o[k]!=null)d.push(k+':'+o[k]);d.length?e.setAttribute('style',d.join(';')):e.removeAttribute('style')}if(e._gaya!=null)e._gaya=e.getAttribute('style')||''};
const satu=e=>{const h=e.getAttribute('data-hp'),k=e.getAttribute('data-kom');if(MQ.matches&&h!=null){if(k==null)e.setAttribute('data-kom',rangkai(ambil(e)));pasang(e,urai(h))}else if(k!=null){pasang(e,urai(k));e.removeAttribute('data-kom')}},sapu=(r=document)=>r.querySelectorAll('[data-hp],[data-kom]').forEach(satu);      // data-kom: titipan setelan komputer selama tampilan HP dipakai
S.tl={ATL,GTL,urai,rangkai,ambil,pasang,satu,sapu};
if(document.readyState==='loading'){const p=new MutationObserver(M=>{if(MQ.matches)for(const m of M)for(const n of m.addedNodes)if(n.nodeType===1){satu(n);if(n.firstElementChild)sapu(n)}});p.observe(document,{childList:true,subtree:true});document.addEventListener('DOMContentLoaded',()=>{p.disconnect();sapu()})}      // dipasang sebelum sempat tergambar
S.dalam=(()=>{try{return window!==parent&&!!parent.MJPpanggung}catch(_){return false}})();S.bingkai=window!==parent&&!S.dalam;      // dalam: di panggung lagu.js (pengunjung biasa). bingkai: pratinjau ruang developer
const E=document.documentElement,A=(S.efek||{}).asrama!==false&&{'tsukiyomi.html':'tsukiyomi','kosei.html':'kosei','yamiyo.html':'yamiyo'}[S.sini];if(A){E.dataset.asrama=A;const m=document.querySelector('meta[name=theme-color]');if(m)m.content={tsukiyomi:'#0b1730',kosei:'#1b1d0e',yamiyo:'#120a1c'}[A]}      // halaman asrama memakai kertas celup warna asramanya
S.tata.umum=Object.assign({beranda:'kiri',judul:'tengah',asrama:'kiri',panel:'kiri',kaki:'tengah',menu:'kanan',isi:'kiri',huruf:1,jarak:1,kolom:'sedang'},S.tata.umum);S.tata.staf=Object.assign({gulungan:'tengah',judul:'samping',rata:'tengah',baris:0,barisHp:2,ukuran:1,kain:'#5c0a08',latar:'#d8c5a0',foto:1,sembunyi:[]},S.tata.staf);
S.hpBawaan={umum:{beranda:'tengah',asrama:'tengah'},staf:{}};S.letak={umum:{},staf:{}};      // letak: hasil akhir untuk layar yang sedang dipakai
const letakkan=()=>{const hp=MQ.matches,H=S.tata.hp||{};for(const b of['umum','staf'])Object.assign(S.letak[b],S.tata[b],hp?S.hpBawaan[b]:0,hp?H[b]:0);const T=S.letak.umum,F=S.letak.staf;
Object.assign(E.dataset,{gawai:hp?'hp':'komputer',ltb:T.beranda,ltj:A?T.asrama:T.judul,ltk:T.kaki,ltm:T.menu,lti:T.isi,lp:F.gulungan,lj:F.judul,lg:F.rata,lhpk:F.barisHp,lsembunyi:F.sembunyi.join(' ')});
for(const[k,v,b]of[['--uk0',T.huruf,1],['--jr',T.jarak,1],['--ukG',F.ukuran,1],['--kain',F.kain,'#5c0a08'],['--latarF',F.latar,'#d8c5a0'],['--kA',F.baris,0]])v!=null&&String(v)!==String(b)?gaya.setProperty(k,v):gaya.removeProperty(k)};
letakkan();MQ.addEventListener('change',()=>{letakkan();sapu()});
if(!/^(tutup|404|developer)\.html$/.test(S.sini)&&S.status(S.sini)!=='buka'&&!S.dev)location.replace('tutup.html?h='+encodeURIComponent(S.sini)+location.hash);
})();
