'use strict';
// ---- Products: edit names, prices and colours here ----
const HOODIE = 75, TEE = 35;
const MOODS = [
  {id:'sunny',  name:'Sunny Side', c:'#ffc629', p:'#ff7a1a', stage:'#a9dcff', art:'waves', mouth:'smile'},
  {id:'blush',  name:'Blushing',   c:'#ff8fc0', p:'#e8327f', stage:'#ffe08a', art:'squiggle', mouth:'small'},
  {id:'deep',   name:'Deep End',   c:'#2f6bff', p:'#8bd0ff', stage:'#ffc2d8', art:'waves', mouth:'wavy'},
  {id:'jealous',name:'Jealous',    c:'#19b56b', p:'#c6f24e', stage:'#d9c9ff', art:'blobs', mouth:'flat'},
  {id:'hot',    name:'Hot Head',   c:'#f2382c', p:'#ffb52e', stage:'#b9ecdc', art:'drips', mouth:'frown'},
  {id:'dream',  name:'Daydream',   c:'#b094ff', p:'#fff3cf', stage:'#ffd3a6', art:'spots', mouth:'smile'},
  {id:'night',  name:'Night Owl',  c:'#262a55', p:'#5d6bdc', stage:'#ffd84f', art:'check', mouth:'flat'},
  {id:'mint',   name:'Fresh Mint', c:'#8fe3cf', p:'#128a79', stage:'#ffb7a8', art:'blobs', mouth:'wavy'}
];
const PRODUCTS = [
  ...MOODS.map(m => ({key:m.id+'-hoodie', type:'hoodie', label:'Hoodie', price:HOODIE, m})),
  ...['sunny','deep','hot','dream'].map(id => ({key:id+'-tee', type:'tee', label:'T-shirt', price:TEE, m:MOODS.find(m => m.id === id)}))
];
const SIZES = ['S','M','L','XL','XXL'];
const STEPS = ['Order received','Packed','With the courier','Out for delivery','Delivered'];

// ---- Artwork ----
const ART = {
  waves:p=>`<path d="M-10 18q20-22 40 0t40 0 40 0M-10 58q20-22 40 0t40 0 40 0" fill="none" stroke="${p}" stroke-width="15"/>`,
  squiggle:p=>`<path d="M10 14q12-14 20 0t20 2M46 56q-8 12 4 18M8 50q10-10 18 0" fill="none" stroke="${p}" stroke-width="8" stroke-linecap="round"/>`,
  blobs:p=>`<path d="M12 10c14-10 30 0 26 14s-10 10-14 20-22 4-20-8 0-20 8-26zM56 46c10-6 20 2 16 12s-20 14-24 4 0-12 8-16z" fill="${p}"/>`,
  drips:p=>`<path d="M0 0h80v26c0 14-14 14-14 0v-4c0-8-12-8-12 0v34c0 14-16 14-16 0V30c0-8-12-8-12 0v10c0 12-14 12-14 0V26C12 18 0 18 0 26z" fill="${p}"/>`,
  spots:p=>`<circle cx="20" cy="20" r="11" fill="${p}"/><circle cx="60" cy="60" r="15" fill="${p}"/><circle cx="62" cy="16" r="5" fill="${p}"/><circle cx="18" cy="62" r="5" fill="${p}"/>`,
  check:p=>`<path d="M0 0h40v40H0zM40 40h40v40H40z" fill="${p}"/>`
};
const MOUTH = {
  smile:'M188 217q12 14 24 0', small:'M195 219q5 6 10 0', wavy:'M184 220q8-10 16 0t16 0',
  flat:'M188 220h24', frown:'M188 223q12-12 24 0'
};
document.body.insertAdjacentHTML('afterbegin',
  `<svg width="0" height="0" style="position:absolute" aria-hidden="true"><defs>${MOODS.map(m =>
    `<pattern id="p-${m.id}" width="80" height="80" patternUnits="userSpaceOnUse"><rect width="80" height="80" fill="${m.c}"/>${ART[m.art](m.p)}</pattern>`).join('')}</defs></svg>`);

function garment({type, m}) {
  const f = `url(#p-${m.id})`, ink = '#1b1730', st = `stroke="${ink}" stroke-width="5" stroke-linejoin="round" stroke-linecap="round"`;
  const face = `<circle cx="200" cy="210" r="33" fill="#fffdf8" ${st}/><path d="M190 199v7M210 199v7${MOUTH[m.mouth]}" fill="none" ${st}/>`;
  if (type === 'tee') return `<svg viewBox="0 0 400 410" role="img" aria-label="${m.name} t-shirt">
    <path d="M146 62C166 88 234 88 254 62L302 82 356 158 308 194 284 168V372Q284 384 272 384H128Q116 384 116 372V168L92 194 44 158 98 82Z" fill="${f}" ${st}/>
    <path d="M146 62C166 88 234 88 254 62L266 67C240 106 160 106 134 67Z" fill="${m.c}" ${st}/>${face}</svg>`;
  const sleeve = `<path d="M134 96C100 104 80 126 72 168L40 336C38 348 44 353 54 355L86 360C95 361 100 357 102 348L128 226Z" fill="${f}" ${st}/>
    <path d="M44 316L108 327 102 349Q99 361 87 360L52 354Q38 351 40 338Z" fill="${m.c}" ${st}/>`;
  return `<svg viewBox="0 0 400 410" role="img" aria-label="${m.name} hoodie">${sleeve}<g transform="translate(400 0) scale(-1 1)">${sleeve}</g>
    <path d="M134 96Q200 76 266 96L282 220V366H118V220Z" fill="${f}" ${st}/>
    <rect x="114" y="354" width="172" height="32" rx="11" fill="${m.c}" ${st}/>
    <path d="M152 274H248L268 326V354H132V326Z" fill="${m.c}" ${st}/>
    <path d="M132 102C122 46 158 20 200 20S278 46 268 102C254 134 226 148 200 150 174 148 146 134 132 102Z" fill="${m.c}" ${st}/>
    <path d="M158 100C150 62 172 44 200 44S250 62 242 100C232 118 216 128 200 130 184 128 168 118 158 100Z" fill="${ink}"/>
    <path d="M182 140L178 172M218 140L222 172" stroke="#fffdf8" stroke-width="6" stroke-linecap="round"/>${face}</svg>`;
}

// ---- State ----
const $ = s => document.querySelector(s);
const load = (k, d) => { try { return JSON.parse(localStorage.getItem(k)) ?? d; } catch { return d; } };
const save = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch {} };
const find = key => PRODUCTS.find(p => p.key === key);
const money = n => '$' + n;
let cart = load('ms-cart', []).filter(l => find(l.key));
let orders = load('ms-orders', {});
if (!orders['MS-10001']) orders['MS-10001'] = {step:2};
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
  $('#heroBuy').textContent = `Get the ${m.name} hoodie, ${money(HOODIE)}`;
  document.querySelectorAll('#swatches button').forEach(b => b.setAttribute('aria-pressed', b.dataset.m === m.id));
}
$('#swatches').innerHTML = MOODS.map(m => `<button type="button" data-m="${m.id}" style="--c:${m.c}" aria-label="${m.name}" title="${m.name}"></button>`).join('');
$('#swatches').onclick = e => { const b = e.target.closest('button'); if (b) setMood(MOODS.find(m => m.id === b.dataset.m)); };
$('#heroBuy').onclick = () => openProduct(mood.id + '-hoodie');

// ---- Shop ----
function renderGrid(filter) {
  $('#grid').innerHTML = PRODUCTS.filter(p => filter === 'all' || p.type === filter).map(p =>
    `<button type="button" class="card" data-key="${p.key}" style="--s:${p.m.stage}"><span class="pic">${garment(p)}</span>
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
  d.innerHTML = `<div class="pd" style="--s:${p.m.stage}"><div class="pic">${garment(p)}</div><div class="body">
    <button type="button" class="close">Close</button><h3>${p.m.name}</h3><p class="price">${p.label}, ${money(p.price)}</p>
    <p>${p.type === 'hoodie' ? 'Relaxed fit with a roomy hood, front pocket and the mood face on the chest.' : 'Relaxed everyday fit with the mood face on the chest.'}</p>
    <b id="szl">Size</b><div class="sizes" role="group" aria-labelledby="szl">${SIZES.map(s => `<button type="button" data-s="${s}" aria-pressed="${s === size}">${s}</button>`).join('')}</div>
    <button type="button" class="btn add">Add to cart</button></div></div>`;
  d.querySelector('.close').onclick = () => d.close();
  d.querySelector('.sizes').onclick = e => { const b = e.target.closest('button'); if (!b) return; size = b.dataset.s;
    d.querySelectorAll('.sizes button').forEach(x => x.setAttribute('aria-pressed', x === b)); };
  d.querySelector('.add').onclick = () => {
    const l = cart.find(l => l.key === key && l.size === size);
    l ? l.qty++ : cart.push({key, size, qty:1});
    update(); d.close(); renderCart(); $('#cart').showModal();
  };
  d.showModal();
}

// ---- Cart ----
const lineHTML = (l, i, edit) => { const p = find(l.key); return `<div class="line" style="--s:${p.m.stage}"><div class="pic">${garment(p)}</div>
  <div><b>${p.m.name}</b><small>${p.label}, size ${l.size}${edit ? '' : `, x${l.qty}`}</small>${edit ? `<div class="qty"><button type="button" data-i="${i}" data-d="-1" aria-label="Remove one ${p.m.name}">−</button>${l.qty}<button type="button" data-i="${i}" data-d="1" aria-label="Add one ${p.m.name}">+</button></div>` : ''}</div>
  <b>${money(p.price * l.qty)}</b></div>`; };
function update() { save('ms-cart', cart); $('#count').textContent = cart.reduce((s, l) => s + l.qty, 0); }
function renderCart() {
  $('#cart').innerHTML = `<header><h3 style="font-size:2rem">Your cart</h3><button type="button" class="close">Close</button></header>
    <div class="lines">${cart.length ? cart.map((l, i) => lineHTML(l, i, true)).join('') : '<p>Nothing in here yet. Pick a mood and add a hoodie.</p>'}</div>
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
