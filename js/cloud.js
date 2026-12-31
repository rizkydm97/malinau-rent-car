(async()=>{
const C=window.SUPA, ADM=location.pathname.replace(/\/$/,'').endsWith('/admin');
const KONTEN=['mobil','atur','isi','teks','profil','fotoLatar','video','og','ikon','logo','spanduk','terjemah','latarAtur','sosmed','latarFoto_syarat','latarFoto_antar','latarFoto_wisata','tiketLogo','barLogo'];
const set=Storage.prototype.setItem, del=Storage.prototype.removeItem;
/* kalau penyimpanan browser penuh, isi dari database tetap dipakai dari memori */
const ambil=Storage.prototype.getItem, mem=new Map();
const tulis=(k,v)=>{try{set.call(localStorage,k,v);mem.delete(k)}catch(e){mem.set(k,String(v));del.call(localStorage,k)}};
Storage.prototype.getItem=function(k){return this===localStorage&&mem.has(k)?mem.get(k):ambil.call(this,k)};
const baca=k=>{try{return JSON.parse(localStorage.getItem(k))||[]}catch(e){return[]}};
/* sesi: "Ingat saya" disimpan di localStorage (tetap masuk), selain itu hanya selama tab terbuka */
const bacaSesi=()=>{try{return JSON.parse(sessionStorage.getItem('sesi')||localStorage.getItem('sesi'))}catch(e){return null}};
let S=bacaSesi(), ingat=(()=>{try{return !sessionStorage.getItem('sesi')}catch(e){return true}})();
const simpanSesi=()=>{try{(ingat?localStorage:sessionStorage).setItem('sesi',JSON.stringify(S));(ingat?sessionStorage:localStorage).removeItem('sesi')}catch(e){}};
const hapusSesi=()=>{S=null;try{sessionStorage.removeItem('sesi');localStorage.removeItem('sesi')}catch(e){}};

async function api(path,body,opt={},ulang){
  const r=await fetch(C.url+path,{method:body?'POST':opt.method||'GET',
    headers:{apikey:C.key,Authorization:'Bearer '+(S?S.access_token:C.key),'Content-Type':'application/json',...opt.headers},
    body:body&&JSON.stringify(body)});
  if(r.status==401&&S&&!ulang){
    const lain=bacaSesi(); /* tab lain mungkin sudah memperbarui sesi */
    if(lain&&lain.access_token!=S.access_token){S=lain;return api(path,body,opt,1)}
    if(await masuk('refresh_token',{refresh_token:S.refresh_token}))return api(path,body,opt,1);
  }
  if(!r.ok)throw new Error(await r.text());
  const t=await r.text();return t?JSON.parse(t):null;
}
async function masuk(tipe,data){
  const r=await fetch(C.url+'/auth/v1/token?grant_type='+tipe,{method:'POST',headers:{apikey:C.key,'Content-Type':'application/json'},body:JSON.stringify(data)});
  if(!r.ok)return false;S=await r.json();simpanSesi();return true;
}
function kotakPesan(d,jenis,teks){const judul={ok:'Berhasil',salah:'Terjadi Kesalahan',info:'Informasi'}[jenis],ikon=document.createElement('i'),isi=document.createElement('div'),b=document.createElement('b'),s=document.createElement('span'),x=document.createElement('button');
  d.className='kabar '+jenis;d.setAttribute('role',jenis=='salah'?'alert':'status');b.textContent=judul;s.textContent=teks;isi.append(b,s);x.type='button';x.textContent='✕';x.setAttribute('aria-label','Tutup');x.onclick=()=>d.hidden=true;d.replaceChildren(ikon,isi,x);d.hidden=false}
/* popover: kabar tetap terlihat di atas jendela (dialog) yang sedang terbuka */
function wadah(){let w=document.getElementById('kabarWadah');if(!w){w=document.createElement('div');w.id='kabarWadah';w.popover='manual';document.body.append(w)}
  try{if(w.matches(':popover-open'))w.hidePopover();w.showPopover()}catch(e){}return w}
function beri(t){const d=document.createElement('div');kotakPesan(d,'ok',t);wadah().append(d);setTimeout(()=>d.remove(),3500)}
function pesan(t){const d=document.createElement('div');kotakPesan(d,'salah',t);wadah().append(d);setTimeout(()=>d.remove(),6000)}
const gagal=e=>{console.error(e);pesan('Gagal tersambung ke database. Perubahan mungkin belum tersimpan online.')};

function login(){return new Promise(ok=>{
  const d=document.createElement('div');d.id='masukAdm';
  d.innerHTML='<form><div class="am-kepala"><img class="am-logo" src="/assets/logo-admin.webp?v=2" alt="Malinau Prestige Rent Car"><span class="am-label"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3l8 3v6c0 5-4 8-8 9-4-1-8-4-8-9V6z"/><path d="M9 12h6v4H9zM10 12v-2a2 2 0 014 0v2"/></svg>Panel Admin</span></div><div class="kartu"><h1>Masuk Admin</h1><p>Silakan login untuk mengakses panel administrasi</p><label><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 6h18v12H3zM3 7l9 7 9-7"/></svg><input type="email" name="email" id="admEmail" placeholder="Email" aria-label="Email" autocomplete="username" required></label><label><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 11h14v9H5zM8 11V8a4 4 0 018 0v3"/></svg><input type="password" name="password" id="admSandi" placeholder="Kata sandi" aria-label="Kata sandi" autocomplete="current-password" required><button type="button" class="mata" aria-label="Tampilkan kata sandi" aria-pressed="false"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M2 12s4-6 10-6 10 6 10 6-4 6-10 6S2 12 2 12z"/><circle cx="12" cy="12" r="3"/></svg></button></label><div class="am-ingatsaya"><input type="checkbox" id="admIngat" checked><span>Ingat saya di perangkat ini</span></div><button class="masuk"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M13 4h6v16h-6M4 12h11M11 8l4 4-4 4"/></svg>Masuk</button><small role="alert"></small></div><div class=am-kaki>© '+new Date().getFullYear()+' Malinau Prestige Rent Car • Admin Panel</div></form>';
  document.body.append(d);const f=d.firstChild,a=f.querySelector('#admEmail'),b=f.querySelector('#admSandi'),centang=f.querySelector('#admIngat'),mata=f.querySelector('.mata'),tombol=f.querySelector('.masuk'),info=f.querySelector('small');
  centang.parentElement.onclick=e=>{if(e.target!=centang)centang.checked=!centang.checked};
  try{a.value=localStorage.getItem('admEmail')||'';if(sessionStorage.getItem('baruKeluar')){sessionStorage.removeItem('baruKeluar');beri('Anda sudah keluar dari admin.')}}catch(e){}
  mata.onclick=()=>{const lihat=b.type=='password';b.type=lihat?'text':'password';mata.setAttribute('aria-pressed',lihat)};
  f.onsubmit=async e=>{e.preventDefault();tombol.disabled=true;info.textContent='';ingat=centang.checked;
    try{
      if(await masuk('password',{email:a.value,password:b.value})&&await api('/rest/v1/rpc/rental_is_admin',{})){
        try{ingat?localStorage.setItem('admEmail',a.value):localStorage.removeItem('admEmail')}catch(x){}
        baruMasuk=true;document.documentElement.classList.add('adm-muat');d.remove();ok();return}
      hapusSesi();info.textContent='Email/sandi salah atau bukan admin.';
    }catch(x){console.error(x);info.textContent='Gagal tersambung. Coba lagi.'}
    tombol.disabled=false};
})}

const terkirim={};
let baruMasuk=false;
/* kalimat kabar sesuai apa yang berubah */
const STATUS={Menunggu:'Menunggu',Dikonfirmasi:'disetujui',Jalan:'sedang disewa',Selesai:'selesai',Batal:'dibatalkan'};
function kabarPesanan(p,lama){const siapa='Pesanan '+(p.nama||p.kode);
  if(!lama)return siapa+' berhasil ditambahkan.';
  let q={};try{q=JSON.parse(lama)}catch(e){}
  if(q.status!=p.status)return siapa+': '+(STATUS[p.status]||p.status)+'. Sudah tersimpan.';
  return siapa+' berhasil diubah.';
}
function kabarKonten(k,lama,v){
  if(v===null)return 'Data berhasil dihapus.';
  if(k=='mobil')try{const a=JSON.parse(lama)||[],b=JSON.parse(v),na=a.map(m=>m[0]),nb=b.map(m=>m[0]),baru=nb.filter(n=>!na.includes(n)),hilang=na.filter(n=>!nb.includes(n));
    if(b.length>a.length&&baru.length)return baru[0]+' berhasil ditambahkan.';
    if(b.length<a.length&&hilang.length)return hilang[0]+' berhasil dihapus.';
    const ubah=b.find(m=>JSON.stringify(m)!=JSON.stringify(a.find(x=>x[0]==m[0])));
    if(ubah)return 'Data '+ubah[0]+' berhasil diubah.';
  }catch(e){}
  return k=='atur'?'Pengaturan berhasil disimpan.':'Perubahan berhasil disimpan.';
}
let disentuh=0,kotakOk,waktuOk;
for(const e of ['click','change'])addEventListener(e,()=>disentuh=Date.now(),true);
function tersimpan(teks){if(typeof teks!='string')teks='';if(Date.now()-disentuh>60000)return;
  if(!kotakOk){kotakOk=document.createElement('div');wadah().append(kotakOk)}
  const proses=teks.startsWith('⏳');wadah();kotakPesan(kotakOk,proses?'info':'ok',teks?teks.replace(/^⏳\s*/,''):'Data berhasil disimpan.');clearTimeout(waktuOk);waktuOk=setTimeout(()=>kotakOk.hidden=true,proses?60000:3500)}
async function ambilPesanan(){
  if(ADM){
    const rows=await api('/rest/v1/rental_pesanan?select=data&order=dibuat.asc');
    const l=rows.map(r=>r.data);l.forEach(p=>terkirim[p.kode]=JSON.stringify(p));return l;
  }
  const punya=baca('pesanan').filter(p=>p.kode);
  await Promise.all(punya.map(async p=>{const s=await api('/rest/v1/rpc/rental_cek_pesanan',{p_kode:p.kode});if(s)Object.assign(p,s);terkirim[p.kode]=JSON.stringify(p)}));
  const j=await api('/rest/v1/rpc/rental_jadwal',{kecuali:punya.map(p=>p.kode)});
  return [...punya,...j.map(x=>({...x,nama:'',total:0,luar:1}))];
}

async function kirim(list){
  let ok=true;
  for(const p of list){
    if(!p.kode||p.kode=='MP-CONTOH')continue;
    const baru=JSON.stringify(p),lama=terkirim[p.kode];if(baru==lama)continue;terkirim[p.kode]=baru;
    try{
      if(ADM){tersimpan('⏳ Menyimpan…');await api('/rest/v1/rental_pesanan?on_conflict=kode',{kode:p.kode,data:p},{headers:{Prefer:'resolution=merge-duplicates'}});tersimpan(kabarPesanan(p,lama))}
      else if(!lama)await api('/rest/v1/rpc/rental_kirim_pesanan',{p});
      else{
        if(p.status=='Batal')await api('/rest/v1/rpc/rental_batal_pesanan',{p_kode:p.kode});
        if(p.berkas)await api('/rest/v1/rpc/rental_unggah_berkas',{p_kode:p.kode,p_berkas:p.berkas});
      }
    }catch(e){ok=false;terkirim[p.kode]=lama;if(kotakOk)kotakOk.hidden=true;gagal(e)}
  }
  return ok;
}
function simpanKonten(k,v,lama){
  if(!ADM)return;
  api('/rest/v1/rental_konten?on_conflict=kunci',{kunci:k,nilai:v},{headers:{Prefer:'resolution=merge-duplicates'}}).then(()=>{if(lama!==v)tersimpan(kabarKonten(k,lama,v))},gagal);
}

try{
  if(ADM){if(!(S&&await api('/rest/v1/rpc/rental_is_admin',{}).catch(()=>false)))await login();location.hash='admin'}
  else if(location.hash=='#admin')history.replaceState(null,'',location.pathname);
  const [k,pesanan]=await Promise.all([api('/rest/v1/rental_konten?select=kunci,nilai'),ambilPesanan()]);
  k.forEach(r=>{if(r.nilai===null){mem.delete(r.kunci);del.call(localStorage,r.kunci)}else tulis(r.kunci,r.nilai)});
  if(k.some(r=>r.kunci=='mobil'))tulis('motorContoh','1');
  tulis('pesanan',JSON.stringify(pesanan));
}catch(e){gagal(e)}

Storage.prototype.setItem=function(k,v){
  if(this!==localStorage)return set.call(this,k,v);
  const lama=KONTEN.includes(k)?localStorage.getItem(k):null;
  tulis(k,String(v));
  if(KONTEN.includes(k))simpanKonten(k,String(v),lama);
  if(k=='pesanan')window.kirimanPesanan=kirim(JSON.parse(v));
};
Storage.prototype.removeItem=function(k){if(this===localStorage)mem.delete(k);del.call(this,k);if(this===localStorage&&KONTEN.includes(k))simpanKonten(k,null)};

disentuh=0; /* simpanan otomatis saat halaman dibuka tidak perlu dikabari */
/* app.js dibagi per bagian (//@@), tiap bagian dijalankan berurutan sebagai skrip sendiri */
for(const bagian of (await (await fetch('/js/app.js',{cache:'no-cache'})).text()).split('\n//@@\n')){
  const s=document.createElement('script');s.textContent=bagian;document.body.append(s);
}
{const s=document.createElement('script');s.src='/js/detail.js?v=20';s.async=false;document.body.append(s)}
{const s=document.createElement('script');s.src='/js/armada.js?v=4';s.async=false;document.body.append(s)}
for(const f of ADM?['admin.js?v=14','laporan.js?v=1','baru.js?v=11']:['baru.js?v=11']){const s=document.createElement('script');s.src='/js/'+f;s.async=false;document.body.append(s)}
/* tombol keluar admin */
const menu=ADM&&document.querySelector('#admin aside');
if(menu){const k=document.createElement('button');k.type='button';k.className='am-keluar';k.textContent='Keluar';
  k.onclick=async()=>{k.disabled=true;
    try{await fetch(C.url+'/auth/v1/logout?scope=local',{method:'POST',headers:{apikey:C.key,Authorization:'Bearer '+S.access_token}})}catch(e){console.error(e)}
    hapusSesi();try{sessionStorage.setItem('baruKeluar','1')}catch(e){}location.replace('/admin')};
  menu.append(k)}
/* halaman admin sudah siap: hilangkan layar memuat */
document.documentElement.classList.remove('adm-muat');
if(baruMasuk)beri('Berhasil masuk. Selamat datang, Admin.');

setInterval(async()=>{
  if(document.hidden&&!ADM)return;
  try{tulis('pesanan',JSON.stringify(await ambilPesanan()));
    if(ADM)dispatchEvent(new StorageEvent('storage',{key:'pesanan'}));
    else{P=JSON.parse(localStorage.getItem('pesanan'))}
  }catch(e){console.error(e)}
},30000);

if(!ADM)$('cari').addEventListener('click',async e=>{
  const kode=$('kode').value.trim().toUpperCase();
  if(!kode||P.some(p=>p.kode==kode))return;
  const s=await api('/rest/v1/rpc/rental_cek_pesanan',{p_kode:kode}).catch(gagal);
  if(s){P.push(s);terkirim[kode]=JSON.stringify(s);$('cari').click()}
});
})();
