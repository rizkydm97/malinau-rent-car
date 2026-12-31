/* lonceng, form pengaturan, dan tambah kendaraan untuk admin */
(()=>{
const adm=document.getElementById('admin');if(!adm)return;
const buat=(t,c,x)=>{const e=document.createElement(t);if(c)e.className=c;if(x)e.textContent=x;return e};

/* lonceng notifikasi */
const atas=buat('div','am-atas'),lonceng=buat('button','am-lonceng'),angka=buat('b'),panel=buat('div','am-panel'),teks=buat('div');
lonceng.type='button';lonceng.setAttribute('aria-label','Notifikasi pesanan');
lonceng.innerHTML='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 17V11a6 6 0 0112 0v6l2 2H4zM10 21h4"/></svg>';lonceng.append(angka);
const daftar=buat('div','am-daftar');panel.append(teks,daftar);panel.hidden=true;
atas.append(lonceng,buat('span','am-siapa','Admin Rental'),panel);adm.querySelector('.isiadm').prepend(atas);
const jumlah=adm.querySelector('aside .lencana');
function segar(){const n=jumlah&&!jumlah.hidden?+jumlah.textContent:0;angka.textContent=n;angka.hidden=!n;
  const baru=P.filter(p=>p.status=='Menunggu').reverse();
  teks.textContent=baru.length?baru.length+' pesanan baru. Pilih untuk melihat detail.':'Belum ada pesanan baru.';
  daftar.replaceChildren(...baru.map(p=>{const b=buat('button'),isi=buat('span'),motor=(M.find(m=>m[0]==p.unit)||[])[1]=='Motor';b.type='button';
    isi.append(buat('strong','',p.nama+' · '+p.unit),buat('small','','Mulai '+new Date(p.mulai).toLocaleString('id-ID',{day:'numeric',month:'short',hour:'2-digit',minute:'2-digit'})));
    const ik=buat('em');ik.title=motor?'Motor':'Mobil';ik.innerHTML='<svg viewBox="0 0 24 16" aria-hidden="true">'+(motor?'<circle cx="4.5" cy="11" r="3.5"/><circle cx="19.5" cy="11" r="3.5"/><path d="M4.5 11L9 8.5h4.5L16 3l3.5 8M14.5 1.5H17M2 5l6 1.5"/>':'<path d="M2 12V8l3-1 3-5h8l3 5 3 1v4h-2M7 12h10M6 7h12"/><circle cx="5" cy="12.5" r="2"/><circle cx="19" cy="12.5" r="2"/>')+'</svg>';
    b.append(ik,isi,buat('i','','›'));b.onclick=()=>{panel.hidden=true;window.amBukaPesanan(p.kode)};return b}))}
if(jumlah)new MutationObserver(segar).observe(jumlah,{childList:true,attributes:true});segar();
lonceng.onclick=e=>{e.stopPropagation();segar();panel.hidden=!panel.hidden};
document.addEventListener('click',e=>{if(!panel.contains(e.target))panel.hidden=true});

/* pengaturan: semua bagian jadi kartu lipat yang sama */
const set=adm.querySelector('[data-p=set]');
set.querySelectorAll(':scope>.c').forEach(c=>{const h=c.querySelector('h3'),d=buat('details','lipat');d.append(buat('summary','',h?h.textContent:'Lainnya'));if(h)h.remove();c.before(d);d.append(c)});
set.querySelectorAll('.c input[type=file][accept="image/*"]').forEach(i=>{const l=i.closest('label');if(!l||l.closest('.aturlatar'))return;
  const kotak=buat('div','am-unggah'),ikut=[l];let x=l.nextElementSibling;while(x&&x.tagName!='LABEL'){ikut.push(x);x=x.nextElementSibling}
  l.before(kotak);kotak.append(...ikut)});
const contoh={swa:'Contoh: 6281234567890',salamat:'Nama jalan, nomor, desa/kelurahan',smaps:'Tempel tautan dari Google Maps',swakil:'Nama yang tertulis di surat perjanjian',sdenda:'Contoh: 50000'};
for(const [id,p] of Object.entries(contoh)){const e=document.getElementById(id);if(e)e.placeholder=p}

/* form edit kendaraan: tiap kolom diberi judul */
const kelola=document.getElementById('kelola');
const judulKolom=(e,t)=>{const l=buat('label','am-kolom',t);e.before(l);l.append(e)};
function rapikanEdit(){kelola.querySelectorAll('.c:not(.am-edit)').forEach(c=>{const n=c.querySelector('[aria-label="Nama kendaraan"]'),h=c.querySelector(':scope>[aria-label^="Harga "]');if(!n||!h)return;c.classList.add('am-edit');
  const grup=n.parentElement;grup.classList.add('am-grup');grup.querySelector('b')?.remove();
  judulKolom(n,'Nama kendaraan');judulKolom(grup.querySelector('select'),'Jenis');judulKolom(grup.querySelector('[type=number]'),'Jumlah kursi');
  c.querySelectorAll(':scope>b').forEach(b=>b.remove());
  const m=M.find(x=>'Harga '+x[0]==h.getAttribute('aria-label'));
  const hapus=[...c.querySelectorAll('button')].filter(b=>b.textContent.startsWith('Hapus foto'));
  if(m&&hapus.length){const deret=buat('div','am-foto');c.append(deret);hapus.forEach(b=>{const j=b.textContent.match(/\d+$/),src=j?m[7]?.[j[0]-1]?.src:m[5];const f=buat('figure'),g=buat('img');g.alt=b.textContent.replace('Hapus ','');g.src=src||'';f.append(g,b);deret.append(f)})}
  [[h,'Harga per hari (Rp)'],[c.querySelector(':scope>[placeholder="Nomor polisi"]'),'Nomor polisi'],[c.querySelector(':scope>textarea'),'Keterangan'],[c.querySelector(':scope>[type=file]'),'Foto utama (pilih file untuk mengganti)']].forEach(([e,t])=>e&&judulKolom(e,t))})}
new MutationObserver(rapikanEdit).observe(kelola,{childList:true,subtree:true});rapikanEdit();

/* 3. pesanan langsung dibagi tiga kelompok */
const lapis=document.getElementById('lapis');
new MutationObserver(()=>{const f=lapis.querySelector('form.langsung');if(!f||f.querySelector('.am-kelompok'))return;
  [['wn','1. Data penyewa'],['wm','2. Sewa'],['wb','3. Pembayaran']].forEach(([id,t])=>f.querySelector('#'+id)?.closest('label').before(buat('h4','am-kelompok',t)));
  f.querySelector(':scope>p:not([role])')?.classList.add('am-total')}).observe(lapis,{childList:true,subtree:true});

/* 5. nomor 08 menjadi 628, harga bertitik */
document.addEventListener('focusout',e=>{if(['swa','wh'].includes(e.target.id))e.target.value=e.target.value.replace(/\D/g,'').replace(/^0/,'62')});
document.getElementById('bh')?.addEventListener('input',e=>{const n=e.target.value.replace(/\D/g,'');e.target.type='text';e.target.inputMode='numeric';e.target.value=n?(+n).toLocaleString('id-ID'):''});
const bh=document.getElementById('bh');if(bh){bh.type='text';bh.inputMode='numeric'}

/* 6. kartu ringkasan laporan */
const lap=document.getElementById('lap');
function ringkas(){if(!lap||lap.querySelector('.am-ringkas'))return;
  const d=P.filter(p=>p.status=='Selesai'&&p.mulai.startsWith(document.getElementById('bln').value)),total=d.reduce((a,p)=>a+p.total,0),n={};
  d.forEach(p=>n[p.unit]=(n[p.unit]||0)+1);const laris=Object.keys(n).sort((a,b)=>n[b]-n[a])[0],rp=x=>'Rp '+Math.round(x).toLocaleString('id-ID');
  const r=buat('div','am-ringkas');[['Pendapatan bulan ini',rp(total)],['Sewa selesai',String(d.length)],['Rata-rata per sewa',rp(d.length?total/d.length:0)],['Paling sering disewa',laris||'Belum ada']].forEach(([t,v])=>{const k=buat('div');k.append(buat('span','',t),buat('strong','',v));r.append(k)});
  lap.prepend(r)}
if(lap){new MutationObserver(ringkas).observe(lap,{childList:true});ringkas()}

/* tambah kendaraan: lengkap dengan foto */
const nama=document.getElementById('bn');if(!nama)return;
const kat=document.getElementById('bk'),kursi=document.getElementById('bs'),harga=document.getElementById('bh'),tambah=document.getElementById('tambah');
const wadah=nama.closest('.c'),form=buat('div','am-form'),info=buat('p','am-info');info.setAttribute('role','status');
const isian=(judul,el,lebar)=>{const l=buat('label',lebar?'penuh':'',judul);l.append(el);return l};
const masuk=(tipe,ph)=>{const i=buat(tipe=='textarea'?'textarea':'input','in');if(tipe!='textarea')i.type=tipe;i.placeholder=ph||'';return i};
const plat=masuk('text','KU 1234 AB'),unit=masuk('number'),rinci=masuk('textarea','Transmisi, bahan bakar, AC, bagasi');
unit.min=1;unit.value=1;rinci.rows=3;
const berkas=banyak=>{const i=masuk('file');i.accept='image/*';i.multiple=banyak;return i};
const utama=berkas(false),luar=berkas(true),dalam=berkas(true),pratinjau=buat('img','am-pratinjau');pratinjau.alt='Pratinjau foto utama';pratinjau.hidden=true;
utama.onchange=()=>{const f=utama.files[0];pratinjau.hidden=!f;if(f)pratinjau.src=URL.createObjectURL(f)};
nama.placeholder='Contoh: Toyota Rush';kursi.placeholder='7';harga.placeholder='450000';
const lKursi=isian('Jumlah kursi',kursi);
form.append(isian('Nama kendaraan',nama,1),isian('Jenis',kat),lKursi,isian('Harga per hari (Rp)',harga),isian('Jumlah unit',unit),
  isian('Nomor polisi (boleh kosong)',plat,1),isian('Keterangan (boleh kosong)',rinci,1),
  isian('Foto utama',utama,1),pratinjau,isian('Foto luar (boleh lebih dari satu)',luar,1),isian('Foto dalam (boleh lebih dari satu)',dalam,1),info,tambah);
wadah.querySelectorAll(':scope>:not(.kepala)').forEach(e=>e.remove());wadah.append(form);
tambah.textContent='Simpan kendaraan';tambah.type='button';
const jenis=()=>{const motor=kat.value=='Motor';lKursi.hidden=motor;if(motor)kursi.value=2};kat.addEventListener('change',jenis);jenis();
const muat=f=>new Promise((ok,gagal)=>{const im=new Image(),u=URL.createObjectURL(f);
  im.onload=()=>{const k=Math.min(1,900/Math.max(im.width,im.height)),c=document.createElement('canvas');c.width=Math.round(im.width*k);c.height=Math.round(im.height*k);
    c.getContext('2d').drawImage(im,0,0,c.width,c.height);URL.revokeObjectURL(u);ok(c.toDataURL('image/webp',.8))};
  im.onerror=()=>gagal(new Error(f.name));im.src=u});
tambah.onclick=async()=>{const n=nama.value.trim(),s=+kursi.value,h=+harga.value.replace(/\D/g,'');
  info.textContent=!n?'Isi nama kendaraan.':M.some(m=>m[0].toLowerCase()==n.toLowerCase())?'Nama itu sudah ada.':s<1?'Isi jumlah kursi.':h<1?'Isi harga per hari.':'';
  if(info.textContent)return;tambah.disabled=true;info.textContent='Menyimpan…';
  try{
    const foto=utama.files[0]?await muat(utama.files[0]):'',lain=[];
    for(const [t,i] of [['Luar',luar],['Dalam',dalam]])for(const f of i.files)lain.push({t,src:await muat(f)});
    M.push([n,kat.value,s,h,n.toLowerCase().replace(/[^a-z0-9]+/g,'-'),foto,plat.value.trim().toUpperCase(),lain,rinci.value.trim(),Math.max(1,Math.floor(+unit.value)||1)]);
    ubah();
    [nama,kursi,harga,plat,rinci,utama,luar,dalam].forEach(e=>e.value='');unit.value=1;pratinjau.hidden=true;jenis();
    info.textContent=n+' sudah ditambahkan.';
  }catch(e){console.error(e);info.textContent='Foto tidak bisa dibaca. Pakai JPG atau PNG.'}
  tambah.disabled=false};
})();

/* daftar pesanan: tabel (terbaru = 1), tombol Detail, halaman */
(()=>{const adm=document.getElementById('admin');if(!adm)return;
const buat=(t,c,x)=>{const e=document.createElement(t);if(c)e.className=c;if(x!=null)e.textContent=x;return e};
const NAMA={Menunggu:'Menunggu',Dikonfirmasi:'Diproses',Jalan:'Sedang Disewa',Selesai:'Selesai',Batal:'Dibatalkan'};
const tanggal=x=>x?new Date(x).toLocaleDateString('id-ID',{day:'2-digit',month:'2-digit',year:'numeric'}):'-';
let terbuka='';
[['pesanan',10],['dekat',5]].forEach(([id,per])=>{const w=document.getElementById(id);if(!w)return;
  let hal=1,kunci='';const bungkus=buat('div','am-tabel'),nav=buat('div','am-hal');w.before(bungkus);w.after(nav);
  if(id=='dekat'){const j=w.closest('.c').querySelector('h3');j.textContent='Pesanan Terbaru'}
  const pantau=new MutationObserver(()=>susun()),amati=()=>pantau.observe(w,{childList:true,subtree:true,attributes:true,attributeFilter:['class']});
  function susun(){pantau.disconnect();
    const semua=[...w.children].filter(c=>c.matches('.pk')),l=semua.filter(c=>!c.classList.contains('lain'));
    const k=[document.getElementById('fs').value,document.getElementById('q').value,document.querySelector('#tabK .on')?.dataset.v].join('|');
    if(id=='pesanan'&&k!=kunci){kunci=k;hal=1}
    const n=Math.max(1,Math.ceil(l.length/per));hal=Math.min(hal,n);
    const t=buat('table'),kepala=t.insertRow();['No','Penyewa','Kendaraan','Tanggal Sewa','Tanggal Kembali','Status','Total','Aksi'].forEach(x=>kepala.append(buat('th','',x)));
    semua.forEach(c=>{const kode=c.querySelector('.pk-kepala small').textContent.split(' · ')[0],p=P.find(x=>x.kode==kode),i=l.indexOf(c);if(!p)return;
      const buka=()=>{semua.forEach(x=>x.classList.remove('buka'));terbuka=id+kode;susun();};
      c.classList.toggle('buka',terbuka==id+kode);
      if(terbuka==id+kode){const a=adm.querySelector('aside').getBoundingClientRect();c.style.setProperty('--kiri',(a.width<innerWidth/2?a.right:0)+'px');const d=c.querySelector('.pk-rinci');if(d&&!d.open)d.open=true}
      if(!c.querySelector('.am-tutup')){const x=buat('button','am-tutup','← Kembali ke daftar');x.type='button';x.onclick=()=>{terbuka='';c.classList.remove('buka')};c.prepend(x)}
      if(i<(hal-1)*per||i>=hal*per||i<0)return;
      const r=t.insertRow();[i+1,p.nama,p.unit+(p.plat?' · '+p.plat:'')].forEach(v=>r.append(buat('td','',v)));
      const sisa=new Date(p.akhir)-Date.now(),aktif=p.status=='Jalan',segera=aktif&&sisa<=36e5,hari=new Date(p.akhir).toDateString();
      const ket=segera?(sisa<0?'Terlambat':'Kurang dari 1 jam'):aktif&&hari==new Date().toDateString()?'Hari ini':aktif&&hari==new Date(Date.now()+864e5).toDateString()?'Besok':'';
      [[p.mulai,'mulai',''],[p.akhir,'balik'+(segera?' segera':''),ket]].forEach(([x,cls,k])=>{const d=buat('div','am-tgl '+cls,tanggal(x));d.append(buat('small','',new Date(x).toLocaleTimeString('id-ID',{hour:'2-digit',minute:'2-digit'})+(k?' · '+k:'')));r.insertCell().append(d)});
      const sel=r.insertCell();sel.append(buat('span','am-st '+p.status,NAMA[p.status]));if(belumLunas(p))sel.append(buat('small','am-utang','Belum lunas: Rp '+(p.total-(p.bayar||0)).toLocaleString('id-ID')));if(segera&&window.amWA){const a=window.amWA(p);a.className='am-tanda';a.textContent='🔔 WA pelanggan';sel.append(a)}r.append(buat('td','','Rp '+(+p.total||0).toLocaleString('id-ID')));
      const b=buat('button','am-detail','Detail');b.type='button';b.onclick=buka;r.insertCell().append(b)});
    bungkus.replaceChildren(buat('p','am-legenda','Hijau = mulai disewa · Oranye = harus kembali · Merah = segera WA'),t);if(terbuka.startsWith(id))semua.filter(c=>c.classList.contains('buka')).forEach(detail);bungkus.hidden=!l.length;
    const tombol=(x,ke,mati)=>{const b=buat('button','',x);b.type='button';b.disabled=mati;b.onclick=()=>{hal=ke;susun()};return b};
    nav.hidden=n<2;nav.replaceChildren(tombol('‹ Sebelumnya',hal-1,hal<2),buat('span','',`Halaman ${hal} dari ${n} (${l.length} pesanan)`),tombol('Berikutnya ›',hal+1,hal>=n));
    amati()}
  adm.addEventListener('am-cek',susun);if(id=='pesanan')adm.addEventListener('am-buka',e=>{terbuka=id+e.detail;susun();w.querySelector('.pk.buka')?.classList.remove('lain')});susun()});

adm.querySelector('aside').addEventListener('click',()=>{terbuka='';adm.querySelectorAll('.pk.buka').forEach(c=>c.classList.remove('buka'))});

/* halaman Detail Pesanan */
const IKON={dok:'M6 3h9l4 4v14H6zM9 11h7M9 15h7',motor:'M5 14a3 3 0 100 6 3 3 0 000-6zM19 14a3 3 0 100 6 3 3 0 000-6zM5 17l4-5h5l2 4M14 12l2-8h2M16 5l3 12M6 10h6',mobil:'M4 17v-5l2-5h12l2 5v5zM4 12h16M7 17v2M17 17v2',kal:'M4 6h16v15H4zM4 10h16M8 3v5M16 3v5',uang:'M3 6h18v12H3zM3 10h18',awas:'M12 3a9 9 0 100 18 9 9 0 000-18zM12 7v6M12 16v1',orang:'M12 4a4 4 0 100 8 4 4 0 000-8zM4 21c0-10 16-10 16 0',cetak:'M7 8V3h10v5M7 17H4V9h16v8h-3M7 14h10v7H7z',mata:'M2 12q10-14 20 0q-10 14-20 0zM12 9a3 3 0 100 6 3 3 0 000-6z',simpan:'M5 3h12l3 3v15H4V3zM8 3v5h7V3M8 21v-7h8v7'};
const ikon=n=>{const s=document.createElementNS('http://www.w3.org/2000/svg','svg'),p=document.createElementNS(s.namespaceURI,'path');s.setAttribute('viewBox','0 0 24 24');s.setAttribute('class','am-ikon');s.setAttribute('aria-hidden','true');p.setAttribute('d',IKON[n]);s.append(p);return s};
function detail(c){if(c.querySelector('.am-judul'))return;
  const p=P.find(x=>x.kode==c.querySelector('.pk-kepala small').textContent.split(' · ')[0]);if(!p)return;
  const rp=x=>'Rp '+(+x||0).toLocaleString('id-ID'),kurang=(+p.total||0)-(+p.bayar||0),hari=Math.max(1,Math.ceil((new Date(p.akhir)-new Date(p.mulai))/864e5));
  const judul=buat('div','am-judul'),kotak=buat('span','am-lambang'),teks=buat('div');kotak.append(ikon('dok'));teks.append(buat('h2','','Detail Pesanan'),buat('p','','Informasi penyewaan, pembayaran, dan data penyewa.'));judul.append(kotak,teks);
  const panel=(j,n)=>{const d=buat('section','am-panel2'),h=buat('h4');h.append(ikon(n),j);d.append(h);return d};
  const ringkas=panel('Detail Pesanan','dok'),baris=buat('div','am-ringkasan');ringkas.classList.add('am-atasan');
  ringkas.append(buat('span','am-status '+p.status,NAMA[p.status]),baris);
  const sel=(n,label,nilai,ket,cls)=>{const d=buat('div','am-sel '+(cls||'')),h=buat('small');h.append(ikon(n),label);d.append(h,buat('b','',nilai));if(ket)d.append(buat('span','',ket));baris.append(d)};
  sel('orang','Penyewa',p.nama,p.kode+' · '+(p.hp||'-'),'penyewa');
  sel((M.find(m=>m[0]==p.unit)||[])[1]=='Motor'?'motor':'mobil','Kendaraan',p.unit,[p.jenis,p.plat].filter(Boolean).join(' · '));
  sel('kal','Jadwal Sewa · '+hari+' hari','');
  const jadwalSel=baris.lastChild;jadwalSel.querySelector('b').remove();
  [['Mulai (kendaraan diambil)',p.mulai],['Harus kembali',p.akhir]].forEach(([t,x])=>{const w=buat('div','am-waktu');w.append(buat('span','',t),buat('b','',new Date(x).toLocaleDateString('id-ID',{weekday:'long',day:'numeric',month:'long',year:'numeric'})),buat('strong','','Pukul '+x.slice(11,16)+' WITA'));jadwalSel.append(w)});
  sel('uang','Total Pembayaran',rp(p.total),'','biru');
  sel('awas',kurang>0?'Kurang Bayar':'Pembayaran',kurang>0?rp(kurang):'Lunas','',kurang>0?'merah':'hijau');
  const kiri=panel('Dokumen & Aksi','dok'),kanan=panel('Informasi Pembayaran','uang'),dua=buat('div','am-dua'),dok=buat('div','am-dok'),isian=buat('div','am-isian'),bar=buat('div','am-bar');
  kiri.append(dok);kanan.append(isian);dua.append(kiri,kanan);
  const d=c.querySelector('.pk-rinci');
  [...c.children].filter(x=>!x.matches('.am-tutup,.pk-kepala,.pk-info,.pk-rinci,p,.titikMaps')).forEach(x=>bar.append(...(x.matches('button,a')?[x]:x.childNodes)));
  if(d){const riwayat=d.querySelector('.am-riwayat'),surat=d.querySelector('.am-surat');if(riwayat)kanan.append(riwayat);if(surat)kiri.append(surat);
    d.querySelectorAll('button').forEach(t=>{const n=t.textContent;
      if(/Catat pembayaran/.test(n)){t.prepend(ikon('simpan'));t.classList.add('utama');bar.prepend(t)}
      else if(/Batalkan/.test(n)){t.classList.add('bahaya');bar.append(t)}
      else{t.prepend(ikon(/Struk/.test(n)?'cetak':/Lihat/.test(n)?'mata':'dok'));if(/Surat perjanjian/.test(n))t.classList.add('utama');dok.append(t)}});
    d.querySelectorAll('label').forEach(l=>isian.append(l));
    d.querySelectorAll('.am-langkah,.am-berkas').forEach(x=>kiri.append(x));
    d.hidden=true}
  if(!dok.children.length)dok.append(buat('p','','Belum ada dokumen. Setujui pesanan dulu.'));
  c.querySelector('.am-tutup').after(judul,ringkas,dua,bar)}

/* jadwal: cari dan pilih kendaraan */
const tbl=document.getElementById('tbl'),saring=buat('div','am-saring'),cari=buat('input','in'),pilih=buat('select','in');
cari.type='search';cari.placeholder='Cari kendaraan atau penyewa';cari.setAttribute('aria-label','Cari jadwal');pilih.setAttribute('aria-label','Pilih kendaraan');saring.append(cari,pilih);tbl.parentElement.before(saring);
function jadwal(){const j=document.querySelector('#tabK .on')?.dataset.v,nama=M.filter(m=>(m[1]=='Motor')==(j=='Motor')).map(m=>m[0]),lama=pilih.value;
  if(pilih.dataset.isi!=nama.join()){pilih.dataset.isi=nama.join();pilih.replaceChildren(new Option('Semua kendaraan',''),...nama.map(n=>new Option(n)));pilih.value=nama.includes(lama)?lama:''}
  const q=cari.value.toLowerCase();[...tbl.rows].slice(1).forEach(r=>{const teks=[...r.cells].map(x=>x.textContent+' '+x.title).join(' ').toLowerCase();r.hidden=!teks.includes(q)||(pilih.value!=''&&r.cells[0].textContent.trim()!=pilih.value)})}
cari.oninput=pilih.onchange=jadwal;new MutationObserver(jadwal).observe(tbl,{childList:true});
document.addEventListener('click',e=>{if(e.target.closest('[data-t]'))setTimeout(jadwal);
  if(e.target.closest('#tabK')){admin();document.querySelector('#sedia input')?.onchange?.();jadwal()}});
jadwal();

/* sambutan di beranda */
const dash=adm.querySelector('[data-p=dash]'),halo=buat('div','am-halo');
halo.append(buat('span','','Selamat Datang,'),buat('strong','','Admin Rental'),buat('p','','Kelola pesanan dan pengaturan website dengan mudah.'));dash.querySelector('h2').after(halo);

/* foto kecil kendaraan di Cek Kendaraan dan Jadwal; status pesanan di Laporan */
const lap=document.getElementById('lap'),isi=adm.querySelector('.isiadm');
const pantau=new MutationObserver(()=>hias()),amati=()=>pantau.observe(isi,{childList:true,subtree:true});
function hias(){pantau.disconnect();
  adm.querySelectorAll('[data-p=cek] td:first-child,#tbl td:first-child').forEach(td=>{const m=M.find(m=>m[0]==td.textContent.trim());
    if(!m||!m[5]||td.querySelector('img'))return;const g=buat('img','am-mini');g.src=m[5];g.alt='';td.prepend(g)});
  if(lap&&!lap.querySelector('.am-donat')){const n=['Selesai','Jalan','Menunggu'].map(s=>P.filter(p=>p.status==s).length),j=n[0]+n[1]+n[2]||1;
    const k=buat('div','am-donat c'),o=buat('div','',String(n[0]+n[1]+n[2])),ul=buat('ul');
    o.style.background=`radial-gradient(#fff 55%,transparent 56%),conic-gradient(#35a66a 0 ${n[0]/j*100}%,#1677f0 0 ${(n[0]+n[1])/j*100}%,#f5a623 0 ${(n[0]+n[1]+n[2])/j*100}%,#e3ebf7 0)`;
    ['Selesai','Sedang Disewa','Menunggu'].forEach((t,i)=>ul.append(buat('li','s'+i,`${t}: ${n[i]}`)));
    k.append(buat('h3','','Status Pesanan'),o,ul);lap.append(k)}
  amati()}
hias()})();

/* pengingat: WhatsApp pelanggan 1 jam sebelum jadwal kembali */
(()=>{const adm=document.getElementById('admin');if(!adm)return;
const buat=(t,c,x)=>{const e=document.createElement(t);if(c)e.className=c;if(x)e.textContent=x;return e};
const kotak=buat('div','am-ingat');kotak.setAttribute('role','status');adm.querySelector('.isiadm>.am-atas').after(kotak);
const sudah=k=>{try{return localStorage.getItem('diingatkan:'+k)}catch(e){return null}},diberi=new Set();
window.amWA=p=>{const a=buat('a');a.target='_blank';a.rel='noopener';
  a.href=`https://wa.me/${String(p.hp||'').replace(/\D/g,'').replace(/^0/,'62')}?text=${encodeURIComponent(pesanPelanggan(p))}`;return a};
function cek(){const kini=Date.now(),l=P.filter(p=>p.status=='Jalan'&&new Date(p.akhir)-kini<=36e5).sort((a,b)=>a.akhir.localeCompare(b.akhir));
  kotak.hidden=!l.length;
  kotak.replaceChildren(buat('h3','',`Perlu di-WA: ${l.length} penyewa`),...l.map(p=>{
    const sisa=Math.round((new Date(p.akhir)-kini)/6e4),lewat=sisa<0,jam=new Date(p.akhir).toLocaleString('id-ID',{day:'numeric',month:'short',hour:'2-digit',minute:'2-digit'});
    const lama=Math.abs(sisa),waktu=lama<60?lama+' menit':Math.floor(lama/60)+' jam '+lama%60+' menit';
    const r=buat('div',lewat?'lewat':''),ket=buat('span'),tanda=p.kode+':'+p.akhir;
    ket.append(buat('b','',`${p.nama} · ${p.unit}${p.plat?' · '+p.plat:''}`),buat('small','',`Harus kembali ${jam} (${lewat?'terlambat '+waktu:waktu+' lagi'})${sudah(tanda)?' · ✓ WhatsApp sudah dibuka':''}`));
    const a=buat('a','',sudah(tanda)?'WA lagi':'WhatsApp pelanggan');a.target='_blank';a.rel='noopener';
    a.href=window.amWA(p).href;
    a.onclick=()=>{try{localStorage.setItem('diingatkan:'+tanda,'1')}catch(e){}setTimeout(cek,300)};
    r.append(ket);if(p.hp)r.append(a);
    if(!diberi.has(tanda)&&!sudah(tanda)){diberi.add(tanda);try{if(window.Notification&&Notification.permission=='granted')new Notification('Waktunya WA penyewa',{body:`${p.nama}, ${p.unit}, kembali ${jam}`})}catch(e){}}
    return r}))}
cek();adm.dispatchEvent(new Event('am-cek'));setInterval(()=>{cek();adm.dispatchEvent(new Event('am-cek'))},30000);
const daftar=document.getElementById('pesanan');new MutationObserver(cek).observe(daftar,{childList:true})})();
