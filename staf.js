/* Faculty/Staff. Data ada di data/staf.json, sama susunannya dengan spreadsheet Data Staf (tab STAF dan JABATAN).
   Kalau nanti memakai Apps Script, cukup ganti SUMBER dengan alamatnya. */
(()=>{
// judul dua baris tetap berspasi ketika ditulis dalam satu baris
for(const b of document.querySelectorAll('.pimpinan h1 br'))if(b.previousSibling&&!/\s$/.test(b.previousSibling.textContent))b.before(' ');
const SUMBER='data/staf.json';
const {$,$$,diam}=MJP,R=SITUS.rapi,kunci=s=>R.nama(s);
// kanji di cap merah menandai asramanya; kain gulungannya selalu kain resmi sekolah
const RUMAH={TSUKIYOMI:'月読','KŌSEI':'光精',YAMIYO:'闇夜'};
const aman=s=>{const d=document.createElement('div');d.textContent=s||'';return d.innerHTML.replace(/"/g,'&quot;')},web=u=>/^https:\/\//.test(u||'')?u:'';
const TALI='<svg class="tali" viewBox="0 0 120 34" preserveAspectRatio="none" aria-hidden="true"><path d="M4 34 60 3 116 34" fill="none" stroke="#a3140c" stroke-width="2.4"/><circle cx="60" cy="4" r="3.6" fill="#e3bd92"/></svg>';
const jabatan=j=>aman(R.jabatan(j.jabatan))+(j.tingkat?` · ${aman(j.tingkat)}`:''),akun=o=>R.akun(o.x)?`<a href="${aman(R.tautX(o.x))}" target="_blank" rel="noopener">@${aman(R.akun(o.x))}</a>`:'';
function gulungan(j,o){const k=o&&RUMAH[String(o.asrama||'').toUpperCase()],bungkus=(h,x='')=>`<div class="barisI"><article class="gk${x}">${TALI}<div class="btg"></div><div class="kain"><div class="ichi"></div><div class="kts">${h}</div><div class="ichi"></div></div><div class="btg bw"><i></i></div></article></div>`;
  if(!o)return bungkus(`<div class="lambangK"><img src="img/umum/logo.webp" alt="" width="720" height="727" loading="lazy"></div><h3>${aman(j.catatan)}</h3><p class="jb"><span>${jabatan(j)}</span></p><p class="dt">&nbsp;</p><p class="xa"></p>`,' kosong');
  return bungkus(`${o.foto?`<div class="ft" data-n="${aman(kunci(o.nama))}"><img src="${aman(o.foto)}" alt="${aman(R.nama(o.nama))}" decoding="async"></div>`:'<div class="lambangK"></div>'}<span class="kj" lang="ja">${aman(R.kanji(o.kanji))}</span>${k?`<span class="cap" lang="ja" role="img" aria-label="House: ${aman(R.nama(o.asrama))}">${k}</span>`:''}<h3>${aman(R.nama(o.nama))}</h3><p class="jb"><span>${jabatan(j)}</span></p><p class="dt"><span lang="ja">${aman(R.tanggal(o.lahir))}</span>${o.lahir&&o.id?'<i> · </i>':''}<span>${aman(R.id(o.id))}</span></p><p class="xa">${akun(o)}</p>`)}
const mata=new IntersectionObserver(es=>{let n=0;for(const e of es)if(e.isIntersecting){mata.unobserve(e.target);e.target.style.setProperty('--jd',n++*.16+'s');e.target.classList.add('ada')}},{rootMargin:'0px 0px -16% 0px'});
// tinggi kain diukur supaya batang bawahnya turun tepat bersama kainnya
const ukurKain=()=>{const K=$$('.klp .kts'),g=document.documentElement.style;g.removeProperty('--tk');g.setProperty('--tk',Math.ceil(Math.max(0,...K.map(k=>k.getBoundingClientRect().height)))+'px');$$('.gk').forEach(g=>g.style.setProperty('--h',$('.kain',g).offsetHeight+'px'))};   // semua gulungan mengikuti yang isinya paling panjang
function amati(){ukurKain();$$('.gk').forEach(g=>diam?g.classList.add('ada'):mata.observe(g))}
fetch(SUMBER).then(r=>r.json()).then(D=>{const O=new Map(D.orang.map(o=>[kunci(o.nama),o])),bingkaiF=()=>$$('.ft').forEach(f=>{const i=$('img',f),o=O.get(f.dataset.n);if(i.complete&&i.naturalWidth)SITUS.pasFoto(f,i,o&&o.pas)});
  $$('[data-kelompok]').forEach(g=>{g.innerHTML=D.jabatan.filter(j=>j.kelompok===g.dataset.kelompok).map(j=>gulungan(j,O.get(kunci(j.nama)))).join('')});$$('.ft img').forEach(i=>{const p=()=>SITUS.pasFoto(i.parentElement,i,(O.get(i.parentElement.dataset.n)||{}).pas);i.complete&&i.naturalWidth?p():i.addEventListener('load',p)});addEventListener('resize',bingkaiF);
  (document.fonts?document.fonts.ready:Promise.resolve()).then(()=>{amati();MJP.acuan.ukur();if(location.hash.length>1){const t=document.getElementById(decodeURIComponent(location.hash.slice(1)));if(t)setTimeout(()=>t.scrollIntoView(),300)}});
  addEventListener('resize',ukurKain);
}).catch(()=>{$('.utama').innerHTML='<p>Data staf belum bisa dimuat. Coba muat ulang halaman ini.</p>'});
})();
