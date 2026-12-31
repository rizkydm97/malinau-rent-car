/* Beranda dan Laporan: kartu, grafik, status, tabel, pratinjau PDF. Semua angka dari data pesanan asli. */
(()=>{const adm=document.getElementById('admin');if(!adm)return;
const buat=(t,c,x)=>{const e=document.createElement(t);if(c)e.className=c;if(x!=null)e.textContent=x;return e};
const tbl=(t,c,f)=>{const b=buat('button',c,t);b.type='button';b.onclick=f;return b};
const uang=n=>'Rp '+Math.round(n||0).toLocaleString('id-ID'),pendek=v=>v>=1e6?(v/1e6).toLocaleString('id-ID',{maximumFractionDigits:1})+' jt':v>=1e3?Math.round(v/1e3)+' rb':String(Math.round(v));
const iso=d=>d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0');
const hari=s=>new Date(s+'T00:00'),geser=(d,n)=>new Date(d.getFullYear(),d.getMonth(),d.getDate()+n);
const tgl=s=>new Date(s).toLocaleDateString('id-ID',{day:'2-digit',month:'2-digit',year:'numeric'});
const unit=n=>M.find(m=>m[0]==n),jenisUnit=n=>unit(n)?.[1]=='Motor'?'Motor':'Mobil';
const NAMA={Menunggu:'Pesanan Masuk',Dikonfirmasi:'Diproses',Jalan:'Sedang Disewa',Selesai:'Selesai',Batal:'Dibatalkan'};
const WARNA={Menunggu:'#16a34a',Dikonfirmasi:'#0891b2',Jalan:'#0b72e7',Selesai:'#6d28d9',Batal:'#dc2626'};
const antara=(dari,sampai)=>P.filter(p=>{const t=p.mulai.slice(0,10);return t>=dari&&t<=sampai});
const omset=l=>l.filter(p=>p.status=='Selesai').reduce((a,p)=>a+(+p.total||0),0);
const berapa=(l,s)=>l.filter(p=>p.status==s).length;
const durasi=p=>Math.max(1,Math.ceil((new Date(p.akhir)-new Date(p.mulai))/864e5));
function favorit(l){const g={};l.filter(p=>p.status=='Selesai').forEach(p=>g[p.unit]=(g[p.unit]||0)+1);const n=Object.keys(g).sort((a,b)=>g[b]-g[a])[0];return n?`${n} (${g[n]}x)`:'Belum ada'}
function banding(kini,lalu,apa){if(!lalu)return['', 'Belum ada data '+apa];const p=Math.round((kini-lalu)/lalu*100);return[p<0?'turun':'naik',`${p<0?'↓':'↑'} ${Math.abs(p)}% dari ${apa}`]}
const IKON={kal:'M4 6h16v15H4zM4 10h16M8 3v5M16 3v5',cek:'M5 13l4 4 10-10',jam:'M12 3a9 9 0 100 18 9 9 0 000-18zM12 7v5l3 2',rp:'',silang:'M6 6l12 12M18 6L6 18',bendera:'M5 21V4h13l-2 4 2 4H5',mobil:'M4 17v-5l2-5h12l2 5v5zM4 12h16M7 17v2M17 17v2',orang:'M12 4a4 4 0 100 8 4 4 0 000-8zM4 21c0-10 16-10 16 0',bintang:'M12 3l3 6 6 1-4.500 4 1 6-5.500-3-5.500 3 1-6L3 10l6-1z',batang:'M5 20v-7M12 20V4M19 20v-11'};
const ikon=(n,w)=>{const s=buat('i','lp-ikon');if(w)s.style.background=w;s.innerHTML=n=='rp'?'<b>Rp</b>':`<svg viewBox="0 0 24 24" aria-hidden="true"><path d="${IKON[n]}"/></svg>`;return s};
function kartu(data){const w=buat('div','lp-kartu4');data.forEach(([n,warna,judul,nilai,[arah,ket],klik])=>{const k=buat(klik?'button':'div','lp-k');if(klik){k.type='button';k.onclick=klik}k.style.setProperty('--w',warna);const t=buat('span');t.append(buat('small','',judul),buat('strong','',nilai),buat('em',arah,ket));k.append(ikon(n,warna),t);w.append(k)});return w}
const empatKartu=(l,lalu,apa)=>kartu([['kal','#0b72e7','Total Pesanan',l.length,banding(l.length,lalu.length,apa)],['cek','#16a34a','Pesanan Masuk',berapa(l,'Menunggu'),banding(berapa(l,'Menunggu'),berapa(lalu,'Menunggu'),apa)],['jam','#f59e0b','Sedang Disewa',berapa(l,'Jalan'),banding(berapa(l,'Jalan'),berapa(lalu,'Jalan'),apa)],['rp','#6d28d9','Omset Selesai',uang(omset(l)),banding(omset(l),omset(lalu),apa)]]);
function panel(judul,...isi){const c=buat('div','lp-panel'),h=buat('div','lp-judul');h.append(buat('h3','',judul));c.append(h,...isi);return c}
/* grafik garis */
function grafik(data){const W=innerWidth<600?360:640,H=220,maks=Math.max(1,...data.map(d=>d[1]))*1.15,x=i=>50+i*(W-70)/Math.max(1,data.length-1),y=v=>H-30-v/maks*(H-55);
  const titik=data.map((d,i)=>`${x(i)},${y(d[1])}`).join(' ');let s='';
  [0,.5,1].forEach(f=>{const v=maks*f/1.15;s+=`<line x1="50" x2="${W-20}" y1="${y(v)}" y2="${y(v)}" stroke="#dbe6f7"/><text x="42" y="${y(v)+4}" text-anchor="end">${pendek(v)}</text>`});
  s+=`<polygon fill="#0b72e722" points="50,${H-30} ${titik} ${x(data.length-1)},${H-30}"/><polyline fill="none" stroke="#0b72e7" stroke-width="3" points="${titik}"/>`;
  data.forEach(([l,v],i)=>{s+=`<circle cx="${x(i)}" cy="${y(v)}" r="5" fill="#fff" stroke="#0b72e7" stroke-width="3"><title>${l}: ${uang(v)}</title></circle><text x="${x(i)}" y="${H-8}" text-anchor="middle">${l}</text>`;if(v)s+=`<text class="nilai" x="${x(i)}" y="${y(v)-10}" text-anchor="middle">${pendek(v)}</text>`});
  const d=buat('div','lp-grafik');d.innerHTML=`<svg viewBox="0 0 ${W} ${H}" role="img" aria-label="Grafik omset">${s}</svg>`;return d}

/* ---------- Beranda ---------- */
const dash=adm.querySelector('[data-p=dash]'),beranda=buat('div','lp-dash');
document.getElementById('ring').after(beranda);
let bulan=iso(new Date()).slice(0,7);
const buka=t=>adm.querySelector(`aside [data-t=${t}]`).click();
const keStatus=s=>()=>{const f=document.getElementById('fs');if(![...f.options].some(o=>o.value==s))f.add(new Option(s));f.value=s;buka('order')};
const rentangBulan=(y,m)=>[iso(new Date(y,m,1)),iso(new Date(y,m+1,0))];
function gambarBeranda(){const [y,m]=bulan.split('-').map(Number),ini=antara(...rentangBulan(y,m-1)),lalu=antara(...rentangBulan(y,m-2));
  const pilih=buat('select','lp-bulan');pilih.setAttribute('aria-label','Pilih bulan');
  for(let i=0;i<12;i++){const d=new Date(new Date().getFullYear(),new Date().getMonth()-i,1);pilih.add(new Option(d.toLocaleDateString('id-ID',{month:'long',year:'numeric'}),iso(d).slice(0,7)))}
  pilih.value=bulan;pilih.onchange=()=>{bulan=pilih.value;gambarBeranda()};
  const enam=[...Array(6)].map((_,i)=>{const d=new Date(y,m-6+i,1);return[d.toLocaleDateString('id-ID',{month:'short'}),omset(antara(...rentangBulan(d.getFullYear(),d.getMonth())))]});
  const [arah,ket]=banding(omset(ini),omset(lalu),'bulan lalu'),besar=buat('p','lp-besar',uang(omset(ini)));besar.append(buat('em',arah,ket));
  const om=panel('Omset Bulan Ini',besar,grafik(enam));om.firstChild.append(pilih);
  const ring=buat('div','lp-ubin');[['cek','#16a34a','Menunggu'],['jam','#f59e0b','Jalan'],['bendera','#6d28d9','Selesai'],['silang','#dc2626','Batal']].forEach(([n,w,s])=>{const b=tbl('','lp-u',keStatus(s)),t=buat('span');t.append(buat('small','',NAMA[s]),buat('strong','',berapa(P,s)));b.append(ikon(n,w),t,buat('b','','›'));ring.append(b)});
  const dua=buat('div','lp-dua');dua.append(om,panel('Ringkasan Pesanan',ring));
  const cepat=buat('div','lp-cepat4'),selesai=P.filter(p=>p.status=='Selesai');
  [['mobil','Total Kendaraan',M.reduce((a,x)=>a+(+x[9]||1),0)+' Unit'],['orang','Total Pelanggan',new Set(P.map(p=>p.hp||p.nama)).size+' Orang'],['bintang','Kendaraan Favorit',favorit(P)],['batang','Rata-rata Sewa',(selesai.length?Math.round(selesai.reduce((a,p)=>a+durasi(p),0)/selesai.length*10)/10:0).toLocaleString('id-ID')+' Hari']].forEach(([n,a,b])=>{const d=buat('div'),t=buat('span');t.append(buat('small','',a),buat('strong','',b));d.append(ikon(n),t);cepat.append(d)});
  cepat.append(tbl('Lihat Laporan →','lp-garis',()=>buka('lap')));
  beranda.replaceChildren(empatKartu(ini,lalu,'bulan lalu'),dua,panel('Informasi Cepat',cepat))}

/* ---------- Laporan ---------- */
const hal=adm.querySelector('[data-p=lap]'),filter=buat('div','lp-filter'),hasil=buat('div');
const kini=new Date();
const inp=(t,v)=>{const i=buat('input','in');i.type='date';i.value=v;i.setAttribute('aria-label',t);return i};
const dari=inp('Dari tanggal',iso(new Date(kini.getFullYear(),kini.getMonth(),1))),sampai=inp('Sampai tanggal',iso(kini));
const jenis=buat('select','in'),kend=buat('select','in');[['Semua Jenis',''],['Mobil','Mobil'],['Motor','Motor']].forEach(x=>jenis.add(new Option(...x)));
const kolom=(t,...e)=>{const d=buat('div','lp-kolom');d.append(buat('b','',t));const r=buat('div');r.append(...e);d.append(r);return d};
const info=buat('p','lp-info');info.setAttribute('role','status');
const tampil=tbl('Tampilkan Laporan','lp-biru',()=>isi()),ekspor=tbl('Lihat PDF','lp-garis',()=>pratinjau());
const aksi=buat('div','lp-aksi');aksi.append(tampil,ekspor);
filter.append(kolom('Periode Laporan',dari,buat('span','','–'),sampai),kolom('Jenis Laporan',jenis),kolom('Kendaraan',kend),aksi,info);
hal.append(filter,hasil);
function daftarKendaraan(){const l=M.filter(m=>!jenis.value||jenisUnit(m[0])==jenis.value).map(m=>m[0]),lama=kend.value;kend.replaceChildren(new Option('Semua Kendaraan',''),...l.map(n=>new Option(n)));kend.value=l.includes(lama)?lama:''}
jenis.onchange=()=>{daftarKendaraan();isi()};kend.onchange=dari.onchange=sampai.onchange=()=>isi();
const cocok=l=>l.filter(p=>(!jenis.value||jenisUnit(p.unit)==jenis.value)&&(!kend.value||p.unit==kend.value)).sort((a,b)=>b.mulai.localeCompare(a.mulai));
const salah=()=>!dari.value||!sampai.value?'Isi kedua tanggalnya.':dari.value>sampai.value?'Tanggal awal tidak boleh lewat dari tanggal akhir.':'';
/* titik grafik: per hari, per minggu, atau per bulan sesuai panjang periode */
function titikGrafik(l,a,z){const n=Math.round((z-a)/864e5)+1,hasil=[];let t=a;
  while(t<=z){let u=n<=10?geser(t,1):n<=62?geser(t,7):new Date(t.getFullYear(),t.getMonth()+(n>800?12:1),1);
    const akhir=iso(geser(u,-1));hasil.push([t.toLocaleDateString('id-ID',n<=62?{day:'numeric',month:'short'}:{month:'short'}),omset(l.filter(p=>p.mulai.slice(0,10)>=iso(t)&&p.mulai.slice(0,10)<=akhir))]);t=u}
  return hasil}
function tabel(kepala,baris){const t=buat('table'),h=t.insertRow();kepala.forEach(x=>h.append(buat('th','',x)));baris.forEach(b=>{const r=t.insertRow();b.forEach((x,i)=>{const c=r.insertCell();c.dataset.l=kepala[i];c.append(x)})});const w=buat('div','lp-tabel');w.append(t);return w}
const lencana=s=>{const e=buat('span','lp-st',NAMA[s]);e.style.color=WARNA[s];e.style.background=WARNA[s]+'1a';return e};
const baris=(l,detail)=>l.map((p,i)=>{const r=[String(i+1),tgl(p.mulai),p.nama,p.unit,jenisUnit(p.unit),durasi(p)+' Hari',uang(p.total),lencana(p.status)];if(detail)r.push(tbl('Detail','lp-biru lp-mini',()=>window.amBukaPesanan(p.kode)));return r});
const KEPALA=['No','Tanggal','Nama Pelanggan','Kendaraan','Jenis','Durasi','Total Bayar','Status'];
function isi(){const s=salah();info.textContent=s;ekspor.disabled=!!s;if(s)return hasil.replaceChildren();
  const a=hari(dari.value),z=hari(sampai.value),n=Math.round((z-a)/864e5)+1,l=cocok(antara(dari.value,sampai.value)),lalu=cocok(antara(iso(geser(a,-n)),iso(geser(a,-1))));
  const cepat=buat('div','lp-rentang');[['7 Hari',7],['30 Hari',30],['3 Bulan',91],['1 Tahun',365]].forEach(([t,h])=>{const b=tbl(t,n==h&&sampai.value==iso(kini)?'on':'',()=>{dari.value=iso(geser(kini,1-h));sampai.value=iso(kini);isi()});cepat.append(b)});
  const g=panel('Grafik Omset',grafik(titikGrafik(l,a,z)));g.firstChild.append(cepat);
  let mulai=0;const irisan=Object.keys(NAMA).map(k=>{const p=berapa(l,k)/(l.length||1)*100,x=`${WARNA[k]} ${mulai}% ${mulai+=p}%`;return x});
  const donat=buat('div','lp-donat'),lubang=buat('div'),ul=buat('ul');donat.style.background=l.length?`conic-gradient(${irisan})`:'#e3ebf7';lubang.append(buat('strong','',l.length),buat('small','','Total'));donat.append(lubang);
  Object.keys(NAMA).forEach(k=>{const li=buat('li'),t=buat('i');t.style.background=WARNA[k];li.append(t,buat('span','',NAMA[k]),buat('b','',berapa(l,k)),buat('small','',Math.round(berapa(l,k)/(l.length||1)*100)+'%'));ul.append(li)});
  const st=buat('div','lp-status');st.append(donat,ul);const dua=buat('div','lp-dua');dua.append(g,panel('Status Pesanan',st));
  const laris=buat('p','lp-laris');(jenis.value?[jenis.value]:['Mobil','Motor']).forEach(j=>{const s=l.filter(p=>jenisUnit(p.unit)==j);laris.append(buat('span','',`${j} paling sering disewa: ${favorit(s)} · Omset ${uang(omset(s))}`))});
  hasil.replaceChildren(empatKartu(l,lalu,'periode lalu'),dua,panel('Detail Laporan',laris,l.length?tabel([...KEPALA,'Aksi'],baris(l,true)):buat('p','lp-kosong','Belum ada pesanan pada periode ini. Coba perlebar tanggalnya.')))}

/* pratinjau dulu, unduh hanya kalau tombol Unduh ditekan */
function pratinjau(){if(salah())return;const l=cocok(antara(dari.value,sampai.value)),d=buat('div','lp-cetak');
  d.append(buat('h2','','Malinau Prestige Rent Car'),buat('p','',`Laporan ${kend.value||(jenis.value||'mobil dan motor').toLowerCase()}, ${tgl(dari.value)} sampai ${tgl(sampai.value)}. Dicetak ${tgl(new Date())}.`),
    buat('p','',`Total pesanan: ${l.length}. Selesai: ${berapa(l,'Selesai')}. Omset selesai: ${uang(omset(l))}.`));
  (jenis.value?[jenis.value]:['Mobil','Motor']).forEach(j=>d.append(buat('p','',`${j} paling sering disewa: ${favorit(l.filter(p=>jenisUnit(p.unit)==j))}`)));
  d.append(l.length?tabel(KEPALA,baris(l,false)):buat('p','','Belum ada pesanan pada periode ini.'));
  const dlg=buat('dialog','lp-pratinjau'),kepala=buat('div','lp-pkepala'),badan=buat('div','lp-pbadan'),kertas=buat('div','lp-kertas'),ket=buat('small');ket.setAttribute('role','status');
  const unduh=tbl('Unduh PDF','lp-biru',async()=>{unduh.disabled=true;ket.textContent='Membuat PDF…';
    try{await html2pdf().set({margin:10,filename:`laporan-${dari.value}-sd-${sampai.value}.pdf`,image:{type:'jpeg',quality:.95},html2canvas:{scale:2,backgroundColor:'#fff',scrollX:0,scrollY:0},jsPDF:{format:'a4',unit:'mm'},pagebreak:{mode:['css','legacy'],avoid:['tr']}}).from(d.cloneNode(true)).save();ket.textContent='PDF sudah diunduh.'}
    catch(e){console.error(e);ket.textContent='PDF belum bisa dibuat. Periksa internet lalu coba lagi.'}
    unduh.disabled=false});
  kepala.append(buat('b','','Pratinjau laporan'),ket,tbl('Tutup','lp-garis',()=>dlg.close()),unduh);kertas.append(d);badan.append(kertas);dlg.append(kepala,badan);
  dlg.onclose=()=>dlg.remove();document.body.append(dlg);dlg.showModal();kertas.style.zoom=Math.min(1,(badan.clientWidth-24)/740)}

window.gambarLaporan=()=>{daftarKendaraan();isi();gambarBeranda()};window.gambarLaporan()})();
