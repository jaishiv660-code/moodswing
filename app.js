'use strict';
// ---- Products: edit names, prices and colours here ----
const HOODIE = 75, TEE = 35;
// c = the four camo colours (first is the base), rib = cuffs and hem, stage = page accent
const MOODS = [
  {id:'swamp',   name:'Swamp',     c:['#7f8f4e','#48592f','#b9b67c','#222a1b'], rib:'#2b3520', stage:'#c3d64f'},
  {id:'flamingo',name:'Flamingo',  c:['#f08bb0','#d14a80','#f9c9d6','#7c2249'], rib:'#b93a6e', stage:'#ff9cc2'},
  {id:'riptide', name:'Riptide',   c:['#3f7fd0','#1f4795','#9cc7ea','#122450'], rib:'#1b3a7c', stage:'#7fbcff'},
  {id:'brick',   name:'Brick',     c:['#c33a2e','#7d1d1c','#e98a68','#2d1213'], rib:'#6d1a1a', stage:'#ff8268'},
  {id:'grape',   name:'Grape',     c:['#8460c4','#50338b','#c5aeea','#261746'], rib:'#432a78', stage:'#c0a2ff'},
  {id:'concrete',name:'Concrete',  c:['#8e9092','#5a5d61','#c4c5c4','#242629'], rib:'#33363a', stage:'#d2d5d6'},
  {id:'sand',    name:'Sandstorm', c:['#c9a877','#97744a','#e8d6b0','#503a26'], rib:'#7d5f3c', stage:'#f0cf94'},
  {id:'traffic', name:'Traffic',   c:['#f0812a','#b84e13','#f9bd72','#38211a'], rib:'#33211b', stage:'#ffa04a'}
];
const PRODUCTS = [
  ...MOODS.map(m => ({key:m.id+'-zip', type:'hoodie', label:'Full-zip hoodie', price:HOODIE, m})),
  ...['swamp','riptide','brick','concrete'].map(id => ({key:id+'-tee', type:'tee', label:'T-shirt', price:TEE, m:MOODS.find(m => m.id === id)}))
];
const SIZES = ['S','M','L','XL','XXL'];
const STEPS = ['Order received','Packed','With the courier','Out for delivery','Delivered'];

// ---- Camo: an original drifting-streak pattern, generated here so it tiles without seams ----
const TEX = 640;
const camoFields = (() => {
  let s = 90210; const rnd = () => (s = (s * 16807) % 2147483647) / 2147483647;
  const noise = (fx, fy) => { const g = Array.from({length:fx * fy}, rnd), e = t => t * t * (3 - 2 * t);
    return (u, v) => { u = (u % 1 + 1) % 1 * fx; v = (v % 1 + 1) % 1 * fy; const x = u | 0, y = v | 0, a = e(u - x), b = e(v - y), X = (x + 1) % fx, Y = (y + 1) % fy;
      return (g[y*fx+x] * (1-a) + g[y*fx+X] * a) * (1-b) + (g[Y*fx+x] * (1-a) + g[Y*fx+X] * a) * b; }; };
  const warp = noise(4, 4), fine = noise(17, 23);
  return [noise(4, 8), noise(5, 9), noise(5, 11)].map((n, k) => { const f = new Float32Array(TEX * TEX);
    for (let y = 0; y < TEX; y++) for (let x = 0; x < TEX; x++) { const u = x / TEX, v = y / TEX, w = warp(u + k * .31, v) - .5;
      f[y*TEX+x] = n(u + w * .16, v + w * .2) * .84 + fine(u, v + k * .2) * .16; } return f; });
})();
const hex = h => [1,3,5].map(i => parseInt(h.slice(i, i + 2), 16));
function camo(m) {
  const cv = document.createElement('canvas'); cv.width = cv.height = TEX;
  const ctx = cv.getContext('2d'), im = ctx.createImageData(TEX, TEX), [base, ...tops] = m.c.map(hex), cut = [.52, .62, .67];
  for (let i = 0; i < TEX * TEX; i++) { let [r, g, b] = base;
    for (let k = 0; k < 3; k++) { const a = Math.min(1, Math.max(0, (camoFields[k][i] - cut[k]) * 90 + .5)), t = tops[k]; r += (t[0]-r)*a; g += (t[1]-g)*a; b += (t[2]-b)*a; }
    const n = ((i * 7919) % 13) - 6, j = i * 4; im.data[j] = r + n; im.data[j+1] = g + n; im.data[j+2] = b + n; im.data[j+3] = 255; }
  ctx.putImageData(im, 0, 0); return cv.toDataURL('image/png');
}
MOODS.forEach(m => m.tex = camo(m));

// ---- Clothing artwork ----
document.body.insertAdjacentHTML('afterbegin', `<svg width="0" height="0" style="position:absolute" aria-hidden="true"><defs>
  ${MOODS.map(m => `<pattern id="c-${m.id}" width="230" height="230" patternUnits="userSpaceOnUse"><image href="${m.tex}" width="230.5" height="230.5"/></pattern>
    <pattern id="k-${m.id}" width="230" height="230" patternUnits="userSpaceOnUse" patternTransform="translate(70 120) rotate(8)"><image href="${m.tex}" width="230.5" height="230.5"/></pattern>`).join('')}
  <pattern id="rib" width="4" height="8" patternUnits="userSpaceOnUse"><path d="M0 0h1.6v8H0z" fill="#000" opacity=".28"/><path d="M2.2 0h.8v8h-.8z" fill="#fff" opacity=".12"/></pattern>
  <linearGradient id="bodySh"><stop offset="0" stop-opacity=".5"/><stop offset=".16" stop-opacity=".1"/><stop offset=".36" stop-color="#fff" stop-opacity=".13"/><stop offset=".62" stop-color="#fff" stop-opacity=".04"/><stop offset=".86" stop-opacity=".14"/><stop offset="1" stop-opacity=".52"/></linearGradient>
  <linearGradient id="slSh" x1="0" x2="1" y1=".3" y2=".5"><stop offset="0" stop-opacity=".38"/><stop offset=".35" stop-color="#fff" stop-opacity=".14"/><stop offset=".7" stop-opacity=".1"/><stop offset="1" stop-opacity=".55"/></linearGradient>
  <radialGradient id="hoodSh" cx=".5" cy=".3" r=".75"><stop offset=".3" stop-color="#fff" stop-opacity=".12"/><stop offset=".72" stop-opacity=".12"/><stop offset="1" stop-opacity=".55"/></radialGradient>
  <linearGradient id="inSh" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stop-opacity=".88"/><stop offset=".6" stop-opacity=".5"/><stop offset="1" stop-opacity=".25"/></linearGradient>
  <linearGradient id="metal"><stop offset="0" stop-color="#77797c"/><stop offset=".4" stop-color="#f2f3f3"/><stop offset="1" stop-color="#6a6c70"/></linearGradient>
  <filter id="soft" x="-30%" y="-30%" width="160%" height="160%"><feGaussianBlur stdDeviation="4"/></filter>
  <filter id="soft2" x="-30%" y="-30%" width="160%" height="160%"><feGaussianBlur stdDeviation="1.6"/></filter>
  </defs></svg>`);

const folds = (dark, light) => `<g fill="none" stroke-linecap="round" filter="url(#soft)"><path d="${dark}" stroke="#000" stroke-width="7" opacity=".38"/><path d="${light}" stroke="#fff" stroke-width="5" opacity=".22"/></g>`;
const seam = d => `<path d="${d}" fill="none" stroke="#000" stroke-width="1.4" opacity=".6"/><path d="${d}" transform="translate(2.6 1.4)" fill="none" stroke="#fff" stroke-width=".7" stroke-dasharray="3 2" opacity=".4"/>`;
const mirror = s => s + `<g transform="translate(400 0) scale(-1 1)">${s}</g>`;
const word = (y, size, x = 200) => `<text x="${x}" y="${y}" text-anchor="middle" font-family="Dela Gothic One, sans-serif" font-size="${size}" fill="#f5f2e9" stroke="#12130f" stroke-width="${size / 7}" stroke-linejoin="round" paint-order="stroke">Moodswing</text>`;

function garment({type, m}, back = false) {
  const f = `url(#c-${m.id})`, k = `url(#k-${m.id})`, both = (d, sh, fill = f) => `<path d="${d}" fill="${fill}"/><path d="${d}" fill="url(#${sh})"/>`;
  const ribbed = d => `<path d="${d}" fill="${m.rib}"/><path d="${d}" fill="url(#rib)"/><path d="${d}" fill="url(#bodySh)"/>`;
  const open = name => `<svg viewBox="0 0 400 420" role="img" aria-label="${m.name} camo ${name}, ${back ? 'back' : 'front'}">`;
  if (type === 'tee') {
    const sl = 'M128 78C100 88 82 104 68 130L38 186C50 202 76 214 98 216L126 164Z', bd = 'M146 70C166 84 234 84 254 70L286 82 282 190 286 380Q200 390 114 380L118 190 114 82Z';
    return open('t-shirt') + mirror(both(sl, 'slSh', k) + `<path d="M42 180C54 194 80 206 101 208" fill="none" stroke="#000" stroke-width="1.2" stroke-dasharray="3 2" opacity=".5"/>`) + both(bd, 'bodySh')
      + folds('M126 176Q150 190 166 222M276 170Q250 196 240 214M140 372Q160 300 150 262M262 372Q244 330 250 286', 'M134 172Q160 184 178 214M154 372Q174 310 164 270M248 370Q232 332 238 292')
      + mirror(seam('M126 80Q114 122 119 172')) + `<path d="M115 373Q200 383 285 373" fill="none" stroke="#000" stroke-width="1.2" stroke-dasharray="3 2" opacity=".5"/>`
      + (back ? ribbed('M146 70C166 78 234 78 254 70L262 73C238 90 162 90 138 73Z') + word(186, 25)
        : `<path d="M146 70C166 62 234 62 254 70C240 98 160 98 146 70Z" fill="${m.rib}"/><path d="M146 70C166 62 234 62 254 70C240 98 160 98 146 70Z" fill="url(#inSh)"/>` + ribbed('M146 70C160 98 240 98 254 70L263 73C246 113 154 113 137 73Z') + word(172, 16)) + '</svg>';
  }
  const sl = 'M134 94C102 100 82 122 70 168C56 222 44 280 38 326C52 338 82 342 99 337C107 300 118 252 124 206Z';
  const cuff = 'M38 324C52 336 82 340 100 335L95 364C78 369 51 364 41 356Z', bd = 'M130 96Q200 80 270 96L290 200 288 374Q200 382 112 374L110 200Z';
  const base = mirror(both(sl, 'slSh', k) + folds('M66 214Q86 226 106 218M56 270Q78 284 104 268M112 130Q104 168 114 200', 'M64 224Q86 238 108 228M54 282Q78 296 100 282') + ribbed(cuff))
    + both(bd, 'bodySh') + folds('M118 196Q140 210 152 246M282 192Q262 212 252 240M148 120Q140 160 156 196M256 122Q262 156 246 190', 'M126 190Q150 206 162 240M160 122Q152 160 168 194')
    + mirror(seam('M132 98Q114 150 112 206')) + ribbed('M111 368Q200 377 289 368L286 396Q200 404 114 396Z');
  const hood = 'M134 104C114 60 146 17 200 15C254 17 286 60 266 104C252 130 224 148 200 153C176 148 148 130 134 104Z';
  if (back) return open('full-zip hoodie') + base + `<path d="${hood}" transform="translate(0 7)" opacity=".5" filter="url(#soft)"/>` + both(hood, 'hoodSh', k) + folds('M150 112Q200 146 250 112M160 50Q150 80 164 104', 'M158 100Q200 130 242 100') + seam('M200 15V152') + word(240, 25) + '</svg>';
  const hole = 'M161 98C147 64 168 42 200 41C232 42 253 64 239 98C230 120 212 134 200 141C188 134 170 120 161 98Z', pocket = 'M193 270L154 273 130 330 132 372 193 375Z';
  const cord = 'M179 134C172 156 182 176 176 204';
  return open('full-zip hoodie') + base + mirror(`<path d="${pocket}" transform="translate(0 -3)" opacity=".45" filter="url(#soft2)"/>` + both(pocket, 'hoodSh', k) + seam('M193 270L154 273 130 330'))
    + `<path d="M194 140h12v262h-12z" fill="#141512"/><path d="M200 146V400" stroke="url(#metal)" stroke-width="5" stroke-dasharray="1.7 1.3"/><path d="M200 146V400" stroke="#b9bbbd" stroke-width="4.6" stroke-dasharray="1.7 1.3"/>`
    + `<path d="${hood}" transform="translate(0 7)" opacity=".5" filter="url(#soft)"/>` + both(hood, 'hoodSh', k)
    + `<path d="${hole}" fill="${m.rib}"/><path d="${hole}" fill="url(#inSh)"/><path d="M176 112Q200 122 224 112" fill="none" stroke="#000" stroke-width="2" opacity=".4"/><rect x="185" y="99" width="30" height="13" rx="1" fill="#f5f2e9"/><text x="200" y="107.6" text-anchor="middle" font-family="Dela Gothic One, sans-serif" font-size="4.6" fill="#141512">Moodswing</text>`
    + seam('M155 100C140 60 164 35 200 34C236 35 260 60 245 100') + seam('M200 15V34')
    + mirror(`<circle cx="180" cy="133" r="3.6" fill="url(#metal)"/><circle cx="180" cy="133" r="1.6" fill="#141512"/><path d="${cord}" transform="translate(3 3)" fill="none" stroke="#000" stroke-width="5" opacity=".4" filter="url(#soft2)"/><path d="${cord}" fill="none" stroke="#efece2" stroke-width="4.4" stroke-linecap="round"/><path d="${cord}" fill="none" stroke="#a9a69b" stroke-width="4.4" stroke-dasharray="1 2.4" opacity=".6"/><rect x="173.200" y="202" width="5.600" height="15" rx="1.500" fill="url(#metal)"/>`)
    + `<rect x="196.500" y="150" width="7" height="8" rx="1.500" fill="url(#metal)"/><rect x="197.500" y="157" width="5" height="17" rx="2" fill="url(#metal)"/>` + word(232, 8.5, 246) + '</svg>';
}

// ---- State ----
const $ = s => document.querySelector(s);
const load = (k, d) => { try { return JSON.parse(localStorage.getItem(k)) ?? d; } catch { return d; } };
const save = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch {} };
const find = key => PRODUCTS.find(p => p.key === key);
const money = n => '$' + n;
let cart = load('ms-cart', []).filter(l => find(l.key));
let orders = load('ms-orders', {});
if (!orders["MS-10001"]) orders['MS-10001'] = {step:2};
let mood = MOODS[0];
const subtotal = () => cart.reduce((s, l) => s + find(l.key).price * l.qty, 0);

let toastTimer;
function toast(t) { $('#toast').textContent = t; $('#toast').classList.add('on'); clearTimeout(toastTimer); toastTimer = setTimeout(() => $('#toast').classList.remove('on'), 2200); }

// ---- Hero ----
function setMood(m) {
  mood = m;
  document.documentElement.style.setProperty('--stage', m.stage);
  const art = $('#heroArt');
  art.innerHTML = garment({type:'hoodie', m});
  art.classList.remove('pop'); void art.offsetWidth; art.classList.add('pop');
  $('#heroBuy').textContent = `Get the ${m.name} zip-up, ${money(HOODIE)}`;
  document.querySelectorAll('#swatches button').forEach(b => b.setAttribute('aria-pressed', b.dataset.m === m.id));
}
$('#swatches').innerHTML = MOODS.map(m => `<button type="button" data-m="${m.id}" style="background-image:url(${m.tex})" aria-label="${m.name}" title="${m.name}"></button>`).join('');
$('#swatches').onclick = e => { const b = e.target.closest('button'); if (b) setMood(MOODS.find(m => m.id === b.dataset.m)); };
$('#heroBuy').onclick = () => openProduct(mood.id + "-zip");

// ---- Shop ----
function renderGrid(filter) {
  $('#grid').innerHTML = PRODUCTS.filter(p => filter === 'all' || p.type === filter).map(p =>
    `<button type="button" class="card" data-key="${p.key}"><span class="pic">${garment(p)}</span>
     <span class="info"><span>${p.m.name}<small>${p.label}</small></span><span>${money(p.price)}</span></span></button>`).join('');
}
$('#grid').onclick = e => { const c = e.target.closest('.card'); if (c) openProduct(c.dataset.key); };
$('.filters').onclick = e => {
  const b = e.target.closest('button'); if (!b) return;
  document.querySelectorAll('.filters button').forEach(x => x.setAttribute('aria-pressed', x === b));
  renderGrid(b.dataset.filter);
};

function openProduct(key) {
  const p = find(key), d = $('#product'); let size = 'M';
  d.innerHTML = `<div class="pd"><div class="pic"><div id="view">${garment(p)}</div><div class="sizes turn" role="group" aria-label="View"><button type="button" aria-pressed="true">Front</button><button type="button" aria-pressed="false">Back</button></div></div><div class="body">
    <button type="button" class="close">Close</button><h3>${p.m.name}</h3><p class="price">${p.label}, ${money(p.price)}</p>
    <p>${p.type === 'hoodie' ? 'Boxy full-zip with all-over camo, a lined hood, ribbed cuffs and a big logo across the back.' : 'Boxy tee in all-over camo, with the logo on the chest and a bigger one on the back.'}</p>
    <b id="szl">Size</b><div class="sizes" role="group" aria-labelledby="szl">${SIZES.map(s => `<button type="button" data-s="${s}" aria-pressed="${s === size}">${s}</button>`).join('')}</div>
    <button type="button" class="btn add">Add to cart</button></div></div>`;
  d.querySelector('.close').onclick = () => d.close();
  d.querySelector(".turn").onclick = e => { const b = e.target.closest("button"); if (!b) return;
    d.querySelectorAll(".turn button").forEach(x => x.setAttribute("aria-pressed", x === b)); d.querySelector("#view").innerHTML = garment(p, b.textContent === "Back"); };
  d.querySelector(".body .sizes").onclick = e => { const b = e.target.closest('button'); if (!b) return; size = b.dataset.s;
    d.querySelectorAll(".body .sizes button").forEach(x => x.setAttribute('aria-pressed', x === b)); };
  d.querySelector('.add').onclick = () => {
    const l = cart.find(l => l.key === key && l.size === size);
    l ? l.qty++ : cart.push({key, size, qty:1});
    update(); d.close(); renderCart(); $('#cart').showModal();
  };
  d.showModal();
}

// ---- Cart ----
const lineHTML = (l, i, edit) => { const p = find(l.key); return `<div class="line"><div class="pic">${garment(p)}</div>
  <div><b>${p.m.name}</b><small>${p.label}, size ${l.size}${edit ? '' : `, x${l.qty}`}</small>${edit ? `<div class="qty"><button type="button" data-i="${i}" data-d="-1" aria-label="Remove one ${p.m.name}">−</button>${l.qty}<button type="button" data-i="${i}" data-d="1" aria-label="Add one ${p.m.name}">+</button></div>` : ''}</div>
  <b>${money(p.price * l.qty)}</b></div>`; };
function update() { save('ms-cart', cart); $('#count').textContent = cart.reduce((s, l) => s + l.qty, 0); }
function renderCart() {
  $('#cart').innerHTML = `<header><h3 style="font-size:2rem">Your cart</h3><button type="button" class="close">Close</button></header>
    <div class="lines">${cart.length ? cart.map((l, i) => lineHTML(l, i, true)).join('') : '<p>Nothing in here yet. Pick a camo and add a hoodie.</p>'}</div>
    ${cart.length ? `<div class="sum total"><span>Subtotal</span><span>${money(subtotal())}</span></div><button type="button" class="btn go">Go to checkout</button>` : ''}`;
}
$('#cart').onclick = e => {
  if (e.target === $('#cart') && e.clientX < $('#cart').getBoundingClientRect().left || e.target.closest('.close')) return $('#cart').close();
  if (e.target.closest('.go')) { $('#cart').close(); location.hash = 'checkout'; return; }
  const b = e.target.closest('[data-i]'); if (!b) return;
  const l = cart[b.dataset.i]; l.qty += +b.dataset.d; if (l.qty < 1) cart.splice(b.dataset.i, 1);
  update(); renderCart();
};
$('#product').onclick = e => { if (e.target === $('#product')) $('#product').close(); };
$('#openCart').onclick = () => { renderCart(); $('#cart').showModal(); };

// ---- Checkout ----
function renderSummary() {
  const ship = +$('#coForm').elements.ship.value;
  $('#summary').innerHTML = cart.length ? `${cart.map((l, i) => lineHTML(l, i, false)).join('')}<div style="height:12px"></div>
    <div class="sum"><span>Subtotal</span><span>${money(subtotal())}</span></div><div class="sum"><span>Delivery</span><span>${money(ship)}</span></div>
    <div class="sum total"><span>Total</span><span>${money(subtotal() + ship)}</span></div>` : '<p>Your cart is empty. <a href="#shop">Back to the shop</a></p>';
  $('#coForm button').disabled = !cart.length;
}
$('#coForm').onchange = renderSummary;
$('#coForm').onsubmit = e => {
  e.preventDefault(); if (!cart.length) return;
  let id; do { id = 'MS-' + (10002 + Math.floor(Math.random() * 89997)); } while (orders[id]);
  orders[id] = {step:0}; save('ms-orders', orders);
  cart = []; update(); e.target.reset(); showOrder(id); location.hash = 'track'; toast('Preview order placed');
};

// ---- Tracking ----
function showOrder(raw) {
  const id = raw.trim().toUpperCase(), o = orders[id], r = $('#trResult');
  $('#trForm').elements.id.value = id;
  r.replaceChildren();
  if (!o) { const p = document.createElement('p'); p.textContent = `We can't find ${id}. Check the number and try again.`; r.append(p); return; }
  const last = o.step === STEPS.length - 1;
  r.innerHTML = `<div class="status"><span>Order ${id}</span><h3>${STEPS[o.step]}</h3><ol class="steps">${STEPS.map((s, i) =>
    `<li class="${i <= o.step ? 'done' : ''}" ${i === o.step ? 'aria-current="step"' : ''}>${s}</li>`).join('')}</ol>
    ${last ? '<p>That is the full journey your customers will see.</p>' : '<button type="button" class="btn">Preview the next update</button>'}</div>`;
  const b = r.querySelector('button'); if (b) b.onclick = () => { o.step++; save('ms-orders', orders); showOrder(id); };
}
$('#trForm').onsubmit = e => { e.preventDefault(); showOrder(e.target.elements.id.value); };

// ---- Pages ----
function route() {
  const h = location.hash.slice(1), v = h === 'checkout' || h === 'track' ? h : 'home';
  for (const n of ['home','checkout','track']) $('#view-' + n).hidden = n !== v;
  if (v === 'checkout') renderSummary();
  if (h === 'shop') $('#shop').scrollIntoView(); else scrollTo(0, 0);
}
addEventListener('hashchange', route);
renderGrid('all'); setMood(MOODS[0]); update(); route();
