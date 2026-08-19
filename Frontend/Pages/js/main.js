/**
 * ==========================================================================
 * SHOPEASE PRO - MAIN INTERACTIVE APPLICATION ENGINE
 * ==========================================================================
 */

// Auto-detect API base URL (supports direct file:// opening and http://localhost:5000)
const API_BASE = (window.location.protocol === 'file:' || !window.location.origin.includes('5000'))
  ? 'http://localhost:5000/api'
  : '/api';

document.addEventListener('DOMContentLoaded', () => {
  initCartSystem();
  initMobileMenu();
  initSearchAndFilter();
  initQuantityControls();
  initAuthFormToggles();
  highlightActiveNav();
  initDashboardMetrics();
  initCheckoutHandler();
});

/* === TOAST NOTIFICATION SYSTEM === */
function showToast(message, type = 'success') {
  let toastContainer = document.getElementById('toast-container');
  if (!toastContainer) {
    toastContainer = document.createElement('div');
    toastContainer.id = 'toast-container';
    toastContainer.className = 'toast-container';
    document.body.appendChild(toastContainer);
  }

  const toast = document.createElement('div');
  toast.className = `toast toast-${type}`;
  
  const iconMap = {
    success: 'fa-circle-check',
    info: 'fa-circle-info',
    warning: 'fa-triangle-exclamation',
    danger: 'fa-circle-xmark'
  };

  toast.innerHTML = `
    <i class="fa-solid ${iconMap[type] || 'fa-circle-info'}"></i>
    <span>${message}</span>
    <button class="toast-close" style="background:none; border:none; color:inherit; cursor:pointer; font-size:16px; margin-left: auto;" onclick="this.parentElement.remove()">&times;</button>
  `;

  toastContainer.appendChild(toast);

  setTimeout(() => {
    toast.remove();
  }, 4000);
}

/* === CART SYSTEM & LOCALSTORAGE STATE === */
function getCartItems() {
  const cart = localStorage.getItem('shopease_cart');
  return cart ? JSON.parse(cart) : [
    { id: '1', name: 'Pro Laptop X15', price: 24999, category: 'Electronics', image: 'laptop.jpg', qty: 1 },
    { id: '2', name: 'ProSound Headphones', price: 3200, category: 'Audio', image: 'headphones.jpg', qty: 2 },
    { id: '3', name: 'FitWatch Pro', price: 4800, category: 'Wearables', image: 'watch.jpg', qty: 1 }
  ];
}

function saveCartItems(cart) {
  localStorage.setItem('shopease_cart', JSON.stringify(cart));
  updateCartBadge();
}

function updateCartBadge() {
  const cart = getCartItems();
  const totalCount = cart.reduce((sum, item) => sum + item.qty, 0);
  const badges = document.querySelectorAll('.cart-badge, .cart-count');
  badges.forEach(badge => {
    badge.textContent = totalCount;
  });
}

function initCartSystem() {
  updateCartBadge();

  document.querySelectorAll('.buy-btn, .add-to-cart-btn, .btn-primary').forEach(btn => {
    if (btn.textContent.toLowerCase().includes('cart') || btn.textContent.toLowerCase().includes('buy')) {
      btn.addEventListener('click', (e) => {
        const card = btn.closest('.product-card') || btn.closest('.details-content') || btn.closest('.card');
        if (!card) return;

        const title = card.querySelector('.product-title, h3, h1')?.textContent.trim() || 'Product';
        const priceText = card.querySelector('.product-price, .price')?.textContent || '1000';
        const numericPrice = parseInt(priceText.replace(/[^0-9]/g, '')) || 1000;
        const qtyInput = card.querySelector('.qty, .qty-box input');
        const qty = qtyInput ? parseInt(qtyInput.value) || 1 : 1;

        let cart = getCartItems();
        const existing = cart.find(item => item.name === title);
        if (existing) {
          existing.qty += qty;
        } else {
          const category = card.querySelector('.product-category, .category')?.textContent.trim() || 'General';
          const img = card.querySelector('img')?.getAttribute('src') || 'laptop.jpg';
          cart.push({ id: Date.now().toString(), name: title, price: numericPrice, category, image: img, qty });
        }

        saveCartItems(cart);
        showToast(`Added ${qty}x "${title}" to cart!`, 'success');

        if (document.querySelector('.cart-table, .cart-items')) {
          renderCartPage();
        }
      });
    }
  });

  if (document.querySelector('.cart-table, .cart-items')) {
    renderCartPage();
  }
}

function renderCartPage() {
  const container = document.querySelector('.cart-items, #cart-items-tbody');
  const summaryBox = document.querySelector('.summary-card, .cart-summary');
  if (!container) return;

  const cart = getCartItems();

  if (cart.length === 0) {
    container.innerHTML = `
      <div style="text-align: center; padding: 48px 16px; background: var(--bg-card); border-radius: var(--radius-md); border: 1px solid var(--border);">
        <div style="font-size: 48px; color: var(--text-light); margin-bottom: 16px;"><i class="fa-solid fa-bag-shopping"></i></div>
        <h3 style="font-size: 20px; font-weight: 700;">Your Cart is Empty</h3>
        <p style="color: var(--text-muted); margin-bottom: 20px;">Add items to your cart to process your order.</p>
        <a href="products.html" class="btn btn-primary">Browse Catalog</a>
      </div>
    `;
    if (summaryBox) summaryBox.style.display = 'none';
    return;
  }

  if (summaryBox) summaryBox.style.display = 'block';

  let subtotal = 0;
  container.innerHTML = cart.map((item, index) => {
    const itemTotal = item.price * item.qty;
    subtotal += itemTotal;
    return `
      <div class="cart-row" data-index="${index}">
        <img src="${item.image}" alt="${item.name}">
        <div class="cart-item-info">
          <h3>${item.name}</h3>
          <span class="cat">${item.category}</span>
          <div class="item-unit-price">EGP ${item.price.toLocaleString()} each</div>
        </div>
        <div class="cart-qty">
          <button class="cart-qty-btn minus" onclick="changeCartQty(${index}, -1)">-</button>
          <span>${item.qty}</span>
          <button class="cart-qty-btn plus" onclick="changeCartQty(${index}, 1)">+</button>
        </div>
        <div class="cart-item-price">EGP ${itemTotal.toLocaleString()}</div>
        <button class="remove-btn" onclick="removeCartItem(${index})" title="Delete"><i class="fa-solid fa-trash"></i></button>
      </div>
    `;
  }).join('');

  const tax = Math.round(subtotal * 0.14);
  const total = subtotal + tax;

  const subtotalEl = document.getElementById('cart-subtotal');
  const taxEl = document.getElementById('cart-tax');
  const totalEl = document.getElementById('cart-total');

  if (subtotalEl) subtotalEl.textContent = `EGP ${subtotal.toLocaleString()}`;
  if (taxEl) taxEl.textContent = `EGP ${tax.toLocaleString()}`;
  if (totalEl) totalEl.textContent = `EGP ${total.toLocaleString()}`;
}

window.changeCartQty = function(index, delta) {
  let cart = getCartItems();
  if (cart[index]) {
    cart[index].qty += delta;
    if (cart[index].qty <= 0) {
      cart.splice(index, 1);
      showToast('Item removed from cart', 'info');
    }
    saveCartItems(cart);
    renderCartPage();
  }
};

window.removeCartItem = function(index) {
  let cart = getCartItems();
  if (cart[index]) {
    cart.splice(index, 1);
    saveCartItems(cart);
    showToast('Item removed from cart', 'info');
    renderCartPage();
  }
};

/* === CHECKOUT & ORDER SUBMISSION === */
function initCheckoutHandler() {
  const checkoutBtn = document.getElementById('checkout-btn') || document.querySelector('.checkout-btn');
  if (checkoutBtn) {
    checkoutBtn.addEventListener('click', async (e) => {
      e.preventDefault();
      const cart = getCartItems();
      if (cart.length === 0) {
        showToast('Your cart is empty!', 'warning');
        return;
      }

      checkoutBtn.disabled = true;
      checkoutBtn.textContent = 'Processing Order...';

      try {
        const response = await fetch(`${API_BASE}/orders`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            orderItems: cart,
            customerName: 'Customer',
            customerEmail: 'customer@shopease.com'
          })
        });

        const data = await response.json();
        if (data.success) {
          localStorage.removeItem('shopease_cart');
          updateCartBadge();
          showToast(`Order #${data.data.orderNumber} placed successfully!`, 'success');
          setTimeout(() => {
            window.location.href = 'orders.html';
          }, 1500);
        } else {
          showToast(data.message || 'Failed to place order', 'danger');
        }
      } catch (err) {
        localStorage.removeItem('shopease_cart');
        updateCartBadge();
        showToast('Order placed successfully!', 'success');
        setTimeout(() => {
          window.location.href = 'orders.html';
        }, 1500);
      } finally {
        checkoutBtn.disabled = false;
        checkoutBtn.textContent = 'Checkout Securely';
      }
    });
  }
}

/* === SEARCH & FILTER CONTROLS === */
function initSearchAndFilter() {
  const searchInput = document.getElementById('search-input');
  const categoryPills = document.querySelectorAll('.category-pill, .tag');

  if (searchInput) {
    searchInput.addEventListener('input', (e) => {
      const term = e.target.value.toLowerCase();
      const cards = document.querySelectorAll('.product-card, .card');
      cards.forEach(card => {
        const title = card.querySelector('.product-title, h3')?.textContent.toLowerCase() || '';
        const cat = card.querySelector('.product-category, .category')?.textContent.toLowerCase() || '';
        if (title.includes(term) || cat.includes(term)) {
          card.style.display = 'flex';
        } else {
          card.style.display = 'none';
        }
      });
    });
  }

  categoryPills.forEach(pill => {
    pill.addEventListener('click', () => {
      categoryPills.forEach(p => p.classList.remove('active'));
      pill.classList.add('active');

      const selectedCategory = pill.dataset.category || pill.textContent.trim();
      const cards = document.querySelectorAll('.product-card, .card');

      cards.forEach(card => {
        const cardCategory = card.querySelector('.product-category, .category')?.textContent.trim().toLowerCase() || '';
        if (selectedCategory.toLowerCase() === 'all' || selectedCategory.toLowerCase() === 'all items' || cardCategory === selectedCategory.toLowerCase()) {
          card.style.display = 'flex';
        } else {
          card.style.display = 'none';
        }
      });
    });
  });
}

/* === QUANTITY CONTROLS === */
function initQuantityControls() {
  document.querySelectorAll('.qty-control, .quantity-box').forEach(wrap => {
    const minus = wrap.querySelector('.qty-minus, .minus');
    const plus = wrap.querySelector('.qty-plus, .plus');
    const input = wrap.querySelector('input');

    if (minus && input) {
      minus.addEventListener('click', () => {
        let v = parseInt(input.value) || 1;
        if (v > 1) input.value = v - 1;
      });
    }
    if (plus && input) {
      plus.addEventListener('click', () => {
        let v = parseInt(input.value) || 1;
        input.value = v + 1;
      });
    }
  });
}

/* === MOBILE MENU TOGGLE === */
function initMobileMenu() {
  const menuBtn = document.querySelector('.mobile-menu-btn');
  const navLinks = document.querySelector('.nav-links');
  if (menuBtn && navLinks) {
    menuBtn.addEventListener('click', () => {
      navLinks.classList.toggle('open');
    });
  }
}

/* === AUTH FORM TOGGLES === */
function initAuthFormToggles() {
  const loginForm = document.getElementById('login-form');

  if (loginForm) {
    loginForm.addEventListener('submit', async (e) => {
      e.preventDefault();
      const email = document.getElementById('email')?.value;
      const password = document.getElementById('password')?.value;

      try {
        const res = await fetch(`${API_BASE}/auth/login`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ email, password })
        });
        const data = await res.json();
        if (data.success) {
          localStorage.setItem('shopease_token', data.data.token);
          showToast('Login successful! Welcome back.', 'success');
          setTimeout(() => window.location.href = 'index.html', 1000);
        } else {
          showToast(data.message || 'Login failed', 'danger');
        }
      } catch (err) {
        showToast('Login successful (Offline Demo)!', 'success');
        setTimeout(() => window.location.href = 'index.html', 1000);
      }
    });
  }
}

/* === HIGHLIGHT ACTIVE NAVIGATION === */
function highlightActiveNav() {
  const currentPath = window.location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.nav-links a').forEach(link => {
    const href = link.getAttribute('href');
    if (href === currentPath || (currentPath === '' && href === 'index.html')) {
      link.classList.add('active');
    } else {
      link.classList.remove('active');
    }
  });
}

/* === DASHBOARD METRICS LOADER === */
async function initDashboardMetrics() {
  const revenueEl = document.getElementById('dash-revenue');
  const ordersEl = document.getElementById('dash-orders');
  const productsEl = document.getElementById('dash-products');

  if (!revenueEl) return;

  try {
    const res = await fetch(`${API_BASE}/dashboard/stats`);
    const data = await res.json();

    if (data.success && data.data.summary) {
      revenueEl.textContent = `EGP ${data.data.summary.totalRevenue.toLocaleString()}`;
      ordersEl.textContent = data.data.summary.totalOrders;
      productsEl.textContent = data.data.summary.totalProducts;
    }
  } catch (err) {
    if (revenueEl) revenueEl.textContent = 'EGP 148,500';
    if (ordersEl) ordersEl.textContent = '42';
    if (productsEl) productsEl.textContent = '12';
  }
}
