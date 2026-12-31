/* pesan WhatsApp admin ke pelanggan, mengikuti tahap pesanan */
function pesanPelanggan(p){const w=x=>new Date(x).toLocaleString("id-ID",{weekday:"long",day:"numeric",month:"long",year:"numeric",hour:"2-digit",minute:"2-digit"})+" WITA",sisa=Math.max(0,p.total-(p.bayar||0)),uang=x=>"Rp "+x.toLocaleString("id-ID");
const awal=`Halo ${p.nama},\nkami dari *Malinau Prestige Rent Car*.\n\n`,data=`Kendaraan: *${p.unit}*\nKode pesanan: ${p.kode}\n`,tutupan="\n\nTerima kasih.";
if(p.status=="Jalan"){const lewat=new Date(p.akhir)<Date.now();return awal+(lewat?"Masa sewa Anda *sudah melewati batas waktu pengembalian*.":"Kami ingin *mengingatkan jadwal pengembalian* kendaraan yang Anda sewa.")+`\n\n${data}Batas kembali: *${w(p.akhir)}*`+(sisa?`\nSisa pembayaran: *${uang(sisa)}*`:"")+(lewat?"\n\nMohon segera kembalikan kendaraan atau hubungi kami.":"\n\nMohon dikembalikan tepat waktu. Jika ingin memperpanjang sewa, kabari kami sebelum batas waktu tersebut.")+tutupan}
return awal+({Menunggu:`Pesanan Anda sudah kami terima.\n\n${data}Mulai: ${w(p.mulai)}\nSelesai: ${w(p.akhir)}\n\nMohon konfirmasi dan kirim uang muka.`,Dikonfirmasi:`Pesanan Anda sedang kami proses.\n\n${data}Jadwal ambil: ${w(p.mulai)}\n\nMohon siapkan KTP${p.jenis=="Dengan sopir"?"":" dan SIM"}.`,Selesai:`Sewa Anda sudah selesai dan kendaraan sudah kami terima.\n\n${data.trim()}`,Batal:`Pesanan berikut telah dibatalkan. Silakan hubungi kami jika ingin memesan lagi.\n\n${data.trim()}`}[p.status]||data.trim())+tutupan}
try{const x=localStorage.getItem("isi");if(x)localStorage.setItem("isi",x.replaceAll('"SIM A yang masih berlaku"','"SIM A (mobil) atau SIM C (motor)"'))}catch(e){}
//@@
let WA="6280000000000";
let M=[["Toyota Avanza","MPV",7,450000,"avanza"],["Innova Reborn","MPV",7,700000,"innova"],["Toyota Fortuner","SUV",7,1300000,"fortuner"],["Toyota Hilux","4x4",5,1200000,"hilux"]];
const $=id=>document.getElementById(id);
const baca=(k,d)=>{try{return JSON.parse(localStorage.getItem(k))||d}catch(e){return d}};
const simpan=(k,v)=>{try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}};
M=baca("mobil",M);if(!baca("motorContoh",0)){[["Honda Beat",90000,"beat"],["Honda Vario 160",125000,"vario"],["Yamaha NMAX",175000,"nmax"]].forEach(([n,h,f])=>{if(!M.some(m=>m[0]==n))M.push([n,"Motor",2,h,f])});simpan("mobil",M);simpan("motorContoh",1)}
const spek=(t,k)=>t=="Motor"?"Motor · Matic":t+" · "+k+" kursi";let P=baca("pesanan",[]);let CFG=baca("atur",{});WA=CFG.wa||WA;
/* uang muka tetap per pesanan, dibedakan mobil dan motor */
function dpUntuk(unit){const motor=(M.find(m=>m[0]==unit)||[])[1]=="Motor";return motor?+CFG.dpMotor||50000:+CFG.dpMobil||150000}
function platUnit(n){return String((M.find(m=>m[0]==n)||[])[6]||"").split(",").map(x=>x.trim()).filter(Boolean)}
function isiPlat(sel,n,a,b,kode){const lama=sel.value,semua=platUnit(n),pakai=dipakai(n,a,b).filter(p=>p.kode!=kode).map(p=>p.plat);sel.length=0;semua.filter(x=>!pakai.includes(x)).forEach(x=>sel.add(new Option(x)));if(!sel.length)sel.add(new Option(semua.length?"Semua plat sedang disewa":"Plat belum diisi di menu Kendaraan",""));if([...sel.options].some(o=>o.value==lama))sel.value=lama}
function sesuaiTab(n){const j=document.querySelector("#tabK .on")?.dataset.v||"Mobil";return((M.find(m=>m[0]==n)||[])[1]=="Motor")==(j=="Motor")}
function jumlahUnit(m){return +m[9]||+m[8]||1}
function masaPakai(p){if(p.status!="Jalan")return p;const d=new Date(Date.now()+36e5),n=new Date(d-d.getTimezoneOffset()*6e4).toISOString().slice(0,16);return{...p,mulai:"",akhir:p.akhir>n?p.akhir:n,m0:p.mulai,a0:p.akhir}}
function dipakai(nama,a,b){return P.filter(p=>p.unit==nama&&p.status!="Batal"&&p.status!="Selesai").map(masaPakai).filter(p=>a<p.akhir&&b>p.mulai)}
function sisaUnit(nama,a,b){const m=M.find(m=>m[0]==nama),l=dipakai(nama,a,b),puncak=Math.max(0,...[a,...l.map(p=>p.mulai).filter(t=>t>a)].map(t=>l.filter(p=>p.mulai<=t&&p.akhir>t).length));return m?jumlahUnit(m)-puncak:0}
const rp=x=>"Rp "+x.toLocaleString("id-ID"),tgl=x=>x.replace("T"," ");
["cc","chat","wa"].forEach(i=>{$(i).href="https://wa.me/"+WA;$(i).target="_blank"});
M.forEach(m=>$("unit").add(new Option(m[0])));
let V="Mobil",k="Semua",n=0,arah=1;
function geser(ids,d){if(matchMedia("(prefers-reduced-motion: reduce)").matches)return;ids.forEach(i=>$(i).animate([{opacity:0,transform:i=="foto"?`perspective(900px) translate3d(${d*55}%,0,-320px) rotateY(${-d*55}deg)`:`translateX(${d*80}px)`},{opacity:1,transform:"none"}],{duration:i=="foto"?900:450,easing:"cubic-bezier(.2,.7,.2,1)"}))}
/* kalau sedang mencari, slider hanya berisi kendaraan yang cocok; tanpa hasil, tampilkan semua */
const cocokCari=(m,t)=>`${m[0]} ${m[1]} ${m[2]} kursi`.toLowerCase().includes(t);
let list=()=>{const l=M.filter(m=>k=="Semua"||m[1]==k),t=($("cariMobil")?.value||"").toLowerCase().trim(),c=t?l.filter(m=>cocokCari(m,t)):[];return c.length?c:l};
function tombol(box,teks,on,klik){const b=document.createElement("button");b.textContent=teks;b.className=(box=="ths"?"th":"")+(on?" on":"");b.onclick=klik;$(box).append(b)}
function gambar(){const l=list();n=(n+l.length)%l.length;const [nm,t,kursi,h,file]=l[n];
$("kat").textContent=$("ths").textContent="";
$("kiri").hidden=$("kanan").hidden=l.length<2;
["Semua","MPV","SUV","4x4","Motor"].forEach(x=>tombol("kat",x,x==k,()=>{k=x;n=0;gambar()}));
l.forEach((m,i)=>tombol("ths",m[0],i==n,()=>{n=i;gambar()}));
const img=new Image();img.alt=nm;img.onerror=()=>img.replaceWith("Foto "+nm+" belum tersedia");img.src=l[n][5]||file+".webp";$("foto").replaceChildren(img);geser(["foto","nm","jn","hg"],arah);
const src=baca("profil",{}).fotoTentang||(M.find(m=>m[5])||[])[5]||"tentang.webp";if($("tfoto").dataset.s!=src){$("tfoto").dataset.s=src;const t=new Image();t.alt="Armada Malinau Prestige";t.onerror=()=>t.remove();t.src=src;$("tfoto").replaceChildren(t)}
$("nm").textContent=nm;$("jn").textContent=spek(t,kursi);$("hg").textContent="Mulai Rp "+h.toLocaleString("id-ID")+"/hari";$("pilih").onclick=e=>{const m=l[n];if(sewaNanti(m)||cekSedia(m)[0]=="Tidak tersedia"){e.preventDefault();ambil(m)}else{$("unit").value=nm;sinkron()}};$("lihat").onclick=()=>detail(l[n])}
$("kiri").onclick=()=>{arah=-1;n--;gambar()};$("kanan").onclick=()=>{arah=1;n++;gambar()};
let x0=null;$("foto").ontouchstart=e=>x0=e.touches[0].clientX;$("foto").ontouchend=e=>{const d=e.changedTouches[0].clientX-x0;if(Math.abs(d)>40)$(d<0?"kanan":"kiri").click()};
document.querySelectorAll('[name=jenis]').forEach(r=>r.onchange=()=>{atur();geser(["isian"],r.value=="Lepas kunci"?.25:-.25)});
const KANTOR="Kantor rental, Malinau";
function peta(){const j=$("jemput").value.trim();$("peta").href=/^https:\/\/(maps\.app\.goo\.gl|(www\.)?google\.com\/maps)/.test(j)?j:"https://www.google.com/maps/search/?api=1&query="+encodeURIComponent(j&&j!=KANTOR?(/malinau/i.test(j)?j:j+" Malinau"):"Malinau")}
$("lokasiSaya").onclick=()=>{const b=$("lokasiSaya"),info=$("lokasiInfo");if(!navigator.geolocation)return info.textContent="Perangkat ini tidak mendukung lokasi. Tempel tautan Google Maps saja.";
b.disabled=true;info.textContent="Mencari lokasi Anda…";
navigator.geolocation.getCurrentPosition(p=>{b.disabled=false;if($("jemput").readOnly)return;const c=p.coords;$("jemput").value=`https://www.google.com/maps?q=${c.latitude.toFixed(6)},${c.longitude.toFixed(6)}`;
$("jemput").dispatchEvent(new Event("input",{bubbles:true}));info.textContent=`Lokasi terpasang (akurasi ±${Math.round(c.accuracy)} m). Ketuk "Cek di Maps" untuk memastikan titiknya.`},
e=>{b.disabled=false;info.textContent=e.code==1?"Izin lokasi ditolak. Aktifkan izin lokasi di browser, atau tempel tautan Google Maps.":"Lokasi belum terbaca. Coba lagi, atau tempel tautan Google Maps."},{enableHighAccuracy:true,timeout:15000,maximumAge:0})};
function atur(){const jv=$("f").elements.jenis.value,l=jv=="Lepas kunci",i=$("jemput");i.readOnly=l;if(l)i.value=KANTOR;else if(i.value==KANTOR)i.value="";$("wj").hidden=jv!="Dengan sopir";$("kantor").hidden=!l;peta()}
$("jemput").oninput=peta;atur();
function kecil(x,jadi){const im=new Image(),u=URL.createObjectURL(x);im.onload=()=>{const c=document.createElement("canvas"),k=Math.min(1,800/im.width);c.width=im.width*k;c.height=im.height*k;c.getContext("2d").drawImage(im,0,0,c.width,c.height);URL.revokeObjectURL(u);jadi(c.toDataURL("image/webp",.7))};im.src=u}
function sinkron(){const u=M.find(m=>m[0]==$("unit").value);if(u)V=u[1]=="Motor"?"Motor":"Mobil";$("bukaMobil").textContent=$("unit").value||(kunciJ=="Motor"?"Pilih motor… ▾":kunciJ=="Mobil"?"Pilih mobil… ▾":"Pilih mobil atau motor… ▾");$("bukaMobil").classList.toggle("terisi",!!$("unit").value);$("gantiMobil").hidden=!$("unit").value;$("bukaMobil").parentElement.classList.toggle("sudah",!!$("unit").value)}
function cekSedia(m){const a=$("mulai").value,b=$("akhir").value;if(!a||!b||b<=a)return kosongKah(m)?["Tersedia","Selesai"]:["Sedang disewa","Menunggu"];return sisaUnit(m[0],a,b)<1?["Tidak tersedia","Menunggu"]:["Tersedia","Selesai"]}
function gbr(src,alt){const d=el("div","","thumb");if(src){const i=new Image();i.alt=alt;i.onerror=()=>d.textContent="Belum ada foto";i.src=src;d.append(i)}else d.textContent="Belum ada foto";return d}
/* sedang disewa: boleh dipesan, tetapi hanya untuk jadwal setelah kendaraan kosong */
function waktuLokal(d){return new Date(d-d.getTimezoneOffset()*6e4).toISOString().slice(0,16)}
function adaJadwal(){const a=$("mulai").value,b=$("akhir").value;return !!a&&!!b&&b>a}
function sewaNanti(m){const k=waktuLokal(new Date());return !adaJadwal()&&sisaUnit(m[0],k,k)<1}
/* waktu paling awal kendaraan kosong minimal 1 hari; null kalau penyewa telat (belum pasti) */
function kosongMulai(m){const n=m[0],k=waktuLokal(new Date());if(P.some(p=>p.unit==n&&p.status=="Jalan"&&p.akhir<=k))return null;
return P.filter(p=>p.unit==n&&p.status!="Batal"&&p.status!="Selesai"&&p.akhir>k).map(p=>p.akhir).sort().find(t=>sisaUnit(n,t,waktuLokal(new Date(+new Date(t)+864e5)))>0)||null}
function teksKosong(m){const t=kosongMulai(m),en=document.documentElement.lang=="en";if(!t)return "Waktu tersedia belum pasti, hubungi admin";
return "Bisa disewa lagi: "+new Date(t).toLocaleString(en?"en-GB":"id-ID",{day:"numeric",month:"short",hour:"2-digit",minute:"2-digit"})}
function tanyaSewa(m){const t=kosongMulai(m),en=document.documentElement.lang=="en",tr=(i,e)=>en?e:i,d=el("dialog","","sewa-info"),aksi=el("div","","aksi");
const kapan=t&&new Date(t).toLocaleString(en?"en-GB":"id-ID",{day:"numeric",month:"long",year:"numeric",hour:"2-digit",minute:"2-digit"});
const lain=tbl([tr("Lihat kendaraan lain","See other vehicles"),()=>{d.close();daftar()},"in ik-mobil"]);
if(t)aksi.append(tbl([tr("Pesan setelah tanggal itu","Book after that date"),()=>{d.close();pesanNanti(m,t)},"btn ik-kalender"]),lain);
else{const w=el("a",tr("Hubungi admin","Contact admin"),"btn");w.href="https://wa.me/"+WA+"?text="+encodeURIComponent(tr("Halo, kapan "+m[0]+" bisa disewa lagi?","Hello, when will "+m[0]+" be available again?"));w.target="_blank";w.rel="noopener";w.onclick=()=>d.close();aksi.append(w,lain)}
d.append(el("div","","ik-sewa"),el("h3",m[0]+tr(" sedang disewa"," is currently rented")),el("p",t?tr("Perkiraan bisa disewa lagi mulai "+kapan+". Mau pesan untuk jadwal setelah itu, atau lihat kendaraan lain?","It should be available again from "+kapan+". Book for a time after that, or see other vehicles?"):tr("Waktu tersedianya belum pasti. Silakan hubungi admin, atau lihat kendaraan lain.","The free date is not confirmed yet. Please contact our admin, or see other vehicles.")),aksi);
d.onclose=()=>d.remove();document.body.append(d);d.showModal()}
/* kendaraan baru tersimpan setelah tanggal mulai dipilih */
function pesanNanti(m,t){tutup();location.hash="pesan";$("pesan").scrollIntoView();
kotakTanggal("Tanggal mulai",t,new Date(t),v=>{$("unit").value=m[0];sinkron();$("mulai").value=v;if($("akhir").value&&new Date($("akhir").value)<sehari(v))$("akhir").value="";
["mulai","akhir"].forEach(i=>$(i).dispatchEvent(new Event("change",{bubbles:true})));segarTanggal();setTimeout($("mulai").lanjutSelesai,60)},{nama:[m[0]],pilihan:[m[0]],jenis:m[1]=="Motor"?"motor":"mobil"})}
function ambil(m){if(cekSedia(m)[0]=="Tidak tersedia")return;if(sewaNanti(m))return tanyaSewa(m);$("unit").value=m[0];sinkron();tutup();location.hash="pesan";$("pesan").scrollIntoView()}
function info(m){const [t,w]=cekSedia(m),a=el("div","","alat");a.append(el("span",t,"lbl "+w),el("b",rp(m[3])+"/hari"));if(sewaNanti(m))a.append(el("small",teksKosong(m),"kosong-kapan"));return a}
function tombolPilih(m){const b=tbl(["Pilih ini",()=>ambil(m)]);b.disabled=cekSedia(m)[0]=="Tidak tersedia";if(b.disabled){b.textContent="Tidak tersedia di tanggal ini";b.style.opacity=.55;b.style.cursor="not-allowed"}else if(sewaNanti(m))b.textContent="Pesan jadwal lain";return b}
/* urutan pilihan: tersedia di atas, yang sedang atau sudah disewa di bawah */
const peringkat=m=>["Tersedia","Sedang disewa","Tidak tersedia"].indexOf(cekSedia(m)[0]);
function daftar(balik){const u=M.find(m=>m[0]==$("unit").value);if(kunciJ&&u)kunciJ=u[1]=="Motor"?"Motor":"Mobil";let urut=0;const isi=[el("h2","Pilih Kendaraan")];[["Mobil",M.filter(m=>m[1]!="Motor")],["Motor",M.filter(m=>m[1]=="Motor")]].forEach(([judul,l])=>{if(!l.length)return;l.sort((x,y)=>peringkat(x)-peringkat(y));const g=el("div","","g");l.forEach(m=>{const c=el("div","","c"),a=el("div","","alat");a.append(tombolPilih(m),tbl(["Detail",()=>detail(m,true),"in"]));c.dataset.n=m[0];c.classList.toggle("disewa",sewaNanti(m));if(m[0]==$("unit").value){c.classList.add("dipilih");a.firstChild.textContent="✓ Dipilih"}c.append(gbr(m[5]||m[4]+".webp",m[0]),el("h3",m[0]),el("p",spek(m[1],m[2])),info(m),a);if(balik!==true){c.classList.add("muncul");c.style.animationDelay=urut++*.12+"s"}g.append(c)});const h=el("h3",judul,"jdlk");h.style.margin="18px 0 10px";g.dataset.j=judul;isi.push(h,g)});isi.splice(1,0,saringan(isi));buka(...isi,tbl(["Tutup",tutup,"in"]))}
/* pencarian dan filter Mobil/Motor; pilihan tetap diingat saat kembali dari Detail */
let cariK="",jenisK="Semua";
/* diisi kalau pelanggan memilih Mobil atau Motor dari menu Produk */
var kunciJ="";
function saringan(isi){const bar=el("div");bar.id="saringK";
const q=el("input","","in wide");q.type="search";q.classList.add("carikendaraan");q.value=cariK;q.placeholder="Cari nama mobil atau motor";q.setAttribute("aria-label","Cari kendaraan");
const pil=el("div","","alat"),kosong=el("p","Kendaraan tidak ditemukan. Coba kata lain.");
const saring=()=>{const t=cariK.toLowerCase().trim();let ada=0;isi.filter(x=>x.dataset&&x.dataset.j).forEach(g=>{let n=0;[...g.children].forEach(c=>{const m=M.find(m=>m[0]==c.dataset.n),cocok=((kunciJ||jenisK)=="Semua"||(kunciJ||jenisK)==g.dataset.j)&&(!m||`${m[0]} ${m[1]}`.toLowerCase().includes(t));c.hidden=!cocok;if(cocok)n++});g.hidden=g.previousSib.hidden=!n;ada+=n});kosong.hidden=!!ada;
[...pil.children].forEach(b=>{const on=b.dataset.j==jenisK;b.className=on?"btn":"in";b.setAttribute("aria-pressed",on)})};
["Semua","Mobil","Motor"].forEach(j=>{const b=tbl([j,()=>{jenisK=j;saring()},"in"]);b.dataset.j=j;pil.append(b)});
isi.forEach((x,i)=>{if(x.dataset&&x.dataset.j)x.previousSib=isi[i-1]});
pil.classList.add("saringjenis");
[...pil.children].forEach(b=>b.dataset.n=isi.filter(g=>g.dataset&&g.dataset.j&&(b.dataset.j=="Semua"||g.dataset.j==b.dataset.j)).reduce((n,g)=>n+g.children.length,0));
q.oninput=()=>{cariK=q.value;saring()};if(kunciJ){pil.hidden=true;q.placeholder="Cari nama "+kunciJ.toLowerCase();isi[0].textContent="Pilih "+kunciJ}
bar.append(q,pil,jadwalAktif(),kosong);if(kunciJ)bar.append(tbl(["Lihat semua kendaraan",()=>{kunciJ="";jenisK="Semua";sinkron();daftar(true)},"in semua-kendaraan"]));
bar.style.cssText="position:sticky;top:0;z-index:5;background:var(--card);padding:8px 0;box-shadow:0 -28px 0 var(--card)";saring();return bar}
function detail(m,asal){const utama=gbr(m[5]||m[4]+".webp",m[0]),kecilan=el("div","","alat");[...(m[5]?[{t:"Utama",src:m[5]}]:[]),...(m[7]||[])].forEach(g=>kecilan.append(tbl([g.t,()=>utama.replaceChildren(...gbr(g.src,m[0]+" "+g.t).childNodes),"in"])));const a=el("div","","alat");a.append(tombolPilih(m));const d=el("p",m[8]&&isNaN(m[8])?m[8]:"Detail mobil belum diisi.");d.style.whiteSpace="pre-line";[utama,kecilan,d,a].forEach((x,i)=>{x.classList.add("muncul");x.style.animationDelay=i*.25+"s"});const kembali=asal?()=>daftar(true):tutup;
buka(tbl([asal?"← Kembali ke daftar":"← Kembali",kembali,"in"]),el("h2",m[0]),utama,kecilan,el("p",spek(m[1],m[2])),d,info(m),a);if(asal)mundur=kembali}
$("bukaMobil").onclick=$("gantiMobil").onclick=daftar;
const bukaMenu=o=>{$("menu").classList.toggle("buka",o);$("burger").setAttribute("aria-expanded",o)};
$("burger").onclick=()=>bukaMenu(!$("menu").classList.contains("buka"));$("menu").onclick=()=>bukaMenu(false);document.querySelector(".bar nav>a.btn").addEventListener("click",()=>bukaMenu(false));addEventListener("hashchange",()=>bukaMenu(false));
$("walk").onclick=()=>{const f=el("form","","langsung");f.noValidate=true;
const isian=(id,t,tipe)=>{const l=el("label",t),i=el("input","","in wide");i.id=id;i.type=tipe||"text";l.append(i);f.append(l);return i};
const nm=isian("wn","Nama penyewa"),hp=isian("wh","Nomor WhatsApp","tel"),nik=isian("wk","NIK"),al=isian("wa2","Alamat"),a=isian("wm","Mulai","datetime-local"),b=isian("ws","Selesai","datetime-local");
const pilih=(t,opsi)=>{const l=el("label",t),x=el("select","","in wide");opsi.forEach(o=>x.add(new Option(o)));l.append(x);f.append(l);return x};
const jenis=pilih("Layanan",["Lepas kunci","Dengan sopir"]),jns=document.querySelector("#tabK .on")?.dataset.v||"Mobil",mobil=pilih(jns=="Motor"?"Motor tersedia":"Roda empat tersedia",[]),plat=pilih("Unit (nomor polisi)",[]),byr=isian("wb","Jumlah dibayar (Rp)","number"),ket=el("p"),err=el("p");err.setAttribute("role","alert");
hp.inputMode="numeric";hp.oninput=()=>hp.value=hp.value.replace(/\D/g,"");
if(jns=="Motor")jenis.disabled=true;
const hitung=()=>{isiPlat(plat,mobil.value,a.value,b.value);const m=M.find(m=>m[0]==mobil.value);ket.textContent=m&&b.value>a.value?"Total: "+rp(m[3]*Math.ceil((new Date(b.value)-new Date(a.value))/864e5)):""};
const saring=()=>{const lama=mobil.value;mobil.length=0;if(a.value&&b.value>a.value)M.filter(m=>(m[1]=="Motor")==(jns=="Motor")&&sisaUnit(m[0],a.value,b.value)>0).forEach(m=>mobil.add(new Option(`${m[0]} · ${rp(+m[3])}/hari · sisa ${sisaUnit(m[0],a.value,b.value)} unit`,m[0])));if([...mobil.options].some(o=>o.value==lama))mobil.value=lama;err.textContent=a.value&&b.value>a.value&&!mobil.length?"Tidak ada mobil tersedia pada jadwal ini.":"";hitung()};
a.onchange=b.onchange=saring;mobil.onchange=hitung;
const ok=el("button","Simpan dan buat surat","btn");f.append(ket,err,ok,tbl(["Batal",tutup,"in"]));
f.onsubmit=e=>{e.preventDefault();if(!nm.value.trim()||!mobil.value)return err.textContent="Isi nama, jadwal, dan pilih mobil.";if(!/^(08|628)\d{8,11}$/.test(hp.value))return err.textContent="Nomor WhatsApp tidak valid.";
const salahJadwal=cekJadwal(a.value,b.value);if(salahJadwal)return err.textContent=salahJadwal;
const m=M.find(m=>m[0]==mobil.value),total=m[3]*Math.ceil((new Date(b.value)-new Date(a.value))/864e5),bayar=+byr.value||0;
const p={kode:"MP-"+(Date.now().toString(36)+Math.random().toString(36).slice(2,8)).toUpperCase(),nama:nm.value.trim(),hp:hp.value,nik:nik.value.trim(),alamat:al.value.trim(),jenis:jenis.value,unit:m[0],plat:plat.value,mulai:a.value,akhir:b.value,total,bayar,status:bayar>0?"Dikonfirmasi":"Menunggu",asal:"Datang langsung"};P.push(p);ubahP();surat(p)};
buka(el("h2","Pesanan Langsung"),f);pasangJadwal(a,b)};
document.querySelectorAll("[data-l]").forEach(b=>b.onclick=()=>{$("jemput").value=b.dataset.l;peta();document.querySelectorAll("[data-l]").forEach(x=>x.className=x==b?"on":"");if(!b.dataset.l)$("jemput").focus()});
gambar();
$("f").onsubmit=e=>{e.preventDefault();const v=i=>$(i).value.trim();
if(!$("f").elements.jenis.value||!v("unit")||!v("nama")||!v("hp")||!v("jemput")||!v("mulai")||!v("akhir"))return $("err").textContent="Lengkapi semua isian.";
const salahJadwal=cekJadwal(v("mulai"),v("akhir"));if(salahJadwal)return $("err").textContent=salahJadwal;
$("err").textContent="";
const bentrok=sisaUnit(v("unit"),v("mulai"),v("akhir"))<1;
if(bentrok)return $("err").textContent="Mobil ini sudah dipesan pada jadwal tersebut.";
if(!/^(08|628)\d{8,11}$/.test(v("hp")))return $("err").textContent="Nomor WhatsApp tidak valid. Contoh: 081234567890";
const kode="MP-"+(Date.now().toString(36)+Math.random().toString(36).slice(2,8)).toUpperCase(),hari=Math.ceil((new Date(v("akhir"))-new Date(v("mulai")))/864e5),biaya=rincian(v("unit"),v("mulai"),v("akhir"),$("f").elements.jenis.value,v("jemput")),total=biaya.total;
P.push({kode,nama:v("nama"),hp:v("hp"),unit:v("unit"),mulai:v("mulai"),akhir:v("akhir"),total,dp:biaya.dp,jemput:v("jemput"),jenis:$("f").elements.jenis.value,status:"Menunggu"});simpan("pesanan",P);admin();
$("err").textContent="";sukses(P[P.length-1]);setTimeout(kosongkanForm,50)};
function el(t,teks,c){const e=document.createElement(t);e.textContent=teks||"";if(c)e.className=c;return e}
let tab="dash";const ST=["Menunggu","Dikonfirmasi","Jalan","Selesai","Batal"];
const hariIni=d=>new Date(Date.now()+d*864e5-new Date().getTimezoneOffset()*6e4).toISOString().slice(0,10);
function kartu(p){const r=el("div","","c blk"),h=el("div","","alat"),sel=el("select","","in");ST.forEach(x=>sel.add(new Option(x)));sel.value=p.status;sel.onchange=()=>{p.status=sel.value;simpan("pesanan",P);admin()};
h.append(el("b",p.kode),el("span",p.status,"lbl "+p.status),sel);
if(p.hp){const w=el("a","WhatsApp pelanggan","btn");w.target="_blank";w.href=`https://wa.me/${p.hp.replace(/\D/g,"").replace(/^0/,"62")}?text=${encodeURIComponent(`Halo ${p.nama}, pesanan ${p.kode} (${p.unit}) berstatus: ${p.status}.`)}`;h.append(w)}
r.append(h,el("p",`${p.nama} · ${p.hp||"-"} · ${p.unit} · ${tgl(p.mulai)} s.d. ${tgl(p.akhir)} · ${rp(p.total)}`));
const titik=p.jemput||p.antar;if(titik&&titik!=KANTOR){const a=el("a","Buka titik jemput/antar di Maps","titikMaps");a.target="_blank";a.rel="noopener";a.href=/^https:\/\/(maps\.app\.goo\.gl|(www\.)?google\.com\/maps)/.test(titik)?titik:"https://www.google.com/maps/search/?api=1&query="+encodeURIComponent(titik+" Malinau");r.append(el("p","Titik: "+titik),a)}aksi(p,r);return r}
function isi(id,list,kosong){$(id).replaceChildren(...list);if(!list.length)$(id).append(el("p",kosong,"note"))}
function tabStatus(){const fs=$("fs");let b=$("tabS");if(!b){b=el("div");b.id="tabS";fs.parentNode.before(b);fs.hidden=true;fs.value="Menunggu"}
if(![...fs.options].some(o=>o.value=="Belum"))fs.add(new Option("Belum lunas","Belum"));let h=$("tabH");if(!h){h=el("p");h.id="tabH";b.after(h)}h.textContent=PETUNJUK[fs.value];
b.replaceChildren(...[["Menunggu","Pesanan masuk"],["Dikonfirmasi","Diproses"],["Jalan","Sedang disewa"],["Selesai","Dikembalikan"],["Belum","Belum lunas"],["Batal","Dibatalkan"],["Semua","Semua"]].map(([v,t])=>{const x=el("button",t+" ","");x.type="button";x.className=fs.value==v?"on":"";x.setAttribute("aria-pressed",fs.value==v);const jml=P.filter(p=>cocok(v,p)&&sesuaiTab(p.unit)).length;x.append(el("b",jml,(v=="Menunggu"||v=="Belum")&&jml?"baru-merah":""));x.onclick=()=>{fs.value=v;admin()};return x}))}
const belumLunas=p=>p.status!="Batal"&&p.status!="Menunggu"&&p.total>(p.bayar||0),cocok=(v,p)=>v=="Semua"||(v=="Belum"?belumLunas(p):p.status==v);
const PETUNJUK={Belum:"Pesanan yang pembayarannya belum lunas. Tekan Detail, lalu Catat pembayaran.",Menunggu:"Cek data pelanggan, terima uang muka, lalu tekan Setujui.",Dikonfirmasi:"Cetak surat, minta tanda tangan, unggah fotonya, lalu serahkan kendaraan.",Jalan:"Saat kendaraan pulang, tekan Kendaraan sudah kembali.",Selesai:"Riwayat sewa yang sudah selesai.",Batal:"Pesanan yang dibatalkan.",Semua:"Semua pesanan dari semua tahap."};
function admin(){
document.querySelectorAll("[data-p]").forEach(x=>x.hidden=x.dataset.p!=tab);document.querySelectorAll("[data-t]").forEach(x=>x.className=x.dataset.t==tab?"on":"");
const done=P.filter(p=>p.status=="Selesai"),aktif=P.filter(p=>p.status!="Batal"&&p.status!="Selesai");
$("ring").replaceChildren(...[["Total pesanan",P.length],["Pesanan masuk",P.filter(p=>p.status=="Menunggu").length],["Sedang disewa",P.filter(p=>p.status=="Jalan").length],["Omset selesai",rp(done.reduce((a,p)=>a+p.total,0))]].map(([a,b])=>{const c=el("div","","c");c.append(el("p",a),el("h3",b));return c}));
const bl=[...Array(6)].map((_,i)=>{const d=new Date();d.setDate(1);d.setMonth(d.getMonth()-5+i);const key=d.getFullYear()+"-"+String(d.getMonth()+1).padStart(2,"0");return[d.toLocaleString("id-ID",{month:"short"}),done.filter(p=>p.mulai.startsWith(key)).reduce((a,p)=>a+p.total,0)]}),max=Math.max(1,...bl.map(x=>x[1]));
$("grafik").replaceChildren(...bl.map(([m,v])=>{const c=el("div"),bar=el("i");bar.style.height=v/max*120+2+"px";c.title=rp(v);c.append(el("b",v?(v>=1e6?(v/1e6).toLocaleString("id-ID",{maximumFractionDigits:1})+" jt":Math.round(v/1e3)+" rb"):""),bar,el("small",m));return c}));
const urut=l=>[...l].sort((a,b)=>a.mulai.localeCompare(b.mulai));
const dulu=["Menunggu","Jalan","Dikonfirmasi"];isi("dekat",[...aktif].reverse().map(kartu),"Tidak ada yang perlu dikerjakan.");
tabStatus();
const q=$("q").value.toLowerCase(),f=$("fs").value;
const prio=["Jalan","Menunggu","Dikonfirmasi","Selesai","Batal"];
isi("pesanan",[...P].reverse().filter(p=>cocok(f,p)&&`${p.nama} ${p.kode} ${p.unit}`.toLowerCase().includes(q)).map(kartu),"Tidak ada pesanan.");
laporan();
const hr=[...Array(14)].map((_,i)=>hariIni(i)),baris=(t,a)=>{const r=el("tr");r.append(...a.map(x=>el(t,x)));return r};
$("tbl").replaceChildren(baris("th",["Kendaraan",...hr.map((d,i)=>i?new Date(d+"T12:00").toLocaleDateString("id-ID",{weekday:"short",day:"numeric"}):"Hari ini")]),...M.map(m=>{const r=baris("td",[m[0],...hr.map(()=>"")]);hr.forEach((d,i)=>{const l=P.filter(p=>p.unit==m[0]&&p.status!="Batal"&&p.status!="Selesai").filter(p=>{const x=masaPakai(p);return x.mulai.slice(0,10)<=d&&x.akhir.slice(0,10)>=d});if(l.length){r.cells[i+1].className="isi1";r.cells[i+1].textContent=jumlahUnit(m)>1?l.length+"/"+jumlahUnit(m):(l[0].nama||"Terpakai").split(" ")[0];r.cells[i+1].title=l.map(p=>p.nama+" · "+p.kode).join(", ")}});return r}));
$("kelola").replaceChildren(...M.map((m,i)=>{const r=el("div","","c"),g=el("div","","thumb"),h=el("input","","in wide"),file=el("input","","in wide"),x=el("button","Hapus mobil","in hapus");
if(m[5]){const im=new Image();im.src=m[5];im.alt=m[0];g.append(im)}else g.textContent="Belum ada foto";
h.type="number";h.value=m[3];h.setAttribute("aria-label","Harga "+m[0]);h.onchange=()=>{if(+h.value>0){m[3]=+h.value;ubah()}};
file.type="file";file.accept="image/*";file.setAttribute("aria-label","Foto "+m[0]);file.onchange=()=>{const im=new Image(),u=URL.createObjectURL(file.files[0]);im.onload=()=>{const c=document.createElement("canvas"),k=Math.min(1,800/im.width);c.width=im.width*k;c.height=im.height*k;c.getContext("2d").drawImage(im,0,0,c.width,c.height);m[5]=c.toDataURL("image/webp",.8);URL.revokeObjectURL(u);ubah()};im.src=u};
x.onclick=()=>{if(M.length<2)return;if(!x.dataset.yakin){x.dataset.yakin=1;x.textContent="Yakin hapus?";setTimeout(()=>{delete x.dataset.yakin;x.textContent="Hapus mobil"},4000);return}M.splice(i,1);ubah()};
const ed=formEdit(m);
const pl=el("input","","in wide");pl.value=m[6]||"";pl.placeholder="Satu plat per unit, pisahkan koma: KU 1234 AB, KU 5678 CD";pl.setAttribute("aria-label","Nomor polisi "+m[0]);pl.onchange=()=>{m[6]=pl.value.trim().toUpperCase();ubah()};
const ko=el("details","","kotak"),badan=el("div","","c");ko.append(el("summary","Edit"),badan);
badan.append(ed,el("b","Harga per hari"),h,pl,window.spekAdmin?spekAdmin(m):"",tbl(["Kelola detail & galeri foto",()=>{try{kelolaDetail(m)}catch(e){alert("Kelola detail gagal dibuka: "+e.message)}}]));kotakkan(ko,"Edit "+m[0]);
ko.open=terbuka.has(m);ko.ontoggle=()=>{if(!ko.isConnected)return;ko.open?terbuka.add(m):(terbuka.delete(m),gulir.delete(m))};
badan.onscroll=()=>gulir.set(m,badan.scrollTop);if(ko.open)requestAnimationFrame(()=>badan.scrollTop=gulir.get(m)||0);
const urut=el("div","","alat");[["↑ Naikkan",-1],["↓ Turunkan",1]].forEach(([t,d])=>{let j=i+d;while(M[j]&&(M[j][1]=="Motor")!=(m[1]=="Motor"))j+=d;const b=tbl([t,()=>{[M[i],M[j]]=[M[j],M[i]];ubah()},"in"]);b.disabled=!M[j];urut.append(b)});
r.append(urut,g,el("h3",m[0]),el("p",m[1]+" · "+m[2]+" kursi · Rp "+Number(m[3]).toLocaleString("id-ID")+"/hari"),ko,x);return r}))}
function yakin(teks,aksi){const b=tbl([teks,()=>{if(!b.dataset.yakin){b.dataset.yakin=1;b.textContent="Yakin hapus?";setTimeout(()=>{delete b.dataset.yakin;b.textContent=teks},4000);return}aksi()},/^Hapus/.test(teks)?"in hapus":"in"]);return b}
/* draf disimpan terpisah supaya ketikan tidak hilang kalau daftar digambar ulang */
const draf=new WeakMap();
function formEdit(m){const d=el("div"),isi=draf.get(m)||{nama:m[0],kat:m[1],kursi:m[2]},n=el("input","","in wide"),k=el("select","","in wide"),s=el("input","","in wide"),info=el("p");
d.append(el("b","Nama, kategori, kursi"),n,k,s,tbl(["Simpan perubahan",()=>{const nama=n.value.trim(),lama=m[0];
if(!nama)return info.textContent="Nama wajib diisi.";if(M.some(x=>x!=m&&x[0].toLowerCase()==nama.toLowerCase()))return info.textContent="Nama itu sudah dipakai.";
m[0]=nama;m[1]=k.value;m[2]=Math.max(1,Math.floor(+s.value)||m[2]);draf.delete(m);
if(nama!=lama){const ikut=P.filter(p=>p.unit==lama);ikut.forEach(p=>p.unit=nama);if(ikut.length)simpan("pesanan",P);
document.querySelectorAll("#unitTabel td:first-child").forEach(t=>{if(t.textContent==lama)t.textContent=nama})}
ubah();$("cariMobil").dispatchEvent(new Event("input"))}]),info);
["MPV","SUV","4x4","Motor"].forEach(v=>k.add(new Option(v)));if(![...k.options].some(o=>o.value==isi.kat))k.add(new Option(isi.kat));
n.value=isi.nama;k.value=isi.kat;s.value=isi.kursi;s.type="number";s.min=1;n.setAttribute("aria-label","Nama kendaraan");k.setAttribute("aria-label","Kategori");s.setAttribute("aria-label","Jumlah kursi");
d.oninput=()=>draf.set(m,{nama:n.value,kat:k.value,kursi:s.value});return d}
/* tombol hapus harus ditekan dua kali */
function dua(b){const aksi=b.onclick,teks=b.textContent;b.onclick=e=>{if(!b.dataset.yakin){b.dataset.yakin=1;b.textContent="Yakin hapus?";setTimeout(()=>{delete b.dataset.yakin;b.textContent=teks},4000);return}delete b.dataset.yakin;b.textContent=teks;return aksi.call(b,e)};return b}
/* kotak pop-up: dipakai untuk semua form edit dan tambah */
const terbuka=new WeakSet(),gulir=new WeakMap();
function kotakkan(d,judul){d.classList.add("kotak");const k=el("div","","kepala"),t=el("button","✕ Tutup","in");t.type="button";t.onclick=()=>d.open=false;k.append(el("strong",judul),t);d.querySelector(":scope>.c").prepend(k)}
function tbl(a){const b=el("button",a[0],a[2]||"btn");b.type="button";b.onclick=a[1];return b}
let mundur=null;
function buka(...isiNya){mundur=null;if(!(history.state&&history.state.l))history.pushState({l:1},"");$("lapis").replaceChildren(el("div","","kertas"));$("lapis").firstChild.append(...isiNya);$("lapis").hidden=false;$("lapis").scrollTop=0}
addEventListener("popstate",()=>{if($("lapis").hidden)return;if(mundur){const f=mundur;history.pushState({l:1},"");f()}else $("lapis").hidden=true});
const tutup=()=>{$("lapis").hidden=true};
function linkWA(p){if(LOK()=="en-GB"){const mt=(M.find(m=>m[0]==p.unit)||[])[1]=="Motor";return "https://wa.me/"+WA+"?text="+encodeURIComponent(`Hello, I would like to book a ${mt?"motorbike":"car"}.\nBooking code: ${p.kode}\nName: ${p.nama}\nWhatsApp: ${p.hp}\n${mt?"Motorbike":"Car"}: ${p.unit}\nService: ${p.jenis=="Dengan sopir"?"With driver":"Self-drive"}${p.jenis=="Dengan sopir"?"\nPick-up point: "+(p.jemput||$("jemput").value.trim()):""}\nStart: ${tgl(p.mulai)}\nEnd: ${tgl(p.akhir)}\nEstimated cost: ${rp(p.total)}\nDeposit: ${rp(p.dp||Math.min(p.total,dpUntuk(p.unit)))}\nPlease confirm.`)}return "https://wa.me/"+WA+"?text="+encodeURIComponent(`Halo, saya ingin memesan ${(M.find(m=>m[0]==p.unit)||[])[1]=="Motor"?"motor":"mobil"}.\nKode booking: ${p.kode}\nNama: ${p.nama}\nNo. WA: ${p.hp}\nMobil: ${p.unit}\nLayanan: ${p.jenis}${p.jenis=="Dengan sopir"?"\nTitik jemput: "+(p.jemput||$("jemput").value.trim()):""}\nMulai: ${tgl(p.mulai)}\nSelesai: ${tgl(p.akhir)}\nPerkiraan biaya: ${rp(p.total)}\nUang muka: ${rp(p.dp||Math.min(p.total,dpUntuk(p.unit)))}\nMohon dikonfirmasi.`)}
function sukses(p){let wa;const buka_wa=()=>{wa.classList.remove("kunci");wa.removeAttribute("aria-disabled");wa.href=linkWA(p);petunjuk.textContent="Sekarang kirim pesanan ke admin."};
const salin=tbl(["1. Salin kode",()=>{buka_wa();const gagal=()=>salin.textContent="Salin manual kodenya";navigator.clipboard?navigator.clipboard.writeText(p.kode).then(()=>salin.textContent="✓ Tersalin",gagal):gagal()},"btn"]);
const petunjuk=el("p","Jangan lupa: salin atau unduh kode booking dulu, baru tombol WhatsApp bisa diketuk.","ingat");petunjuk.setAttribute("role","status");
wa=el("a","2. Kirim pesanan via WhatsApp","btn wakirim kunci");wa.target="_blank";wa.rel="noopener";wa.setAttribute("aria-disabled","true");
const kartu=el("img","","kartukode");kartu.alt="Menyiapkan gambar kartu booking…";kartuBooking(p).then(c=>{kartu.src=c.toDataURL("image/jpeg",.92);kartu.alt="Kartu kode booking "+p.kode}).catch(()=>kartu.remove());
const kepala=el("div","","tk-kepala"),judul=el("div");judul.append(el("h2","Pesanan Diterima"),el("p","Simpan kode booking Anda dengan baik"));kepala.append(judul);
const kodenya=el("div","","tk-kode"),baris=el("div","","tk-label"),kopi=tbl(["",()=>salin.click(),"tk-kopi"]);kopi.setAttribute("aria-label","Salin kode");baris.append(el("span","Kode Booking Anda:"),kopi);kodenya.append(baris,el("h1",p.kode,"kodebesar"));
buka(kepala,kodenya,kartu,petunjuk,salin,tombolUnduh(p,"foto",buka_wa),tombolUnduh(p,"pdf",buka_wa),el("p","Terima kasih telah memilih Malinau Prestige Rent Car","tk-makasih"),wa,el("p",`${p.unit} · ${tgl(p.mulai)} s.d. ${tgl(p.akhir)} · perkiraan ${rp(p.total)}`),el("p",`Uang muka: ${rp(p.dp||Math.min(p.total,dpUntuk(p.unit)))}`,"ingat"),el("p",CFG.bayar?"Cara bayar: "+CFG.bayar:"Cara bayar dikonfirmasi admin lewat WhatsApp.","carabayar"),el("p","Setelah transfer, ketuk Unggah bukti transfer."),tbl(["Unggah bukti transfer",()=>{tutup();location.hash="cek";setTimeout(()=>{$("kode").value=p.kode;$("cari").click()},60)},"in"]),tbl(["Tutup",tutup,"in"]));$("lapis").firstChild.classList.add("tk")}
const ubahP=()=>{simpan("pesanan",P);admin()};
const esc=t=>String(t).replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
const titik="................................";
function terbilang(n){const a=["","satu","dua","tiga","empat","lima","enam","tujuh","delapan","sembilan","sepuluh","sebelas"];const f=n=>n<12?a[n]:n<20?f(n-10)+" belas":n<100?f(Math.floor(n/10))+" puluh "+f(n%10):n<200?"seratus "+f(n-100):n<1000?f(Math.floor(n/100))+" ratus "+f(n%100):n<2000?"seribu "+f(n-1000):n<1e6?f(Math.floor(n/1000))+" ribu "+f(n%1000):n<1e9?f(Math.floor(n/1e6))+" juta "+f(n%1e6):f(Math.floor(n/1e9))+" miliar "+f(n%1e9);return (f(n)||"nol").replace(/\s+/g," ").trim()+" rupiah"}
const panjang=x=>new Date(x).toLocaleString("id-ID",{dateStyle:"long",timeStyle:"short"});
const tabel=r=>`<table class="dt">${r.map(([a,b])=>`<tr><td>${a}</td><td>:</td><td>${esc(b)}</td></tr>`).join("")}</table>`;
const kop=()=>`<div class="kop"><div><b>MALINAU PRESTIGE</b><span>RENT CAR</span></div><small>${esc(CFG.alamat||"Malinau, Kalimantan Utara")}<br>WhatsApp: ${esc(WA)}</small></div>`;
const tandaTangan=(p,m)=>`<div class="ttd"><div>Pihak Pertama<br>Rental<div></div><b>( ${esc(CFG.wakil||titik)} )</b></div><div>Pihak Kedua<br>Penyewa<div>${m?"<i>Meterai</i>":""}</div><b>( ${esc(p.nama)} )</b></div></div>`;
function dokumen(html){const d=el("div","","surat");d.contentEditable="true";d.innerHTML=html;
const salin=tbl(["Salin teks",()=>navigator.clipboard.writeText(d.innerText).then(()=>salin.textContent="Tersalin").catch(()=>salin.textContent="Blok lalu salin manual"),"in"]),bar=el("div","","alat noprint");bar.append(salin,tbl(["Tutup",tutup,"in"]));
bar.prepend(tbl(["Unduh PDF untuk cetak",function(){unduhPdf(d,this)}]));if(!/claude/.test(location.hostname))bar.prepend(tbl(["Cetak",()=>print()]));buka(bar,d)}
const unitP=p=>({nopol:p.plat||(platUnit(p.unit).length==1?platUnit(p.unit)[0]:"")||titik,hari:Math.max(1,Math.ceil((new Date(p.akhir)-new Date(p.mulai))/864e5))});
function tabelRiwayat(p){const d=daftarBayar(p).filter(r=>!r.batal);if(!d.length)return"";
const tg=x=>new Date(x).toLocaleDateString("id-ID",{day:"2-digit",month:"short",year:"numeric"}),jm=x=>new Date(x).toLocaleTimeString("id-ID",{hour:"2-digit",minute:"2-digit"})+" WITA";
return`<h4 class="jr">Riwayat Pembayaran</h4><table class="rin riw"><tr><th>No</th><th>Tanggal</th><th>Keterangan</th><th>Cara bayar</th><th>Diterima oleh</th><th>Jumlah</th></tr>${d.map((r,n)=>`<tr><td>${n+1}</td><td>${r.waktu?`${tg(r.waktu)}<br><small>${jm(r.waktu)}</small>`:"-"}</td><td>${esc(r.waktu?r.jenis:"Pembayaran awal")}${r.catatan?`<br><small>${esc(r.catatan)}</small>`:""}</td><td>${esc(r.cara||"-")}</td><td>${esc(r.oleh||"-")}</td><td>${rp(r.jumlah)}</td></tr>`).join("")}<tr class="tot"><td colspan="5">Total diterima</td><td>${rp(d.reduce((a,r)=>a+r.jumlah,0))}</td></tr><tr class="sisa"><td colspan="5">Sisa pembayaran</td><td>${rp(Math.max(0,p.total-(p.bayar||0)))}</td></tr></table>`}
function struk(p){const u=unitP(p),bayar=p.bayar||0,sisa=Math.max(0,p.total-bayar);
dokumen(kop()+`<h2>KWITANSI PEMBAYARAN</h2><p class="no">No. ${esc(p.kode)} · ${new Date().toLocaleDateString("id-ID",{dateStyle:"long"})}</p>`+tabel([["Telah terima dari",p.nama],["Nomor HP",p.hp||"-"],["Uang sejumlah",terbilang(bayar)]])+
`<table class="rin"><tr><th>Uraian</th><th>Lama</th><th>Jumlah</th></tr><tr><td>Sewa ${esc(p.unit)} (${esc(u.nopol)})<br><small>${panjang(p.mulai)} s.d. ${panjang(p.akhir)}</small></td><td>${u.hari} hari</td><td>${rp(p.total-(p.denda||0))}</td></tr>${p.denda?`<tr><td colspan="2">Denda terlambat</td><td>${rp(p.denda)}</td></tr>`:""}<tr><td colspan="2">Sudah dibayar</td><td>${rp(bayar)}</td></tr><tr class="tot"><td colspan="2">Sisa pembayaran</td><td>${rp(sisa)}</td></tr></table>${tabelRiwayat(p)}<p class="cap${sisa?" utang":""}">${sisa?"BELUM LUNAS":"LUNAS"}</p>`+tandaTangan(p))}
function surat(p){const u=unitP(p),pasal=[["Masa Sewa",`Sewa berlaku dari ${panjang(p.mulai)} sampai ${panjang(p.akhir)} (${u.hari} hari). Perpanjangan harus disetujui Pihak Pertama sebelum masa sewa berakhir.`],["Biaya dan Pembayaran",`Biaya sewa ${rp(p.total)} (${terbilang(p.total)}). Telah dibayar ${rp(p.bayar||0)}, sisa ${rp(Math.max(0,p.total-(p.bayar||0)))} dilunasi sebelum kendaraan dikembalikan.`],["Penggunaan Kendaraan","Pihak Kedua wajib memakai kendaraan secara wajar dan sesuai hukum, serta dilarang memindahtangankan, menyewakan kembali, menggadaikan, atau menjualnya."],["Kerusakan dan Kehilangan","Kerusakan atau kehilangan akibat kelalaian Pihak Kedua menjadi tanggung jawab Pihak Kedua. Kejadian apa pun wajib segera dilaporkan kepada Pihak Pertama."],["Denda dan Pelanggaran",`Keterlambatan pengembalian dikenai denda ${CFG.denda?rp(+CFG.denda):"Rp ................"} per jam. Tilang dan pelanggaran selama masa sewa ditanggung Pihak Kedua.`],["Perselisihan","Perselisihan diselesaikan secara musyawarah. Bila tidak tercapai, diselesaikan melalui jalur hukum yang berlaku."]];
dokumen(kop()+`<h2>SURAT PERJANJIAN SEWA KENDARAAN</h2><p class="no">Nomor: ${esc(p.kode)}</p><p>Pada tanggal ${new Date().toLocaleDateString("id-ID",{dateStyle:"long"})}, yang bertanda tangan di bawah ini:</p><h4>Pihak Pertama (Pemilik Rental)</h4>`+tabel([["Nama",CFG.wakil||titik],["Usaha","Malinau Prestige Rent Car"],["Alamat",CFG.alamat||titik]])+`<h4>Pihak Kedua (Penyewa)</h4>`+tabel([["Nama",p.nama],["NIK",p.nik||titik],["Alamat",p.alamat||titik],["Nomor HP",p.hp||"-"]])+`<h4>Objek Sewa</h4>`+tabel([["Kendaraan",p.unit],["Nomor polisi",u.nopol]])+`<p>Kedua pihak sepakat dengan ketentuan berikut:</p>`+pasal.map(([j,t],i)=>`<div class="pasal"><h4>Pasal ${i+1}. ${j}</h4><p>${t}</p></div>`).join("")+`<p>Surat ini dibuat rangkap dua dan ditandatangani tanpa paksaan.</p>`+tandaTangan(p,true))}
function aksi(p,r){const a=el("div","","alat");
if(p.status=="Menunggu"){const n=el("input","","in");n.type="number";n.placeholder="Jumlah dibayar";n.setAttribute("aria-label","Jumlah dibayar");a.append(n,tbl(["Setujui",()=>{if(+n.value>0){p.bayar=+n.value;p.status="Dikonfirmasi";ubahP()}else n.focus()}]))}
else if(p.status!="Batal")a.append(tbl(["Struk",()=>struk(p),"in"]),tbl(["Surat Perjanjian",()=>surat(p),"in"]));
if(p.status=="Dikonfirmasi"||p.status=="Jalan"){const f=el("input","","in");f.type="file";f.accept="image/*,application/pdf";f.setAttribute("aria-label","Upload surat bertanda tangan");
f.onchange=()=>{const x=f.files[0];if(!x)return;if(x.size>1e6)return alertKecil(a,"File maksimal 1 MB.");const rd=new FileReader();rd.onload=()=>{p.scan=rd.result;ubahP()};rd.readAsDataURL(x)};a.append(el("span",p.scan?"✓ Surat sudah diupload":"Upload scan surat:"),f)}
if(p.scan)a.append(tbl(["Lihat scan",()=>{const m=p.scan.startsWith("data:image")?new Image():el("iframe");m.src=p.scan;m.className="pindai";buka(tbl(["Tutup",tutup,"in"]),m)},"in"]));
if(p.status=="Dikonfirmasi")a.append(tbl(["Serahkan mobil",()=>{if(!p.scan)return alertKecil(a,"Upload surat perjanjian dulu.");p.status="Jalan";ubahP()}]));
if(p.status=="Jalan"){const l=el("label"," Mobil sudah dikembalikan"),c=el("input");c.type="checkbox";c.onchange=()=>{p.status="Selesai";p.kembali=hariIni(0);ubahP()};l.prepend(c);a.append(l)}
r.append(a);if(p.status!="Batal"){const d=el("div","","alat");[["nik","NIK penyewa"],["alamat","Alamat penyewa"]].forEach(([k,t])=>{const i=el("input","","in");i.placeholder=t;i.setAttribute("aria-label",t);i.value=p[k]||"";i.onchange=()=>{p[k]=i.value.trim();simpan("pesanan",P)};d.append(i)});r.append(d)}}
function alertKecil(a,t){a.append(el("b",t))}
function laporan(){window.gambarLaporan?.()}
function kantor(){const c=$("kantor");if(CFG.alamat)c.querySelector("strong").textContent=CFG.alamat;if(/^https:\/\//.test(CFG.maps||""))c.querySelector("a").href=CFG.maps;["cc","chat","wa"].forEach(i=>$(i).href="https://wa.me/"+WA)}
document.querySelectorAll("[data-t]").forEach(x=>x.onclick=()=>{tab=x.dataset.t;admin()});$("q").oninput=$("fs").onchange=()=>admin();
$("swa").value=CFG.wa||"";$("salamat").value=CFG.alamat||"";$("smaps").value=CFG.maps||"";$("swakil").value=CFG.wakil||"";$("sdenda").value=CFG.denda||"";
$("sset").onclick=()=>{CFG={wa:$("swa").value.replace(/\D/g,""),alamat:$("salamat").value.trim(),maps:$("smaps").value.trim(),wakil:$("swakil").value.trim(),denda:$("sdenda").value};simpan("atur",CFG);WA=CFG.wa||WA;kantor();$("sinfo").textContent="Tersimpan."};
kantor();
/* slide otomatis berhenti selama disentuh/ditunjuk, lanjut 10 detik setelah dilepas */
const ar=$("armada");let jari=false,tetikus=false,sampai=0;
const tunda=()=>sampai=Date.now()+10000;
ar.addEventListener("touchstart",()=>{jari=true;tunda()},{passive:true});
["touchend","touchcancel"].forEach(e=>ar.addEventListener(e,x=>{jari=x.touches.length>0;tunda()},{passive:true}));
["click","input","change","keydown","focusin"].forEach(e=>ar.addEventListener(e,tunda));
ar.addEventListener("pointerenter",e=>{if(e.pointerType=="mouse")tetikus=true});
ar.addEventListener("pointerleave",e=>{if(e.pointerType=="mouse"){tetikus=false;tunda()}});
setInterval(()=>{if(!jari&&!tetikus&&Date.now()>sampai&&!document.querySelector("dialog[open]")&&!document.hidden&&$("lapis").hidden&&!($("cariMobil")&&$("cariMobil").value)&&!$("admin").offsetParent&&!matchMedia("(prefers-reduced-motion: reduce)").matches){arah=1;n++;gambar()}},3500);
function ubah(){simpan("mobil",M);const u=$("unit").value;$("unit").length=1;M.forEach(m=>$("unit").add(new Option(m[0])));if(M.some(m=>m[0]==u))$("unit").value=u;sinkron();if(!list().length)k="Semua";gambar();admin()}
$("tambah").onclick=()=>{const n=$("bn").value.trim(),s=+$("bs").value,h=+$("bh").value;if(!n||s<1||h<1||M.some(m=>m[0]==n))return;M.push([n,$("bk").value,s,h,n.toLowerCase().replace(/[^a-z0-9]+/g,"-")]);$("bn").value=$("bs").value=$("bh").value="";ubah()};
$("cari").onclick=()=>{const p=P.find(p=>p.kode==$("kode").value.trim().toUpperCase()),h=$("hasil");h.textContent="";
if(!p)return h.append(el("p","Kode tidak ditemukan. Periksa kembali kode booking Anda."));
const st=el("ul","","st"),u=["Menunggu","Dikonfirmasi","Jalan","Selesai"];
u.forEach((x,i)=>st.append(el("li",x,i<=u.indexOf(p.status)?"on":"")));
h.append(el("h3",p.kode+(p.status=="Batal"?" · Dibatalkan":"")));if(p.status!="Batal")h.append(st);
[["Pemesan",p.nama],["Mobil",p.unit],["Mulai",tgl(p.mulai)],["Selesai",tgl(p.akhir)],["Perkiraan biaya",rp(p.total)]].forEach(([a,b])=>{const r=el("div","","row");r.append(el("span",a),el("b",b));h.append(r)});
if(p.status!="Batal")h.append(tombolUnduh(p,"foto"),tombolUnduh(p,"pdf"));
const w=el("a","Tanya admin","btn");w.href=`https://wa.me/${WA}?text=${encodeURIComponent((LOK()=="en-GB"?"Hello, I would like to ask about booking ":"Halo, saya ingin menanyakan pesanan ")+p.kode)}`;w.target="_blank";h.append(el("p"),w);
if(p.status=="Menunggu"){const b=el("button","Batalkan pesanan","in");b.style.marginLeft="8px";b.onclick=()=>{if(!b.dataset.yakin){b.dataset.yakin=1;b.textContent="Yakin batalkan?";return}p.status="Batal";simpan("pesanan",P);admin();$("cari").click()};h.append(b)}};
function rute(){const a=location.hash=="#admin";$("admin").hidden=!a;document.querySelector("main").hidden=a;document.querySelector("header").hidden=a;if(a){admin();scrollTo(0,0)}}
$("contoh").onclick=()=>{let p=P.find(p=>p.kode=="MP-CONTOH");if(!p){p={kode:"MP-CONTOH",nama:"Budi Santoso (contoh)",hp:"081200000000",unit:"Innova Reborn",mulai:hariIni(1)+"T08:00",akhir:hariIni(4)+"T08:00",total:2100000,bayar:1000000,status:"Dikonfirmasi"};P.push(p)}Object.assign(p,{nik:"0000000000000000",alamat:"Jl. Contoh No. 1, Malinau",plat:"KU 0000 XX"});ubahP();surat(p)};
addEventListener("hashchange",rute);admin();rute();
//@@
(()=>{
const q=Object.assign(document.createElement("input"),{id:"cariMobil",className:"in",type:"search",placeholder:"Cari mobil atau motor"});
q.setAttribute("aria-label","Cari kendaraan");
const d=Object.assign(document.createElement("div"),{id:"daftar"});
$("kat").before(q);$("ths").after(d);
function hasil(){const t=q.value.toLowerCase().trim(),kini=$("nm").textContent;d.textContent="";
M.forEach((m,i)=>{if(!cocokCari(m,t))return;
const b=document.createElement("button"),s=document.createElement("small");b.type="button";b.textContent=m[0];s.textContent=`${m[1]}, ${m[2]} kursi, Rp ${Number(m[3]).toLocaleString("id-ID")}/hari`;b.append(s);const g=new Image();g.alt="";g.src=m[5]||m[4]+".webp";g.onerror=()=>g.replaceWith(Object.assign(document.createElement("i"),{textContent:m[1]=="Motor"?"Motor":"Mobil"}));b.append(g);
b.onclick=()=>{k="Semua";n=list().indexOf(m);gambar();$("foto").scrollIntoView({behavior:"smooth",block:"center"})};d.append(b)});
if(!d.children.length)d.textContent="Kendaraan tidak ditemukan. Coba kata lain.";
if(t&&d.children.length)k="Semua";
/* kendaraan yang sedang tampil dipertahankan kalau masih cocok */
const i=list().findIndex(m=>m[0]==kini);n=i<0?0:i;gambar()}
q.oninput=hasil;hasil();addEventListener("hashchange",hasil);

const teks=[...document.querySelectorAll(".logo,header .kecil,header h1,header p,main h2,main h3,main p,main li,main summary,main figcaption>*,#tentang .baris>div>div:first-child,footer p")].filter(e=>!e.closest("#pesan,#admin,#hasil,#err,.bawah"));
let simpanan={};try{simpanan=JSON.parse(localStorage.getItem("teks"))||{}}catch(e){}
teks.forEach((e,i)=>{if(simpanan[i]!=null)e.innerHTML=simpanan[i]});
/* mode ubah teks: tiap potongan tulisan di semua halaman bisa diedit; disimpan berdasarkan tulisan aslinya */
function ubahTeks(){location.hash="atas";
const AKAR=".bar,main,header,footer,#wa,#lapis",LEWAT="#admin,.surat,#bhs,#barTeks,#hasil,#err,#lokasiInfo,#daftar,#kat,#ths,#jn,#nm,#hg,select,textarea,script,style,svg,.ed";
const draf={},pasangan=new Map();
const bar=document.createElement("div");bar.id="barTeks";
const gaya=document.createElement("style");gaya.textContent=".ed{outline:1px dashed #d99a00;outline-offset:1px;cursor:text;min-width:8px}#barTeks{z-index:997;flex-wrap:wrap;justify-content:center}";
function bungkus(){document.querySelectorAll("details:not([open]):not(#produk)").forEach(x=>x.open=true);
document.querySelectorAll(AKAR).forEach(r=>{const w=document.createTreeWalker(r,4),l=[];let t;while(t=w.nextNode())if(/[\p{L}\p{N}]/u.test(t.nodeValue)&&!t.parentElement.closest(LEWAT))l.push(t);
l.forEach(t=>{const k="k:"+(window.asliTeks&&window.asliTeks(t)||t.nodeValue).trim(),x=document.createElement("span");x.className="ed";x.contentEditable="true";x.dataset.k=k;
x.textContent=k in draf?draf[k]:t.nodeValue;pasangan.set(x,[t,t.nodeValue]);t.replaceWith(x)})})}
const ketik=e=>{const x=e.target.closest&&e.target.closest(".ed");if(x)draf[x.dataset.k]=x.textContent};
/* klik pada tulisan tidak menjalankan tombol atau tautan di bawahnya */
const tahan=e=>{const x=e.target.closest(".ed")||e.target.closest("a,button,label,summary");if(x&&(x.matches(".ed")||x.querySelector(".ed"))){e.preventDefault();e.stopImmediatePropagation()}};
/* spasi dan Enter di dalam tombol tetap mengetik, bukan menekan tombol */
const tombol=e=>{if(!e.target.closest||!e.target.closest(".ed"))return;if(e.key==" "){e.preventDefault();document.execCommand("insertText",false," ")}else if(e.key=="Enter")e.preventDefault()};
const pantau=new MutationObserver(bungkus);
const tutup=()=>{pantau.disconnect();removeEventListener("click",tahan,true);removeEventListener("input",ketik,true);removeEventListener("keydown",tombol,true);removeEventListener("keyup",lepas,true);
pasangan.forEach(([t,v],x)=>{t.nodeValue=v;if(x.isConnected)x.replaceWith(t)});bar.remove();gaya.remove();dispatchEvent(new HashChangeEvent("hashchange"))};
const lepas=e=>{if(e.key==" "&&e.target.closest&&e.target.closest(".ed"))e.preventDefault()};
const pilih=document.createElement("select");pilih.className="in";pilih.setAttribute("aria-label","Halaman yang diubah");
pilih.add(new Option("Beranda","#atas"));document.querySelectorAll('#menu>a[href^="#"]').forEach(a=>pilih.add(new Option(a.textContent,a.getAttribute("href"))));
pilih.onchange=()=>{location.hash=pilih.value};bar.append(pilih);
const menu=document.createElement("button");menu.type="button";menu.className="btn";menu.textContent="Menu Produk";menu.onclick=e=>{e.stopPropagation();const d=document.getElementById("produk");d.open=!d.open};bar.append(menu);
/* setelah disimpan tetap di mode edit; keluar lewat tombol Selesai */
const tmbS=document.createElement("button"),tmbK=document.createElement("button");let tersimpan="{}",timer;
tmbS.type=tmbK.type="button";tmbS.className=tmbK.className="btn";tmbS.textContent="Simpan teks";tmbK.textContent="Selesai";
tmbS.onclick=()=>{for(const k in draf){if(draf[k].trim()==k.slice(2))delete simpanan[k];else if(draf[k].trim())simpanan[k]=draf[k].trim()}
try{localStorage.setItem("teks",JSON.stringify(simpanan));tersimpan=JSON.stringify(draf);tmbS.textContent="✓ Tersimpan"}catch(x){tmbS.textContent="Gagal menyimpan"}
clearTimeout(timer);timer=setTimeout(()=>tmbS.textContent="Simpan teks",2000)};
tmbK.onclick=()=>{if(JSON.stringify(draf)!=tersimpan&&!tmbK.dataset.yakin){tmbK.dataset.yakin=1;tmbK.textContent="Belum disimpan, tetap keluar?";return}tutup();location.hash="admin"};
addEventListener("input",()=>{delete tmbK.dataset.yakin;tmbK.textContent="Selesai"},{capture:true});
bar.append(tmbS,tmbK);
document.head.append(gaya);document.body.append(bar);
addEventListener("click",tahan,true);addEventListener("input",ketik,true);addEventListener("keydown",tombol,true);addEventListener("keyup",lepas,true);
/* tunggu halaman beranda selesai tampil */
setTimeout(()=>{if(!bar.isConnected)return;bungkus();pantau.observe(document.body,{subtree:true,childList:true})},100)}

const set=document.querySelector('[data-p="set"]'),c=document.createElement("div");c.className="c blk";
c.innerHTML='<h3>Teks dan nama mobil</h3><p><button type="button" class="btn" id="tmbTeks">Ubah teks halaman</button></p>';
M.forEach(m=>{const r=document.createElement("div");r.className="alat";
const f=[0,1,2].map(j=>{const x=document.createElement("input");x.className="in";x.value=m[j];x.setAttribute("aria-label",["Nama kendaraan","Kategori","Jumlah kursi"][j]);r.append(x);return x});
const b=document.createElement("button");b.type="button";b.className="btn";b.textContent="Simpan mobil";
b.onclick=()=>{const [a,t,s]=f.map(x=>x.value.trim());if(!a||!t||!(+s>0)||M.some(o=>o!==m&&o[0]==a)){b.textContent="Cek nama, kategori, kursi";return}
P.forEach(p=>{if(p.unit==m[0])p.unit=a});m[0]=a;m[1]=t;m[2]=+s;simpan("mobil",M);simpan("pesanan",P);location.reload()};
r.append(b);c.append(r)});
set.append(c);$("tmbTeks").onclick=ubahTeks;
})();
//@@
function kosongKah(m){const d=new Date(),kini=new Date(d-d.getTimezoneOffset()*6e4).toISOString().slice(0,16);
let a=$("mulai").value,b=$("akhir").value;if(!a||!b||b<=a)a=b=kini;
return sisaUnit(m[0],a,b)>0}
function rincian(unit,mulai,akhir,jenis,jemput){const m=M.find(x=>x[0]==unit);if(!m||!mulai||!akhir||akhir<=mulai)return null;
const hari=Math.ceil((new Date(akhir)-new Date(mulai))/864e5),sopirYa=jenis=="Dengan sopir",sewa=hari*m[3],sopir=sopirYa?hari*(+CFG.sopir||0):0,antar=sopirYa&&jemput?+CFG.antar||0:0,total=sewa+sopir+antar,dp=Math.min(total,dpUntuk(unit));
return{hari,sopirYa,sewa,sopir,antar,total,dp}}
(()=>{
const R=n=>"Rp "+Number(n).toLocaleString("id-ID"),buat=(t,a={})=>Object.assign(document.createElement(t),a),stat=p=>!(p.bayar>0)?"Belum bayar":p.bayar<p.total?"DP":"Lunas";
const tgl2=buat("div",{className:"alat",id:"tglArmada"});["mulai","akhir"].forEach(id=>{const l=buat("label",{textContent:id=="mulai"?"Tanggal mulai ":"Tanggal selesai "}),x=buat("input",{type:"datetime-local",className:"in",id:"c_"+id});l.append(x);tgl2.append(l);
x.onchange=()=>{$(id).value=x.value;$(id).dispatchEvent(new Event("change",{bubbles:true}))}});$("cariMobil").before(tgl2);
const saring=()=>{document.querySelectorAll("#daftar button").forEach(b=>{const m=M.find(m=>b.firstChild.textContent==m[0]);if(!m)return;const ok=kosongKah(m);let t=b.querySelector("em");if(!t){t=buat("em");t.style.cssText="display:block;font-style:normal;font-weight:700";b.append(t)}
t.textContent=ok?"● Tersedia":"● Sedang disewa";t.style.color=ok?"#2fa866":"#e0574f"});
$("kosong").textContent=`Armada: ${M.length} kendaraan, ${M.filter(kosongKah).length} tersedia.`};
$("daftar").after(buat("p",{id:"kosong"}));new MutationObserver(saring).observe($("daftar"),{childList:true});

const box=buat("div",{className:"c"});box.style.gridColumn="1/-1";box.setAttribute("aria-live","polite");$("isian").lastElementChild.before(box);
function tampil(){["mulai","akhir"].forEach(i=>$("c_"+i).value=$(i).value);saring();
const r=rincian($("unit").value,$("mulai").value,$("akhir").value,$("f").elements.jenis.value,$("jemput").value.trim());box.textContent="";
if(!$("f").elements.jenis.value){box.textContent="Pilih dengan sopir atau tanpa sopir untuk melihat rincian biaya.";return}
if(!r){box.textContent="Pilih mobil dan tanggal untuk melihat rincian biaya.";return}
const baris=[["Lama sewa",r.hari+" hari"],["Sewa mobil",R(r.sewa)]];
if(r.sopirYa)baris.push(["Sopir",r.sopir?R(r.sopir):"Dikonfirmasi admin"],["Antar jemput",r.antar?R(r.antar):"Dikonfirmasi admin"]);
baris.push(["Perkiraan total",R(r.total)],["Uang muka",R(r.dp)]);
baris.forEach(([a,b])=>{const d=buat("div",{className:"row"});d.append(buat("span",{textContent:a}),buat("b",{textContent:b}));box.append(d)})}
["input","change","click"].forEach(e=>document.addEventListener(e,()=>setTimeout(tampil)));tampil();

const up=buat("div",{className:"c blk"});up.innerHTML='<h3>Pembayaran dan berkas</h3><p>Contoh: berkas hanya tersimpan di perangkat ini, belum terkirim ke admin. Jangan pakai KTP atau SIM asli.</p><input class="in wide" id="ukode" placeholder="Kode booking" aria-label="Kode booking"><p id="uinfo" role="status"></p>';
const cari=()=>P.find(p=>p.kode==$("ukode").value.trim().toUpperCase());
[["bukti","Bukti transfer"],["ktp","Foto KTP (lepas kunci)"],["sim","Foto SIM (lepas kunci)"]].forEach(([k,n])=>{const l=buat("label",{textContent:n+" "}),f=buat("input",{type:"file",accept:"image/*",className:"in wide"});l.append(f);up.append(l);
f.onchange=async()=>{const p=cari(),info=$("uinfo");if(!p){info.textContent="Isi kode booking yang benar dulu.";f.value="";return}
try{const g=await createImageBitmap(f.files[0]),s=Math.min(1,900/Math.max(g.width,g.height)),c=buat("canvas",{width:g.width*s,height:g.height*s});c.getContext("2d").drawImage(g,0,0,c.width,c.height);
p.berkas={...p.berkas,[k]:c.toDataURL("image/jpeg",.7)};localStorage.setItem("pesanan",JSON.stringify(P));info.textContent=n+" tersimpan. Status pembayaran: "+stat(p);admin()}catch(e){info.textContent="Gagal menyimpan. Coba foto lain."}}});
$("cek").append(up);$("ukode").onchange=()=>{const p=cari();$("uinfo").textContent=p?"Status pembayaran: "+stat(p):"Kode tidak ditemukan."};

const lama=kartu;kartu=p=>{const r=lama(p),a=buat("div",{className:"alat"}),n=buat("input",{type:"number",min:0,className:"in",value:p.bayar||""});n.setAttribute("aria-label","Total sudah dibayar");
a.append(buat("b",{textContent:"Pembayaran: "+stat(p)}),n,buat("button",{type:"button",className:"in",textContent:"Catat bayar",onclick:()=>{p.bayar=Math.max(0,+n.value||0);ubahP()}}));
Object.entries(p.berkas||{}).forEach(([k,src])=>a.append(buat("button",{type:"button",className:"in",textContent:"Lihat "+k.toUpperCase(),onclick:()=>buka(tbl(["Tutup",tutup,"in"]),buat("img",{src,alt:k,className:"pindai"}))})));r.append(a);return r};

const set=document.querySelector('[data-p="set"]'),c=buat("div",{className:"c blk"});c.append(buat("h3",{textContent:"Biaya tambahan dan notifikasi"}));
[["sopir","Biaya sopir per hari (Rp)"],["antar","Biaya antar jemput (Rp)"],["dpMobil","Uang muka roda empat (Rp), kosong = 150000"],["dpMotor","Uang muka roda dua (Rp), kosong = 50000"]].forEach(([k,n])=>{const l=buat("label",{textContent:n}),x=buat("input",{type:"number",min:0,className:"in wide",value:CFG[k]||""});l.append(x);c.append(l);x.onchange=()=>{CFG[k]=x.value;simpan("atur",CFG);tampil()}});
c.append(buat("button",{type:"button",className:"btn",textContent:"Aktifkan notifikasi",onclick:e=>{if(!window.Notification){e.target.textContent="Browser ini tidak mendukung";return}Notification.requestPermission().then(h=>e.target.textContent=h=="granted"?"Notifikasi aktif":"Notifikasi ditolak")}}));set.append(c);
const lb=buat("label",{textContent:"Cara bayar (misalnya bank, nomor rekening, atas nama, atau tunai)"}),cb=buat("textarea",{className:"in wide",rows:3,value:CFG.bayar||""});lb.append(cb);c.lastElementChild.before(lb);
/* tampil di bawah Persyaratan Sewa; baris yang kosong tidak ditampilkan */
const biaya=buat("div",{className:"c"});biaya.style.marginTop="16px";$("syarat").append(biaya);
const tampilBiaya=()=>{const l=[["Uang muka mobil","Rp "+(+CFG.dpMobil||150000).toLocaleString("id-ID")],["Uang muka motor","Rp "+(+CFG.dpMotor||50000).toLocaleString("id-ID")],["Biaya sopir per hari",+CFG.sopir?"Rp "+Number(CFG.sopir).toLocaleString("id-ID"):""],["Biaya antar jemput",+CFG.antar?"Rp "+Number(CFG.antar).toLocaleString("id-ID"):""],["Cara bayar",CFG.bayar||""]].filter(x=>x[1]);biaya.hidden=!l.length;
biaya.replaceChildren(buat("h3",{textContent:"Biaya dan pembayaran"}),...l.map(([a,b])=>{const p=buat("p");p.style.cssText="display:flex;justify-content:space-between;gap:12px;white-space:pre-line;text-align:right";p.append(buat("b",{textContent:a}),buat("span",{textContent:b}));return p}))};tampilBiaya();
cb.onchange=()=>{CFG.bayar=cb.value.trim();simpan("atur",CFG);tampilBiaya()};
c.addEventListener("change",tampilBiaya);
$("sset").addEventListener("click",()=>{["sopir","antar","dpMobil","dpMotor"].forEach((k,i)=>CFG[k]=c.querySelectorAll("input")[i].value);CFG.bayar=cb.value.trim();tampilBiaya();simpan("atur",CFG)});
addEventListener("storage",e=>{if(e.key!="pesanan")return;const n=P.length;P=baca("pesanan",[]);admin();if(P.length>n){document.title="Pesanan baru! Malinau Prestige";try{new Notification("Pesanan baru masuk",{body:P.at(-1).kode})}catch(x){}}});
admin();
})();
//@@
(()=>{const i=$("ukode"),box=i.parentElement;box.id="unggah";box.hidden=true;i.hidden=true;
box.querySelector("p").textContent="Berkas dikirim ke admin.";
function cek(){const p=P.find(p=>p.kode==$("kode").value.trim().toUpperCase());box.hidden=!p;if(!p)return;
i.value=p.kode;i.onchange();
box.querySelectorAll("label").forEach((l,n)=>l.hidden=n>0&&p.jenis!="Lepas kunci")}
$("cari").addEventListener("click",cek);$("kode").addEventListener("input",()=>box.hidden=true);
$("kode").addEventListener("keydown",e=>{if(e.key=="Enter")setTimeout(cek)})})();
//@@
(()=>{const sek=$("cek");
const balik=Object.assign(document.createElement("a"),{href:"#beranda",textContent:"‹ Kembali ke beranda",className:"tl",hidden:true});balik.style.cssText="display:none";sek.prepend(balik);
function lihat(){const c=location.hash=="#cek",adm=location.hash=="#admin";
[...document.querySelector("main").children].forEach(x=>{if(x!=sek&&x.tagName=="SECTION")x.hidden=c});sek.hidden=!c;
if(!adm)document.querySelector("header").hidden=c;
if(c)scrollTo(0,0);else if(!adm&&location.hash.length>1){const t=document.getElementById(location.hash.slice(1));t&&t.scrollIntoView()}}
addEventListener("hashchange",lihat);lihat();
})();
//@@
(()=>{const asli=gambar,st=document.createElement("b");st.style.display="block";$("hg").after(st);
gambar=()=>{asli();st.parentNode.querySelector(".kosong-kapan")?.remove();const ok=kosongKah(list()[n]),x=$("pilih");st.textContent=ok?"● Tersedia":"● Sedang disewa";st.style.color=ok?"#2fa866":"#e0574f";
const nanti=sewaNanti(list()[n]),bisa=ok||nanti;if(nanti){const s=el("small",teksKosong(list()[n]),"kosong-kapan");st.after(s)}
x.textContent=ok?"Pesan Unit Ini":nanti?"Pesan jadwal lain":"Tidak tersedia di tanggal ini";x.style.opacity=bisa?1:.45;x.style.pointerEvents=bisa?"":"none";x.setAttribute("aria-disabled",!bisa);x.tabIndex=bisa?0:-1};
const segar=()=>{gambar();$("cariMobil").dispatchEvent(new Event("input"))};
["mulai","akhir"].forEach(i=>$(i).addEventListener("change",segar));addEventListener("hashchange",segar);addEventListener("storage",segar);segar()})();
//@@
(()=>{const adm=$("admin"),q=s=>adm.querySelector(s),buat=(t,x)=>Object.assign(document.createElement(t),x);
const info={dash:["Beranda","Ringkasan pesanan dan omset."],order:["Pesanan","Setujui pesanan, catat pembayaran, lihat berkas."],kal:["Jadwal Mobil","Lihat mobil mana yang terpakai."],lap:["Laporan","Omset menurut tanggal, mobil atau motor."],arm:["Mobil","Ubah harga, foto, nama, atau tambah mobil."],set:["Pengaturan","Ketuk salah satu bagian untuk membukanya."]};
for(const [k,[n,p]] of Object.entries(info)){q(`[data-t=${k}]`).textContent=n;const h=q(`[data-p=${k}] h2`);if(h){h.textContent=n;h.after(buat("p",{className:"petunjuk",textContent:p}))}}
const lipat=(judul,isi,induk,buka)=>{const d=buat("details",{className:"lipat",open:!!buka});d.append(buat("summary",{textContent:judul}),isi);induk.append(d)};
const set=q('[data-p=set]'),kontak=$("swa").closest(".c"),teks=$("tmbTeks").closest(".c"),biaya=[...set.querySelectorAll(".c")].find(c=>c.querySelector("h3")?.textContent.startsWith("Biaya"));
const nama=buat("div",{className:"c"});nama.append(...teks.querySelectorAll(".alat"));
const notif=buat("div",{className:"c"});notif.append([...biaya.querySelectorAll("button")].pop());
lipat("Nomor WhatsApp, alamat, dan denda",kontak,set,true);lipat("Biaya sopir, antar jemput, dan uang muka",biaya,set);lipat("Ubah tulisan di halaman depan",teks,set);lipat("Notifikasi pesanan baru",notif,set);
lipat("Ubah nama, kategori, dan kursi mobil",nama,q('[data-p=arm]'));
const surat=$("contoh");if(surat)q('[data-p=order]').append(surat);
const mode=()=>document.body.classList.toggle("diadmin",location.hash=="#admin");addEventListener("hashchange",mode);mode()})();
//@@
(()=>{const buat=(t,x)=>Object.assign(document.createElement(t),x);
const dg=buat("dialog",{id:"besar"}),foto=buat("div"),ket=buat("p"),x=buat("button",{type:"button",className:"btn",textContent:"Tutup",onclick:()=>dg.close()});
dg.append(foto,ket,x);dg.onclick=e=>{if(e.target==dg)dg.close()};document.body.append(dg);
document.querySelectorAll(".gal figure").forEach(f=>{f.tabIndex=0;f.setAttribute("role","button");
const buka2=()=>{if(f.querySelector("[contenteditable]"))return;foto.style.backgroundImage=f.style.backgroundImage;ket.textContent=[...f.querySelectorAll("figcaption>*")].map(e=>e.textContent).join(", ");dg.showModal()};
f.onclick=buka2;f.onkeydown=e=>{if(e.key=="Enter")buka2()}});

const lokal=t=>new Date(t-new Date(t).getTimezoneOffset()*6e4).toISOString().slice(0,16);
const c=buat("div",{className:"c blk",id:"sedia"}),baris=buat("div",{className:"alat"}),ul=buat("div");
const [a,b]=[["Dari",Date.now()],["Sampai",Date.now()+864e5]].map(([n,t])=>{const l=buat("label",{textContent:n+" "}),i=buat("input",{type:"datetime-local",className:"in",value:lokal(t)});l.append(i);baris.append(l);i.onchange=isi;return i});
const jumlah=buat("p");c.append(buat("h3",{textContent:"Mobil tersedia"}),baris,jumlah,ul,buat("button",{type:"button",className:"btn",textContent:"Lihat jadwal 14 hari",onclick:()=>document.querySelector("[data-t=kal]").click()}));
function tabel(judul,kepala,baris,kosong){const h=buat("h3",{textContent:judul}),w=buat("div",{className:"gulir"}),t=buat("table");
const tr=(sel,tag)=>{const r=buat("tr");sel.forEach(v=>r.append(buat(tag,{textContent:v})));t.append(r)};tr(kepala,"th");baris.forEach(x=>tr(x,"td"));
if(!baris.length){tr([kosong],"td");t.rows[1].cells[0].colSpan=kepala.length}w.append(t);ul.append(h,w)}
function isi(){ul.textContent="";if(!a.value||b.value<=a.value){jumlah.textContent="Tanggal sampai harus setelah tanggal dari.";return}
let n=0,total=0;const ada=[],pakai=[],tg=v=>new Date(v).toLocaleString("id-ID",{day:"numeric",month:"short",hour:"2-digit",minute:"2-digit"});
M.filter(m=>sesuaiTab(m[0])).forEach(m=>{const sisa=Math.max(0,sisaUnit(m[0],a.value,b.value)),jml=jumlahUnit(m);n+=sisa;total+=jml;
if(sisa)ada.push([m[0],`${m[1]}, ${m[2]} kursi`,"Rp "+Number(m[3]).toLocaleString("id-ID"),`${sisa} dari ${jml}`]);
dipakai(m[0],a.value,b.value).forEach(p=>pakai.push([m[0],p.nama||p.kode,tg(p.m0||p.mulai),tg(p.a0||p.akhir)]))});
jumlah.textContent=`Total ${total} unit, ${n} kosong.`;
tabel("Tersedia",["Mobil","Jenis","Harga/hari","Unit kosong"],ada,"Tidak ada unit kosong.");
tabel("Sedang disewa",["Mobil","Penyewa","Mulai","Selesai"],pakai,"Tidak ada yang dipakai.")}
const dash=document.querySelector("[data-p=dash]");(dash.querySelector(".petunjuk")||dash.firstElementChild).after(c);
document.querySelector("[data-t=dash]").addEventListener("click",isi);addEventListener("hashchange",isi);addEventListener("storage",isi);isi()})();
//@@
(()=>{const d=document.createElement("div");d.className="c blk";d.innerHTML="<h3>Jumlah unit tiap mobil</h3>";
const t=document.createElement("table");t.id="unitTabel";t.innerHTML="<tr><th>Mobil</th><th>Jumlah unit</th></tr>";d.append(t);
M.forEach(m=>{const r=t.insertRow(),x=document.createElement("input"),w=document.createElement("div");r.insertCell().textContent=m[0];x.type="number";x.min=1;x.value=jumlahUnit(m);x.setAttribute("aria-label","Jumlah unit "+m[0]);
const ubah=v=>{if(!isNaN(m[8]))m[8]="";m[9]=Math.max(1,Math.floor(+v)||1);x.value=m[9];simpan("mobil",M);gambar();$("cariMobil").dispatchEvent(new Event("input"));admin()};x.onchange=()=>ubah(x.value);
const tmb=(isi,n,label)=>{const b=document.createElement("button");b.type="button";b.textContent=isi;b.setAttribute("aria-label",label+" unit "+m[0]);b.onclick=()=>ubah(+x.value+n);return b};
w.append(tmb("−",-1,"Kurangi"),x,tmb("+",1,"Tambah"));r.insertCell().append(w)});
$("kelola").before(d)})();
//@@
(()=>{const c=$("sedia"),isiTab=c.children[3],buat=(t,x)=>Object.assign(document.createElement(t),x);
const panel=buat("div");panel.dataset.p="cek";panel.hidden=true;panel.append(buat("h2",{textContent:"Cek Mobil"}),buat("p",{className:"petunjuk",textContent:"Lihat mobil yang kosong dan yang sedang disewa."}),c);
document.querySelector("#admin .isiadm").append(panel);c.querySelector("h3").remove();
const tmb=buat("button",{type:"button",textContent:"Cek Mobil"});tmb.dataset.t="cek";tmb.onclick=()=>{tab="cek";admin();isiTab.dispatchEvent(new Event("segar"));document.querySelector("#sedia input").onchange()};
document.querySelector("#admin [data-t=order]").before(tmb);
let lihat=0;const bar=buat("div",{className:"pilih2"}),cari=buat("input",{type:"search",className:"in wide",placeholder:"Cari kendaraan atau nama penyewa"});cari.setAttribute("aria-label","Cari kendaraan atau penyewa");
const tombol=["Tersedia","Sedang disewa"].map((n,i)=>{const b=buat("button",{type:"button",textContent:n,onclick:()=>{lihat=i;saring()}});bar.append(b);return b});
isiTab.before(bar,cari);cari.oninput=saring;
function saring(){const q=cari.value.toLowerCase();tombol.forEach((b,i)=>b.className=i==lihat?"on":"");
isiTab.querySelectorAll(".gulir").forEach((g,i)=>{g.hidden=i!=lihat;g.querySelectorAll("tr").forEach((r,j)=>{if(j)r.hidden=!r.textContent.toLowerCase().includes(q)})})}
new MutationObserver(saring).observe(isiTab,{childList:true});
c.lastElementChild.onclick=()=>{tab="kal";admin()};
const reset=buat("button",{type:"button",className:"in am-reset",textContent:"↺ Reset",onclick:()=>{const [dari,sampai]=c.querySelectorAll('input[type="datetime-local"]'),kini=Date.now(),lokal=t=>new Date(t-new Date(t).getTimezoneOffset()*6e4).toISOString().slice(0,16);
dari.value=lokal(kini);sampai.value=lokal(kini+864e5);cari.value="";lihat=0;dari.onchange();saring()}});
c.querySelector(".alat").append(reset);saring()})();
//@@
(()=>{
const bersih=v=>String(v).replace(/\D/g,""),titik=v=>bersih(v).replace(/\B(?=(\d{3})+(?!\d))/g,"."),asli=Object.getOwnPropertyDescriptor(HTMLInputElement.prototype,"value");
function uang(x){const ket=(x.placeholder+x.id+x.getAttribute("aria-label")+(x.closest("label")?.textContent||"")).toLowerCase();
if(x.closest("#unitTabel")||/%|kursi|unit|^bs/.test(ket)||x.id=="bs")return;
const v=asli.get.call(x);x.type="text";x.inputMode="numeric";
Object.defineProperty(x,"value",{get:()=>bersih(asli.get.call(x)),set:n=>asli.set.call(x,titik(n))});
asli.set.call(x,titik(v));x.addEventListener("input",()=>asli.set.call(x,titik(asli.get.call(x))),true)}
const semua=()=>document.querySelectorAll("input[type=number]").forEach(uang);
new MutationObserver(semua).observe(document.body,{childList:true,subtree:true});semua();

const buat=(t,x)=>Object.assign(document.createElement(t),x),qa=s=>[...document.querySelectorAll(s)];
const gal=document.querySelector(".gal"),antar=document.querySelector("#antar .g"),faq=$("faq"),[lepas,sopir]=qa("#syarat .cek");
const awal={wisata:qa(".gal figure").map(f=>[f.querySelector("b").textContent,f.querySelector("span").textContent,f.style.backgroundImage]),
antar:qa("#antar .c").map(c=>[c.querySelector("h3").textContent,c.querySelector("p").textContent]),
faq:qa("#faq details").map(d=>[d.querySelector("summary").textContent,d.querySelector("p").textContent]),
lepas:[...lepas.children].map(l=>[l.textContent]),sopir:[...sopir.children].map(l=>[l.textContent])};
awal.testimoni=[];let D=baca("isi",{});D={...awal,...D};
/* pertanyaan tambahan dimasukkan sekali; setelah admin menyimpan, yang dihapus tidak muncul lagi */
if(!D.faqTambah){["Bagaimana aturan BBM?","Berapa denda kalau terlambat mengembalikan?","Bagaimana kalau pesanan dibatalkan?","Jaminan apa yang diminta?","Apakah boleh dibawa ke luar kota?"].forEach(q=>{if(!D.faq.some(x=>x[0]==q))D.faq=[...D.faq,[q,"Silakan tanyakan ke admin lewat WhatsApp."]]});D.faqTambah=1}
const testi=buat("section",{className:"w",id:"testimoni"}),kisiT=buat("div",{className:"g"});const kepalaT=buat("div",{className:"tkep"}),judulT=buat("div"),mobilT=buat("img",{src:"/assets/testimoni-mobil.webp",alt:"Armada Malinau Prestige"});
judulT.append(buat("h2",{textContent:"Testimoni Pelanggan"}),buat("p",{textContent:"Terima kasih atas kepercayaan Anda menggunakan layanan rental mobil kami."}));kepalaT.append(judulT,mobilT);testi.append(kepalaT,kisiT);faq.before(testi);
const bintang=n=>{n=Math.min(5,Math.max(0,parseInt(n)||0));const s=buat("span",{className:"bintang"});for(let x=1;x<=5;x++)s.append(buat("i",{className:x<=n?"on":""}));s.setAttribute("role","img");s.setAttribute("aria-label",n+" dari 5 bintang");s.hidden=!n;return s};
document.head.append(buat("link",{rel:"stylesheet",href:"https://fonts.googleapis.com/css2?family=Caveat:wght@700&display=swap"}));
document.head.append(buat("style",{textContent:".saringjenis.alat{display:grid;grid-template-columns:repeat(3,1fr);gap:6px;margin-block:8px 0}.saringjenis.alat>button{width:100%;min-width:0;min-height:42px;padding:8px 4px;margin:0;border-radius:40px;text-align:center}#terimaKasih{border:0;border-radius:22px;padding:28px 24px;width:min(380px,90vw);box-sizing:border-box;text-align:center;background:#fff;color:#0d2250;border-top:6px solid #ffb400;box-shadow:0 20px 60px #0006;overflow-wrap:anywhere}#terimaKasih::backdrop{background:#07182cb3}#terimaKasih .centang{width:64px;height:64px;margin:0 auto 12px;border-radius:50%;background:#0d3b7a;color:#fff;display:grid;place-items:center;font-size:2rem}#terimaKasih h3{margin:0 0 8px;color:#0d2250}#terimaKasih p{margin:0 0 14px}#terimaKasih .bintang{justify-content:center;margin-bottom:18px}#terimaKasih .btn{width:100%;background:#0d3b7a}"}));
document.head.append(buat("style",{textContent:"\ninput.carikendaraan{border-radius:40px;padding-left:46px;min-height:50px;background:var(--bg) url(\"data:image/svg+xml,%3Csvg%20xmlns%3D%27http%3A//www.w3.org/2000/svg%27%20viewBox%3D%270%200%2024%2024%27%20fill%3D%27%238a97ab%27%3E%3Cpath%20d%3D%27M10%203a7%207%200%20105.6%2011.2l5%205.1%201.700-1.700-5.100-5A7%207%200%200010%203zm0%202.400a4.600%204.600%200%20110%209.200%204.600%204.600%200%20010-9.200z%27/%3E%3C/svg%3E\") 16px center/20px no-repeat;margin:4px 0 10px}\n.saringjenis.alat{gap:4px;padding:5px;background:var(--bg);border:1px solid var(--ln);border-radius:40px}\n.saringjenis.alat>button{display:flex;align-items:center;justify-content:center;gap:6px;border:0;background:transparent;color:var(--mu);font-weight:700;font-size:.83rem;gap:4px;padding:8px 2px;cursor:pointer}\n.saringjenis.alat>button.btn{background:linear-gradient(135deg,#0b72c9,#0d3b7a);color:#fff;box-shadow:0 4px 12px #0b72c966}\n.saringjenis button::before{content:\"\";width:18px;height:18px;flex:none;background:currentColor}\n.saringjenis [data-j=Semua]::before{-webkit-mask:url(\"data:image/svg+xml,%3Csvg%20xmlns%3D%27http%3A//www.w3.org/2000/svg%27%20viewBox%3D%270%200%2024%2024%27%20fill%3D%27black%27%3E%3Cpath%20d%3D%27M3%203h8v8H3zM13%203h8v8h-8zM3%2013h8v8H3zM13%2013h8v8h-8z%27/%3E%3C/svg%3E\") center/contain no-repeat;mask:url(\"data:image/svg+xml,%3Csvg%20xmlns%3D%27http%3A//www.w3.org/2000/svg%27%20viewBox%3D%270%200%2024%2024%27%20fill%3D%27black%27%3E%3Cpath%20d%3D%27M3%203h8v8H3zM13%203h8v8h-8zM3%2013h8v8H3zM13%2013h8v8h-8z%27/%3E%3C/svg%3E\") center/contain no-repeat}.saringjenis [data-j=Mobil]::before{-webkit-mask:url(\"data:image/svg+xml,%3Csvg%20xmlns%3D%27http%3A//www.w3.org/2000/svg%27%20viewBox%3D%270%200%2024%2024%27%20fill%3D%27black%27%3E%3Cpath%20d%3D%27M5%2011l1.500-5A2%202%200%20018.400%204.500h7.200A2%202%200%200117.500%206L19%2011a2%202%200%20012%202v5h-2v2h-3v-2H8v2H5v-2H3v-5a2%202%200%20012-2zm2.200%200h9.600l-1.200-4.500H8.400zM7%2016a1.500%201.500%200%20100-3%201.500%201.500%200%20000%203zm10%200a1.500%201.500%200%20100-3%201.500%201.500%200%20000%203z%27/%3E%3C/svg%3E\") center/contain no-repeat;mask:url(\"data:image/svg+xml,%3Csvg%20xmlns%3D%27http%3A//www.w3.org/2000/svg%27%20viewBox%3D%270%200%2024%2024%27%20fill%3D%27black%27%3E%3Cpath%20d%3D%27M5%2011l1.500-5A2%202%200%20018.400%204.500h7.200A2%202%200%200117.500%206L19%2011a2%202%200%20012%202v5h-2v2h-3v-2H8v2H5v-2H3v-5a2%202%200%20012-2zm2.200%200h9.600l-1.200-4.500H8.400zM7%2016a1.500%201.500%200%20100-3%201.500%201.500%200%20000%203zm10%200a1.500%201.500%200%20100-3%201.500%201.500%200%20000%203z%27/%3E%3C/svg%3E\") center/contain no-repeat}.saringjenis [data-j=Motor]::before{-webkit-mask:url(\"data:image/svg+xml,%3Csvg%20xmlns%3D%27http%3A//www.w3.org/2000/svg%27%20viewBox%3D%270%200%2024%2024%27%20fill%3D%27black%27%3E%3Cpath%20d%3D%27M5%2012a4%204%200%20100%208%204%204%200%20000-8zm0%206a2%202%200%20110-4%202%202%200%20010%204zm14-6a4%204%200%20100%208%204%204%200%20000-8zm0%206a2%202%200%20110-4%202%202%200%20010%204zM13%206h4l2%205-2%201-1.500-3.500L12%2016H9l-1-4%203-2h3l1-2h-2z%27/%3E%3C/svg%3E\") center/contain no-repeat;mask:url(\"data:image/svg+xml,%3Csvg%20xmlns%3D%27http%3A//www.w3.org/2000/svg%27%20viewBox%3D%270%200%2024%2024%27%20fill%3D%27black%27%3E%3Cpath%20d%3D%27M5%2012a4%204%200%20100%208%204%204%200%20000-8zm0%206a2%202%200%20110-4%202%202%200%20010%204zm14-6a4%204%200%20100%208%204%204%200%20000-8zm0%206a2%202%200%20110-4%202%202%200%20010%204zM13%206h4l2%205-2%201-1.500-3.500L12%2016H9l-1-4%203-2h3l1-2h-2z%27/%3E%3C/svg%3E\") center/contain no-repeat}\n.saringjenis button::after{content:attr(data-n);font-size:.72rem;min-width:20px;padding:1px 5px;border-radius:20px;background:#8884}\n#testimoni .ulasan[hidden]{display:none}\n#testimoni .lagi{display:block;margin:0 auto 14px;background:#fff;color:#0d3b7a;border:2px solid #0d3b7a}#testimoni .lagi[hidden]{display:none}\n"}));
/* gaya halaman testimoni ditaruh di sini supaya selalu ikut terpasang bersama app.js */
document.head.append(buat("style",{textContent:"\n/* halaman testimoni */\n#spanduk[hidden]{display:none}\n#testimoni{--card:#fff;--tx:#0d2250;--mu:#34466b;--ln:#cbd6ea;color-scheme:light;color:var(--tx);background:url(\"data:image/svg+xml,%3Csvg%20xmlns%3D%27http%3A//www.w3.org/2000/svg%27%20viewBox%3D%270%200%201200%20100%27%20preserveAspectRatio%3D%27none%27%3E%3Cpath%20fill%3D%27%23ffb400%27%20d%3D%27M0%2025C250%20110%20520%2090%20800%2070S1150%2040%201200%2020V100H0z%27/%3E%3Cpath%20fill%3D%27%230d3b7a%27%20d%3D%27M0%2040C250%20125%20520%20100%20800%2082S1150%2055%201200%2035V100H0z%27/%3E%3C/svg%3E\") bottom/100% 90px no-repeat,#eef5ff;max-width:1200px;padding:16px 16px 100px}\n#testimoni h2,#testimoni h3{font-family:\"Plus Jakarta Sans\",sans-serif;font-weight:800;color:#0d2250}\n#testimoni .tkep{display:grid;grid-template-columns:1fr 1.2fr;gap:16px;align-items:end;padding:24px 16px 8px;border-radius:18px 18px 0 0;background:linear-gradient(90deg,#f4f9fff2 30%,#f4f9ff40 70%,#f4f9ff00),linear-gradient(#eef5ff00 75%,#eef5ff),url(/assets/testimoni-latar.webp) center/cover}\n#testimoni .tkep>div{align-self:center}\n#testimoni .tkep>div::before{content:\"\";display:block;width:86px;height:72px;margin-bottom:10px;background:url(\"data:image/svg+xml,%3Csvg%20xmlns%3D%27http%3A//www.w3.org/2000/svg%27%20viewBox%3D%270%200%2086%2072%27%20%3E%3Cpath%20fill%3D%27%230d3b7a%27%20d%3D%27M6%202h48a6%206%200%20016%206v34a6%206%200%2001-6%206H24L8%2060V48H6a6%206%200%2001-6-6V8a6%206%200%20016-6z%27/%3E%3Cpath%20fill%3D%27%23fff%27%20d%3D%27M30%2011l4%209%2010%201-7.500%206.500%202%2010-8.500-5-8.500%205%202-10L16%2021l10-1z%27/%3E%3Cpath%20fill%3D%27%23ffb400%27%20d%3D%27M48%2034h30a6%206%200%20016%206v16a6%206%200%2001-6%206h-2v9l-11-9H48a6%206%200%2001-6-6V40a6%206%200%20016-6z%27/%3E%3Cg%20fill%3D%27%23fff%27%3E%3Ccircle%20cx%3D%2753%27%20cy%3D%2748%27%20r%3D%273%27/%3E%3Ccircle%20cx%3D%2763%27%20cy%3D%2748%27%20r%3D%273%27/%3E%3Ccircle%20cx%3D%2773%27%20cy%3D%2748%27%20r%3D%273%27/%3E%3C/g%3E%3C/svg%3E\") center/contain no-repeat}\n#testimoni .tkep h2{margin:0 0 8px;font-size:clamp(1.7rem,4vw,2.7rem);line-height:1.15}\n#testimoni .tkep p{margin:0;font-weight:600}#testimoni .tkep p::after{content:\"\";display:block;width:110px;height:4px;border-radius:4px;background:#ffb400;margin-top:12px}\n#testimoni .tkep img{width:100%;height:auto;aspect-ratio:auto;object-fit:contain;margin:0;border-radius:0;display:block}\n#testimoni .g{grid-template-columns:1fr;gap:12px;margin:8px 0 14px}\n#testimoni .ulasan{position:relative;display:grid;grid-template-columns:auto minmax(0,1fr) auto;gap:4px 16px;align-items:start;overflow-wrap:anywhere;background:#f3f7ff;border:4px solid #fff;box-shadow:0 8px 24px #0d22501f;padding:16px 20px}\n#testimoni .ulasan h3{margin:0;font-size:1.25rem}#testimoni .ulasan p{margin:2px 0 0}\n.avatar{position:relative;width:64px;height:64px;border-radius:50%;background:#cfe2fb;font-size:0}\n.avatar::after{content:\"\";position:absolute;inset:14px;background:#0d3b7a;-webkit-mask:url(\"data:image/svg+xml,%3Csvg%20xmlns%3D%27http%3A//www.w3.org/2000/svg%27%20viewBox%3D%270%200%2024%2024%27%20%3E%3Cpath%20d%3D%27M12%2012a5%205%200%20100-10%205%205%200%20000%2010zm0%202c-5%200-9%202.5-9%206v2h18v-2c0-3.5-4-6-9-6z%27/%3E%3C/svg%3E\") center/contain no-repeat;mask:url(\"data:image/svg+xml,%3Csvg%20xmlns%3D%27http%3A//www.w3.org/2000/svg%27%20viewBox%3D%270%200%2024%2024%27%20%3E%3Cpath%20d%3D%27M12%2012a5%205%200%20100-10%205%205%200%20000%2010zm0%202c-5%200-9%202.5-9%206v2h18v-2c0-3.5-4-6-9-6z%27/%3E%3C/svg%3E\") center/contain no-repeat}\n.bintang{display:flex;gap:3px;align-self:center}.bintang[hidden]{display:none}\n.bintang i{width:22px;height:22px;background:url(\"data:image/svg+xml,%3Csvg%20xmlns%3D%27http%3A//www.w3.org/2000/svg%27%20viewBox%3D%270%200%2024%2024%27%20%3E%3Cpath%20fill%3D%27none%27%20stroke%3D%27%23ffb400%27%20stroke-width%3D%271.6%27%20stroke-linejoin%3D%27round%27%20d%3D%27M12%202l2.9%206.3%206.9.8-5.1%204.7%201.4%206.8L12%2017.2l-6.1%203.4%201.4-6.8L2.2%209.1l6.9-.8z%27/%3E%3C/svg%3E\") center/contain no-repeat}.bintang i.on{background-image:url(\"data:image/svg+xml,%3Csvg%20xmlns%3D%27http%3A//www.w3.org/2000/svg%27%20viewBox%3D%270%200%2024%2024%27%20%3E%3Cpath%20fill%3D%27%23ffb400%27%20stroke%3D%27%23ffb400%27%20stroke-width%3D%271.5%27%20stroke-linejoin%3D%27round%27%20d%3D%27M12%202l2.9%206.3%206.9.8-5.1%204.7%201.4%206.8L12%2017.2l-6.1%203.4%201.4-6.8L2.2%209.1l6.9-.8z%27/%3E%3C/svg%3E\")}\n.fototesti{display:block;width:100%;max-width:320px;height:auto;border-radius:12px;margin:12px 0}\n#testimoni .fototesti{aspect-ratio:auto;margin:10px 0 0}\n#testimoni #tulisTesti{background:#fff;border:0;box-shadow:0 8px 24px #0d22501f;padding:16px 20px}\n#testimoni #tulisTesti form{box-shadow:none;background:none;border:0;padding:0;margin:0;border-radius:0}\n#tulisTesti h3{display:flex;align-items:center;gap:12px;margin:0 0 16px;font-size:1.15rem}\n#testimoni #tulisTesti h3 span{background:#0d3b7a;color:#fff;border-radius:12px;padding:10px 20px;white-space:nowrap}\n#tulisTesti h3::after{content:\"\";flex:1;height:2px;background:#0d3b7a}\n#tulisTesti .isian{display:block;font-weight:700;margin-bottom:12px}\n#tulisTesti .isian>span::before,.pilihbintang legend::before{content:\"\";display:inline-block;width:22px;height:22px;margin-right:10px;vertical-align:-5px;background:#0d3b7a}\n#tulisTesti [data-i=nama]>span::before{-webkit-mask:url(\"data:image/svg+xml,%3Csvg%20xmlns%3D%27http%3A//www.w3.org/2000/svg%27%20viewBox%3D%270%200%2024%2024%27%20%3E%3Cpath%20d%3D%27M12%2012a5%205%200%20100-10%205%205%200%20000%2010zm0%202c-5%200-9%202.5-9%206v2h18v-2c0-3.5-4-6-9-6z%27/%3E%3C/svg%3E\") center/contain no-repeat;mask:url(\"data:image/svg+xml,%3Csvg%20xmlns%3D%27http%3A//www.w3.org/2000/svg%27%20viewBox%3D%270%200%2024%2024%27%20%3E%3Cpath%20d%3D%27M12%2012a5%205%200%20100-10%205%205%200%20000%2010zm0%202c-5%200-9%202.5-9%206v2h18v-2c0-3.5-4-6-9-6z%27/%3E%3C/svg%3E\") center/contain no-repeat}#tulisTesti [data-i=cerita]>span::before{-webkit-mask:url(\"data:image/svg+xml,%3Csvg%20xmlns%3D%27http%3A//www.w3.org/2000/svg%27%20viewBox%3D%270%200%2024%2024%27%20%3E%3Cpath%20d%3D%27M12%203C6.500%203%202%206.600%202%2011c0%202.300%201.200%204.300%203%205.800L4%2021l4.500-2.300c1.100.200%202.300.3%203.500.3%205.500%200%2010-3.600%2010-8s-4.500-8-10-8z%27/%3E%3C/svg%3E\") center/contain no-repeat;mask:url(\"data:image/svg+xml,%3Csvg%20xmlns%3D%27http%3A//www.w3.org/2000/svg%27%20viewBox%3D%270%200%2024%2024%27%20%3E%3Cpath%20d%3D%27M12%203C6.500%203%202%206.600%202%2011c0%202.300%201.200%204.300%203%205.800L4%2021l4.500-2.300c1.100.200%202.300.3%203.500.3%205.500%200%2010-3.600%2010-8s-4.500-8-10-8z%27/%3E%3C/svg%3E\") center/contain no-repeat}#tulisTesti [data-i=foto]>span::before{-webkit-mask:url(\"data:image/svg+xml,%3Csvg%20xmlns%3D%27http%3A//www.w3.org/2000/svg%27%20viewBox%3D%270%200%2024%2024%27%20%3E%3Cpath%20d%3D%27M9%204L7.500%206H4a2%202%200%2000-2%202v10a2%202%200%20002%202h16a2%202%200%20002-2V8a2%202%200%2000-2-2h-3.500L15%204zm3%205a4.200%204.200%200%20110%208.400A4.200%204.200%200%200112%209z%27/%3E%3C/svg%3E\") center/contain no-repeat;mask:url(\"data:image/svg+xml,%3Csvg%20xmlns%3D%27http%3A//www.w3.org/2000/svg%27%20viewBox%3D%270%200%2024%2024%27%20%3E%3Cpath%20d%3D%27M9%204L7.500%206H4a2%202%200%2000-2%202v10a2%202%200%20002%202h16a2%202%200%20002-2V8a2%202%200%2000-2-2h-3.500L15%204zm3%205a4.200%204.200%200%20110%208.400A4.200%204.200%200%200112%209z%27/%3E%3C/svg%3E\") center/contain no-repeat}\n.pilihbintang legend::before{-webkit-mask:url(\"data:image/svg+xml,%3Csvg%20xmlns%3D%27http%3A//www.w3.org/2000/svg%27%20viewBox%3D%270%200%2024%2024%27%20%3E%3Cpath%20d%3D%27M12%202l2.9%206.3%206.9.8-5.1%204.7%201.4%206.8L12%2017.2l-6.1%203.4%201.4-6.8L2.2%209.1l6.9-.8z%27/%3E%3C/svg%3E\") center/contain no-repeat;mask:url(\"data:image/svg+xml,%3Csvg%20xmlns%3D%27http%3A//www.w3.org/2000/svg%27%20viewBox%3D%270%200%2024%2024%27%20%3E%3Cpath%20d%3D%27M12%202l2.9%206.3%206.9.8-5.1%204.7%201.4%206.8L12%2017.2l-6.1%203.4%201.4-6.8L2.2%209.1l6.9-.8z%27/%3E%3C/svg%3E\") center/contain no-repeat}\n#tulisTesti .in{display:block;width:100%;box-sizing:border-box;margin-top:6px;font-weight:400;background:#fff;color:#0d2250}\n#tulisTesti .duakolom{display:grid;grid-template-columns:1fr 1fr;gap:0 32px}\n#tulisTesti .setuju{display:flex;gap:10px;align-items:flex-start;margin:10px 0 16px}\n#tulisTesti .setuju input{width:20px;height:20px;flex:none;margin:2px 0 0}\n#tulisTesti .btn{display:inline-flex;align-items:center;gap:12px;background:#0d3b7a;border-radius:40px;border-bottom:4px solid #ffb400;padding:13px 30px}\n#tulisTesti .btn::before{content:\"\";width:20px;height:20px;background:url(\"data:image/svg+xml,%3Csvg%20xmlns%3D%27http%3A//www.w3.org/2000/svg%27%20viewBox%3D%270%200%2024%2024%27%20%3E%3Cpath%20fill%3D%27%23fff%27%20d%3D%27M2%2021l21-9L2%203v7l15%202-15%202z%27/%3E%3C/svg%3E\") center/contain no-repeat}#tulisTesti .btn::after{content:\"\u203a\";font-size:1.4rem;line-height:1}\n.pilihbintang{border:0;padding:0;margin:0 0 12px;min-width:0}.pilihbintang legend{font-weight:700;padding:0}\n.pilihbintang div{display:flex;flex-direction:row-reverse;justify-content:flex-end;margin-top:8px}\n.pilihbintang input{position:absolute!important;opacity:0;width:1px!important;height:1px!important;min-height:0!important;margin:0;padding:0}\n.pilihbintang label{display:block;width:44px;height:44px;flex:none;font-size:0;cursor:pointer;background:url(\"data:image/svg+xml,%3Csvg%20xmlns%3D%27http%3A//www.w3.org/2000/svg%27%20viewBox%3D%270%200%2024%2024%27%20%3E%3Cpath%20fill%3D%27none%27%20stroke%3D%27%23ffb400%27%20stroke-width%3D%271.6%27%20stroke-linejoin%3D%27round%27%20d%3D%27M12%202l2.9%206.3%206.9.8-5.1%204.7%201.4%206.8L12%2017.2l-6.1%203.4%201.4-6.8L2.2%209.1l6.9-.8z%27/%3E%3C/svg%3E\") center/34px no-repeat}\n.pilihbintang input:checked~label,.pilihbintang label:hover,.pilihbintang label:hover~label{background-image:url(\"data:image/svg+xml,%3Csvg%20xmlns%3D%27http%3A//www.w3.org/2000/svg%27%20viewBox%3D%270%200%2024%2024%27%20%3E%3Cpath%20fill%3D%27%23ffb400%27%20stroke%3D%27%23ffb400%27%20stroke-width%3D%271.5%27%20stroke-linejoin%3D%27round%27%20d%3D%27M12%202l2.9%206.3%206.9.8-5.1%204.7%201.4%206.8L12%2017.2l-6.1%203.4%201.4-6.8L2.2%209.1l6.9-.8z%27/%3E%3C/svg%3E\")}\n.pilihbintang input:focus-visible+label{outline:2px solid #0b72c9;border-radius:8px}\n#testimoni .slogan{margin:8px 0 0;text-align:right;font:700 1.6rem/1.15 Caveat,cursive;color:#0d3b7a;transform:rotate(-4deg)}\n@media(max-width:760px){#testimoni{padding:8px 10px 80px;background-size:100% 60px}#testimoni .tkep,#tulisTesti .duakolom{grid-template-columns:1fr}#testimoni .tkep{padding:16px 8px 4px}\n#testimoni .ulasan{grid-template-columns:auto minmax(0,1fr);padding:14px}.avatar{width:48px;height:48px;grid-row:span 2}.avatar::after{inset:10px}\n#testimoni .ulasan>.bintang{grid-column:2;grid-row:1}#testimoni .ulasan>div{grid-column:2;grid-row:2}.bintang i{width:18px;height:18px}\n#testimoni #tulisTesti{padding:14px}#tulisTesti h3 span{padding:8px 14px}}\n"}));
document.querySelector('#menu a[href="#faq"]').before(buat("a",{href:"#testimoni",textContent:"Testimoni"}));
document.head.append(buat("style",{textContent:"#testimoni.kosong{display:none}#testimoni img{width:100%;aspect-ratio:4/3;object-fit:cover;border-radius:12px;margin-bottom:12px}"}));D.lepas=D.lepas.filter(x=>x[0]!="Kartu Keluarga atau kartu karyawan");
const nama={testimoni:["Testimoni pelanggan",["Nama pelanggan","Cerita pelanggan"]],wisata:["Galeri wisata",["Nama tempat","Keterangan"]],antar:["Antar jemput",["Lokasi","Tarif atau keterangan"]],faq:["Pertanyaan umum",["Pertanyaan","Jawaban"]],lepas:["Syarat tanpa sopir",["Syarat"]],sopir:["Syarat dengan sopir",["Syarat"]]};
/* form testimoni: kiriman masuk ke antrean, tampil setelah disetujui admin */
const api=(q,o={})=>{let sesi=null;try{sesi=JSON.parse(sessionStorage.getItem("sesi"))}catch(e){}
return fetch(window.SUPA.url+"/rest/v1/rental_testimoni"+q,{...o,headers:{apikey:window.SUPA.key,Authorization:"Bearer "+(sesi?sesi.access_token:window.SUPA.key),"Content-Type":"application/json",Prefer:"return=minimal"}}).then(async r=>{if(!r.ok)throw new Error(await r.text());return o.method?null:r.json()})};
const tulis=buat("div",{id:"tulisTesti",className:"c"}),ft=buat("form"),tn=buat("input",{className:"in wide",required:true,maxLength:60,placeholder:"Masukkan nama Anda..."}),tc=buat("textarea",{className:"in wide",required:true,maxLength:600,rows:4,placeholder:"Ceritakan pengalaman atau kesan Anda di sini..."}),tf=buat("input",{type:"file",accept:"image/*",className:"in wide"}),tz=buat("input",{type:"checkbox",required:true}),tk=buat("button",{className:"btn",textContent:"Kirim testimoni"}),ts=buat("p");ts.setAttribute("role","status");
const rb=buat("fieldset",{className:"pilihbintang"}),deret=buat("div");rb.append(buat("legend",{textContent:"Rating Anda"}),deret);
/* urutan 5..1 lalu dibalik lewat CSS, supaya bintang di kiri ikut menyala */
for(let n=5;n>0;n--){const r=buat("input",{type:"radio",name:"rating",id:"bt"+n,value:n,required:true}),l=buat("label",{htmlFor:"bt"+n,textContent:"★",title:n+" bintang"});r.setAttribute("aria-label",n+" bintang");deret.append(r,l)}
const lab=(t,x)=>{const l=buat("label",{className:"isian"});l.append(buat("span",{textContent:t}),x);return l};
const baris=buat("div",{className:"duakolom"});baris.append(lab("Nama Anda",tn),rb);
const lz=buat("label",{className:"setuju"});lz.append(tz,buat("span",{textContent:"Saya setuju nama, cerita, dan foto ini ditampilkan di situs."}));
ft.append(baris,lab("Cerita Anda",tc),lab("Foto (boleh dikosongkan)",tf),lz,tk,ts);
tn.parentElement.dataset.i="nama";tc.parentElement.dataset.i="cerita";tf.parentElement.dataset.i="foto";
const jt=buat("h3");jt.append(buat("span",{textContent:"Tulis Testimoni"}));const sl=buat("p",{className:"slogan"});sl.append("Jalan Lebih Nyaman",buat("br"),"Bersama Malinau Prestige");
tulis.append(jt,ft,sl);testi.append(tulis);
const kecilkan=async f=>{const g=await createImageBitmap(f),k=Math.min(1,700/Math.max(g.width,g.height)),c=buat("canvas",{width:g.width*k,height:g.height*k}),x=c.getContext("2d");x.fillStyle="#fff";x.fillRect(0,0,c.width,c.height);x.drawImage(g,0,0,c.width,c.height);return c.toDataURL("image/jpeg",.7)};
ft.onsubmit=async e=>{e.preventDefault();if(!tn.value.trim()||!tc.value.trim()){ts.textContent="Isi nama dan cerita dulu.";return}tk.disabled=true;ts.textContent="Mengirim…";
try{const foto=tf.files[0]?await kecilkan(tf.files[0]):null,n=tn.value.trim(),r=Number(new FormData(ft).get("rating"));await api("",{method:"POST",body:JSON.stringify({nama:n,cerita:tc.value.trim(),foto,rating:r})});ft.reset();ts.textContent="";terimaKasih(n,r);ambilKiriman().catch(()=>{})}
catch(x){ts.textContent="Belum terkirim. Coba lagi nanti."}tk.disabled=false};
const antrean=buat("div");
let batas=3;
const lagi=buat("button",{type:"button",className:"btn lagi",textContent:"Lihat testimoni lainnya",hidden:true,onclick:()=>{batas+=5;saringUlasan()}});kisiT.after(lagi);
function saringUlasan(){[...kisiT.children].forEach((c,i)=>c.hidden=i>=batas);lagi.hidden=kisiT.children.length<=batas}
function terimaKasih(n,r){const d=buat("dialog",{id:"terimaKasih"}),t=buat("button",{type:"button",className:"btn",textContent:"Tutup",onclick:()=>d.close()});
d.append(buat("div",{className:"centang",textContent:"✓"}),buat("h3",{textContent:"Terima kasih, "+n+"!"}),buat("p",{textContent:"Testimoni Anda sudah tampil. Cerita Anda sangat berarti bagi kami. Sampai jumpa di perjalanan berikutnya bersama Malinau Prestige."}),bintang(r),t);
d.onclose=()=>d.remove();testi.append(d);d.showModal()}
/* kiriman pelanggan langsung tampil; admin bisa menghapusnya */
let kiriman=[];
const ambilKiriman=async()=>{kiriman=await api("?select=*&order=dibuat.desc&limit=100");tampil()};
async function muatKiriman(){antrean.textContent="Memuat kiriman pelanggan…";
try{const l=await api("?select=*&order=dibuat.desc&limit=100");antrean.replaceChildren(buat("h3",{textContent:"Kiriman pelanggan ("+l.length+")"}),...l.map(t=>{const c=buat("div",{className:"c"});c.style.marginBottom="10px";
const hapus=()=>api("?id=eq."+t.id,{method:"DELETE"}).then(()=>{muatKiriman();ambilKiriman()});
c.append(buat("b",{textContent:t.nama+" "}),bintang(t.rating),buat("p",{textContent:t.cerita}));if(t.foto)c.append(buat("img",{src:t.foto,alt:"Foto "+t.nama,className:"fototesti"}));c.append(dua(buat("button",{type:"button",className:"in hapus",textContent:"Hapus",onclick:()=>hapus().catch(()=>{})})));return c}))}
catch(e){antrean.textContent="Kiriman belum bisa dimuat. Pastikan langsung.sql sudah dijalankan di Supabase, lalu muat ulang halaman."}}
function tampil(){kisiT.replaceChildren(...[...kiriman.map(t=>[t.nama,t.cerita,t.foto?`url("${t.foto}")`:"",t.rating]),...D.testimoni].map(([j,k,img,r])=>{const c=buat("div",{className:"c ulasan"}),isi=buat("div");isi.append(buat("h3",{textContent:j}),buat("p",{textContent:k||""}));if(img)isi.append(buat("img",{src:img.slice(5,-2),alt:"Foto "+j,className:"fototesti",loading:"lazy"}));c.append(buat("span",{className:"avatar",textContent:(j||"?").trim().charAt(0).toUpperCase()}),isi,bintang(r));return c}));
saringUlasan();
gal.textContent="";D.wisata.forEach(([j,k,img])=>{const f=buat("figure",{tabIndex:0}),c=buat("figcaption");f.style.backgroundImage=img&&!img.includes("svg+xml")?img:"linear-gradient(140deg,#14406b,#08182b)";c.append(buat("b",{textContent:j}),buat("span",{textContent:k}));f.append(c);
f.onclick=()=>{const d=$("besar");d.querySelector("div").style.backgroundImage=f.style.backgroundImage;d.querySelector("p").textContent=j+", "+k;d.showModal()};f.onkeydown=e=>{if(e.key=="Enter")f.click()};gal.append(f)});
antar.textContent="";D.antar.forEach(([j,k])=>{const c=buat("div",{className:"c"});c.append(buat("h3",{textContent:j}),buat("p",{textContent:k}));antar.append(c)});
faq.querySelectorAll("details").forEach(x=>x.remove());D.faq.forEach(([j,k])=>{const d=buat("details");d.append(buat("summary",{textContent:j}),buat("p",{textContent:k}));faq.append(d)});
[[lepas,D.lepas],[sopir,D.sopir]].forEach(([u,l])=>u.replaceChildren(...l.map(([t])=>buat("li",{textContent:t}))))}

const panel=buat("div",{id:"isiHal",hidden:true});panel.dataset.p="isi";
const pilih=buat("select",{className:"in wide"});pilih.setAttribute("aria-label","Bagian yang diubah");Object.entries(nama).forEach(([k,[n]])=>pilih.add(new Option(n,k)));
const daftar=buat("div"),info=buat("p");info.setAttribute("role","status");
panel.append(buat("h2",{textContent:"Isi Halaman"}),buat("p",{className:"petunjuk",textContent:"Pilih bagian, lalu tambah, ubah, atau hapus isinya."}),pilih,info,daftar);
pilih.value="wisata";
function simpanIsi(){try{localStorage.setItem("isi",JSON.stringify(D));info.textContent="Tersimpan."}catch(e){info.textContent="Gagal menyimpan, foto mungkin terlalu banyak."}tampil()}
const foto900=async f=>{const g=await createImageBitmap(f),s=Math.min(1,900/Math.max(g.width,g.height)),c=buat("canvas",{width:g.width*s,height:g.height*s});c.getContext("2d").drawImage(g,0,0,c.width,c.height);return `url("${c.toDataURL("image/webp",.8)}")`};
function kelola(){const k=pilih.value;daftar.before(antrean);antrean.hidden=k!="testimoni";if(k=="testimoni"&&location.pathname.replace(/\/$/,"").endsWith("/admin"))muatKiriman();kotakUbin(daftar,{judul:nama[k][0],kolom:nama[k][1],list:()=>D[k],simpan:simpanIsi,foto:k=="wisata"||k=="testimoni"?foto900:null,bintang:k=="testimoni"})}
window.kotakUbin=function kotakUbin(wadah,o){const kisi=buat("div",{className:"ubin"}),satu=o.kolom.length==1;
const popup=i=>{const lama=i>=0?o.list()[i]:null,d=buat("dialog",{className:"popisi"}),info=buat("p");info.setAttribute("role","status");
d.append(buat("strong",{className:"judul",textContent:(lama?"Edit ":"Tambah ")+o.judul}));
const isian=o.kolom.map((n,j)=>{const l=buat("label",{textContent:n}),x=buat(n=="Tahun"||n=="Nama tempat"||n=="Lokasi"||n=="Nama pelanggan"?"input":"textarea",{className:"in",value:lama?lama[j]:""});if(x.tagName=="TEXTAREA")x.rows=3;l.append(x);d.append(l);return x});
let pilihBintang;if(o.bintang){const l=buat("label",{textContent:"Bintang"});pilihBintang=buat("select",{className:"in"});pilihBintang.add(new Option("Tanpa bintang",""));for(let n=5;n>0;n--)pilihBintang.add(new Option("★".repeat(n),n));pilihBintang.value=lama?lama[3]||"":"5";l.append(pilihBintang);d.append(l)}
let pilihFoto;if(o.foto){const l=buat("label",{textContent:lama?"Ganti foto":"Foto"});pilihFoto=buat("input",{type:"file",accept:"image/*",className:"in"});l.append(pilihFoto);d.append(l)}
const aksi=buat("div",{className:"aksi"}),tutup=()=>{d.close();d.remove()};
const ok=buat("button",{type:"button",className:"btn",textContent:"Simpan",onclick:async()=>{const v=isian.map(x=>x.value.trim());if(!v[0])return info.textContent=o.kolom[0]+" wajib diisi.";
if(o.foto){v[2]=lama?lama[2]:"";if(pilihFoto.files[0])try{v[2]=await o.foto(pilihFoto.files[0])}catch(e){return info.textContent="Foto tidak bisa dibaca."}}
if(o.bintang)v[3]=pilihBintang.value;
if(lama)o.list()[i]=v;else o.list().push(v);tutup();o.simpan();kotakUbin(wadah,o)}});
aksi.append(ok);
if(lama)aksi.append(dua(buat("button",{type:"button",className:"in hapus",textContent:"Hapus",onclick:()=>{o.list().splice(i,1);tutup();o.simpan();kotakUbin(wadah,o)}})));
aksi.append(buat("button",{type:"button",className:"in",textContent:"Batal",onclick:tutup}));
d.append(info,aksi);d.onkeydown=e=>e.stopPropagation();d.oncancel=()=>setTimeout(()=>d.remove());wadah.append(d);d.showModal()};
o.list().forEach((item,i)=>{const b=buat("button",{type:"button",onclick:()=>popup(i)});
if(o.foto&&item[2]&&!item[2].includes("svg+xml")){const g=buat("i");g.style.backgroundImage=item[2];b.append(g)}
b.append(buat("b",{textContent:item[0]||"(kosong)"}));if(!satu&&item[1])b.append(buat("span",{textContent:item[1]}));kisi.append(b)});
kisi.append(buat("button",{type:"button",className:"baru",textContent:"+ Tambah",onclick:()=>popup(-1)}));
wadah.replaceChildren(kisi)};
pilih.onchange=()=>{info.textContent="";kelola()};
document.querySelector("#admin .isiadm").append(panel);
const tmb=buat("button",{type:"button",textContent:"Isi Halaman",onclick:()=>{tab="isi";admin();kelola()}});tmb.dataset.t="isi";
document.querySelector("#admin [data-t=set]").before(tmb);
tampil();kelola();ambilKiriman().catch(console.error)})();
//@@
async function unduhPdf(d,tombol){tombol.textContent="Membuat PDF…";
try{const nama=((d.querySelector("h2")?.textContent||"dokumen")+" "+(d.querySelector(".no")?.textContent.match(/MP-\w+/)?.[0]||"")).trim().replace(/[^\w]+/g,"-")+".pdf";
const blob=await html2pdf().set({margin:8,image:{type:"jpeg",quality:.95},html2canvas:{scale:2,backgroundColor:"#fff",scrollX:0,scrollY:0},jsPDF:{format:"a4",unit:"mm"},pagebreak:{mode:["css","legacy"]}}).from(d.cloneNode(true)).outputPdf("blob");
const u=window.claude&&window.claude.use?await window.claude.use("downloads"):null;
if(u)await u.save({filename:nama,data:blob});else{const l=Object.assign(document.createElement("a"),{href:URL.createObjectURL(blob),download:nama});document.body.append(l);l.click();l.remove()}
tombol.textContent="Unduh PDF untuk cetak"}catch(e){tombol.textContent="Gagal, coba lagi"}}
(()=>{const tandai=()=>document.querySelectorAll("#daftar button").forEach(b=>b.classList.toggle("aktif",b.firstChild.textContent==$("nm").textContent));
new MutationObserver(tandai).observe($("nm"),{childList:true});new MutationObserver(tandai).observe($("daftar"),{childList:true});tandai()})();
//@@
(()=>{
const bukaLama=buka;buka=(...x)=>{$("lapis").className="";bukaLama(...x)};
const DESK={Motor:["Motor matic yang irit dan praktis untuk keliling kota.","A fuel-efficient automatic scooter for getting around town."],MPV:["MPV tiga baris yang nyaman untuk keluarga dan perjalanan dinas.","A comfortable three-row MPV for family and business trips."],SUV:["SUV tangguh dan lega untuk tamu penting dan perjalanan jauh.","A roomy, capable SUV for important guests and long trips."],"4x4":["Penggerak 4x4 untuk lokasi proyek dan medan berat.","A 4x4 for project sites and rough terrain."]};
window.DESK=DESK;
detail=(m,asal)=>{
const kembali=asal?()=>daftar(true):tutup,foto=gbr(m[5]||m[4]+".webp",m[0]);
const h=el("div","","dh"),remah=el("div","","remah"),atas=el("div","","atas"),kiri=el("div"),pijak=el("div","","pijak"),info4=el("div","","info4"),b=el("div","","db");
remah.append(tbl(["← Kembali",()=>kembali(),"btn kbl"]),el("small",m[0]));
const pesan=tbl(["Pesan kendaraan ini",()=>ambil(m)]);pesan.disabled=cekSedia(m)[0]=="Tidak tersedia";if(pesan.disabled){pesan.textContent="Tidak tersedia di tanggal ini";pesan.style.opacity=.4}else if(sewaNanti(m))pesan.textContent="Pesan jadwal lain";
const tanya=el("a","Tanya via WhatsApp","btn garis");tanya.href="https://wa.me/"+WA+"?text="+encodeURIComponent("Halo, saya ingin menanyakan "+m[0]);tanya.target="_blank";
kiri.append(el("span",m[1],"lbl Dikonfirmasi"),el("h2",m[0]),el("p",(DESK[m[1]]||DESK.MPV)[0]),pesan,tanya);
pijak.append(foto);atas.append(kiri,pijak);
[["Kategori",m[1]],["Kapasitas",m[2]+" kursi"],["Sopir",m[1]=="Motor"?"Lepas kunci":"Dengan atau tanpa"],["Harga",rp(m[3])+"/hari"]].forEach(([a,v])=>{const d=el("div");d.append(el("small",a),el("b",v));info4.append(d)});
h.append(remah,atas,info4);
const galeri=el("div","","alat");
[...(m[5]?[{t:"Utama",src:m[5]}]:[]),...(m[7]||[])].forEach(g=>galeri.append(tbl([g.t,()=>foto.replaceChildren(...gbr(g.src,m[0]+" "+g.t).childNodes),"in"])));
const ket=el("p",m[8]&&isNaN(m[8])?m[8]:"Detail mobil belum diisi.");ket.style.whiteSpace="pre-line";
b.append(el("h3","Tentang kendaraan ini"),galeri,ket,info(m));
buka(h,b);$("lapis").className="penuh";if(asal)mundur=kembali};

$("foto").onclick=()=>detail(list()[n]);

const EN=Object.fromEntries(`Armada|Fleet
Tanpa Sopir (mobil dan motor)|Self-Drive (cars and motorbikes)
Dengan Sopir (khusus mobil)|With Driver (cars only)
Sewa Motor|Motorbike Rental
Lepas kunci, ambil di kantor. Bawa KTP asli dan SIM C.|Self-drive, collect at our office. Bring your ID card and SIM C licence.
Nama|Name
Nomor WhatsApp|WhatsApp number
Mulai sewa|Start
Lama (hari)|Days
Pesan motor|Book motorbike
Pilih motor ini|Choose this one
Wajib dibawa saat ambil mobil|Bring these to collect the car
KTP asli|Original ID card (KTP)
SIM A yang masih berlaku|Valid driving licence (SIM A)
Tentang Kami|About Us
TENTANG KAMI|ABOUT US
Layanan|Services
Antar Jemput|Pick-up
Wisata|Tourism
Cek Pesanan|Check Booking
Pesan|Book
Layanan pelanggan|Customer service
SEWA MOBIL & MOTOR MALINAU|MALINAU CAR & MOTORBIKE RENTAL
Kendaraan nyaman untuk|Comfortable cars for
dinas dan keluarga|work and family
Sewa mobil dan motor. Mobil bisa dengan sopir, dijemput di bandara, pelabuhan, atau alamat Anda. Lepas kunci, ambil di kantor rental kami.|Car and motorbike rental. For cars with a driver, we pick you up at the airport, port, or your address. Self-drive, collect at our office.
Lihat Armada →|View Fleet →
Dengan Sopir|With Driver
Tanpa Sopir|Self-Drive
Dengan sopir|With driver
Lepas kunci|Self-drive
Armada untuk setiap kebutuhan|A fleet for every need
Semua|All
Lihat Detail|View Details
Pesan Unit Ini|Book This Car
Teman perjalanan Anda di Bumi Intimung|Your travel partner in Bumi Intimung
Di Malinau, perjalanan bisa berarti rapat di pusat kota, menjemput tamu di bandara, atau berangkat ke lokasi proyek dengan medan yang berat. Malinau Prestige hadir supaya setiap keperluan itu mendapat mobil atau motor yang sesuai.|In Malinau, a trip can mean a meeting in town, meeting guests at the airport, or heading to a project site over rough terrain. Malinau Prestige provides the right car or motorbike for each.
Kami menyewakan mobil dan motor khusus di Malinau, sehingga urusan jemput, serah terima, dan bantuan di jalan ditangani dari dekat.|We rent cars and motorbikes in Malinau only, so pick-up, handover and roadside help are handled close by.
Jelas di awal|Clear from the start
Biaya, jadwal, dan tanggung jawab tertulis dalam surat perjanjian.|Costs, schedule and responsibilities are written in the agreement.
Kendaraan diperiksa|Vehicles are inspected
Kondisi mobil maupun motor dicek bersama saat diserahkan dan dikembalikan.|We check every car and motorbike together at handover and return.
Sesuai kebutuhan|Fit for your needs
Mobil MPV, SUV, dan double cabin, serta motor matic.|MPV, SUV and double cabin cars, plus automatic scooters.
Layanan Kami|Our Services
Sewa Dengan Sopir|Rental With Driver
Khusus mobil. Anda duduk tenang, sopir yang mengurus perjalanan.|Cars only. Sit back while the driver handles the trip.
Dijemput di lokasi yang Anda tentukan|Pick-up at your chosen location
Cocok untuk dinas, tamu, dan acara keluarga|For business, guests and family events
Rute dan jam pakai disepakati sebelum berangkat|Route and hours agreed before departure
Pesan layanan ini →|Book this service →
Sewa Lepas Kunci|Self-Drive Rental
Bawa sendiri mobil atau motor sesuai jadwal Anda.|Drive or ride on your own schedule.
Ambil dan kembalikan di kantor rental|Collect and return at our office
Dokumen diverifikasi sebelum serah terima|Documents verified before handover
Kondisi kendaraan dicek bersama|Vehicle condition checked together
Cara Pesan|How to Book
Tentukan jadwal|Set your schedule
Pilih mobil atau motor, lalu tanggal. Sopir khusus mobil.|Choose car or motorbike, then dates. Drivers are for cars only.
Kirim pesanan|Send your booking
Simpan kode booking yang muncul.|Save the booking code.
Konfirmasi admin|Admin confirmation
Harga akhir dan uang muka disepakati lewat WhatsApp.|Final price and deposit are agreed via WhatsApp.
Mulai perjalanan|Start your trip
Mobil dengan sopir dijemput. Lepas kunci, ambil di kantor. Motor bisa juga diantar.|With a driver we pick you up. Self-drive, collect at our office. Motorbikes can also be delivered.
Persyaratan Sewa|Rental Requirements
Persyaratan mudah dan proses sewa yang transparan untuk kenyamanan Anda.|Simple requirements and a transparent rental process for your comfort.
Layanan antar jemput yang siap mengantar Anda ke lokasi tujuan dengan aman dan nyaman.|Pick-up and drop-off to take you to your destination safely and comfortably.
Nikmati keindahan alam Malinau bersama kami.|Enjoy the natural beauty of Malinau with us.
KTP asli penyewa|Renter's original ID card
SIM A yang masih berlaku|Valid car driving licence (SIM A)
Uang muka saat konfirmasi|Deposit on confirmation
Jaminan sesuai ketentuan rental|Guarantee per rental terms
KTP atau identitas pemesan|Booker's ID
Alamat jemput dan tujuan|Pick-up address and destination
Tarif dikonfirmasi admin.|Fare confirmed by admin.
Luar Kota|Out of Town
Galeri Wisata Malinau|Malinau Travel Gallery
Pertanyaan Umum|FAQ
Apa syarat lepas kunci?|What do I need for self-drive?
Bisa sewa untuk proyek bulanan?|Can I rent monthly for a project?
Bagaimana cara membayar?|How do I pay?
Cek Status|Check Status
Kode booking|Booking code
NAMA|NAME
NOMOR WHATSAPP|WHATSAPP NUMBER
KENDARAAN|VEHICLE
TANGGAL MULAI|START DATE
TANGGAL SELESAI|END DATE
Titik jemput|Pick-up point
Butuh bantuan?|Need help?
← Kembali|← Back
Pesan mobil ini|Book this car
Pilih mobil ini|Choose this car
Tanya via WhatsApp|Ask on WhatsApp
Kategori|Category
Kapasitas|Capacity
Sopir|Driver
Harga|Price
Dengan atau tanpa|With or without
Tentang mobil ini|About this car
Tentang kendaraan ini|About this vehicle
Ganti kendaraan|Change vehicle
Ganti|Change
Hapus|Remove
Pesan kendaraan ini|Book this vehicle
Pilih ini|Choose this
Pilih Kendaraan|Choose a Vehicle
Cari nama mobil atau motor|Search car or motorbike name
← Kembali ke daftar|← Back to list
Pilih mobil atau motor… ▾|Choose a car or motorbike… ▾
Cari mobil atau motor|Search cars or motorbikes
Cari kendaraan|Search vehicles
Kendaraan tidak ditemukan. Coba kata lain.|No vehicles found. Try another word.
Detail mobil belum diisi.|No car details yet.
Lihat|Show
Detail Kendaraan|Vehicle Details
Transmisi|Transmission
Bahan Bakar|Fuel
Kapasitas Penumpang|Passenger Capacity
Tahun Kendaraan|Vehicle Year
Tipe Kendaraan|Vehicle Type
Informasi mobil|Car information
Informasi motor|Motorbike information
Foto mobil|Car photos
Foto motor|Motorbike photos
Ketentuan Waktu Sewa|Rental Period Terms
Perpanjangan|Extension
Keterlambatan|Late Return
Informasi Tambahan|Additional Information
Pesan Kendaraan Ini|Book This Vehicle
2 Penumpang|2 Passengers
3 Penumpang|3 Passengers
4 Penumpang|4 Passengers
5 Penumpang|5 Passengers
6 Penumpang|6 Passengers
7 Penumpang|7 Passengers
8 Penumpang|8 Passengers
9 Penumpang|9 Passengers
10 Penumpang|10 Passengers
11 Penumpang|11 Passengers
12 Penumpang|12 Passengers
13 Penumpang|13 Passengers
14 Penumpang|14 Passengers
15 Penumpang|15 Passengers
16 Penumpang|16 Passengers
Utama|Main
Tersedia|Available
Tidak tersedia|Unavailable
Isi tanggal untuk cek|Enter dates to check
Perjalanan Kami|Our Journey
Ambil di kantor|Collect at office
Mau ambil motor di mana?|Where would you like your motorbike?
Pengantaran: ke alamat Anda|Delivery: to your address
Pengambilan: Kantor Rental Malinau Prestige|Collection: Malinau Prestige Rental Office
Penjemputan: di lokasi yang Anda tentukan|Pick-up: at your chosen location
Pilih dengan sopir atau tanpa sopir untuk melihat rincian biaya.|Choose with or without a driver to see the price.
Diantar ke alamat|Deliver to my address
Alamat pengantaran|Delivery address
Biaya antar motor dikonfirmasi admin.|The delivery fee is confirmed by admin.
Lihat selengkapnya|Read more
Produk ▾|Products ▾
Mobil dengan sopir|Car with driver
Mobil tanpa sopir|Self-drive car
Sewa bulanan atau proyek|Monthly or project rental
Beranda|Home
Sekilas perusahaan|At a glance
Nama usaha|Business name
Lokasi|Location
Kendaraan|Vehicles
Mobil dan motor|Cars and motorbikes
Pilihan sewa|Rental options
Dengan atau tanpa sopir (mobil)|With or without driver (cars)
Visi & Misi|Vision & Mission
Arah yang kami pegang|The direction we hold to
Visi|Vision
Misi|Mission
Menjadi rental kendaraan yang dipercaya di Malinau.|To be a trusted vehicle rental in Malinau.
Melayani dengan kendaraan terawat, biaya yang jelas, dan bantuan yang cepat.|To serve with well-kept vehicles, clear costs and quick help.
Hubungi Kami|Contact Us
Tanyakan jadwal dan harga sewa lewat WhatsApp.|Ask about availability and rates on WhatsApp.
Mobil|Car
Motor|Motorbike
Motor · Matic|Motorbike · Automatic
Kami jemput, Anda tinggal duduk|We pick you up, just sit back
Ambil di kantor, bawa sendiri|Collect at our office and drive yourself
PENGAMBILAN & PENGEMBALIAN|PICK-UP & RETURN
Kantor Rental Malinau Prestige|Malinau Prestige Rental Office
Alamat lengkap dan jam buka dikonfirmasi admin|Full address and opening hours confirmed by admin
Petunjuk Arah|Get Directions
SIM C yang masih berlaku|Valid motorcycle licence (SIM C)
SIM A (mobil) atau SIM C (motor)|SIM A (car) or SIM C (motorbike) licence
Bandara|Airport
Pelabuhan|Port
Alamat lain|Other address
Cek di Maps|Check on Maps
Lokasi saya|My location
Otomatis dari GPS|Automatic from GPS
Pilih di peta|Pick on map
Taruh pin sendiri|Drop your own pin
Nama Anda|Your name
Tulis alamat atau tempel tautan Google Maps|Type an address or paste a Google Maps link
Cari mobil, misalnya Avanza, SUV, atau 7 kursi|Search cars, e.g. Avanza, SUV or 7 seats
Cari mobil|Search cars
Cari motor|Search motorbikes
Pilih mobil…|Choose a car…
Pilih mobil… ▾|Choose a car… ▾
Pilih motor… ▾|Choose a motorbike… ▾
Pilih Mobil|Choose a Car
Pilih Motor|Choose a Motorbike
Pesan Sekarang|Book Now
Sebelumnya|Previous
Berikutnya|Next
Buka menu|Open menu
Tanggal mulai|Start date
Tanggal selesai|End date
Pilih mobil dan tanggal untuk melihat rincian biaya.|Choose a car and dates to see the cost breakdown.
Pilih motor dan tanggal untuk melihat rincian biaya.|Choose a motorbike and dates to see the cost breakdown.
Lama sewa|Rental period
Sewa mobil|Car rental
Sewa motor|Motorbike rental
Antar jemput|Pick-up and drop-off
Dikonfirmasi admin|Confirmed by admin
Perkiraan total|Estimated total
Uang muka|Deposit
● Tersedia|● Available
● Sedang disewa|● Currently rented
Pilih motor… ▾|Choose a motorbike… ▾
Pilih mobil… ▾|Choose a car… ▾
Cari nama motor|Search motorbike name
Cari nama mobil|Search car name
Pilih Motor|Choose a Motorbike
Pilih Mobil|Choose a Car
Lihat semua kendaraan|See all vehicles
Reset tanggal|Reset dates
Pesan jadwal lain|Book another time
Tidak tersedia di tanggal ini|Not available on these dates
Waktu tersedia belum pasti, hubungi admin|Return time not confirmed, contact admin
Tidak bisa dipesan|Cannot be booked
Mobil tidak ditemukan. Coba kata lain.|No cars found. Try another word.
Motor tidak ditemukan. Coba kata lain.|No motorbikes found. Try another word.
Lengkapi semua isian.|Please fill in all fields.
Waktu selesai harus setelah waktu mulai.|The end time must be after the start time.
Mobil ini sudah dipesan pada jadwal tersebut.|This car is already booked for that time.
Motor ini sudah dipesan pada jadwal tersebut.|This motorbike is already booked for that time.
Nomor WhatsApp tidak valid. Contoh: 081234567890|Invalid WhatsApp number. Example: 081234567890
Belum ada foto|No photo yet
Tutup|Close
Detail|Details
← Kembali ke pilih mobil|← Back to car list
← Kembali ke pilih motor|← Back to motorbike list
‹ Kembali ke beranda|‹ Back to home
Tarif dikonfirmasi admin|Fare confirmed by admin
Bandara R.A. Bessing|R.A. Bessing Airport
Pelabuhan Speedboat|Speedboat Port
Sesuai jarak dan kondisi jalan.|Depends on distance and road conditions.
Desa Wisata Setulang|Setulang Tourism Village
Budaya Dayak Kenyah|Dayak Kenyah culture
Hutan Tane’ Olen|Tane’ Olen Forest
Hutan adat Setulang|Setulang customary forest
Taman nasional|National park
Sungai Malinau|Malinau River
Suasana tepian sungai|Riverside scenery
Kota Malinau|Malinau Town
KTP asli dan SIM yang masih berlaku: SIM A untuk mobil, SIM C untuk motor. Syarat tambahan dikonfirmasi admin.|Original ID card and a valid licence: SIM A for cars, SIM C for motorbikes. Any extra requirements are confirmed by admin.
Bisa ditanyakan lewat WhatsApp untuk penawaran harga.|Ask us on WhatsApp for a quote.
Cara bayar dan uang muka dikonfirmasi admin.|Payment method and deposit are confirmed by admin.
Ada pertanyaan soal persyaratan? Hubungi admin lewat WhatsApp sebelum memesan.|Questions about the requirements? Contact our admin on WhatsApp before booking.
Masukkan kode booking (diawali MP-) untuk melihat status, jadwal, dan perkiraan biaya.|Enter your booking code (starts with MP-) to see status, schedule and estimated cost.
Contoh tampilan: nama, armada, dan harga belum final.|Sample page: names, fleet and prices are not final.
Kode tidak ditemukan. Periksa kembali kode booking Anda.|Code not found. Please check your booking code.
Menunggu|Waiting
Dikonfirmasi|Confirmed
Jalan|On trip
Selesai|Finished
Batal|Cancel
Pemesan|Booked by
Mulai|Start
Perkiraan biaya|Estimated cost
Tanya admin|Ask admin
Batalkan pesanan|Cancel booking
Yakin batalkan?|Confirm cancel?
Pesanan Diterima|Booking Received
Simpan kode booking Anda dengan baik|Keep your booking code safe
Kode Booking Anda:|Your Booking Code:
Terima kasih telah memilih Malinau Prestige Rent Car|Thank you for choosing Malinau Prestige Rent Car
Pesanan diterima|Booking received
Simpan kode booking Anda:|Save your booking code:
Simpan kode booking ini:|Save this booking code:
Salin kode|Copy code
Uang muka mobil|Car deposit
Uang muka motor|Motorbike deposit
Cara bayar dikonfirmasi admin lewat WhatsApp.|The admin will confirm how to pay via WhatsApp.
1. Salin kode|1. Copy code
✓ Tersalin|✓ Copied
2. Kirim pesanan via WhatsApp|2. Send booking via WhatsApp
Jangan lupa: salin atau unduh kode booking dulu, baru tombol WhatsApp bisa diketuk.|Don’t forget: copy or download your booking code first, then the WhatsApp button unlocks.
Sekarang kirim pesanan ke admin.|Now send your booking to admin.
Unduh foto|Download photo
Unduh PDF|Download PDF
Setelah transfer, ketuk Unggah bukti transfer.|After transferring, tap Upload transfer proof.
✓ Dipilih|✓ Selected
Tersalin|Copied
Salin manual|Copy manually
Salin manual kodenya|Copy the code manually
Kirim pesanan ke admin via WhatsApp|Send booking to admin via WhatsApp
Unggah bukti transfer|Upload transfer proof
Langkah berikutnya: 1. Salin kode booking. 2. Kirim pesanan ke admin via WhatsApp. 3. Setelah transfer, ketuk Unggah bukti transfer.|Next steps: 1. Copy the booking code. 2. Send the booking to admin via WhatsApp. 3. After transferring, tap Upload transfer proof.
Kirim pesanan ke admin, transfer uang muka, lalu unggah buktinya di bawah.|Send the booking to admin, transfer the deposit, then upload the proof below.
Penting: jangan sampai lupa. Unduh atau tangkap layar kode ini. Kode dipakai untuk cek pesanan dan unggah bukti.|Important: don’t lose this. Download or screenshot the code. You need it to check your booking and upload proof.
Unduh kode booking|Download booking code
Belum terunduh, tangkap layar saja|Download failed, please take a screenshot
Pembayaran dan berkas|Payment and documents
Berkas dikirim ke admin.|Your file has been sent to the admin.
Testimoni Pelanggan|Customer Testimonials
Testimoni|Testimonials
Lihat testimoni lainnya|See more testimonials
Terima kasih atas kepercayaan Anda menggunakan layanan rental mobil kami.|Thank you for trusting our car rental service.
Tulis Testimoni|Write a Testimonial
Rating Anda|Your rating
Masukkan nama Anda...|Enter your name...
Ceritakan pengalaman atau kesan Anda di sini...|Tell us about your experience here...
✍️ Tulis testimoni|✍️ Write a testimonial
Nama Anda|Your name
Cerita Anda|Your story
Foto (boleh dikosongkan)|Photo (optional)
Saya setuju nama, cerita, dan foto ini ditampilkan di situs.|I agree to have this name, story and photo shown on the website.
Kirim testimoni|Send testimonial
Mengirim…|Sending…
Terima kasih. Testimoni Anda sudah tampil.|Thank you. Your testimonial is now live.
Belum terkirim. Coba lagi nanti.|Not sent. Please try again later.
Pesan kendaraan Anda|Book your vehicle
Isi data, pilih kendaraan dan tanggal, lalu kirim pesanan.|Fill in your details, choose a vehicle and dates, then send your booking.
Biaya dan pembayaran|Fees and payment
Uang muka|Deposit
Biaya sopir per hari|Driver fee per day
Biaya antar jemput|Pick-up and drop-off fee
Cara bayar|How to pay
Bagaimana aturan BBM?|What is the fuel policy?
Berapa denda kalau terlambat mengembalikan?|What is the late return fee?
Bagaimana kalau pesanan dibatalkan?|What if I cancel my booking?
Jaminan apa yang diminta?|What collateral is required?
Apakah boleh dibawa ke luar kota?|Can I take the vehicle out of town?
Silakan tanyakan ke admin lewat WhatsApp.|Please ask the admin on WhatsApp.
Bukti transfer|Transfer proof
Foto KTP (lepas kunci)|ID card photo (self-drive)
Foto SIM (lepas kunci)|Licence photo (self-drive)
Gagal menyimpan. Coba foto lain.|Could not save. Try another photo.
Isi kode booking yang benar dulu.|Enter a valid booking code first.
Rental Mobil & Motor|Car & Motorbike Rental
Dengan Sopir|With Driver
Antar Jemput Bandara|Airport Transfer
Antar Jemput Pelabuhan|Harbour Transfer
Wisata Malinau|Malinau Sightseeing
Bantuan WhatsApp|WhatsApp Support`.split("\n").map(x=>x.split("|")).concat(Object.values(DESK)));
const EN2=Object.fromEntries(`Pilih tanggal dan jam|Choose date and time
Min|Sun
Sen|Mon
Sel|Tue
Rab|Wed
Kam|Thu
Jum|Fri
Sab|Sat
Tanggal selesai (minimal 1 hari)|End date (at least 1 day)
Tanggal atau jam mulai sudah lewat. Pilih lagi.|That start date or time has passed. Please choose again.
Sewa minimal 1 hari: selesai paling cepat besok di jam yang sama.|Minimum rental is 1 day: the earliest end is the next day at the same time.
Sewa minimal 1 hari.|Minimum rental is 1 day.
Bulan sebelumnya|Previous month
Bulan berikutnya|Next month
Jam|Hour
Menit|Minute
Pilih dulu: dengan sopir atau tanpa sopir.|First choose: with driver or self-drive.
Pilih dulu: ambil di kantor atau diantar.|First choose: collect at office or delivery.
Pilih kendaraan dulu.|Please choose a vehicle first.
Sudah dipesan pada jadwal ini. Pilih kendaraan atau tanggal lain.|Already booked for these dates. Choose another vehicle or date.
Isi nama Anda.|Enter your name.
Isi nomor WhatsApp, contoh 081234567890.|Enter a WhatsApp number, e.g. 081234567890.
Tentukan titik jemput atau antar.|Set a pick-up or delivery point.
Pilih tanggal dan jam mulai.|Choose a start date and time.
Pilih tanggal dan jam selesai.|Choose an end date and time.
Perangkat ini tidak mendukung lokasi. Tempel tautan Google Maps saja.|This device does not support location. Paste a Google Maps link instead.
Perangkat ini tidak mendukung lokasi.|This device does not support location.
Mencari lokasi Anda…|Finding your location…
Izin lokasi ditolak. Aktifkan izin lokasi di browser, atau tempel tautan Google Maps.|Location permission denied. Allow it in your browser, or paste a Google Maps link.
Izin lokasi ditolak. Aktifkan di pengaturan browser.|Location permission denied. Enable it in your browser settings.
Lokasi belum terbaca. Coba lagi, atau tempel tautan Google Maps.|Location not found yet. Try again, or paste a Google Maps link.
Lokasi belum terbaca. Cari tempat atau ketuk peta.|Location not found yet. Search for a place or tap the map.
Peta gagal dimuat. Periksa internet, atau tempel tautan Google Maps.|The map failed to load. Check your internet, or paste a Google Maps link.
Pakai titik ini|Use this point
Titik terpasang. Ketuk "Cek di Maps" untuk memastikan.|Point set. Tap "Check on Maps" to confirm.
Titik saya|My point
Cari bandara, hotel, jalan…|Search airport, hotel, street…
Cari tempat|Search places
Cari|Search
Cari tempat atau ketuk peta|Search for a place or tap the map
Ketuk peta atau geser pin ke titik yang benar.|Tap the map or drag the pin to the right spot.
Mencari…|Searching…
Tanpa nama|Unnamed
Pilih salah satu hasil.|Choose one of the results.
Belum ada di peta gratis ini. Coba kata lain atau ketuk peta.|Not found on this free map. Try another word or tap the map.
Pencarian gagal. Periksa internet, lalu coba lagi.|Search failed. Check your internet and try again.
Perjalanan nyaman, sampai tujuan di Malinau dan sekitarnya.|A comfortable journey to your destination in and around Malinau.
Sewa dengan Sopir|Rental With Driver
Lepas Kunci|Self-Drive
Sewa Proyek|Project Rental
Jelajahi|Explore
Malinau, Kalimantan Utara|Malinau, North Kalimantan
Jalan Lebih Nyaman|Travel More Comfortably
Bersama Malinau Prestige|With Malinau Prestige
Armada Malinau Prestige|Malinau Prestige fleet
Hapus kendaraan terpilih|Remove selected vehicle
Isi nama dan cerita dulu.|Please enter your name and story first.
Testimoni Anda sudah tampil. Cerita Anda sangat berarti bagi kami. Sampai jumpa di perjalanan berikutnya bersama Malinau Prestige.|Your testimonial is now live. Your story means a lot to us. See you on your next trip with Malinau Prestige.
Foto tidak bisa dibaca.|The photo could not be read.
Gagal, coba lagi|Failed, please try again
Butuh apa?|What do you need?
Tanggal|Date
Kirim lewat WhatsApp|Send via WhatsApp
Alamat jemput dan tujuan|Pick-up address and destination
Mobil lepas kunci|Self-drive car
Mobil yang diinginkan|Preferred car
Ambil di kantor atau diantar ke mana|Collect at office, or deliver where?
Lokasi jemput dan tujuan|Pick-up location and destination
Tanya pesanan|Booking question
Kode booking (MP-...)|Booking code (MP-...)
Bulanan atau proyek|Monthly or project
Jumlah unit dan lama sewa|Number of vehicles and rental length
Foto sebelumnya|Previous photo
Foto berikutnya|Next photo
Tutup ×|Close ×
Contoh: berkas hanya tersimpan di perangkat ini, belum terkirim ke admin. Jangan pakai KTP atau SIM asli.|Demo: files are only saved on this device and are not sent to the admin. Do not use a real ID card or driving licence.
Belum bayar|Unpaid
Lunas|Paid
DP|Deposit paid
Kode tidak ditemukan.|Code not found.
Layanan|Services
Antar Jemput|Pick-up & Drop-off
Menyiapkan gambar kartu booking…|Preparing your booking card…
Belum terunduh, tangkap layar saja|Download failed, please take a screenshot
Berhasil|Success
Terjadi Kesalahan|Something Went Wrong
Informasi|Information
Data berhasil disimpan.|Your data has been saved.
Gagal tersambung ke database. Perubahan mungkin belum tersimpan online.|Could not connect to the database. Changes may not be saved online.
← Kembali ke Beranda|← Back to Home
Kendaraan siap jalan|Vehicles ready to go
Pilih tanggal, lalu cari mobil atau motor yang sesuai dengan keperluan Anda.|Choose your dates, then find the car or motorbike that suits your needs.
Teman perjalanan Anda di|Your travel partner in
Sewa mobil dan motor di Malinau.|Car and motorbike rental in Malinau.
Pilih cara berkendara yang pas|Choose how you want to travel
Dengan sopir atau lepas kunci, untuk urusan dinas, keluarga, maupun proyek di Malinau.|With a driver or self-drive, for work, family or projects in Malinau.
Dijemput begitu Anda tiba|Picked up as soon as you arrive
Kami antar jemput dari bandara, pelabuhan, atau alamat Anda. Tarif dikonfirmasi admin.|We pick you up from the airport, port or your address. Fares are confirmed by admin.
Jelajahi Bumi Intimung|Explore Bumi Intimung
Lihat tempat menarik di Malinau, lalu berangkat dengan kendaraan yang sesuai.|Discover places around Malinau, then set off in the right vehicle.
Ada yang ingin ditanyakan?|Have a question?
Jawaban singkat soal syarat dan cara sewa. Kalau belum terjawab, chat kami lewat WhatsApp.|Quick answers about requirements and renting. Still unsure? Chat with us on WhatsApp.
Reset|Reset`.split("\n").map(x=>x.split("|")));
for(const k in EN2)if(!EN[k])EN[k]=EN2[k];
const EN3=Object.fromEntries(`Temukan Kendaraan Pilihan Anda|Find the Vehicle for Your Trip
Jelajahi seluruh armada Malinau Prestige Rent untuk menemani perjalanan Anda.|Browse the whole Malinau Prestige Rent fleet for your journey.
Lihat semua armada|View the full fleet
Semua Armada|All Vehicles
Mobil|Car
Semua harga|All prices
Di bawah Rp 200.000|Under Rp 200.000
Di atas Rp 750.000|Over Rp 750.000
Semua status|All statuses
Disewa / tidak tersedia|Rented / unavailable
Urutan rekomendasi|Recommended order
Harga termurah|Lowest price
Harga termahal|Highest price
Cari nama kendaraan|Search vehicle name
Harga sewa|Rental price
Ketersediaan|Availability
Urutan|Sort order
Lengkapi tanggal mulai dan selesai. Selesai harus setelah mulai.|Fill in both start and end dates. The end must be after the start.
Tidak ada kendaraan yang cocok. Ubah pencarian atau filter.|No matching vehicles. Change your search or filters.
Sedang disewa|Currently rented
Tidak tersedia|Unavailable
Tersedia|Available
Kembali|Back
Hubungi Kami|Contact Us
Harga Sewa|Rental Price
/ Hari|/ Day
Untuk setiap 24 jam|For every 24 hours
Detail Kendaraan|Vehicle Details
Transmisi|Transmission
Automatic|Automatic
Manual|Manual
Bensin|Petrol
Solar|Diesel
Listrik|Electric
Bahan Bakar|Fuel
Kapasitas Penumpang|Passenger Capacity
Tahun Kendaraan|Vehicle Year
Tipe Kendaraan|Vehicle Type
Foto motor|Motorbike photos
Foto mobil|Car photos
Informasi motor|Motorbike information
Informasi mobil|Car information
Ketentuan Waktu Sewa|Rental Period Terms
1 Hari = 24 Jam|1 Day = 24 Hours
Waktu sewa dihitung sejak kendaraan diserahkan.|The rental period starts when the vehicle is handed over.
Perpanjangan|Extension
Hubungi admin sebelum masa sewa berakhir.|Contact our admin before the rental period ends.
Keterlambatan|Late Return
Dikenakan biaya tambahan sesuai ketentuan.|An extra fee applies according to our terms.
Persyaratan Sewa|Rental Requirements
Identitas diri (KTP)|Personal ID (KTP)
Konfirmasi jadwal pemesanan|Booking schedule confirmation
Ketentuan lain sesuai jenis penyewaan|Other terms depending on the rental type
Informasi Tambahan|Additional Information
sesuai kesepakatan|as agreed
jika ada pelanggaran ketentuan|if the terms are breached
Pesan Kendaraan Ini|Book This Vehicle
Lakukan pemesanan secara online|Book online
dengan mudah dan cepat.|quickly and easily.
Pesan Sekarang via WhatsApp|Book Now via WhatsApp
Belum ada foto|No photo yet
Lihat|Show
Tutup|Close
MPV terbaik untuk perjalanan keluarga dan perjalanan bisnis Anda.|The best MPV for your family and business trips.
Depan|Front
Kanan|Right
Belakang|Back
Interior|Interior
Utama|Main
Kendaraan ini sedang tidak tersedia.|This vehicle is currently unavailable.
Instagram belum tersedia|Instagram is not available yet
Facebook belum tersedia|Facebook is not available yet
YouTube belum tersedia|YouTube is not available yet
TikTok belum tersedia|TikTok is not available yet`.split("\n").map(x=>x.split("|")));
for(const k in EN3)if(!EN[k])EN[k]=EN3[k];
const POLA=[[/^(\d+) kendaraan, (\d+) tersedia (sekarang|di jadwal pilihan)$/,(x,a,b,c)=>a+" vehicles, "+b+" available "+(c=="sekarang"?"now":"for your dates")],[/^Mobil · (.+) · (\d+) (?:kursi|seats)$/,"Car · $1 · $2 seats"],[/^(Rp [\d.]+) \/ hari$/,"$1 / day"],[/^(\d+) Kursi$/,"$1 Seats"],[/^(\d+) Penumpang$/,"$1 Passengers"],[/^Lihat detail (.+)$/,"View details of $1"],[/^Foto (Depan|Kanan|Belakang|Interior|Utama)$/,(x,a)=>EN[a]+" photo"],[/^(Ketentuan BBM|Lokasi pengambilan|Biaya tambahan) ?: (.+)$/,(x,a,b)=>({"Ketentuan BBM":"Fuel policy","Lokasi pengambilan":"Pick-up location","Biaya tambahan":"Extra fees"})[a]+": "+ubahKata(b)],[/^(Dengan sopir|Lepas kunci): (.+)$/,(x,a,b)=>(a=="Dengan sopir"?"With driver: ":"Self-drive: ")+ubahKata(b)],[/^(.+) • (Perpanjangan) • (Keterlambatan)$/,(x,a)=>ubahKata(a)+" • Extension • Late Return"],[/^Masih ada (\d+) isian yang perlu dilengkapi\.$/,"$1 field(s) still need to be filled in."],[/^(.+) sudah disewa pada jadwal itu\. Pilih kendaraan lain\.$/,"$1 is already rented for those dates. Choose another vehicle."],[/^Jam (\d\d)$/,"Hour $1"],[/^Menit (\d\d)$/,"Minute $1"],[/^(\d) bintang$/,"$1 stars"],[/^(\d) dari 5 bintang$/,"$1 out of 5 stars"],[/^Terima kasih, (.+)!$/,"Thank you, $1!"],[/^Lokasi terpasang \(akurasi ± (\d+) m\)\. .*$/,'Location set (accuracy ± $1 m). Tap "Check on Maps" to confirm the point.'],[/^Lokasi masih kasar \(± (\d+) m\)\. .*$/,"Location is still rough (± $1 m). Drag the pin to the right spot."],[/^Menajamkan lokasi… \(± (\d+) m\)/,"Improving location accuracy… (± $1 m)"],[/^(\d+) tempat ditemukan\. .*$/,"$1 places found. Tap a blue dot or choose from the list."],[/^Kartu kode booking /,"Booking code card "],[/^Antar motor ke: /,"Deliver motorbike to: "],[/^Uang muka: /,"Deposit: "],[/^Cara bayar: /,"How to pay: "],[/^Jadwal: /,"Dates: "],[/^Bisa disewa lagi: /,"Available again: "],[/^Motor, /,"Motorbike, "],[/(\d+) kursi/g,"$1 seats"],[/\/hari/g,"/day"],[/^Mulai (?=Rp)/,"From "],[/^(\d+) hari$/,"$1 days"],[/ s\.d\. /g," to "],[/ · perkiraan /," · estimated "],[/ · Dibatalkan$/," · Cancelled"],[/^Foto (.+) belum tersedia$/,"Photo of $1 not available yet"],[/^Armada: (\d+) kendaraan, (\d+) tersedia\.$/,"Fleet: $1 vehicles, $2 available."],[/^(.+) tersimpan\. Status pembayaran: /,(x,n)=>(EN[n]||n)+" saved. Payment status: "],[/^Status pembayaran: /,"Payment status: "],[/Belum bayar$/,"Unpaid"],[/Lunas$/,"Paid"]];
const ubahKata=s=>{const t=s.trim();if(!t)return s;if(t.includes("\n")&&!EN[t]&&!(baca("terjemah",{})||{})[t])return s.replace(t,()=>t.split("\n").map(ubahKata).join("\n"));let e=EN[t]||(baca("terjemah",{})||{})[t];if(!e){const b=t.split(", ");e=b.length==2&&EN[b[0]]&&EN[b[1]]?EN[b[0]]+", "+EN[b[1]]:POLA.reduce((x,[a,c])=>x.replace(a,c),t)}return s.replace(t,()=>e)};
const simpanAttr=new WeakMap();
function terapkanAttr(r,aktif){[r,...r.querySelectorAll("*")].forEach(x=>["placeholder","aria-label","title","alt"].forEach(a=>{const v=x.getAttribute(a);if(v==null)return;const m=simpanAttr.get(x)||{};let c=m[a];if(!c||v!=c.out)c=m[a]={id:v,en:ubahKata(v)};c.out=c[aktif];simpanAttr.set(x,m);if(v!=c.out)x.setAttribute(a,c.out)}))}
let bahasa=baca("bahasa","id");const simpanan=new WeakMap();
const sw=el("div");sw.id="bhs";["id","en"].forEach(x=>{const t=tbl([x.toUpperCase(),()=>{bahasa=x;simpan("bahasa",x);terapkan()},""]);t.dataset.x=x;sw.append(t)});$("menu").after(sw);
function terapkan(){const aktif=location.hash=="#admin"||$("barTeks")?"id":bahasa;
[...document.body.children].filter(x=>!x.matches("script,style,#admin,#masukAdm")).forEach(r=>{terapkanAttr(r,aktif);const w=document.createTreeWalker(r,4);let t;while(t=w.nextNode()){if(t.parentElement.closest("script,style,.surat,#bhs,[contenteditable]"))continue;let s=simpanan.get(t);if(!s||t.nodeValue!=s.out){s={id:t.nodeValue,en:ubahKata(t.nodeValue)};simpanan.set(t,s)}let o=s[aktif];{const u=(baca("teks",{})||{})["k:"+s.id.trim()];if(u)o=s.id.replace(s.id.trim(),()=>aktif=="id"?u:(baca("terjemah",{})||{})[u]||s.en.trim())}const p=t.parentElement;if(V=="Motor"&&p.closest("#f,#lapis")&&!p.closest("#lapis .g")&&!p.closest("#jenisK,#jenisF,#saringK,.jdlk,form.langsung,.tk-makasih"))o=o.replace(/\b([Mm])obil atau motor\b/g,(x,h)=>h=="M"?"Motor":"motor").replace(/\bcar or motorbike\b/g,"motorbike").replace(/\bMobil\b/g,"Motor").replace(/\bmobil\b/g,"motor").replace(/\bCar\b/g,"Motorbike").replace(/\bcar\b/g,"motorbike");s.out=o;if(t.nodeValue!=o)t.nodeValue=o}});
sw.querySelectorAll("button").forEach(b=>b.className=b.dataset.x==bahasa?"on":"");document.documentElement.lang=aktif}
window.adaEN=t=>!!EN[t];
window.asliTeks=t=>{const s=simpanan.get(t);return s&&s.id};
new MutationObserver(terapkan).observe(document.body,{subtree:true,childList:true,characterData:true});addEventListener("hashchange",terapkan);terapkan();
})();
//@@
(()=>{const h=document.documentElement;h.classList.remove('muat');
if(location.pathname.startsWith('/admin'))return;h.classList.add('siap');
if(!window.IntersectionObserver||matchMedia('(prefers-reduced-motion: reduce)').matches)return;
const gaya=document.createElement('style');gaya.textContent='.tunggu{opacity:0}main{overflow-x:clip}';document.head.prepend(gaya);
const G={
naik:{opacity:0,translate:'0 40px'},kiri:{opacity:0,translate:'-70px 0'},kanan:{opacity:0,translate:'70px 0'},
besar:{opacity:0,scale:.82},balik:{opacity:0,transform:'perspective(800px) rotateX(-55deg)'},
buka:{clipPath:'inset(0 100% 0 0)'},putar:{opacity:0,rotate:'-5deg',translate:'0 50px'}};
/* [elemen, gerakan (bergantian), jeda antar elemen dalam ms] */
const aturan=[
['main section:not(.adm) h2',['buka'],0],
['#tentang .baris>div:first-child>:not(h2):not(a)',['kiri'],120],['#tfoto',['kanan'],0],
['#layanan .gb',['kiri','kanan'],0],['#layanan .baris>div:not(.gb)',['kanan','kiri'],0],
['#cara .alur li',['balik'],140],['#syarat .c',['kiri','kanan'],0],
['#antar .c',['putar'],130],['.gal figure',['besar'],90],['#faq details',['kanan'],90],
['#f, #armada .panggung, #cek .c',['naik'],0],['#halTentang .k, #perjalanan .b',['naik'],130],['footer',['naik'],0]];
setTimeout(()=>{const info=new Map();
const io=new IntersectionObserver(es=>{let antre=0;es.forEach(e=>{if(!e.isIntersecting)return;const x=e.target,[nama,jeda]=info.get(x);io.unobserve(x);
x.animate([G[nama],{opacity:1,translate:'0 0',scale:1,rotate:'0deg',transform:'none',clipPath:'inset(0 0 0 0)'}].map((k,i)=>i?Object.fromEntries(Object.keys(G[nama]).map(p=>[p,k[p]])):k),{duration:800,delay:jeda*antre++,easing:'cubic-bezier(.2,.7,.2,1)',fill:'backwards'});
x.classList.remove('tunggu')})},{rootMargin:'0px 0px -8% 0px'});
aturan.forEach(([pilih,gerak,jeda])=>document.querySelectorAll(pilih).forEach((x,i)=>{if(info.has(x))return;const r=x.getBoundingClientRect();if(r.height&&r.top<innerHeight)return;
info.set(x,[gerak[i%gerak.length],jeda]);x.classList.add('tunggu');
/* judul yang dipotong penuh tidak terdeteksi, jadi tetap diamati lewat opacity */io.observe(x)}))})})();
//@@
(()=>{
const lain=document.querySelector('[data-l=""]');
function lok(){const tombol=document.querySelectorAll("#antarMotor button")[1],ya=!$("jemput").readOnly&&(V!="Motor"||!!tombol&&tombol.classList.contains("on"));
["aksiTitik","lokasiInfo"].forEach(i=>$(i).classList.toggle("tampil",ya))}
/* peta untuk menaruh titik sendiri, pustaka peta baru dimuat saat dipakai */
const CDN="https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/";let muatan;
const muatPeta=()=>muatan||(muatan=new Promise((ok,gagal)=>{const c=document.createElement("link");c.rel="stylesheet";c.href=CDN+"leaflet.min.css";const j=document.createElement("script");j.src=CDN+"leaflet.min.js";j.onload=ok;j.onerror=()=>{muatan=null;j.remove();gagal()};document.head.append(c,j)}));
$("pilihPeta").onclick=async()=>{try{await muatPeta()}catch(e){return $("lokasiInfo").textContent="Peta gagal dimuat. Periksa internet, atau tempel tautan Google Maps."}
const d=el("dialog","","petaPilih"),area=el("div","","petaArea"),aksi=el("div","","petaAksi"),ada=$("jemput").value.match(/[?&]q=(-?[\d.]+),(-?[\d.]+)/);
let titik=null,pin=null,peta;
const pakai=tbl(["Pakai titik ini",()=>{$("jemput").value=`https://www.google.com/maps?q=${titik.lat.toFixed(6)},${titik.lng.toFixed(6)}`;$("jemput").dispatchEvent(new Event("input",{bubbles:true}));$("lokasiInfo").textContent='Titik terpasang. Ketuk "Cek di Maps" untuk memastikan.';tutupPeta()}]);
const tutupPeta=()=>{peta.remove();d.close();d.remove()};pakai.disabled=true;
const info=el("small",""),saya=tbl(["Titik saya",()=>cariSaya(),"in"]);
/* pantau GPS sampai 20 detik dan pakai pembacaan paling akurat; berhenti kalau pengguna memilih sendiri */
let pantau=null,waktu,lingkar=null;
const henti=()=>{if(pantau!==null)navigator.geolocation.clearWatch(pantau);pantau=null;clearTimeout(waktu);saya.disabled=false};
const cariSaya=()=>{if(!navigator.geolocation)return info.textContent="Perangkat ini tidak mendukung lokasi.";
henti();saya.disabled=true;info.textContent="Mencari lokasi Anda…";let terbaik=Infinity;
const selesai=()=>{henti();info.textContent=terbaik==Infinity?"Lokasi belum terbaca. Cari tempat atau ketuk peta.":terbaik>100?`Lokasi masih kasar (±${Math.round(terbaik)} m). Geser pin ke posisi yang benar.`:`Akurasi ±${Math.round(terbaik)} m. Geser pin kalau kurang pas.`};
pantau=navigator.geolocation.watchPosition(p=>{if(!d.isConnected)return henti();const m=p.coords.accuracy;if(m>=terbaik)return;terbaik=m;
const t=L.latLng(p.coords.latitude,p.coords.longitude);taruh(t);peta.setView(t,m>1000?14:m>200?16:18);
if(lingkar)lingkar.remove();lingkar=L.circle(t,{radius:m,weight:1,interactive:false}).addTo(peta);
info.textContent=`Menajamkan lokasi… (±${Math.round(m)} m)`;if(m<=20)selesai()},
e=>{if(e.code==1){henti();info.textContent="Izin lokasi ditolak. Aktifkan di pengaturan browser."}},{enableHighAccuracy:true,maximumAge:0});
waktu=setTimeout(selesai,20000)};
d.addEventListener("close",henti);
info.setAttribute("role","status");info.style.cssText="display:block;margin-bottom:8px";
aksi.append(saya,pakai,tbl(["Batal",tutupPeta,"in"]));const cari=el("div","","petaCari"),kata=el("input","","in"),hasilCari=el("div","","petaHasil");
kata.type="search";kata.placeholder="Cari bandara, hotel, jalan…";kata.enterKeyHint="search";kata.setAttribute("aria-label","Cari tempat");
/* saran saat mengetik (Photon), dan semua tempat sejenis untuk kata kategori (Overpass) */
const PUSAT=[3.5806,116.6394],titikCari=L.layerGroup(),JENIS={cafe:'amenity=cafe',kafe:'amenity=cafe',"warung kopi":'amenity=cafe',restoran:'amenity~"restaurant|fast_food"',"rumah makan":'amenity~"restaurant|fast_food"',hotel:'tourism~"hotel|guest_house"',penginapan:'tourism~"hotel|guest_house"',atm:'amenity=atm',bank:'amenity=bank',spbu:'amenity=fuel',"rumah sakit":'amenity=hospital',apotek:'amenity=pharmacy',masjid:'amenity=place_of_worship][religion=muslim',gereja:'amenity=place_of_worship][religion=christian'};
let urut=0,tunda;
const pergi=(lat,lon)=>{const t=L.latLng(lat,lon);taruh(t);peta.setView(t,17);hasilCari.replaceChildren();info.textContent="Geser pin kalau kurang pas."};
const daftar=h=>hasilCari.replaceChildren(...h.map(x=>tbl([x.nama,()=>pergi(x.lat,x.lon),"in"])));
const photon=async q=>{const r=await fetch(`https://photon.komoot.io/api/?limit=6&lat=${PUSAT[0]}&lon=${PUSAT[1]}&bbox=115.3,2,117.6,4.3&q=${encodeURIComponent(q)}`);if(!r.ok)throw 0;
return (await r.json()).features.map(f=>{const p=f.properties,[lon,lat]=f.geometry.coordinates;return{lat,lon,nama:[p.name||p.street,p.name&&p.street,p.district,p.city||p.county].filter(Boolean).join(", ")}}).filter(x=>x.nama)};
const sejenis=async j=>{const r=await fetch("https://overpass-api.de/api/interpreter",{method:"POST",body:new URLSearchParams({data:`[out:json][timeout:20];nwr[${j}](around:15000,${PUSAT});out center 40;`})});if(!r.ok)throw 0;
return (await r.json()).elements.map(e=>({lat:e.lat??e.center.lat,lon:e.lon??e.center.lon,nama:(e.tags&&e.tags.name)||"Tanpa nama"}))};
const jalankan=async lengkap=>{clearTimeout(tunda);const q=kata.value.trim(),no=++urut,j=lengkap&&Object.hasOwn(JENIS,q.toLowerCase())&&JENIS[q.toLowerCase()];
titikCari.clearLayers();if(q.length<3){hasilCari.replaceChildren();return}info.textContent="Mencari…";
try{const h=await(j?sejenis(j):photon(q));if(no!=urut||!d.isConnected)return;daftar(h);
info.textContent=h.length?(j?`${h.length} tempat ditemukan. Ketuk titik biru atau pilih dari daftar.`:"Pilih salah satu hasil."):"Belum ada di peta gratis ini. Coba kata lain atau ketuk peta.";
if(j&&h.length){titikCari.addTo(peta);h.forEach(x=>L.circleMarker([x.lat,x.lon],{radius:9,color:"#fff",weight:2,fillColor:"#0b74c9",fillOpacity:1,bubblingMouseEvents:false}).bindTooltip(document.createTextNode(x.nama).textContent.replace(/[<>&]/g,"")).on("click",()=>pergi(x.lat,x.lon)).addTo(titikCari));peta.fitBounds(h.map(x=>[x.lat,x.lon]),{maxZoom:16,padding:[30,30]})}}
catch(e){if(no==urut)info.textContent="Pencarian gagal. Periksa internet, lalu coba lagi."}};
const cariTempat=()=>jalankan(true);
kata.oninput=()=>{clearTimeout(tunda);urut++;tunda=setTimeout(()=>jalankan(false),450)};
const tombolCari=tbl(["Cari",cariTempat]);kata.onkeydown=e=>{if(e.key=="Enter"){e.preventDefault();cariTempat()}};cari.append(kata,tombolCari);
d.append(el("strong","Cari tempat atau ketuk peta"),cari,hasilCari,area,info,aksi);d.oncancel=e=>{e.preventDefault();tutupPeta()};document.body.append(d);d.showModal();
peta=L.map(area).setView(ada?[+ada[1],+ada[2]]:[3.5806,116.6394],ada?17:14);
const jalan=L.tileLayer("https://tile.openstreetmap.org/{z}/{x}/{y}.png",{maxZoom:19,attribution:"© OpenStreetMap"}).addTo(peta);
const satelit=L.tileLayer("https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}",{maxZoom:19,maxNativeZoom:17,attribution:"Citra © Esri, Maxar, Earthstar Geographics"});
const esri=n=>L.tileLayer(`https://server.arcgisonline.com/ArcGIS/rest/services/Reference/${n}/MapServer/tile/{z}/{y}/{x}`,{maxZoom:19,maxNativeZoom:17});
L.control.layers({"Peta":jalan,"Satelit":L.layerGroup([satelit,esri("World_Transportation"),esri("World_Boundaries_and_Places")])},null,{collapsed:false}).addTo(peta);
const taruh=p=>{titik=p;pakai.disabled=false;if(pin)return pin.setLatLng(p);
pin=L.marker(p,{draggable:true,icon:L.divIcon({className:"pinTitik",html:"",iconSize:[36,36],iconAnchor:[18,34]})}).addTo(peta);pin.on("dragend",()=>titik=pin.getLatLng().wrap())};
if(ada)taruh(L.latLng(+ada[1],+ada[2]));peta.on("click",e=>taruh(e.latlng.wrap()));
[area,cari,hasilCari].forEach(x=>["pointerdown","keydown"].forEach(n=>x.addEventListener(n,()=>{if(pantau!==null){henti();info.textContent="Ketuk peta atau geser pin ke titik yang benar."}},true)));
if(!ada)cariSaya()};
["click","change"].forEach(e=>document.addEventListener(e,()=>setTimeout(lok,80)));lok();
/* foto kendaraan terbang ke kotak detail, dan kembali saat ditutup (gaya sushi conveyor) */
const diam=matchMedia("(prefers-reduced-motion: reduce)");
/* buang ruang kosong di sekeliling foto, supaya ukuran kendaraan dan lingkaran selalu pas */
const hasil=new Map();
function pangkas(g){const src=g.getAttribute("src");if(hasil.has(src))return hasil.get(src);
let r={src,w:g.naturalWidth,h:g.naturalHeight,x:0,y:0,lw:1,lh:1};
try{const W=g.naturalWidth,H=g.naturalHeight,c=document.createElement("canvas");c.width=W;c.height=H;const k=c.getContext("2d",{willReadFrequently:true});k.drawImage(g,0,0);
const d=k.getImageData(0,0,W,H).data;let x0=W,y0=H,x1=-1,y1=-1;
for(let y=0;y<H;y++)for(let x=0;x<W;x++)if(d[(y*W+x)*4+3]>40){if(x<x0)x0=x;if(x>x1)x1=x;if(y<y0)y0=y;if(y>y1)y1=y}
const w=x1-x0+1,h=y1-y0+1;if(x1>=0&&(w<W||h<H)){const o=document.createElement("canvas");o.width=w;o.height=h;o.getContext("2d").drawImage(c,x0,y0,w,h,0,0,w,h);
r={src:o.toDataURL("image/webp",.92),w,h,x:x0/W,y:y0/H,lw:w/W,lh:h/H};hasil.set(r.src,{src:r.src,w,h,x:0,y:0,lw:1,lh:1})}}catch(e){}
hasil.set(src,r);return r}
/* letak gambar yang benar-benar tampil di dalam kotaknya (perbandingan tetap, tidak gepeng) */
function muat(kotak,w,h,bawah){const s=Math.min(kotak.width/w,kotak.height/h),lw=w*s,lh=h*s;return{left:kotak.left+(kotak.width-lw)/2,top:kotak.top+(kotak.height-lh)*(bawah?1:.5),width:lw,height:lh}}
function diBeranda(img){const p=pangkas(img),f=muat(img.getBoundingClientRect(),img.naturalWidth,img.naturalHeight);return{left:f.left+p.x*f.width,top:f.top+p.y*f.height,width:p.lw*f.width,height:p.lh*f.height}}
function diDetail(kotak,p){const r=kotak.getBoundingClientRect(),c=getComputedStyle(kotak),n=k=>parseFloat(c[k])||0;
return muat({left:r.left+n("paddingLeft"),top:r.top+n("paddingTop"),width:r.width-n("paddingLeft")-n("paddingRight"),height:r.height-n("paddingTop")-n("paddingBottom")},p.w,p.h,kotak.closest(".mbl"))}
function terbang(src,dari,ke,balik,selesai){const g=new Image();g.src=src;g.className="terbang";
Object.assign(g.style,{left:ke.left+"px",top:ke.top+"px",width:ke.width+"px",height:ke.height+"px"});
/* dari = posisi awal, ke = posisi akhir; skala lebar dan tinggi disamakan */
const k=dari.width/ke.width,dx=dari.left+dari.width/2-(ke.left+ke.width/2),dy=dari.top+dari.height/2-(ke.top+ke.height/2);
document.body.append(g);
g.animate([{transform:`translate(${dx}px,${dy}px) scale(${k})`},{transform:`translate(${dx/2}px,${dy/2-60}px) scale(${(k+1)/2*1.05}) rotate(${balik?3:-3}deg)`,offset:.5},{transform:"none"}],
{duration:balik?520:680,easing:"cubic-bezier(.22,.85,.3,1)",fill:"forwards"}).onfinish=()=>{selesai();g.remove()}}
/* geser kanan-kiri untuk ganti foto (urutan sama dengan tombol foto di bawahnya) */
function bisaGeser(m,kotak){const area=kotak.parentElement,foto=[...(m[5]?[{t:"Utama",src:m[5]}]:[]),...(m[7]||[])];if(foto.length<2)return;
area.classList.add("geser");const titik=el("div","","titikFoto");area.append(titik);
const bingkai=foto.map(f=>{const g=new Image();g.src=f.src;return g});let n=0,x0=null;
const tandai=i=>{n=i;[...titik.children].forEach((b,j)=>b.classList.toggle("on",j==i));area.classList.toggle("dalam",foto[i].t=="Dalam")};
const tampil=i=>{i=(i+foto.length)%foto.length;const g=bingkai[i];if(!g.complete||!g.naturalWidth)return;const img=new Image();img.alt=m[0]+" "+foto[i].t;img.src=m[1]=="Motor"?g.src:pangkas(g).src;kotak.replaceChildren(img);tandai(i);
if(!diam.matches)img.animate([{opacity:0},{opacity:1}],250)};
foto.forEach((f,i)=>{const b=tbl(["",()=>tampil(i),"titik"]);b.setAttribute("aria-label","Foto "+(i+1));titik.append(b)});tandai(0);
area.onpointerdown=e=>{x0=e.target.closest(".titikFoto")?null:e.clientX};area.onpointercancel=()=>x0=null;
area.onpointerup=e=>{if(x0===null)return;const d=e.clientX-x0;x0=null;if(Math.abs(d)>40)tampil(n+(d<0?1:-1))};
setTimeout(()=>$("lapis").querySelectorAll(".db .alat button").forEach((b,i)=>b.addEventListener("click",()=>tandai(i))))}
window.anim={pangkas,muat,diBeranda,terbang,diam};
const lama=detail;detail=(m,asal)=>{const img=$("foto").querySelector("img"),ada=img&&img.alt==m[0]&&img.complete&&img.naturalWidth,r=ada&&img.getBoundingClientRect(),dari=ada&&diBeranda(img),p=ada&&pangkas(img);
lama(m,asal);
const kotak=$("lapis").querySelector(".thumb");
if(m[1]!="Motor"){kotak.parentElement.classList.add("mbl");const ganti=g=>{if(g&&g.complete&&g.naturalWidth){const q=pangkas(g);if(q.src!=g.getAttribute("src"))g.src=q.src}};
kotak.addEventListener("load",e=>ganti(e.target),true);ganti(kotak.querySelector("img"))}
bisaGeser(m,kotak);
if(asal||diam.matches||!r||!r.width||r.bottom<0||r.top>innerHeight)return;
const bentuk=m[1]=="Motor"?{src:img.src,w:img.naturalWidth,h:img.naturalHeight}:p;
const asli=m[1]=="Motor"?muat(r,img.naturalWidth,img.naturalHeight):dari;
kotak.classList.remove("muncul");kotak.style.visibility="hidden";
$("lapis").animate([{backgroundColor:"#0000"},{backgroundColor:getComputedStyle($("lapis")).backgroundColor}],300);
terbang(bentuk.src,asli,diDetail(kotak,bentuk),false,()=>kotak.style.visibility="");
$("lapis").querySelector("button").onclick=()=>{const dariSini=diDetail(kotak,bentuk);tutup();
const kini=$("foto").querySelector("img");if(!kini||kini.alt!=m[0]||!kini.naturalWidth||dariSini.top+dariSini.height<0)return;
const tuju=m[1]=="Motor"?muat(kini.getBoundingClientRect(),kini.naturalWidth,kini.naturalHeight):diBeranda(kini);
if(tuju.top>innerHeight||tuju.top+tuju.height<0)return;kini.style.visibility="hidden";terbang(bentuk.src,dariSini,tuju,true,()=>kini.style.visibility="")}};
})();
//@@
document.addEventListener("click",e=>{const a=e.target.closest('#admin aside a,a[href="#beranda"],.bar a.logo');if(!a)return;e.preventDefault();$("lapis").hidden=true;location.hash="beranda";setTimeout(()=>scrollTo(0,0))});
//@@
(()=>{const motor=n=>(M.find(m=>m[0]==n)||[])[1]=="Motor";
function atur2(){const m=V=="Motor",[sopir,lepas]=["Dengan sopir","Lepas kunci"].map(v=>document.querySelector('[name=jenis][value="'+v+'"]'));
sopir.disabled=m;sopir.closest("label").style.opacity=m?.45:"";if(m&&!lepas.checked){sopir.dataset.tadi=sopir.checked?"sopir":"kosong";lepas.checked=true;atur()}else if(!m&&sopir.dataset.tadi){if(sopir.dataset.tadi=="sopir")sopir.checked=true;else lepas.checked=false;delete sopir.dataset.tadi;atur()}
const li=document.querySelector(".siap li:last-child"),t="SIM "+(m?"C":"A")+" yang masih berlaku";if(li&&!li.textContent.includes("SIM "+(m?"C":"A")))li.textContent=t}
["click","change"].forEach(e=>document.addEventListener(e,()=>setTimeout(atur2)));
document.addEventListener("change",e=>{const f=e.target.closest("form.langsung");if(!f)return;const [j,u]=f.querySelectorAll("select");if(e.target===j)return;if(motor(u.value))j.value="Lepas kunci";j.disabled=motor(u.value)});
const lama=surat;surat=p=>{lama(p);if(!motor(p.unit))return;const w=document.createTreeWalker($("lapis"),4);let t;while(t=w.nextNode())t.nodeValue=t.nodeValue.replace(/SIM A\b/g,"SIM C").replace(/\bMobil\b/g,"Motor").replace(/\bmobil\b/g,"motor")};
atur2()})();
//@@
(()=>{const motor=()=>M.filter(m=>m[1]=="Motor");
})();
//@@
(()=>{const bar=el("div","","pil");bar.id="jenisK";$("kat").before(bar);const h=$("tglArmada")||$("cariMobil");h.before(bar);
const motor=n=>(M.find(m=>m[0]==n)||[])[1]=="Motor";
const chip=el("div","","chip");chip.id="jenisF";document.querySelector("#f .pilihan").before(chip);["Mobil","Motor"].forEach(v=>chip.append(Object.assign(tbl([v,()=>{kunciJ=v;pilihV(v);sinkron();atur2Segar()},""]),{value:v})));
const atur2Segar=()=>$("f").dispatchEvent(new Event("change",{bubbles:true}));
function pilihV(v){V=v;k=v=="Motor"?"Motor":"Semua";n=0;if($("unit").value&&motor($("unit").value)!=(v=="Motor")){$("unit").value="";sinkron()}
[bar,chip].forEach(x=>x.querySelectorAll("button").forEach(b=>b.className=b.value==v?"on":""));$("cariMobil").value="";gambar();$("cariMobil").dispatchEvent(new Event("input"))}
["Mobil","Motor"].forEach(v=>bar.append(Object.assign(tbl([v,()=>pilihV(v),""]),{value:v})));
const form=()=>{const m=V=="Motor";document.querySelector("#f .pilihan").hidden=m};
["click","change"].forEach(e=>document.addEventListener(e,()=>setTimeout(form)));pilihV("Mobil")})();
//@@
(()=>{const rapikan=()=>{const w=document.createTreeWalker($("admin"),4),x=document.createTreeWalker($("lapis"),4);[w,x].forEach(j=>{let t;while(t=j.nextNode()){if(t.parentElement.closest("select,.surat,.db,.dh,script,style,#tabK,[data-p=lap],.lp-omset")||(j==x&&!$("lapis").querySelector("form.langsung")))continue;
const u=t.nodeValue.replace(/Motor(,| ·) 2 kursi/g,"Motor$1 matic").replace(/\bMobil\b/g,"Kendaraan").replace(/\bmobil\b/g,"kendaraan");if(u!=t.nodeValue)t.nodeValue=u}})};
[$("admin"),$("lapis")].forEach(r=>new MutationObserver(rapikan).observe(r,{childList:true,subtree:true,characterData:true}));rapikan()})();
//@@
(()=>{let J="Mobil";const isi=document.querySelector("#admin .isiadm"),bar=el("div");bar.id="tabK";
["Mobil","Motor"].forEach(v=>{const t=tbl([v,()=>{J=v;pisah()},""]);t.dataset.v=v;bar.append(t)});isi.prepend(bar);
const nama=motor=>M.filter(m=>(m[1]=="Motor")==motor).map(m=>m[0]);
function pisah(){const pakai=["cek","order","kal","arm"].includes(tab);bar.hidden=!pakai;
if(pakai){const h=isi.querySelector(`[data-p="${tab}"]`),wadah=h&&({cek:$("sedia"),order:$("q").parentElement,kal:h.querySelector(".am-saring"),arm:$("unitTabel")?.parentElement})[tab];
if(tab=="order"&&$("tabS")){if(bar.nextElementSibling!=$("tabS"))$("tabS").before(bar)}
else if(wadah&&bar.parentElement!=wadah){tab=="arm"?$("unitTabel").before(bar):wadah.prepend(bar)}}
const ini=nama(J=="Motor"),lain=pakai?nama(J!="Motor"):[];
isi.querySelectorAll("#kelola>*,tr,#pesanan>*,#dekat>*,details .alat,li").forEach(e=>{const t=e.textContent+" "+[...e.querySelectorAll("input")].map(x=>x.value).join(" ");e.classList.toggle("lain",lain.some(n=>t.includes(n))&&!ini.some(n=>t.includes(n)))});
bar.querySelectorAll("button").forEach(b=>{b.className=b.dataset.v==J?"on":"";const unit=nama(b.dataset.v=="Motor"),j=tab=="order"?P.filter(p=>p.status=="Menunggu"&&unit.includes(p.unit)).length:0,t=b.dataset.v+(j?j:"");if(b.textContent!=t){b.textContent=b.dataset.v;if(j){const x=el("b",String(j),"baru-merah");x.title=j+" pesanan baru";b.append(x)}}});
const k=$("bk");[...k.options].forEach(o=>o.hidden=o.disabled=(o.value=="Motor")!=(J=="Motor"));if(k.selectedOptions[0].disabled)k.value=J=="Motor"?"Motor":"MPV";
$("bs").hidden=J=="Motor";if(J=="Motor")$("bs").value=2;else if($("bs").value=="2")$("bs").value=""}
const adaBaru=j=>P.some(p=>p.status=="Menunggu"&&nama(j=="Motor").includes(p.unit));
window.amJenisBaru=()=>{const l=J=="Motor"?"Mobil":"Motor";if($("fs").value=="Menunggu"&&!adaBaru(J)&&adaBaru(l))bar.querySelector(`[data-v="${l}"]`).click()};
document.querySelector("#admin [data-t=order]").addEventListener("click",()=>setTimeout(window.amJenisBaru));
new MutationObserver(pisah).observe(isi,{childList:true,subtree:true});pisah()})();
//@@
(()=>{const bar=document.querySelector(".bar"),h=document.querySelector("header.hero");
function atur(){h.style.marginTop=h.hidden?"":-bar.offsetHeight+"px";bar.classList.toggle("atas",!h.hidden&&scrollY<40&&!$("menu").classList.contains("buka"))}
["scroll","resize","hashchange","click"].forEach(e=>addEventListener(e,()=>setTimeout(atur),{passive:true}));atur()})();
//@@
document.querySelector('#jenisF button[value="Mobil"]').addEventListener("click",()=>{const p=document.querySelector("#f .pilihan");p.classList.remove("lihat");void p.offsetWidth;p.classList.add("lihat")});
//@@
(()=>{const h=document.querySelector("header.hero"),set=document.querySelector('#admin [data-p="set"]');
const buat=(t,x)=>Object.assign(document.createElement(t),x);
const gaya=document.createElement("style");gaya.textContent=`
.vlatar.vlatar :is(video,img){position:absolute;inset:0;width:100%;height:100%;aspect-ratio:auto;opacity:0;transition:opacity 1.2s ease;object-fit:var(--fp,cover);object-position:var(--xp,50%) var(--yp,50%);transform-origin:var(--xp,50%) var(--yp,50%);scale:var(--zp,1)}
.vlatar.vlatar :is(video,img).aktif{opacity:1}
@media(max-width:700px){.vlatar.vlatar :is(video,img){object-fit:var(--fh,cover);object-position:var(--xh,50%) var(--yh,50%);transform-origin:var(--xh,50%) var(--yh,50%);scale:var(--zh,1)}}
#aturHero{display:flex;flex-direction:column;gap:10px}#aturHero[hidden]{display:none}
#aturHero .pil2{display:flex;flex-direction:row;gap:8px}#aturHero .pil2 button{flex:1;min-height:44px}#aturHero .pilih-on{background:#0b63d1;color:#fff}
#aturHero .kotakHero{display:block;position:relative;overflow:hidden;align-self:center;width:100%;border-radius:12px;background:#0a1a2e;touch-action:none;cursor:grab}
#aturHero .kotakHero.hp{width:min(100%,320px);aspect-ratio:390/600}#aturHero .kotakHero.pc{max-width:1000px;aspect-ratio:1360/560}
#aturHero .kotakHero :is(video,img){position:absolute;inset:0;width:100%;height:100%;max-width:none;pointer-events:none;user-select:none}
#aturHero .kotakHero::after{content:"";position:absolute;inset:0;pointer-events:none;background:linear-gradient(90deg,#07182cf2 0%,#07182cb8 45%,#07182c26 100%)}
#aturHero label{display:flex;flex-direction:column;gap:4px}#aturHero label.centang{flex-direction:row;align-items:center;gap:8px}#aturHero input[type=range]{width:100%}
#admin .baris2 .tmbl{display:flex;flex-direction:row;gap:6px;flex-wrap:wrap}`;document.head.append(gaya);
const d=buat("details",{className:"lipat",open:true}),isi=buat("div",{className:"c"}),
pilih=buat("input",{type:"file",multiple:true,accept:"image/*,video/mp4,video/webm",className:"in wide"}),hapus=buat("button",{type:"button",className:"in",textContent:"Hapus semua"}),daftarV=buat("div"),atur=buat("div",{id:"aturHero",hidden:true}),info=buat("p");
pilih.setAttribute("aria-label","Tambah foto atau video latar atas");info.setAttribute("role","status");
isi.append(buat("p",{textContent:"Tambahkan foto dan video sebanyak yang dimau, boleh dicampur. Video MP4 maksimal 50 MB (sebaiknya di bawah 10 MB). Tekan Atur posisi untuk menggeser tampilan di HP dan laptop."}),buat("label",{textContent:"Tambah foto atau video"}),pilih,daftarV,atur,info,hapus);
d.append(buat("summary",{textContent:"Foto latar atas (beranda)"}),isi);(set.querySelector(".petunjuk")||set.firstElementChild).after(d);
/* foto dan video disimpan di Supabase Storage supaya tampil di semua perangkat */
const kepalaAuth=()=>{const S=JSON.parse(sessionStorage.getItem("sesi")||"{}");return{apikey:window.SUPA.key,Authorization:"Bearer "+S.access_token}};
const berkas=p=>window.SUPA.url+"/storage/v1/object/rental-video/"+p;
let contoh=null;
/* banner halaman menu, dibuat di sini supaya bisa diisi video latar yang sama dengan Tentang Kami */
const spanduk=document.createElement("div");spanduk.id="spanduk";spanduk.className="tkepala";spanduk.hidden=true;
spanduk.innerHTML='<div class="w"><p><a href="#beranda">← Kembali ke Beranda</a></p><h1></h1><p></p></div>';document.querySelector("main").prepend(spanduk);
const AWAL={x:50,y:50,z:100,utuh:false};
const posisi=(f,dv)=>Object.assign({},AWAL,f.atur&&f.atur[dv]);
const pasangPosisi=(e,f)=>{for(const [dv,s] of [["hp","h"],["pc","p"]]){const v=posisi(f,dv);e.style.setProperty("--x"+s,v.x+"%");e.style.setProperty("--y"+s,v.y+"%");e.style.setProperty("--z"+s,v.z/100);e.style.setProperty("--f"+s,v.utuh?"contain":"cover")}};
const elemen=f=>{if(f.foto)return buat("img",{alt:""});const x=buat("video",{muted:true,playsInline:true,preload:"none"});x.setAttribute("muted","");x.setAttribute("playsinline","");return x};
const pemutar=[],putarDi=(wadah,list)=>{const kotak=buat("div",{className:"vlatar"});
const e=list.map(f=>{const x=elemen(f);x.dataset.u=f.url;pasangPosisi(x,f);if(!f.foto)x.loop=list.length==1;kotak.append(x);return x});
const awalan=window.videoAwal;if(wadah==h&&awalan){const induk=awalan.parentElement;if(!list[0].foto&&awalan.dataset.u==list[0].url){pasangPosisi(awalan,list[0]);awalan.loop=list.length==1;awalan.autoplay=false;e[0].replaceWith(awalan);e[0]=awalan}window.videoAwal=null;induk.remove()}
wadah.prepend(kotak);
let n=0,sejak=0;
const muat=i=>{const x=e[i];if(!x.getAttribute("src")){if(x.tagName=="VIDEO")x.preload="auto";x.src=list[i].url}};
const acak=()=>list.length<2?0:(n+1+Math.floor(Math.random()*(list.length-1)))%list.length;let berikut=acak();
const ganti=()=>{const lama=e[n];n=berikut;berikut=acak();muat(n);const baru=e[n];sejak=Date.now();if(baru.tagName=="VIDEO"){baru.currentTime=0;baru.play().catch(()=>{})}baru.classList.add("aktif");lama.classList.remove("aktif");muat(berikut);if(lama.tagName=="VIDEO")setTimeout(()=>{if(e[n]!=lama)lama.pause()},1300)};
const cek=setInterval(()=>{if(!kotak.offsetParent)return;const x=e[n];
if(!sejak){sejak=Date.now();muat(0);x.classList.add("aktif");muat(berikut)}
if(list.length>1&&Date.now()-sejak>1500&&(x.tagName=="IMG"?Date.now()-sejak>6000:x.error||x.ended||x.duration-x.currentTime<1.4||(x.paused&&Date.now()-sejak>8000)))ganti();
else if(x.tagName=="VIDEO"&&x.paused&&!x.ended)x.play().catch(()=>{})},300);
return()=>{clearInterval(cek);e.forEach(x=>x.pause&&x.pause());kotak.remove()}};
const ambilVideo=async()=>{try{return JSON.parse(localStorage.getItem("video"))||[]}catch(e){return[]}};
const simpanVideo=async l=>localStorage.setItem("video",JSON.stringify(l));
const buang=async l=>{for(const f of l)if(f.path)await fetch(berkas(f.path),{method:"DELETE",headers:kepalaAuth()}).catch(()=>{})};
const fotoLama=()=>{try{return localStorage.getItem("fotoLatar")||""}catch(e){return""}};
const aturLatar=()=>{try{return JSON.parse(localStorage.getItem("latarAtur"))||{}}catch(e){return{}}};
/* foto tunggal versi lama tetap tampil dan bisa diatur posisinya */
const semuaItem=async()=>{const l=await ambilVideo(),v=fotoLama();return l.length||!v?l:[{name:"Foto latar",url:v,foto:1,lama:1,atur:aturLatar().beranda}]};

/* ---- editor posisi ---- */
let dipilih=null,draf={},dv=innerWidth<=700?"hp":"pc",media=null,awal=null;
const pil=buat("div",{className:"pil2"}),kotakHero=buat("div",{}),zoom=buat("input",{type:"range",min:100,max:300}),sx=buat("input",{type:"range",min:0,max:100}),sy=buat("input",{type:"range",min:0,max:100}),utuh=buat("input",{type:"checkbox"}),judulAtur=buat("strong",{}),statusAtur=buat("p",{});statusAtur.setAttribute("role","status");
const tombolDv=[["hp","Atur untuk HP"],["pc","Atur untuk laptop"]].map(([k,t])=>{const b=buat("button",{type:"button",textContent:t,onclick:()=>{dv=k;gambarAtur()}});b.dataset.d=k;pil.append(b);return b});
const geserL=(t,x)=>{const l=buat("label",{textContent:t});l.append(x);return l};
const lUtuh=buat("label",{className:"centang"});lUtuh.append(utuh,"Tampilkan utuh (tidak dipotong)");
const simpanPos=buat("button",{type:"button",className:"btn",textContent:"Simpan posisi"}),reset=buat("button",{type:"button",className:"in",textContent:"Kembalikan ke tengah"});
const aksiPos=buat("div",{className:"pil2"});aksiPos.append(simpanPos,reset);
atur.append(judulAtur,pil,kotakHero,buat("small",{textContent:"Geser gambar di kotak dengan jari atau mouse. Bagian gelap di kiri adalah tempat tulisan. Pratinjau ini perkiraan."}),lUtuh,geserL("Perbesar",zoom),geserL("Kiri ↔ kanan",sx),geserL("Atas ↔ bawah",sy),aksiPos,statusAtur);
function gambarAtur(){const v=draf[dv];kotakHero.className="kotakHero "+dv;tombolDv.forEach(b=>b.className=b.dataset.d==dv?"in pilih-on":"in");zoom.value=v.z;sx.value=v.x;sy.value=v.y;utuh.checked=v.utuh;
if(media)Object.assign(media.style,{objectFit:v.utuh?"contain":"cover",objectPosition:v.x+"% "+v.y+"%",transformOrigin:v.x+"% "+v.y+"%",scale:String(v.z/100)})}
const berubah=()=>{gambarAtur();statusAtur.textContent="Belum disimpan."};
zoom.oninput=()=>{draf[dv].z=+zoom.value;berubah()};sx.oninput=()=>{draf[dv].x=+sx.value;berubah()};sy.oninput=()=>{draf[dv].y=+sy.value;berubah()};utuh.onchange=()=>{draf[dv].utuh=utuh.checked;berubah()};
kotakHero.onpointerdown=e=>{awal=[e.clientX,e.clientY];kotakHero.setPointerCapture(e.pointerId)};
kotakHero.onpointerup=kotakHero.onpointercancel=()=>awal=null;
kotakHero.onpointermove=e=>{if(!awal||!media)return;const nw=media.videoWidth||media.naturalWidth,nh=media.videoHeight||media.naturalHeight;if(!nw)return;const v=draf[dv],W=kotakHero.clientWidth,H=kotakHero.clientHeight,c=(v.utuh?Math.min:Math.max)(W/nw,H/nh)*v.z/100;
const g=(k,selisih,sisa)=>{if(Math.abs(sisa)>1)v[k]=Math.round(Math.max(0,Math.min(100,v[k]-selisih/sisa*100))*10)/10};
g("x",e.clientX-awal[0],nw*c-W);g("y",e.clientY-awal[1],nh*c-H);awal=[e.clientX,e.clientY];berubah()};
function buka2(f){dipilih=f.url;draf={hp:posisi(f,"hp"),pc:posisi(f,"pc")};media=elemen(f);if(!f.foto){media.loop=media.autoplay=true;media.preload="auto"}media.src=f.url;kotakHero.replaceChildren(media);if(!f.foto)media.play().catch(()=>{});judulAtur.textContent="Atur posisi: "+(f.name||"Video");statusAtur.textContent="";atur.hidden=false;gambarAtur();atur.scrollIntoView({block:"nearest"})}
const tutupAtur=()=>{dipilih=media=null;kotakHero.replaceChildren();atur.hidden=true};
reset.onclick=()=>{draf[dv]={...AWAL};berubah()};
simpanPos.onclick=async()=>{const list=await ambilVideo(),f=list.find(x=>x.url==dipilih),pos={hp:draf.hp,pc:draf.pc};
if(f){f.atur=pos;await simpanVideo(list)}else localStorage.setItem("latarAtur",JSON.stringify({...aturLatar(),beranda:pos}));
await pasang();statusAtur.textContent="Posisi disimpan."};

async function pasang(){const v=fotoLama(),list=await semuaItem();
if(contoh===null)contoh=v?"":h.style.backgroundImage;h.style.backgroundImage=v?`url("${v}")`:contoh;
pemutar.splice(0).forEach(stop=>stop());
const hal=$("halTentang"),kepala=hal.querySelector(".tkepala");hal.style.setProperty("--foto",h.style.backgroundImage||"none");
if(list.length){h.querySelectorAll(":scope>video").forEach(x=>x.remove());h.style.backgroundImage="none";pemutar.push(putarDi(h,list),putarDi(kepala,list),putarDi($("spanduk"),list))}
if(dipilih&&!list.some(f=>f.url==dipilih))tutupAtur();
daftarV.replaceChildren(...list.map((f,n)=>{const r=buat("div",{className:"baris2"}),t=buat("div",{className:"tmbl"});
const naik=buat("button",{type:"button",className:"in",textContent:"↑",disabled:!n,onclick:async()=>{const l=await ambilVideo();[l[n-1],l[n]]=[l[n],l[n-1]];await simpanVideo(l);await pasang()}});naik.setAttribute("aria-label","Naikkan urutan");
const buangB=dua(buat("button",{type:"button",className:"in",textContent:"Hapus",onclick:async()=>{try{if(f.lama)localStorage.removeItem("fotoLatar");else{const l=await ambilVideo(),x=l.splice(n,1);await simpanVideo(l);await buang(x)}await pasang();info.textContent="Dihapus."}catch(e){info.textContent="Gagal menghapus."}}}));
t.append(buat("button",{type:"button",className:"btn",textContent:"Atur posisi",onclick:()=>buka2(f)}),naik,buangB);
r.append(buat("span",{textContent:(n+1)+". "+(f.foto?"Foto: ":"Video: ")+(f.name||"")}),t);return r}));
hapus.hidden=!list.length}
const bisaDiputar=f=>new Promise(ok=>{const t=buat("video",{muted:true,preload:"auto"}),u=URL.createObjectURL(f),selesai=x=>{URL.revokeObjectURL(u);ok(x)};t.onloadeddata=()=>selesai(t.videoWidth>0);t.onerror=()=>selesai(false);t.src=u});
const kecilkan=async f=>{const g=await createImageBitmap(f),k=Math.min(1,1920/g.width),c=buat("canvas",{width:g.width*k,height:g.height*k});c.getContext("2d").drawImage(g,0,0,c.width,c.height);return new Promise((ok,no)=>c.toBlob(b=>b?ok(b):no(),"image/jpeg",.85))};
let urutan=0;
const unggah=async(isiBerkas,tipe,akhiran)=>{const path=Date.now()+"-"+urutan+++akhiran,r=await fetch(berkas(path),{method:"POST",headers:{...kepalaAuth(),"Content-Type":tipe,"cache-control":"max-age=31536000"},body:isiBerkas});if(!r.ok)throw new Error(await r.text());return{path,url:window.SUPA.url+"/storage/v1/object/public/rental-video/"+path}};
pilih.onchange=async()=>{const files=[...pilih.files];if(!files.length)return;info.textContent="Menyimpan…";pilih.disabled=true;const gagal=[];let baru=0;
const list=await ambilVideo(),v=fotoLama();
/* foto lama ikut dipindah ke daftar supaya tidak hilang saat menambah */
if(v&&!list.length)try{list.push({name:"Foto latar",foto:1,atur:aturLatar().beranda,...await unggah(await(await fetch(v)).blob(),"image/webp",".webp")})}catch(e){gagal.push("foto lama")}
for(const f of files){try{if(f.type.startsWith("video/")){if(f.size>50e6)gagal.push(f.name+" (lebih dari 50 MB)");else if(!await bisaDiputar(f))gagal.push(f.name+" (format tidak didukung, ubah ke MP4 H.264)");else{list.push({name:f.name,...await unggah(f,f.type,f.type=="video/webm"?".webm":".mp4")});baru++}}
else{let b;try{b=await kecilkan(f)}catch(e){gagal.push(f.name+" (foto tidak terbaca, pakai JPG, PNG, atau WebP)");continue}list.push({name:f.name,foto:1,...await unggah(b,"image/jpeg",".jpg")});baru++}}
catch(e){console.error(e);gagal.push(f.name+" (gagal diunggah, muat ulang halaman lalu coba lagi)")}}
if(baru){try{await simpanVideo(list);if(v&&!gagal.includes("foto lama"))localStorage.removeItem("fotoLatar");await pasang()}catch(e){gagal.push("penyimpanan daftar")}}
info.textContent=(baru?baru+" berkas ditambahkan. ":"")+(gagal.length?"Tidak masuk: "+gagal.join(", "):"");pilih.value="";pilih.disabled=false};
hapus.onclick=async()=>{try{localStorage.removeItem("fotoLatar");const bekas=await ambilVideo();await simpanVideo([]);await buang(bekas)}catch(e){}await pasang();info.textContent="Foto dan video dihapus."};
dua(hapus);
addEventListener("storage",e=>{if(e.key!="pesanan")pasang()});pasang()})();
//@@
(()=>{const hal=$("halTentang"),main=document.querySelector("main"),h=document.querySelector("header.hero");let aktif=false;
/* menu yang dibuka sebagai halaman sendiri: [judul, kalimat pembuka] */
const HAL={
testimoni:["Testimoni Pelanggan",""],
pesan:["Pesan kendaraan Anda","Isi data, pilih kendaraan dan tanggal, lalu kirim pesanan."],
armada:["Kendaraan siap jalan","Pilih tanggal, lalu cari mobil atau motor yang sesuai dengan keperluan Anda."],
layanan:["Pilih cara berkendara yang pas","Dengan sopir atau lepas kunci, untuk urusan dinas, keluarga, maupun proyek di Malinau."],
antar:["Dijemput begitu Anda tiba","Kami antar jemput dari bandara, pelabuhan, atau alamat Anda. Tarif dikonfirmasi admin."],
wisata:["Jelajahi Bumi Intimung","Lihat tempat menarik di Malinau, lalu berangkat dengan kendaraan yang sesuai."],
faq:["Ada yang ingin ditanyakan?","Jawaban singkat soal syarat dan cara sewa. Kalau belum terjawab, chat kami lewat WhatsApp."]};
const spanduk=$("spanduk");
const foto=()=>{try{const v=localStorage.getItem("fotoLatar")||(JSON.parse(localStorage.getItem("posterVideo"))||{}).g;return v?`url("${v}")`:"none"}catch(e){return "none"}};
const tersimpan=()=>{try{return JSON.parse(localStorage.getItem("spanduk"))||{}}catch(e){return {}}};
const teksHal=id=>{const t=tersimpan()[id]||[];return[t[0]||HAL[id][0],t[1]||HAL[id][1]]};
hal.querySelector(".tkepala p a").textContent="← Kembali ke Beranda";
const set=document.querySelector('#admin [data-p="set"]');
if(set){const kartu=document.createElement("div");kartu.className="c blk";
kartu.innerHTML='<h3>Teks banner halaman</h3><label>Halaman<select class="in wide"></select></label><label>Judul<input class="in wide" maxlength="60"></label><label>Kalimat pembuka<textarea class="in wide" rows="3" maxlength="200"></textarea></label><button type="button" class="btn">Simpan teks</button> <small role="status"></small>';
const pilih=kartu.querySelector("select"),judul=kartu.querySelector("input"),kalimat=kartu.querySelector("textarea"),status=kartu.querySelector("small");
for(const [k,n] of [["pesan","Pesan"],["armada","Armada"],["layanan","Layanan"],["antar","Antar Jemput"],["wisata","Wisata"],["faq","FAQ"]])pilih.add(new Option(n,k));
const muat=()=>{[judul.value,kalimat.value]=teksHal(pilih.value);status.textContent=""};pilih.onchange=muat;muat();
kartu.querySelector("button").onclick=()=>{const semua=tersimpan();semua[pilih.value]=[judul.value.trim(),kalimat.value.trim()];localStorage.setItem("spanduk",JSON.stringify(semua));muat();status.textContent="Disimpan. Kolom kosong kembali ke teks bawaan."};
set.append(kartu)}
function lihat(){const id=location.hash.slice(1),c=id=="tentang",isi=Object.hasOwn(HAL,id)?teksHal(id):null;
if(!c&&!isi&&!aktif){hal.hidden=true;return}aktif=c||!!isi;spanduk.hidden=!isi||id=="testimoni";spanduk.classList.toggle("tanpa",id=="armada");
if(aktif){[...main.children].forEach(x=>x.hidden=!(c?x==hal:x==spanduk&&id!="testimoni"||x.id==id));h.hidden=true;
if(c){hal.style.setProperty("--foto",foto());$("waTentang").href="https://wa.me/"+WA}
else{spanduk.style.setProperty("--foto",foto());spanduk.querySelector("h1").textContent=isi[0];spanduk.querySelector("h1+p").textContent=isi[1]}
scrollTo(0,0)}
else{hal.hidden=true;const cek=id=="cek",adm=id=="admin";[...main.children].forEach(x=>{if(x!=hal&&x.tagName=="SECTION")x.hidden=cek?x.id!="cek":x.id=="cek"});h.hidden=cek||adm;const t=!cek&&!adm&&id&&$(id);t&&t.scrollIntoView()}}
addEventListener("hashchange",lihat);lihat()})();
//@@
(()=>{const d=$("produk");d.querySelector("summary").addEventListener("click",e=>e.stopPropagation());
d.querySelectorAll("[data-pr]").forEach(a=>a.addEventListener("click",e=>{e.preventDefault();d.open=false;const p=a.dataset.pr;
if(p=="wa"){window.open("https://wa.me/"+WA+"?text="+encodeURIComponent("Halo, saya ingin menanyakan sewa bulanan atau proyek."),"_blank");return}
location.hash="pesan";setTimeout(()=>{document.querySelector(`#jenisF button[value="${p=="Motor"?"Motor":"Mobil"}"]`).click();
setTimeout(()=>{if(p!="Motor")document.querySelector(`[name=jenis][value="${p}"]`).click();$("pesan").scrollIntoView()},60)},80)}));
document.addEventListener("click",e=>{if(!d.contains(e.target))d.open=false})})();
/* link layanan di bagian bawah web mengikuti menu Produk */
document.addEventListener("click",e=>{const a=e.target.closest("[data-kaki]");if(!a)return;const m=document.querySelector(`#produk [data-pr="${a.dataset.kaki}"]`);if(m){e.preventDefault();e.stopPropagation();m.click()}},true);
//@@
(()=>{const t=$("tentang"),kiri=t.querySelector(".baris>div"),p=kiri.querySelectorAll("p"),kartu=t.querySelector(".g"),hal=$("halTentang");
const tmb=Object.assign(document.createElement("a"),{className:"btn",href:"#tentang",textContent:"Lihat selengkapnya"});tmb.style.marginTop="18px";
/* tetap terbuka walau alamat sudah #tentang */
tmb.addEventListener("click",e=>{e.preventDefault();if(location.hash=="#tentang")dispatchEvent(new HashChangeEvent("hashchange"));else location.hash="tentang"});
p[1].hidden=true;kiri.append(tmb);
hal.querySelector(".biru").before(kartu);kartu.classList.add("w");kartu.style.paddingBottom="56px";
hal.querySelectorAll(":scope>.w.dua p").forEach((x,i)=>{if(i<2&&p[i])x.innerHTML=p[i].innerHTML});
const gaya=document.createElement("style");gaya.textContent="#tfoto:not(:has(img)){display:none}#halTentang>.g .c{border:0;border-left:4px solid var(--blue);box-shadow:0 10px 28px #07182c14}";document.body.append(gaya)})();
//@@
(()=>{let antar=null,dulu=false;window.resetLokasi=()=>{antar=null;setTimeout(atur3)};window.belumLokasi=()=>V=="Motor"&&antar===null;
const judul=el("strong","Mau ambil motor di mana?"),ringkas=el("p","","ringkas-lokasi");ringkas.setAttribute("role","status");$("f").querySelector("button.btn:last-of-type");const box=Object.assign(document.createElement("div"),{id:"antarMotor"}),ket=Object.assign(document.createElement("small"),{textContent:"Biaya antar motor dikonfirmasi admin."});
const tombol=["Ambil di kantor","Diantar ke alamat"].map((t,i)=>{const b=tbl([t,()=>{antar=i==1;atur3()},""]);box.append(b);return b});box.prepend(judul);box.append(ket);$("isian").prepend(box);
[...$("f").querySelectorAll("button")].find(b=>b.textContent.trim()=="Pesan Sekarang")?.before(ringkas);
function atur3(){const m=V=="Motor",d=m&&antar,j=$("jemput");box.hidden=!m;ket.hidden=!d;tombol.forEach((b,i)=>{b.className=antar!==null&&(i==1)==antar?"on":"";b.setAttribute("aria-pressed",b.className=="on")});
$("isian").classList.toggle("belum-lokasi",m&&antar===null);
const jv=$("f").elements.jenis.value,t=m?antar===null?"":antar?"Pengantaran: ke alamat Anda":"Pengambilan: Kantor Rental Malinau Prestige":jv=="Dengan sopir"?"Penjemputan: di lokasi yang Anda tentukan":jv?"Pengambilan: Kantor Rental Malinau Prestige":"";ringkas.hidden=!t;
if(ringkas.textContent!=t)ringkas.textContent=t;
$("kantor").classList.toggle("diantar",d);const l=$("lj");
if(d){$("wj").hidden=false;j.readOnly=false;if(j.value==KANTOR)j.value="";if(!dulu)l.textContent="Alamat pengantaran"}
else if(dulu){l.textContent="Titik jemput";atur()}dulu=d}
["click","change"].forEach(e=>document.addEventListener(e,()=>setTimeout(atur3,30)));atur3();
const motor=p=>(M.find(m=>m[0]==p.unit)||[])[1]=="Motor";
const wa=linkWA;linkWA=p=>{if(!motor(p))return wa(p);if(p.antar===undefined){p.antar=antar?$("jemput").value.trim():"";simpan("pesanan",P)}
if(LOK()=="en-GB")return wa(p)+(p.antar?encodeURIComponent("\nDeliver motorbike to: "+p.antar):"");let u=wa(p).replace(encodeURIComponent("\nMobil: "),encodeURIComponent("\nMotor: "));return u+(p.antar?encodeURIComponent("\nMotor diantar ke: "+p.antar):"")};
const k=kartu;kartu=p=>{const r=k(p);if(p.antar&&!p.jemput)r.append(el("p","Antar motor ke: "+p.antar));return r};admin()})();
//@@
/* GAMBAR CONTOH: hapus seluruh blok ini kalau foto asli sudah lengkap */
(()=>{M.forEach(m=>{if(String(m[5]).includes("image/svg+xml"))m[5]=""});
$("tfoto").dataset.s="";gambar();$("cariMobil").dispatchEvent(new Event("input"));admin()})();
//@@
(()=>{const buat=(t,x)=>Object.assign(document.createElement(t),x),panel=$("isiHal"),hal=$("halTentang");
let D=baca("profil",{});const biru=hal.querySelector(".biru"),teks=biru.querySelectorAll(".k p"),asal=[...teks].map(x=>x.textContent);
const jalan=buat("div",{id:"perjalanan",className:"w dua"}),isiJ=buat("div");jalan.style.paddingBlock="56px";const kiriJ=buat("div"),ceritaJ=buat("p"),ceritaAsal="Kami melayani sewa mobil dan motor di Malinau untuk urusan dinas, proyek, dan keluarga. Berikut perjalanan kami dari tahun ke tahun.";ceritaJ.style.cssText="margin-top:16px;line-height:1.8;max-width:46ch;white-space:pre-line";kiriJ.append(buat("h2",{textContent:"Perjalanan Kami"}),ceritaJ);jalan.append(kiriJ,isiJ);biru.after(jalan);
const gb=[...document.querySelectorAll("#layanan .gb")],gbAsal=gb.map(x=>x.style.backgroundImage);
function tampil(){[D.visi,D.misi].forEach((v,i)=>{const t=v||asal[i];if(teks[i].dataset.t!==t){teks[i].dataset.t=t;if(i)teks[i].replaceChildren(...t.split("\n").filter(x=>x.trim()).map(x=>buat("span",{textContent:x.trim()})));else teks[i].textContent=t}});
biru.style.setProperty("--latar",D.fotoVisi?`url("${D.fotoVisi}")`:"linear-gradient(#0b4a8c,#0b4a8c)");
const l=(D.jalan||[]).filter(x=>x[0]||x[1]);jalan.hidden=!l.length;ceritaJ.textContent=D.cerita||ceritaAsal;$("kakiHak").textContent=D.kaki&&D.kaki!="Malinau Prestige Rent Car · Malinau, Kalimantan Utara"?D.kaki:"© "+new Date().getFullYear()+" Malinau Prestige Rent Car. All Rights Reserved.";isiJ.replaceChildren(...l.map(([t,c])=>{const r=buat("div",{className:"b"});r.append(buat("b",{textContent:t}),buat("span",{textContent:c}));return r}));
gb.forEach((x,i)=>x.style.backgroundImage=D["foto"+i]?`url("${D["foto"+i]}")`:gbAsal[i])}
const info=buat("p");info.setAttribute("role","status");
function simpanD(){try{localStorage.setItem("profil",JSON.stringify(D));info.textContent="Tersimpan."}catch(e){info.textContent="Gagal menyimpan. Foto terlalu besar."}tampil()}
const lipat=(judul,buka)=>{const d=buat("details",{className:"lipat",open:!!buka}),c=buat("div",{className:"c"});d.append(buat("summary",{textContent:judul}),c);return[d,c]};
const [dFoto,cFoto]=lipat("2. Foto Layanan Kami"),[dT,cT]=lipat("3. Tentang Kami: foto, visi, dan misi"),[dJ,cJ]=lipat("4. Tentang Kami: perjalanan kami"),[dL,cL]=lipat("5. Galeri wisata, antar jemput, FAQ, syarat, testimoni");
["Foto Sewa Dengan Sopir","Foto Sewa Lepas Kunci"].forEach((n,i)=>{const l=buat("label",{textContent:n}),x=buat("input",{type:"file",accept:"image/*",className:"in"}),pv=buat("div",{className:"pv-layanan"}),segar=()=>{const u=D["foto"+i];pv.style.backgroundImage=u?`url("${u}")`:"";pv.textContent=u?"":"Belum ada foto";h.hidden=!u},h=buat("button",{type:"button",className:"in hapus",textContent:"Hapus foto",onclick:()=>{delete D["foto"+i];simpanD();segar()}});l.append(x);cFoto.append(pv,l,dua(h));segar();dFoto.addEventListener("toggle",segar);
x.onchange=()=>x.files[0]&&createImageBitmap(x.files[0]).then(g=>{const k=Math.min(1,900/g.width),c=buat("canvas",{width:g.width*k,height:g.height*k});c.getContext("2d").drawImage(g,0,0,c.width,c.height);D["foto"+i]=c.toDataURL("image/webp",.8);simpanD();segar()}).catch(()=>info.textContent="Foto tidak bisa dibaca.")});
[["visi","Visi"],["misi","Misi"]].forEach(([k,n],i)=>{const l=buat("label",{textContent:i?n+" (satu baris = satu poin)":n}),x=buat("textarea",{className:"in",rows:i?4:2,value:D[k]||asal[i]});x.onchange=()=>{D[k]=x.value.trim();simpanD()};l.append(x);cT.append(l)});
function unggah(kunci,judul,lebar){const lab=buat("label",{textContent:judul}),isi=buat("input",{type:"file",accept:"image/*",className:"in"}),lihat=buat("img",{alt:judul}),status=buat("p"),hapus=buat("button",{type:"button",className:"in hapus",textContent:"Hapus foto",onclick:()=>{delete D[kunci];simpanD();gambar();segar();status.textContent="Foto dihapus."}});
status.setAttribute("role","status");const segar=()=>{lihat.hidden=hapus.hidden=!D[kunci];if(D[kunci])lihat.src=D[kunci]};
isi.onchange=()=>isi.files[0]&&createImageBitmap(isi.files[0]).then(g=>{const k=Math.min(1,lebar/g.width),c=buat("canvas",{width:g.width*k,height:g.height*k});c.getContext("2d").drawImage(g,0,0,c.width,c.height);D[kunci]=c.toDataURL("image/webp",.8);simpanD();gambar();segar();status.textContent=info.textContent=="Tersimpan."?"✓ Foto tersimpan.":info.textContent;isi.value=""}).catch(()=>status.textContent="Foto tidak bisa dibaca. Coba file JPG, PNG, atau WebP.");
lab.append(isi);cT.append(lab,lihat,status,dua(hapus));segar()}
unggah("fotoTentang","Foto Tentang Kami (tampil di beranda)",900);
unggah("fotoVisi","Foto latar Visi dan Misi",1600);
const daftar=buat("div");
function kelola(){kotakUbin(daftar,{judul:"Perjalanan",kolom:["Tahun","Kejadian"],list:()=>D.jalan=D.jalan||[],simpan:simpanD})}
const labC=buat("label",{textContent:"Cerita pembuka (tampil di bawah judul)"}),isiC=buat("textarea",{className:"in wide",rows:4,value:D.cerita||ceritaAsal});isiC.onchange=()=>{D.cerita=isiC.value.trim();simpanD()};labC.append(isiC);cJ.append(labC);const labK=buat("label",{textContent:"Tulisan paling bawah halaman"}),isiK=buat("textarea",{className:"in wide",rows:2,value:D.kaki||"© "+new Date().getFullYear()+" Malinau Prestige Rent Car. All Rights Reserved."});isiK.onchange=()=>{D.kaki=isiK.value.trim();simpanD()};labK.append(isiK);cT.append(labK);
cJ.append(buat("p",{textContent:"Isi tahun dan ceritanya. Kalau kosong, bagian ini tidak tampil."}),daftar);
const lama=[panel.querySelector("select")];for(let x=lama[0].nextElementSibling;x&&x.tagName!="DETAILS";x=x.nextElementSibling)lama.push(x);cL.append(...lama);
const latar=[...document.querySelectorAll('#admin [data-p="set"] details')].find(d=>d.textContent.includes("Foto latar atas"));latar.querySelector("summary").textContent="1. Foto atau video latar atas (beranda)";latar.open=false;
panel.querySelector(".petunjuk").textContent="Ketuk bagian yang mau diisi.";panel.append(info,latar,dFoto,dT,dJ,dL);
kelola();tampil()})();
//@@
/* penanda menu: bagian yang sedang dilihat */
(()=>{const links=[...document.querySelectorAll(".menu>a")];
/* cara dan syarat tidak punya menu sendiri, ikut Layanan */
const peta={armada:"armada",tentang:"tentang",layanan:"layanan",cara:"layanan",syarat:"layanan",antar:"antar",wisata:"wisata",testimoni:"testimoni",faq:"faq"};
const produk=document.querySelector("#produk>summary");
const gaya=document.createElement("style");gaya.textContent="#produk>summary.aktif{color:var(--blue);text-decoration:underline;text-underline-offset:10px;text-decoration-thickness:3px}.bar.atas .menu:not(.buka) #produk>summary.aktif{color:#a9dcff}";document.head.append(gaya);
function tandai(){const h=location.hash.slice(1);let aktif="";
produk.classList.toggle("aktif",h=="pesan");
if(h=="cek"||h=="admin"||h=="tentang")aktif=h;
/* halaman menu yang berdiri sendiri: langsung tandai sesuai halamannya */
else if(document.querySelector("header.hero").hidden&&peta[h])aktif=peta[h];
else{const batas=document.querySelector(".bar").offsetHeight+120;
Object.keys(peta).forEach(id=>{const e=document.getElementById(id);if(e&&e.offsetParent&&e.getBoundingClientRect().top<=batas)aktif=peta[id]});
const f=document.getElementById("faq");if(f.offsetParent&&innerHeight+scrollY>=document.documentElement.scrollHeight-4)aktif="faq"}
if(h=="semua-armada")aktif="armada";else if(!aktif&&h!="pesan"&&!document.querySelector("header.hero").hidden)aktif="beranda";
links.forEach(a=>{const on=a.getAttribute("href").replace("semua-armada","armada")=="#"+aktif;a.classList.toggle("aktif",on);on?a.setAttribute("aria-current","true"):a.removeAttribute("aria-current")})}
["scroll","resize","hashchange","click"].forEach(e=>addEventListener(e,()=>setTimeout(tandai,30),{passive:true}));tandai()})();
//@@
(()=>{document.querySelectorAll("#isiHal details.lipat").forEach(d=>{d.open=false;kotakkan(d,d.querySelector("summary").textContent.replace(/^\d+\.\s*/,""))});
const lama=$("tambah").closest(".c"),d=el("details"),judul=lama.querySelector("h3");judul.remove();d.append(el("summary","+ Tambah kendaraan"),lama);lama.classList.remove("blk");$("kelola").before(d);kotakkan(d,"Tambah kendaraan");d.style.margin="0 0 16px";
$("tambah").addEventListener("click",()=>{setTimeout(()=>{if(!$("bn").value)d.open=false})});
document.addEventListener("toggle",e=>{const x=e.target;if(x.classList.contains("kotak")&&x.open)document.querySelectorAll(".kotak[open]").forEach(y=>{if(y!=x)y.open=false})},true);
document.addEventListener("click",e=>{if(e.target.matches(".kotak[open]"))e.target.open=false});
document.addEventListener("keydown",e=>{if(e.key=="Escape")document.querySelectorAll(".kotak[open]").forEach(x=>x.open=false)})})();

//@@
(()=>{const set=document.querySelector('#admin [data-p="set"]');if(!set)return;
const kartu=document.createElement("div");kartu.className="c blk";kartu.innerHTML="<h3>Foto link dan logo</h3>";
for(const [kunci,judul,L,T,tipe] of [["og","Foto saat link dibagikan (mendatar, 1200×630)",1200,630,"image/jpeg"],["ikon","Logo link di tab browser (persegi)",180,180,"image/png"],["logo","Logo di menu atas (sebaiknya PNG latar transparan)",900,360,"image/png"]]){
const label=document.createElement("label"),masuk=document.createElement("input"),lihat=document.createElement("img"),info=document.createElement("small"),hapus=document.createElement("button");
label.textContent=judul;label.style.cssText="display:block;margin-top:14px";masuk.type="file";masuk.accept="image/*";masuk.className="in";label.append(document.createElement("br"),masuk);
lihat.alt="Pratinjau "+judul;lihat.style.cssText="display:block;margin:8px 0;max-width:"+(kunci=="og"?"320px":"64px");
const tampil=()=>{const v=localStorage.getItem(kunci);lihat.hidden=kunci=="logo"&&!v;lihat.src=v||(kunci=="og"?"/assets/og.jpg":"/assets/ikon.png");if(kunci=="logo")setTimeout(()=>window.pasangLogo&&pasangLogo())};let L2,T2;
hapus.type="button";hapus.className="btn";hapus.textContent="Pakai gambar bawaan";hapus.onclick=()=>{localStorage.removeItem(kunci);tampil();info.textContent=" Kembali ke bawaan."};
masuk.onchange=()=>{const f=masuk.files[0];if(!f)return;const im=new Image(),u=URL.createObjectURL(f);
im.onload=async()=>{if(kunci=="logo"&&!im.dipotong){try{const p=await potongLogo(u);im.dipotong=1;im.src=p.toDataURL();return}catch(e){console.error(e);im.dipotong=1}}const c=document.createElement("canvas");if(kunci=="logo"){const k=Math.min(1,L/im.width,T/im.height);L2=Math.round(im.width*k);T2=Math.round(im.height*k)}else{L2=L;T2=T}c.width=L2;c.height=T2;const g=c.getContext("2d");
/* foto link dipotong memenuhi bingkai, logo dimuat utuh */
const s=(kunci=="og"?Math.max:Math.min)(L2/im.width,T2/im.height);if(tipe=="image/jpeg"){g.fillStyle="#fff";g.fillRect(0,0,L,T)}
g.drawImage(im,(L2-im.width*s)/2,(T2-im.height*s)/2,im.width*s,im.height*s);URL.revokeObjectURL(u);
localStorage.setItem(kunci,c.toDataURL(tipe,.8));tampil();info.textContent=" Disimpan. Tampil di link dalam sekitar 1 menit."};
im.onerror=()=>{URL.revokeObjectURL(u);info.textContent=" File itu tidak bisa dibaca. Pilih JPG atau PNG."};im.src=u};
tampil();kartu.append(label,lihat,hapus,info)}
set.append(kartu)})();
//@@
/* terjemahan otomatis ke Inggris: hanya berjalan di admin, hasilnya disimpan di "terjemah" */
(()=>{if(!location.pathname.replace(/\/$/,"").endsWith("/admin"))return;
let sibuk=false,jeda=0;const info=document.createElement("div");info.setAttribute("role","status");
info.style.cssText="position:fixed;left:16px;bottom:16px;z-index:996;background:#08182b;color:#fff;padding:8px 12px;border-radius:8px;font-size:.85rem";
let hapusInfo;const kabar=t=>{info.textContent=t;document.body.append(info);clearTimeout(hapusInfo);hapusInfo=setTimeout(()=>info.remove(),5000)};
function daftar(){const l=new Set(),tambah=v=>String(v||"").split("\n").forEach(x=>{x=x.trim();if(/\p{L}{3}/u.test(x))l.add(x)});
for(const [k,v] of Object.entries(baca("teks",{}))){if(k.startsWith("k:"))tambah(v);else{const w=document.createTreeWalker(new DOMParser().parseFromString(v,"text/html").body,4);let t;while(t=w.nextNode())tambah(t.nodeValue)}}
const i=baca("isi",{});["faq","antar","lepas","sopir"].forEach(k=>(i[k]||[]).forEach(x=>{tambah(x[0]);tambah(x[1])}));["wisata","testimoni"].forEach(k=>(i[k]||[]).forEach(x=>tambah(x[1])));
const p=baca("profil",{});[p.visi,p.misi,p.cerita,p.kaki].forEach(tambah);(p.jalan||[]).forEach(x=>tambah(x[1]));tambah(baca("atur",{}).bayar);
const semua=v=>{if(typeof v=="string"){if(!/^(data:|https?:|url\()/.test(v))tambah(v)}else if(v&&typeof v=="object")Object.values(v).forEach(semua)};semua(baca("spanduk",{}));
/* keterangan mobil disimpan utuh (bisa beberapa baris), sama seperti yang tampil di halaman */
M.forEach(m=>{const k=String(m[8]||"").trim();if(isNaN(k)&&/\p{L}{3}/u.test(k))l.add(k)});
M.forEach(m=>{const x=m[10]||{};["deskripsi","fasilitas","info","bbm","ambil","durasi","durasiKet","panjang","telat","biaya","dokumen","sopir","lepas"].forEach(k=>tambah(x[k]))});
const sudah=baca("terjemah",{});return [...l].filter(t=>!sudah[t]&&!window.adaEN(t))}
/* layanan membatasi panjang tiap permintaan, jadi teks panjang dipotong per kalimat atau kata */
const potong=t=>t.match(/[\s\S]{1,400}(?=\s|$)|[\s\S]{1,400}/g).map(x=>x.trim()).filter(Boolean);
async function satu(q){const r=await fetch("https://api.mymemory.translated.net/get?langpair=id|en&q="+encodeURIComponent(q)),j=await r.json(),h=j.responseData&&j.responseData.translatedText;
if(!r.ok||j.responseStatus!=200||!h||/MYMEMORY WARNING/i.test(h))throw new Error("gagal");const x=document.createElement("textarea");x.innerHTML=h;return x.value}
async function jalan(){if(sibuk||Date.now()<jeda)return;const l=daftar();if(!l.length)return;sibuk=true;kabar("Menerjemahkan ke Inggris…");
try{for(const t of l){const baris=[];for(const b of t.split("\n")){const h=[];if(b.trim())for(const q of potong(b.trim()))h.push(await satu(q));baris.push(h.join(" "))}const c=baca("terjemah",{});c[t]=baris.join("\n");simpan("terjemah",c)}kabar("Terjemahan Inggris tersimpan.")}
catch(e){jeda=Date.now()+36e5;kabar("Terjemahan otomatis gagal (bisa karena batas harian). Dicoba lagi nanti.")}sibuk=false}
setInterval(jalan,4000);jalan()})();

//@@
/* tombol silang di semua kotak yang muncul, supaya gampang ditutup */
(()=>{const gaya=document.createElement("style");
gaya.textContent='.xtutup{width:40px;height:40px;min-height:0;padding:0;margin:0;border-radius:50%;border:1px solid var(--ln);background:var(--card);color:var(--tx);font:700 1.1rem/1 sans-serif;cursor:pointer;box-shadow:0 4px 12px #0003;display:grid;place-items:center}'
+'.xbar{position:sticky;top:-24px;z-index:6;display:flex;justify-content:flex-end;align-items:center;gap:12px;margin:-28px -28px 8px;padding:12px;background:var(--card);border-radius:18px 18px 0 0}'
+'.xbar h2{margin:0 auto 0 4px;font-size:1.35rem;line-height:1.2}.xbar .xtutup{flex:none}@media(max-width:640px){.xbar{margin:-16px -16px 8px}}#lapis .xbar~#saringK{top:40px!important;box-shadow:none!important}'
+'dialog>.xtutup{position:absolute;top:8px;right:8px;z-index:30}dialog[open]{padding-top:56px!important}';
document.head.append(gaya);
const silang=aksi=>{const b=document.createElement("button");b.type="button";b.className="xtutup noprint";b.textContent="✕";b.setAttribute("aria-label","Tutup");b.onclick=e=>{e.stopPropagation();aksi()};return b};
function pasang(){const lapis=document.getElementById("lapis");
/* X punya baris sendiri supaya tidak menimpa isi; halaman detail (penuh) sudah punya tombol Kembali */
const kertas=lapis.firstElementChild;
if(kertas&&lapis.className!="penuh"&&!kertas.querySelector(":scope>.xbar")){const bar=document.createElement("div");bar.className="xbar noprint";const h=kertas.firstElementChild;if(h&&h.tagName=="H2")bar.append(h);bar.append(silang(()=>{lapis.hidden=true}));kertas.prepend(bar)}
document.querySelectorAll("dialog").forEach(d=>{if(!d.querySelector(":scope>.xtutup"))d.append(silang(()=>{if(d.dispatchEvent(new Event("cancel",{cancelable:true})))d.close()}))})}
new MutationObserver(pasang).observe(document.body,{childList:true,subtree:true});pasang()})();

//@@
/* desain armada: judul besar di kiri foto, panah di deretan kendaraan, tab aktif di halaman detail */
(()=>{const panggung=document.querySelector("#armada .panggung"),ths=$("ths");if(!panggung||!ths)return;
const DS={Motor:"Motor matic yang irit dan praktis untuk keliling kota.",MPV:"MPV tiga baris yang nyaman untuk keluarga dan perjalanan dinas.",SUV:"SUV tangguh dan lega untuk tamu penting dan perjalanan jauh.","4x4":"Penggerak 4x4 untuk lokasi proyek dan medan berat."};
const sorot=el("div","","sorot"),lbl=el("span","","lbl"),judul=el("h3"),ket=el("p");sorot.append(lbl,judul,ket);panggung.prepend(sorot);
let lalu="";
const isi=()=>{const m=M.find(m=>m[0]==$("nm").textContent);if(!m||m[0]==lalu)return;lalu=m[0];lbl.textContent=m[1];judul.textContent=m[0];ket.textContent=DS[m[1]]||DS.MPV};
new MutationObserver(isi).observe($("nm"),{childList:true,characterData:true,subtree:true});isi();
/* deretan foto (#daftar) ikut bergeser ke kendaraan yang sedang tampil */
const ikut=()=>requestAnimationFrame(()=>{const d=$("daftar");if(!d)return;const b=[...d.children].find(b=>b.firstChild&&b.firstChild.textContent==$("nm").textContent);if(!b)return;
const r=d.getBoundingClientRect(),c=b.getBoundingClientRect();d.scrollTo({left:d.scrollLeft+c.left-r.left-(d.clientWidth-c.width)/2,behavior:matchMedia("(prefers-reduced-motion: reduce)").matches?"auto":"smooth"})});
new MutationObserver(ikut).observe($("nm"),{childList:true,characterData:true,subtree:true});ikut();
$("lapis").addEventListener("click",e=>{const b=e.target.closest(".db>.alat button");if(b)[...b.parentNode.children].forEach(x=>x.className=x==b?"btn":"in")});
new MutationObserver(()=>{const b=$("lapis").querySelector(".db>.alat:first-of-type button");if(b&&!b.parentNode.querySelector(".btn"))b.className="btn"}).observe($("lapis"),{childList:true})})();

//@@
/* tinggi tengah foto, dipakai CSS untuk menaruh panah di HP */
(()=>{const p=document.querySelector("#armada .panggung"),f=$("foto");if(!p||!f||!window.ResizeObserver)return;
const ukur=()=>{p.style.setProperty("--tengah-foto",f.offsetTop+f.offsetHeight/2+"px");p.style.setProperty("--kiri-foto",f.offsetLeft+"px");p.style.setProperty("--kanan-foto",f.offsetLeft+f.offsetWidth-42+"px")},o=new ResizeObserver(ukur);o.observe(p);o.observe(f);ukur()})();

//@@
/* deretan kartu ringkas di bagian Layanan */
(()=>{const s=$("layanan");if(!s)return;const d=el("div","","kartulayanan");[["pesan", "Rental Mobil & Motor", "url(\"data:image/svg+xml,%3Csvg%20xmlns%3D%27http%3A//www.w3.org/2000/svg%27%20viewBox%3D%270%200%2024%2024%27%20fill%3D%27none%27%20stroke%3D%27%230b62b8%27%20stroke-width%3D%271.8%27%20stroke-linecap%3D%27round%27%20stroke-linejoin%3D%27round%27%3E%3Cpath%20d%3D%27M4%2016v-4l2-5h12l2%205v4zM4%2012h16M7%2016v2M17%2016v2%27/%3E%3C/svg%3E\")"], ["layanan", "Dengan Sopir", "url(\"data:image/svg+xml,%3Csvg%20xmlns%3D%27http%3A//www.w3.org/2000/svg%27%20viewBox%3D%270%200%2024%2024%27%20fill%3D%27none%27%20stroke%3D%27%230b62b8%27%20stroke-width%3D%271.8%27%20stroke-linecap%3D%27round%27%20stroke-linejoin%3D%27round%27%3E%3Ccircle%20cx%3D%2712%27%20cy%3D%278%27%20r%3D%274%27/%3E%3Cpath%20d%3D%27M4%2021c0-4%204-7%208-7s8%203%208%207%27/%3E%3C/svg%3E\")"], ["antar", "Antar Jemput Bandara", "url(\"data:image/svg+xml,%3Csvg%20xmlns%3D%27http%3A//www.w3.org/2000/svg%27%20viewBox%3D%270%200%2024%2024%27%20fill%3D%27none%27%20stroke%3D%27%230b62b8%27%20stroke-width%3D%271.8%27%20stroke-linecap%3D%27round%27%20stroke-linejoin%3D%27round%27%3E%3Cpath%20d%3D%27M21%203%203%2010.500l7%203%203%207z%27/%3E%3C/svg%3E\")"], ["antar", "Antar Jemput Pelabuhan", "url(\"data:image/svg+xml,%3Csvg%20xmlns%3D%27http%3A//www.w3.org/2000/svg%27%20viewBox%3D%270%200%2024%2024%27%20fill%3D%27none%27%20stroke%3D%27%230b62b8%27%20stroke-width%3D%271.8%27%20stroke-linecap%3D%27round%27%20stroke-linejoin%3D%27round%27%3E%3Cpath%20d%3D%27M3%2015h18l-2.500%205h-13zM7%2015V9h10v6M12%209V4%27/%3E%3C/svg%3E\")"], ["wisata", "Wisata Malinau", "url(\"data:image/svg+xml,%3Csvg%20xmlns%3D%27http%3A//www.w3.org/2000/svg%27%20viewBox%3D%270%200%2024%2024%27%20fill%3D%27none%27%20stroke%3D%27%230b62b8%27%20stroke-width%3D%271.8%27%20stroke-linecap%3D%27round%27%20stroke-linejoin%3D%27round%27%3E%3Crect%20x%3D%273%27%20y%3D%278%27%20width%3D%2718%27%20height%3D%2712%27%20rx%3D%272%27/%3E%3Cpath%20d%3D%27M9%208V5h6v3%27/%3E%3C/svg%3E\")"], ["wa", "Bantuan WhatsApp", "url(\"data:image/svg+xml,%3Csvg%20xmlns%3D%27http%3A//www.w3.org/2000/svg%27%20viewBox%3D%270%200%2024%2024%27%20fill%3D%27none%27%20stroke%3D%27%230b62b8%27%20stroke-width%3D%271.8%27%20stroke-linecap%3D%27round%27%20stroke-linejoin%3D%27round%27%3E%3Cpath%20d%3D%27M4%2020l1.3-4A8.5%208.5%200%201%201%208%2018.700z%27/%3E%3Cpath%20d%3D%27M9%209c0%203%203%206%206%206%27/%3E%3C/svg%3E\")"]].forEach(([t,teks,gbrIkon])=>{const a=el("a"),i=el("i"),b=el("span",teks);i.style.backgroundImage=gbrIkon;i.setAttribute("aria-hidden","true");
if(t=="wa"){a.href="https://wa.me/"+WA;a.target="_blank";a.rel="noopener"}else a.href="#"+t;a.append(i,b);d.append(a)});
s.querySelector("h2").after(d)})();
//@@
/* jadwal sewa per hari + kartu kode booking */
const dua2=n=>String(n).padStart(2,"0");
const isoLokal=d=>`${d.getFullYear()}-${dua2(d.getMonth()+1)}-${dua2(d.getDate())}T${dua2(d.getHours())}:${dua2(d.getMinutes())}`;
/* jam dibulatkan ke atas per 5 menit */
const bulat5=d=>new Date(Math.ceil(d.getTime()/3e5)*3e5);
const sehari=x=>{const d=new Date(x);d.setDate(d.getDate()+1);return d};
const LOK=()=>document.documentElement.lang=="en"?"en-GB":"id-ID";
function cekJadwal(a,b){
if(!a||!b)return "Pilih tanggal mulai dan tanggal selesai.";
if(new Date(a)<Date.now()-6e5)return "Tanggal atau jam mulai sudah lewat. Pilih lagi.";
if(new Date(b)<sehari(a))return "Sewa minimal 1 hari: selesai paling cepat besok di jam yang sama.";
return ""}

/* kalender ketersediaan: warna tiap hari dan cek jadwal yang dipilih */
function unitBisa(nama,a,b){const m=M.find(m=>m[0]==nama);return !!m&&m[10]?.status!="Nonaktif"&&m[10]?.status!="Sembunyi"&&sisaUnit(nama,a,b)>0}
function statusHari(l,t,batas){const d=isoLokal(t).slice(0,10),awal=d==isoLokal(batas).slice(0,10)?batas.getHours():0;
if(l.some(n=>unitBisa(n,d+"T"+dua2(awal)+":00",d+"T23:59")))return "ada";
for(let j=awal;j<24;j++)if(l.some(n=>unitBisa(n,d+"T"+dua2(j)+":00",d+"T"+dua2(j)+":59")))return "sebagian";
return "penuh"}
/* formulir pesan: kendaraan yang dipilih (atau semua sejenis); bagian armada: kendaraan yang sedang tampil */
function unitKalender(id){
/* pelanggan datang langsung (admin) ikut tab Mobil/Motor; Semua Armada ikut tab halamannya */
const tab=id=="wm"?document.querySelector("#tabK .on")?.dataset.v||"Mobil":id=="saMulai"?document.querySelector("#semua-armada [data-j].on")?.dataset.j:null;
/* formulir pesan yang belum dikunci jenisnya menampilkan mobil dan motor */
const jenis=tab??(id!="c_mulai"&&!$("unit").value?kunciJ||"":V),motor=jenis=="Motor",semua=M.filter(m=>(jenis===""||(m[1]=="Motor")==motor)&&m[10]?.status!="Sembunyi").map(m=>m[0]);
const u=tab!=null?"":id=="c_mulai"?$("nm").textContent:$("unit").value,ada=M.some(m=>m[0]==u);
return{nama:ada?[u]:semua,pilihan:id=="c_mulai"&&ada?[u]:semua,jenis:jenis===""?"kendaraan":motor?"motor":"mobil",
/* di formulir pesan, kendaraan yang dipilih di kalender ikut terpasang */
terapkan:id=="mulai"?n=>{$("unit").value=n;sinkron();$("unit").dispatchEvent(new Event("change",{bubbles:true}))}:null}}

/* gambar kecil untuk kalender (isinya tetap, bukan dari pengguna) */
function ikon(isi,c){const s=el("span","",c||"ikon");s.setAttribute("aria-hidden","true");s.innerHTML=`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">${isi}</svg>`;return s}
/* pita ketersediaan: nama kendaraan, pilihan bila lebih dari satu, dan foto di kepala kalender */
const IKON_MOBIL='<path d="M5 11l1.6-4.2A2 2 0 0 1 8.5 5.5h7a2 2 0 0 1 1.9 1.3L19 11M4 11h16a1 1 0 0 1 1 1v5H3v-5a1 1 0 0 1 1-1zM6 17v2M18 17v2M7 14h.01M17 14h.01"/>';
const IKON_KALENDER='<rect x="3" y="5" width="18" height="16" rx="3"/><path d="M8 3v4M16 3v4M3 10h18M8 14h.01M12 14h.01M16 14h.01M8 17h.01M12 17h.01"/>';
const IKON_JAM='<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>';
function pitaUnit(cek,foto,ganti){const en=LOK()=="en-GB",k=el("div","","pita");k.append(ikon(IKON_MOBIL),el("span",en?"Availability:":"Ketersediaan:"));
const semua=en?"All "+({mobil:"cars",motor:"motorbikes",kendaraan:"vehicles"})[cek.jenis]:"Semua "+cek.jenis;
function isi(){const m=cek.nama.length==1&&M.find(m=>m[0]==cek.nama[0]);foto.hidden=!(m&&m[5]);if(!foto.hidden)foto.src=m[5]}
foto.alt="";foto.onerror=()=>foto.hidden=true;
if(cek.pilihan.length>1){const s=el("select");s.setAttribute("aria-label",en?"Choose vehicle":"Pilih kendaraan");s.add(new Option(semua,""));cek.pilihan.forEach(n=>s.add(new Option(n)));
s.value=cek.nama.length==1?cek.nama[0]:"";s.onchange=()=>{cek.nama=s.value?[s.value]:cek.pilihan;isi();ganti()};k.append(s)}
else k.append(el("strong",cek.nama[0]||semua));
isi();return k}

function kotakTanggal(judul,nilai,min,selesai,cek){
const d=el("dialog","","pilih-tgl"),batas=bulat5(min);
let v=nilai&&new Date(nilai)>=batas?new Date(nilai):new Date(batas),bulan=new Date(v.getFullYear(),v.getMonth(),1);
const nav=el("div","","nav"),nama=el("b"),grid=el("div","","hari"),jam=el("select","","in"),menit=el("select","","in"),ket=el("p","","catatan"),tglPilih=el("strong"),selesaiSewa=/selesai|end|return/i.test(judul);
jam.setAttribute("aria-label","Jam");menit.setAttribute("aria-label","Menit");
const geserBulan=n=>{bulan=new Date(bulan.getFullYear(),bulan.getMonth()+n,1);gambarnya()};
const mundurB=tbl(["‹",()=>geserBulan(-1),"in"]),majuB=tbl(["›",()=>geserBulan(1),"in"]);
mundurB.setAttribute("aria-label","Bulan sebelumnya");majuB.setAttribute("aria-label","Bulan berikutnya");nav.append(mundurB,nama,majuB);
const awalHari=x=>new Date(x.getFullYear(),x.getMonth(),x.getDate());
function gambarnya(){
if(v<batas)v=new Date(batas);
nama.textContent=bulan.toLocaleDateString(LOK(),{month:"long",year:"numeric"});
mundurB.disabled=bulan<=new Date(batas.getFullYear(),batas.getMonth(),1);
grid.textContent="";["Min","Sen","Sel","Rab","Kam","Jum","Sab"].forEach(h=>grid.append(el("small",h)));
for(let i=0;i<bulan.getDay();i++)grid.append(el("span"));
const akhirBulan=new Date(bulan.getFullYear(),bulan.getMonth()+1,0).getDate();
for(let h=1;h<=akhirBulan;h++){const t=new Date(bulan.getFullYear(),bulan.getMonth(),h),b=tbl([String(h),()=>{v.setFullYear(t.getFullYear(),t.getMonth(),t.getDate());gambarnya()},""]);
b.disabled=t<awalHari(batas);
if(cek&&!b.disabled){const s=statusHari(cek.nama,t,batas);b.className="k-"+s;b.disabled=s=="penuh";b.setAttribute("aria-label",h+", "+ARTI()[s])}
if(+t==+awalHari(v))b.classList.add("on");grid.append(b)}
const hariBatas=+awalHari(v)==+awalHari(batas);
jam.textContent="";for(let j=hariBatas?batas.getHours():0;j<24;j++)jam.add(new Option("Jam "+dua2(j),j));jam.value=v.getHours();
menit.textContent="";for(let m=hariBatas&&v.getHours()==batas.getHours()?batas.getMinutes():0;m<60;m+=5)menit.add(new Option("Menit "+dua2(m),m));
const m5=Math.floor(v.getMinutes()/5)*5;menit.value=[...menit.options].some(o=>+o.value==m5)?m5:menit.options[0].value;v.setMinutes(+menit.value,0,0);
const en=LOK()=="en-GB",pukul=dua2(v.getHours())+"."+dua2(v.getMinutes());
tglPilih.textContent=v.toLocaleDateString(LOK(),{weekday:"long",day:"2-digit",month:"long",year:"numeric"});
let bisa=true;if(cek){const a=cek.dari||isoLokal(v),b=cek.dari?isoLokal(v):isoLokal(sehari(v));bisa=cek.nama.some(n=>unitBisa(n,a,b))}
okB.disabled=!bisa;ket.classList.toggle("bentrok",!bisa);
ket.textContent=!bisa?(en?"Already booked for this time. Pick another date or hour.":"Sudah disewa pada jadwal ini. Pilih tanggal atau jam lain.")
:selesaiSewa?(en?"Return the vehicle at "+pukul:"Pengembalian kendaraan pukul "+pukul)+(cek&&cek.dari?(en?". Rental length: ":". Lama sewa: ")+Math.ceil((v-new Date(cek.dari))/864e5)+(en?" day(s)":" hari"):""):(en?"Your booking starts at "+pukul:"Reservasi berlaku mulai pukul "+pukul)}
jam.onchange=()=>{v.setHours(+jam.value);gambarnya()};menit.onchange=()=>{v.setMinutes(+menit.value);gambarnya()};
const baris=el("div","","jam");baris.append(jam,menit);const aksi=el("div","","aksi"),okB=tbl(["OK",()=>{if(cek&&cek.terapkan&&cek.nama.length==1)cek.terapkan(cek.nama[0]);selesai(isoLokal(v));d.close()},"btn oke"]);
okB.prepend(ikon('<path d="M5 12l5 5L19 7"/>'));
aksi.append(tbl([LOK()=="en-GB"?"Cancel":"Batal",()=>d.close(),"in"]),okB);
const legenda=el("div","","legenda");if(cek){for(const s of ["ada","sebagian","penuh"])legenda.append(el("span",ARTI()[s],"k-"+s))}
const en=LOK()=="en-GB",kepala=el("div","","kepala"),tj=el("div"),foto=el("img","","foto");foto.hidden=true;
tj.append(el("h3",judul.replace(/\s*\(.*\)/,"").replace(/ (\S)/g,(x,h)=>" "+h.toUpperCase())),
el("small",selesaiSewa?(en?"When will you return it? (minimum 1 day)":"Kapan kendaraan dikembalikan? (minimal 1 hari)"):(en?"Pick your departure date":"Pilih tanggal keberangkatan kendaraan Anda")));
const atas=el("div","","judul");atas.append(ikon(IKON_KALENDER,"lambang"),tj);kepala.append(foto,atas,cek?pitaUnit(cek,foto,gambarnya):"");
nav.insertBefore(el("span","","bulan"),majuB);nav.querySelector(".bulan").append(ikon(IKON_KALENDER),nama);
const terpilih=el("div","","terpilih"),tt=el("div");tt.append(el("small",en?"Selected date:":"Tanggal yang dipilih:"),tglPilih);terpilih.append(ikon(IKON_JAM),tt);
const waktu=el("p","","waktu");waktu.append(ikon(IKON_JAM),el("b",en?"Pick a time":"Pilih Waktu"));
const info=el("div","","info");info.append(ikon('<circle cx="12" cy="12" r="9"/><path d="M12 11v5M12 8h.01"/>'),ket);
const badan=el("div","","badan");if(selesaiSewa&&cek&&cek.dari)badan.append(el("p",(en?"Start: ":"Mulai: ")+tglPanjang(cek.dari),"mulai-dari"));
badan.append(nav,grid,legenda,terpilih,waktu,baris,info,aksi);d.append(kepala,badan);d.onclose=()=>d.remove();sambungTgl(d);document.body.append(d);gambarnya();d.showModal()}

function ARTI(){return LOK()=="en-GB"?{ada:"Available",sebagian:"Some hours",penuh:"Fully booked"}:{ada:"Tersedia",sebagian:"Sebagian jam",penuh:"Penuh"}}

/* setelah pesanan terkirim, pilihan lama dikosongkan; nama dan nomor WA tetap */
function kosongkanForm(){window.resetLokasi?.();document.querySelectorAll("#f [name=jenis]").forEach(r=>{r.checked=false;delete r.dataset.tadi});["unit","mulai","akhir","jemput"].forEach(i=>$(i).value="");kunciJ="";sinkron();atur();$("err").textContent="";$("lokasiInfo").textContent="";
document.querySelectorAll("[data-l]").forEach(x=>x.className="");$("unit").dispatchEvent(new Event("change",{bubbles:true}));segarTanggal()}
/* kendaraan yang bentrok dengan tanggal pilihan langsung ditandai */
function tandaBentrok(){const u=$("unit").value,a=$("mulai").value,b=$("akhir").value,kotak=$("bukaMobil").parentElement;let n=kotak.querySelector(":scope>.dibatalkan");
if(u&&a&&b>a&&sisaUnit(u,a,b)<1){$("unit").value="";sinkron();if(!n){n=el("small","","dibatalkan");n.setAttribute("role","alert");kotak.append(n)}n.textContent=u+" sudah disewa pada jadwal itu. Pilih kendaraan lain.";$("unit").dispatchEvent(new Event("change",{bubbles:true}))}
else if(n&&($("unit").value||!a||!b))n.remove()}
const daftarTombol=[];
function segarTanggal(){daftarTombol.forEach(([i,b])=>{const t=i.value?"✓ "+new Date(i.value).toLocaleString(LOK(),{weekday:"short",day:"numeric",month:"short",year:"numeric",hour:"2-digit",minute:"2-digit"}):"Pilih tanggal dan jam";
if(b.textContent!==t)b.textContent=t;b.classList.toggle("terisi",!!i.value)});document.querySelectorAll(".reset-tgl").forEach(b=>b.hidden=!($("mulai").value||$("akhir").value))}
/* mengosongkan tanggal di formulir dan di bagian armada */
function hapusTanggal(){["mulai","akhir","c_mulai","c_akhir"].forEach(i=>{if($(i))$(i).value=""});["mulai","akhir"].forEach(i=>{$(i).dispatchEvent(new Event("change",{bubbles:true}));$(i).parentElement.classList.remove("sudah")});segarTanggal()}
function tombolReset(lalu){const b=tbl(["Reset",()=>{hapusTanggal();lalu&&lalu()},"in reset-tgl"]);b.hidden=!($("mulai").value||$("akhir").value);b.setAttribute("aria-label","Reset tanggal");return b}
/* keterangan jadwal yang sedang dipakai menyaring daftar kendaraan */
function jadwalAktif(){const d=el("div","","jadwal-aktif"),t=i=>$(i).value?new Date($(i).value).toLocaleString(document.documentElement.lang=="en"?"en-GB":"id-ID",{day:"numeric",month:"short",hour:"2-digit",minute:"2-digit"}):"…";
d.hidden=!($("mulai").value||$("akhir").value);d.append(el("span","Jadwal: "+t("mulai")+" – "+t("akhir")),tombolReset(()=>daftar(true)));return d}
/* jeda setelah tanggal mulai: beri tahu dulu, kalender selesai dibuka lewat tombol */
function tanyaSelesai(v,lanjut,ubahMulai){const en=LOK()=="en-GB",d=el("dialog","","lanjut-tgl");
const tekan=(t,c,f)=>tbl([t,()=>{d.close();f&&f()},c]);
d.append(el("div","✓","centang"),el("h3",en?"Start date saved":"Tanggal mulai tersimpan"),el("strong",tglPanjang(v)),
el("p",en?"Now pick when you will return the vehicle.":"Sekarang pilih kapan kendaraan dikembalikan."),
tekan(en?"Pick return date":"Pilih tanggal selesai","btn",lanjut),tekan(en?"Change start date":"Ubah tanggal mulai","in",ubahMulai));
d.onclose=()=>d.remove();sambungTgl(d);document.body.append(d);d.showModal()}
/* bila kotak tanggal lain baru saja ditutup, latar gelap langsung penuh (tidak memudar ulang) */
function sambungTgl(d){if(document.querySelector("dialog.pilih-tgl,dialog.lanjut-tgl"))d.classList.add("sambung")}
/* setelah tanggal kembali dipilih: tampilkan ringkasan mulai, kembali, dan lama sewa */
function ringkasJadwal(a,b,ubahSelesai,ubahMulai,pilihUnit){const en=LOK()=="en-GB",d=el("dialog","","lanjut-tgl ringkas-tgl");
const jam=(new Date(b)-new Date(a))/36e5,hari=Math.ceil(jam/24),penuh=Math.floor(jam/24),lebih=Math.floor(jam%24),menit=Math.round(jam*60)%60;
const tekan=(t,c,f)=>tbl([t,()=>{d.close();f&&f()},c]);
const baris=(label,v)=>{const r=el("div","","baris-tgl");r.append(el("small",label),el("b",tglPanjang(v)));return r};
const lama=el("div","","lama");lama.append(el("small",en?"Rental length":"Lama sewa"),el("b",hari+(en?(hari>1?" days":" day"):" hari")));
d.append(el("div","✓","centang"),el("h3",en?"Your rental schedule":"Jadwal sewa Anda"),baris(en?"Start":"Mulai",a),baris(en?"Return":"Kembali",b),lama);
if(lebih||menit){const sisa=[penuh&&penuh+(en?" day(s)":" hari"),lebih&&lebih+(en?" hour(s)":" jam"),menit&&menit+(en?" min":" menit")].filter(Boolean).join(" ");
d.append(el("p",en?`Actual time is ${sisa}, counted as ${hari} days.`:`Waktu sebenarnya ${sisa}, dihitung ${hari} hari.`))}
d.append(tekan(pilihUnit?(en?"Continue: choose vehicle":"Lanjut pilih kendaraan"):(en?"Looks right":"Sudah benar"),"btn",pilihUnit?()=>$("bukaMobil").click():null),tekan(en?"Change return date":"Ubah tanggal kembali","in",ubahSelesai),tekan(en?"Change start date":"Ubah tanggal mulai","in",ubahMulai));
d.onclose=()=>d.remove();sambungTgl(d);document.body.append(d);d.showModal()}
const tglPanjang=v=>new Date(v).toLocaleString(LOK(),{weekday:"long",day:"numeric",month:"long",year:"numeric",hour:"2-digit",minute:"2-digit"});
/* memasang pemilih tanggal pada pasangan isian mulai dan selesai */
function pasangJadwal(mulai,akhir){
const set=(i,v)=>{i.value=v;i.dispatchEvent(new Event("change",{bubbles:true}));segarTanggal()};
const minMulai=()=>new Date(Date.now()-(mulai.id=="wm"?3e5:0));
const bukaMulai=()=>kotakTanggal("Tanggal mulai",mulai.value,minMulai(),v=>{set(mulai,v);/* tanggal selesai lama yang menabrak jadwal sewa diganti */
if(akhir.value&&(new Date(akhir.value)<sehari(v)||!unitKalender(mulai.id).nama.some(n=>unitBisa(n,v,akhir.value))))set(akhir,"");
/* langsung lanjut memilih tanggal selesai */
queueMicrotask(mulai.lanjutSelesai)},unitKalender(mulai.id));
const bukaAkhir=()=>{if(!mulai.value||new Date(mulai.value)<minMulai()-3e5)return bukaMulai();kotakTanggal("Tanggal selesai (minimal 1 hari)",akhir.value,sehari(mulai.value),v=>{set(akhir,v);queueMicrotask(()=>ringkasJadwal(mulai.value,v,bukaAkhir,bukaMulai,mulai.id=="mulai"&&!$("unit").value))},{...unitKalender(mulai.id),dari:mulai.value})};
mulai.lanjutSelesai=()=>tanyaSelesai(mulai.value,bukaAkhir,bukaMulai);
[[mulai,bukaMulai],[akhir,bukaAkhir]].forEach(([i,f])=>{i.type="hidden";const b=tbl(["",f,"tombol-tgl"]);i.after(b);daftarTombol.push([i,b])});segarTanggal()}
pasangJadwal($("mulai"),$("akhir"));
$("akhir").parentElement.append(tombolReset());$("c_akhir")?.parentElement.append(tombolReset());
if($("c_mulai")){
/* isian tanggal di bagian armada memakai pemilih yang sama */
const a=$("c_mulai"),b=$("c_akhir");pasangJadwal(a,b)}
["input","change","click"].forEach(e=>document.addEventListener(e,()=>setTimeout(()=>{
for(let i=daftarTombol.length;i--;)if(!daftarTombol[i][0].isConnected)daftarTombol.splice(i,1);
segarTanggal();tandaBentrok();["mulai","akhir"].forEach(i=>$(i).parentElement.classList.toggle("sudah",!!$(i).value))},20)));
segarTanggal();

/* kartu kode booking memakai template, logo diambil dari pengaturan admin */
/* gambar dari /assets diingat, jadi kartu booking tidak menunggu unduhan lagi */
const ingatan={},muatGambar=src=>{if(ingatan[src])return ingatan[src];const j=new Promise((ok,no)=>{const i=new Image();i.onload=()=>ok(i);i.onerror=e=>{delete ingatan[src];no(e)};i.src=src});if(src.startsWith("/assets/"))ingatan[src]=j;return j};
/* bahan kartu diunduh duluan saat halaman pelanggan dibuka */
if(!location.pathname.startsWith("/admin"))setTimeout(()=>{["/assets/kartu-booking.jpg","/assets/kartu-motor.jpg","/assets/logo-admin.webp"].forEach(u=>muatGambar(u).catch(()=>{}));document.fonts?.load('800 80px "Plus Jakarta Sans"').catch(()=>{})},1200);
/* buang tepi kosong/putih di sekitar logo supaya tidak tampak kekecilan */
async function potongLogo(src){
const i=await muatGambar(src),k=Math.min(1,2400/Math.max(i.width,i.height)),c=document.createElement("canvas");c.width=Math.round(i.width*k)||900;c.height=Math.round(i.height*k)||450;
const x=c.getContext("2d");x.drawImage(i,0,0,c.width,c.height);const d=x.getImageData(0,0,c.width,c.height).data,putih=d[3]>250&&d[0]>244&&d[1]>244&&d[2]>244;
let a=c.width,b=c.height,r=-1,t=-1;for(let y=0;y<c.height;y++)for(let z=0;z<c.width;z++){const n=(y*c.width+z)*4;if(d[n+3]<25||(putih&&d[n]>244&&d[n+1]>244&&d[n+2]>244))continue;a=Math.min(a,z);b=Math.min(b,y);r=Math.max(r,z);t=Math.max(t,y)}
if(r<0)return c;const o=document.createElement("canvas");o.width=r-a+1;o.height=t-b+1;const g=o.getContext("2d");g.drawImage(c,a,b,o.width,o.height,0,0,o.width,o.height);
if(putih){const m=g.getImageData(0,0,o.width,o.height),q=m.data;for(let n=0;n<q.length;n+=4)if(q[n]>244&&q[n+1]>244&&q[n+2]>244)q[n+3]=0;g.putImageData(m,0,0)}
return o}
const skalaLogo=k=>(+localStorage.getItem(k)||100)/100;
async function kartuBooking(p,skala){
const motor=(M.find(m=>m[0]==p.unit)||[])[1]=="Motor";
/* motor memakai gambar sendiri: logo dan ikon sudah ada di gambarnya */
const latar=await muatGambar(motor?"/assets/kartu-motor.jpg":"/assets/kartu-booking.jpg");
const unggahan=localStorage.getItem("logo");
/* tanpa unggahan: pakai logo bawaan yang tajam (versi putih diwarnai biru tua), bukan ikon tab yang kecil */
let logo=unggahan?await potongLogo(unggahan).catch(()=>null):null;
if(!logo){logo=await potongLogo("/assets/logo-admin.webp").catch(()=>null);if(logo){const g=logo.getContext("2d");g.globalCompositeOperation="source-in";g.fillStyle="#0b2a63";g.fillRect(0,0,logo.width,logo.height)}}
await document.fonts?.load('800 80px "Plus Jakarta Sans"').catch(()=>{});
const c=Object.assign(document.createElement("canvas"),{width:1456,height:819}),x=c.getContext("2d");
x.drawImage(latar,0,0,1456,819);x.textAlign="center";x.textBaseline="middle";
/* tulisan "Kode booking" menyatu di gambar latar, jadi ditimpa saat mode Inggris */
if(LOK()=="en-GB"){const [kx,ky,kw,kh]=motor?[915,326,362,70]:[638,222,322,60];x.drawImage(c,kx-2,ky,2,kh,kx,ky,kw,kh);x.fillStyle="#fff";x.font=`700 ${motor?44:42}px "Plus Jakarta Sans",Arial,sans-serif`;x.fillText("Booking code",kx+kw/2,ky+kh/2,kw-12)}
if(!motor&&logo){const f=skala||skalaLogo("tiketLogo"),k=Math.min(420*f/logo.width,150*f/logo.height),w=logo.width*k,h=logo.height*k;x.drawImage(logo,728-w/2,Math.max(16,Math.min(204-h,112-h/2)),w,h)}
const tulis=(t,cx,cy,u,maks,warna)=>{x.fillStyle=warna;x.font=`800 ${u}px "Plus Jakarta Sans",Arial,sans-serif`;x.fillText(t,cx,cy,maks)};
if(!motor&&!logo)tulis("Malinau Prestige Rent Car",728,110,56,700,"#0b2a63");
tulis(p.kode,motor?737:728,motor?495:387,92,motor?1130:1180,"#fff");
tulis(p.unit,motor?841:826,motor?629:549,motor?54:58,motor?430:590,"#0b2a63");
tulis(tgl(p.mulai)+(LOK()=="en-GB"?" to ":" s.d. ")+tgl(p.akhir),motor?806:802,motor?729:666,motor?45:46,motor?890:920,"#0b2a63");
return c}
/* PDF satu halaman berisi gambar JPEG kartu */
function pdfDariKartu(c){
const jpg=atob(c.toDataURL("image/jpeg",.92).split(",")[1]),W=842,H=Math.round(842*c.height/c.width),isi=`q ${W} 0 0 ${H} 0 0 cm /K Do Q`;
const obj=["<</Type/Catalog/Pages 2 0 R>>","<</Type/Pages/Kids[3 0 R]/Count 1>>",`<</Type/Page/Parent 2 0 R/MediaBox[0 0 ${W} ${H}]/Resources<</XObject<</K 4 0 R>>>>/Contents 5 0 R>>`,
`<</Type/XObject/Subtype/Image/Width ${c.width}/Height ${c.height}/ColorSpace/DeviceRGB/BitsPerComponent 8/Filter/DCTDecode/Length ${jpg.length}>>\nstream\n${jpg}\nendstream`,`<</Length ${isi.length}>>\nstream\n${isi}\nendstream`];
let s="%PDF-1.4\n";const pos=obj.map((o,i)=>{const at=s.length;s+=`${i+1} 0 obj\n${o}\nendobj\n`;return at});
const x=s.length;s+=`xref\n0 ${obj.length+1}\n0000000000 65535 f \n`+pos.map(n=>String(n).padStart(10,"0")+" 00000 n \n").join("")+`trailer\n<</Size ${obj.length+1}/Root 1 0 R>>\nstartxref\n${x}\n%%EOF`;
return new Blob([Uint8Array.from(s,ch=>ch.charCodeAt(0))],{type:"application/pdf"})}
function tombolUnduh(p,jenis,sesudah){
const teks=jenis=="pdf"?"Unduh PDF":"Unduh foto",b=tbl([teks,async()=>{try{
const c=await kartuBooking(p),blob=jenis=="pdf"?pdfDariKartu(c):await new Promise(ok=>c.toBlob(ok,"image/png"));
const l=Object.assign(document.createElement("a"),{href:URL.createObjectURL(blob),download:`kode-booking-${p.kode}.${jenis=="pdf"?"pdf":"png"}`});document.body.append(l);l.click();l.remove();setTimeout(()=>URL.revokeObjectURL(l.href),6e4)
}catch(e){console.error(e);b.textContent="Belum terunduh, tangkap layar saja"}
sesudah&&sesudah()},"in"]);return b}
//@@
/* kartu pesanan admin: satu langkah jelas per status */
const buatP=(t,o={})=>Object.assign(document.createElement(t),o);
const bukaRincian=new Set();
const namaStatus={Menunggu:"Menunggu persetujuan",Dikonfirmasi:"Siap diserahkan",Jalan:"Sedang disewa",Selesai:"Selesai",Batal:"Batal"};
const waktu=x=>new Date(x).toLocaleString("id-ID",{weekday:"short",day:"numeric",month:"short",hour:"2-digit",minute:"2-digit"});
/* data dibaca ulang saat disimpan, karena daftar pesanan disegarkan tiap 30 detik */
function ubahPesanan(kode,f){const q=P.find(x=>x.kode==kode);if(!q)return;f(q);ubahP();gambar()}
const isianRp=(label,nilai)=>{const l=buatP("label",{textContent:label}),i=buatP("input",{type:"number",min:0,className:"in wide",value:nilai||""});i.inputMode="numeric";l.append(i);return[l,i]};
const barisRp=(a,b,c)=>{const d=buatP("div",{className:"row "+(c||"")});d.append(buatP("span",{textContent:a}),buatP("b",{textContent:b}));return d};
const sisaBayar=p=>Math.max(0,p.total-(p.bayar||0));

/* riwayat pembayaran: p.bayar tetap total uang diterima, p.riwayat rinciannya */
const CARA=["Tunai","Transfer bank","QRIS"];
const jenisBayar=(sudah,n,total)=>n>=total-sudah?(sudah?"Pelunasan":"Bayar lunas"):(sudah?"Cicilan":"DP (uang muka)");
const daftarBayar=p=>p.riwayat||(p.bayar>0?[{jumlah:p.bayar,jenis:"Tercatat sebelumnya"}]:[]);
const ketBayar=r=>[r.waktu?waktu(r.waktu):"Tanggal tidak tercatat",r.cara,r.oleh&&"diterima "+r.oleh,r.catatan].filter(Boolean).join(" · ");
function tambahBayar(q,n,isi,total){const sudah=q.bayar||0;q.riwayat=[...daftarBayar(q),{waktu:new Date().toISOString(),jumlah:n,jenis:jenisBayar(sudah,n,total),...isi}];q.bayar=sudah+n;try{localStorage.setItem("penerima",isi.oleh)}catch(e){}}
function isianCara(){const lc=buatP("label",{textContent:"Cara bayar"}),c=el("select","","in wide");c.add(new Option("Pilih cara bayar",""));CARA.forEach(x=>c.add(new Option(x)));lc.append(c);
let nama="";try{nama=localStorage.getItem("penerima")||""}catch(e){}
const lo=buatP("label",{textContent:"Diterima oleh (nama admin)"}),o=buatP("input",{className:"in wide",value:nama});lo.append(o);
const lk=buatP("label",{textContent:"Catatan (opsional, misalnya bank pengirim)"}),k=buatP("textarea",{className:"in wide",rows:2,placeholder:"Tambahkan catatan jika ada..."});lk.append(k);o.placeholder="Ketik nama admin";
return{el:[lc,lo,lk],kurang:()=>!c.value?tandai(c,"Cara bayar belum dipilih."):!o.value.trim()?tandai(o,"Nama penerima uang belum diisi."):"",nilai:()=>({cara:c.value,oleh:o.value.trim(),catatan:k.value.trim()})}}
/* isian yang salah: diberi garis merah lalu layar diarahkan ke sana */
function tandai(x,pesan){x.classList.add("salah");x.setAttribute("aria-invalid","true");const lepas=()=>{x.classList.remove("salah");x.removeAttribute("aria-invalid")};x.addEventListener("input",lepas,{once:true});x.addEventListener("change",lepas,{once:true});x.scrollIntoView({block:"center",behavior:"smooth"});x.focus({preventScroll:true});return pesan}
const cekJumlah=(i,sisa)=>{const n=+i.value;return !(n>0)?tandai(i,"Jumlah uang belum diisi."):n>sisa?tandai(i,"Jumlah melebihi sisa "+rp(sisa)+", tidak bisa disimpan."):""};
/* tombol menunggu jawaban server; kalau gagal, jendela tetap terbuka dan bisa dikirim lagi */
async function simpanTunggu(kode,ubah,tombol,err){if(tombol.disabled)return;const asal=[...tombol.childNodes];tombol.disabled=true;err.textContent="";tombol.textContent="⏳ Menyimpan…";await new Promise(r=>setTimeout(r,30));
ubahPesanan(kode,ubah);const salinan=JSON.stringify(P.find(x=>x.kode==kode));let ok=await window.kirimanPesanan;
if(ok!==false)return tutup();
err.textContent="BELUM tersimpan ke server. Periksa internet, lalu tekan Coba kirim lagi.";tombol.textContent="Coba kirim lagi";tombol.disabled=false;
tombol.onclick=async()=>{tombol.disabled=true;tombol.textContent="⏳ Menyimpan…";const n=P.findIndex(x=>x.kode==kode);if(n>=0)P[n]=JSON.parse(salinan);simpan("pesanan",P);if(await window.kirimanPesanan!==false){admin();return tutup()}tombol.textContent="Coba kirim lagi";tombol.disabled=false}}

/* jendela Catat Pembayaran */
const GB={awas:"M12 3l10 18H2zM12 10v5M12 18v.5",dompet:"M3 6h15v3M3 6v13h18V9H3M15 14h3",orang:"M12 4a4 4 0 100 8 4 4 0 000-8zM4 21c0-10 16-10 16 0",sudah:"M5 5h14v16H5zM8 3v4M16 3v4M8 11h8M8 15h8",cek:"M5 13l4 4 10-10",uang:"M3 7h18v10H3zM12 9a3 3 0 100 6 3 3 0 000-6z",kartu:"M3 6h18v13H3zM3 10h18",catat:"M5 4h14v17H5zM8 9h8M8 13h8M8 17h5",simpan:"M5 3h12l3 3v15H4V3zM8 3v5h7V3M8 21v-7h8v7",batal:"M6 6l12 12M18 6L6 18"};
const gb=n=>{const s=el("span","","gb");s.innerHTML=`<svg viewBox="0 0 24 24" aria-hidden="true"><path d="${GB[n]}"/></svg>`;return s};
function catatBayar(p){const sisa=sisaBayar(p),[l,i]=isianRp("Jumlah dibayar sekarang (Rp)",""),f=isianCara(),err=el("p","","pk-pesan"),ket=el("p","","ket");
err.setAttribute("role","alert");i.placeholder="Masukkan jumlah pembayaran";l.classList.add("am-rp");
i.oninput=()=>{const n=+i.value;ket.className="ket "+(n>sisa?"lebih":n&&n<sisa?"kurang":"pas");ket.textContent=!n?"":n>sisa?`Jumlah melebihi sisa ${rp(sisa)}. Tidak bisa disimpan.`:n<sisa?`Pembayaran masih kurang ${rp(sisa-n)}. Akan dicatat sebagai ${jenisBayar(p.bayar||0,n,p.total)}.`:`Pas. Akan dicatat sebagai ${jenisBayar(p.bayar||0,n,p.total)}, sisa Rp 0.`};
const isian=[[l,"uang",1],[f.el[0],"kartu",1],[f.el[1],"orang",1],[f.el[2],"catat",0]].map(([x,n,wajib])=>{const teks=x.firstChild,j=el("span","","judul");j.append(gb(n),teks.textContent);if(wajib)j.append(el("em"," *"));teks.replaceWith(j);return x});
const kepala=el("div","","bk"),judul=el("div");judul.append(el("h2","Catat Pembayaran"),el("p","Masukkan detail pembayaran penyewa"));kepala.append(gb("dompet"),judul);
const sel=(nama,nilai,ket)=>{const d=el("div");d.append(el("small",nama),el("b",nilai));if(ket)d.append(el("span",ket));return d};
const m=M.find(x=>x[0]==p.unit),ringkas=el("div","","br"),penyewa=sel("Penyewa",p.nama),unit=el("div");
penyewa.prepend(gb("orang"));if(m&&m[5]){const g=buatP("img",{src:m[5],alt:""});unit.append(g)}const teksUnit=el("div");teksUnit.append(el("b",p.unit),el("span",p.plat||p.kode));unit.append(teksUnit);ringkas.append(penyewa,unit,sel("Total Sewa",rp(p.total)));
const kotak=(c,n,nama,nilai)=>{const d=el("div","",c),t=el("div");t.append(el("small",nama),el("b",nilai));d.append(gb(n),t);return d},dua=el("div","","bd");
dua.append(kotak("sudah","sudah","Sudah Dibayar",rp(p.bayar||0)),sisa?kotak("sisa hutang","awas","Belum Lunas, Sisa",rp(sisa)):kotak("sisa","cek","Lunas, Sisa",rp(0)));
const simpanT=tbl(["Simpan Pembayaran",()=>{const n=+i.value,q=P.find(x=>x.kode==p.kode);if(!q)return;const salah=cekJumlah(i,sisaBayar(q))||f.kurang();if(salah)return err.textContent=salah;simpanTunggu(p.kode,q=>tambahBayar(q,n,f.nilai(),q.total),simpanT,err)}]),batalT=tbl(["Batal",tutup,"in"]);
simpanT.prepend(gb("simpan"));batalT.prepend(gb("batal"));const kaki=el("div","","bt");kaki.append(batalT,simpanT);
const badan=el("div","","bb"),w=el("div","","am-bayar");badan.append(ringkas,dua,isian[0],ket,...isian.slice(1),err,kaki);w.append(kepala,badan);buka(w)}
function batalBayar(p,ke){const r=daftarBayar(p)[ke],l=buatP("label",{textContent:"Alasan dibatalkan"}),i=buatP("input",{className:"in wide"}),err=el("p","","pk-pesan");l.append(i);
buka(el("h2","Batalkan catatan pembayaran"),el("p",`${r.jenis} ${rp(r.jumlah)}. Catatan tetap terlihat di riwayat sebagai dibatalkan.`),l,err,
tbl(["Batalkan catatan ini",()=>{if(!i.value.trim())return err.textContent="Isi alasannya.";ubahPesanan(p.kode,q=>{const d=daftarBayar(q).map(x=>({...x}));if(!d[ke]||d[ke].batal)return;d[ke].batal=i.value.trim();q.riwayat=d;q.bayar=Math.max(0,(q.bayar||0)-d[ke].jumlah)});tutup()}]),tbl(["Tutup",tutup,"in"]))}
function kotakRiwayat(p){const w=el("div","","am-riwayat");w.append(el("h5","Riwayat pembayaran"));const d=daftarBayar(p);if(!d.length)w.append(el("p","Belum ada uang yang diterima."));
d.forEach((r,n)=>{const b=el("div","",r.batal?"batal":""),kiri=el("div");kiri.append(el("b",r.jenis+" · "+rp(r.jumlah)),el("small",ketBayar(r)));if(r.batal)kiri.append(el("small","DIBATALKAN: "+r.batal));b.append(kiri);
if(!r.batal&&p.status!="Batal"){const t=el("button","Batalkan","am-koreksi");t.type="button";t.onclick=()=>batalBayar(p,n);b.append(t)}w.append(b)});return w}
function statusSurat(p){const i=p.scanInfo;return el("div",p.scan?"✓ Surat bertanda tangan SUDAH diunggah"+(i?` (${i.nama}, ${waktu(i.waktu)})`:""):"✗ Surat bertanda tangan BELUM diunggah","am-surat "+(p.scan?"sudah":"belum"))}

function setujui(p){const [l,i]=isianRp("Uang yang sudah diterima (Rp)",p.dp||Math.min(p.total,dpUntuk(p.unit))),err=el("p","","pk-pesan"),f=isianCara();
buka(el("h2","Setujui pesanan"),el("p",`${p.nama} · ${p.unit}`),barisRp("Total sewa",rp(p.total)),l,...f.el,err,tbl(["Terima uang dan setujui",function(){const n=+i.value,salah=cekJumlah(i,sisaBayar(p))||f.kurang();if(salah)return err.textContent=salah;simpanTunggu(p.kode,q=>{if(!(q.bayar>0))delete q.riwayat;tambahBayar(q,n,f.nilai(),q.total);q.status="Dikonfirmasi"},this,err)}]),tbl(["Batal",tutup,"in"]))}

function serahkan(p){const m=M.find(m=>m[0]==p.unit),luar=P.filter(x=>x.unit==p.unit&&x.status=="Jalan");
if(m&&luar.length>=jumlahUnit(m))return buka(el("h2","Kendaraan belum kembali"),el("p",`${p.unit} masih dipakai ${luar.map(x=>x.nama+" ("+x.kode+")").join(", ")}. Selesaikan pengembaliannya dulu.`),tbl(["Tutup",tutup]));
const awal=new Date(p.mulai)-Date.now()>36e5;
const lp=buatP("label",{textContent:"Unit yang diserahkan (nomor polisi)"}),sp=el("select","","in wide");lp.append(sp);isiPlat(sp,p.unit,p.mulai,p.akhir,p.kode);if(p.plat)sp.value=p.plat;lp.hidden=!platUnit(p.unit).length;
buka(el("h2","Serahkan kendaraan"),el("p",`${p.unit} untuk ${p.nama}`),awal?el("p",`Perhatian: jadwal sewa baru mulai ${waktu(p.mulai)}.`,"ingat"):el("p"),sisaBayar(p)?barisRp("Belum dibayar",rp(sisaBayar(p))):el("p"),lp,
tbl(["Ya, sudah diserahkan",()=>{ubahPesanan(p.kode,q=>{q.status="Jalan";if(sp.value)q.plat=sp.value});tutup()}]),tbl(["Batal",tutup,"in"]))}

function terimaKembali(p){
const jam=Math.max(0,Math.ceil((Date.now()-new Date(p.akhir))/36e5)),denda=jam*(+CFG.denda||0),total=p.total+denda,kurang=Math.max(0,total-(p.bayar||0));
const [l,i]=isianRp("Dibayar sekarang (Rp)",kurang);l.hidden=!kurang;
const f=isianCara(),err=el("p","","pk-pesan");f.el.forEach(x=>x.hidden=!kurang);
const isi=[el("h2","Kendaraan kembali"),el("p",`${p.unit} · ${p.nama}`),barisRp("Batas kembali",waktu(p.akhir)),barisRp("Kembali sekarang",waktu(Date.now())),barisRp("Terlambat",jam?jam+" jam":"Tidak"),barisRp("Biaya sewa",rp(p.total))];
if(jam)isi.push(barisRp("Denda",denda?rp(denda):"Denda per jam belum diisi di Pengaturan"));
isi.push(barisRp("Sudah dibayar",rp(p.bayar||0)),barisRp("Sisa yang harus dibayar",rp(kurang),"tebal"),l,...f.el,err,
tbl(["Selesai, kendaraan sudah diterima",function(){const n=Math.max(0,+i.value||0),salah=n>kurang?cekJumlah(i,kurang):n?f.kurang():"";if(salah)return err.textContent=salah;simpanTunggu(p.kode,q=>{if(q.status!="Jalan")return;q.total=total;if(denda)q.denda=denda;if(n)tambahBayar(q,n,f.nilai(),total);q.status="Selesai";q.kembali=hariIni(0)},this,err)}]),tbl(["Batal",tutup,"in"]));
buka(...isi)}

/* file dipilih dulu, baru tersimpan setelah tombol Simpan ditekan. Disimpan di luar kartu agar tidak hilang saat daftar disegarkan */
const suratPilihan=new Map();
function unggahSurat(p,info){const w=el("div","","am-berkas"),f=buatP("input",{type:"file",accept:"image/*,application/pdf",className:"in wide"}),tunggu=el("div","","am-tunggu");f.setAttribute("aria-label","Pilih surat bertanda tangan");
const tampil=()=>{const x=suratPilihan.get(p.kode);tunggu.hidden=!x;if(!x)return tunggu.replaceChildren();
const tb=(t,fn,c)=>{const b=el("button",t,c);b.type="button";b.onclick=fn;return b};
tunggu.replaceChildren(el("b",`File dipilih: ${x.nama}. BELUM disimpan.`),tb("Simpan surat",()=>{suratPilihan.delete(p.kode);ubahPesanan(p.kode,q=>{q.scan=x.data;q.scanInfo={nama:x.nama,waktu:new Date().toISOString()}})},"am-simpan"),tb("Lihat dulu",()=>lihatGambar(x.data,"Surat")),tb("Batal",()=>{suratPilihan.delete(p.kode);f.value="";tampil()}))};
f.onchange=()=>{const x=f.files[0];info.textContent="";suratPilihan.delete(p.kode);tampil();if(!x)return;const foto=x.type.startsWith("image/");if(x.size>(foto?15e6:1e6))return info.textContent=foto?"Foto maksimal 15 MB.":"File PDF maksimal 1 MB.";
const pakai=data=>{if(data.length>14e5)return info.textContent="File masih terlalu besar, coba foto ulang.";suratPilihan.set(p.kode,{data,nama:x.name});gambarUlang()},gagalBaca=()=>info.textContent="File gagal dibaca, coba lagi.";
const r=new FileReader();r.onerror=gagalBaca;r.onload=()=>{if(!foto)return pakai(r.result);
/* foto diperkecil supaya cepat tersimpan */
const g=new Image();g.onerror=gagalBaca;g.onload=()=>{const k=Math.min(1,1600/Math.max(g.width,g.height)),c=document.createElement("canvas");c.width=g.width*k;c.height=g.height*k;const z=c.getContext("2d");z.fillStyle="#fff";z.fillRect(0,0,c.width,c.height);z.drawImage(g,0,0,c.width,c.height);const kecil=c.toDataURL("image/jpeg",.75);pakai(kecil.length<r.result.length?kecil:r.result)};g.src=r.result};r.readAsDataURL(x)};
/* kartu bisa sudah diganti saat file selesai dibaca */
const gambarUlang=()=>w.isConnected?tampil():admin();
w.append(el("span",p.scan?"Ganti surat bertanda tangan:":"Unggah surat yang sudah ditandatangani:"),f,tunggu,info);tampil();return w}
const lihatGambar=(src,nama)=>{const m=src.startsWith("data:image")?buatP("img",{alt:nama}):buatP("iframe");m.src=src;m.className="pindai";buka(tbl(["Tutup",tutup,"in"]),m)};

kartu=p=>{const r=el("div","","c blk pk "+p.status),kepala=el("div","","pk-kepala"),siapa=el("div");
siapa.append(el("h3",p.nama||"-"),el("small",p.kode+" · "+(p.hp||"tanpa nomor")));
const lambat=p.status=="Jalan"&&new Date(p.akhir)<Date.now();
kepala.append(siapa,el("span",lambat?"Terlambat kembali":namaStatus[p.status]||p.status,"lbl "+(lambat?"telat":p.status)));
const info=el("div","","pk-info");
info.append(barisRp("Kendaraan",p.unit+(p.plat?" · "+p.plat:"")+(p.jenis?" · "+p.jenis:"")),barisRp("Mulai",waktu(p.mulai)),barisRp("Selesai",waktu(p.akhir)),barisRp("Total",rp(p.total)+(p.denda?" (termasuk denda "+rp(p.denda)+")":"")));
if(p.status!="Batal")info.append(barisRp("Pembayaran",!sisaBayar(p)?"Lunas":p.bayar>0?"Kurang "+rp(sisaBayar(p)):"Belum bayar",sisaBayar(p)?"kurang":"lunas"));
const titik=p.jemput||p.antar;if(titik&&titik!=KANTOR){const a=el("a",titik,"titikMaps");a.target="_blank";a.rel="noopener";a.href=/^https:\/\/(maps\.app\.goo\.gl|(www\.)?google\.com\/maps)/.test(titik)?titik:"https://www.google.com/maps/search/?api=1&query="+encodeURIComponent(titik+" Malinau");info.append(a)}
r.append(kepala,info);
const aksi=el("div","","pk-aksi"),pesan=el("p","","pk-pesan");
if(p.status=="Menunggu")aksi.append(tbl(["Setujui dan catat uang muka",()=>setujui(p)]));
if(p.status=="Dikonfirmasi"){
if(p.scan)aksi.append(tbl(["Serahkan kendaraan",()=>serahkan(p)]));
}
if(p.status=="Jalan")aksi.append(tbl(["Kendaraan sudah kembali",()=>terimaKembali(p)]));
if(p.hp){const w=el("a","WhatsApp pelanggan","btn garis");w.target="_blank";w.rel="noopener";w.href=`https://wa.me/${p.hp.replace(/\D/g,"").replace(/^0/,"62")}?text=${encodeURIComponent(pesanPelanggan(p))}`;aksi.append(w)}
r.append(aksi);
const d=el("details","","pk-rinci");d.open=bukaRincian.has(p.kode);d.ontoggle=()=>bukaRincian[d.open?"add":"delete"](p.kode);
d.append(el("summary","Dokumen, pembayaran, dan data penyewa"));
const dok=el("div","","alat");
if(p.status!="Menunggu"&&p.status!="Batal")dok.append(tbl(["Struk",()=>struk(p),"in"]),tbl(["Surat perjanjian",()=>surat(p),"in"]));
if(p.scan)dok.append(tbl(["Lihat surat bertanda tangan",()=>lihatGambar(p.scan,"Surat"),"in"]));
Object.entries(p.berkas||{}).forEach(([k,src])=>dok.append(tbl(["Lihat "+(k=="bukti"?"bukti transfer":k.toUpperCase()),()=>lihatGambar(src,k),"in"])));
d.append(dok);
if(p.status!="Menunggu"&&p.status!="Batal")d.append(statusSurat(p));
if(p.status=="Dikonfirmasi"&&!p.scan)d.append(el("p","Sebelum diserahkan: tekan Surat perjanjian untuk mencetak, minta tanda tangan, lalu unggah fotonya dan tekan Simpan surat.","am-langkah"));
if(p.status=="Jalan"||p.status=="Dikonfirmasi")d.append(unggahSurat(p,pesan));
d.append(kotakRiwayat(p));
if(p.status!="Batal"){if(p.status!="Menunggu"&&sisaBayar(p))d.append(tbl(["Catat pembayaran",()=>catatBayar(p),"in"]));
[["nik","NIK penyewa"],["alamat","Alamat penyewa"]].forEach(([k,t])=>{const l=buatP("label",{textContent:t}),i=buatP("input",{className:"in wide",value:p[k]||""});l.append(i);i.onchange=()=>{const q=P.find(x=>x.kode==p.kode);q[k]=i.value.trim();simpan("pesanan",P)};d.append(l)})}
const l=buatP("label",{textContent:"Perbaiki status (hanya jika salah tekan)"}),s=el("select","","in wide");ST.forEach(x=>s.add(new Option(x)));s.value=p.status;s.onchange=()=>ubahPesanan(p.kode,q=>q.status=s.value);l.append(s);d.append(l);
if(p.status=="Menunggu"||p.status=="Dikonfirmasi")d.append(dua(tbl(["Batalkan pesanan",()=>ubahPesanan(p.kode,q=>q.status="Batal"),"in bahaya"])));
r.append(d);return r};
admin();
//@@
/* tampilan admin: ikon garis seragam dan tanda pesanan baru */
(()=>{const adm=$("admin");if(!adm)return;
const GARIS={dash:'<path d="M3 11l9-8 9 8M5 10v10h5v-6h4v6h5V10"/>',cek:'<circle cx="11" cy="11" r="7"/><path d="M21 21l-5-5M8 11l2 2 4-4"/>',order:'<path d="M9 4H6v17h12V4h-3M9 3h6v3H9zM9 11h6M9 15h6"/>',kal:'<path d="M4 6h16v15H4zM4 10h16M8 3v5M16 3v5"/>',lap:'<path d="M4 20h16M7 20v-7M12 20V5M17 20v-10"/>',arm:'<path d="M3 16v-4l2-5h14l2 5v4H3zM3 12h18M6 16v3M18 16v3M7 14h.01M17 14h.01"/>',isi:'<path d="M4 20l1-4L16 5l3 3L8 19zM14 7l3 3"/>',set:'<path d="M4 7h10M18 7h2M4 17h2M10 17h10"/><circle cx="16" cy="7" r="2"/><circle cx="8" cy="17" r="2"/>',situs:'<path d="M14 4h6v6M20 4l-9 9M10 5H5v14h14v-5"/>',lonceng:'<path d="M6 17V11a6 6 0 0112 0v6l2 2H4zM10 21h4"/>'};
const ikon=n=>{const s=document.createElement("span");s.className="ik";s.innerHTML=`<svg viewBox="0 0 24 24" aria-hidden="true">${GARIS[n]}</svg>`;return s};
const lencana=el("b","","lencana");
adm.querySelectorAll("aside [data-t]").forEach(b=>{const t=b.dataset.t,nama=b.textContent.trim();if(!GARIS[t])return;b.replaceChildren(ikon(t),el("span",nama));if(t=="order")b.append(lencana);
const h=adm.querySelector(`[data-p="${t}"] h2`);if(h)h.prepend(ikon(t))});
const situs=adm.querySelector("aside a");situs.replaceChildren(ikon("situs"),el("span","Lihat situs"));
const spanduk=el("div","","baru");spanduk.setAttribute("role","alert");spanduk.hidden=true;
const teks=el("div");spanduk.append(ikon("lonceng"),teks,tbl(["Lihat pesanan",()=>{$("fs").value="Semua";$("q").value="";adm.querySelector("[data-t=order]").click();
const m=P.find(p=>p.status=="Menunggu"),j=m&&(M.find(x=>x[0]==m.unit)||[])[1]=="Motor"?"Motor":"Mobil";document.querySelector(`#tabK [data-v="${j}"]`)?.click();
const n=[...P].reverse().find(p=>p.status=="Menunggu");if(n)window.amBukaPesanan(n.kode);scrollTo(0,0)}]));
adm.querySelector(".isiadm").prepend(spanduk);
/* buka detail satu pesanan, dari halaman admin mana pun */
window.amBukaPesanan=kode=>{const n=P.find(p=>p.kode==kode);if(!n)return;$("lapis").hidden=true;$("fs").value="Semua";$("q").value="";adm.querySelector("[data-t=order]").click();
const k=(M.find(x=>x[0]==n.unit)||[])[1]=="Motor"?"Motor":"Mobil";document.querySelector(`#tabK [data-v="${k}"]`)?.click();setTimeout(()=>{adm.dispatchEvent(new CustomEvent("am-buka",{detail:kode}));scrollTo(0,0)},80)};
let dikenal=null,audio;
const bunyi=()=>{try{audio=audio||new AudioContext();audio.resume();[0,.22].forEach((t,i)=>{const o=audio.createOscillator(),g=audio.createGain();o.frequency.value=i?1175:880;g.gain.setValueAtTime(.2,audio.currentTime+t);g.gain.exponentialRampToValueAtTime(.001,audio.currentTime+t+.3);o.connect(g).connect(audio.destination);o.start(audio.currentTime+t);o.stop(audio.currentTime+t+.3)})}catch(e){}};
/* suara baru boleh diputar browser setelah halaman pernah diketuk */
addEventListener("pointerdown",()=>{try{audio=audio||new AudioContext();audio.resume()}catch(e){}},{once:true});
function tanda(){const m=P.filter(p=>p.status=="Menunggu"),n=m.length;
lencana.textContent=n;lencana.hidden=!n;spanduk.hidden=!n||tab=="order";
teks.replaceChildren(el("strong",n+" pesanan baru menunggu persetujuan"),el("small",m.slice(-3).reverse().map(p=>p.nama+" ("+p.unit+")").join(", ")));
if(location.hash=="#admin"){document.title=(n?`(${n}) `:"")+"Admin Malinau Prestige";if(dikenal&&m.some(p=>!dikenal.has(p.kode)))bunyi();dikenal=new Set(m.map(p=>p.kode))}}
const asli=admin;admin=()=>{asli();tanda()};
adm.querySelector("aside").addEventListener("click",()=>setTimeout(tanda));addEventListener("hashchange",()=>setTimeout(admin));
admin()})();

/* chat admin: pelanggan pilih kebutuhan, pesan tersusun otomatis */
(()=>{const BUTUH=[["Mobil dengan sopir","saya ingin sewa mobil dengan sopir.","Alamat jemput dan tujuan"],["Mobil lepas kunci","saya ingin sewa mobil lepas kunci.","Mobil yang diinginkan"],["Sewa motor","saya ingin sewa motor.","Ambil di kantor atau diantar ke mana"],["Antar jemput","saya butuh layanan antar jemput.","Lokasi jemput dan tujuan"],["Tanya pesanan","saya ingin menanyakan pesanan saya.","Kode booking (MP-...)"],["Bulanan atau proyek","saya ingin menanyakan sewa bulanan atau proyek.","Jumlah unit dan lama sewa"]];
const d=document.createElement("dialog");d.id="tanyaWA";
d.innerHTML='<form method="dialog"><button class="tutup" aria-label="Tutup">×</button></form><h3>Butuh apa?</h3><div class="pil"></div><label>Nama<input class="in" autocomplete="name"></label><label>Tanggal<input class="in" type="date"></label><label><span></span><input class="in"></label><a class="btn" target="_blank" rel="noopener">Kirim lewat WhatsApp</a>';
document.body.append(d);
const [nm,tg,dt]=d.querySelectorAll("input"),kirim=d.querySelector("a"),pil=d.querySelector(".pil"),lbl=dt.previousElementSibling;let i=0;
const PESAN_EN=["I would like to rent a car with a driver.","I would like to rent a self-drive car.","I would like to rent a motorbike.","I need an airport or port transfer.","I would like to ask about my booking.","I would like to ask about a monthly or project rental."];
const isi=()=>{const en=LOK()=="en-GB",e=x=>en?EN[x]||x:x;lbl.textContent=BUTUH[i][2];[...pil.children].forEach((b,n)=>b.setAttribute("aria-pressed",n==i));
kirim.href="https://wa.me/"+WA+"?text="+encodeURIComponent([en?"Hello admin, "+PESAN_EN[i]:"Halo admin, "+BUTUH[i][1],nm.value&&e("Nama")+": "+nm.value,tg.value&&e("Tanggal")+": "+tg.value,dt.value&&e(BUTUH[i][2])+": "+dt.value].filter(Boolean).join("\n"))};
BUTUH.forEach(([t],n)=>{const b=document.createElement("button");b.type="button";b.textContent=t;b.onclick=()=>{i=n;isi()};pil.append(b)});
d.oninput=isi;kirim.addEventListener("pointerdown",isi);addEventListener("click",()=>setTimeout(isi));kirim.onclick=()=>setTimeout(()=>d.close(),100);
const buka=(n,isian="")=>{i=n;dt.value=isian;isi();d.showModal()};
document.addEventListener("click",e=>{const c=e.target.closest("#antar .c"),a=e.target.closest("a");
if(c){buka(3,c.querySelector("h3").textContent);return}
if(a&&!d.contains(a)&&a.getAttribute("href")=="https://wa.me/"+WA){e.preventDefault();buka(0)}},true);
const kartuAntar=()=>document.querySelectorAll("#antar .c").forEach(c=>{c.tabIndex=0;c.setAttribute("role","button")});
kartuAntar();const g=document.querySelector("#antar .g");new MutationObserver(kartuAntar).observe(g,{childList:true});
g.addEventListener("keydown",e=>{if(e.key=="Enter"||e.key==" "){e.preventDefault();e.target.click()}})})();

/* logo menu atas dari pengaturan admin */
function pasangLogo(){const l=document.querySelector(".bar .logo"),v=localStorage.getItem("logo");if(!l)return;l.classList.toggle("gambar",!!v);l.style.backgroundImage=v?`url("${v}")`:"";l.style.setProperty("--s",skalaLogo("barLogo"));if(v)potongLogo(v).then(c=>l.style.backgroundImage=`url("${c.toDataURL()}")`).catch(()=>{})}
pasangLogo();

/* admin lebih mudah: kelompok menu, panduan, kartu angka bisa diketuk */
(()=>{const adm=document.getElementById("admin");if(!adm)return;
const buat=(t,c,x)=>{const e=document.createElement(t);e.className=c;if(x)e.textContent=x;return e};
[["dash","Kerja harian"],["arm","Atur situs"]].forEach(([t,n])=>{const b=adm.querySelector(`aside [data-t="${t}"]`);if(b)b.before(buat("small","grup",n))});
const ring=document.getElementById("ring"),kerja=document.getElementById("dekat").closest(".c");ring.after(kerja);
const d=buat("details","c blk panduan");d.append(buat("summary","","Cara memakai admin (4 langkah)"));const ol=buat("ol","");
["Pesanan masuk: cek data, terima uang muka, setujui.","Diproses: cetak surat perjanjian, unggah yang sudah ditandatangani, serahkan kendaraan.","Sedang disewa: saat kendaraan pulang, tekan Kendaraan sudah kembali.","Dikembalikan: sewa selesai dan masuk ke Laporan."].forEach(t=>ol.append(buat("li","",t)));
d.append(ol);ring.before(d);
const ke=(t,s)=>{if(s)document.getElementById("fs").value=s;adm.querySelector(`aside [data-t="${t}"]`).click()},tuju=[["order","Semua"],["order","Menunggu"],["order","Jalan"],["lap"]];
const siap=()=>[...ring.children].forEach(c=>{c.tabIndex=0;c.setAttribute("role","button")});
ring.addEventListener("click",e=>{const i=[...ring.children].findIndex(c=>c.contains(e.target));if(i>=0)ke(...tuju[i])});
ring.addEventListener("keydown",e=>{if(e.key=="Enter")e.target.click()});
new MutationObserver(siap).observe(ring,{childList:true});siap()})();

/* popup galeri wisata sesuai contoh desain */
(()=>{const d=document.createElement("dialog");d.id="foto2";
d.innerHTML='<button type="button" class="x" aria-label="Tutup">×</button><div class="bingkai"><div class="gbr" role="img"></div><button type="button" class="nav kiri" aria-label="Foto sebelumnya">‹</button><button type="button" class="nav kanan" aria-label="Foto berikutnya">›</button></div><div class="bawah2"><div><h3></h3><p></p></div><button type="button" class="btn">Tutup ×</button></div>';
document.body.append(d);let i=0;const semua=()=>[...document.querySelectorAll(".gal figure")],q=s=>d.querySelector(s);
const tampil=n=>{const l=semua();i=(n+l.length)%l.length;const f=l[i];q(".gbr").style.backgroundImage=f.style.backgroundImage;q(".gbr").setAttribute("aria-label",f.querySelector("b").textContent);q("h3").textContent=f.querySelector("b").textContent;q("p").textContent=f.querySelector("span").textContent};
const buka=e=>{const f=e.target.closest(".gal figure");if(!f||f.querySelector("[contenteditable]")||(e.type=="keydown"&&e.key!="Enter"&&e.key!=" "))return;e.preventDefault();e.stopPropagation();tampil(semua().indexOf(f));d.showModal()};
document.addEventListener("click",buka,true);document.addEventListener("keydown",buka,true);
q(".kiri").onclick=()=>tampil(i-1);q(".kanan").onclick=()=>tampil(i+1);q(".x").onclick=q(".bawah2 .btn").onclick=()=>d.close();
d.onclick=e=>{if(e.target==d)d.close()};d.onkeydown=e=>{if(e.key=="ArrowLeft")tampil(i-1);if(e.key=="ArrowRight")tampil(i+1)}})();

/* isian kosong: beri peringatan di tempatnya dan arahkan ke sana */
(()=>{const g=id=>document.getElementById(id),form=g("f");if(!form)return;
const isi=id=>g(id).value.trim(),kotak=id=>id=="jenis"?form.querySelector(".pilihan"):id=="lokasi"?g("antarMotor"):id=="unit"?g("bukaMobil").parentElement:id=="jemput"?g("wj"):g(id).closest("label");
const CEK={jenis:()=>g("f").elements.jenis.value?"":"Pilih dulu: dengan sopir atau tanpa sopir.",lokasi:()=>window.belumLokasi?.()?"Pilih dulu: ambil di kantor atau diantar.":"",unit:()=>!isi("unit")?"Pilih kendaraan dulu.":isi("mulai")&&isi("akhir")&&sisaUnit(isi("unit"),isi("mulai"),isi("akhir"))<1?"Sudah dipesan pada jadwal ini. Pilih kendaraan atau tanggal lain.":"",
nama:()=>isi("nama")?"":"Isi nama Anda.",
hp:()=>/^(08|628)\d{8,11}$/.test(isi("hp"))?"":"Isi nomor WhatsApp, contoh 081234567890.",
jemput:()=>!g("f").elements.jenis.value||window.belumLokasi?.()||isi("jemput")?"":"Tentukan titik jemput atau antar.",
mulai:()=>!isi("mulai")?"Pilih tanggal dan jam mulai.":isi("akhir")&&new Date(isi("mulai"))<Date.now()-6e5?cekJadwal(isi("mulai"),isi("akhir")):"",
akhir:()=>!isi("akhir")?"Pilih tanggal dan jam selesai.":isi("mulai")&&new Date(isi("akhir"))<sehari(isi("mulai"))?"Sewa minimal 1 hari.":""};
const tanda=(id,t)=>{const k=kotak(id);let s=k.querySelector(":scope>.salah");k.classList.toggle("kurang-isi",!!t);
if(!t){s&&s.remove();return}if(!s){s=document.createElement("small");s.className="salah";s.setAttribute("role","alert");k.append(s)}if(s.textContent!=t)s.textContent=t};
document.addEventListener("submit",e=>{if(e.target!=form)return;
const salah=Object.keys(CEK).filter(id=>{const t=CEK[id]();tanda(id,t);return t}).sort((a,b)=>kotak(a).compareDocumentPosition(kotak(b))&4?-1:1);
if(!salah.length)return;e.preventDefault();e.stopPropagation();
g("err").textContent="Masih ada "+salah.length+" isian yang perlu dilengkapi.";
const k=kotak(salah[0]);setTimeout(()=>{(k.querySelector("input:not([type=hidden]),button")||k).focus({preventScroll:true});k.scrollIntoView({block:"center"})},80)},true);
["input","change","click"].forEach(ev=>form.addEventListener(ev,()=>setTimeout(()=>{const l=form.querySelectorAll(".kurang-isi");if(!l.length)return;
Object.keys(CEK).forEach(id=>{if(kotak(id).classList.contains("kurang-isi"))tanda(id,CEK[id]())});if(!form.querySelector(".kurang-isi"))g("err").textContent=""},60)))})();

//@@
/* latar Persyaratan, Antar Jemput, dan Galeri: foto dan posisinya diatur admin, terpisah untuk HP dan laptop */
(()=>{const BAGIAN={syarat:["Persyaratan Sewa","/assets/latar-syarat.webp"],antar:["Antar Jemput","/assets/latar-antar2.webp"],wisata:["Galeri Wisata","/assets/galeri-jembatan.webp"]};
const AWAL={syarat:{hp:{x:66,y:50,z:100},pc:{x:50,y:50,z:100}},antar:{hp:{x:100,y:50,z:100},pc:{x:100,y:50,z:100}},wisata:{hp:{x:100,y:50,z:100},pc:{x:100,y:50,z:100}}};
const baca=()=>{try{return JSON.parse(localStorage.getItem("latarAtur"))||{}}catch(e){return{}}};
const foto=k=>localStorage.getItem("latarFoto_"+k)||"";
const gaya=document.createElement("style");gaya.textContent=`
main section.latar-sendiri::before{display:none!important}
.latarku{position:absolute;top:0;right:calc(50% - 50vw);width:100vw;height:230px;z-index:-1;overflow:hidden;pointer-events:none;-webkit-mask:linear-gradient(transparent,#000 24px,#000 62%,transparent);mask:linear-gradient(transparent,#000 24px,#000 62%,transparent)}
.latarku img,.pratinjau img{width:100%;height:100%;object-fit:cover;display:block;object-position:var(--x) var(--y);transform-origin:var(--x) var(--y);transform:scale(var(--z))}
@media(min-width:1001px){.latarku{width:min(70vw,1400px);height:290px;-webkit-mask:linear-gradient(90deg,transparent,#000 35%),linear-gradient(transparent,#000 24px,#000 82%,transparent);-webkit-mask-composite:source-in;mask:linear-gradient(90deg,transparent,#000 35%),linear-gradient(transparent,#000 24px,#000 82%,transparent);mask-composite:intersect}}
.pratinjau{position:relative;overflow:hidden;border-radius:12px;border:2px solid var(--ln);background:#eef6ff;touch-action:none;cursor:grab;width:100%}
.pratinjau img{pointer-events:none;user-select:none}
.pratinjau.hp{max-width:390px;aspect-ratio:390/230}.pratinjau.pc{aspect-ratio:960/290}
.pratinjau::after{content:"";position:absolute;inset:0;pointer-events:none;background:linear-gradient(transparent 62%,#eef6ff)}
.pratinjau.pc::after{background:linear-gradient(90deg,#eef6ff,#eef6ff00 35%),linear-gradient(transparent 82%,#eef6ff)}
.aturlatar{display:grid;gap:12px}.aturlatar input[type=range]{width:100%}.aturlatar .dua2{display:flex;gap:8px;flex-wrap:wrap}.aturlatar .dua2 button{flex:1;min-height:44px}.aturlatar .pilih-on{background:#0b63d1;color:#fff}`;document.head.append(gaya);
const lebar=matchMedia("(min-width:1001px)");
const atur=(k,d,semua)=>Object.assign({},AWAL[k][d],(semua[k]||{})[d]);
const vars=(x,v)=>{x.style.setProperty("--x",v.x+"%");x.style.setProperty("--y",v.y+"%");x.style.setProperty("--z",v.z/100)};
function pasang(){const semua=baca();for(const k in BAGIAN){const s=document.getElementById(k);if(!s)continue;let w=s.querySelector(":scope>.latarku");
const f=foto(k),pakai=f||semua[k];s.classList.toggle("latar-sendiri",!!pakai);if(!pakai){w&&w.remove();continue}
if(!w){w=document.createElement("div");w.className="latarku";const i=document.createElement("img");i.alt="";w.append(i);s.prepend(w)}
const i=w.firstChild,src=f||BAGIAN[k][1];if(i.getAttribute("src")!=src)i.src=src;vars(w,atur(k,lebar.matches?"pc":"hp",semua))}}
pasang();lebar.addEventListener("change",pasang);addEventListener("hashchange",pasang);

const set=document.querySelector('#admin [data-p="set"]');if(!set)return;
const kotak=document.createElement("details");kotak.className="lipat";
kotak.innerHTML=`<summary>Latar Persyaratan, Antar Jemput, dan Galeri</summary><div class="c aturlatar">
<label>Bagian<select class="in"></select></label>
<label>Ganti foto (paling bagus foto melebar/landscape)<input type="file" accept="image/*" class="in"></label>
<div class="dua2"><button type="button" class="in" data-d="hp">Atur untuk HP</button><button type="button" class="in" data-d="pc">Atur untuk laptop</button></div>
<div class="pratinjau"><img alt="Pratinjau latar"></div>
<small>Geser foto di kotak dengan jari atau mouse. Pratinjau ini perkiraan, hasil bisa sedikit beda tergantung lebar layar.</small>
<label>Perbesar<input type="range" data-k="z" min="100" max="250"></label>
<label>Kiri ↔ kanan<input type="range" data-k="x" min="0" max="100"></label>
<label>Atas ↔ bawah<input type="range" data-k="y" min="0" max="100"></label>
<div class="dua2"><button type="button" class="btn" data-a="simpan">Simpan posisi</button><button type="button" class="in" data-a="bawaan">Kembalikan bawaan</button></div>
<p role="status"></p></div>`;
set.append(kotak);
const q=s=>kotak.querySelector(s),pilih=q("select"),file=q("[type=file]"),pr=q(".pratinjau"),img=pr.firstElementChild,status=q("[role=status]");
for(const k in BAGIAN)pilih.add(new Option(BAGIAN[k][0],k));
let d=innerWidth>1000?"pc":"hp",draf={};
const muat=()=>{const k=pilih.value,s=baca();draf={hp:atur(k,"hp",s),pc:atur(k,"pc",s)};img.src=foto(k)||BAGIAN[k][1];tampil()};
function tampil(){const v=draf[d];pr.className="pratinjau "+d;vars(pr,v);kotak.querySelectorAll("[data-k]").forEach(r=>r.value=v[r.dataset.k]);kotak.querySelectorAll("[data-d]").forEach(b=>b.classList.toggle("pilih-on",b.dataset.d==d))}
pilih.onchange=()=>{status.textContent="";muat()};
kotak.querySelectorAll("[data-d]").forEach(b=>b.onclick=()=>{d=b.dataset.d;tampil()});
kotak.querySelectorAll("[data-k]").forEach(r=>r.oninput=()=>{draf[d][r.dataset.k]=+r.value;tampil();status.textContent="Belum disimpan."});
let awal=null;
pr.onpointerdown=e=>{awal=[e.clientX,e.clientY];pr.setPointerCapture(e.pointerId)};
pr.onpointerup=pr.onpointercancel=()=>awal=null;
pr.onpointermove=e=>{if(!awal||!img.naturalWidth)return;const v=draf[d],W=pr.clientWidth,H=pr.clientHeight,c=Math.max(W/img.naturalWidth,H/img.naturalHeight)*v.z/100;
const geser=(n,selisih,sisa)=>{if(sisa>1)v[n]=Math.max(0,Math.min(100,v[n]-selisih/sisa*100))};
geser("x",e.clientX-awal[0],img.naturalWidth*c-W);geser("y",e.clientY-awal[1],img.naturalHeight*c-H);awal=[e.clientX,e.clientY];tampil();status.textContent="Belum disimpan."};
q("[data-a=simpan]").onclick=()=>{const s=baca();s[pilih.value]=draf;localStorage.setItem("latarAtur",JSON.stringify(s));pasang();status.textContent="Posisi disimpan."};
q("[data-a=bawaan]").onclick=()=>{const k=pilih.value,s=baca();delete s[k];localStorage.removeItem("latarFoto_"+k);localStorage.setItem("latarAtur",JSON.stringify(s));pasang();muat();status.textContent="Kembali ke latar bawaan."};
file.onchange=()=>{const f=file.files[0],k=pilih.value;if(!f)return;createImageBitmap(f).then(g=>{const r=Math.min(1,1600/g.width),c=document.createElement("canvas");c.width=g.width*r;c.height=g.height*r;c.getContext("2d").drawImage(g,0,0,c.width,c.height);
localStorage.setItem("latarFoto_"+k,c.toDataURL("image/webp",.8));pasang();muat();file.value="";status.textContent="Foto tersimpan. Atur posisinya lalu tekan Simpan posisi."}).catch(()=>status.textContent="Foto tidak bisa dibaca. Coba JPG, PNG, atau WebP.")};
muat()})();

//@@
/* footer: kontak dari pengaturan admin, ikon sosial media hanya tampil kalau tautannya diisi */
(()=>{const SOS={fb:["Facebook","https://facebook.com/"],ig:["Instagram","https://instagram.com/"],yt:["YouTube","https://youtube.com/@"],tt:["TikTok","https://tiktok.com/@"]};
const baca=k=>{try{return JSON.parse(localStorage.getItem(k))||{}}catch(e){return{}}};
const tautan=(k,v)=>!v?"":/^https?:\/\//i.test(v)?v:/^(www\.)?[\w-]+\.(com|be)\//i.test(v)?"https://"+v:SOS[k][1]+encodeURIComponent(v.replace(/^@/,""));
function isi(){const s=baca("sosmed"),a=baca("atur"),no=a.wa||"",kaki=document.querySelector("footer.kaki");
kaki.querySelectorAll("[data-s]").forEach(x=>{const u=tautan(x.dataset.s,s[x.dataset.s]);if(u){x.href=u;x.target="_blank";x.removeAttribute("role")}else{x.href="#";x.removeAttribute("target");x.setAttribute("role","button")}});
$("kakiAlamat").textContent=a.alamat||"Malinau, Kalimantan Utara";$("kakiWa").href="https://wa.me/"+(no||WA);
const baris=(id,teks,href)=>{const li=$(id),x=li.querySelector("a");li.hidden=!teks;x.textContent=teks;x.href=href};
const lokal=no.replace(/^62/,"0");baris("kakiTelp",lokal.replace(/(\d{4})(?=\d)/g,"$1 "),"tel:+"+no);baris("kakiEmail",s.email||"","mailto:"+(s.email||""))}
isi();addEventListener("hashchange",isi);addEventListener("click",()=>setTimeout(isi));
const notif=document.createElement("span");notif.id="notifSos";notif.setAttribute("role","status");
const rupa=document.createElement("style");rupa.textContent='#notifSos{position:absolute;bottom:calc(100% + 10px);translate:-50% 0;z-index:5;white-space:nowrap;padding:8px 12px;border-radius:8px;background:#0b63d1;color:#fff;font-size:.8rem;font-weight:700;box-shadow:0 6px 18px #0006;pointer-events:none}#notifSos::after{content:"";position:absolute;top:100%;left:var(--panah,50%);translate:-50% 0;border:6px solid transparent;border-top-color:#0b63d1}';
document.head.append(rupa);let jeda;
document.querySelectorAll("footer [data-s]").forEach(x=>x.addEventListener("click",e=>{if(x.getAttribute("role")!="button")return;e.preventDefault();
const baris=x.parentElement;baris.style.position="relative";notif.textContent=x.getAttribute("aria-label")+" belum tersedia";baris.append(notif);
/* label tidak boleh keluar layar, panahnya tetap menunjuk ikon */
const tengah=x.offsetLeft+x.offsetWidth/2,kiri=baris.getBoundingClientRect().left,w=notif.offsetWidth,pusat=Math.max(12-kiri+w/2,Math.min(tengah,innerWidth-12-kiri-w/2));
notif.style.left=pusat+"px";notif.style.setProperty("--panah",tengah-pusat+w/2+"px");clearTimeout(jeda);jeda=setTimeout(()=>notif.remove(),2500)}));

const set=document.querySelector('#admin [data-p="set"]');if(!set)return;
const kotak=document.createElement("details");kotak.className="lipat";
kotak.innerHTML='<summary>Sosial media dan email (bagian bawah halaman)</summary><div class="c"><p>Isi tautan lengkap atau nama akun. Ikon yang belum diisi tetap tampil, dan pengunjung mendapat pemberitahuan saat menekannya.</p></div>';
const c=kotak.lastElementChild,isian={},awal=baca("sosmed");
for(const [k,n] of [...Object.entries(SOS).map(([k,v])=>[k,v[0]]),["email","Email"]]){const l=document.createElement("label"),i=document.createElement("input");l.textContent=n;i.className="in wide";i.type=k=="email"?"email":"text";i.value=awal[k]||"";l.append(i);c.append(l);isian[k]=i}
const b=document.createElement("button"),info=document.createElement("p");b.type="button";b.className="btn";b.textContent="Simpan";info.setAttribute("role","status");
b.onclick=()=>{const s={};for(const k in isian)s[k]=isian[k].value.trim();localStorage.setItem("sosmed",JSON.stringify(s));isi();info.textContent="Tersimpan."};
c.append(b,info);set.append(kotak)})();

/* admin: ukuran logo dengan pratinjau */
(()=>{const set=document.querySelector("#admin [data-p=set]");if(!set)return;
const d=el("details","","lipat"),isi=el("div","","c atur-logo"),img=el("img","","kartukode");img.alt="Pratinjau kartu booking";
const contoh={kode:"MP-CONTOH123456",unit:(M.find(m=>m[1]!="Motor")||["Mobil"])[0],mulai:"2027-01-06T11:35",akhir:"2027-01-07T11:35"};
const bar=["Tampilan HP","Tampilan laptop"].map((t,i)=>{const w=el("div","","pratinjau-bar "+(i?"lebar":"hp")),l=el("span");w.append(l);return{t,w,l}});
const gambarKartu=()=>kartuBooking(contoh,+geser.tiketLogo.value/100).then(c=>img.src=c.toDataURL("image/jpeg",.9)).catch(console.error);
async function gambarBar(){const v=localStorage.getItem("logo");let u="";if(v)u=(await potongLogo(v)).toDataURL();const s=geser.barLogo.value/100;
bar.forEach((b,i)=>{b.l.textContent=u?"":"Belum ada logo yang diunggah";if(u){b.l.style.cssText=`width:${(i?170:125)*s}px;height:${(i?56:44)*s}px;background:url("${u}") left center/contain no-repeat`}})}
const geser={};const buatGeser=(k,teks,maks,ubah)=>{const l=el("label",teks),i=el("input"),n=el("b");i.type="range";i.min=60;i.max=maks;i.step=5;i.value=skalaLogo(k)*100;n.textContent=i.value+"%";
i.oninput=()=>{n.textContent=i.value+"%";ubah()};i.onchange=()=>{localStorage.setItem(k,i.value);pasangLogo()};geser[k]=i;l.append(n,i);return l};
isi.append(buatGeser("tiketLogo","Logo di kartu booking ",130,gambarKartu),img,buatGeser("barLogo","Logo di bagian atas situs ",140,gambarBar),...bar.flatMap(b=>[el("small",b.t),b.w]));
d.append(el("summary","Ukuran logo dan pratinjau"),isi);set.append(d);
d.addEventListener("toggle",()=>{if(d.open){gambarKartu();gambarBar()}})})();

/* ganti dan hapus kendaraan: dua tombol sejajar */
(()=>{const b=$("bukaMobil"),g=$("gantiMobil");if(!b||!g)return;
const x=el("button","Hapus","hapus-unit"),deret=el("div","","aksi-unit");x.type="button";x.setAttribute("aria-label","Hapus kendaraan terpilih");g.before(deret);g.textContent="Ganti";deret.append(g,x);
const atur=()=>{deret.hidden=g.hidden};
x.onclick=e=>{e.preventDefault();e.stopPropagation();$("unit").value="";sinkron();$("unit").dispatchEvent(new Event("change",{bubbles:true}));b.focus()};
new MutationObserver(atur).observe(g,{attributes:true});atur()})();
