/* Laporan (filter tanggal, Mobil/Motor, PDF) dan ringkasan omset di Beranda */
(()=>{const adm=document.getElementById('admin');if(!adm)return;
const buat=(t,c,x)=>{const e=document.createElement(t);if(c)e.className=c;if(x!=null)e.textContent=x;return e};
const uang=n=>'Rp '+Math.round(n||0).toLocaleString('id-ID');
const tgl=s=>new Date(s.slice(0,10)+'T00:00').toLocaleDateString('id-ID',{day:'numeric',month:'short',year:'numeric'});
const isoTgl=d=>d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0');
const jenisUnit=n=>(M.find(m=>m[0]==n)||[])[1]=='Motor'?'Motor':'Mobil';
/* omset dihitung dari pesanan selesai, menurut tanggal mulai sewa */
const selesai=(dari,sampai,j)=>P.filter(p=>p.status=='Selesai'&&p.mulai.slice(0,10)>=dari&&p.mulai.slice(0,10)<=sampai&&(!j||jenisUnit(p.unit)==j)).sort((a,b)=>a.mulai.localeCompare(b.mulai));
const jumlah=l=>l.reduce((a,p)=>a+(+p.total||0),0);
function perUnit(l){const g={};l.forEach(p=>{const x=g[p.unit]||(g[p.unit]={nama:p.unit,kali:0,total:0});x.kali++;x.total+=+p.total||0});return Object.values(g).sort((a,b)=>b.kali-a.kali||b.total-a.total)}
const laris=l=>{const u=perUnit(l);return u.length?u.filter(x=>x.kali==u[0].kali).map(x=>x.nama).join(', ')+' ('+u[0].kali+'x)':'Belum ada'};
const kartu=data=>{const r=buat('div','lp-kartu');data.forEach(([a,b])=>{const k=buat('div');k.append(buat('span','',a),buat('strong','',b));r.append(k)});return r};
const tabel=(kepala,baris)=>{const t=buat('table'),h=t.insertRow();kepala.forEach(x=>h.append(buat('th','',x)));baris.forEach(b=>{const r=t.insertRow();b.forEach(x=>r.append(buat('td','',x)))});const w=buat('div','lp-tabel');w.append(t);return w};

/* halaman Laporan */
const hal=adm.querySelector('[data-p=lap]'),filter=buat('div','lp-filter'),hasil=buat('div');
const kini=new Date(),y=kini.getFullYear(),b=kini.getMonth();
const isianTgl=(judul,nilai)=>{const l=buat('label','',judul),i=buat('input','in');i.type='date';i.value=nilai;l.append(i);return[l,i]};
const [lDari,dari]=isianTgl('Dari tanggal',isoTgl(new Date(y,b,1))),[lSampai,sampai]=isianTgl('Sampai tanggal',isoTgl(kini));
let jenis='';
const deret=(c,data)=>{const d=buat('div',c);data.forEach(([t,f])=>{const x=buat('button','',t);x.type='button';x.onclick=()=>f(x);d.append(x)});return d};
const pilihJenis=deret('lp-jenis',[['Semua',''],['Mobil','Mobil'],['Motor','Motor']].map(([t,v])=>[t,x=>{jenis=v;pilihJenis.querySelectorAll('button').forEach(e=>e.classList.toggle('on',e==x));isi()}]));
pilihJenis.firstChild.classList.add('on');
const rentang=(a,z)=>{dari.value=isoTgl(a);sampai.value=isoTgl(z);isi()};
const cepat=deret('lp-cepat',[['Hari ini',()=>rentang(kini,kini)],['Bulan ini',()=>rentang(new Date(y,b,1),kini)],['Bulan lalu',()=>rentang(new Date(y,b-1,1),new Date(y,b,0))],['Tahun ini',()=>rentang(new Date(y,0,1),kini)]]);
const cetak=buat('button','btn lp-pdf','Cetak PDF'),info=buat('p','lp-info');cetak.type='button';info.setAttribute('role','status');
filter.append(pilihJenis,lDari,lSampai,cepat,cetak,info);
hal.append(filter,hasil);dari.onchange=sampai.onchange=()=>isi();

const salah=()=>!dari.value||!sampai.value?'Isi kedua tanggalnya.':dari.value>sampai.value?'"Dari tanggal" tidak boleh lewat dari "Sampai tanggal".':'';
function susun(){const l=selesai(dari.value,sampai.value,jenis),kotak=buat('div');
  const data=[['Omset',uang(jumlah(l))],['Jumlah sewa selesai',String(l.length)]];
  (jenis?[jenis]:['Mobil','Motor']).forEach(j=>data.push([j+' paling sering disewa',laris(l.filter(p=>jenisUnit(p.unit)==j))]));
  if(!jenis)['Mobil','Motor'].forEach(j=>data.push(['Omset '+j.toLowerCase(),uang(jumlah(l.filter(p=>jenisUnit(p.unit)==j)))]));
  kotak.append(kartu(data));
  if(!l.length){kotak.append(buat('p','lp-kosong','Belum ada sewa selesai pada tanggal ini. Coba perlebar tanggalnya.'));return kotak}
  kotak.append(buat('h3','','Per kendaraan'),tabel(['Kendaraan','Jenis','Disewa','Omset'],perUnit(l).map(x=>[x.nama,jenisUnit(x.nama),x.kali+'x',uang(x.total)])),
    buat('h3','','Rincian sewa'),tabel(['Tanggal','Penyewa','Kendaraan','Total'],l.map(p=>[tgl(p.mulai),p.nama,p.unit,uang(p.total)])));
  return kotak}
function isi(){const s=salah();info.textContent=s;cetak.disabled=!!s;hasil.replaceChildren(...(s?[]:[susun()]))}

cetak.onclick=async()=>{if(salah())return;cetak.disabled=true;cetak.textContent='Membuat PDF…';info.textContent='';
  try{const d=buat('div','lp-cetak');d.append(buat('h2','','Malinau Prestige Rent Car'),buat('p','',`Laporan ${jenis?jenis.toLowerCase():'mobil dan motor'}, ${tgl(dari.value)} sampai ${tgl(sampai.value)}. Dicetak ${tgl(isoTgl(new Date()))}.`),susun());
    await html2pdf().set({margin:10,filename:`laporan-${(jenis||'semua').toLowerCase()}-${dari.value}-sd-${sampai.value}.pdf`,image:{type:'jpeg',quality:.95},html2canvas:{scale:2,backgroundColor:'#fff',scrollX:0,scrollY:0},jsPDF:{format:'a4',unit:'mm'},pagebreak:{mode:['css','legacy'],avoid:['tr','h3','.lp-kartu']}}).from(d).save();
    info.textContent='PDF sudah diunduh.'}
  catch(e){console.error(e);info.textContent='PDF belum bisa dibuat. Periksa internet lalu coba lagi.'}
  cetak.textContent='Cetak PDF';cetak.disabled=false};

/* Beranda: omset dan yang paling laris, langsung di bawah kartu angka */
const ring=document.getElementById('ring'),omset=buat('div','c blk lp-omset'),grafik=document.getElementById('grafik').closest('.c');
ring.after(omset,grafik);
function beranda(){const hariIniTgl=isoTgl(new Date()),awal=hariIniTgl.slice(0,8)+'01',l=selesai(awal,hariIniTgl);
  const buka=buat('button','in','Lihat laporan lengkap');buka.type='button';buka.onclick=()=>adm.querySelector('aside [data-t=lap]').click();
  omset.replaceChildren(buat('h3','','Omset bulan ini'),kartu([['Hari ini',uang(jumlah(selesai(hariIniTgl,hariIniTgl)))],['Bulan ini',uang(jumlah(l))],
    ['Mobil bulan ini',uang(jumlah(l.filter(p=>jenisUnit(p.unit)=='Mobil')))],['Motor bulan ini',uang(jumlah(l.filter(p=>jenisUnit(p.unit)=='Motor')))],
    ['Mobil paling sering disewa',laris(l.filter(p=>jenisUnit(p.unit)=='Mobil'))],['Motor paling sering disewa',laris(l.filter(p=>jenisUnit(p.unit)=='Motor'))]]),
    buat('p','lp-kosong','Dihitung dari pesanan yang sudah selesai (kendaraan sudah kembali).'),buka)}
window.gambarLaporan=()=>{isi();beranda()};
window.gambarLaporan()})();
