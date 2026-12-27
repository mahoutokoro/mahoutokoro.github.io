/* Gudang ruang developer: draf, sandi, pengolahan gambar, dan tempat menerbitkan (komputer ini atau GitHub). */
window.GUDANG=(()=>{
const NAMA='mjp-draf',DASAR=location.origin+location.pathname.replace(/[^/]*$/,''),alamat=p=>DASAR+p,enc=new TextEncoder(),b64=b=>{const a=new Uint8Array(b);let s='';for(let i=0;i<a.length;i+=32768)s+=String.fromCharCode(...a.subarray(i,i+32768));return btoa(s)},dari64=s=>Uint8Array.from(atob(s),c=>c.charCodeAt(0));
const JENIS={html:'text/html; charset=utf-8',js:'text/javascript; charset=utf-8',json:'application/json; charset=utf-8',webp:'image/webp',png:'image/png',jpg:'image/jpeg',mp3:'audio/mpeg',m4a:'audio/mp4',ogg:'audio/ogg'};
let berubah=()=>{};

/* ---------- draf ---------- */
// di website yang sudah diunggah, isi terbaru dibaca langsung dari GitHub karena halaman publiknya baru berubah 1-2 menit kemudian
const asli=async p=>{if(github.token&&!/^(localhost|127\.0\.0\.1|\[::1\])$/.test(location.hostname))try{return await github.baca(p)}catch(_){}const r=await fetch(alamat(p)+'?asli='+Date.now(),{cache:'no-store'});if(!r.ok)throw Error('Berkas '+p+' tidak bisa dibaca');return r.text()};
const inti=(p,t)=>/situs\.js$/.test(p)?JSON.stringify(bacaSitus(t)):/\.json$/.test(p)?JSON.stringify(JSON.parse(t)):t.replace(/\r/g,'').trim();
const bacaSitus=t=>JSON.parse(t.slice(t.indexOf('{'),t.lastIndexOf('}')+1)),tulisSitus=o=>'window.SITUS='+JSON.stringify(o,null,1)+';\n';
const sidik=async t=>b64(await crypto.subtle.digest('SHA-256',enc.encode(t))).slice(0,22);
const INGAT=new Map();      // sidik berkas saat dimuat, supaya perubahan dari tempat lain selalu ketahuan
const draf={
  // berkas yang sudah berubah di website sejak drafnya dibuat
  async bentrok(){const o=[];for(const p of await draf.daftar()){const r=await draf.ambil(p),a=r&&r.headers.get('x-asal');if(!a)continue;let t='';try{t=await asli(p)}catch(_){}if(t&&await sidik(t)!==a)o.push(p)}return o},
  async daftar(){return(await(await caches.open(NAMA)).keys()).map(r=>decodeURIComponent(r.url.slice(DASAR.length))).sort()},
  async ambil(p){return(await caches.open(NAMA)).match(alamat(p))},
  async teks(p){const r=await draf.ambil(p);if(r)return r.text();const t=await asli(p);INGAT.set(p,await sidik(t));return t},
  async tulis(p,isi){const c=await caches.open(NAMA);if(typeof isi==='string'){let a=null;try{a=await asli(p)}catch(_){}if(a!==null&&inti(p,a)===inti(p,isi)){await c.delete(alamat(p));berubah();return false}}
    const lama=await c.match(alamat(p)),asal=lama?lama.headers.get('x-asal'):typeof isi==='string'?INGAT.get(p)||await sidik(await asli(p).catch(()=>'')):'';await c.put(alamat(p),new Response(isi,{headers:{'content-type':JENIS[p.split('.').pop()]||'application/octet-stream','x-asal':asal||''}}));berubah();return true},
  async hapus(p){INGAT.delete(p);await(await caches.open(NAMA)).delete(alamat(p));berubah()},
  async kosongkan(){INGAT.clear();await caches.delete(NAMA);berubah()}};

/* ---------- sandi ---------- */
const turun=async(s,garam,putaran,imbuh='')=>{const k=await crypto.subtle.importKey('raw',enc.encode(s),'PBKDF2',false,['deriveBits']),g=dari64(garam);return new Uint8Array(await crypto.subtle.deriveBits({name:'PBKDF2',hash:'SHA-256',salt:new Uint8Array([...g,...enc.encode(imbuh)]),iterations:putaran},k,256))};
const sandi={
  async cocok(s,d){return b64(await turun(s,d.garam,d.putaran))===d.hasil},
  async kunci(s,d){return b64(await turun(s,d.garam,d.putaran,'kunci'))},
  async buat(s){const g=b64(crypto.getRandomValues(new Uint8Array(16))),d={garam:g,putaran:250000};d.hasil=b64(await turun(s,g,d.putaran));return d},
  async kemas(t,k){const iv=crypto.getRandomValues(new Uint8Array(12)),a=await crypto.subtle.importKey('raw',dari64(k),'AES-GCM',false,['encrypt']);return b64(iv)+'.'+b64(await crypto.subtle.encrypt({name:'AES-GCM',iv},a,enc.encode(t)))},
  async buka(t,k){const[iv,d]=t.split('.'),a=await crypto.subtle.importKey('raw',dari64(k),'AES-GCM',false,['decrypt']);return new TextDecoder().decode(await crypto.subtle.decrypt({name:'AES-GCM',iv:dari64(iv)},a,dari64(d)))}};

/* ---------- gambar ---------- */
const nama=s=>(s||'gambar').replace(/\.[a-z0-9]+$/i,'').normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'').slice(0,34)||'gambar',cap=()=>Date.now().toString(36);
const buka=f=>new Promise((y,n)=>{const i=new Image(),u=URL.createObjectURL(f);i.onload=()=>{URL.revokeObjectURL(u);y(i)};i.onerror=()=>{URL.revokeObjectURL(u);n(Error('Berkas ini bukan gambar yang bisa dibaca'))};i.src=u});
const kecilkan=(i,maks,mutu=.86,persegi)=>new Promise((y,n)=>{let w=i.naturalWidth,h=i.naturalHeight,sx=0,sy=0,sw=w,sh=h;if(persegi){sw=sh=Math.min(w,h);sx=(w-sw)/2;sy=(h-sh)*.12;w=h=sw}const s=Math.min(1,maks/Math.max(w,h)),c=document.createElement('canvas');c.width=Math.max(1,Math.round(w*s));c.height=Math.max(1,Math.round(h*s));const x=c.getContext('2d');x.imageSmoothingQuality='high';x.drawImage(i,sx,sy,sw,sh,0,0,c.width,c.height);c.toBlob(b=>b?y({b,w:c.width,h:c.height}):n(Error('Gambar tidak bisa diolah')),'image/webp',mutu)});
const ASLI=new Map(),keWebp=c=>new Promise((y,n)=>c.toBlob(b=>b?y(b):n(Error('Foto tidak bisa disimpan')),'image/webp',.88));      // foto asli diingat selama ruangan terbuka supaya bagian yang salah terhapus bisa dikembalikan
const gambar={
  // lukisan: ukuran besar dan kecil, dibaca mesin lukisan
  async lukisan(f){const i=await buka(f),g='unggahan/'+nama(f.name)+'-'+cap(),B=await kecilkan(i,2048,.84),K=await kecilkan(i,1024,.8);await draf.tulis(`img/${g}.webp`,B.b);await draf.tulis(`img/${g}-k.webp`,K.b);return{g,w:B.w,h:B.h}},
  async foto(f,maks=1100,folder='unggahan'){const i=await buka(f),r=await kecilkan(i,maks),p=`img/${folder}/${nama(f.name)}-${cap()}.webp`;await draf.tulis(p,r.b);return{p,w:r.w,h:r.h}},
  // foto staf: latarnya dihapus di browser ini juga, lalu disimpan tembus pandang
  async wajah(f,n){const i=await buka(f);await new Promise(r=>setTimeout(r,30));const L=LATAR.hapus(i),p=`img/staf/${nama(n||f.name)}-${cap()}.webp`;ASLI.set(p,L.asli);await draf.tulis(p,await keWebp(L.c));return{p,w:L.c.width,h:L.c.height,yakin:L.yakin,sudah:L.sudah}},
  async rapikan(p,n,warna){const i=await buka(await(await fetch(p,{cache:'no-store'})).blob()),c=document.createElement('canvas');c.width=i.naturalWidth;c.height=i.naturalHeight;c.getContext('2d').drawImage(i,0,0);const h=await LATAR.kuas({c,asli:ASLI.get(p),warna});if(!h)return null;const q=`img/staf/${nama(n)}-${cap()}.webp`;ASLI.set(q,ASLI.get(p));await draf.tulis(q,await keWebp(h));return q}};
async function lagu(f){const a=(f.name.split('.').pop()||'').toLowerCase();if(!['mp3','m4a','ogg'].includes(a))throw Error('Pakai berkas musik mp3, m4a, atau ogg');if(f.size>20*1048576)throw Error('Berkas musiknya terlalu besar. Paling besar 20 MB, karena pengunjung harus memuat semuanya sebelum lagunya berbunyi');const isi=await new Promise((y,n)=>{const r=new FileReader();r.onload=()=>y(String(r.result).split(',')[1]);r.onerror=()=>n(Error('Berkas musiknya tidak bisa dibaca'));r.readAsDataURL(f)}),p=`data/lagu-${nama(f.name)}-${cap()}.json`;await draf.tulis(p,new Blob([JSON.stringify({jenis:JENIS[a],isi})],{type:'application/json'}));return p}

/* ---------- tempat menerbitkan ---------- */
const stempel=()=>{const d=new Date(),z=n=>String(n).padStart(2,'0');return`${d.getFullYear()}${z(d.getMonth()+1)}${z(d.getDate())}-${z(d.getHours())}${z(d.getMinutes())}${z(d.getSeconds())}`};
const lokal={id:'lokal',nama:'Komputer ini',
  async ada(){try{const r=await fetch(DASAR+'__dev/ada',{cache:'no-store'});return r.ok&&(await r.json()).lokal===true}catch(_){return false}},
  async kirim(a,o={}){const r=await fetch(DASAR+'__dev/'+a,{method:'POST',...o,headers:{'X-MJP':'1',...(o.headers||{})}}),j=await r.json().catch(()=>({}));if(!r.ok)throw Error(j.galat||'Server lokal menolak');return j},
  async terbit(B,ket,maju){const v=stempel();for(let i=0;i<B.length;i++){maju(i,B.length,B[i].p);await lokal.kirim(`simpan?v=${v}&p=${encodeURIComponent(B[i].p)}`,{body:B[i].b})}await lokal.kirim('catatan?v='+v,{body:ket||'Tanpa catatan'})},
  async riwayat(){const j=await lokal.kirim('riwayat',{method:'GET'});return[].concat(j.versi||[]).map(v=>({id:v.id,waktu:new Date(v.id.replace(/(\d{4})(\d\d)(\d\d)-(\d\d)(\d\d)(\d\d)/,'$1-$2-$3T$4:$5:$6')),catatan:v.catatan,jumlah:v.jumlah}))},
  async pulihkan(id){const v=stempel();const j=await lokal.kirim(`pulihkan?v=${v}&dari=${id}`);await lokal.kirim('catatan?v='+v,{body:'Mengembalikan versi '+id});return j.jumlah}};
const github={id:'github',nama:'GitHub',token:'',
  atur(){let c={};try{c=JSON.parse(localStorage.mjpGithub||'{}')}catch(_){}if(!c.pemilik){const m=/^([^.]+)\.github\.io$/.exec(location.hostname);if(m){c.pemilik=m[1];const r=location.pathname.split('/')[1];c.repo=r&&!/\.html$/.test(r)?r:m[1]+'.github.io'}}return{cabang:'main',folder:'',...c}},
  async ada(){return!!(github.token&&github.atur().pemilik&&github.atur().repo)},
  async api(j,m,d){const c=github.atur(),r=await fetch(`https://api.github.com/repos/${encodeURIComponent(c.pemilik)}/${encodeURIComponent(c.repo)}/${j}`,{method:m||'GET',cache:'no-store',headers:{Accept:'application/vnd.github+json',Authorization:'Bearer '+github.token,'X-GitHub-Api-Version':'2022-11-28'},body:d?JSON.stringify(d):undefined});if(!r.ok)throw Error(r.status===401?'Kunci GitHub salah atau sudah kedaluwarsa':r.status===403?'Kunci GitHub ini tidak punya izin menulis':r.status===404?'Repositori atau cabangnya tidak ditemukan':'GitHub menolak ('+r.status+')');return r.status===204?null:r.json()},
  async baca(p){const r=await github.api('contents/'+github.jalur(p).split('/').map(encodeURIComponent).join('/')+'?ref='+encodeURIComponent(github.atur().cabang));if(!r.content)throw Error('kosong');return new TextDecoder().decode(dari64(r.content.replace(/\s/g,'')))},
  jalur:p=>{const f=github.atur().folder.replace(/^\/|\/$/g,'');return f?f+'/'+p:p},
  async commit(pohon,pesan){const c=github.atur(),ref=await github.api('git/ref/heads/'+c.cabang),lama=await github.api('git/commits/'+ref.object.sha),t=await github.api('git/trees','POST',{base_tree:lama.tree.sha,tree:pohon}),k=await github.api('git/commits','POST',{message:pesan,tree:t.sha,parents:[ref.object.sha]});await github.api('git/refs/heads/'+c.cabang,'PATCH',{sha:k.sha});return k.sha},
  async terbit(B,ket,maju){const pohon=[];for(let i=0;i<B.length;i++){maju(i,B.length,B[i].p);const b=await github.api('git/blobs','POST',{content:b64(await B[i].b.arrayBuffer()),encoding:'base64'});pohon.push({path:github.jalur(B[i].p),mode:'100644',type:'blob',sha:b.sha})}await github.commit(pohon,'Ruang developer: '+(ket||'perubahan isi'))},
  async riwayat(){const l=await github.api(`commits?sha=${encodeURIComponent(github.atur().cabang)}&per_page=40`);return l.filter(c=>/^Ruang developer/.test(c.commit.message)).map(c=>({id:c.sha,waktu:new Date(c.commit.committer.date),catatan:c.commit.message.replace(/^Ruang developer: /,''),jumlah:null}))},
  async pulihkan(id){const c=await github.api('commits/'+id),induk=c.parents[0].sha,pohon=[];for(const f of c.files){if(f.status==='added')continue;const d=await github.api(`contents/${f.filename.split('/').map(encodeURIComponent).join('/')}?ref=${induk}`);pohon.push({path:f.filename,mode:'100644',type:'blob',sha:d.sha})}if(!pohon.length)return 0;await github.commit(pohon,'Ruang developer: mengembalikan versi sebelum "'+c.commit.message.replace(/^Ruang developer: /,'').slice(0,60)+'"');return pohon.length}};

/* ---------- bungkus zip tanpa pustaka luar ---------- */
const TAB=(()=>{const t=new Uint32Array(256);for(let i=0;i<256;i++){let c=i;for(let k=0;k<8;k++)c=c&1?0xedb88320^(c>>>1):c>>>1;t[i]=c>>>0}return t})(),crc=a=>{let c=~0;for(const b of a)c=TAB[(c^b)&255]^(c>>>8);return~c>>>0};
async function zip(B){const p=[],pusat=[];let off=0;const u=(n,b)=>{const a=new Uint8Array(b);for(let i=0;i<b;i++)a[i]=n>>>(8*i)&255;return a};for(const{p:n,b}of B){const d=new Uint8Array(await b.arrayBuffer()),nm=enc.encode(n),c=crc(d),k=[u(20,2),u(0x800,2),u(0,2),u(0,2),u(0x5421,2),u(c,4),u(d.length,4),u(d.length,4),u(nm.length,2),u(0,2)];p.push(u(0x04034b50,4),...k,nm,d);pusat.push(u(0x02014b50,4),u(20,2),...k,u(0,2),u(0,2),u(0,2),u(0,4),u(off,4),nm);off+=30+nm.length+d.length}const uk=pusat.reduce((a,x)=>a+x.length,0);return new Blob([...p,...pusat,u(0x06054b50,4),u(0,4),u(B.length,2),u(B.length,2),u(uk,4),u(off,4),u(0,2)],{type:'application/zip'})}
const isiDraf=async()=>{const o=[];for(const p of await draf.daftar())o.push({p,b:await(await draf.ambil(p)).blob()});return o};
async function tempat(){return await lokal.ada()?lokal:await github.ada()?github:null}
return{draf,asli,sidik,sandi,gambar,lagu,lokal,github,zip,isiDraf,tempat,bacaSitus,tulisSitus,alamat,nama,cap,b64,saatBerubah(f){berubah=f}};
})();
