
// Demo product list (mix of electronics + fashion)
const products = [
  { id: 1, name: "Smart Watch", price: 2999, image: "images/watch.svg", desc: "Sleek AMOLED smart watch." },
  { id: 2, name: "Wireless Headphones", price: 3999, image: "images/headphones.svg", desc: "Noise-cancelling over-ear." },
  { id: 3, name: "Smartphone", price: 14999, image: "images/phone.svg", desc: "6.5\" display, great camera." },
  { id: 4, name: "Sneakers", price: 2499, image: "images/shoes.svg", desc: "Comfortable everyday sneakers." },
  { id: 5, name: "Denim Jacket", price: 3199, image: "images/jacket.svg", desc: "Classic fit denim jacket." },
  { id: 6, name: "T-Shirt", price: 799, image: "images/tshirt.svg", desc: "Soft cotton tee." }
];

function renderProducts(){
  const el = document.getElementById('product-list');
  if(!el) return;
  el.innerHTML = '';
  products.forEach(p=>{
    const div = document.createElement('div');
    div.className = 'col-md-4 mb-4';
    div.innerHTML = `
      <div class="card dark-card h-100 p-3 shadow-sm">
        <img src="${p.image}" class="prod mb-3 w-100" alt="${p.name}">
        <div class="card-body d-flex flex-column">
          <h5 class="card-title">${p.name}</h5>
          <p class="card-text text-muted small">${p.desc}</p>
          <div class="mt-auto d-flex justify-content-between align-items-center">
            <div class="price">₹${p.price}</div>
            <div>
              <button class="btn btn-outline-light btn-sm me-2" onclick="viewDetails(${p.id})">Details</button>
              <button class="btn btn-primary btn-sm" onclick="addToCart(${p.id}, this)">Add to Cart</button>
            </div>
          </div>
        </div>
      </div>
    `;
    el.appendChild(div);
  });
}

function updateCartCount(){
  const cart = JSON.parse(localStorage.getItem('mystore_cart')||'[]');
  const count = cart.length;
  const els = [document.getElementById('cart-count'), document.getElementById('cart-count-top')];
  els.forEach(e=>{ if(e) e.textContent = count; });
}

// Simple details (Bootstrap modal could be used; keeping minimal)
function viewDetails(id){
  const p = products.find(x=>x.id===id);
  if(!p) return alert('Product not found');
  alert(p.name + "\\n\\n" + p.desc + "\\n\\nPrice: ₹" + p.price);
}

function addToCart(id, btn){
  const p = products.find(x=>x.id===id);
  if(!p) return;
  let cart = JSON.parse(localStorage.getItem('mystore_cart')||'[]');
  cart.push(p);
  localStorage.setItem('mystore_cart', JSON.stringify(cart));
  updateCartCount();
  // animation feedback
  if(btn){
    const orig = btn.innerHTML;
    btn.innerHTML = "Added ✓";
    btn.disabled = true;
    setTimeout(()=>{ btn.innerHTML = orig; btn.disabled=false; }, 1200);
  } else {
    alert(p.name + " added to cart");
  }
}

function renderCartPage(){
  const el = document.getElementById('cart-items');
  if(!el) return;
  el.innerHTML = '';
  let cart = JSON.parse(localStorage.getItem('mystore_cart')||'[]');
  if(cart.length===0){
    el.innerHTML = '<div class="text-muted">Your cart is empty.</div>';
    document.getElementById('total').textContent = '0';
    return;
  }
  let total = 0;
  cart.forEach((p, idx) => {
    const item = document.createElement('div');
    item.className = 'list-group-item dark-card d-flex justify-content-between align-items-center';
    item.innerHTML = `
      <div class="d-flex align-items-center gap-3">
        <img src="${p.image}" width="64" height="64" style="object-fit:cover;border-radius:6px" alt="${p.name}">
        <div>
          <div class="fw-bold">${p.name}</div>
          <div class="text-muted small">₹${p.price}</div>
        </div>
      </div>
      <div>
        <button class="btn btn-sm btn-outline-light me-2" onclick="removeFromCart(${idx})">Remove</button>
      </div>
    `;
    el.appendChild(item);
    total += Number(p.price);
  });
  document.getElementById('total').textContent = total;
}

function removeFromCart(index){
  let cart = JSON.parse(localStorage.getItem('mystore_cart')||'[]');
  cart.splice(index,1);
  localStorage.setItem('mystore_cart', JSON.stringify(cart));
  renderCartPage();
  updateCartCount();
}

function clearCart(){
  localStorage.removeItem('mystore_cart');
  renderCartPage();
  updateCartCount();
}

function checkout(){
  const msg = document.getElementById('checkout-msg');
  let cart = JSON.parse(localStorage.getItem('mystore_cart')||'[]');
  if(cart.length===0){ msg.textContent = 'Cart is empty.'; msg.classList.remove('text-success'); msg.classList.add('text-warning'); return; }
  // Simulate checkout
  const total = cart.reduce((s,i)=>s+Number(i.price),0);
  msg.textContent = `Checkout successful — Total paid: ₹${total}. Thank you! (demo)`;
  clearCart();
  msg.classList.remove('text-warning');
  msg.classList.add('text-success');
}

document.addEventListener('DOMContentLoaded', () => {
  renderProducts();
  renderCartPage();
  updateCartCount();
  const clearBtn = document.getElementById('clear-cart');
  if(clearBtn) clearBtn.addEventListener('click', clearCart);
  const checkoutBtn = document.getElementById('checkout');
  if(checkoutBtn) checkoutBtn.addEventListener('click', checkout);
});
