/* Tampilan baru: beranda, laporan + pratinjau PDF, halaman data, animasi tombol */
(()=>{
const IK={"home": "<path d=\"m3 9 9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z\" /> <polyline points=\"9 22 9 12 15 12 15 22\" />", "mobil": "<path d=\"m21 8-2 2-1.5-3.7A2 2 0 0 0 15.646 5H8.4a2 2 0 0 0-1.903 1.257L5 10 3 8\" /> <path d=\"M7 14h.01\" /> <path d=\"M17 14h.01\" /> <rect width=\"18\" height=\"8\" x=\"3\" y=\"10\" rx=\"2\" /> <path d=\"M5 18v2\" /> <path d=\"M19 18v2\" />", "cek": "<path d=\"M19 17h2c.6 0 1-.4 1-1v-3c0-.9-.7-1.7-1.5-1.9C18.7 10.6 16 10 16 10s-1.3-1.4-2.2-2.3c-.5-.4-1.1-.7-1.8-.7H5c-.6 0-1.1.4-1.4.9l-1.4 2.9A3.7 3.7 0 0 0 2 12v4c0 .6.4 1 1 1h2\" /> <circle cx=\"7\" cy=\"17\" r=\"2\" /> <path d=\"M9 17h6\" /> <circle cx=\"17\" cy=\"17\" r=\"2\" />", "order": "<rect width=\"8\" height=\"4\" x=\"8\" y=\"2\" rx=\"1\" ry=\"1\" /> <path d=\"M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2\" /> <path d=\"M12 11h4\" /> <path d=\"M12 16h4\" /> <path d=\"M8 11h.01\" /> <path d=\"M8 16h.01\" />", "kal": "<path d=\"M8 2v4\" /> <path d=\"M16 2v4\" /> <rect width=\"18\" height=\"18\" x=\"3\" y=\"4\" rx=\"2\" /> <path d=\"M3 10h18\" /> <path d=\"M8 14h.01\" /> <path d=\"M12 14h.01\" /> <path d=\"M16 14h.01\" /> <path d=\"M8 18h.01\" /> <path d=\"M12 18h.01\" /> <path d=\"M16 18h.01\" />", "lap": "<path d=\"M3 3v18h18\" /> <path d=\"M18 17V9\" /> <path d=\"M13 17V5\" /> <path d=\"M8 17v-3\" />", "isi": "<path d=\"M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z\" /> <path d=\"M14 2v4a2 2 0 0 0 2 2h4\" /> <path d=\"M10 9H8\" /> <path d=\"M16 13H8\" /> <path d=\"M16 17H8\" />", "set": "<path d=\"M12.22 2h-.44a2 2 0 0 0-2 2v.18a2 2 0 0 1-1 1.73l-.43.25a2 2 0 0 1-2 0l-.15-.08a2 2 0 0 0-2.73.73l-.22.38a2 2 0 0 0 .73 2.73l.15.1a2 2 0 0 1 1 1.72v.51a2 2 0 0 1-1 1.74l-.15.09a2 2 0 0 0-.73 2.73l.22.38a2 2 0 0 0 2.73.73l.15-.08a2 2 0 0 1 2 0l.43.25a2 2 0 0 1 1 1.73V20a2 2 0 0 0 2 2h.44a2 2 0 0 0 2-2v-.18a2 2 0 0 1 1-1.73l.43-.25a2 2 0 0 1 2 0l.15.08a2 2 0 0 0 2.73-.73l.22-.39a2 2 0 0 0-.73-2.73l-.15-.08a2 2 0 0 1-1-1.74v-.5a2 2 0 0 1 1-1.74l.15-.09a2 2 0 0 0 .73-2.73l-.22-.38a2 2 0 0 0-2.73-.73l-.15.08a2 2 0 0 1-2 0l-.43-.25a2 2 0 0 1-1-1.73V4a2 2 0 0 0-2-2z\" /> <circle cx=\"12\" cy=\"12\" r=\"3\" />", "ok": "<path d=\"M20 6 9 17l-5-5\" />", "jam": "<circle cx=\"12\" cy=\"12\" r=\"10\" /> <polyline points=\"12 6 12 12 16 14\" />", "selesai": "<path d=\"M4 15s1-1 4-1 5 2 8 2 4-1 4-1V3s-1 1-4 1-5-2-8-2-4 1-4 1z\" /> <line x1=\"4\" x2=\"4\" y1=\"22\" y2=\"15\" />", "batal": "<path d=\"M18 6 6 18\" /> <path d=\"m6 6 12 12\" />", "orang": "<circle cx=\"12\" cy=\"8\" r=\"5\" /> <path d=\"M20 21a8 8 0 0 0-16 0\" />", "bintang": "<polygon points=\"12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2\" />", "menu": "<line x1=\"4\" x2=\"20\" y1=\"12\" y2=\"12\" /> <line x1=\"4\" x2=\"20\" y1=\"6\" y2=\"6\" /> <line x1=\"4\" x2=\"20\" y1=\"18\" y2=\"18\" />", "cari": "<circle cx=\"11\" cy=\"11\" r=\"8\" /> <path d=\"m21 21-4.3-4.3\" />", "unduh": "<path d=\"M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4\" /> <polyline points=\"7 10 12 15 17 10\" /> <line x1=\"12\" x2=\"12\" y1=\"15\" y2=\"3\" />", "kilat": "<path d=\"M4 14a1 1 0 0 1-.78-1.63l9.9-10.2a.5.5 0 0 1 .86.46l-1.92 6.02A1 1 0 0 0 13 10h7a1 1 0 0 1 .78 1.63l-9.9 10.2a.5.5 0 0 1-.86-.46l1.92-6.02A1 1 0 0 0 11 14z\" />", "donat": "<path d=\"M21.21 15.89A10 10 0 1 1 8 2.83\" /> <path d=\"M22 12A10 10 0 0 0 12 2v10z\" />", "kanan": "<path d=\"m9 18 6-6-6-6\" />"};
const svg=k=>`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${IK[k]}</svg>`;
const ikon=k=>{const i=document.createElement('i');i.className='br-ik';i.innerHTML=svg(k);return i};
const adm=document.getElementById('admin');if(!adm||!location.pathname.startsWith('/admin'))return;
const h=(t,c,...a)=>{const e=document.createElement(t);if(c)e.className=c;e.append(...a.filter(x=>x!=null));return e};
const rup=n=>'Rp '+Math.round(n||0).toLocaleString('id-ID'),iso=d=>new Date(d-d.getTimezoneOffset()*6e4).toISOString().slice(0,10);
const tg=s=>new Date(s.slice(0,10)+'T00:00').toLocaleDateString('id-ID',{day:'2-digit',month:'2-digit',year:'numeric'});
const jenis=n=>(M.find(m=>m[0]==n)||[])[1]=='Motor'?'Motor':'Mobil';
const hari=p=>Math.max(1,Math.ceil((new Date(p.akhir)-new Date(p.mulai))/864e5)||1);
const omset=l=>l.filter(p=>p.status=='Selesai').reduce((a,p)=>a+(+p.total||0),0);
const antara=(a,z)=>P.filter(p=>p.mulai.slice(0,10)>=a&&p.mulai.slice(0,10)<=z);
const ST={Menunggu:['Pesanan masuk','#16a34a'],Dikonfirmasi:['Diproses','#0891b2'],Jalan:['Sedang disewa','#1668dc'],Selesai:['Selesai','#7c3aed'],Batal:['Dibatalkan','#dc2626']};
const buka=s=>{document.getElementById('q').value='';document.getElementById('fs').value=s;adm.querySelector('aside [data-t=order]').click()};
const tombol=(t,f,c)=>{const b=h('button',c,t);b.type='button';b.onclick=f;return b};
const naik=(e,v,f)=>{e.textContent=f(v);if(matchMedia('(prefers-reduced-motion:reduce)').matches)return e;let a;const jalan=t=>{a=a||t;const k=Math.min(1,(t-a)/700);e.textContent=f(Math.round(v*k));if(k<1)requestAnimationFrame(jalan)};requestAnimationFrame(jalan);return e};
const judul=(k,t)=>h('h3','',ikon(k),t);
const kartu=(l,lalu)=>{const hit=[x=>x.length,x=>x.filter(p=>p.status=='Menunggu').length,x=>x.filter(p=>p.status=='Jalan').length,omset];
  return h('div','br-stat',...[['Total Pesanan','kal'],['Pesanan Masuk','ok'],['Sedang Disewa','jam'],['Omset Selesai','']].map(([n,ik],i)=>{
    const v=hit[i](l),o=lalu?hit[i](lalu):0,p=o?Math.round((v-o)/o*100):null;
    return h('div','br-k w'+i,ik?ikon(ik):h('i','br-ik','Rp'),h('div','',h('span','',n),naik(h('strong'),v,i==3?rup:String),p==null?null:h('small','',`${p<0?'↓':'↑'} ${Math.abs(p)}% dari periode lalu`)))}))};
/* grafik garis; data: [label, nilai] */
function grafik(data){const max=Math.max(1,...data.map(x=>x[1])),n=data.length,x=i=>60+i*(520/Math.max(1,n-1)),y=v=>170-v/max*145;
  const titik=data.map((d,i)=>x(i)+','+y(d[1])).join(' '),w=h('div','br-graf');
  w.innerHTML=`<svg viewBox="0 0 600 200" role="img" aria-label="Grafik omset">${[0,.5,1].map(f=>`<path class="gr" d="M60 ${y(max*f)}H580"/><text x="50" y="${y(max*f)+4}" text-anchor="end">${data.some(d=>d[1])?(max*f>=1e6?+(max*f/1e6).toFixed(1)+' jt':Math.round(max*f/1e3)+' rb'):f?'':'0'}</text>`).join('')}<polygon points="60,170 ${titik} ${x(n-1)},170"/><polyline pathLength="1" points="${titik}"/>${data.map((d,i)=>`<circle cx="${x(i)}" cy="${y(d[1])}" r="4"><title>${d[0]}: ${rup(d[1])}</title></circle><text x="${x(i)}" y="192" text-anchor="middle">${d[0]}</text>`).join('')}</svg>`;const z=data[n-1],ty=Math.max(0,y(z[1])-36);w.firstChild.insertAdjacentHTML('beforeend',`<g class="tip"><rect x="474" y="${ty}" width="124" height="26" rx="6"/><text x="536" y="${ty+17}" text-anchor="middle">${rup(z[1])}</text></g>`);return w}

/* Beranda */
const dash=adm.querySelector('[data-p=dash]'),br=h('div','br');(dash.querySelector('.am-halo')||dash.querySelector('h2')).after(br);
let bulan=iso(new Date()).slice(0,7);
function beranda(){const [y,m]=bulan.split('-').map(Number),rentang=k=>[iso(new Date(y,m-1+k,1)),iso(new Date(y,m+k,0))];
  const enam=[-5,-4,-3,-2,-1,0].map(k=>[new Date(y,m-1+k,1).toLocaleString('id-ID',{month:'short'}),omset(antara(...rentang(k)))]);
  const pilih=h('input','in');pilih.type='month';pilih.value=bulan;pilih.onchange=()=>{bulan=pilih.value||bulan;beranda()};
  const g={};P.filter(p=>p.status!='Batal').forEach(p=>g[p.unit]=(g[p.unit]||0)+1);
  const fav=Object.keys(g).sort((a,b)=>g[b]-g[a])[0]||'Belum ada';
  br.replaceChildren(kartu(P),
    h('div','br-dua',h('div','br-c',h('div','br-baris',judul('lap','Omset Bulan Ini'),h('div','am-bulan',pilih,tombol('↺ Reset',()=>{bulan=iso(new Date()).slice(0,7);beranda()},'in am-reset'))),h('strong','br-besar',rup(enam[5][1])),grafik(enam)),
      h('div','br-c',judul('order','Ringkasan Pesanan'),h('div','br-ring',...Object.entries(ST).filter(([s])=>s!='Dikonfirmasi').map(([s,[n,w]])=>{const b=tombol('',()=>buka(s),'br-r');b.style.setProperty('--w',w);b.append(ikon({Menunggu:'ok',Jalan:'jam',Selesai:'selesai',Batal:'batal'}[s]),h('div','',h('span','',n),h('strong','',String(P.filter(p=>p.status==s).length))),ikon('kanan'));return b})))),
    h('div','br-c br-info',judul('kilat','Informasi Cepat'),...[['Total kendaraan',M.reduce((a,x)=>a+jumlahUnit(x),0)+' unit'],['Total pelanggan',new Set(P.map(p=>p.hp||p.nama)).size+' orang'],['Kendaraan favorit',fav],['Rata-rata sewa',(P.length?(P.reduce((a,p)=>a+hari(p),0)/P.length).toLocaleString('id-ID',{maximumFractionDigits:1}):0)+' hari']].map(([a,b],i)=>h('div','',ikon(['mobil','orang','bintang','lap'][i]),h('div','',h('span','',a),h('strong','',b)))),
      tombol('Lihat laporan',()=>adm.querySelector('aside [data-t=lap]').click(),'btn')))}

/* Laporan */
const hal=adm.querySelector('[data-p=lap]'),lap=h('div','br'),hasil=h('div','br');
[...hal.children].forEach(c=>{if(!c.matches('h2,.petunjuk'))c.remove()});hal.append(lap);
const kini=new Date(),masuk=(v)=>{const i=h('input','in');i.type='date';i.value=v;return i};
const dari=masuk(iso(new Date(kini.getFullYear(),kini.getMonth(),1))),sampai=masuk(iso(kini));
const pil=(l)=>{const s=h('select','in');l.forEach(([v,t])=>{const o=h('option','',t);o.value=v;s.append(o)});return s};
const fj=pil([['','Semua jenis'],['Mobil','Mobil'],['Motor','Motor']]),fk=pil([['','Semua kendaraan']]);
const label=(t,e)=>h('label','',t,e);let halaman=0;
const saring=(a,z)=>antara(a,z).filter(p=>(!fj.value||jenis(p.unit)==fj.value)&&(!fk.value||p.unit==fk.value)).sort((a,b)=>b.mulai.localeCompare(a.mulai));
const tabel=l=>{const t=h('table');[['No','Tanggal','Pelanggan','Kendaraan','Durasi','Total','Dibayar','Sisa'],...l].forEach((b,i)=>t.append(h('tr','',...b.map(x=>h(i?'td':'th','',x)))));return h('div','br-tabel',t)};
const sisaBayar=p=>p.status=='Batal'?0:Math.max(0,(+p.total||0)-(+p.bayar||0));
const baris=(p,i)=>[String(i+1),tg(p.mulai),p.nama,p.unit,hari(p)+' hari',rup(p.total),rup(+p.bayar),rup(sisaBayar(p))];
const GRUP=[['Sudah selesai',['Selesai']],['Masih disewa',['Jalan']],['Belum berjalan',['Menunggu','Dikonfirmasi']],['Dibatalkan',['Batal']]];let grup=0;
const ringkasGrup=x=>`${x.length} pesanan, total ${rup(x.reduce((a,p)=>a+(+p.total||0),0))}, sisa belum dibayar ${rup(x.reduce((a,p)=>a+sisaBayar(p),0))}`;
const diGrup=(l,i)=>l.filter(p=>GRUP[i][1].includes(p.status));
const uangLap=l=>{const sah=l.filter(p=>p.status!='Batal'),jml=(x,f)=>x.reduce((a,p)=>a+f(p),0),selesai=l.filter(p=>p.status=='Selesai');
  const g={};selesai.forEach(p=>{const u=g[p.unit]||(g[p.unit]=[p.unit,jenis(p.unit),0,0]);u[2]++;u[3]+=+p.total||0});
  const unit=Object.values(g).sort((a,b)=>b[3]-a[3]);
  const t=h('table');[['Kendaraan','Jenis','Disewa','Pendapatan'],...unit.map(u=>[u[0],u[1],u[2]+' kali',rup(u[3])]),['Total pendapatan','',selesai.length+' kali',rup(omset(l))]].forEach((b,i,A)=>t.append(h('tr',i==A.length-1?'br-total':'',...b.map(x=>h(i?'td':'th','',x)))));
  return h('div','br-uang',h('div','br-utama',h('span','','Total pendapatan (sewa selesai)'),h('strong','',rup(omset(l))),h('small','',`${selesai.length} sewa selesai, periode ${tg(dari.value)} sampai ${tg(sampai.value)}`)),
    h('div','br-ringkas',...[['Pendapatan mobil',omset(l.filter(p=>jenis(p.unit)=='Mobil'))],['Pendapatan motor',omset(l.filter(p=>jenis(p.unit)=='Motor'))],['Uang sudah dibayar',jml(sah,p=>+p.bayar||0)],['Belum dibayar',jml(sah,p=>Math.max(0,(+p.total||0)-(+p.bayar||0)))]].map(([n,v])=>h('div','',h('span','',n),h('b','',rup(v))))),
    h('h3','','Pendapatan per kendaraan'),h('div','br-tabel',t))};
function isi(){const a=dari.value,z=sampai.value;if(!a||!z||a>z){hasil.replaceChildren(h('p','br-c','Periksa lagi tanggal periodenya.'));return}
  const l=saring(a,z),n=Math.round((new Date(z)-new Date(a))/864e5)+1,geser=(s,k)=>{const d=new Date(s+'T12:00');d.setDate(d.getDate()+k);return iso(d)};
  const titik=Math.min(6,n),seri=[...Array(titik)].map((_,i)=>{const x=geser(a,Math.floor(i*n/titik)),y=geser(a,Math.floor((i+1)*n/titik)-1);return[new Date(x+'T12:00').toLocaleDateString('id-ID',{day:'numeric',month:'short'}),omset(l.filter(p=>p.mulai.slice(0,10)>=x&&p.mulai.slice(0,10)<=y))]});
  const cepat=h('div','br-cepat',...[['7 hari',7],['30 hari',30],['3 bulan',90],['1 tahun',365]].map(([t,k])=>tombol(t,()=>{sampai.value=iso(new Date());dari.value=geser(sampai.value,1-k);halaman=0;isi()},'in'+(n==k?' on':''))));
  let s=0;const warna=Object.entries(ST).map(([k,[,w]])=>{const awal=s;s+=l.filter(p=>p.status==k).length/(l.length||1)*100;return `${w} ${awal}% ${s}%`});
  const donat=h('div','br-donat',h('b','',l.length+' total'));donat.style.background=l.length?`conic-gradient(${warna})`:'#e5e9f2';
  const legenda=h('ul','br-leg',...Object.entries(ST).map(([k,[nama,w]])=>{const j=l.filter(p=>p.status==k).length,li=h('li','',h('span','',nama),h('b','',`${j} (${Math.round(j/(l.length||1)*100)}%)`));li.style.setProperty('--w',w);return li}));
  const isiGrup=diGrup(l,grup),PER=5,maks=Math.max(1,Math.ceil(isiGrup.length/PER));halaman=Math.min(halaman,maks-1);
  const rinci=tabel(isiGrup.slice(halaman*PER,halaman*PER+PER).map((p,i)=>baris(p,halaman*PER+i)));
  [...rinci.querySelectorAll('tr')].forEach((r,i)=>r.append(h(i?'td':'th','',i?tombol('Detail',()=>window.amBukaPesanan(isiGrup[halaman*PER+i-1].kode),'btn'):'Aksi')));
  hasil.replaceChildren(h('div','br-c',uangLap(l)),kartu(l,saring(geser(a,-n),geser(a,-1))),
    h('div','br-dua',h('div','br-c',h('div','br-baris',judul('lap','Grafik Omset'),cepat),grafik(seri)),h('div','br-c',judul('donat','Status Pesanan'),donat,legenda)),
    h('div','br-c',judul('isi','Detail Laporan'),h('div','br-cepat',...GRUP.map(([n],i)=>tombol(`${n} (${diGrup(l,i).length})`,()=>{grup=i;halaman=0;isi()},'in'+(i==grup?' on':'')))),h('p','',ringkasGrup(isiGrup)),isiGrup.length?rinci:h('p','','Tidak ada pesanan di bagian ini pada periode tersebut.'),
      nav(halaman,maks,k=>{halaman=k;isi()})))}
function nav(i,n,ke){if(n<2)return null;const a=tombol('‹ Sebelumnya',()=>ke(i-1),'in'),b=tombol('Berikutnya ›',()=>ke(i+1),'in');a.disabled=!i;b.disabled=i>=n-1;return h('div','br-hal',a,h('span','',`${i+1} / ${n}`),b)}

/* pratinjau dulu, baru unduh */
function pratinjau(){const l=saring(dari.value,sampai.value);
  const doc=h('div','br-doc',h('div','br-kop',h('h2','','Malinau Prestige Rent Car'),h('p','','Laporan pendapatan sewa kendaraan')),h('p','',`${fj.value||'Semua jenis'}, ${fk.value||'semua kendaraan'}. Dicetak ${tg(iso(new Date()))}.`),uangLap(l),...GRUP.flatMap(([n],i)=>{const x=diGrup(l,i);return x.length?[h('h3','',n),h('p','',ringkasGrup(x)),tabel(x.map(baris))]:[]}),l.length?null:h('p','','Tidak ada pesanan pada periode ini.'));
  const d=h('dialog','br-lihat'),info=h('span'),unduh=tombol('Unduh PDF',async()=>{unduh.disabled=true;info.textContent='Membuat PDF…';
    try{await html2pdf().set({margin:10,filename:`laporan-${dari.value}-sd-${sampai.value}.pdf`,html2canvas:{scale:2,backgroundColor:'#fff',scrollX:0,scrollY:0},jsPDF:{format:'a4',unit:'mm'},pagebreak:{mode:['css','legacy'],avoid:'tr'}}).from(doc.cloneNode(true)).save();info.textContent='PDF sudah diunduh.'}
    catch(e){console.error(e);info.textContent='Gagal membuat PDF. Periksa internet, lalu coba lagi.'}unduh.disabled=false},'btn');
  d.append(h('div','br-baris',h('h3','','Pratinjau laporan'),tombol('Tutup',()=>d.close(),'in')),h('div','br-kertas',doc),h('div','br-baris',info,h('div','br-cepat',tombol('Cetak',()=>{document.getElementById('br-cetak')?.remove();
    const c=h('div','',doc.cloneNode(true));c.id='br-cetak';document.body.append(c);document.body.classList.add('br-print');
    addEventListener('afterprint',()=>{c.remove();document.body.classList.remove('br-print')},{once:true});print()},'in'),unduh)));
  d.onclose=()=>d.remove();document.body.append(d);d.showModal()}
lap.append(h('div','br-c br-filter',label('Periode dari',dari),label('Sampai',sampai),label('Jenis Laporan',fj),label('Kendaraan',fk),(()=>{const b=tombol('Tampilkan Laporan',()=>{halaman=0;isi();if(dari.value&&sampai.value&&dari.value<=sampai.value)pratinjau()},'btn');b.prepend(ikon('cari'));return b})(),tombol('Export PDF',()=>{if(dari.value&&sampai.value&&dari.value<=sampai.value)pratinjau()},'btn br-ekspor')),hasil);
lap.querySelector('.br-ekspor').prepend(ikon('unduh'));
lap.querySelector('.br-filter').append(tombol('↺ Reset',()=>{const d=new Date();dari.value=iso(new Date(d.getFullYear(),d.getMonth(),1));sampai.value=iso(d);fj.value=fk.value='';halaman=grup=0;
  lap.querySelectorAll('.br-atas .on').forEach(b=>b.classList.remove('on'));isi()},'in am-reset'));
const cepatAtas=h('div','br-cepat br-atas',...['Hari ini','Kemarin','Bulan ini','Bulan lalu'].map((t,i)=>tombol(t,()=>{const d=new Date(),y=d.getFullYear(),m=d.getMonth(),n=d.getDate();
  const [x,z]=[[d,d],[new Date(y,m,n-1),new Date(y,m,n-1)],[new Date(y,m,1),d],[new Date(y,m-1,1),new Date(y,m,0)]][i];
  dari.value=iso(x);sampai.value=iso(z);halaman=0;isi();cepatAtas.querySelectorAll('button').forEach((b,j)=>b.classList.toggle('on',i==j))},'in')));
lap.querySelector('.br-filter').prepend(cepatAtas);
[dari,sampai,fj,fk].forEach(e=>e.onchange=()=>{cepatAtas.querySelectorAll('.on').forEach(b=>b.classList.remove('on'));halaman=0;isi()});

/* ikon menu, tombol menu, banner laporan */
const url=k=>`url("data:image/svg+xml,${encodeURIComponent(svg(k).replace('<svg','<svg xmlns="http://www.w3.org/2000/svg"').replace('currentColor','black'))}")`;
for(const [t,k] of Object.entries({dash:'home',cek:'cek',order:'order',kal:'kal',lap:'lap',arm:'cek',isi:'isi',set:'set'}))adm.querySelector(`aside [data-t=${t}]`)?.style.setProperty('--ik2',url(k));
const atas=adm.querySelector('.am-atas');if(atas){const m=tombol('',()=>adm.classList.toggle('br-tutup'),'br-menu');m.setAttribute('aria-label','Buka atau tutup menu');m.innerHTML=svg('menu');atas.prepend(m)}
lap.before(h('div','br-kepala',ikon('lap'),h('div','',h('strong','','Laporan'),h('span','','Lihat laporan lengkap penyewaan kendaraan'))));
window.gambarLaporan=()=>{M.forEach(m=>{if(![...fk.options].some(o=>o.value==m[0]))fk.add(new Option(m[0],m[0]))});beranda();isi()};
window.gambarLaporan();

/* daftar kartu dan tabel panjang dibagi per halaman */
function bagi(id,per){const w=typeof id=='string'?adm.querySelector(id):id;if(!w)return;let i=0,kunci='';const kaki=h('div');w.after(kaki);
  const atur=()=>{const a=[...w.children].filter(c=>c.tagName!='H3'&&!c.querySelector(':scope>th')),n=Math.max(1,Math.ceil(a.length/per)),k=a.length+(a[0]?.textContent||'');if(k!=kunci){kunci=k;i=0}
    a.forEach((c,j)=>c.classList.toggle('br-umpet',j<i*per||j>=(i+1)*per));const v=nav(i,n,x=>{i=x;atur();w.scrollIntoView()});kaki.replaceChildren(...(v?[v]:[]))};
  new MutationObserver(atur).observe(w,{childList:true});atur()}
const ingat=adm.querySelector('.am-ingat');if(ingat)br.before(ingat);
bagi('#kelola',6);bagi('.am-ingat',2);bagi('#tbl',8);
const sedia=adm.querySelector('#sedia');if(sedia){const cek=()=>sedia.querySelectorAll('table:not([data-bagi])').forEach(t=>{t.dataset.bagi=1;bagi(t,5)});new MutationObserver(cek).observe(sedia,{childList:true,subtree:true});cek()}
})();
