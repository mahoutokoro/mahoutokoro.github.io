/* Denah kastil: satu gambar malam, garis emas di atas lak hitam. Setiap ruang adalah pintu yang bisa disentuh.
   Data ada di <script id="denah"> pada ruang-dalam-kastil.html. Gambarnya disusun ulang mengikuti ukuran layar,
   jadi tulisannya selalu terbaca: layar lebar melihat seluruh kastil, layar sempit melihat satu bangunan. */
(()=>{
const {$,$$,akar,diam,clamp}=MJP,D=JSON.parse($('#denah').textContent),panel=$('.denahK'),bidang=$('.gb',panel),tab=$('.tabG',panel),kartu=$('.kartuD',panel);
const RUANG={},PAGAR=`<defs><linearGradient id="atap" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#b3281a"/><stop offset=".55" stop-color="#7a1009"/><stop offset="1" stop-color="#3f0604"/></linearGradient><linearGradient id="em"><stop offset="0" stop-color="#9c7150"/><stop offset=".3" stop-color="#f3dcbb"/><stop offset=".55" stop-color="#b98a63"/><stop offset=".8" stop-color="#f6e3c9"/><stop offset="1" stop-color="#9c7150"/></linearGradient><linearGradient id="dd" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#2a1b16"/><stop offset="1" stop-color="#120c0b"/></linearGradient><linearGradient id="batu" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#5d5048"/><stop offset="1" stop-color="#1d1714"/></linearGradient><linearGradient id="tiga" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#6d7f35"/><stop offset=".5" stop-color="#26376b"/><stop offset="1" stop-color="#431f68"/></linearGradient><linearGradient id="sensei"><stop offset=".33" stop-color="#c0808f"/><stop offset=".33" stop-color="#26406f"/><stop offset=".66" stop-color="#26406f"/><stop offset=".66" stop-color="#4f7a48"/></linearGradient><radialGradient id="kabut"><stop offset="0" stop-color="#dfe9f5"/><stop offset="1" stop-color="#4c5a70"/></radialGradient><radialGradient id="hotaru"><stop offset="0" stop-color="#ffe9a0"/><stop offset=".5" stop-color="#6c7a34"/><stop offset="1" stop-color="#223016"/></radialGradient><radialGradient id="hisin"><stop offset="0" stop-color="#d8e6ea"/><stop offset="1" stop-color="#5a7480"/></radialGradient><linearGradient id="salju" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff"/><stop offset=".6" stop-color="#f3f8fd"/><stop offset="1" stop-color="#cbd9e8"/></linearGradient><radialGradient id="cahaya"><stop offset="0" stop-color="#ffdf9e" stop-opacity=".85"/><stop offset=".45" stop-color="#ffb65a" stop-opacity=".28"/><stop offset="1" stop-color="#ff9a3a" stop-opacity="0"/></radialGradient></defs>`;
D.forEach((g,i)=>g.L.forEach((l,k)=>l.forEach((r,q)=>{if(r.id){r.kunci=i+'-'+k+'-'+q;r.kanan=i>2;RUANG[r.kunci]=r}})));
const aman=s=>String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/"/g,'&quot;'),b=v=>Math.round(v*10)/10;

/* ---------- potongan gambar ---------- */
let ATAP=[];
function atap(x,y,wB,wA,h,gable){                       // y: tepi bawah atap, wB lebar bawah, wA lebar atas
  const l=x-wB/2,r=x+wB/2,a=x-wA/2,c=x+wA/2,u=Math.max(7,wB*.03),n=Math.round(wB/11);let g='';
  // lereng atap menjadi tempat mendarat daun; di musim dingin atapnya diselimuti salju
  for(const t of[.45,.75]){const q=(p0,p1,p2)=>(1-t)*(1-t)*p0+2*t*(1-t)*p1+t*t*p2,X=q(a,l+wB*.09,l),Y=q(y-h,y-h*.3,y-u);ATAP.push([X-10,Y,20],[2*x-X-10,Y,20])}
  for(let i=1;i<n;i++){const t=i/n,X=a+(c-a)*t,Z=l+(r-l)*t;g+=`M${b(X)} ${b(y-h)}Q${b(X*.55+Z*.45)} ${b(y-h*.35)} ${b(Z)} ${b(y+3-u*Math.pow(Math.abs(t-.5)*2,4))}`}
  let s=`<path d="M${a} ${y-h}Q${l+wB*.09} ${y-h*.3} ${l} ${y-u}Q${l+wB*.12} ${y+5} ${x} ${y+5}Q${r-wB*.12} ${y+5} ${r} ${y-u}Q${r-wB*.09} ${y-h*.3} ${c} ${y-h}Z" fill="url(#atap)"/><path d="${g}" stroke="#ffc9a0" stroke-opacity=".13" fill="none"/><path d="M${l} ${y-u}Q${l+wB*.12} ${y+5} ${x} ${y+5}Q${r-wB*.12} ${y+5} ${r} ${y-u}" fill="none" stroke="url(#em)" stroke-width="2.6"/><path d="M${a-2} ${y-h}h${wA+4}v.1" stroke="#d9b48c" stroke-width="2.2"/>`;
  if(MJP.musim==='dingin'){const Q=(s,t)=>{const q=(p0,p1,p2)=>(1-t)*(1-t)*p0+2*t*(1-t)*p1+t*t*p2;return[x+s*(q(a,l+wB*.09,l)-x),q(y-h,y-h*.3,y-u)]},T=Math.min(7,3+wB*.012),be=(v,z)=>.5+.5*Math.sin(v*2.1+z)*Math.cos(v*.83+z*1.7);
    for(const s0 of[1,-1]){const at=[],bw=[];for(let i=0;i<=16;i++){const t=.10+.90*i/16,[X,Y]=Q(s0,t),k=Math.sin(Math.PI*Math.min(1,i/16*1.02))*.75+.25*(i>1&&i<16),tb=T*k*(.55+.6*be(i,x*.1+y));at.push([X-s0*tb*.12,Y-tb*.62]);bw.unshift([X-s0*2-s0*-tb*.5,Y+tb*.75*be(i*1.7,y)])}s+=`<path d="M${at.concat(bw).map(p=>b(p[0])+' '+b(p[1])).join('L')}Z" fill="url(#salju)" stroke="#8fa5bf" stroke-opacity=".35" stroke-width=".6" stroke-linejoin="round"/>`}}
  if(gable){const w=gable,k=h*.92,p=`M${x-w/2-7} ${y+1}Q${x-w*.2} ${y-k*.35} ${x} ${y-k-3}Q${x+w*.2} ${y-k*.35} ${x+w/2+7} ${y+1}`;s+=`<path d="${p}Z" fill="#5d0d07"/><path d="M${x-w/2+5} ${y+1}Q${x-w*.17} ${y-k*.3} ${x} ${y-k+8}Q${x+w*.17} ${y-k*.3} ${x+w/2-5} ${y+1}Z" fill="#17100e"/><path d="${p}" fill="none" stroke="url(#em)" stroke-width="2.4"/><path d="M${x} ${y-k*.42-4.6}v9.2M${x-4.6} ${y-k*.42}h9.2M${x-4.6} ${y-k*.42}a4.6 4.6 0 1 0 9.2 0a4.6 4.6 0 1 0 -9.2 0" fill="none" stroke="#e3bd92" stroke-width="1.2"/>`}
  return s}
const potong=(s,m)=>{const o=[''];for(const w of s.split(' ')){const k=(o[o.length-1]+' '+w).trim();if(k.length>m&&o[o.length-1])o.push(w);else o[o.length-1]=k}return o};
// baris dibagi seimbang supaya tidak ada satu kata tertinggal sendirian
const pecah=(s,m)=>{let o=potong(s,m);while(o.length>1&&m>6&&potong(s,m-1).length===o.length)o=potong(s,--m);return o};
const daun=(x,y,w,h,r)=>r.c.length>1?`<path d="M${b(x)} ${b(y)}h${b(w/2)}v${b(h)}h${b(-w/2)}z" fill="${r.c[0]}"/><path d="M${b(x+w/2)} ${b(y)}h${b(w/2)}v${b(h)}h${b(-w/2)}z" fill="${r.c[1]}"/>`:`<rect x="${b(x)}" y="${b(y)}" width="${b(w)}" height="${b(h)}" fill="${r.c[0]}"/>`;
const tulis=(x,y,fs,t,w,j='middle')=>`<text x="${b(x)}" y="${b(y)}" font-size="${b(fs)}" text-anchor="${j}" fill="${w}">${aman(t)}</text>`;
function pintu(r,cx,dy,dw,dh,z){
  let s=`<ellipse class="ch" cx="${b(cx)}" cy="${b(dy+dh/2)}" rx="${b(dw*2)}" ry="${b(dh*1.35)}" fill="url(#cahaya)"/><rect class="bk" x="${b(cx-dw/2-3)}" y="${b(dy-3)}" width="${b(dw+6)}" height="${b(dh+4)}" fill="#0c0807" stroke="url(#em)"/>${daun(cx-dw/2,dy,dw,dh,r)}<path d="M${b(cx)} ${b(dy)}v${b(dh)}" stroke="#000" stroke-opacity=".5" stroke-width="1.4"/><rect x="${b(cx-dw/2+2.4)}" y="${b(dy+2.4)}" width="${b(dw-4.8)}" height="${b(Math.max(1,dh-4.8))}" fill="none" stroke="#f3dcbb" stroke-opacity=".35" stroke-width=".8"/>`;
  const k=[...(r.k||'')],f=k.length?Math.min(dw*.42,(dh-7)/k.length*.98):0;if(f*z>5.4)s+=`<g class="kj" lang="ja">${k.map((h,i)=>tulis(cx,dy+dh/2+(i-(k.length-1)/2)*f*1.02+f*.36,f,h,'#fff3dc')).join('')}</g>`;
  return s}
function gedung(d,x,dasar,{w,susut,t,batu,sk=1,z=1,gable=[],judul=true,ketJudul=1}){
  const n=d.L.length,fs=Math.max(12.4*sk,11.2/z);let y=dasar,s=`<path d="M${x-w/2-26*sk} ${y}Q${x-w/2-8} ${y-batu*.5} ${x-w/2-4} ${y-batu}h${w+8}Q${x+w/2+8} ${y-batu*.5} ${x+w/2+26*sk} ${y}Z" fill="url(#batu)"/>`,bt='',puncak=0;
  for(let r=0;r<Math.floor(batu/11);r++)for(let i=-40;i<40;i++){const px=x+(i+(r%2)*.5)*17*sk;if(Math.abs(px-x)<w/2+r*4-6)bt+=`<rect x="${b(px-7.6*sk)}" y="${b(y-batu+r*11+1)}" width="${b(15*sk)}" height="8.6" rx="3" fill-opacity="${.12+((i*7+r*5)&3)*.06}"/>`}
  s+=`<g stroke="#d2a984" stroke-opacity=".09">${bt}</g><path d="M${x-w/2-4} ${y-batu}h${w+8}v.1" stroke="#d9b48c" stroke-width="2"/>`;y-=batu;
  for(let i=0;i<n;i++){const wi=w-susut*i,at=t*.27,ta=t-at,yb=y,ya=y-ta,K=d.L[i],sel=wi/K.length,rata=ta<52;
    s+=`<rect x="${b(x-wi/2)}" y="${b(ya-2)}" width="${b(wi)}" height="${b(ta+2)}" fill="url(#dd)" stroke="#8d6242" stroke-opacity=".7"/><path d="M${b(x-wi/2)} ${b(ya+7)}h${b(wi)}M${b(x-wi/2)} ${b(yb-5)}h${b(wi)}" stroke="#d2a984" stroke-opacity="${rata?0:.35}"/>`;
    for(let q=1;q<K.length;q++)s+=`<path d="M${b(x-wi/2+sel*q)} ${b(ya)}V${b(yb)}" stroke="#d2a984" stroke-opacity=".4"/>`;
    const teks=K.map(r=>pecah(r.n,Math.max(8,Math.floor(sel/(fs*.475))))),br=Math.max(...teks.map((t,q)=>K[q].id?t.length:1));
    K.forEach((r,q)=>{const cx=x-wi/2+sel*(q+.5),bs=teks[q];let h='';
      if(rata){const f=12.6,tw=r.n.length*f*.44,dw=20,x0=cx-(tw+(r.id?dw+9:0))/2;h=r.id?pintu(r,x0+dw/2,ya+4,dw,ta-9,z)+tulis(x0+dw+9,ya+ta/2+f*.32,f,r.n,'#f3dfc4','start'):tulis(cx,ya+ta/2+f*.32,f*.9,r.n,'#b9997e')}
      else if(!r.id){const f=fs*.88;h=`<path d="M${b(cx-10*sk)} ${b(yb-f-10*sk)}v${-18*sk}q${10*sk} ${-9*sk} ${20*sk} 0v${18*sk}" fill="#0a0706" stroke="#b98a63" stroke-opacity=".7"/>`+tulis(cx,yb-9*sk,f,bs.join(' '),'#b9997e')}
      else{const tl=br*fs*1.02,dw=(r.w||31)*sk,dh=clamp(ta-tl-15*sk,14,50*sk),dy=ya+9*sk;h=pintu(r,cx,dy,dw,dh,z)+bs.map((t,k)=>tulis(cx,dy+dh+fs*(.98+k*1.02)+1,fs,t,'#f3dfc4')).join('')}
      s+=r.id?`<a class="rg" href="#${r.id}" data-r="${r.kunci}" aria-label="${aman(r.f+', '+r.lt)}">${h}<rect class="kena" x="${b(cx-sel/2+1)}" y="${b(ya)}" width="${b(sel-2)}" height="${b(ta)}" fill="#fff" fill-opacity="0"/></a>`:h});
    const ro=Math.max(9.5*sk,8.4/z);s+=`<circle cx="${b(x-wi/2-1)}" cy="${b(ya+ta/2)}" r="${b(ro)}" fill="#120c0b" stroke="#d9b48c" stroke-width="1.3"/><g class="no">${tulis(x-wi/2-1,ya+ta/2+ro*.48,ro*1.42,i+1,'#f3d9b4')}</g>`;
    const ak=i===n-1,wn=ak?wi*.62:w-susut*(i+1),hh=ak?at*2.1:at+3;s+=atap(x,ya,wi*1.18+16*sk,ak?wn*.86:wn+4,hh,gable.includes(i)?wi*.42:0);
    if(ak){puncak=ya-hh;if(MJP.musim==='dingin'){const w0=wn*.80,N=14;let p='M'+b(x-w0/2)+' '+b(puncak+2);for(let j=0;j<=N;j++)p+='L'+b(x-w0/2+w0*j/N)+' '+b(puncak-(2+3.4*Math.sin(Math.PI*j/N)*(.7+.3*Math.sin(j*1.9+x))));s+=`<path d="${p}L${b(x+w0/2)} ${b(puncak+2)}Z" fill="url(#salju)"/>`}else ATAP.push([x-wn*.43,puncak,wn*.86]);s+=`<path d="M${x-wn*.43} ${puncak}q-9 -3 -8 -15q7 2 12 13zM${x+wn*.43} ${puncak}q9 -3 8 -15q-7 2 -12 13z" fill="#e8c79c"/>`}
    y=ya-at}
  if(judul)s+=`<a class="nmG" href="#${d.id}" aria-label="Bangunan ${aman(d.nm)}">${tulis(x,puncak-24*sk,22*sk*ketJudul,d.nm,'#f3d9b4')}</a>`;
  return s}
const awan=(x,y,w,o=1)=>`<g opacity="${o}" fill="#c4946a" fill-opacity=".2" stroke="#e3bd92" stroke-opacity=".6">${[[0,0,w],[w*.14,17,w*.8],[-w*.1,34,w*.7],[w*.2,51,w*.55]].map(([a,c,l])=>`<rect x="${b(x+a)}" y="${b(y+c)}" width="${b(l)}" height="17" rx="8.5"/>`).join('')}</g>`;
function bintang(W,H,n){let s=7,o='';const r=()=>(s=(s*16807)%2147483647)/2147483647;for(let i=0;i<n;i++)o+=`<circle cx="${b(r()*W)}" cy="${b(r()*H)}" r="${b(r()*1.3+.3)}" opacity="${b(r()*.6+.1)}"/>`;return`<g fill="#f3dcbb">${o}</g>`}
const bulan=(x,y,r)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="#e3bd92" fill-opacity=".13" stroke="#e3bd92" stroke-opacity=".5"/><circle cx="${x}" cy="${y}" r="${r*1.036}" fill="none" stroke="#e3bd92" stroke-opacity=".2"/>`;

/* ---------- susun menurut layar ---------- */
let HINGGAP=[];MJP.permukaan.push(()=>{const p=panel.getBoundingClientRect();if(p.right<0||p.left>innerWidth||!$('.isiD.ada',panel)||MJP.musim==='dingin')return[];return HINGGAP.map(h=>({kunci:h,kecil:1,x:p.left+h.x,y:p.top+h.y,w:h.w}))});addEventListener('mjp:musim',()=>W&&lukis());
let W=0,H=0,satu=false,pilih=2,letakKartu=null,kini=null,asal=null;
function lukis(){
  W=panel.clientWidth;H=panel.clientHeight;const r1=parseFloat(getComputedStyle(akar).getPropertyValue('--r1'));if(!W||!H)return;
  satu=W<1000||H<430||W/H<1.5;panel.classList.toggle('satu',satu);let s=PAGAR;ATAP=[];
  if(satu){const d=D[pilih],n=d.L.length,ats=tab.offsetHeight+18,bw=H<430?8:Math.max(18,H*.035),rendah=H<430,batu=rendah?12:H<560?22:34,t=clamp((H-ats-bw-batu-16)/(n+.36),34,124),w=Math.min((W-3.8*r1-24)/1.2,rendah?640:540),x=W/2,dasar=Math.min(H-bw,ats+(H-ats-bw)/2+(batu+t*(n+.36)+16)/2);
    s+=bintang(W,H*.7,70)+bulan(x,dasar-batu-t*(n-.6),Math.min(W*.34,H*.24))+(rendah?'':awan(-30,H*.2,W*.24,.5)+awan(W*.84,H*.3,W*.24,.5))+gedung(d,x,dasar,{w,susut:Math.min(w*.08,t*.3),t,batu,sk:rendah?.8:clamp(w/300,1,1.35)*Math.min(1,t/84),gable:n>4?[1,3]:[1],judul:false})}
  else{const z=Math.min((W-3*r1)/1384,H/752),tx=W/2-720*z-r1*.35,ty=H-790*z,kt=Math.max(1,.92/z);letakKartu={z,tx,ty};
    s+=bintang(W,H*.75,260)+`<g transform="translate(${b(tx)} ${b(ty)}) scale(${z.toFixed(4)})">${bulan(720,214,196)}${awan(330,190,180,.7)}${awan(-60,250,160,.6)}${awan(1350,300,170,.6)}`;
    const P=(i,x,y,o)=>gedung(D[i],x,y,{z,ketJudul:kt,...o}),kor=(a,c,y)=>{const n=ATAP.length,h=`<rect x="${a}" y="${y-34}" width="${c-a}" height="36" fill="url(#dd)" stroke="#8d6242" stroke-opacity=".6"/>${atap((a+c)/2,y-34,c-a+18,c-a-8,20)}`;ATAP.length=n;return h};
    s+=P(0,170,668,{w:206,susut:12,t:88,batu:34})+P(4,1270,668,{w:206,susut:12,t:88,batu:34})+P(2,720,672,{w:440,susut:46,t:97,batu:44,sk:1.08,gable:[1,3]})+kor(505,636,752)+kor(804,935,752)+P(1,416,760,{w:236,susut:20,t:98,batu:30})+P(3,1024,760,{w:236,susut:20,t:98,batu:30});
    s+=`<rect x="640" y="700" width="160" height="60" fill="url(#dd)" stroke="#8d6242"/><path d="M690 760v-34q30 -16 60 0v34" fill="#050303" stroke="url(#em)" stroke-width="1.6"/><ellipse cx="720" cy="748" rx="34" ry="24" fill="url(#cahaya)"/>${atap(720,704,224,160,20)}<rect x="650" y="661" width="140" height="25" fill="url(#dd)" stroke="#8d6242"/><g class="nmG">${tulis(720,679,15,MJP.kata('gerbang'),'#f3d9b4')}</g>${atap(720,662,184,96,24,48)}<path d="M-900 760h3240v.1" stroke="#d9b48c" stroke-width="1.6"/><path d="M640 760l-40 38h240l-40 -38z" fill="#2a1f1b" stroke="#8d6242"/>`;
    for(let i=1;i<5;i++)s+=`<path d="M${640-i*8} ${760+i*7.6}H${800+i*8}" stroke="#d2a984" stroke-opacity=".4"/>`;s+=awan(-90,742,380)+awan(1160,742,390)+'</g>'}
  const T=satu?{z:1,x:0,y:0}:{z:letakKartu.z,x:letakKartu.tx,y:letakKartu.ty};HINGGAP=ATAP.map(([x,y,w])=>({x:T.x+x*T.z,y:T.y+y*T.z,w:w*T.z,sudah:0}));
  bidang.innerHTML=`<svg width="${W}" height="${H}" viewBox="0 0 ${W} ${H}">${s}</svg>`;tandai();if(kini)taruh()}

/* ---------- kartu ruang ---------- */
const tandai=()=>$$('.rg',bidang).forEach(a=>a.classList.toggle('nyala',!!kini&&a.dataset.r===kini.kunci));
function taruh(){const luar=satu;if((kartu.parentNode===document.body)!==luar)(luar?document.body:panel).append(kartu);kartu.classList.toggle('bawahL',luar);kartu.style.cssText='';if(luar)return;
  const w=letakKartu.z<.8?186:212,x=letakKartu.tx+(kini.kanan?397:1046)*letakKartu.z-w/2;kartu.style.width=w+'px';kartu.style.left=x+'px';kartu.style.top=(kini.kanan?Math.max(92,H*.13):Math.max(20,H*.05))+'px'}
function tutup(){if(!kini)return;kini=null;kartu.hidden=true;tandai()}
function buka(r,a,papanKetik){if(kini===r){tutup();return}kini=r;asal=a;
  kartu.innerHTML=`<img src="${aman(r.g)}" alt=""${r.fx?` style="object-position:${r.fx*100}% 50%"`:''}><div><h3>${aman(r.f)}</h3><p>${aman(r.lt)}</p><a class="tombol" href="#${r.id}">${aman(MJP.kata(r.p?'bukaPintu':'lihatRuang'))}</a></div><button type="button" class="tutup" aria-label="Tutup">×</button>`;
  kartu.hidden=true;taruh();void kartu.offsetWidth;kartu.hidden=false;tandai();
  $('.tutup',kartu).onclick=()=>{tutup();a.focus({preventScroll:true})};$('.tombol',kartu).onclick=tutup;   // perpindahannya ditangani susur.js seperti tautan lain
  if(papanKetik)$('.tombol',kartu).focus({preventScroll:true});
  const q=$('.bk',a).getBoundingClientRect();if(!diam)MJP.susur.udara.percik(q.left+q.width/2,q.top+q.height/2,22,1.1)}
bidang.addEventListener('click',e=>{const a=e.target.closest('.rg');if(!a)return;e.preventDefault();e.stopPropagation();buka(RUANG[a.dataset.r],a,e.detail===0)});
document.addEventListener('click',e=>{if(kini&&!e.target.closest('.kartuD'))tutup()});
addEventListener('keydown',e=>{if(e.key==='Escape'&&kini){const a=asal;tutup();if(a&&a.isConnected)a.focus({preventScroll:true})}});
addEventListener('scroll',()=>{if(kini&&satu){const r=panel.getBoundingClientRect();if(r.right<innerWidth*.5)tutup()}},{passive:true});

/* ---------- memilih bangunan: tab di HP, bilah bawah di layar lebar ---------- */
tab.innerHTML=D.map((d,i)=>`<button type="button" aria-pressed="${i===pilih}">${aman(d.nm)}</button>`).join('');
const tb=$$('button',tab);tb.forEach((t,i)=>t.onclick=()=>{if(i===pilih)return;pilih=i;tutup();tb.forEach((x,k)=>x.setAttribute('aria-pressed',k===i));lukis();if(!diam)$('svg',bidang).classList.add('ganti');geserTab(true)});
const geserTab=h=>{const t=tb[pilih];tab.scrollTo({left:t.offsetLeft-(tab.clientWidth-t.offsetWidth)/2,behavior:h&&!diam?'smooth':'instant'})};
const bilah=$('.bawah');if(bilah){const nav=document.createElement('nav');nav.className='gedungN';nav.setAttribute('aria-label','Bangunan');nav.innerHTML=D.map(d=>`<a href="#${d.id}">${aman(d.nm)}</a>`).join('');$('.laju',bilah).after(nav);bilah.classList.add('adaG');
  const milik={};D.forEach(d=>{milik[d.id]=d.id;d.L.flat().forEach(r=>r.id&&(milik[r.id]=d.id))});let l=0;setInterval(()=>{const m=milik[MJP.susur.bab]||'';if(m!==l){l=m;$$('a',nav).forEach(a=>a.classList.toggle('di',a.getAttribute('href')==='#'+m))}},300)}
let tm;const ulang=()=>{clearTimeout(tm);tm=setTimeout(()=>{if(panel.clientWidth!==W||panel.clientHeight!==H){lukis();geserTab()}},90)};
lukis();geserTab();addEventListener('resize',ulang);if(window.ResizeObserver)new ResizeObserver(ulang).observe(panel);
if(document.fonts)document.fonts.ready.then(()=>{lukis();geserTab()});
})();
