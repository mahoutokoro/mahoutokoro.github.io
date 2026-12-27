/* Suasana: musim yang berganti sendiri menurut bulan di Jepang, musik, kaki halaman, dan maklumat.
   Pengaturannya di data/situs.js (diubah lewat developer.html). Dimuat sesudah gulungan.js, sebelum susur.js atau acuan.js. */
(()=>{
const {$,$$,akar,diam,clamp,sst}=MJP,S=window.SITUS||{},AC=Math.random;
const aman=s=>{const d=document.createElement('div');d.textContent=s==null?'':s;return d.innerHTML.replace(/"/g,'&quot;')},web=u=>/^(https?:|mailto:|[a-z0-9-]+\.html|#)/i.test(u||'')?u:'#';
const KATA=Object.assign({daftarIsi:'Daftar isi',keAtas:'Ke atas',musikNyala:'Matikan musik',musikMati:'Nyalakan musik',tutup:'Tutup',selengkapnya:'Baca selengkapnya',bukaPintu:'Buka pintu',tutupPintu:'Tutup pintu',lihatRuang:'Lihat ruang',gerbang:'Gerbang Rōmon',cariKosong:'Tidak ada',cariHasil:'aturan',sekarang:'Sekarang',hari:'hari',jam:'jam',menit:'menit',detik:'detik'},S.kata);
MJP.kata=k=>KATA[k]||k;MJP.permukaan=[];

/* ---------- musim ---------- */
const MU=Object.assign({pilih:'otomatis',lebat:1,mendarat:true},S.musim,S.sunting?{lebat:.25,mendarat:false}:{}),bulan=new Date(Date.now()+9*36e5).getUTCMonth()+1;
const BAWAAN=MU.pilih!=='otomatis'?MU.pilih:bulan>=3&&bulan<=5?'semi':bulan>=6&&bulan<=8?'panas':bulan>=9&&bulan<=11?'gugur':'dingin',PILIHAN=['semi','panas','gugur','dingin','biasa'];
let pilihM='';try{pilihM=PILIHAN.includes(localStorage.mjpTema)?localStorage.mjpTema:''}catch(_){}
let MUSIM=pilihM||BAWAAN;MJP.musim=MUSIM;akar.dataset.musim=MUSIM;
MJP.gantiMusim=m=>{pilihM=PILIHAN.includes(m)?m:'';try{pilihM?localStorage.mjpTema=pilihM:localStorage.removeItem('mjpTema')}catch(_){}MUSIM=MJP.musim=pilihM||BAWAAN;akar.dataset.musim=MUSIM;dispatchEvent(new Event('mjp:musim'))};

/* Gambar tiap helai dilukis besar lalu dikecilkan bertahap menjadi beberapa ukuran, supaya tetap halus saat tampil kecil. */
const kv=(n,f,s=n/64)=>{const c=document.createElement('canvas');c.width=c.height=n;const x=c.getContext('2d');x.imageSmoothingQuality='high';x.scale(s,s);f(x);return c};
const tingkat=f=>{const a=[kv(128,f)];while(a[a.length-1].width>8){const p=a[a.length-1],n=p.width/2,c=document.createElement('canvas');c.width=c.height=n;const x=c.getContext('2d');x.imageSmoothingQuality='high';x.drawImage(p,0,0,n,n);a.push(c)}return a};
const pas=(a,px)=>{let i=0;while(i<a.length-1&&a[i+1].width>=px)i++;return a[i]};
const grad=(x,p,...w)=>{const g=x.createLinearGradient(...p);w.forEach((c,i)=>g.addColorStop(i/(w.length-1),c));return g};
const sinar=w=>kv(64,x=>{const g=x.createRadialGradient(32,32,0,32,32,32);w.forEach(([a,b])=>g.addColorStop(a,b));x.fillStyle=g;x.fillRect(0,0,64,64)});
const TITIK={emas:sinar([[0,'#fff6dc'],[.16,'#ffcf8a'],[.42,'#e0701c55'],[1,'#a0200000']]),bulan:sinar([[0,'#fff'],[.16,'#cfe3ff'],[.42,'#5d93ff55'],[1,'#1c3fa000']]),hijau:sinar([[0,'#fffbe0'],[.16,'#e6f08a'],[.42,'#7fb02c55'],[1,'#2d5a0000']]),ungu:sinar([[0,'#fff'],[.16,'#e2bcff'],[.42,'#9a3cff55'],[1,'#3a0a7000']])};TITIK.merah=TITIK.emas;
const HOTARU=sinar([[0,'#fbffd6'],[.07,'#f2ff9a'],[.2,'#d3f24a99'],[.45,'#a9d62a33'],[1,'#7fb01800']]);
// salju: bulatan lembut tanpa garis tepi, dengan sedikit bayangan sejuk supaya terbaca di atas kertas
const SALJU=tingkat(x=>{let g=x.createRadialGradient(33,35,6,33,35,30);g.addColorStop(0,'rgba(116,136,168,.34)');g.addColorStop(.6,'rgba(116,136,168,.13)');g.addColorStop(1,'rgba(116,136,168,0)');x.fillStyle=g;x.fillRect(0,0,64,64);g=x.createRadialGradient(31,30,0,31,31,23);g.addColorStop(0,'rgba(255,255,255,1)');g.addColorStop(.42,'rgba(255,255,255,.95)');g.addColorStop(.75,'rgba(250,252,255,.5)');g.addColorStop(1,'rgba(246,250,255,0)');x.fillStyle=g;x.fillRect(0,0,64,64)});
const KRISTAL=tingkat(x=>{x.translate(32,32);x.lineCap='round';for(const[w,l]of[['rgba(120,142,176,.32)',4.6],['rgba(255,255,255,.96)',2.3]]){x.strokeStyle=w;x.lineWidth=l;x.beginPath();for(let i=0;i<6;i++){const a=i*Math.PI/3,k=(d,r)=>[Math.cos(a+d)*r,Math.sin(a+d)*r];x.moveTo(0,0);x.lineTo(...k(0,27));for(const[r,q]of[[11,6],[18,5]]){x.moveTo(...k(0,r));x.lineTo(...k(.34,r+q));x.moveTo(...k(0,r));x.lineTo(...k(-.34,r+q))}}x.stroke()}});
const sakura=(a,b,c)=>tingkat(x=>{x.fillStyle=grad(x,[20,4,44,60],a,b,c);x.beginPath();x.moveTo(32,60);x.bezierCurveTo(10,46,9,20,24,6);x.quadraticCurveTo(29,9,32,15);x.quadraticCurveTo(35,9,40,6);x.bezierCurveTo(55,20,54,46,32,60);x.fill();x.strokeStyle='rgba(196,96,122,.28)';x.lineWidth=.8;x.beginPath();for(const d of[-9,-4.5,0,4.5,9]){x.moveTo(32,57);x.quadraticCurveTo(32+d*.6,36,32+d,20+Math.abs(d)*.3)}x.stroke()});
const lancip=(a,b,c)=>tingkat(x=>{x.fillStyle=grad(x,[24,4,42,60],a,b,c);x.beginPath();x.moveTo(32,61);x.bezierCurveTo(17,46,18,20,32,3);x.bezierCurveTo(46,20,47,46,32,61);x.fill();x.strokeStyle='rgba(120,70,10,.22)';x.lineWidth=.8;x.beginPath();x.moveTo(32,58);x.lineTo(32,12);x.stroke()});
const momiji=(a,b,c)=>tingkat(x=>{x.translate(32,33);x.scale(1.06,1.06);const r=(d,q)=>[Math.sin(d*Math.PI/180)*q,-Math.cos(d*Math.PI/180)*q],L=[[-128,12],[-84,20.5],[-43,27],[0,30],[43,27],[84,20.5],[128,12]];x.fillStyle=grad(x,[-18,-26,16,24],a,b,c);x.beginPath();x.moveTo(...r(180,5));L.forEach(([d,q],i)=>{const m=i?(L[i-1][0]+d)/2:-158;x.quadraticCurveTo(...r(m-6,7),...r(m,8.4));for(const[e,f]of[[-15,.46],[-9.5,.5],[-10,.7],[-5.5,.74]])x.lineTo(...r(d+e,q*f));x.lineTo(...r(d,q));for(const[e,f]of[[5.5,.74],[10,.7],[9.5,.5],[15,.46]])x.lineTo(...r(d+e,q*f))});x.quadraticCurveTo(...r(158,8),...r(180,5));x.fill();x.strokeStyle='rgba(90,16,8,.36)';x.lineWidth=.7;x.beginPath();for(const[d,q]of L){x.moveTo(0,4);x.lineTo(...r(d,q*.84))}x.stroke();x.strokeStyle=c;x.lineWidth=1.5;x.lineCap='round';x.beginPath();x.moveTo(0,4);x.quadraticCurveTo(1,14,4,24);x.stroke()});
const ichou=(a,b,c)=>tingkat(x=>{x.fillStyle=grad(x,[14,6,40,54],a,b,c);x.beginPath();x.moveTo(32,44);x.bezierCurveTo(23,38,11,33,4,25);x.bezierCurveTo(7,16,13,10,20,8);x.quadraticCurveTo(26,6,30,9);x.quadraticCurveTo(32,14,32,19);x.quadraticCurveTo(32,14,34,9);x.quadraticCurveTo(38,6,44,8);x.bezierCurveTo(51,10,57,16,60,25);x.bezierCurveTo(53,33,41,38,32,44);x.fill();x.strokeStyle='rgba(150,96,12,.30)';x.lineWidth=.6;x.beginPath();for(let i=-5;i<6;i++){x.moveTo(32,43);x.quadraticCurveTo(32+i*2.6,30,32+i*4.9,13+Math.abs(i)*2.1)}x.stroke();x.strokeStyle=c;x.lineWidth=1.6;x.lineCap='round';x.beginPath();x.moveTo(32,43);x.quadraticCurveTo(33,52,37,61);x.stroke()});
const sasa=(a,b,c)=>tingkat(x=>{x.translate(32,32);x.rotate(.5);x.fillStyle=grad(x,[-6,0,6,0],a,b,c);x.beginPath();x.moveTo(0,31);x.bezierCurveTo(-7,18,-7.5,-8,0,-31);x.bezierCurveTo(7.5,-8,7,18,0,31);x.fill();x.strokeStyle='rgba(255,255,240,.42)';x.lineWidth=.8;x.beginPath();x.moveTo(0,29);x.lineTo(0,-27);x.stroke();x.strokeStyle='rgba(40,70,20,.2)';x.lineWidth=.5;x.beginPath();for(const d of[-3,3]){x.moveTo(d*.7,24);x.quadraticCurveTo(d*1.3,0,d*.3,-24)}x.stroke()});
const DAUN={semi:[sakura('#fffafa','#fbdde2','#eea9ba'),sakura('#fff6f7','#f7cad3','#e697ab'),sakura('#ffffff','#fdeced','#f3c3cd')],panas:[sasa('#93b957','#b7d47a','#6d9a3c'),sasa('#7ba548','#a4c768','#57842f'),sasa('#a8c566','#cbdf95','#82a748')],gugur:[momiji('#ef6f38','#c9341d','#8c150e'),momiji('#f39b3c','#df6122','#a83413'),ichou('#ffe58f','#f2c03a','#d0911c'),momiji('#dd4a2c','#a61c14','#6b0c0a')],himawari:[lancip('#fff3b8','#f5cb4a','#cf9220'),lancip('#ffec9e','#efb52b','#bd7a14')],mawar:[sakura('#7a5794','#35204a','#160b20'),sakura('#8d62aa','#42265a','#1c0e28')]};DAUN.api=DAUN.mawar;
const UKUR={semi:[9,15],panas:[13,23],gugur:[17,31],himawari:[11,19],mawar:[10,17]};

/* tempat mendarat: hanya benda padat (kartu, bingkai, tombol), tidak pernah di atas huruf */
const BENDA='.kartu,.kartuD,.foto,.fotoA,.tombol,.stempel,.capNo,.cap2,.kartuM,.geser table,.cari,.kelas>img,.gk>.btg:not(.bw),.maklumat,.daunPintu,.slipGerbang';
const bising=(x,s)=>{const i=Math.floor(x),f=x-i,h=n=>{const v=Math.sin((n+s*57.3)*127.1)*43758.5453;return v-Math.floor(v)},u=f*f*(3-2*f);return h(i)*(1-u)+h(i+1)*u};
function buatUdara(c){
  const x=c.getContext('2d');let vw=1,vh=1,dpr=1,W=0,kel=[],debu=[],bur=[],lekat=[],tutup=new Map(),lantai=[],detak=0,mulai=false,layar='';const kenal=new WeakSet(),tg={x:-99,y:-99,v:0};
  if(!diam)addEventListener('pointermove',e=>{tg.v=Math.hypot(e.clientX-tg.x,e.clientY-tg.y);tg.x=e.clientX;tg.y=e.clientY},{passive:true});
  addEventListener('mjp:musim',()=>{kel=[];lekat=[];tutup.clear();lantai=[];mulai=false;detak=0;x.clearRect(0,0,vw,vh)});
  const acak=(a,b)=>a+AC()*(b-a);
  function lahir(B,jn,atas){const khas=jn&&jn!=='sakura'&&DAUN[jn]&&AC()<.38?(jn==='api'?'mawar':jn):'',j=khas||MUSIM,k={j,p:acak(0,6.28),q:acak(0,6.28),w:acak(.7,1.25),r:acak(0,6.28),u:0};
    if(j==='dingin'){const a=AC();k.z=a<.66?acak(.12,.4):a<.94?acak(.4,.75):acak(.8,1);k.b=k.z>.44&&AC()<.13;k.s=k.b?acak(12,18):2.2+k.z*k.z*13;k.al=k.z>.8?.62:.5+k.z*.55;k.vy=13+k.z*36;k.am=5+k.z*13}
    else if(j==='panas'&&AC()<.5){k.h=1;k.z=acak(.4,1);k.s=acak(15,30);k.vx=acak(-14,14);k.vy=acak(-10,10)}
    else{const g=DAUN[j],[a,b]=UKUR[j];k.z=acak(.3,1);k.g=g[AC()*g.length|0];k.s=a+(b-a)*k.z*k.z;k.al=.62+.38*k.z;k.vy=(j==='gugur'?26:22)+k.z*24;k.am=j==='gugur'?30:22;k.tr=acak(.8,1.6)*(AC()<.5?-1:1)}
    k.x=B[0]+acak(-.06,1.12)*B[2];k.y=k.h?B[1]+acak(.2,.95)*B[3]:atas?B[1]-acak(12,atas>1?60:B[3]*.9):B[1]+AC()*B[3];return k}
  /* salju yang menumpuk: satu gundukan mulus untuk setiap benda, menebal pelan-pelan */
  function lukisTutup(t){const lb=Math.ceil(t.w)+12,H=t.maks*t.h,tg2=Math.ceil(t.maks)+12,s=dpr;if(!t.c)t.c=document.createElement('canvas');if(t.c.width!==Math.ceil(lb*s)||t.c.height!==Math.ceil(tg2*s)){t.c.width=Math.ceil(lb*s);t.c.height=Math.ceil(tg2*s)}const y=t.c.getContext('2d');y.setTransform(s,0,0,s,0,0);y.clearRect(0,0,lb,tg2);const dasar=tg2-6,N=Math.max(6,Math.ceil(t.w/5)),tepi=Math.min(26,t.w*.22),pr=X=>{const g=X+t.dunia,e=t.sambung?1:sst(0,tepi,X)*sst(0,tepi,t.w-X);return H*(t.sambung?.16+.70*bising(g/120,t.b)+.26*bising(g/37,t.b+3):.34+.46*bising(g/52,t.b)+.24*bising(g/17,t.b+3))*(.10+.90*e)},bw=X=>1.4+1.5*bising((X+t.dunia)/19,t.b+9)*(t.sambung?0:1);
    const jalur=dy=>{y.beginPath();y.moveTo(6,dasar+dy);for(let i=0;i<=N;i++){const X=t.w*i/N;y.lineTo(6+X,dasar-pr(X)+dy)}y.lineTo(6+t.w,dasar+dy);for(let i=N;i>=0;i--){const X=t.w*i/N;y.lineTo(6+X,dasar+bw(X)*Math.min(1,t.h*1.6)*(t.sambung?1:sst(0,8,X)*sst(0,8,t.w-X))+dy)}y.closePath()};
    y.save();y.filter='blur(1.6px)';y.fillStyle='rgba(58,44,40,.30)';jalur(2.2);y.fill();y.restore();y.fillStyle=grad(y,[0,dasar-t.maks,0,dasar+2],'#ffffff','#fafdff','#e3ecf6','#c6d5e6');jalur(0);y.fill();t.hl=t.h}
  function pindai(B){lantai=[];if(MU.mendarat===false||MUSIM==='biasa')return;const[bx,by,bw,bh]=B,ada=new Set(),yuki=MUSIM==='dingin';
    const masuk=(kunci,X,Y,w,o={})=>{if(Y<by+3||Y>by+bh+4||X+w<bx||X>bx+bw)return;lantai.push({kunci,x:X,y:Y,w,...o});ada.add(kunci);
      if(yuki&&!o.kecil){let t=tutup.get(kunci);if(!t){t=o.sambung?{b:7.3,h:Math.min(1,.5+W*.011),hl:-1,dunia:0}:{b:AC()*90,h:acak(.4,.66),hl:-1,dunia:0};tutup.set(kunci,t)}t.x=X;t.y=Y;if(Math.abs((t.w||0)-w)>1){t.w=w;t.hl=-1}t.dunia=o.dunia||0;t.sambung=!!o.sambung;t.maks=o.maks||clamp(3+w*.018,4,10);t.e=o.e;t.ox=o.ox;t.oy=o.oy}
      else if(!yuki&&!kenal.has(kunci)){kenal.add(kunci);const n=o.kecil?AC()<.28:Math.min(3,w/210+AC()*.9);for(let i=0;i<n&&lekat.length<44;i++){const k=lahir(B,B.jn);if(k.h||!k.g)continue;k.x=X+acak(5,Math.max(6,w-5));tidur(k,lantai[lantai.length-1]);k.u=1}}};
    for(const e of $$(BENDA)){if(lantai.length>48)break;const r=e.getBoundingClientRect();if(r.width<18||e.closest('.muncul:not(.jadi),.jauh,[hidden],.gk:not(.ada)'))continue;const bulat=e.matches('.capNo,.cap2');masuk(e,r.left+(bulat?r.width*.24:0),r.top+(bulat?r.height*.035:0),r.width*(bulat?.52:1),{e,ox:bulat?r.width*.24:0,oy:bulat?r.height*.035:0})}
    for(const f of MJP.permukaan)for(const p of f()||[])masuk(p.kunci,p.x,p.y,p.w,p);
    for(const k of tutup.keys())if(!ada.has(k))tutup.delete(k);
    for(const k of lekat)if(k.e){if(!k.e.isConnected||!k.e.getClientRects().length){k.pergi=1;continue}const r=k.e.getBoundingClientRect();k.x=r.left+k.dx;k.y=r.top+k.dy}}
  function tidur(k,l){const r=l.e?l.e.getBoundingClientRect():null;k.y=l.y;k.e=l.e||null;k.dx=r?k.x-r.left:0;k.dy=r?l.y-r.top:0;k.t=0;k.lama=acak(9,24);k.rb=acak(-.22,.22);k.pip=acak(.34,.6);k.pergi=0;lekat.push(k)}
  const gbr=(a,px)=>pas(a,px*dpr);
  const o={batas:null,ukur(){dpr=Math.min(devicePixelRatio||1,vw<700?2:1.75);vw=akar.clientWidth;vh=innerHeight;c.width=vw*dpr;c.height=vh*dpr;x.setTransform(dpr,0,0,dpr,0,0);x.imageSmoothingQuality='high';const l=vw+'x'+vh;if(l!==layar){layar=l;lekat=[];tutup.clear();lantai=[];detak=0}},
    percik(X,Y,n,k=1,w='emas'){if(diam)return;for(let i=0;i<n;i++){const a=AC()*6.283,v=(.4+AC()*2.6)*k;debu.push({x:X,y:Y,b:TITIK[w]||TITIK.emas,vx:Math.cos(a)*v,vy:Math.sin(a)*v-.3,u:1,l:.008+AC()*.02,z:2+AC()*7*Math.min(k,1.6)})}if(debu.length>420)debu.splice(0,debu.length-420)},
    burung(X,Y,z,a=1,v=1){if(diam||(S.efek||{}).burung===false)return;bur.push({x:X,y:Y,vx:a*(70+AC()*40)*v,vy:-(70+AC()*30)*v,z,u:0,f:AC()*6});if(bur.length>8)bur.shift()},
    sibuk:()=>debu.length||bur.length||kel.length||lekat.length||tutup.size,get lekat(){return lekat.length+tutup.size},get jatuh(){return kel.length},get lantai(){return lantai},
    lukis(dt,gs,jn,mau,gy=0){x.clearRect(0,0,vw,vh);if(diam)return;const B=o.batas||[0,0,vw,vh],[bx,by,bw,bh]=B,sd=Math.min(dt,3)/60,yuki=MUSIM==='dingin';B.jn=jn;W+=sd;
      mau=MUSIM==='biasa'?0:Math.round(mau*(MU.lebat==null?1:+MU.lebat)*(yuki?2.1:MUSIM==='gugur'?.62:.85));
      while(kel.length<mau)kel.push(lahir(B,jn,mulai?1:0));if(mau)mulai=true;
      const RK=new Map(),rk=e=>{let r=RK.get(e);if(!r)RK.set(e,r=e.getBoundingClientRect());return r};for(const l of lantai)if(l.e&&l.ox!=null){const r=rk(l.e);l.x=r.left+l.ox;l.y=r.top+l.oy}else{l.x-=gs;l.y-=gy}for(const t of tutup.values())if(t.e&&t.ox!=null){const r=rk(t.e);t.x=r.left+t.ox;t.y=r.top+t.oy}else{t.x-=gs;t.y-=gy}for(const k of lekat)if(k.e&&k.e.isConnected){const r=rk(k.e);k.x=r.left+k.dx;k.y=r.top+k.dy}else{k.x-=gs;k.y-=gy}
      detak-=dt;if(detak<0&&mau&&Math.abs(gs)+Math.abs(gy)<30){detak=20;pindai(B)}
      const angin=.55*Math.sin(W*.17)+.3*Math.sin(W*.43+1.7)+.15*Math.sin(W*1.1+.6);
      x.save();x.beginPath();x.rect(bx,by,bw,bh);x.clip();
      for(const t of tutup.values()){t.h=Math.min(1,t.h+sd*.011);if(t.hl<0||t.h-t.hl>.05)lukisTutup(t);x.drawImage(t.c,t.x-6,t.y-t.c.height/dpr+6,t.c.width/dpr,t.c.height/dpr)}
      for(const k of lekat){k.t+=sd;k.u=Math.min(1,k.u+sd*2);const sapu=tg.v>4&&Math.abs(tg.x-k.x)<24&&Math.abs(tg.y-k.y)<20;if(sapu||k.pergi||k.t>k.lama){k.bangun=1;k.vx0=sapu?(k.x-tg.x)*2.4:angin*20;kel.push(k);continue}
        const s=k.s;x.globalAlpha=.20*k.u;x.fillStyle='#2a1712';x.beginPath();x.ellipse(k.x+1,k.y+.6,s*.40,s*.09,0,0,7);x.fill();x.globalAlpha=k.al*k.u;x.save();x.translate(k.x,k.y-s*.10);x.rotate(k.rb);x.scale(1,k.pip);x.rotate(k.r);x.drawImage(gbr(k.g,s),-s/2,-s/2,s,s);x.restore()}
      tg.v*=.8;lekat=lekat.filter(k=>!k.bangun&&k.x>bx-50&&k.x<bx+bw+50&&k.y>by-30&&k.y<by+bh+40);
      let lebih=kel.length-mau;for(const k of kel){if(k.bangun){k.bangun=0;k.e=null}const y0=k.y;k.p+=sd*k.w*1.5;
        if(k.h){k.vx+=(Math.sin(W*.7*k.w+k.q)*16-k.vx*.35)*sd;k.vy+=(Math.cos(W*.9*k.w+k.p*.3)*13-k.vy*.4)*sd;k.x+=k.vx*sd*2-gs*(.4+.5*k.z);k.y+=k.vy*sd*2-gy*(.5+.4*k.z)}
        else{const g=Math.sin(k.p),ay=k.am*g*Math.cos(k.p*.37+k.q);k.x+=(angin*(12+30*k.z)-6+ay+(k.vx0||0))*sd-gs*(.35+.6*k.z);k.y+=k.vy*(yuki&&k.j==='dingin'?1:.72+.5*Math.abs(Math.cos(k.p)))*sd-gy*(.4+.5*k.z);if(k.vx0)k.vx0*=Math.exp(-sd*1.6);k.r+=(k.tr||.3)*(.35+.65*Math.abs(g))*sd}
        k.u=Math.min(1,k.u+sd*.9);if(k.x<bx-40)k.x+=bw+76;else if(k.x>bx+bw+40)k.x-=bw+76;
        if(k.y>by+bh+20||k.y<by-bh-60||k.h&&(k.y<by-30)){if(lebih>0){k.mati=1;lebih--;continue}Object.assign(k,{g:null,h:0,b:0,vx0:0},lahir(B,jn,2));continue}
        if(k.h){const n=.18+.82*Math.pow(.5+.5*Math.sin(W*1.5*k.w+k.q),1.6);x.globalAlpha=n*k.u;x.drawImage(HOTARU,k.x-k.s/2,k.y-k.s/2,k.s,k.s);continue}
        if(k.z>.36&&k.y>y0&&k.u>.5)for(const l of lantai)if(y0<=l.y&&k.y>=l.y&&k.x>l.x+3&&k.x<l.x+l.w-3){if(k.j==='dingin'){const t=tutup.get(l.kunci);if(t){t.h=Math.min(1,t.h+3/(t.w+60));k.mati=1}}else if(lekat.length<40&&AC()<.55&&(!l.kecil||AC()<.4)){k.mati=1;const n={...k,mati:0};tidur(n,l)}break}
        if(k.mati){if(kel.length<=mau)kel.push(lahir(B,jn,2));continue}
        const s=k.s;x.globalAlpha=k.al*k.u;if(k.j==='dingin'){if(k.b){x.save();x.translate(k.x,k.y);x.rotate(k.r);x.drawImage(gbr(KRISTAL,s),-s/2,-s/2,s,s);x.restore()}else{const q=s*1.5;x.drawImage(gbr(SALJU,q),k.x-q/2,k.y-q/2,q,q)}}
        else{x.save();x.translate(k.x,k.y);x.rotate(Math.sin(k.p)*.55);x.scale(1,.28+.72*Math.abs(Math.cos(k.p*.9+k.q)));x.rotate(k.r);x.drawImage(gbr(k.g,s),-s/2,-s/2,s,s);x.restore()}}
      kel=kel.filter(k=>!k.mati);x.globalAlpha=1;
      for(const b of bur){b.u+=dt/60;b.f+=dt*(.10+.07*Math.max(0,-b.vy*.01));b.x+=b.vx*dt/60-gs;b.y+=b.vy*dt/60-gy;b.vy+=(Math.sin(b.u*.5+b.f*.02)*20-b.vy)*.006*dt;gambarBurung(b)}
      bur=bur.filter(b=>b.u<26&&b.x>-300&&b.x<vw+300&&b.y>-160);x.restore();
      if(debu.length){x.globalCompositeOperation='lighter';for(const d of debu){d.x+=d.vx*dt-gs;d.y+=d.vy*dt-gy;d.vx*=.965;d.vy=d.vy*.965-.012*dt;d.u-=d.l*dt;if(d.u>0){x.globalAlpha=d.u;const z=d.z*(.4+.6*d.u);x.drawImage(d.b,d.x-z,d.y-z,z*2,z*2)}}debu=debu.filter(d=>d.u>0);x.globalAlpha=1;x.globalCompositeOperation='source-over'}}};
  function gambarBurung(b){const z=b.z*sst(0,.9,b.u),k=b.vx<0?-1:1,w=Math.sin(b.f);x.save();x.translate(b.x,b.y+Math.sin(b.f*.5)*3);x.scale(z*k,z);x.rotate(clamp(b.vy*.003,-.35,.3));
    const pl=(w0,...p)=>{x.fillStyle=w0;x.beginPath();x.moveTo(p[0],p[1]);for(let i=2;i<p.length;i+=2)x.lineTo(p[i],p[i+1]);x.closePath();x.fill()};
    pl('#b99f82',.30,-.04,-.34,0,.02,-1.02*w-.12);pl('#e9d9bf',-.12,.06,-1.12,-.42,-.30,.24);pl('#d8c3a3',.1,.04,.92,-.62,.24,.22);pl('#a3140c',.92,-.62,1.2,-.40,.80,-.48);pl('#f5ead6',-.42,.03,.34,0,.16,.26,-.2,.27);pl(w>0?'#fffaf0':'#dcc7a8',.34,0,-.42,.03,-.28,-1.16*w-.06);x.restore()}
  return o;
}
MJP.buatUdara=buatUdara;

/* ---------- musik dan perpindahan halaman ada di lagu.js ---------- */
{const m=document.createElement('script');m.src='lagu.js';document.body.append(m)}

/* ---------- pilihan tema musim untuk pengunjung ---------- */
const IKON={otomatis:'<circle cx="14" cy="14" r="9.6"/><path d="M14 8.4V14l3.8 2.6"/>',semi:'<path d="M14 13c-2.6-2.4-3-5.6-1.2-8.2L14 6.4l1.2-1.6C17 7.4 16.6 10.6 14 13zM15 13.6c1.4-3.2 4.3-4.6 7.4-3.7l-.9 1.9 1.9.7c-1.8 2.6-5 3.300-8.4 1.100zM14.700 14.800c3.500.3 5.700 2.600 5.800 5.800l-2-.2-.1 2c-3-1.100-4.600-4-3.700-7.600zM13.300 14.800c.9 3.600-.7 6.500-3.700 7.600l-.1-2-2 .2c.1-3.200 2.300-5.500 5.800-5.800zM13 13.600c-3.400 2.200-6.600 1.500-8.400-1.100l1.900-.7-.9-1.900c3.100-.9 6 .5 7.400 3.700z"/>',panas:'<path d="M6 23C5 12.500 11.500 5.500 23 5c.5 11-6.500 17.500-17 18z"/><path d="M5 24 17 11.500M10.500 17.800l.2-5M13.600 14.800l4.600-.1"/>',gugur:'<path d="M14 25v-6.500M14 18.500 8 20.200l1.200-3-5.700-3.700 2.600-1-1-4.300 4.200 2.200 1-1.700 1.600 2.300L14 3.500l2.100 7.500 1.600-2.300 1 1.700 4.200-2.200-1 4.300 2.600 1-5.700 3.700 1.200 3z"/>',dingin:'<path d="M14 3.500v21M4.900 8.700l18.200 10.600M23.100 8.700 4.900 19.300M11.300 5.200 14 7.700l2.700-2.500M11.300 22.800 14 20.300l2.700 2.500M5.100 12.100l3.500-1.100-.8-3.600M22.900 15.900l-3.500 1.100.8 3.600M22.900 12.100l-3.500-1.100.8-3.600M5.100 15.900l3.500 1.100-.8 3.600"/>',biasa:'<circle cx="14" cy="14" r="9.6"/><path d="M7.300 7.300l13.400 13.400"/>'};
const NAMAM={otomatis:['temaOtomatis','Otomatis'],semi:['temaSemi','Musim Semi'],panas:['temaPanas','Musim Panas'],gugur:['temaGugur','Musim Gugur'],dingin:['temaDingin','Musim Dingin'],biasa:['temaBiasa','Tanpa Musim']},KETM={semi:'Kelopak sakura',panas:'Daun bambu dan kunang-kunang',gugur:'Momiji dan ginkgo',dingin:'Salju',biasa:'Tampilan biasa'};for(const[k,v]of Object.values(NAMAM))if(!KATA[k])KATA[k]=v;
const svgM=k=>`<svg viewBox="0 0 28 28" aria-hidden="true">${IKON[k]}</svg>`,ti=$('.temaI');
if(ti){if((S.efek||{}).tema===false||S.sunting)ti.parentElement.remove();else{const w=ti.parentElement,p=document.createElement('div');p.className='temaP';p.hidden=true;p.setAttribute('role','menu');p.setAttribute('aria-label',KATA.temaJudul||'Tema musim');w.append(p);
  const kini=()=>{let k='';try{k=localStorage.mjpTema||''}catch(_){}return PILIHAN.includes(k)?k:'otomatis'},segar=()=>{ti.innerHTML=svgM(MUSIM);ti.setAttribute('aria-label',KATA.temaJudul||'Tema musim');ti.title=KATA.temaJudul||'Tema musim';p.innerHTML=`<p>${aman(KATA.temaJudul||'Tema musim')}</p>`+['otomatis',...PILIHAN].map(k=>`<button type="button" role="menuitemradio" data-m="${k}" aria-checked="${kini()===k}">${svgM(k)}<span>${aman(KATA[NAMAM[k][0]])}<small>${aman(k==='otomatis'?KATA.sekarang+' '+KATA[NAMAM[BAWAAN][0]].toLowerCase():KETM[k])}</small></span></button>`).join('');$$('button',p).forEach(b=>b.onclick=()=>{MJP.gantiMusim(b.dataset.m);segar();tutupT();ti.focus()})},tutupT=()=>{p.hidden=true;ti.setAttribute('aria-expanded',false)};
  segar();ti.onclick=e=>{e.stopPropagation();p.hidden=!p.hidden;ti.setAttribute('aria-expanded',!p.hidden)};document.addEventListener('click',e=>{if(!p.hidden&&!e.target.closest('.temaW'))tutupT()});addEventListener('keydown',e=>{if(e.key==='Escape'&&!p.hidden){tutupT();ti.focus()}})}}

/* ---------- kaki halaman ---------- */
const K=S.kaki||{};
if(K.kredit!=null)for(const e of $$('.kakiIsi'))e.innerHTML=(K.x?`<a class="xA" href="${aman(web(K.x))}" target="_blank" rel="noopener" aria-label="Akun X Mahoutokoro JP"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M18.244 2.250h3.308l-7.227 8.260 8.502 11.240H16.170l-5.214-6.817L4.990 21.750H1.680l7.730-8.835L1.254 2.250H8.080l4.713 6.231zm-1.161 17.520h1.833L7.084 4.126H5.117z"/></svg></a>`:'')+`<p class="hak">${String(K.hak||'').replace('{tahun}',new Date().getFullYear()).replace(/© /g,'©\u00a0').split(' · ').map(t=>`<span>${aman(t)}</span>`).join('<i> · </i>')}</p><p class="kredit">${aman(K.kredit)}</p>`;
/* ---------- maklumat ---------- */
const P=S.pengumuman||{},kini=Date.now(),dari=Date.parse(P.mulai||'')||0,sampai=Date.parse(P.selesai||'')||1/0;
if(P.aktif&&P.teks&&kini>=dari&&kini<=sampai&&!S.bingkai){const kunci='m'+[...(P.judul||'')+P.teks].reduce((a,b)=>(a*31+b.charCodeAt(0))|0,7);let sudah=false;try{sudah=localStorage.mjpMaklumat===kunci}catch(_){}
  if(!sudah){const m=document.createElement('aside');m.className='maklumat';m.setAttribute('aria-label','Pengumuman');m.innerHTML=`<b lang="ja" aria-hidden="true">告知</b><div>${P.judul?`<h2>${aman(P.judul)}</h2>`:''}<p>${aman(P.teks).replace(/\n/g,'<br>')}</p>${P.tautan?`<a href="${aman(web(P.tautan))}"${/^https?:/.test(P.tautan)?' target="_blank" rel="noopener"':''}>${aman(P.tombol||'Selengkapnya')}</a>`:''}</div><button type="button" aria-label="${aman(MJP.kata('tutup'))}">×</button>`;$('button',m).onclick=()=>{m.classList.remove('ada');try{localStorage.mjpMaklumat=kunci}catch(_){}setTimeout(()=>m.remove(),600)};document.body.append(m);
    const tampil=()=>akar.classList.contains('tutup')?setTimeout(tampil,400):setTimeout(()=>m.classList.add('ada'),1600);tampil()}}

/* ---------- pengelola yang sedang masuk ---------- */
if(S.dev&&!S.sunting&&!S.bingkai&&!/^developer/.test(S.sini)){const a=document.createElement('a');a.className='keDev';a.href='developer.html#sunting='+S.sini;a.innerHTML=(S.status(S.sini)!=='buka'?'<i></i>Ditutup untuk pengunjung · ':'')+'Sunting halaman';document.body.append(a)}
/* ---------- maskot halaman asrama ---------- */
if(akar.dataset.asrama&&(S.efek||{}).maskot!==false&&!S.sunting){const m=document.createElement('script');m.src='maskot.js';document.body.append(m)}
})();
