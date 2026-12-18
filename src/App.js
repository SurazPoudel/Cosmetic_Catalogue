import React, { useEffect, useMemo, useState } from 'react';
import './App.css';

const WA = 'https://wa.me/im.suraj.np?text=';
const img = (f) => `/Products/assets/${f}`;
const PRODUCTS = [
  {id:1,name:'Magic Color Perfect Radiance Foundation',cat:'Makeup',price:480,image:'perfectrediancefoundation.jpg',desc:'Radiant full-coverage foundation for a smooth, luminous finish that lasts all day.',tag:'Bestseller',best:1},
  {id:2,name:'MAC Foundation',cat:'Makeup',price:700,image:'macfoundation.jpg',desc:'Professional matte foundation with buildable coverage and a natural skin-like finish.',tag:'Premium'},
  {id:3,name:'Huda Beauty Concealer',cat:'Makeup',price:285,image:'hudabeautyconcealer.jpg',desc:'High-coverage concealer that brightens under-eyes and covers imperfections.',tag:''},
  {id:4,name:'Matte Compact Powder',cat:'Makeup',price:820,image:'mattecompactpowder.jpg',desc:'Oil-control compact powder for a soft matte look, perfect for touch-ups.',tag:''},
  {id:5,name:'Kiss Beauty Skin Powder',cat:'Makeup',price:820,image:'kissbeautyskinpowder.jpg',desc:'Finely milled setting powder that blurs pores and sets makeup beautifully.',tag:''},
  {id:6,name:'Lakmé 9to5 Matte Liquid Lipstick',cat:'Makeup',price:440,image:'n2.jpg',desc:'Weightless matte lipstick with rich colour payoff and comfortable wear.',tag:'Bestseller',best:1},
  {id:7,name:'Huda Color Matte Lipstick',cat:'Makeup',price:120,image:'n8.jpg',desc:'Bold matte lip colour with smooth glide and long-lasting pigment.',tag:''},
  {id:8,name:'Matte Charm Lipstick',cat:'Makeup',price:240,image:'s1.jpg',desc:'Elegant matte lipstick in a flattering everyday shade.',tag:''},
  {id:9,name:'Lakmé Matte Lipstick',cat:'Makeup',price:240,image:'s2.jpg',desc:'Classic matte lipstick with a creamy, non-drying formula.',tag:''},
  {id:10,name:'Himalaya Lip Balm',cat:'Skincare',price:65,image:'lip.jpg',desc:'Moisturises and protects dry lips with natural ingredients for lasting softness.',tag:'Everyday essential',best:1},
  {id:11,name:'Neem Face Wash',cat:'Skincare',price:390,image:'n7.jpg',desc:'Gentle neem cleanser that purifies skin and helps control breakouts.',tag:''},
  {id:12,name:'Green Tea Skincare',cat:'Skincare',price:285,image:'greentea.jpg',desc:'Antioxidant green-tea care to refresh, soothe and revive tired skin.',tag:''},
  {id:13,name:'Gentle Cleansing Wipes',cat:'Skincare',price:160,image:'wipes.jpg',desc:'Soft cleansing wipes to remove makeup and refresh skin on the go.',tag:''},
  {id:14,name:'Dove Recovery Mask',cat:'Haircare',price:1440,image:'a1.jpg',desc:'Intensive recovery hair mask that repairs damage and restores shine.',tag:'Premium',best:1},
  {id:15,name:'Dove Conditioner',cat:'Haircare',price:1600,image:'a2.jpg',desc:'Nourishing conditioner for silky, manageable hair after every wash.',tag:''},
  {id:16,name:'Parachute Coconut Oil',cat:'Haircare',price:240,image:'parachuteoil.jpeg',desc:'Pure coconut oil for deep hair nourishment, softness and healthy shine.',tag:'Everyday essential'},
  {id:17,name:'Bajaj Coconut Oil',cat:'Haircare',price:160,image:'n1.jpg',desc:'Light coconut hair oil that strengthens roots and reduces dryness.',tag:''},
  {id:18,name:'Fogg Body Perfume',cat:'Fragrance',price:408,image:'fogg.jpeg',desc:'Long-lasting body perfume with a fresh, confident fragrance.',tag:'Bestseller',best:1},
  {id:19,name:'LAFZ Caffeine Soap',cat:'Bath & Body',price:240,image:'a9.jpg',desc:'Energising caffeine soap that cleanses and awakens the skin.',tag:''},
  {id:20,name:'Matrix Opti.Care Smooth Straight',cat:'Haircare',price:null,image:'a10.jpg',desc:'Smoothing care for straight, frizz-free hair with a salon-like finish.',tag:'New arrival',fresh:1},
  {id:21,name:'Dove Amplified Shampoo',cat:'Haircare',price:null,image:'a3.jpg',desc:'Gentle volumising shampoo that cleanses while keeping hair soft and full.',tag:'New arrival',fresh:1},
  {id:22,name:'Dove Amplified Hair Care',cat:'Haircare',price:null,image:'a4.jpg',desc:'Lightweight daily hair care for a fresh scalp and manageable hair.',tag:'',fresh:1},
  {id:23,name:'RC Berries Weekend Perfume',cat:'Fragrance',price:null,image:'a5.jpg',desc:'Sweet berry and pink-blossom fragrance, extra long lasting.',tag:'New arrival',fresh:1},
  {id:24,name:'Alainne Cucumber Facewash Gel',cat:'Skincare',price:null,image:'a6.jpg',desc:'Cooling cucumber facewash gel for dry skin, fresh and gentle.',tag:'New arrival',fresh:1},
  {id:25,name:'Alainne Lemon Facewash Gel',cat:'Skincare',price:null,image:'a7.jpg',desc:'Brightening lemon facewash gel that refreshes dull, tired skin.',tag:'',fresh:1},
  {id:26,name:'Gulabari Rose Soap',cat:'Bath & Body',price:null,image:'a8.jpg',desc:'Rose-scented bathing soap for soft, fragrant, refreshed skin.',tag:'',fresh:1},
  {id:27,name:'Huda Beauty Lipstick Collection',cat:'Makeup',price:null,image:'n10.jpg',desc:'A shade for every mood, rich matte colour in a collectible set.',tag:'New arrival',fresh:1},
  {id:28,name:'Face Tech Matte Liquid Lipstick',cat:'Makeup',price:null,image:'n3.jpg',desc:'Intense matte liquid lipstick with smooth, even colour.',tag:'',fresh:1},
  {id:29,name:'Classic Nail Polish',cat:'Makeup',price:null,image:'n4.jpg',desc:'Glossy nail colour for a neat, polished everyday manicure.',tag:'',fresh:1},
  {id:30,name:'Romantic May Lipstick',cat:'Makeup',price:null,image:'n5.jpg',desc:'Romantic matte shades with comfortable, long-wearing colour.',tag:'',fresh:1},
  {id:31,name:'T.A.C Tinted Red Lip Balm',cat:'Skincare',price:null,image:'n6.jpg',desc:'Cherry and rosehip tinted balm with SPF 20 for dark, dry lips.',tag:'New arrival',fresh:1},
  {id:32,name:'Huda Beauty Matte Lipstick',cat:'Makeup',price:null,image:'n9.jpg',desc:'Velvet matte lipstick in warm, flattering everyday tones.',tag:'',fresh:1},
  {id:33,name:'T.A.C Cocoa Lip Balm',cat:'Skincare',price:null,image:'s5.jpg',desc:'Nourishing cocoa and vitamin lip balm for dry, dull lips.',tag:'',fresh:1},
];
const CATS = ['All','Makeup','Skincare','Haircare','Fragrance','Bath & Body'];
const HERO = 'https://images.unsplash.com/photo-1596462502278-27bfdc403348?w=1600&auto=format&fit=crop';
const BRANDS = ['Lakmé','Huda Beauty','Dove','Himalaya','Parachute','Fogg','Matrix','T.A.C','Kiss Beauty','MAC'];
const priceLabel = (p)=> p.price ? `Rs. ${p.price.toLocaleString()}` : 'Ask price';

export default function App(){
  const [cat,setCat]=useState('All'); const [q,setQ]=useState(''); const [sort,setSort]=useState('featured'); const [sel,setSel]=useState(null); const [news,setNews]=useState(''); const [joined,setJoined]=useState(false);
  useEffect(()=>{const els=document.querySelectorAll('.reveal');const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting)e.target.classList.add('in')}),{threshold:.12});els.forEach(el=>io.observe(el));return ()=>io.disconnect();},[]);
  const list=useMemo(()=>{let l=PRODUCTS.filter(p=>(cat==='All'||p.cat===cat)&&(p.name+' '+p.cat+' '+p.desc).toLowerCase().includes(q.toLowerCase()));
    if(sort==='low')l=[...l].sort((a,b)=>(a.price||99999)-(b.price||99999)); if(sort==='high')l=[...l].sort((a,b)=>(b.price||0)-(a.price||0)); return l;},[cat,q,sort]);
  const enquire=(p)=>`${WA}${encodeURIComponent(`Namaste Hamro Sringar, I am interested in ${p.name}${p.price?` (Rs. ${p.price})`:''}. Is it available?`)}`;
  const card=(p)=>(
    <article className="card" key={p.id}>
      <button className="card-img" onClick={()=>setSel(p)} aria-label={`View ${p.name}`}>
        <img src={img(p.image)} alt={p.name} loading="lazy"/>{p.tag&&<span className="tag">{p.tag}</span>}<span className="quick">Quick view</span></button>
      <div className="card-body"><small>{p.cat}</small><h3>{p.name}</h3><p>{p.desc}</p>
        <div className="row"><strong>{priceLabel(p)}</strong>
        <a className="enquire" href={enquire(p)} target="_blank" rel="noreferrer">Enquire →</a></div></div>
    </article>);
  return (<div>
    <div className="offer">✦ Festive offer: enquire on WhatsApp for combo deals &amp; shade availability ✦ <a href={`${WA}${encodeURIComponent('Namaste Hamro Sringar, please share today’s offers.')}`} target="_blank" rel="noreferrer">Ask today’s offers →</a></div>
    <header className="nav"><a className="logo" href="#top">Hamro Sringar<span>हाम्रो श्रृङ्गार · BEAUTY CATALOGUE</span></a>
      <nav><a href="#shop">Shop</a><a href="#bestsellers">Bestsellers</a><a href="#new">New Arrivals</a><a href="#tips">Beauty Tips</a><a href="#faq">FAQ</a></nav>
      <a className="nav-cta" href={`${WA}${encodeURIComponent('Namaste Hamro Sringar, I would like to enquire about your products.')}`} target="_blank" rel="noreferrer">WhatsApp Enquiry</a></header>

    <section className="hero" id="top" style={{backgroundImage:`linear-gradient(90deg,rgba(58,18,36,.92),rgba(58,18,36,.38)),url(${HERO})`}}>
      <div className="hero-in"><p className="eyebrow">हाम्रो श्रृङ्गार · Nepal</p>
      <h1>Your beauty,<br/><em>our sringar.</em></h1>
      <p className="hero-sub">Makeup, skincare, haircare and fragrance from brands you love, with real photos, clear prices and one-tap WhatsApp enquiry. Scan, browse, glow.</p>
      <div className="hero-btns"><a className="btn gold" href="#shop">Browse Collection</a><a className="btn ghost" href="#new">New Arrivals</a></div>
      <div className="stats"><div><strong>{PRODUCTS.length}+</strong><span>Products</span></div><div><strong>5</strong><span>Categories</span></div><div><strong>10+</strong><span>Loved brands</span></div><div><strong>1-tap</strong><span>WhatsApp enquiry</span></div></div>
      </div></section>

    <section className="brands reveal"><span>Loved brands</span><div>{BRANDS.map(b=><b key={b}>{b}</b>)}</div></section>

    <section className="cats reveal" id="categories"><p className="eyebrow dark">Shop by category</p><h2>Find your ritual</h2>
      <div className="cat-grid">{CATS.slice(1).map(c=>{const p=PRODUCTS.find(x=>x.cat===c);return(
        <button key={c} className="cat-card" onClick={()=>{setCat(c);document.getElementById('shop').scrollIntoView({behavior:'smooth'});}}>
          <img src={img(p.image)} alt={c}/><span>{c}</span><small>{PRODUCTS.filter(x=>x.cat===c).length} products</small></button>);})}
      </div></section>

    <section className="strip reveal" id="bestsellers"><p className="eyebrow dark">Customer favourites</p><h2>Bestsellers</h2>
      <div className="grid">{PRODUCTS.filter(p=>p.best).map(card)}</div></section>

    <main className="shop reveal" id="shop"><p className="eyebrow dark">The Collection</p><h2>Shop bestsellers &amp; essentials</h2>
      <div className="toolbar">
        <input aria-label="Search products" placeholder="Search lipstick, shampoo, perfume…" value={q} onChange={e=>setQ(e.target.value)}/>
        <select aria-label="Sort products" value={sort} onChange={e=>setSort(e.target.value)}>
          <option value="featured">Featured</option><option value="low">Price: Low to High</option><option value="high">Price: High to Low</option></select>
      </div>
      <div className="pills">{CATS.map(c=><button key={c} className={cat===c?'pill on':'pill'} onClick={()=>setCat(c)}>{c}</button>)}</div>
      {list.length===0?<p className="empty">No products match your search. Try another keyword or category.</p>:
      <div className="grid">{list.map(card)}</div>}
    </main>

    <section className="strip tint reveal" id="new"><p className="eyebrow dark">Just landed</p><h2>New arrivals</h2>
      <div className="grid">{PRODUCTS.filter(p=>p.fresh).slice(0,8).map(card)}</div></section>

    <section className="promises reveal"><p className="eyebrow dark">The Hamro Sringar promise</p><h2>Simple, honest, helpful</h2>
      <div className="promise-grid">
        <div><span>◈</span><h3>Real photos</h3><p>What you see is what you enquire about, no stock-photo surprises.</p></div>
        <div><span>✦</span><h3>Clear prices</h3><p>Transparent NPR pricing where listed, ask-price items answered on WhatsApp.</p></div>
        <div><span>◎</span><h3>Shade help</h3><p>Not sure about a shade or skin type? Ask us before you buy.</p></div>
        <div><span>♡</span><h3>Easy enquiry</h3><p>One tap opens WhatsApp with the product already written for you.</p></div>
      </div></section>

    <section className="tips reveal" id="tips"><p className="eyebrow dark">Beauty tips</p><h2>Glow, the easy way</h2>
      <div className="tip-grid">
        <article><small>Makeup</small><h3>Foundation that looks like skin</h3><p>Moisturise first, apply thin layers, and set only the T-zone with compact powder for a natural finish.</p></article>
        <article><small>Skincare</small><h3>Cleanse gently, twice a day</h3><p>Use a mild facewash morning and night. Neem suits oily skin, cucumber and lemon gels refresh dry, dull skin.</p></article>
        <article><small>Haircare</small><h3>Oil, wash, condition</h3><p>Warm coconut oil before washing, shampoo the scalp, condition the lengths. A weekly mask restores shine.</p></article>
        <article><small>Fragrance</small><h3>Make perfume last</h3><p>Apply on pulse points after moisturising, and do not rub your wrists together.</p></article>
      </div></section>

    <section className="about reveal" id="about"><div><p className="eyebrow">Why Hamro Sringar</p><h2>A catalogue clients can trust</h2>
      <p>Clear prices, real product photos and instant WhatsApp enquiry. No confusing checkout, no hidden costs. Ask about availability, shades and delivery in seconds.</p>
      <a className="btn gold" href={`${WA}${encodeURIComponent('Namaste Hamro Sringar, I need help choosing a product.')}`} target="_blank" rel="noreferrer">Chat with us</a></div>
      <ul><li>✓ Real product photography</li><li>✓ Transparent NPR pricing</li><li>✓ One-tap WhatsApp enquiry</li><li>✓ Makeup, skincare, haircare &amp; fragrance</li><li>✓ Scan the QR on our card, shop anytime</li></ul></section>

    <section className="faq reveal" id="faq"><p className="eyebrow dark">Questions</p><h2>FAQ</h2>
      <details><summary>How do I order?</summary><p>Tap Enquire on any product. WhatsApp opens with the product name ready, just press send. We confirm availability, price and delivery.</p></details>
      <details><summary>Why do some products say “Ask price”?</summary><p>New arrivals are priced on enquiry while stock is updated. Message us and we reply with the current price.</p></details>
      <details><summary>Can you help me choose a shade?</summary><p>Yes. Tell us your skin tone and occasion on WhatsApp and we will suggest suitable shades.</p></details>
      <details><summary>Do you deliver?</summary><p>Ask on WhatsApp with your location and we will confirm delivery options and charges.</p></details>
    </section>

    <section className="newsletter reveal"><h2>Beauty offers, first</h2><p>Join the list for new arrivals and festive offers.</p>
      {joined?<p className="joined">Dhanyabad! We will share offers on WhatsApp.</p>:
      <form onSubmit={e=>{e.preventDefault();setJoined(true);window.open(`${WA}${encodeURIComponent(`Namaste Hamro Sringar, please add me to offers. My number/email: ${news}`)}`,'_blank');}}>
        <input required placeholder="Your WhatsApp number or email" value={news} onChange={e=>setNews(e.target.value)} aria-label="WhatsApp number or email"/>
        <button className="btn gold" type="submit">Join Offers</button></form>}</section>

    <footer><div className="logo">Hamro Sringar<span>हाम्रो श्रृङ्गार · BEAUTY CATALOGUE</span></div>
      <p>Makeup · Skincare · Haircare · Fragrance · Nepal</p>
      <p><a href={`${WA}${encodeURIComponent('Namaste Hamro Sringar!')}`} target="_blank" rel="noreferrer">WhatsApp us</a> · <a href="#shop">Shop</a> · <a href="#faq">FAQ</a></p>
      <p>Designed &amp; developed by <a href="https://surajpoudel.com.np" target="_blank" rel="noreferrer">Suraj Poudel</a></p></footer>

    <a className="float-wa" href={`${WA}${encodeURIComponent('Namaste Hamro Sringar, I would like to enquire.')}`} target="_blank" rel="noreferrer" aria-label="Chat on WhatsApp">WhatsApp</a>

    {sel&&<div className="overlay" onClick={()=>setSel(null)}><div className="modal" onClick={e=>e.stopPropagation()} role="dialog" aria-modal="true" aria-label={sel.name}>
      <button className="close" onClick={()=>setSel(null)} aria-label="Close">×</button>
      <img src={img(sel.image)} alt={sel.name}/>
      <div className="modal-body"><small>{sel.cat}{sel.tag?` · ${sel.tag}`:''}</small><h3>{sel.name}</h3><p>{sel.desc}</p>
      <strong className="price">{priceLabel(sel)}</strong>
      <a className="btn gold full" href={enquire(sel)} target="_blank" rel="noreferrer">Enquire on WhatsApp</a>
      <p className="note">Ask about availability, shades and delivery. Reply usually within a day.</p></div></div></div>}
  </div>);
}
