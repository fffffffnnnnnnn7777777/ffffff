const products = [
  { sku: 'AA-LALE-MODAL', ar: 'حجاب لاله مودال', tr: 'Lale Modal Şal', price: 65, stock: 24 },
  { sku: 'AA-SAGE-SILK', ar: 'وشاح ساج حرير', tr: 'Sage İpek Şal', price: 88, stock: 9 },
  { sku: 'AA-NOOR-COTTON', ar: 'طرحة نور قطن', tr: 'Noor Pamuk Şal', price: 49, stock: 31 }
];
const sections = ['New Arrivals','Best Sellers','Collections','Shop by Mood','Fabric Guide','Journal','Newsletter'];
const adminLinks = ['products','homepage','appearance','settings/brand','categories','collections','orders','customers','inventory','discounts','reviews','journal','shipping','currencies','seo','translations','navigation','media','ugc','ai','analytics','activity'];
function layout(content){return `<div class="shell"><nav class="nav"><a class="brand" href="/">ASIL ABIK</a><div class="links"><a href="/">Storefront</a><a href="/admin">Admin</a><a href="/collections">Collections</a></div></nav>${content}</div>`}
function store(){return layout(`<section class="hero"><div><p class="muted">Global Premium Modest Fashion</p><h1>أسيل أبيك</h1><p>واجهة SPA جاهزة للنشر عبر Cloudflare Static Assets مع fallback لكل المسارات.</p><a class="btn" href="/collections">اكتشفي المجموعة</a></div></section><section class="grid">${products.map(p=>`<article class="card"><p class="muted">${p.sku}</p><h2>${p.ar}</h2><p class="ltr">${p.tr}</p><strong>$${p.price}</strong><p>Stock: ${p.stock}</p></article>`).join('')}</section>`)}
function admin(){return layout(`<main class="admin"><aside class="side"><h2>Admin Dashboard</h2>${adminLinks.map(l=>`<a href="/admin/${l}">${l}</a>`).join('')}</aside><section class="panel"><h1>ASIL ABIK Control Center</h1><div class="grid"><article class="card"><p>Total sales</p><div class="metric">$202</div></article><article class="card"><p>Products</p><div class="metric">${products.length}</div></article><article class="card"><p>Homepage sections</p><div class="metric">${sections.length}</div></article></div><article class="card"><h2>SPA fallback active</h2><p>إعادة تحميل أي مسار داخلي مثل <span class="ltr">/admin/products</span> ستعود إلى <span class="ltr">index.html</span> عبر Wrangler.</p></article></section></main>`)}
function route(){document.documentElement.dir = location.pathname.startsWith('/tr') ? 'ltr' : 'rtl';document.getElementById('app').innerHTML = location.pathname.startsWith('/admin') ? admin() : store();}
route();
