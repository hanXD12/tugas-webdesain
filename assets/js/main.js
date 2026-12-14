// RuangBaca - HTML5, CSS3, dan JavaScript murni (tanpa PHP/database).
const $ = (s) => document.querySelector(s);
const money = n => 'Rp ' + Number(n).toLocaleString('id-ID');
const esc = s => String(s).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const books = window.BOOKS || [];
const getWishlist = () => JSON.parse(localStorage.getItem('ruangbacaWishlist') || '[]');
const setWishlist = ids => { localStorage.setItem('ruangbacaWishlist', JSON.stringify(ids)); updateCount(); };
function updateCount(){ const el=$('#wishlistCount'); if(el) el.textContent=getWishlist().length; }
function card(b){return `<article class="book-card"><a class="cover cover-${b.color}" href="detail.html?id=${b.id}" aria-label="Lihat ${esc(b.title)}"><span>${esc(b.category)}</span><strong>${esc(b.cover)}</strong><small>RUANGBACA • PILIHAN</small></a><div class="book-info"><div class="rating"><span>★★★★★</span> ${b.rating.toFixed(1)}</div><h3><a href="detail.html?id=${b.id}">${esc(b.title)}</a></h3><p>${esc(b.author)}</p><div class="book-bottom"><strong>${b.price===0?"Gratis":money(b.price)}</strong><a href="detail.html?id=${b.id}" aria-label="Detail buku">↗</a></div>${b.id===9?`<a class="button button-dark catalog-read-button" href="baca.html?id=9">Baca buku gratis ↗</a>`:""}</div></article>`;}
function init(){
 updateCount(); const year=$('#year'); if(year) year.textContent=new Date().getFullYear();
 const featured=$('#featuredBooks'); if(featured) featured.innerHTML=books.slice(0,4).map((b,i)=>`<article class="trending-card"><a class="trending-cover" href="detail.html?id=${b.id}"><span class="trend-rank"><b>#${i+1}</b> Top Read Yesterday</span><strong>${esc(b.title)}</strong><small>${esc(b.author)} · ${b.reviews} pembaca</small></a></article>`).join('');
 const catalog=$('#catalogBooks');
 if(catalog){
  const params=new URLSearchParams(location.search);
  const searchInput=$('#searchInput'), categorySelect=$('#categorySelect');
  const categories=[...new Set(books.map(b=>b.category))].sort((a,b)=>a.localeCompare(b,'id'));
  if(categorySelect){
   categorySelect.innerHTML='<option value="Semua">Semua kategori</option>'+categories.map(c=>`<option value="${esc(c)}">${esc(c)}</option>`).join('');
  }
  const quickLinks=$('#categoryQuickLinks');
  if(quickLinks){
   quickLinks.innerHTML='<a class="category-chip active" href="katalog.html">Semua kategori</a>'+categories.map(c=>`<a class="category-chip" href="katalog.html?category=${encodeURIComponent(c)}">${esc(c)}</a>`).join('');
  }
  if(params.has('q')) searchInput.value=params.get('q');
  if(params.has('category') && categories.includes(params.get('category'))) categorySelect.value=params.get('category');
  const render=()=>{
   const q=searchInput.value.trim().toLowerCase(), cat=categorySelect.value;
   const freeOnly=params.get('free')==='1';
   const found=books.filter(b=>(!q||(b.title+' '+b.author+' '+b.category).toLowerCase().includes(q))&&(cat==='Semua'||b.category===cat)&&(!freeOnly||Number(b.price)===0));
   const groups=new Map();
   found.forEach(b=>{if(!groups.has(b.category))groups.set(b.category,[]);groups.get(b.category).push(b);});
   catalog.innerHTML=[...groups.entries()].sort((a,b)=>a[0].localeCompare(b[0],'id')).map(([category,items])=>`
    <section class="catalog-category" aria-label="Kategori ${esc(category)}">
      <div class="section-heading catalog-category-heading">
       <h2>${esc(category)}</h2><span>${items.length} buku</span>
      </div>
      <div class="book-grid">${items.map(card).join('')}</div>
    </section>`).join('');
   $('#resultCount').textContent=`${found.length} buku ditemukan dalam ${groups.size} kategori`;
   $('#noBooks').hidden=found.length!==0;
  };
  $('#filterForm').addEventListener('submit',e=>{e.preventDefault();render();});
  $('#resetFilter').addEventListener('click',()=>{searchInput.value='';categorySelect.value='Semua';params.delete('free');history.replaceState(null,'',location.pathname);render();});
  searchInput.addEventListener('input',render); categorySelect.addEventListener('change',render); render();
 }
 // Menu navbar mengarah langsung ke kategori yang sesuai.
 const nav=$('#mainNav');
 if(nav){
  nav.querySelectorAll('a').forEach(a=>{
   const label=a.textContent.trim().toLowerCase();
   const map={'komik':'Komik','bisnis dan ekonomi':'Bisnis dan Ekonomi','pengembangan diri':'Pengembangan Diri','kisah inspiratif':'Kisah Inspiratif'};
   if(map[label]) a.href='katalog.html?category='+encodeURIComponent(map[label]);
   else if(label.includes('ebook gratis')) a.href='katalog.html?free=1';
   else if(label.includes('produk digital')) a.href='katalog.html';
  });
 }
 const detail=$('#detailContent');
 if(detail){
  const id=Number(new URLSearchParams(location.search).get('id')); const b=books.find(x=>x.id===id);
  if(!b){detail.innerHTML='<div class="empty-state"><h1>Buku tidak ditemukan.</h1><a href="katalog.html">Kembali ke katalog</a></div>';}
  else detail.innerHTML=`<a class="back-link" href="katalog.html">← Kembali ke katalog</a><section class="detail-layout"><div class="detail-cover cover-${b.color}"><span>${esc(b.category)}</span><strong>${esc(b.cover)}</strong><small>RUANGBACA • PILIHAN KURATOR</small></div><div class="detail-copy"><span class="eyebrow">${esc(b.category)} / PILIHAN KURATOR</span><h1>${esc(b.title)}</h1><p class="book-author">oleh ${esc(b.author)}</p><div class="rating"><span>★★★★★</span> ${b.rating.toFixed(1)} <small>(${b.reviews} ulasan)</small></div><p class="detail-description">${esc(b.description)}</p><p class="price">${b.price===0?"Gratis":money(b.price)}</p><div class="detail-actions"><a class="button button-dark" href="baca.html?id=${b.id}">${b.id===9?"Baca buku lengkap ↗":"Baca ringkasan buku ↗"}</a><button class="button button-outline" id="saveBook">♡ Simpan ke wishlist</button></div><div class="review-box"><span class="eyebrow">KUTIPAN PEMBACA</span><blockquote>“${esc(b.review)}”</blockquote><small>— Pembaca RuangBaca</small></div></div></section>`;
  const save=$('#saveBook'); if(save) save.addEventListener('click',()=>{const ids=getWishlist();if(!ids.includes(b.id))ids.push(b.id);setWishlist(ids);save.textContent='✓ Tersimpan di wishlist';});
 }
 const wishlist=$('#wishlistBooks');
 if(wishlist){const ids=getWishlist();const saved=books.filter(b=>ids.includes(b.id));wishlist.innerHTML=saved.map(b=>`<article class="book-card"><a class="cover cover-${b.color}" href="detail.html?id=${b.id}"><span>${esc(b.category)}</span><strong>${esc(b.cover)}</strong><small>RUANGBACA</small></a><div class="book-info"><h3><a href="detail.html?id=${b.id}">${esc(b.title)}</a></h3><p>${esc(b.author)}</p><button class="remove-link" data-remove="${b.id}">Hapus dari wishlist ×</button></div></article>`).join('');$('#emptyWishlist').hidden=saved.length!==0;$('#wishlistNotice').hidden=!new URLSearchParams(location.search).has('added');wishlist.addEventListener('click',e=>{const btn=e.target.closest('[data-remove]');if(!btn)return;setWishlist(getWishlist().filter(id=>id!==Number(btn.dataset.remove)));location.reload();});}
 const contact=$('#contactForm');if(contact)contact.addEventListener('submit',e=>{e.preventDefault();$('#contactFeedback').textContent='Terima kasih! Pesan kamu berhasil divalidasi (demo).';contact.reset();});
 const news=$('#newsletterForm');if(news)news.addEventListener('submit',e=>{e.preventDefault();alert('Terima kasih sudah berlangganan (demo).');news.reset();});
 const toggle=$('#themeToggle');if(toggle){if(localStorage.getItem('ruangbacaTheme')==='dark')document.body.classList.add('dark');toggle.addEventListener('click',()=>{document.body.classList.toggle('dark');localStorage.setItem('ruangbacaTheme',document.body.classList.contains('dark')?'dark':'light');});}
 const menu=$('#menuToggle'),mainNav=$('#mainNav');if(menu&&mainNav)menu.addEventListener('click',()=>{const open=mainNav.classList.toggle('open');menu.setAttribute('aria-expanded',String(open));});
 const headerSearch=$('#headerSearch');if(headerSearch)headerSearch.addEventListener('submit',e=>{e.preventDefault();const q=$('#headerSearchInput').value.trim();location.href='katalog.html'+(q?'?q='+encodeURIComponent(q):'');});
}
document.addEventListener('DOMContentLoaded',init);
