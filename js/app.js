(function() {
  // Toast//
  function toast(msg) {
    const w = document.getElementById('u-toast-wrap');
    if (!w) return;
    const t = document.createElement('div');
    t.className = 'u-toast';
    t.textContent = msg;
    w.appendChild(t);
    setTimeout(() => t.classList.add('show'), 50);
    setTimeout(() => {
      t.classList.remove('show');
      setTimeout(() => t.remove(), 200);
    }, 2500);
  }
  window.ongToast = toast;

  // Modal//
  document.querySelectorAll('[data-open]').forEach(b =>
    b.addEventListener('click', () => {
      document.querySelector(b.getAttribute('data-open')).setAttribute('aria-hidden', 'false');
    })
  );
  document.querySelectorAll('[data-close]').forEach(b =>
    b.addEventListener('click', () => {
      b.closest('.u-modal').setAttribute('aria-hidden', 'true');
    })
  );
})();

const cart = JSON.parse(localStorage.getItem('cart') || '[]');

function saveCart(){
  localStorage.setItem('cart', JSON.stringify(cart));
}

function renderCart(){
  cartList.innerHTML = cart.map(i => `<li>${i.name} — R$ ${i.price.toFixed(2).replace('.',',')}</li>`).join('');
  const total = cart.reduce((s,i)=>s+i.price,0);
  cartTotal.textContent = total.toFixed(2).replace('.',',');
  cartCount.textContent = cart.length;
}

document.querySelectorAll('.js-add').forEach(btn=>{
  btn.addEventListener('click', ()=>{
    const item = {name: btn.dataset.name, price: parseFloat(btn.dataset.price)};
    cart.push(item);
    saveCart();
    renderCart();
    ongToast(`${item.name} adicionado ao carrinho`);
  });
});

renderCart(); 
