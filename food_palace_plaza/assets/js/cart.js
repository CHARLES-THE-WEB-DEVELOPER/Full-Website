// Simple cart using localStorage
const CART_KEY = 'fp_cart_v1';

function getCart(){
  try{
    const raw = localStorage.getItem(CART_KEY);
    const parsed = JSON.parse(raw) || [];
    console.debug('getCart ->', parsed);
    return parsed;
  }catch(e){ console.error('getCart parse error', e); return [] }
}

function saveCart(cart){
  localStorage.setItem(CART_KEY, JSON.stringify(cart));
  renderCartCount();
}

function addToCart(item){
  const cart = getCart();
  const existing = cart.find(i=>i.id===item.id);
  if(existing){ existing.qty += item.qty; }
  else{ cart.push(item); }
  saveCart(cart);
  showToast(`${item.name} added to cart`);
}

function removeFromCart(id){
  let cart = getCart().filter(i=>i.id!==id);
  saveCart(cart);
  renderCartTable();
  showToast('Item removed from cart');
}

function updateQty(id, qty){
  const cart = getCart();
  const it = cart.find(i=>i.id===id);
  if(!it) return;
  it.qty = Math.max(0, qty);
  saveCart(cart);
  renderCartTable();
}

function cartTotal(){
  return getCart().reduce((s,i)=>s + i.price * i.qty, 0);
}

// delivery & tip defaults
const DELIVERY_FEE = 2.5; // flat delivery fee

function computeTotals(){
  const subtotal = cartTotal();
  const subtotalEl = document.getElementById('cart-subtotal');
  const deliveryEl = document.getElementById('cart-delivery');
  const totalEl = document.getElementById('cart-total');
  const tipSelect = document.getElementById('cart-tip');
  const tipCustom = document.getElementById('cart-tip-custom');
  if(subtotalEl) subtotalEl.textContent = formatPrice(subtotal);

  // determine delivery fee from order-type radio
  let deliveryFee = 0;
  try{
    const orderType = document.querySelector('input[name="order-type"]:checked')?.value || 'pickup';
    deliveryFee = (orderType === 'delivery') ? DELIVERY_FEE : 0;
  }catch(e){ deliveryFee = 0; }
  if(deliveryEl) deliveryEl.textContent = formatPrice(deliveryFee);

  // tip
  let tipAmount = 0;
  if(tipSelect){
    const v = tipSelect.value;
    if(v === 'custom' && tipCustom && tipCustom.value){ tipAmount = Number(tipCustom.value) || 0; }
    else { tipAmount = subtotal * Number(v); }
  }

  const total = subtotal + deliveryFee + tipAmount;
  if(totalEl) totalEl.textContent = formatPrice(total);
}

function renderCartCount(){
  const el = document.querySelectorAll('.cart-count');
  const totalQty = getCart().reduce((s,i)=>s+i.qty,0);
  el.forEach(e=>e.textContent = totalQty);
}

function formatPrice(v){ return '$' + v.toFixed(2); }

function initAddButtons(){
  // Create Add buttons for menu items (.dish) and featured cards (.card)
  const targets = Array.from(document.querySelectorAll('.dish, .card'));
  if(targets.length === 0) console.debug('initAddButtons: no .dish or .card elements found');
  targets.forEach(d=>{
    if(d.querySelector('.add-to-cart')) return;
    const titleEl = d.querySelector('h3') || d.querySelector('h2') || d.querySelector('.title');
    const title = (titleEl && titleEl.textContent) ? titleEl.textContent.trim() : (d.dataset.name || (d.querySelector('img')? (d.querySelector('img').alt||'Item') : 'Item'));
    // price could be in .price, .meta .price, data-price, or inside a span
    let priceText = '';
    const priceEl = d.querySelector('.price') || d.querySelector('[data-price]');
    if(priceEl) priceText = (priceEl.textContent || priceEl.getAttribute('data-price') || '').replace(/[^0-9\.]/g,'');
    if(!priceText){ // try meta area
      const metaPrice = d.querySelector('.meta .price'); if(metaPrice) priceText = metaPrice.textContent.replace(/[^0-9\.]/g,'');
    }
    const price = parseFloat(priceText) || 0;
    const img = (d.querySelector('img')||{}).getAttribute('src') || '';
    const btn = document.createElement('button');
    btn.className = 'btn add-to-cart';
    btn.type = 'button';
    btn.textContent = price ? `Add • ${formatPrice(price)}` : 'Add to cart';
    btn.addEventListener('click',()=>{
      const itemId = (d.dataset.id) ? d.dataset.id : title.toLowerCase().replace(/\s+/g,'-');
      const item = {id: itemId, name:title, price:price, qty:1, img:img};
      addToCart(item);
      btn.textContent = 'Added';
      setTimeout(()=>btn.textContent=(price? `Add • ${formatPrice(price)}` : 'Add to cart'),900);
    });
    d.appendChild(btn);
  });
}

function renderCartTable(){
  const table = document.getElementById('cart-table');
  const totalEl = document.getElementById('cart-total');
  if(!table) return;
  const cart = getCart();
  console.debug('renderCartTable cart length:', cart.length, cart);
  table.innerHTML = '';
  if(cart.length===0){ table.innerHTML = '<tr><td colspan="5">Your cart is empty.</td></tr>'; totalEl.textContent = formatPrice(0); renderCartCount(); return; }
  cart.forEach(item=>{
    const tr = document.createElement('tr');
    tr.innerHTML = `
      <td><img src="${item.img}" alt="${item.name}" class="mini"></td>
      <td>${item.name}</td>
      <td>${formatPrice(item.price)}</td>
      <td><input class="qty" data-id="${item.id}" type="number" min="0" value="${item.qty}" /></td>
      <td><button class="btn remove" data-id="${item.id}">Remove</button></td>
    `;
    table.appendChild(tr);
  });
  // attach handlers
  table.querySelectorAll('input.qty').forEach(inp=>{
    inp.addEventListener('change',e=>{
      const id = inp.dataset.id; updateQty(id, Number(inp.value));
    });
  });
  table.querySelectorAll('button.remove').forEach(b=>{
    b.addEventListener('click',()=>{ removeFromCart(b.dataset.id); });
  });
  // update totals (subtotal + delivery + tip)
  computeTotals();
  renderCartCount();
}

document.addEventListener('DOMContentLoaded', ()=>{
  renderCartCount();
  initAddButtons();
  renderCartTable();
  // Ensure page fade-in works on pages that don't load home.js
  if(!window.matchMedia || !window.matchMedia('(prefers-reduced-motion: reduce)').matches){
    requestAnimationFrame(()=>{ document.body.classList.add('page-loaded'); });
  } else {
    document.body.classList.add('page-loaded');
  }
  // bind checkout
  const checkoutForm = document.getElementById('checkout-form');
  if(checkoutForm){
    checkoutForm.addEventListener('submit', e=>{
      e.preventDefault();
      // mock checkout: clear cart and show success
      localStorage.removeItem(CART_KEY);
      renderCartTable();
      renderCartCount();
      showToast('Order placed — thank you!');
      window.location.href = 'index.html';
    });
  }
  // toggle delivery address field
  document.querySelectorAll('input[name="order-type"]').forEach(r=>{
    r.addEventListener('change', ()=>{
      const addr = document.getElementById('delivery-address');
      if(!addr) return;
      addr.style.display = (document.querySelector('input[name="order-type"]:checked').value==='delivery')? 'block' : 'none';
      computeTotals();
    });
  });

  // Respond to storage changes from other tabs (sync cart)
  window.addEventListener('storage', (e)=>{
    if(e.key === CART_KEY){
      renderCartCount();
      renderCartTable();
    }
  });

  // Toast container
  function ensureToastContainer(){
    let c = document.getElementById('toast-container');
    if(c) return c;
    c = document.createElement('div'); c.id = 'toast-container'; c.setAttribute('aria-live','polite');
    Object.assign(c.style,{position:'fixed',right:'16px',bottom:'22px',zIndex:1600});
    document.body.appendChild(c);
    return c;
  }

  /* --- Scheduling delivery (cart page) --- */
  const scheduleBtn = document.getElementById('schedule-btn');
  const scheduleModal = document.getElementById('schedule-modal');
  const scheduleClose = document.getElementById('schedule-close');
  const scheduleCancel = document.getElementById('schedule-cancel');
  const specificWrap = document.getElementById('specific-time-wrap');
  const specificInput = document.getElementById('specific-time');

  function openSchedule(){
    if(!scheduleModal) return;
    scheduleModal.setAttribute('aria-hidden','false');
    scheduleModal.style.display = 'block';
    // focus first control
    const first = scheduleModal.querySelector('input[name="when"]'); if(first) first.focus();
  }
  function closeSchedule(){
    if(!scheduleModal) return;
    scheduleModal.setAttribute('aria-hidden','true');
    scheduleModal.style.display = 'none';
  }

  if(scheduleBtn){ scheduleBtn.addEventListener('click', openSchedule); }
  if(scheduleClose) scheduleClose.addEventListener('click', closeSchedule);
  if(scheduleCancel) scheduleCancel.addEventListener('click', closeSchedule);

  // show/hide specific time input
  const whenRadios = scheduleModal ? Array.from(scheduleModal.querySelectorAll('input[name="when"]')) : [];
  whenRadios.forEach(r=> r.addEventListener('change', ()=>{
    if(r.checked && r.value==='specific') specificWrap.style.display = 'block'; else specificWrap.style.display = 'none';
  }));

  // submit schedule
  const scheduleForm = document.getElementById('schedule-form');
  if(scheduleForm){
    scheduleForm.addEventListener('submit', (e)=>{
      e.preventDefault();
      const cart = getCart();
      if(!cart || cart.length===0){ showToast('Your cart is empty'); closeSchedule(); return; }
      const when = scheduleForm.querySelector('input[name="when"]:checked').value;
      let deliveryTime = new Date();
      if(when === 'in30'){ deliveryTime = new Date(Date.now() + 30*60000); }
      else if(when === 'in60'){ deliveryTime = new Date(Date.now() + 60*60000); }
      else if(when === 'asap'){ deliveryTime = new Date(); }
      else if(when === 'specific'){
        const val = specificInput.value; if(!val){ showToast('Please choose a delivery time'); return; }
        const d = new Date(val);
        if(isNaN(d.getTime())){ showToast('Invalid time'); return; }
        if(d.getTime() < Date.now() - 60000){ showToast('Please pick a future time'); return; }
        deliveryTime = d;
      }

      // build scheduled order
      const scheduled = {
        id: 'sched_' + Date.now(),
        createdAt: new Date().toISOString(),
        deliveryAt: deliveryTime.toISOString(),
        items: cart,
        total: cart.reduce((s,i)=>s + i.price * i.qty, 0),
        status: 'scheduled'
      };
      // save to localStorage list
      try{
        const key = 'fp_scheduled_orders_v1';
        const list = JSON.parse(localStorage.getItem(key) || '[]');
        list.push(scheduled);
        localStorage.setItem(key, JSON.stringify(list));
      }catch(err){ console.error(err); }

      // clear cart
      localStorage.removeItem(CART_KEY);
      renderCartTable();
      renderCartCount();
      showToast('Delivery scheduled for ' + (new Date(scheduled.deliveryAt).toLocaleString()));
      closeSchedule();
    });
  }

  // Tip selector and custom tip
  const tipSelect = document.getElementById('cart-tip');
  const tipCustom = document.getElementById('cart-tip-custom');
  if(tipSelect){
    tipSelect.addEventListener('change', ()=>{
      if(tipSelect.value === 'custom'){ tipCustom.style.display = 'inline-block'; tipCustom.focus(); }
      else { tipCustom.style.display = 'none'; }
      computeTotals();
    });
  }
  if(tipCustom){ tipCustom.addEventListener('input', computeTotals); }

  // Checkout now button: scroll to checkout form
  const checkoutNow = document.getElementById('checkout-now');
  if(checkoutNow){ checkoutNow.addEventListener('click', ()=>{ const f = document.getElementById('checkout-form'); if(f) f.scrollIntoView({behavior:'smooth'}); }); }

  function showToast(msg, timeout=2600){
    const c = ensureToastContainer();
    const t = document.createElement('div');
    t.className = 'toast'; t.textContent = msg; t.style.marginTop = '8px'; t.style.padding = '10px 14px'; t.style.background = 'linear-gradient(90deg, rgba(11,61,46,0.98), rgba(255,111,89,0.98))'; t.style.color = '#fff'; t.style.borderRadius = '10px'; t.style.boxShadow = '0 8px 26px rgba(0,0,0,0.12)'; t.style.opacity = '0'; t.style.transform = 'translateY(8px)'; t.style.transition = 'opacity .28s ease, transform .28s ease';
    c.appendChild(t);
    requestAnimationFrame(()=>{ t.style.opacity='1'; t.style.transform='translateY(0)'; });
    setTimeout(()=>{ t.style.opacity='0'; t.style.transform='translateY(8px)'; setTimeout(()=>t.remove(),300); }, timeout);
  }
});
