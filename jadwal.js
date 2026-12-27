/* Class schedule. Data ada di data/jadwal.json.
   Kalau nanti memakai spreadsheet lewat Apps Script, cukup ganti SUMBER dengan alamatnya (isi JSON-nya harus berbentuk sama). */
(()=>{
const SUMBER='data/jadwal.json',JUDUL='data/jadwal-judul.json';
const {$,$$,kap}=MJP,HARI=['Senin','Selasa','Rabu','Kamis','Jumat','Sabtu'],KJ={Senin:'月曜日',Selasa:'火曜日',Rabu:'水曜日',Kamis:'木曜日',Jumat:'金曜日',Sabtu:'土曜日'},WR={Tsukiyomi:'#234e80','Kōsei':'#2f6a34',Yamiyo:'#5b2a92'},GMT='https://greenwichmeantime.com/time-zone/gmt-plus-9/';
const wadah=$('#jadwal'),aman=s=>{const d=document.createElement('div');d.textContent=s||'';return d.innerHTML};let J=[],T=[],tk=1,as='Tsukiyomi';
try{const s=JSON.parse(localStorage.mjpJadwal||'{}');if(s.tk>=1&&s.tk<=6)tk=s.tk;if(WR[s.as])as=s.as}catch(_){}
function tampil(){
  $$('[data-tk]').forEach(b=>b.setAttribute('aria-pressed',+b.dataset.tk===tk));$$('[data-as]').forEach(b=>b.setAttribute('aria-pressed',tk>2&&b.dataset.as===as));$('.asr').classList.toggle('mati',tk<3);$$('.asr button').forEach(b=>b.disabled=tk<3);
  const D=J.filter(j=>j.tingkat===tk&&(!j.asrama||j.asrama===as)),jd=T[tk-1]||['',''];let n=0;
  wadah.innerHTML=`<div class="bagian ada"><header><h2><small lang="ja">${aman(jd[1])}</small>${aman(kap(jd[0]))}</h2></header><div class="minggu">${HARI.map(h=>{const k=D.filter(j=>j.hari===h).sort((a,b)=>a.jam<b.jam?-1:1);return k.length?`<div class="hariB"><h3>${h}<small lang="ja">${KJ[h]}</small></h3><div>${k.map(j=>`<article class="kelas" style="--w:${WR[j.asrama]||'#7c0603'};animation-delay:${n++*70}ms"><img src="${aman(j.gambar)}" alt="" width="400" height="400" loading="lazy"><div><p class="jam"><span class="hr">${h} · </span>${aman(j.jam)}<a href="${GMT}" target="_blank" rel="noopener">${aman(j.zona)}</a></p><h4><span lang="ja">${aman(j.judul)}</span>${j.latin?`<small>${aman(kap(j.latin))}</small>`:''}</h4>${j.nama.map(x=>`<p class="nm">${aman(kap(x))}</p>`).join('')}<p class="pl">${aman(j.plot)}</p>${j.khusus?`<p class="kh">${aman(j.khusus)}</p>`:''}</div></article>`).join('')}</div></div>`:''}).join('')}</div>${[...new Set(D.map(j=>j.plot))].map(x=>`<p class="plN" aria-hidden="true">${aman(x)}</p>`).join('')}</div>`;
  MJP.acuan.ukur();try{localStorage.mjpJadwal=JSON.stringify({tk,as})}catch(_){}
}
const naik=()=>{const p=$('.pilih');if(p.getBoundingClientRect().top<=parseFloat(getComputedStyle(p).top)+2&&scrollY>p.parentElement.offsetTop)wadah.scrollIntoView({block:'start'})};
$$('[data-tk]').forEach(b=>b.onclick=()=>{tk=+b.dataset.tk;tampil()});$$('[data-as]').forEach(b=>b.onclick=()=>{as=b.dataset.as;tampil()});
Promise.all([fetch(SUMBER).then(r=>r.json()),fetch(JUDUL).then(r=>r.json())]).then(([a,b])=>{J=a;T=b;tampil()}).catch(()=>{wadah.innerHTML='<p>Jadwal belum bisa dimuat. Coba muat ulang halaman ini.</p>'});
})();
