/* Halaman "Semua Armada" (#semua-armada). Memakai data M, P, dan alur pesan yang sudah ada. */
(()=>{
const ADM=location.pathname.replace(/\/$/,"").endsWith("/admin");
if(!ADM){const tampil=M.filter(m=>m[10]?.status!="Sembunyi");if(tampil.length<M.length&&tampil.length){M=tampil;n=0;const u=$("unit");u.length=1;M.forEach(m=>u.add(new Option(m[0])));sinkron();gambar();$("cariMobil").dispatchEvent(new Event("input"))}}
const main=document.querySelector("main"),hero=document.querySelector("header.hero"),s=el("section","","sa");s.id="semua-armada";s.hidden=true;
const opsi=(id,label,l)=>`<select id="${id}" aria-label="${label}">${l.map(([t,v])=>`<option value="${v}">${t}</option>`).join("")}</select>`;
s.innerHTML=`<div class="sa-kepala"><div><h1>Temukan Kendaraan Pilihan Anda</h1><p>Jelajahi seluruh armada Malinau Prestige Rent untuk menemani perjalanan Anda.</p><strong id="saJml" aria-live="polite"></strong></div></div>
<div class="sa-isi"><div class="sa-tab">${[["Semua Armada",""],["Mobil","Mobil"],["Motor","Motor"]].map(([t,v])=>`<button type="button" data-j="${v}" class="${v?"":"on"}">${t}</button>`).join("")}</div>
<div class="sa-saring"><input id="saCari" type="search" placeholder="Cari nama kendaraan" aria-label="Cari nama kendaraan">
${opsi("saHarga","Harga sewa",[["Semua harga",""],["Di bawah Rp 200.000","0-199999"],["Rp 200.000 – 750.000","200000-750000"],["Di atas Rp 750.000","750001-1e12"]])}
${opsi("saSedia","Ketersediaan",[["Semua status",""],["Tersedia","1"],["Disewa / tidak tersedia","0"]])}
${opsi("saUrut","Urutan",[["Urutan rekomendasi",""],["Harga termurah","1"],["Harga termahal","-1"]])}
<label>Mulai<input id="saMulai" type="datetime-local"></label><label>Selesai<input id="saAkhir" type="datetime-local"></label></div>
<p id="saInfo" role="status"></p><div class="sa-grid"></div></div>`;
main.append(s);
const q=id=>s.querySelector("#"+id),grid=s.querySelector(".sa-grid");let jenis="";
function status(m,a,b){if(m[10]?.status=="Nonaktif")return"Tidak tersedia";if(a)return sisaUnit(m[0],a,b)<1?"Tidak tersedia":"Tersedia";const k=waktuLokal(new Date());return sisaUnit(m[0],k,k)<1?"Sedang disewa":"Tersedia"}
function isi(){
  let a=q("saMulai").value,b=q("saAkhir").value;const salah=(a||b)&&!(a&&b&&b>a);if(salah||!a)a=b="";
  const semua=M.filter(m=>m[10]?.status!="Sembunyi"),kata=q("saCari").value.toLowerCase().trim(),[lo,hi]=q("saHarga").value.split("-").map(Number),mau=q("saSedia").value,urut=+q("saUrut").value;
  const l=semua.map(m=>[m,status(m,a,b)]).filter(([m,st])=>(!jenis||(m[1]=="Motor")==(jenis=="Motor"))&&m[0].toLowerCase().includes(kata)&&(!q("saHarga").value||m[3]>=lo&&m[3]<=hi)&&(!mau||(st=="Tersedia")==(mau=="1")));
  if(urut)l.sort((x,y)=>urut*(x[0][3]-y[0][3]));
  q("saJml").textContent=`${semua.length} kendaraan, ${semua.filter(m=>status(m,a,b)=="Tersedia").length} tersedia ${a?"di jadwal pilihan":"sekarang"}`;
  q("saInfo").textContent=salah?"Lengkapi tanggal mulai dan selesai. Selesai harus setelah mulai.":l.length?"":"Tidak ada kendaraan yang cocok. Ubah pencarian atau filter.";
  grid.replaceChildren(...l.map(([m,st])=>{const c=el("article"),foto=el("div","","sa-foto"),img=new Image();
    img.alt=m[0];img.loading="lazy";img.onerror=()=>foto.textContent="Belum ada foto";img.src=sampul(m);foto.append(img);foto.tabIndex=0;foto.setAttribute("role","button");foto.setAttribute("aria-label","Lihat detail "+m[0]);foto.onclick=()=>detail(m);foto.onkeydown=e=>{if(e.key=="Enter"||e.key==" "){e.preventDefault();detail(m)}};
    const aksi=el("div","","sa-aksi"),pesan=tbl(["Pesan Sekarang",()=>{if(a){for(const [id,v] of [["mulai",a],["akhir",b]]){$(id).value=v;$(id).dispatchEvent(new Event("change",{bubbles:true}))}}ambil(m)},"utama"]);
    pesan.disabled=st=="Tidak tersedia";aksi.append(tbl(["Lihat Detail",()=>detail(m),"garis"]),pesan);
    c.append(foto,el("h3",m[0]),el("p",m[1]=="Motor"?"Motor":`Mobil · ${m[1]} · ${m[2]} kursi`),el("b",rp(m[3])+" / hari"),el("span",st,"sa-st"+(st=="Tersedia"?"":st=="Sedang disewa"?" sewa":" tidak")),aksi);return c}))}
s.querySelectorAll("[data-j]").forEach(t=>t.onclick=()=>{jenis=t.dataset.j;s.querySelectorAll("[data-j]").forEach(x=>x.classList.toggle("on",x==t));isi()});
s.querySelector(".sa-saring").oninput=s.querySelector(".sa-saring").onchange=isi;
/* kalender berwarna yang sama dengan bagian lain */
pasangJadwal(q("saMulai"),q("saAkhir"));
s.querySelector(".sa-saring").append(tbl(["Reset tanggal",()=>{q("saMulai").value=q("saAkhir").value="";segarTanggal();isi()},"garis"]));
function lihat(){const aktif=location.hash=="#semua-armada";if(!aktif){s.hidden=true;return}
  [...main.children].forEach(x=>x.hidden=x!=s);hero.hidden=true;isi();scrollTo(0,0);dispatchEvent(new Event("scroll"))}
document.querySelectorAll('a[href="#armada"]').forEach(a=>a.href="#semua-armada");
const semuaBtn=Object.assign(el("a","Lihat semua armada","btn"),{href:"#semua-armada"});semuaBtn.style.marginTop="18px";document.querySelector("#armada .w").append(semuaBtn);
addEventListener("hashchange",lihat);setInterval(()=>{if(!s.hidden&&!document.hidden)isi()},30000);
const css=document.createElement("link");css.rel="stylesheet";css.href="/css/armada.css?v=2";document.head.append(css);
if(!ADM)lihat();
})();
