import React, { useMemo, useState } from 'react';
import './App.css';

const WA = 'https://wa.me/im.suraj.np?text=';
const img = (f) => `/Products/assets/${f}`;
const PRODUCTS = [
  {id:1,name:'Magic Color Perfect Radiance Foundation',cat:'Makeup',price:480,image:'perfectrediancefoundation.jpg',desc:'Radiant full-coverage foundation for a smooth, luminous finish that lasts all day.',tag:'Bestseller'},
  {id:2,name:'MAC Foundation',cat:'Makeup',price:700,image:'macfoundation.jpg',desc:'Professional matte foundation with buildable coverage and a natural skin-like finish.',tag:'Premium'},
  {id:3,name:'Huda Beauty Concealer',cat:'Makeup',price:285,image:'hudabeautyconcealer.jpg',desc:'High-coverage concealer that brightens under-eyes and covers imperfections.',tag:''},
  {id:4,name:'Matte Compact Powder',cat:'Makeup',price:820,image:'mattecompactpowder.jpg',desc:'Oil-control compact powder for a soft matte look, perfect for touch-ups.',tag:''},
  {id:5,name:'Kiss Beauty Skin Powder',cat:'Makeup',price:820,image:'kissbeautyskinpowder.jpg',desc:'Finely milled setting powder that blurs pores and sets makeup beautifully.',tag:''},
  {id:6,name:'Lakmé 9to5 Matte Liquid Lipstick',cat:'Makeup',price:440,image:'n2.jpg',desc:'Weightless matte lipstick with rich colour payoff and comfortable wear.',tag:'Bestseller'},
  {id:7,name:'Huda Color Matte Lipstick',cat:'Makeup',price:120,image:'n8.jpg',desc:'Bold matte lip colour with smooth glide and long-lasting pigment.',tag:''},
  {id:8,name:'Matte Charm Lipstick',cat:'Makeup',price:240,image:'s1.jpg',desc:'Elegant matte lipstick in a flattering everyday shade.',tag:''},
  {id:9,name:'Lakmé Matte Lipstick',cat:'Makeup',price:240,image:'s2.jpg',desc:'Classic matte lipstick with a creamy, non-drying formula.',tag:''},
  {id:10,name:'Himalaya Lip Balm',cat:'Skincare',price:65,image:'lip.jpg',desc:'Moisturises and protects dry lips with natural ingredients for lasting softness.',tag:'Everyday essential'},
  {id:11,name:'Neem Face Wash',cat:'Skincare',price:390,image:'n7.jpg',desc:'Gentle neem cleanser that purifies skin and helps control breakouts.',tag:''},
  {id:12,name:'Green Tea Skincare',cat:'Skincare',price:285,image:'greentea.jpg',desc:'Antioxidant green-tea care to refresh, soothe and revive tired skin.',tag:''},
  {id:13,name:'Gentle Cleansing Wipes',cat:'Skincare',price:160,image:'wipes.jpg',desc:'Soft cleansing wipes to remove makeup and refresh skin on the go.',tag:''},
  {id:14,name:'Dove Recovery Mask',cat:'Haircare',price:1440,image:'a1.jpg',desc:'Intensive recovery hair mask that repairs damage and restores shine.',tag:'Premium'},
  {id:15,name:'Dove Conditioner',cat:'Haircare',price:1600,image:'a2.jpg',desc:'Nourishing conditioner for silky, manageable hair after every wash.',tag:''},
  {id:16,name:'Parachute Coconut Oil',cat:'Haircare',price:240,image:'parachuteoil.jpeg',desc:'Pure coconut oil for deep hair nourishment, softness and healthy shine.',tag:'Everyday essential'},
  {id:17,name:'Bajaj Coconut Oil',cat:'Haircare',price:160,image:'n1.jpg',desc:'Light coconut hair oil that strengthens roots and reduces dryness.',tag:''},
  {id:18,name:'Fogg Body Perfume',cat:'Fragrance',price:408,image:'fogg.jpeg',desc:'Long-lasting body perfume with a fresh, confident fragrance.',tag:'Bestseller'},
  {id:19,name:'LAFZ Caffeine Soap',cat:'Bath & Body',price:240,image:'a9.jpg',desc:'Energising caffeine soap that cleanses and awakens the skin.',tag:''},
];
const CATS = ['All','Makeup','Skincare','Haircare','Fragrance','Bath & Body'];
const HERO = 'https://images.unsplash.com/photo-1596462502278-27bfdc403348?w=1600&auto=format&fit=crop';

export default function App(){
  const [cat,setCat]=useState('All'); const [q,setQ]=useState(''); const [sort,setSort]=useState('featured'); const [sel,setSel]=useState(null);
  const list=useMemo(()=>{let l=PRODUCTS.filter(p=>(cat==='All'||p.cat===cat)&&(p.name+' '+p.cat).toLowerCase().includes(q.toLowerCase()));
    if(sort==='low')l=[...l].sort((a,b)=>a.price-b.price); if(sort==='high')l=[...l].sort((a,b)=>b.price-a.price); return l;},[cat,q,sort]);
  const enquire=(p)=>`${WA}${encodeURIComponent(`Hi, I am interested in ${p.name} (Rs. ${p.price}) from the Lumière Beauty Catalogue. Is it available?`)}`;
  return (<div>
    <header className="nav"><a className="logo" href="#top">Lumière<span>BEAUTY CATALOGUE</span></a>
      <nav><a href="#shop">Shop</a><a href="#categories">Categories</a><a href="#about">About</a></nav>
      <a className="nav-cta" href={`${WA}${encodeURIComponent('Hi, I would like to enquire about products in the Lumière Beauty Catalogue.')}`} target="_blank" rel="noreferrer">WhatsApp Enquiry</a></header>

    <section className="hero" id="top" style={{backgroundImage:`linear-gradient(90deg,rgba(43,26,34,.88),rgba(43,26,34,.35)),url(${HERO})`}}>
      <div className="hero-in"><p className="eyebrow">Premium Beauty · Nepal</p>
      <h1>Beauty, curated<br/><em>beautifully.</em></h1>
      <p className="hero-sub">Makeup, skincare, haircare and fragrance from loved brands. Browse the collection and enquire in one tap on WhatsApp.</p>
      <div className="hero-btns"><a className="btn gold" href="#shop">Browse Collection</a><a className="btn ghost" href="#categories">Explore Categories</a></div>
      <div className="stats"><div><strong>{PRODUCTS.length}+</strong><span>Products</span></div><div><strong>5</strong><span>Categories</span></div><div><strong>1-tap</strong><span>WhatsApp enquiry</span></div></div>
      </div></section>

    <section className="cats" id="categories"><p className="eyebrow dark">Shop by category</p><h2>Find your ritual</h2>
      <div className="cat-grid">{CATS.slice(1).map(c=>{const p=PRODUCTS.find(x=>x.cat===c);return(
        <button key={c} className="cat-card" onClick={()=>{setCat(c);document.getElementById('shop').scrollIntoView({behavior:'smooth'});}}>
          <img src={img(p.image)} alt={c}/><span>{c}</span><small>{PRODUCTS.filter(x=>x.cat===c).length} products</small></button>);})}
      </div></section>

    <main className="shop" id="shop"><p className="eyebrow dark">The Collection</p><h2>Shop bestsellers & essentials</h2>
      <div className="toolbar">
        <input aria-label="Search products" placeholder="Search lipstick, serum, perfume…" value={q} onChange={e=>setQ(e.target.value)}/>
        <select aria-label="Sort products" value={sort} onChange={e=>setSort(e.target.value)}>
          <option value="featured">Featured</option><option value="low">Price: Low to High</option><option value="high">Price: High to Low</option></select>
      </div>
      <div className="pills">{CATS.map(c=><button key={c} className={cat===c?'pill on':'pill'} onClick={()=>setCat(c)}>{c}</button>)}</div>
      {list.length===0?<p className="empty">No products match your search. Try another keyword or category.</p>:
      <div className="grid">{list.map(p=>(
        <article className="card" key={p.id}>
          <button className="card-img" onClick={()=>setSel(p)} aria-label={`View ${p.name}`}>
            <img src={img(p.image)} alt={p.name} loading="lazy"/>{p.tag&&<span className="tag">{p.tag}</span>}</button>
          <div className="card-body"><small>{p.cat}</small><h3>{p.name}</h3><p>{p.desc}</p>
            <div className="row"><strong>Rs. {p.price.toLocaleString()}</strong>
            <a className="enquire" href={enquire(p)} target="_blank" rel="noreferrer">Enquire →</a></div></div>
        </article>))}</div>}
    </main>

    <section className="about" id="about"><div><p className="eyebrow">Why Lumière</p><h2>A catalogue clients can trust</h2>
      <p>Clear prices, real product photos and instant WhatsApp enquiry. No confusing checkout, no hidden costs. Ask about availability, shades and delivery in seconds.</p></div>
      <ul><li>✓ Real product photography</li><li>✓ Transparent NPR pricing</li><li>✓ One-tap WhatsApp enquiry</li><li>✓ Makeup, skincare, haircare & fragrance</li></ul></section>

    <footer><div className="logo">Lumière<span>BEAUTY CATALOGUE</span></div>
      <p>Premium beauty catalogue · Nepal</p>
      <p>Designed & developed by <a href="https://surajpoudel.com.np" target="_blank" rel="noreferrer">Suraj Poudel</a></p></footer>

    {sel&&<div className="overlay" onClick={()=>setSel(null)}><div className="modal" onClick={e=>e.stopPropagation()} role="dialog" aria-modal="true" aria-label={sel.name}>
      <button className="close" onClick={()=>setSel(null)} aria-label="Close">×</button>
      <img src={img(sel.image)} alt={sel.name}/>
      <div className="modal-body"><small>{sel.cat}{sel.tag?` · ${sel.tag}`:''}</small><h3>{sel.name}</h3><p>{sel.desc}</p>
      <strong className="price">Rs. {sel.price.toLocaleString()}</strong>
      <a className="btn gold full" href={enquire(sel)} target="_blank" rel="noreferrer">Enquire on WhatsApp</a>
      <p className="note">Ask about availability, shades and delivery. Reply usually within a day.</p></div></div></div>}
  </div>);
}
