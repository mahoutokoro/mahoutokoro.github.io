/* Mahoutokoro JP: mesin gulungan bersama.
   Isi: menu, mesin lukisan (tinta menjadi warna), batang gulungan, sihir tangan. Kelopak, musim, dan musik ada di suasana.js.
   Dipakai oleh susur.js (halaman menyamping) dan acuan.js (halaman ke bawah). */
(()=>{
const $=(q,e=document)=>e.querySelector(q),$$=(q,e=document)=>[...e.querySelectorAll(q)],akar=document.documentElement;
const diam=matchMedia('(prefers-reduced-motion:reduce)').matches;
const clamp=(v,a=0,b=1)=>Math.max(a,Math.min(b,v)),lerp=(a,b,t)=>a+(b-a)*t,sst=(a,b,v)=>{v=clamp((v-a)/(b-a));return v*v*(3-2*v)},io=t=>t<.5?4*t*t*t:1-Math.pow(-2*t+2,3)/2;

/* ---------- MENU: isinya di data/situs.js, diubah lewat developer.html ---------- */
const S=window.SITUS||(window.SITUS={menu:[],halaman:{},status:()=>'buka'}),sini=S.sini||'index.html';
if(S.tl)S.tl.sapu();
// mode sunting (di dalam ruang developer): beri nomor setiap elemen asli sebelum skrip lain mengubah halaman
S.sunting=window!==parent&&/[?&]sunting/.test(location.search);if(S.sunting){akar.classList.add('sunting');[...document.body.querySelectorAll('*')].forEach((e,i)=>e._k=i)}
function pasangMenu(){
  const h=$('.atas');if(!h)return;const luar=u=>/^https?:/.test(u)?' target="_blank" rel="noopener"':'',kini=u=>u===sini?' aria-current="page"':'',teks=s=>{const d=document.createElement('div');d.textContent=s||'';return d.innerHTML},al=u=>String(u||'#').replace(/"/g,'&quot;').replace(/^javascript:/i,'#');
  const tampil=m=>{if(m.sembunyi)return false;const p=(S.halaman||{})[String(m.u||'').split('#')[0]];return!p||p.menu!=='sembunyi'&&(S.status(m.u.split('#')[0])!=='tutup'||p.menu==='tampil')};
  const MENU=(S.menu||[]).map(m=>m.sub?{...m,sub:m.sub.filter(tampil)}:m).filter(m=>m.sub?!m.sembunyi&&m.sub.length:tampil(m));
  h.innerHTML=`<a class="merek" href="index.html" aria-label="Mahoutokoro, ke beranda"><img src="img/umum/logo-k.webp" alt="" width="120" height="121"><b lang="ja">魔法所</b></a>
<button type="button" class="pintuMenu" aria-expanded="false" aria-controls="menu" aria-label="Menu"><i></i></button>
<nav class="menu" id="menu" aria-label="Menu utama"><ul>${MENU.map((m,i)=>m.sub?`<li class="grup${m.sub.some(x=>x.u===sini)?' kini':''}"><button type="button" aria-expanded="false" aria-controls="m${i}">${teks(m.n)}</button><ul id="m${i}">${m.sub.map(x=>`<li><a href="${al(x.u)}"${luar(x.u)}${kini(x.u)}>${teks(x.n)}</a></li>`).join('')}</ul></li>`:`<li class="tunggal"><a href="${al(m.u)}"${luar(m.u)}${kini(m.u)}>${teks(m.n)}</a></li>`).join('')}</ul></nav>
<div class="deretI"><a class="ikonA rumahI" href="index.html" aria-label="Beranda" title="Beranda"${sini==='index.html'?' aria-current="page"':''}><svg viewBox="0 0 28 28" aria-hidden="true"><path d="M3.4 7.6q10.6 2.8 21.2 0"/><path d="M5.6 12.6h16.8M8.8 8.7 8 24M19.2 8.7 20 24M14 9v3.6"/></svg></a><div class="temaW"><button type="button" class="ikonA temaI" aria-haspopup="true" aria-expanded="false"></button></div><button type="button" class="ikonA tombolMusik" aria-pressed="false"><svg viewBox="0 0 28 28" aria-hidden="true"><path d="M10.5 20.5V8.2l9-2.2v12.3"/><path d="M10.5 11.6l9-2.2"/><ellipse cx="8.1" cy="20.6" rx="2.6" ry="2" fill="currentColor"/><ellipse cx="17.1" cy="18.4" rx="2.6" ry="2" fill="currentColor"/><path class="g1" d="M22.6 11.4q1.5 2.4 0 4.8"/><path class="g2" d="M24.9 9.6q2.7 4.2 0 8.4"/><path class="cr" d="M4.6 4.8 23.6 24"/></svg></button><a class="ikonA kunciI" href="developer.html" aria-label="Ruang pengelola" title="Ruang pengelola"><svg viewBox="0 0 28 28" aria-hidden="true"><circle cx="9" cy="14" r="4.8"/><path d="M13.8 14H24.4M20.4 14v3.9M23.7 14v2.8"/></svg></a></div>`;
  const grup=$$('.grup',h),pintu=$('.pintuMenu',h);
  const tutup=()=>grup.forEach(g=>{g.classList.remove('buka');g.firstElementChild.setAttribute('aria-expanded',false)}),tutupSemua=()=>{tutup();akar.classList.remove('menuBuka');pintu.setAttribute('aria-expanded',false)};
  grup.forEach(g=>{g.firstElementChild.onclick=()=>{const b=!g.classList.contains('buka');tutup();g.classList.toggle('buka',b);g.firstElementChild.setAttribute('aria-expanded',b)}});
  pintu.onclick=()=>{const b=akar.classList.toggle('menuBuka');pintu.setAttribute('aria-expanded',b)};
  document.addEventListener('click',e=>{if(!e.target.closest('.atas'))tutupSemua()});
  document.addEventListener('keydown',e=>{if(e.key!=='Escape')return;const g=grup.find(g=>g.classList.contains('buka'));if(g){tutup();g.firstElementChild.focus()}else if(akar.classList.contains('menuBuka')){tutupSemua();pintu.focus()}});
}

/* ---------- mesin lukisan: satu bidang datar, dunia diukur dalam tinggi kertas (P = 1) ---------- */
const VS=`#version 300 es
in vec2 a;uniform vec4 kotak;uniform vec2 cam;out vec2 uv,wp;void main(){uv=a;wp=kotak.xy+a*kotak.zw;gl_Position=vec4((wp.x-cam.x)/cam.y,1.-2.*wp.y,0,1);}`;
const DASAR=`#version 300 es
precision highp float;in vec2 uv,wp;out vec4 o;uniform sampler2D kertas,riuh;uniform float t,gelap;uniform vec2 cam;uniform vec4 kotak;
vec3 kt(vec2 p){return texture(kertas,p*1.25).rgb*vec3(1.02,1.,.97);}
float L(vec3 c){return dot(c,vec3(.3,.59,.11));}
float g2(float x,float w){x/=w;return exp(-x*x);}`;
// halaman asrama memakai kertas celup. Di atasnya lukisan digambar dengan tinta emas (kindei) sebelum warnanya muncul
const ASRAMA=document.documentElement.dataset.asrama,bahan=n=>ASRAMA?`img/asrama/${ASRAMA}-${n}.webp`:`img/${n}.webp`;
const F_KERTAS=DASAR+`void main(){o=vec4(kt(wp),1);}`;
// sekali per gambar: garis tinta (R), cahaya lampu (G), daun yang berayun (B), awan dan air (A)
const F_GURAT=DASAR+`uniform sampler2D warna;uniform vec2 px;uniform vec4 alir;
void main(){float A=0.,B=0.,wa=0.,wb=0.;for(float y=-4.;y<=4.;y++)for(float x=-4.;x<=4.;x++){float l=pow(L(texture(warna,uv+vec2(x,y)*px).rgb),.6),r=x*x+y*y,p=exp(-r/1.7),k=exp(-r/7.);A+=l*p;wa+=p;B+=l*k;wb+=k;}
 A/=wa;B/=wb;float t1=max(smoothstep(-.004,-.045,A-B),smoothstep(.36,.16,A)*.4);
 vec3 c=textureLod(warna,uv,2.6).rgb,d=textureLod(warna,uv,6.4).rgb;float mx=max(c.r,max(c.g,c.b)),mn=min(c.r,min(c.g,c.b)),sat=(mx-mn)/(mx+.01),la=L(c);
 float lampu=smoothstep(.09,.27,la-L(d))*smoothstep(.45,.8,mx)*mix(.25,1.,smoothstep(.08,.32,sat));
 float merah=smoothstep(.05,.13,c.r-c.g)*smoothstep(-.02,.05,c.b-c.g),hijau=smoothstep(0.,.05,c.g-c.r)*smoothstep(.02,.08,c.g-c.b)*.6,kuning=smoothstep(.12,.3,c.g-c.b)*smoothstep(-.02,.1,c.r-c.g)*.5;
 float awan=smoothstep(alir.x,alir.x+.05,uv.y+.16*pow(abs(uv.x-.5)*2.,1.5))*smoothstep(.6,.42,sat)*smoothstep(.22,.36,la);
 float laut=smoothstep(alir.y-.01,alir.y+.02,uv.y)*smoothstep(alir.z+.02,alir.z-.02,uv.y)*(1.-max(merah,hijau*1.6))*smoothstep(.12,-.05,c.r-c.b*1.3)*.5;
 o=vec4(1.-t1,lampu,max(max(merah,hijau),kuning)*smoothstep(.1,.24,la)*(1.-awan),max(awan,laut*step(alir.y,.99)));}`;
const F_LUKIS=DASAR+`
uniform sampler2D warna,gurat;uniform float To,F,umur,rusak,pijar,tembus;uniform int pancar;uniform vec3 tangan,sihir,pusar,bulan;uniform vec2 asal,tetikus;uniform vec3 ki[6];uniform vec4 pot,tepi,alir;uniform float asp;
void main(){
 vec4 r1=texture(riuh,wp*.55),r2=texture(riuh,wp*1.9+.37);float f=r1.r*.68+r2.r*.32,lw=kotak.z,lh=kotak.w;
 float s=pancar==1?To-length((wp-asal)*vec2(1.,1.15)):min(F-wp.x,umur*1.25-(wp.x-max(kotak.x,cam.x-cam.y))*.55);s+=(f-.5)*.85;
 float kk=0.,cc=-9.;
 for(int i=0;i<6;i++){float a=ki[i].z;if(a<0.)continue;float d=distance(wp,ki[i].xy)+(f-.5)*.09,rd=a*.62-a*a*.055;
  kk+=(g2(d-rd,.045)+.3*smoothstep(rd,rd*.2,d)*exp(-a*1.1))*clamp(1.-a/3.2,0.,1.);cc=max(cc,.34*smoothstep(0.,1.,a)*(1.-smoothstep(6.,9.,a))-d+.3*step(d,.5));}
 s=max(s,cc+.1);
 float gar=smoothstep(.0,.24,s),sap=smoothstep(.14,.52,s),wr=smoothstep(.38,.8,s);
 vec2 q=pot.xy+uv*pot.zw;vec2 ge=vec2(1.)-smoothstep(.0,.03,abs(q-.5)-.47);
 q.x+=((uv.y-.4)*(tetikus.x*.006+(cam.x-(kotak.x+lw*.5))*.010))*ge.x;q.y+=tetikus.y*.0022*ge.y;
 vec4 m=texture(gurat,q);
 float an=texture(riuh,vec2(wp.x*.22-t*.03,wp.y*.2)).r;
 q+=vec2(sin(t*1.15+wp.x*15.+wp.y*7.),cos(t*.9+wp.x*11.))*.0019*m.b*(.3+1.5*an);
 vec2 v=vec2(0.);if(uv.y>alir.z)v=vec2(.034,-.005)*m.a;else q+=(texture(riuh,vec2(wp.x*.9+t*.012,wp.y*5.-t*.05)).rg-.5)*vec2(.016,.006)*m.a;
 if(pusar.z>0.){vec2 d=(q-pusar.xy)*vec2(asp,1.);float r=length(d)/pusar.z;if(r<1.){float w=-t*.7*smoothstep(1.,.55,r)-(1.-r)*.5*sin(t*.4);d=mat2(cos(w),-sin(w),sin(w),cos(w))*d;q=mix(q,pusar.xy+d/vec2(asp,1.),smoothstep(1.,.86,r));}}
 vec3 C;if(m.a>.02&&uv.y>alir.z){float a1=fract(t*.045),a2=fract(a1+.5);C=mix(texture(warna,q-v*(a1-.5)).rgb,texture(warna,q-v*(a2-.5)).rgb,abs(a1*2.-1.));}else C=texture(warna,q).rgb;
 float g=texture(gurat,q).r,ti=1.-g;vec3 kr=kt(wp);
 float l=L(C);vec3 su=mix(vec3(.12,.085,.075),vec3(1.),pow(clamp(l*1.45,0.,1.),.75));
 vec3 c=kr*mix(vec3(1.),vec3(.14,.10,.09),ti*gar*.94);c=mix(c,kr*su*mix(1.,g,.55),sap*.86);
 if(gelap>.5){c=mix(kr,vec3(.93,.72,.46),ti*gar*.85);c=mix(c,mix(kr*.6,vec3(.92,.76,.54),pow(clamp(l*1.3,0.,1.),.85))*mix(1.,g,.35),sap*.82);}
 c*=1.-.16*g2(s-.09,.05)*(.4+.6*r2.g);
 float fl=.5+.5*sin(t*1.7+texture(riuh,wp*3.1).g*26.);
 vec3 w=mix(C,C*kr*1.22,.20*(1.-gelap))*mix(1.,g,.22)*(.96+.08*r2.b);
 float bl=bulan.z>0.?length((q-bulan.xy)*vec2(asp,1.)):9.;
 w+=C*m.g*(.06+.34*fl)*pijar*(1.-.85*smoothstep(bulan.z*1.4,bulan.z,bl));
 if(bulan.z>0.)w+=sihir*.42*exp(-max(bl-bulan.z,0.)/(bulan.z*1.8))*smoothstep(bulan.z*.8,bulan.z*1.1,bl)*(.42+.16*sin(t*.7));
 if(pusar.z>0.){float d=length((q-pusar.xy)*vec2(asp,1.));w+=sihir*.4*exp(-max(d-pusar.z*.9,0.)/(pusar.z*.6))*(.26+.12*sin(t*1.3));}
 float hl=tangan.z*exp(-dot(wp-tangan.xy,wp-tangan.xy)/.016);w+=C*hl*.45+sihir*ti*hl*.45;
 // kegelapan yang merusak lukisan
 if(rusak>0.){float n=texture(riuh,wp*.8+vec2(t*.006,0.)).b*.6+r2.b*.4,k=smoothstep(1.-rusak*.85,1.-rusak*.85+.08,n);w=mix(w,w*vec3(.10,.05,.06),k*.95);w+=vec3(.9,.12,.05)*g2(n-(1.-rusak*.85),.014)*rusak*.9;}
 c=mix(c,w,wr);
 float pj=g2(s-.5,.075);c+=sihir*pj*(ti*1.1+.10+.25*step(.80,r2.g));
 c+=sihir*ti*hl*.25*(1.-wr)+(sihir*(ti*1.5+.07)+C*(.5+1.8*m.g))*kk*max(gar,.15);
 // tepi kertas yang tidak rata
 float bs=min(1.,min(lw,lh)*1.6);vec4 j=vec4(uv.x*lw,uv.y*lh,(1.-uv.x)*lw,(1.-uv.y)*lh)-vec4(.015+.15*f*bs,.014+.022*f,.015+.15*f*bs,.014+.022*f)*vec4(1.,1.,1.,1.);
 float e=1.,dk=9.;if(tepi.x>.5){e*=smoothstep(0.,.05*bs,j.x);dk=min(dk,j.x);}if(tepi.y>.5){e*=smoothstep(0.,.016,j.y);dk=min(dk,j.y);}if(tepi.z>.5){e*=smoothstep(0.,.05*bs,j.z);dk=min(dk,j.z);}if(tepi.w>.5){e*=smoothstep(0.,.016,j.w);dk=min(dk,j.w);}
 float al=1.;if(tepi.x<-.5)al=smoothstep(.0,.13,uv.x*lw-.05-.33*f);if(tepi.z<-.5)al*=smoothstep(.0,.13,(1.-uv.x)*lw-.05-.33*f);
 vec3 lr=kr*mix(vec3(1.),vec3(.80,.70,.60),.5*g2(dk,.01)*sap);if(gelap>.5)lr=mix(kr,vec3(.86,.66,.42),.42*g2(dk,.005)*sap);
 if(tembus>.5){al*=e*smoothstep(0.,.4,s);}else c=mix(lr,c,e);o=vec4(c*al,al);}`;
// sapuan tinta gelap di belakang tulisan. Bila punya lukisan latar, lukisannya muncul dari dalam tinta dan menggelap di balik tulisan.
// arahG: 0 tulisan di kiri, 1 tulisan di bawah (HP), 2 tulisan di kedua sisi, 3 tulisan memenuhi panel, 4 di kanan, 5 di tengah
const F_TINTA=DASAR+`uniform vec3 celup,sihir;uniform float F,umur,ada,arahG;uniform sampler2D latar;uniform vec4 lpot;uniform vec2 tetikus;
void main(){vec4 r1=texture(riuh,wp*.5+.2),r2=texture(riuh,wp*1.7),r3=texture(riuh,vec2(wp.x*.35,wp.y*3.));float f=r1.r*.6+r2.r*.4,lw=kotak.z,lh=kotak.w;
 float s=min(F-wp.x,umur*1.6-(wp.x-max(kotak.x,cam.x-cam.y))*.5)+(f-.5)*.7;
 float bs=min(1.,lw*.8);float d=min(min(uv.x*lw,(1.-uv.x)*lw)-.02-.13*f*bs,min(uv.y*lh,(1.-uv.y)*lh)-.006-.03*f);d+=(r3.g-.5)*.05;
 float a=smoothstep(0.,.022,d)*smoothstep(0.,.35,s);vec3 c=celup*(1.-.45*gelap)*(.72+.5*r1.g)*(.9+.2*r3.b);
 if(ada>.01){vec2 q=lpot.xy+uv*lpot.zw;q=.5+(q-.5)*(.93+.010*sin(t*.09+kotak.x))+vec2((cam.x-(kotak.x+lw*.5))*.016+tetikus.x*.005,tetikus.y*.003);
  vec3 g=texture(latar,clamp(q,.002,.998)).rgb;float l=L(g);vec3 im=mix(g,vec3(l)*(celup*2.6+.46),.22+.30*gelap);
  float k=arahG<.5?mix(.95,.07,smoothstep(.24,.76,uv.x)):arahG<1.5?mix(.10,.95,smoothstep(.12,.54,uv.y)):arahG<2.5?.88-.62*exp(-pow((uv.x-.5)/.16,2.)):arahG<3.5?.90:arahG<4.5?mix(.07,.95,smoothstep(.24,.76,uv.x)):.22+.70*exp(-pow((uv.x-.5)/.30,2.));
  k=max(k,.72*smoothstep(.20,.0,uv.y));k=max(k,.80*smoothstep(.80,1.,uv.y));k=max(k,.94*smoothstep(.16,.0,d));
  c=mix(c,mix(im,celup*(.55+.25*r1.g),k),ada*smoothstep(.1,.8,s));}
 c=mix(c,c*.5,g2(d-.02,.018));c+=gelap*vec3(.62,.46,.28)*g2(d-.012,.006)*(.35+.65*r2.g);c+=sihir*g2(s-.3,.06)*.4*a;o=vec4(c*a,a);}`;
// awan emas Yamato-e: bidang emas halus, tepi bergaris tipis, dan bayangan lembut
const F_AWAN=DASAR+`uniform sampler2D bentuk;uniform float buka;uniform vec2 tetikus;uniform vec3 tangan;
void main(){float d=texture(bentuk,uv).r,w=max(fwidth(d),.0035);float a=smoothstep(.5-w,.5+w,d);
 float sh=smoothstep(.40,.60,texture(bentuk,uv-vec2(.004,.055)).r)*.30*(1.-a);if((a+sh)*buka<.004)discard;
 float n=texture(riuh,wp*.42).r,dl=smoothstep(.5,.90,d);
 vec3 c=mix(vec3(.80,.60,.37),vec3(.98,.88,.68),clamp(.22+.62*dl+.42*(n-.5)-.26*(uv.y-.5),0.,1.));
 c+=vec3(.17,.14,.09)*pow(.5+.5*sin(wp.x*1.4+wp.y*.8-cam.x*2.1+tetikus.x*1.2+t*.1),4.);
 c=mix(c,vec3(.58,.37,.19),.80*g2(d-(.5+w*1.6),w*1.5+.004));c=mix(c,vec3(1.,.96,.84),.50*g2(d-.615,.013+w*.5));
 c+=vec3(.40,.31,.19)*tangan.z*exp(-dot(wp-tangan.xy,wp-tangan.xy)/.03);
 float al=a*.97;o=vec4(c*al+vec3(.24,.13,.06)*sh*(1.-al),al+sh*(1.-al))*buka;}`;
// Awan di beranda: awan volumetrik yang sudah dirender (terang-gelapnya di warna, bentuknya di alpha), dilayangkan berlapis dengan kecepatan dan kedalaman berbeda, lalu diwarnai menurut lukisannya.
// Saat gulungan dibuka awannya menutup seluruh lukisan lalu tersibak dari tengah. Awan juga menyingkir dari tangan pengunjung.
const F_MEGA=DASAR+`uniform sampler2D laut,lepas,warna;uniform vec3 terang,teduh,sihir,tangan;uniform vec3 ki[6];uniform vec4 pot,atur;uniform vec2 tetikus;uniform int jenis;uniform float umur;
// atur: kepekatan, sibak (0 menutup, 1 terbuka), pembeda tiap lukisan, layar sempit
float hs(float n){return fract(sin(n*91.7+atur.z*47.3)*4375.85);}
void main(){float lw=kotak.z,x0=wp.x-kotak.x-lw*.5,y=uv.y,sb=atur.y,bk=1.-sb,ht=max(.5,lw*.5),nx=abs(x0)/ht,kamX=cam.x-kotak.x-lw*.5;vec4 h=vec4(0.);
 vec3 sk=textureLod(warna,clamp(pot.xy+uv*pot.zw,0.,1.),5.).rgb;float lb=L(sk);vec3 tn=clamp(sk/max(lb,.10),.45,1.7);
 vec2 dt=wp-tangan.xy;float dr=tangan.z*exp(-dot(dt,dt)/.030),sg=1.-.62*dr;vec2 gs=-dt*dr*.75+(texture(riuh,wp*.42+vec2(t*.006,-t*.004)).rg-.5)*.020+(texture(riuh,wp*1.3-vec2(t*.011,0.)).ba-.5)*.007;
 for(int i=0;i<6;i++){float a=ki[i].z;if(a<0.)continue;vec2 e=wp-ki[i].xy;float d=length(e),rd=.08+a*.42-a*a*.045,m=smoothstep(rd+.14,rd-.10,d)*(1.-smoothstep(1.4,4.6,a));sg*=1.-m*.94;gs-=normalize(e+1e-4)*g2(d-rd,.10)*.05*exp(-a);}
 #define TUMPUK(WR,AL) h.rgb+=(1.-h.a)*(WR)*(AL);h.a+=(1.-h.a)*(AL);
 // lapisan dihitung dari yang paling dekat ke yang paling jauh. Dua lapis tambahan hanya ada saat pembukaan
 for(int i=4;i>=0;i--){if(i<2&&bk<.004)continue;float z=float(i)*.25,f=float(i),tg=mix(.40,.80,z),yb=-.10+f*.205,yr=jenis==2?.90+.05*(f-2.):mix(.66,.89,(f-2.)*.5)-(atur.w>.5&&jenis==0?.26:0.);
  yr-=(jenis==0?.23:.09)*smoothstep(.26,1.,nx)*(.6+.4*hs(f))+(jenis==0?.0:.02);float yy=mix(yr,yb,bk*bk*(3.-2.*bk));
  vec2 p=vec2(x0*(1.+.55*bk*z)+t*mix(-.0100,-.030,z)+f*1.37+atur.z*3.+kamX*.10*(z-.35)+tetikus.x*.010*z,y-yy+tetikus.y*.006*z)+gs*(.6+z);float lb2=tg*3.657;vec2 q=vec2(p.x/lb2,p.y/tg);
  if(q.y<0.)continue;q.y=min(q.y,.62+.34*(1.-exp(-(q.y-.62)*step(.62,q.y)*2.)));vec4 s=texture(laut,q);float a=s.a,sh=s.r/max(.001,1.);
  float ps=smoothstep(.0,.34,nx*.95+(texture(riuh,wp*.33+f*.21).r-.5)*.75-(sb*1.95-.55)+.10*(1.-z));if(i<2)a*=ps;else a*=mix(ps,1.,smoothstep(.45,1.,sb));
  float ak=i<2?1.:jenis==2?.80:mix(.86,.95,(f-2.)*.5);a*=clamp(ak*atur.x,0.,1.)*sg;a*=1.-.55*sb*smoothstep(.50,.96,q.y)*step(f,3.5);
  float k=smoothstep(.30,.98,sh);k*=mix(1.,.86,bk);vec3 c=mix(teduh,terang,k);c=mix(c,c*tn*(.60+.70*lb),terang.b>.86&&terang.r>.99?.08:.20);c=mix(c,mix(sk,terang,.35),(1.-z)*.30*sb);c+=sihir*(.07*k*(.6+.4*sin(t*.45+wp.x*3.+f))+.20*(1.-smoothstep(.0,.55,a))*step(.01,a));TUMPUK(c,a)}
 // awan lepas di langit
 for(int i=0;i<5;i++){float f=float(i),r=hs(f+3.),z=fract(r*7.3),wd=mix(.46,.86,z)*(jenis==2?.72:1.)*(atur.w>.5?.74:1.),sp=lw+wd*1.3,yc=jenis==2?mix(.06,.20,fract(r*3.1)):mix(.05,.30,fract(f*.618+atur.z)),xc=mod(hs(f+9.)*sp+f*sp*.2-t*mix(.0080,.0200,z)+kamX*.05*z,sp)-sp*.5;
  xc+=sign(xc)*bk*.35;vec2 q=(vec2(x0-xc,y-yc)+gs+vec2(tetikus.x*.006*z,0.))/vec2(wd,wd*.5)+.5;if(q.x<=0.||q.x>=1.||q.y<=0.||q.y>=1.)continue;float n=mod(f+floor(atur.z*4.),4.);if(fract(r*11.)>.5)q.x=mix(q.x,1.-q.x,0.);
  vec2 sel=vec2(mod(n,2.),floor(n*.5));vec4 s=textureLod(lepas,(clamp(q,.01,.99)+sel)*.5,atur.w>.5?.8:.4);float a=s.a*mix(.62,.88,z)*clamp(atur.x,0.,1.15)*sg*smoothstep(.0,.6,sb+.3);a*=1.-.50*smoothstep(.62,.90,q.y);if(jenis==0)a*=mix(.10,1.,smoothstep(.20,.52,nx));if(jenis==2)a*=smoothstep(.80,1.12,length(vec2(nx,(y-.5)/.44)));
  float k=smoothstep(.30,.98,s.r);vec3 c=mix(teduh,terang,k);c=mix(c,c*tn*(.60+.70*lb),terang.b>.86&&terang.r>.99?.08:.24);c=mix(c,mix(sk,terang,.4),(1.-z)*.30);c+=sihir*(.05*k+.16*(1.-smoothstep(.0,.6,s.a))*step(.02,s.a));TUMPUK(c,min(a,1.))}
 // memudar sebelum tepi kertas
 h*=smoothstep(.0,.11,uv.x*lw)*smoothstep(.0,.11,(1.-uv.x)*lw)*smoothstep(0.,.05,uv.y)*smoothstep(0.,.022,1.-uv.y)*smoothstep(0.,.35,umur);o=h;}`;
const MEGA={emas:[[1.,.88,.76],[.50,.31,.33]],bulan:[[.80,.87,1.],[.15,.19,.38]],hijau:[[1.,.965,.88],[.68,.57,.45]],ungu:[[.80,.67,.98],[.15,.075,.24]],merah:[[1.,.82,.74],[.36,.12,.11]]};
const SIHIR={emas:[1.15,.72,.34],bulan:[.62,.82,1.15],hijau:[1.02,.94,.40],ungu:[.92,.52,1.2],merah:[1.2,.36,.2]};
const tungguProg=async(g,p)=>{const x=g.getExtension('KHR_parallel_shader_compile');for(let i=0;x&&i<300&&!g.isContextLost()&&!g.getProgramParameter(p,x.COMPLETION_STATUS_KHR);i++)await new Promise(y=>setTimeout(y,16));return g.isContextLost()||!!g.getProgramParameter(p,g.LINK_STATUS)};
function buatMesin(kanvas,opt={}){
  const g=kanvas.getContext('webgl2',{alpha:false,antialias:false,powerPreference:'high-performance'});if(!g)return null;
  // shader disusun kartu grafis di belakang layar; berhasil tidaknya baru ditanyakan setelah selesai, jadi halaman tidak tersendat saat dibuka
  const prog=fs=>{const s=(k,x)=>{const o=g.createShader(k);g.shaderSource(o,x);g.compileShader(o);return o},p=g.createProgram(),b=s(g.FRAGMENT_SHADER,fs);g.attachShader(p,s(g.VERTEX_SHADER,VS));g.attachShader(p,b);g.bindAttribLocation(p,0,'a');g.linkProgram(p);const l={},o={p,jadi:null,u:n=>n in l?l[n]:l[n]=g.getUniformLocation(p,n)};o.jadi=tungguProg(g,p).then(ok=>{if(!ok)throw Error(g.getShaderInfoLog(b)||g.getProgramInfoLog(p)||'shader')});o.jadi.catch(()=>{});return o};
  const pK=prog(F_KERTAS),pG=prog(F_GURAT),pL=prog(F_LUKIS),pT=prog(F_TINTA),pA=prog(F_AWAN);let pM=null,mL=null,mS=null;
  g.bindBuffer(g.ARRAY_BUFFER,g.createBuffer());g.bufferData(g.ARRAY_BUFFER,new Float32Array([0,0,1,0,0,1,1,1]),g.STATIC_DRAW);g.enableVertexAttribArray(0);g.vertexAttribPointer(0,2,g.FLOAT,false,0,0);g.blendFunc(g.ONE,g.ONE_MINUS_SRC_ALPHA);
  const par=(u,m)=>{const r=u?g.REPEAT:g.CLAMP_TO_EDGE;g.texParameteri(g.TEXTURE_2D,g.TEXTURE_WRAP_S,r);g.texParameteri(g.TEXTURE_2D,g.TEXTURE_WRAP_T,r);g.texParameteri(g.TEXTURE_2D,g.TEXTURE_MIN_FILTER,m?g.LINEAR_MIPMAP_LINEAR:g.LINEAR);g.texParameteri(g.TEXTURE_2D,g.TEXTURE_MAG_FILTER,g.LINEAR)};
  const tekstur=(src,ulang,w,h,mip=true)=>{const x=g.createTexture();g.activeTexture(g.TEXTURE7);g.bindTexture(g.TEXTURE_2D,x);if(w)g.texImage2D(g.TEXTURE_2D,0,g.RGBA,w,h,0,g.RGBA,g.UNSIGNED_BYTE,src);else g.texImage2D(g.TEXTURE_2D,0,g.RGBA,g.RGBA,g.UNSIGNED_BYTE,src);if(mip)g.generateMipmap(g.TEXTURE_2D);par(ulang,mip);return x};
  const ikat=(p,n,i,x)=>{g.activeTexture(g.TEXTURE0+i);g.bindTexture(g.TEXTURE_2D,x);g.uniform1i(p.u(n),i)};
  const N=256,bf=new Uint8Array(N*N*4),acak=(k,s)=>{const a=new Float32Array(k*k);for(let i=0;i<k*k;i++)a[i]=Math.random();return(x,y)=>{x=x/N*k;y=y/N*k;const i=x|0,j=y|0,u=x-i,v=y-j,a1=u*u*(3-2*u),b1=v*v*(3-2*v),q=(m,n)=>a[(n%k)*k+m%k];return lerp(lerp(q(i,j),q(i+1,j),a1),lerp(q(i,j+1),q(i+1,j+1),a1),b1)*s}};
  for(let c=0;c<4;c++){const o=[acak(5,.5),acak(11,.26),acak(23,.14),acak(47,.1)];for(let y=0;y<N;y++)for(let x=0;x<N;x++)bf[(y*N+x)*4+c]=clamp((o[0](x,y)+o[1](x,y)+o[2](x,y)+o[3](x,y)-.5)*1.35+.5)*255}
  const riuh=tekstur(bf,true,N,N);
  const bentuk=[[[120,330,38,11],[60,410,62,15],[170,470,89,14],[90,300,113,11],[220,390,134,8]],[[200,400,34,9],[90,330,56,13],[40,450,82,15],[190,480,108,12],[110,280,131,9]]].map(B=>{const W=512,H=160,b=new Uint8Array(W*H*4);for(let y=0;y<H;y++)for(let x=0;x<W;x++){let e=0;for(const[a,c,yy,r]of B)e+=Math.exp(-(Math.hypot(x-clamp(x,a,c),y-yy)-r)/2.6);b[(y*W+x)*4]=clamp(.5+2.6*Math.log(e+1e-9)/56)*255}return tekstur(b,false,W,H)});
  let kertas=null;const M=new Map(),bing=g.createFramebuffer();
  const gambarUrl=url=>new Promise((y,n)=>{const i=new Image();i.onload=()=>(i.decode?i.decode().catch(()=>{}):Promise.resolve()).then(()=>y(i));i.onerror=()=>n(Error('gambar '+url));i.src=url});
  // disiapkan hanya kalau halamannya memakai awan
  const siapMega=async()=>{const pr=prog(F_MEGA),[,a,b]=await Promise.all([pr.jadi,...['laut','lepas'].map(n=>gambarUrl(`img/umum/awan-${n}.webp`))]);if(g.isContextLost())return;mL=tekstur(a,true);g.texParameteri(g.TEXTURE_2D,g.TEXTURE_WRAP_T,g.CLAMP_TO_EDGE);mS=tekstur(b,false);pM=pr};
  const inti=Promise.all([pK,pG,pL,pT,pA].map(p=>p.jadi));inti.catch(()=>{});const o={g,siap:Promise.all([gambarUrl(opt.kertas||bahan('kertas')),inti]).then(([i])=>{kertas=tekstur(i,true);return opt.mega&&Promise.race([siapMega().catch(e=>console.warn('awan: '+e.message)),new Promise(y=>setTimeout(y,2500))])}),
    ada:s=>{const m=M.get(s);return m&&m.w},
    muat(src,alir){let m=M.get(src);if(m)return m.janji;m={pakai:performance.now()};M.set(src,m);
      m.janji=Promise.all([gambarUrl(src),inti]).then(([i])=>{if(g.isContextLost()||M.get(src)!==m)return;m.w=tekstur(i,false);const W=Math.min(1200,i.width),H=Math.round(W*i.height/i.width);m.q=tekstur(null,false,W,H,false);
        g.bindFramebuffer(g.FRAMEBUFFER,bing);g.framebufferTexture2D(g.FRAMEBUFFER,g.COLOR_ATTACHMENT0,g.TEXTURE_2D,m.q,0);g.viewport(0,0,W,H);g.disable(g.BLEND);g.useProgram(pG.p);
        // cam terbalik supaya baris atas gambar tetap di baris pertama tekstur
        g.uniform4f(pG.u('kotak'),0,1,1,-1);g.uniform2f(pG.u('cam'),.5,.5);g.uniform2f(pG.u('px'),1.05/W,1.05/H);g.uniform4f(pG.u('alir'),...(alir||[9,9,9,0]));ikat(pG,'warna',2,m.w);g.drawArrays(g.TRIANGLE_STRIP,0,4);g.bindFramebuffer(g.FRAMEBUFFER,null);m.lahir=performance.now()}).catch(e=>{M.delete(src);console.warn(e.message)});return m.janji},
    lepas(simpan){for(const[k,m]of M)if(m.w&&!simpan.has(k)){g.deleteTexture(m.w);g.deleteTexture(m.q);M.delete(k)}},
    gambar(s){if(!kertas||g.isContextLost())return;g.viewport(0,0,kanvas.width,kanvas.height);g.enable(g.BLEND);
      const mulai=(p,x,y,w,h,cx=s.cam)=>{g.useProgram(p.p);g.uniform4f(p.u('kotak'),x,y,w,h);g.uniform2f(p.u('cam'),cx,s.hv);g.uniform1f(p.u('t'),s.t);g.uniform1f(p.u('gelap'),ASRAMA?1:0);ikat(p,'kertas',0,kertas);ikat(p,'riuh',1,riuh)};
      const luar=(x,w)=>x>s.cam+s.hv||x+w<s.cam-s.hv,kini=performance.now();
      mulai(pK,s.cam-s.hv,0,s.hv*2,1);g.drawArrays(g.TRIANGLE_STRIP,0,4);
      // panel gelap digambar sesudah lukisan di sebelahnya, supaya kertas lukisan itu tidak menutupi tepinya
      const lukiskan=dalam=>{for(const a of s.adegan){if(!!a.tembus!==dalam)continue;const m=M.get(a.src);if(!m||!m.w||luar(a.x,a.w)||(a.pancar?s.To<=0:a.x>s.F+.6))continue;if(!a.lahir)a.lahir=kini;
        mulai(pL,a.x,a.y,a.w,a.h);ikat(pL,'warna',2,m.w);ikat(pL,'gurat',3,m.q);g.uniform1i(pL.u('pancar'),a.pancar?1:0);g.uniform1f(pL.u('To'),s.To);g.uniform1f(pL.u('F'),s.F);g.uniform1f(pL.u('umur'),s.diam?99:(kini-a.lahir)/1000);g.uniform1f(pL.u('rusak'),a.rusak||0);g.uniform1f(pL.u('pijar'),a.pijar==null?1:a.pijar);g.uniform1f(pL.u('tembus'),a.tembus?1:0);
        g.uniform2f(pL.u('asal'),a.x+a.w/2,a.y+a.h/2);g.uniform2f(pL.u('tetikus'),s.mx,s.my);g.uniform3f(pL.u('tangan'),s.tx,s.ty,s.tz);g.uniform3f(pL.u('sihir'),...a.sihir);g.uniform3f(pL.u('pusar'),...(a.pusar||[0,0,0]));g.uniform3f(pL.u('bulan'),...(a.bulan||[0,0,0]));g.uniform4f(pL.u('pot'),...a.pot);g.uniform4f(pL.u('tepi'),...a.tepi);g.uniform4f(pL.u('alir'),...(a.alir||[9,9,9,0]));g.uniform1f(pL.u('asp'),a.asp);g.uniform3fv(pL.u('ki[0]'),s.ki);g.drawArrays(g.TRIANGLE_STRIP,0,4)}};
      lukiskan(false);
      for(const a of s.adegan){const m=M.get(a.src);if(!pM||!a.mega||!m||!m.w||!a.lahir||luar(a.x,a.w))continue;const u=(kini-a.lahir)/1000,[tr,td]=MEGA[a.nsihir]||MEGA.emas;mulai(pM,a.x,a.y,a.w,a.h);ikat(pM,'laut',2,mL);ikat(pM,'warna',3,m.w);ikat(pM,'lepas',4,mS);g.uniform1i(pM.u('jenis'),a.mega.jenis);g.uniform3f(pM.u('terang'),...tr);g.uniform3f(pM.u('teduh'),...td);g.uniform3f(pM.u('sihir'),...a.sihir);g.uniform3f(pM.u('tangan'),s.tx,s.ty,s.tz);g.uniform3fv(pM.u('ki[0]'),s.ki);g.uniform4f(pM.u('pot'),...a.pot);g.uniform2f(pM.u('tetikus'),s.mx,s.my);g.uniform1f(pM.u('umur'),s.diam?9:u);
        g.uniform4f(pM.u('atur'),a.mega.kuat,s.diam?1:a.pancar?sst(1.1,5.6,s.umur):sst(-.5,2.6,u),a.x*.37%1,s.hv<.8?1:0);g.drawArrays(g.TRIANGLE_STRIP,0,4)}
      for(const a of s.tinta||[]){if(luar(a.x,a.w)||a.x>s.F+.4)continue;if(!a.lahir)a.lahir=kini;mulai(pT,a.x,a.y,a.w,a.h);g.uniform3f(pT.u('celup'),...a.celup);g.uniform3f(pT.u('sihir'),...a.sihir);g.uniform1f(pT.u('F'),s.F);g.uniform1f(pT.u('umur'),s.diam?99:(kini-a.lahir)/1000);const m=a.src&&M.get(a.src);if(m&&m.w){ikat(pT,'latar',2,m.w);g.uniform4f(pT.u('lpot'),...a.pot);g.uniform1f(pT.u('arahG'),a.arahG);g.uniform2f(pT.u('tetikus'),s.mx,s.my);g.uniform1f(pT.u('ada'),s.diam?1:sst(0,1.4,(kini-m.lahir)/1000))}else g.uniform1f(pT.u('ada'),0);g.drawArrays(g.TRIANGLE_STRIP,0,4)}
      lukiskan(true);
      if(s.awan>0)for(const[x,y,w,b,k]of s.kasumi||[]){const h=w/3.2,cx=x+(x-s.cam)*(k-1)+(1-s.awan)*(x>s.cam?.5:-.5)+Math.sin(s.t*.12+x*3)*.012;if(cx-w/2>s.cam+s.hv||cx+w/2<s.cam-s.hv)continue;
        mulai(pA,cx-w/2,y-h/2,w,h);ikat(pA,'bentuk',2,bentuk[b]);g.uniform1f(pA.u('buka'),s.awan*(s.diam?1:sst(-.1,.5,s.F-x+.3)));g.uniform2f(pA.u('tetikus'),s.mx,s.my);g.uniform3f(pA.u('tangan'),s.tx,s.ty,s.tz);g.drawArrays(g.TRIANGLE_STRIP,0,4)}
    }};
  return o;
}

/* ---------- batang gulungan ---------- */
const FS_ROL=`precision highp float;varying vec2 q;uniform vec2 uk;uniform float R,W,E,rot,Lc,ki,kr,ikat,t,arah,tegak;uniform sampler2D brokat,punggung;
float h(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}
float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}
void main(){vec2 c0=(q-.5)*uk;vec2 p=tegak>.5?vec2(c0.y,c0.x*arah):vec2(c0.x,c0.y*arah);float pj=tegak>.5?uk.y:uk.x,ax=abs(p.x),hw=W*.5;vec3 c=vec3(0.);float a=0.;
 if(p.y<-R*.4)a=.62*exp(-max(-R-p.y,0.)/(R*.34))*smoothstep(hw+6.,hw-14.,ax);
 if(p.y>R*.4)a=max(a,.72*exp(-max(p.y-R,0.)/(R*.3))*smoothstep(hw+30.,hw-20.,ax));c=vec3(.10,.045,.02)*a;
 float Rj=min(R*.6,R*.30+9.),e=(ax-hw)/E;
 if(e>-.05&&e<1.){float g=smoothstep(.60,.62,e),rr=Rj*(1.+.22*g),cp=step(.90,e);rr*=1.-.12*cp;float s=p.y/rr,k=clamp((rr-abs(p.y))*1.2+.5,0.,1.);
  if(k>0.){s=clamp(s,-1.,1.);float z=sqrt(1.-s*s);vec3 lk=vec3(.035,.026,.024)*(.4+.9*z);lk+=vec3(1.,.86,.7)*exp(-pow((s+.46)/.11,2.))*.55+vec3(.5,.2,.1)*exp(-pow((s-.62)/.16,2.))*.22;
   float cin=max(max(step(.5,e)*step(e,.63),cp),step(e,.12));vec3 em=mix(vec3(.30,.17,.09),vec3(.93,.74,.52),pow(z,1.4)*(.45+.55*smoothstep(.7,-.6,s)))+vec3(1.,.93,.8)*exp(-pow((s+.5)/.13,2.))*.75;c=mix(c,mix(lk,em,cin),k);a=mix(a,1.,k);}}
 float cov=clamp((R-abs(p.y))*1.2+.5,0.,1.)*clamp((hw-ax)*1.2+.5,0.,1.);
 if(cov>0.){float s=clamp(p.y/R,-1.,1.),z=sqrt(max(1.-s*s,0.)),th=asin(s),m=th*R-rot;vec2 uv=vec2(p.x,m)/300.;float dif=clamp(-.62*s+.74*z,0.,1.),pg=smoothstep(0.,.55,z),kn=smoothstep(-Lc-.8,-Lc+.8,m);
  vec3 bk=texture2D(brokat,(tegak>.5?vec2(m*arah,p.x):vec2(p.x,m*arah))/300.).rgb;float em=smoothstep(.24,.62,max(bk.r,bk.g));vec3 pp=texture2D(punggung,(vec2(p.x,m)+37.)/420.).rgb;float se=smoothstep(.34,.52,pp.r-pp.b),sp=pow(clamp(-.36*s+.93*z,0.,1.),26.),lb=.80+.20*cos(p.x/pj*3.1);
  vec3 k=mix(pp*(.26+.88*dif)*(.35+.65*pg)+se*vec3(1.,.85,.6)*sp*.45,bk*(.30+1.05*dif)*pg+em*vec3(1.,.80,.55)*sp*.85*lb+vec3(.55,.40,.34)*sp*.05,kn);
  float b=smoothstep(7.,5.8,abs(m+Lc+6.));k=mix(k,mix(vec3(.34,.20,.11),vec3(.95,.76,.54),dif)*pg+sp*.6,b);
  if(ki>.001){float d=length(vec2(p.x,p.y*1.25)),jl=smoothstep(kr,kr-120.,d+18.*n(p*.03)),mk=exp(-pow((d-kr+30.)/42.,2.)),dg=.72+.28*sin(d*.055-t*7.);vec3 ap=mix(vec3(1.,.34,.08),vec3(1.,.86,.56),smoothstep(.2,1.,jl*dg));k+=kn*ki*pg*(em*ap*(1.35*jl*dg+1.6*mk)+vec3(.55,.12,.03)*(.16*jl+.35*mk));}
  if(ikat>.001)for(int i=0;i<2;i++){float x0=(i==0?-1.:1.)*R*1.02;for(int j=0;j<2;j++){float xx=p.x-x0-(float(j)*11.-5.5),w=5.2;if(abs(xx)<w){float r=xx/w,zz=sqrt(1.-r*r),pl=.5+.5*sin((th*R+xx*1.5)*.62+float(j)*3.14),b2=n(vec2(xx*.35,th*R*.11)+float(i)*9.)*.8+.2*abs(s),hd=smoothstep(1.-ikat-.02,1.-ikat+.02,b2+.02),br=smoothstep(1.-ikat+.13,1.-ikat,b2)*hd*step(.001,1.-ikat);
   vec3 tl=mix(vec3(.24,.012,.01),vec3(.80,.10,.06),pl*zz)*(.35+.9*dif)+vec3(1.,.55,.4)*sp*pl*.18;tl=mix(tl,vec3(1.7,.85,.25),br);k=mix(k,tl,hd*smoothstep(0.,.25,zz));}}}
  c=mix(c,k,cov);a=mix(a,1.,cov);}
 gl_FragColor=vec4(c,a);}`;
function buatRol(c,arah,tegak){
  const g=c.getContext('webgl',{alpha:true,antialias:false});if(!g)return null;
  const s=(k,x)=>{const o=g.createShader(k);g.shaderSource(o,x);g.compileShader(o);return o},p=g.createProgram();
  g.attachShader(p,s(g.VERTEX_SHADER,'attribute vec2 a;varying vec2 q;void main(){q=a*.5+.5;q.y=1.-q.y;gl_Position=vec4(a,0.,1.);}'));g.attachShader(p,s(g.FRAGMENT_SHADER,FS_ROL));g.bindAttribLocation(p,0,'a');g.linkProgram(p);const jadi=tungguProg(g,p).then(ok=>{if(!ok)throw Error('batang');g.useProgram(p)});jadi.catch(()=>{});
  g.bindBuffer(g.ARRAY_BUFFER,g.createBuffer());g.bufferData(g.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),g.STATIC_DRAW);g.enableVertexAttribArray(0);g.vertexAttribPointer(0,2,g.FLOAT,false,0,0);
  const Lk={},f=(k,...v)=>g['uniform'+v.length+'f'](Lk[k]||(Lk[k]=g.getUniformLocation(p,k)),...v);
  const tx=(k,url,i)=>new Promise((y,n)=>{const m=new Image();m.onload=async()=>{try{await jadi}catch(e){return n(e)}g.activeTexture(g.TEXTURE0+i);g.bindTexture(g.TEXTURE_2D,g.createTexture());g.texImage2D(g.TEXTURE_2D,0,g.RGB,g.RGB,g.UNSIGNED_BYTE,m);g.generateMipmap(g.TEXTURE_2D);g.texParameteri(g.TEXTURE_2D,g.TEXTURE_MIN_FILTER,g.LINEAR_MIPMAP_LINEAR);g.uniform1i(g.getUniformLocation(p,k),i);y()};m.onerror=n;m.src=url});
  const o={siap:false,ukur(lebar,panjang,E,dpr){o.w=Math.ceil(lebar);o.W=panjang;o.E=E;const pj=Math.round(panjang+2*E);const[cw,ch]=tegak?[o.w,pj]:[pj,o.w],d=Math.min(dpr,1.5);o.cw=cw;o.ch=ch;if(c.width!==Math.round(cw*d)||c.height!==Math.round(ch*d)){c.width=Math.round(cw*d);c.height=Math.round(ch*d);c.style.width=cw+'px';c.style.height=ch+'px'}g.viewport(0,0,c.width,c.height)},
    lukis(x,y,v){c.style.transform=`translate3d(${x-o.cw/2}px,${y-o.ch/2}px,0)`;if(!o.siap)return;f('uk',o.cw,o.ch);f('R',v.R);f('W',o.W+2);f('E',o.E);f('rot',v.rot);f('Lc',v.Lc||260);f('ki',v.ki||0);f('kr',v.kr||0);f('ikat',v.ikat||0);f('t',v.t||0);f('arah',arah);f('tegak',tegak?1:0);g.clearColor(0,0,0,0);g.clear(g.COLOR_BUFFER_BIT);g.drawArrays(g.TRIANGLES,0,3)}};
  o.muat=Promise.all([tx('brokat',bahan('brokat'),0),tx('punggung',bahan('punggung'),1)]).then(()=>{o.siap=true}).catch(()=>{});return o;
}

function tapak(X,Y){if(diam)return;let e=$('.tapakan');if(!e){e=document.createElement('span');e.className='tapakan';e.innerHTML='<img src="img/telapak.webp" alt="" draggable="false">';document.body.append(e)}e.style.left=X+'px';e.style.top=Y+'px';e.classList.remove('ada');void e.offsetWidth;e.classList.add('ada')}
// HURUF KAPITAL di data diubah ke Huruf Judul, supaya huruf besar-kecil Cormorant SC terlihat
const TETAP=/^(JP|MJP|IC|OOC|SOA|SDP|DM|FHP|GP|RP|GMT|[IVX]+)$/,KECIL=/^(dan|yang|di|dari|untuk|atau|dengan|of|the|and|in|no|to)$/;
const kap=s=>String(s||'').replace(/[\p{L}\u2019']+/gu,(k,i)=>{if(k.length<2||k!==k.toUpperCase()||k===k.toLowerCase()||TETAP.test(k))return k;const l=k.toLowerCase();return KECIL.test(l)&&i&&!/[:(\/]\s*$/.test(s.slice(0,i))?l:l[0].toUpperCase()+l.slice(1)});
const angka=(s,n)=>s?s.split(',').map(Number):n;
const pilihUkuran=(s,px)=>s+(px>1150&&(navigator.deviceMemory||4)>2?'':'-k')+'.webp';

pasangMenu();
window.MJP={$,$$,akar,diam,clamp,lerp,sst,io,buatMesin,buatRol,tapak,angka,pilihUkuran,SIHIR,sini,kap};
})();
