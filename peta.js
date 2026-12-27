/* Peta lukisan di beranda: sentuh nama tempat, ceritanya terbuka di kartu. Data ada di <script id="tempat"> pada index.html. */
(()=>{
const {$,$$,diam}=MJP,T=JSON.parse($('#tempat').textContent),peta=$('.peta'),kartu=$('.kartu',peta),lb=$$('.tanda',peta);let kini=-1,asal=null;
// di HP kartunya menempel di layar, jadi harus di luar untaian yang bergeser
const tempat=()=>{const hp=innerWidth<700,ind=hp?document.body:peta;if(kartu.parentNode!==ind)ind.append(kartu)};
const lepas=()=>{kartu.hidden=true;lb.forEach(b=>b.setAttribute('aria-pressed',false));kini=-1};
const aman=s=>{const d=document.createElement('div');d.textContent=s;return d.innerHTML};
function buka(i,b){if(i===kini){lepas();return}kini=i;asal=b;const t=T[i];tempat();lb.forEach(x=>x.setAttribute('aria-pressed',x===b));
  // kartu selalu muncul di sisi layar yang berlawanan dengan label yang disentuh
  if(innerWidth<700)kartu.style.cssText='';else{const r=peta.getBoundingClientRect(),x=b.getBoundingClientRect(),w=Math.min(400,innerWidth*.4),m=innerWidth*.075,s=x.left+x.width/2>innerWidth/2?m:innerWidth-m-w;kartu.style.width=w+'px';kartu.style.right='auto';kartu.style.left=Math.max(12,Math.min(peta.offsetWidth-w-12,s-r.left))+'px'}
  kartu.innerHTML=`<button type="button" class="tutup" aria-label="Tutup">×</button><h3>${t.k?`<b lang="ja">${t.k}</b>`:''}${aman(t.n)}</h3>${t.p.map(p=>`<p>${aman(p)}</p>`).join('')}<a href="${t.u}">${aman(MJP.kata('selengkapnya'))}</a>`;
  kartu.hidden=true;void kartu.offsetWidth;kartu.hidden=false;kartu.scrollTop=0;$('.tutup',kartu).onclick=()=>{lepas();b.focus({preventScroll:true})};
  const r=b.getBoundingClientRect();if(!diam)MJP.susur.udara.percik(r.left+r.width/2,r.top+r.height/2,20,1.2)}
lb.forEach((b,i)=>b.onclick=()=>buka(+b.dataset.t,b));
addEventListener('keydown',e=>{if(e.key==='Escape'&&kini>=0){lepas();asal&&asal.focus({preventScroll:true})}});
document.addEventListener('click',e=>{if(kini>=0&&!e.target.closest('.kartu,.tanda'))lepas()});
addEventListener('scroll',()=>{if(kini>=0&&innerWidth<700){const r=peta.getBoundingClientRect();if(r.right<innerWidth*.35||r.left>innerWidth*.65)lepas()}},{passive:true});
})();
