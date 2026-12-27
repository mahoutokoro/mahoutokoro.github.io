/* Gerbang tertutup: menampilkan pesan, menghitung mundur, dan membuka sendiri saat halamannya sudah dibuka lagi. */
(()=>{
const {$,akar,diam}=MJP,S=window.SITUS,cari=new URLSearchParams(location.search).get('h')||'',h=/^[a-z0-9-]+\.html$/.test(cari)?cari:'',jenis=document.body.dataset.jenis;
const waktu=t=>Date.parse(t||'')||0;
if(jenis==='tutup'&&!S.sunting){const st=h?S.status(h):S.perawatan.aktif?'perawatan':'buka';
  if(st==='buka'){location.replace(h||'index.html');return}
  const rawat=st==='perawatan',d=rawat?S.perawatan:S.halaman[h]||{};if(rawat){document.body.classList.add('perawatan');$('.slipGerbang .tombol').hidden=true}
  if(d.judul){$('.judulGerbang').textContent=d.judul;document.title=d.judul+' | Mahoutokoro JP'}if(d.teks)$('.teksGerbang').textContent=d.teks;if(S.status('index.html')!=='buka')$('.slipGerbang .tombol').hidden=true;
  const sampai=waktu(rawat?d.selesai:d.buka),kotak=$('.hitung');
  if(sampai>Date.now()){kotak.hidden=false;const tik=()=>{const s=Math.max(0,Math.round((sampai-Date.now())/1000));kotak.innerHTML=[[s/86400|0,MJP.kata('hari')],[(s/3600|0)%24,MJP.kata('jam')],[(s/60|0)%60,MJP.kata('menit')],[s%60,MJP.kata('detik')]].map(([n,t])=>`<span><b>${String(n).padStart(2,'0')}</b>${t}</span>`).join('');if(!s){clearInterval(jam);setTimeout(()=>location.reload(),1500)}};const jam=setInterval(tik,1000);tik()}
  // setiap menit melihat apakah halamannya sudah dibuka
  setInterval(async()=>{if(document.hidden)return;try{const t=await(await fetch('data/situs.js',{cache:'no-cache'})).text(),b=JSON.parse(t.slice(t.indexOf('{'),t.lastIndexOf('}')+1));S.halaman=b.halaman||{};S.perawatan=b.perawatan||{};if(S.status(h||'index.html')==='buka')location.replace(h||'index.html')}catch(_){}},60000)}
if(diam)return;const U=MJP.buatUdara($('#udara'));let l=0;const ukur=()=>{U.ukur();U.batas=[0,0,innerWidth,innerHeight]};ukur();addEventListener('resize',ukur);
(function putar(w){requestAnimationFrame(putar);if(document.hidden){l=0;return}const m=l?Math.min(w-l,60):16;l=w;U.lukis(m/16.67,0,'sakura',innerWidth<700?14:30)})(0);
})();
