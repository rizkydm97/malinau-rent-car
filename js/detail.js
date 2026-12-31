/* Halaman detail kendaraan + pengelolaannya di admin.
   m[5]=foto utama, m[7]=galeri berurutan [{t,src}], m[10]=isian detail */
(()=>{
const SLOT=["Depan","Kanan","Belakang","Interior"],avz=m=>/avanza/i.test(m[0]);
const F=[ /* [kunci, label, bawaan, bagian] */
["deskripsi","Deskripsi kendaraan",m=>m[1]=="MPV"?"MPV terbaik untuk perjalanan keluarga dan perjalanan bisnis Anda.":(DESK[m[1]]||DESK.MPV)[0],3],
["fasilitas","Fasilitas (satu per baris)",m=>m[8]&&isNaN(m[8])?m[8]:"",3],
["info","Informasi tambahan (satu per baris)","",3],
["bbm","Ketentuan BBM","sesuai kesepakatan",3],
["ambil","Lokasi pengambilan kendaraan","Malinau",3],
["durasi","Durasi sewa (judul)","1 Hari = 24 Jam",4],
["durasiKet","Keterangan durasi","Waktu sewa dihitung sejak kendaraan diserahkan.",4],
["panjang","Ketentuan perpanjangan","Hubungi admin sebelum masa sewa berakhir.",4],
["telat","Ketentuan keterlambatan","Dikenakan biaya tambahan sesuai ketentuan.",4],
["biaya","Informasi biaya tambahan","jika ada pelanggaran ketentuan",4],
["sopir","Persyaratan dengan sopir (satu per baris)","",5],
["lepas","Persyaratan lepas kunci (satu per baris)","",5],
["dokumen","Persyaratan dan dokumen (satu per baris)","Identitas diri (KTP)\nKonfirmasi jadwal pemesanan\nKetentuan lain sesuai jenis penyewaan",5]];
F.push(...[["transmisi","Transmisi (contoh: Automatic)"],["bahan","Bahan bakar (contoh: Bensin)"],["tahun","Tahun kendaraan"]].map(x=>[...x,"",6]));
const val=(m,k)=>{const f=F.find(f=>f[0]==k);return m[10]?.[k]??(typeof f[2]=="function"?f[2](m):f[2])};
const lokasi=m=>m[10]?.lokasi??"Malinau",hero=m=>m[10]?.hero||(!m[5]&&m[10]?.hero===undefined&&avz(m)?"/assets/avanza-hero.webp":"");
function galeri(m){let g=[...(m[7]||[])];
  if(!g.length&&!m[10]&&avz(m))g=SLOT.map(t=>({t,src:`/assets/avanza-${t.toLowerCase()}.webp`}));
  if(m[5]&&!g.some(x=>x.src==m[5]))g.unshift({t:"Utama",src:m[5]});return g}
const baris=t=>String(t).split("\n").map(x=>x.trim()).filter(Boolean);

/* status nonaktif dari admin memblokir pemesanan */
const mati=m=>m?.[10]?.status=="Nonaktif",cek0=cekSedia,kos0=kosongKah;
cekSedia=m=>mati(m)?["Tidak tersedia","Menunggu"]:cek0(m);
kosongKah=m=>!mati(m)&&kos0(m);
document.addEventListener("submit",e=>{if(e.target.id=="f"&&mati(M.find(m=>m[0]==$("unit").value))){e.preventDefault();e.stopPropagation();$("err").textContent="Kendaraan ini sedang tidak tersedia."}},true);

const P_={motor:"M5 13a4 4 0 100 8 4 4 0 000-8zm0 2a2 2 0 110 4 2 2 0 010-4zm14-2a4 4 0 100 8 4 4 0 000-8zm0 2a2 2 0 110 4 2 2 0 010-4zM13 4h4.500L20 11.500l-2 .600L16 7l-2 7-2 3H9c0-2.500-1.500-4.500-4-4.500V10h7l1 2 1.500-6H13z",home:"M3 11l9-8 9 8v10h-6v-6H9v6H3z",car:"M3 18v-6l3-7h12l3 7v6h-2v2h-3v-2H8v2H5v-2zm3-7h12l-2-4H8z",cal:"M4 5h3V2h2v3h6V2h2v3h3v16H4zm2 5v9h12v-9zm2 2h3v3H8z",i:"M12 2a10 10 0 100 20 10 10 0 000-20zm-1 8h2v7h-2zm0-3h2v2h-2z",pin:"M12 2a7 7 0 00-7 7c0 5 7 13 7 13s7-8 7-13a7 7 0 00-7-7zm0 10a3 3 0 110-6 3 3 0 010 6z",ok:"M12 2a10 10 0 100 20 10 10 0 000-20zm-2 15l-5-5 2-2 3 3 7-7 2 2z",jam:"M12 2a10 10 0 100 20 10 10 0 000-20zm0 18a8 8 0 110-16 8 8 0 010 16zm-1-14h2v6l4 2-1 2-5-3z",org:"M9 4a4 4 0 110 8 4 4 0 010-8zm8 2a3 3 0 110 6 3 3 0 010-6zM1 21c0-9 16-9 16 0zm17 0c0-3-1-5-2-6 4-1 7 2 7 6z",awas:"M12 2L1 21h22zm-1 7h2v6h-2zm0 8h2v2h-2z",dok:"M4 2h16v20H4zm4 5v2h8V7zm0 4v2h8v-2zm0 4v2h5v-2z",bbm:"M4 3h10v18H4zm2 2v5h6V5zm9 3l5 4v7a2 2 0 01-4 0v-4h-1z",gir:"M10 2h4l.5 3 1.7.7 2.5-1.800 2.800 2.800-1.800 2.500.700 1.700 3 .5v4l-3 .5-.700 1.700 1.800 2.500-2.800 2.800-2.500-1.800-1.700.700-.500 3h-4l-.500-3-1.700-.700-2.500 1.800-2.800-2.800 1.800-2.500-.700-1.700-3-.500v-4l3-.500.700-1.700-1.800-2.500 2.800-2.800 2.500 1.800 1.700-.700zM12 8.5a3.500 3.500 0 100 7 3.500 3.500 0 000-7z",wa:"M12 2a10 10 0 00-9 15l-1 5 5-1a10 10 0 105-19zm0 2a8 8 0 11-4 15l-3 1 1-3A8 8 0 0112 4zM8 8c0 4 4 8 8 8l1-2-3-1-1 1c-2-1-3-2-3-3l1-1-1-3z"};
const ic=n=>`<svg viewBox="0 0 24 24"><path fill-rule="evenodd" d="${P_[n]}"/></svg>`;

/* animasi mobil: terbang dari foto yang diklik ke header, lalu kembali saat ditutup */
let balik=null,posisi=null; /* posisi gulir halaman asal */
const fotoAsal=m=>[...document.querySelectorAll("#foto img,.sa-foto img")].find(x=>{const r=x.getBoundingClientRect();return x.alt==m[0]&&x.naturalWidth&&r.width&&r.bottom>0&&r.top<innerHeight});
function masuk(m){balik=null;const h=$("lapis").querySelector(".hc img"),a=fotoAsal(m);if(!h||!a||anim.diam.matches)return;
  const awal=a.getBoundingClientRect();h.style.visibility="hidden";$("lapis").querySelector(".vp").animate([{opacity:0},{opacity:1}],300);
  h.decode().then(()=>{const q=m[1]=="Motor"?{src:h.src,w:h.naturalWidth,h:h.naturalHeight,x:0,y:0,lw:1,lh:1}:anim.pangkas(h),r=h.getBoundingClientRect(),c=getComputedStyle(h),z=+$("lapis").querySelector(".vp").style.zoom||1,n=k=>parseFloat(c[k])*z;
    const f=anim.muat({left:r.left+n("paddingLeft"),top:r.top+n("paddingTop"),width:r.width-n("paddingLeft")-n("paddingRight"),height:r.height-n("paddingTop")-n("paddingBottom")},h.naturalWidth,h.naturalHeight,m[1]!="Motor");
    const ke={left:f.left+q.x*f.width,top:f.top+q.y*f.height,width:q.lw*f.width,height:q.lh*f.height};
    balik={m,q,dari:ke};anim.terbang(q.src,anim.muat(awal,q.w,q.h),ke,false,()=>h.style.visibility="")}).catch(()=>h.style.visibility="")}
function pulang(){if(!balik)return;const{m,q,dari}=balik;balik=null;
  setTimeout(()=>{const a=fotoAsal(m);if(!a)return;a.style.visibility="hidden";anim.terbang(q.src,dari,anim.muat(a.getBoundingClientRect(),q.w,q.h),true,()=>a.style.visibility="")},60)}
new MutationObserver(()=>{if($("lapis").hidden){$("lapis").querySelectorAll("dialog[open]").forEach(x=>x.close());if(posisi!==null){const y=posisi,ke=()=>scrollTo({top:y,behavior:"instant"});posisi=null;ke();setTimeout(ke,30)}pulang()}}).observe($("lapis"),{attributes:true,attributeFilter:["hidden"]});

detail=(m,asal)=>{
  if($("lapis").hidden)posisi=scrollY;
  const g=galeri(m),[st,cls]=cekSedia(m),off=st=="Tidak tersedia",status=off?st:sewaNanti(m)?"Sedang disewa":st;
  let i=Math.max(0,g.findIndex(x=>x.src==m[5]));
  const li=(n,t)=>`<li>${ic(n)}<span>${esc(t)}</span></li>`,term=(n,a,b)=>`<div>${n?ic(n):""}<p><b>${a}</b>${esc(b)}</p></div>`;
  const ik=m[1]=="Motor"?"motor":"car",meta=`<span>${ic(ik)}${esc(m[1])}</span>${m[1]=="Motor"?"":`<span>${ic("org")}${m[2]} Kursi</span>`}<span>${ic("pin")}${esc(lokasi(m))}</span>`;
  const p=el("div","","vp");
  p.innerHTML=`<a data-kembali href="#" aria-label="Kembali"><svg viewBox="0 0 24 24"><path d="M11 5l1.4 1.4L7.8 11H20v2H7.8l4.6 4.6L11 19l-7-7z"/></svg><span>Kembali</span></a>
  <header><a class="lg" data-go="beranda" aria-label="Malinau Prestige Rent Car"></a>
  
  <a class="hub" target="_blank" href="https://wa.me/${WA}">${ic("wa")}Hubungi Kami</a>
  <div class="jd"><em>${esc(m[1])}</em><h1>${esc(m[0])}</h1><p>${esc(val(m,"deskripsi"))}</p><div>${m[1]=="Motor"?"":`<span>${ic("org")}${m[2]} Kursi</span>`}<span>${ic("pin")}${esc(lokasi(m))}</span><span class="${off?"no":""}">${ic("ok")}${status}</span></div></div>
  <div class="hc">${hero(m)||m[5]||g[0]?`<img alt="${esc(m[0])}" src="${hero(m)||m[5]||g[0].src}">`:""}</div></header>
  <main><section class="atas"><div class="gl"><h3>${ic(ik)}Foto ${m[1]=="Motor"?"motor":"mobil"}</h3><div class="bs"><img><button class="pv" aria-label="Foto sebelumnya">‹</button><button class="nx" aria-label="Foto berikutnya">›</button></div>
  <div class="th">${g.map((x,j)=>`<button data-j="${j}" aria-label="Foto ${esc(x.t)}"><img src="${x.src}" alt=""></button>`).join("")}</div></div>
  <div class="ket"><div class="jj"><h2>${esc(m[0])}</h2><strong class="${off?"no":""}">${ic("ok")}${status}</strong></div><div class="meta">${meta}</div>
  <small>Harga Sewa</small><div class="hg"><b>${rp(m[3])}</b> / Hari</div><div class="chip">${ic("jam")}Untuk setiap 24 jam</div>${sewaNanti(m)&&!off?`<small>${esc(teksKosong(m))}</small>`:""}
  <div class="sp"><div class="sj"><h3>${ic(ik)}Detail Kendaraan</h3></div>
  <dl>${[["gir","Transmisi",val(m,"transmisi")||"-"],["bbm","Bahan Bakar",val(m,"bahan")||"-"],["org","Kapasitas Penumpang",m[1]=="Motor"?"":m[2]+" Penumpang"],["cal","Tahun Kendaraan",val(m,"tahun")||"-"],[ik,"Tipe Kendaraan",m[1]]].filter(x=>x[2]).map(([n,a,b])=>`<div>${ic(n)}<dt>${a}</dt><dd>${esc(b)}</dd></div>`).join("")}</dl>
  <div class="sd"><h3>${ic("i")}Informasi ${m[1]=="Motor"?"motor":"mobil"}</h3><p>${esc([val(m,"deskripsi"),...baris(val(m,"fasilitas"))].join("\n"))}</p></div></div>
  <div class="tm"><h3>${ic("jam")}Ketentuan Waktu Sewa</h3><div>${term("",esc(val(m,"durasi")),val(m,"durasiKet"))}${term("cal","Perpanjangan",val(m,"panjang"))}${term("awas","Keterlambatan",val(m,"telat"))}</div></div></div></section>
  <section class="bw"><article><h3>${ic("dok")}Persyaratan Sewa</h3><ul>${[...baris(val(m,"dokumen")),...baris(val(m,"sopir")).map(x=>"Dengan sopir: "+x),...baris(val(m,"lepas")).map(x=>"Lepas kunci: "+x)].map(x=>li("ok",x)).join("")}</ul></article>
  <article><h3>${ic("i")}Informasi Tambahan</h3><ul>${[["bbm","Ketentuan BBM : "+val(m,"bbm")],["pin","Lokasi pengambilan : "+val(m,"ambil")],["i","Biaya tambahan : "+val(m,"biaya")],...baris(val(m,"fasilitas")).map(x=>["ok",x]),...baris(val(m,"info")).map(x=>["i",x])].map(x=>li(...x)).join("")}</ul></article>
  <article class="ps"><h3>${ic("cal")}Pesan Kendaraan Ini</h3><p>Lakukan pemesanan secara online<br>dengan mudah dan cepat.</p><button ${off?"disabled":""}>${ic("wa")}${off?"Tidak tersedia":"Pesan Sekarang via WhatsApp"}<i>›</i></button></article></section></main>`;
  const q=s=>p.querySelector(s),besar=q(".bs img"),th=[...p.querySelectorAll(".th button")];
  const d=el("dialog","","vz");d.innerHTML='<img><button class="pv">‹</button><button class="nx">›</button><button class="x">✕</button>';
  const tampil=j=>{if(!g.length){q(".bs").textContent="Belum ada foto";return}i=(j+g.length)%g.length;
    for(const im of [besar,d.firstChild]){im.src=g[i].src;im.alt=m[0]+" "+g[i].t}
    besar.className=g[i].t=="Interior"||g[i].t=="Dalam"?"dlm":"";th.forEach((b,k)=>b.classList.toggle("on",k==i))};
  th.forEach(b=>b.onclick=()=>tampil(+b.dataset.j));
  for(const w of [q(".bs"),d]){const a=w.querySelector(".pv"),b=w.querySelector(".nx");if(a){a.onclick=()=>tampil(i-1);b.onclick=()=>tampil(i+1)}}
  if(g.length)besar.onclick=()=>d.showModal();
  d.onclick=e=>{if(e.target==d||e.target.className=="x")d.close()};d.onkeydown=e=>{if(e.key=="ArrowLeft")tampil(i-1);if(e.key=="ArrowRight")tampil(i+1)};
  p.querySelectorAll("[data-go]").forEach(a=>{a.href="#"+a.dataset.go;a.onclick=e=>{e.preventDefault();const h=a.dataset.go;posisi=null;
    if(h=="semua-armada"&&asal)return daftar(true);tutup();if(!h)return scrollTo(0,0);
    if(h=="beranda"){location.hash=h;return setTimeout(()=>scrollTo(0,0))}
    const l=document.querySelector(`.menu>a[href="#${h}"]`);l?l.click():location.hash=h}});
  q("[data-kembali]").onclick=e=>{e.preventDefault();if(asal){daftar(true);pulang()}else if(history.state?.l)history.back();else tutup()}; /* kembali ke halaman asal, posisi gulir tetap */
  if(g.length<2)p.classList.add("satu");if(!g.length)p.classList.add("tanpa");
  let x0=null;q(".bs").onpointerdown=e=>x0=e.clientX;q(".bs").onpointercancel=()=>x0=null;
  q(".bs").onpointerup=e=>{if(x0===null)return;const d=e.clientX-x0;x0=null;if(Math.abs(d)>40){tampil(i+(d<0?1:-1));besar.onclick=null;setTimeout(()=>besar.onclick=()=>p.querySelector(".vz").showModal(),50)}};
  q(".ps button").onclick=()=>{posisi=null;ambil(m)};
  const asli=document.querySelector(".bar .logo"),lg=q(".lg");
  if(asli?.classList.contains("gambar")){lg.classList.add("gambar");lg.style.backgroundImage=asli.style.backgroundImage}
  else{lg.innerHTML="<i></i><b>Malinau Prestige</b><small>— Rent Car —</small>";if(asli)lg.firstChild.style.backgroundImage=getComputedStyle(asli,"::before").backgroundImage}
  const th3=q(".tm h3");th3.insertAdjacentHTML("beforeend",`<small>${esc(val(m,"durasi"))} • Perpanjangan • Keterlambatan</small>`);
  /* judul yang bisa dibuka-tutup, dengan tanda Lihat / Tutup */
  const lipat=(h,kotak,awal)=>{const i=el("i",""),atur=b=>{kotak.classList.toggle("buka",b);i.textContent=b?"Tutup":"Lihat";h.setAttribute("aria-expanded",b)};
    h.append(i);h.tabIndex=0;h.setAttribute("role","button");atur(awal);h.onclick=()=>atur(!kotak.classList.contains("buka"));h.onkeydown=e=>{if(e.key=="Enter"||e.key==" "){e.preventDefault();h.onclick()}}};
  lipat(th3,q(".tm"),false);lipat(q(".sd h3"),q(".sd"),true);
  p.append(d);buka(p);$("lapis").className="penuh vd";skala();tampil(i);masuk(m);if(asal)mundur=()=>daftar(true)};
const skala=()=>{const p=document.querySelector(".vp");if(p){const w=$("lapis").clientWidth;p.style.zoom=w>=1000?w/1536:1}};
addEventListener("resize",skala);

/* ---------- admin ---------- */
const olah=(file,px,jadi)=>{const im=new Image(),u=URL.createObjectURL(file);im.onload=()=>{const c=document.createElement("canvas"),k=Math.min(1,px/im.width);c.width=im.width*k;c.height=im.height*k;c.getContext("2d").drawImage(im,0,0,c.width,c.height);URL.revokeObjectURL(u);jadi(c.toDataURL("image/webp",.8))};im.onerror=()=>alert("Berkas bukan gambar yang bisa dibaca.");im.src=u};
window.kelolaDetail=m=>{
  const baru=!m;if(baru)m=["","MPV",7,"","","","",[],"",1];
  let g=galeri(m).map(x=>({...x})),utama=m[5]||"",h=hero(m);
  const d=el("dialog","","va"),f=el("form"),foto=el("div","","fg");
  const kolom=(nama,label,v,tipe,opsi)=>{const l=el("label",label),x=PILIHAN[nama]||nama=="tahun"?isianSpek(nama,v):el(tipe=="area"?"textarea":tipe=="pilih"?"select":"input");x.name=nama;if(opsi)opsi.forEach(o=>x.add(new Option(...o)));else if(tipe!="area"&&x.tagName=="INPUT")x.type=tipe||"text";x.value=v;l.append(x);return l};
  const bagian=(t,...isi)=>{const s=el("fieldset");s.append(el("legend",t),...isi);f.append(s)};
  const unggah=(teks,px,jadi)=>{const l=el("label",teks,"up"),x=el("input");x.type="file";x.accept="image/*";x.onchange=()=>x.files[0]&&olah(x.files[0],px,s=>{jadi(s);gambarF()});l.append(x);return l};
  const tb=(t,fn)=>tbl([t,()=>{fn();gambarF()},"in"]);
  function gambarF(){foto.textContent="";
    g.forEach((x,j)=>{const c=el("figure"),im=el("img");im.src=x.src;const geserF=n=>[g[j],g[j+n]]=[g[j+n],g[j]];
      const kiri=tb("←",()=>geserF(-1)),kanan=tb("→",()=>geserF(1));kiri.disabled=!j;kanan.disabled=j==g.length-1;
      c.append(im,el("b",x.t+(x.src==utama&&x.t!="Utama"?" · Utama":"")),kiri,kanan,tb("Jadikan utama",()=>utama=x.src),unggah("Ganti",1000,s=>{if(utama==x.src)utama=s;x.src=s}),tb("Hapus",()=>{g.splice(j,1);if(utama==x.src)utama=""}));foto.append(c)});
    SLOT.filter(t=>!g.some(x=>x.t==t)).forEach(t=>foto.append(unggah("+ Upload foto "+t.toLowerCase(),1000,src=>g.push({t,src}))));
    const c=el("figure","","hr");if(h){const im=el("img");im.src=h;c.append(im)}
    c.append(el("b","Foto besar di header (PNG tanpa latar)"),unggah(h?"Ganti":"Upload",1200,s=>h=s));if(h)c.append(tb("Hapus",()=>h=""));foto.append(c)}
  bagian("1. Informasi kendaraan",kolom("nama","Nama",m[0]),kolom("kat","Kategori",m[1],"pilih",[...new Set(["MPV","SUV","4x4","Motor",m[1]])].map(x=>[x])),kolom("kursi","Kapasitas (kursi)",m[2],"number"),kolom("harga","Harga per hari (Rp)",m[3],"number"),kolom("lokasi","Lokasi",lokasi(m)),kolom("status","Status",m[10]?.status||"","pilih",[["Otomatis dari jadwal",""],["Tidak tersedia (tetap tampil)","Nonaktif"],["Disembunyikan dari situs","Sembunyi"]]));
  if(baru)f.lastChild.append(kolom("plat","Nomor polisi (boleh kosong)",""),kolom("unit","Jumlah unit",1,"number"));
  bagian("Detail Kendaraan (transmisi, bahan bakar, tahun)",...F.filter(x=>x[3]==6).map(x=>kolom(x[0],x[1],val(m,x[0]),"text")));
  bagian("2. Galeri foto",foto);
  [[3,"3. Deskripsi dan informasi"],[4,"4. Ketentuan sewa"],[5,"5. Persyaratan sewa"]].forEach(([n,t])=>bagian(t,...F.filter(x=>x[3]==n).map(x=>kolom(x[0],x[1],val(m,x[0]),"area"))));
  const err=el("p"),simpanB=el("button",baru?"Simpan kendaraan":"Simpan detail","btn"),aksi=el("div","","ak");aksi.append(err,tbl(["Batal",()=>d.close(),"in"]),simpanB);f.append(aksi);
  f.onsubmit=e=>{e.preventDefault();const v=Object.fromEntries(new FormData(f)),nama=v.nama.trim(),lama=m[0];for(const k of ["harga","kursi"])v[k]=v[k].replace(/\D/g,"");
    if(!nama||!(+v.harga>0)||!(+v.kursi>0))return err.textContent="Nama, kapasitas, dan harga wajib diisi dengan benar.";
    if(M.some(x=>x!=m&&x[0].toLowerCase()==nama.toLowerCase()))return err.textContent="Nama itu sudah dipakai.";
    if(baru){if(!utama&&g[0])utama=g[0].src;m[4]=nama.toLowerCase().replace(/[^a-z0-9]+/g,"-");m[6]=v.plat.trim().toUpperCase();m[9]=Math.max(1,Math.floor(+v.unit)||1);M.push(m)}
    m[0]=nama;m[1]=v.kat;m[2]=Math.floor(+v.kursi)||1;m[3]=+v.harga;m[5]=utama;m[7]=g;
    m[10]={lokasi:v.lokasi.trim(),status:v.status,hero:h};F.forEach(x=>m[10][x[0]]=v[x[0]].trim());
    if(!baru&&nama!=lama){const ikut=P.filter(p=>p.unit==lama);ikut.forEach(p=>p.unit=nama);if(ikut.length)simpan("pesanan",P);document.querySelectorAll("#unitTabel td:first-child").forEach(t=>{if(t.textContent==lama)t.textContent=nama})}
    d.close();ubah()};
  d.append(el("h2",baru?"Tambah kendaraan":"Detail kendaraan: "+m[0]),f);d.onclose=()=>d.remove();document.body.append(d);gambarF();d.showModal()};

/* spesifikasi langsung di kartu Edit kendaraan */
const PILIHAN={transmisi:["Automatic","Manual"],bahan:["Bensin","Solar","Listrik","Hybrid"]};
const isianSpek=(k,v)=>{const x=el(PILIHAN[k]?"select":"input");x.name=k;
  if(PILIHAN[k]){x.add(new Option("Belum diisi",""));[...new Set([...PILIHAN[k],v].filter(Boolean))].forEach(o=>x.add(new Option(o)))}
  else{x.type="text";x.inputMode="numeric";x.maxLength=4;x.placeholder="Contoh: 2022"}x.value=v;return x};
window.spekAdmin=m=>{const d=el("div","","am-spek");d.append(el("h4","Detail Kendaraan (tampil di halaman detail)"));
  [["transmisi","Transmisi"],["bahan","Bahan bakar"],["tahun","Tahun kendaraan"]].forEach(([k,t])=>{const l=el("label",t),x=isianSpek(k,val(m,k));x.classList.add("in");
    x.onchange=()=>{/* simpan foto bawaan dulu supaya tidak hilang saat isian detail pertama dibuat */
      if(!m[10]){const g=galeri(m).filter(y=>y.src!=m[5]),h=hero(m);m[7]=g;m[10]={hero:h}}
      m[10][k]=x.value.trim();ubah()};l.append(x);d.append(l)});return d};

/* + Tambah kendaraan memakai form yang sama dengan Kelola detail */
{const s=$("tambah")?.closest("details")?.querySelector("summary");if(s)s.onclick=e=>{e.preventDefault();kelolaDetail()}}

const css=document.createElement("link");css.rel="stylesheet";css.href="/css/detail.css?v=15";document.head.append(css);
window.sampul=m=>m[5]||galeri(m)[0]?.src||m[4]+".webp";
gambar();
if($("kelola")?.children.length)admin();
})();
