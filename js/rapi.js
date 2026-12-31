/* Sidebar, banner, dan pembagian halaman untuk data panjang */
(()=>{const adm=document.getElementById('admin');if(!adm)return;
const el=(t,c,x)=>{const e=document.createElement(t);if(c)e.className=c;if(x)e.textContent=x;return e};
const sisi=adm.querySelector('aside'),tab=t=>sisi.querySelector(`[data-t=${t}]`);
for(const[p,j,k]of[['dash','Selamat Datang,\nAdmin Rental','Kelola pesanan dan pengaturan website dengan mudah.'],['lap','Laporan','Lihat laporan lengkap penyewaan kendaraan.']]){const b=el('div','ban');b.append(el('h2','',j),el('p','',k));adm.querySelector(`[data-p=${p}]`)?.prepend(b)}
const atas=adm.querySelector('.am-atas');
if(atas){const m=el('button','am-menu','☰');m.type='button';m.setAttribute('aria-label','Buka atau tutup menu');m.onclick=()=>adm.classList.toggle('ciut');atas.prepend(m)}
const pdf=[...adm.querySelectorAll('.lp-aksi button')].find(b=>b.textContent=='Lihat PDF');if(pdf)pdf.textContent='Export PDF';
for(const p of['dash','lap'])for(const e of adm.querySelectorAll(`[data-p=${p}] *`))if(!e.closest('.ban')&&/^(Selamat Datang,|Ringkasan pesanan dan omset\.|Lihat laporan lengkap penyewaan kendaraan\.?)$/.test(e.textContent.trim())){let w=e;while(w.parentElement.dataset.p!=p)w=w.parentElement;w.classList.add('lama')}
const ingat=adm.querySelector('.am-ingat');if(ingat)adm.querySelector('[data-p=dash]').append(ingat);
const PER=8,posisi={};
function bagi(){const dipakai=new Set(),sembunyi=new Set();
  for(const p of['order','arm','lap']){const hal=adm.querySelector(`[data-p=${p}]`);if(!hal)continue;let n=0;
    for(const w of[hal,...hal.querySelectorAll('div,tbody,ul')]){
      if(w.closest('.lp-donat,.lp-kartu4,.hlm'))continue;
      const isi=[...w.children].filter(c=>!c.hidden&&(w.tagName=='TBODY'?c.querySelector('td'):c.matches('.c')&&w.tagName!='UL'));
      if(isi.length<=PER)continue;
      const kunci=p+n++,maks=Math.ceil(isi.length/PER),h=Math.min(posisi[kunci]||1,maks);posisi[kunci]=h;
      isi.forEach((c,i)=>{if(Math.floor(i/PER)!=h-1)sembunyi.add(c)});
      const induk=w.tagName=='TBODY'?w.closest('.lp-tabel')||w.closest('table'):w,tanda=`${kunci} ${h} ${maks} ${isi.length}`;
      let nav=induk.nextElementSibling;
      if(!nav?.matches('.hlm')){nav=el('nav','hlm');nav.setAttribute('aria-label','Halaman');induk.after(nav)}
      dipakai.add(nav);if(nav.dataset.tanda==tanda)continue;nav.dataset.tanda=tanda;
      const tombol=(t,ke)=>{const b=el('button','',t);b.type='button';b.disabled=ke<1||ke>maks;b.onclick=()=>{posisi[kunci]=ke;bagi()};return b};
      nav.replaceChildren(el('span','',`Halaman ${h} dari ${maks} (${isi.length} data)`),tombol('‹',h-1),tombol('›',h+1))}}
  adm.querySelectorAll('.hlm').forEach(x=>{if(!dipakai.has(x))x.remove()});
  adm.querySelectorAll('.hlm-x').forEach(x=>{if(!sembunyi.has(x))x.classList.remove('hlm-x')});
  sembunyi.forEach(x=>{if(!x.classList.contains('hlm-x'))x.classList.add('hlm-x')})}
let t;const pantau=new MutationObserver(()=>{clearTimeout(t);t=setTimeout(bagi,60)}),amati=()=>pantau.observe(adm,{childList:true,subtree:true,attributes:true,attributeFilter:['hidden']});
amati();bagi()})();
