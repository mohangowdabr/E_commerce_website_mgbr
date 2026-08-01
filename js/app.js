/**
 * app.js — Core Application Logic
 * SuperShop E-Commerce
 * Handles: products, cart, auth state, toast, scroll-reveal
 */

/* ══════════════════════════════════════════
   DATA STORE
══════════════════════════════════════════ */

const DEFAULT_PRODUCTS = [
  {
    id: 'p1',
    name: 'Quantum Noise-Cancelling Headphones',
    category: 'Electronics',
    price: 18999,
    originalPrice: 24999,
    image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=600&auto=format',
    description: 'Premium wireless headphones with AI-powered noise cancellation and 40-hour battery life.',
    stock: 15,
    rating: 4.8,
    reviews: 342,
    badge: 'Best Seller',
    badgeType: 'gold',
    createdAt: Date.now() - 86400000 * 10,
  },
  {
    id: 'p2',
    name: 'Cyberpunk Mechanical Keyboard',
    category: 'Electronics',
    price: 12499,
    originalPrice: 15999,
    image: 'https://images.unsplash.com/photo-1541140532154-b024d705b90a?w=600&auto=format',
    description: 'RGB backlit mechanical keyboard with custom switches and aluminum frame.',
    stock: 8,
    rating: 4.7,
    reviews: 198,
    badge: 'Hot',
    badgeType: 'danger',
    createdAt: Date.now() - 86400000 * 7,
  },
  {
    id: 'p3',
    name: 'Ultra-Slim Pro Laptop Stand',
    category: 'Accessories',
    price: 3499,
    originalPrice: 4999,
    image: 'https://images.unsplash.com/photo-1593642632559-0c6d3fc62b89?w=600&auto=format',
    description: 'Adjustable aluminum laptop stand with cable management and heat dissipation vents.',
    stock: 42,
    rating: 4.6,
    reviews: 127,
    badge: 'Sale',
    badgeType: 'success',
    createdAt: Date.now() - 86400000 * 5,
  },
  {
    id: 'p4',
    name: 'Holographic Smart Watch',
    category: 'Wearables',
    price: 22999,
    originalPrice: 29999,
    image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=600&auto=format',
    description: 'Next-gen smartwatch with health monitoring, GPS, and 5-day battery.',
    stock: 20,
    rating: 4.9,
    reviews: 512,
    badge: 'New',
    badgeType: 'accent',
    createdAt: Date.now() - 86400000 * 2,
  },
  {
    id: 'p5',
    name: 'Crystal Lens Camera',
    category: 'Photography',
    price: 54999,
    originalPrice: 69999,
    image: 'https://images.unsplash.com/photo-1516035069371-29a1b244cc32?w=600&auto=format',
    description: 'Mirrorless camera with 45MP sensor and 8K video recording capability.',
    stock: 5,
    rating: 4.9,
    reviews: 89,
    badge: 'Premium',
    badgeType: 'primary',
    createdAt: Date.now() - 86400000 * 1,
  },
  {
    id: 'p6',
    name: 'Ergonomic Mesh Chair',
    category: 'Furniture',
    price: 28999,
    originalPrice: 35999,
    image: 'https://images.unsplash.com/photo-1596162954151-cdcb4c0f70a8?w=600&auto=format',
    description: 'Lumbar-support office chair with 4D armrests and breathable mesh back.',
    stock: 12,
    rating: 4.7,
    reviews: 203,
    badge: null,
    badgeType: null,
    createdAt: Date.now() - 86400000 * 3,
  },
  {
    id: 'p7',
    name: 'Wireless Charging Pad Pro',
    category: 'Accessories',
    price: 2999,
    originalPrice: 3999,
    image: 'https://images.unsplash.com/photo-1587837073080-448bc6a2329b?w=600&auto=format',
    description: 'Triple-device wireless charger with 15W fast charging and LED indicator.',
    stock: 60,
    rating: 4.5,
    reviews: 445,
    badge: 'Sale',
    badgeType: 'success',
    createdAt: Date.now() - 86400000 * 4,
  },
  {
    id: 'p8',
    name: 'Immersive VR Headset',
    category: 'Electronics',
    price: 39999,
    originalPrice: 49999,
    image: 'https://images.unsplash.com/photo-1622979135225-d2ba269cf1ac?w=600&auto=format',
    description: 'Standalone VR headset with eye tracking and 4K per-eye resolution.',
    stock: 7,
    rating: 4.8,
    reviews: 156,
    badge: 'Hot',
    badgeType: 'danger',
    createdAt: Date.now(),
  },
];

const DEFAULT_ORDERS = [
  { id: 'ORD-001', customer: 'Ravi Kumar',    product: 'Quantum Headphones',    amount: 18999, status: 'delivered', date: today(-1) },
  { id: 'ORD-002', customer: 'Priya Sharma',  product: 'Holographic Smartwatch', amount: 22999, status: 'shipped',   date: today(-1) },
  { id: 'ORD-003', customer: 'Arjun Nair',    product: 'Mechanical Keyboard',    amount: 12499, status: 'processing',date: today(0) },
  { id: 'ORD-004', customer: 'Sneha Patel',   product: 'Crystal Lens Camera',    amount: 54999, status: 'delivered', date: today(-2) },
  { id: 'ORD-005', customer: 'Dev Raj',        product: 'VR Headset',             amount: 39999, status: 'shipped',   date: today(0) },
  { id: 'ORD-006', customer: 'Meera Iyer',    product: 'Ergonomic Chair',        amount: 28999, status: 'cancelled', date: today(-3) },
  { id: 'ORD-007', customer: 'Kiran Singh',   product: 'Laptop Stand',           amount: 3499,  status: 'delivered', date: today(-1) },
  { id: 'ORD-008', customer: 'Ananya Gupta',  product: 'Charging Pad Pro',       amount: 2999,  status: 'processing',date: today(0) },
];

function today(offsetDays = 0) {
  const d = new Date();
  d.setDate(d.getDate() + offsetDays);
  return d.toISOString().split('T')[0];
}

/* ══════════════════════════════════════════
   STORE (localStorage wrapper)
══════════════════════════════════════════ */

const Store = {
  get(key, fallback = null) {
    try { return JSON.parse(localStorage.getItem(key)) ?? fallback; }
    catch { return fallback; }
  },
  set(key, val) {
    try { localStorage.setItem(key, JSON.stringify(val)); } catch {}
  },
};

/* ══════════════════════════════════════════
   PRODUCT MANAGER
══════════════════════════════════════════ */

const Products = {
  KEY: 'ss_products',

  getAll() {
    // If client has provided MY_PRODUCTS, use that as the base
    const baseProducts = window.MY_PRODUCTS || DEFAULT_PRODUCTS;
    const stored = Store.get(this.KEY);
    if (!stored || stored.length === 0 || window.MY_PRODUCTS) {
      Store.set(this.KEY, baseProducts);
      return baseProducts;
    }
    return stored;
  },

  getById(id) {
    return this.getAll().find(p => p.id === id) || null;
  },

  add(product) {
    const list = this.getAll();
    const newProduct = {
      ...product,
      id: 'p' + Date.now(),
      rating: parseFloat((Math.random() * 1 + 4).toFixed(1)),
      reviews: 0,
      createdAt: Date.now(),
    };
    list.unshift(newProduct);
    Store.set(this.KEY, list);
    return newProduct;
  },

  update(id, updates) {
    const list = this.getAll();
    const idx = list.findIndex(p => p.id === id);
    if (idx === -1) return null;
    list[idx] = { ...list[idx], ...updates };
    Store.set(this.KEY, list);
    return list[idx];
  },

  delete(id) {
    const list = this.getAll().filter(p => p.id !== id);
    Store.set(this.KEY, list);
  },

  getCategories() {
    return ['All', ...new Set(this.getAll().map(p => p.category))];
  },
};

/* ══════════════════════════════════════════
   CART MANAGER
══════════════════════════════════════════ */

const Cart = {
  KEY: 'ss_cart',

  getAll() { return Store.get(this.KEY, []); },

  add(productId, qty = 1) {
    const product = Products.getById(productId);
    if (!product) return;
    const cart = this.getAll();
    const existing = cart.find(i => i.id === productId);
    if (existing) {
      existing.qty = Math.min(existing.qty + qty, product.stock);
    } else {
      cart.push({ id: productId, qty });
    }
    Store.set(this.KEY, cart);
    this.onUpdate();
  },

  remove(productId) {
    Store.set(this.KEY, this.getAll().filter(i => i.id !== productId));
    this.onUpdate();
  },

  setQty(productId, qty) {
    const cart = this.getAll();
    const item = cart.find(i => i.id === productId);
    if (!item) return;
    if (qty <= 0) { this.remove(productId); return; }
    item.qty = qty;
    Store.set(this.KEY, cart);
    this.onUpdate();
  },

  clear() {
    Store.set(this.KEY, []);
    this.onUpdate();
  },

  count() { return this.getAll().reduce((s, i) => s + i.qty, 0); },

  total() {
    return this.getAll().reduce((sum, i) => {
      const p = Products.getById(i.id);
      return sum + (p ? p.price * i.qty : 0);
    }, 0);
  },

  items() {
    return this.getAll().map(i => {
      const p = Products.getById(i.id);
      return p ? { ...p, qty: i.qty } : null;
    }).filter(Boolean);
  },

  onUpdate() {
    document.dispatchEvent(new CustomEvent('cart:updated'));
  },
};

/* ══════════════════════════════════════════
   AUTH MANAGER
══════════════════════════════════════════ */

const Auth = {
  KEY: 'ss_auth',

  USERS: {
    admin: { password: 'admin123', role: 'admin', name: 'Admin' },
    customer: { password: 'shop123', role: 'customer', name: 'Guest Shopper' },
  },

  login(username, password) {
    const user = this.USERS[username.toLowerCase()];
    if (user && user.password === password) {
      Store.set(this.KEY, { username, role: user.role, name: user.name, loginAt: Date.now() });
      return { success: true, role: user.role };
    }
    return { success: false };
  },

  logout() {
    Store.set(this.KEY, null);
    window.location.href = 'login.html';
  },

  getUser() { return Store.get(this.KEY); },
  isLoggedIn() { return !!this.getUser(); },
  isAdmin() { return this.getUser()?.role === 'admin'; },

  requireLogin(redirectTo = 'login.html') {
    if (!this.isLoggedIn()) { window.location.href = redirectTo; return false; }
    return true;
  },

  requireAdmin(redirectTo = 'login.html') {
    if (!this.isAdmin()) { window.location.href = redirectTo; return false; }
    return true;
  },
};

/* ══════════════════════════════════════════
   ORDERS MANAGER (Enhanced)
══════════════════════════════════════════ */

const Orders = {
  KEY: 'ss_orders',
  KEY_MY: 'ss_my_orders',

  getAll() {
    const stored = Store.get(this.KEY);
    if (!stored) { Store.set(this.KEY, DEFAULT_ORDERS); return DEFAULT_ORDERS; }
    return stored;
  },

  getMy() { return Store.get(this.KEY_MY, []); },

  _genId() {
    const c = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
    return 'SS' + Array.from({length: 8}, () => c[Math.floor(Math.random() * c.length)]).join('');
  },

  buildTimeline(orderedAt, status) {
    const statuses = ['placed','confirmed','packed','shipped','out_for_delivery','delivered'];
    const labels   = { placed:'Order Placed', confirmed:'Order Confirmed', packed:'Packed & Ready', shipped:'Shipped', out_for_delivery:'Out for Delivery', delivered:'Delivered' };
    const icons    = { placed:'📋', confirmed:'✅', packed:'📦', shipped:'🚚', out_for_delivery:'🛵', delivered:'🎉' };
    const hours    = [0, 0.5, 6, 24, 48, 72];
    const base     = new Date(orderedAt || Date.now());
    const statusMap = { processing:'placed', placed:'placed', confirmed:'confirmed', packed:'packed', shipped:'shipped', out_for_delivery:'out_for_delivery', delivered:'delivered' };
    const currentIdx = statuses.indexOf(statusMap[status] || 'placed');
    return statuses.map((s, i) => {
      const t = new Date(base.getTime() + hours[i] * 3600000);
      return { status: s, label: labels[s], icon: icons[s], done: i <= currentIdx, active: i === currentIdx,
        time: t.toLocaleString('en-IN', { day:'2-digit', month:'short', hour:'2-digit', minute:'2-digit' }) };
    });
  },

  place({ address, payment, items, note }) {
    const subtotal    = items.reduce((s, i) => s + i.price * i.qty, 0);
    const deliveryFee = subtotal >= 499 ? 0 : 40;
    const discount    = Math.round(subtotal * 0.05);
    const amount      = subtotal - discount + deliveryFee;
    const orderId     = this._genId();
    const now         = new Date().toISOString();
    const estDel      = (() => { const d = new Date(); d.setDate(d.getDate() + (payment.method === 'cod' ? 5 : 3)); return d.toLocaleDateString('en-IN', { weekday:'long', day:'numeric', month:'long' }); })();

    const order = {
      id: orderId, customer: address.name, phone: address.phone, email: address.email,
      address, payment, note,
      items: items.map(i => ({ id: i.id, name: i.name, price: i.price, qty: i.qty, image: i.image, category: i.category })),
      product: items.length === 1 ? items[0].name : `${items[0].name} + ${items.length - 1} more`,
      amount, subtotal, deliveryFee, discount,
      status: 'placed', date: now.split('T')[0], orderedAt: now,
      estimatedDelivery: estDel,
      courier: 'SuperShip Express',
      trackingId: 'TRK' + Math.random().toString(36).substr(2,9).toUpperCase(),
    };

    const myOrders = this.getMy();
    myOrders.unshift(order);
    Store.set(this.KEY_MY, myOrders);

    const allOrders = this.getAll();
    allOrders.unshift({ ...order, status: 'processing' });
    Store.set(this.KEY, allOrders);

    return order;
  },

  add(order) {
    const list = this.getAll();
    const newOrder = { ...order, id: 'ORD-' + String(list.length + 1).padStart(3,'0'), date: today(0), status: 'processing' };
    list.unshift(newOrder);
    Store.set(this.KEY, list);
    return newOrder;
  },

  todayOrders()  { const t = today(0); return this.getAll().filter(o => o.date === t); },
  todayRevenue() { return this.todayOrders().filter(o => o.status !== 'cancelled').reduce((s,o) => s + o.amount, 0); },
  weeklyRevenue() {
    const result = [];
    for (let i = 6; i >= 0; i--) {
      const d = today(-i);
      const rev = this.getAll().filter(o => o.date === d && o.status !== 'cancelled').reduce((s,o) => s + o.amount, 0);
      result.push({ date: d, revenue: rev });
    }
    return result;
  },
};


/* ══════════════════════════════════════════
   TOAST SYSTEM
══════════════════════════════════════════ */

const Toast = {
  container: null,

  init() {
    if (document.getElementById('toast-container')) {
      this.container = document.getElementById('toast-container');
      return;
    }
    this.container = document.createElement('div');
    this.container.className = 'toast-container';
    this.container.id = 'toast-container';
    document.body.appendChild(this.container);
  },

  show(message, type = 'info', duration = 3500) {
    if (!this.container) this.init();
    const icons = { success: '✓', error: '✕', info: 'ℹ', warning: '⚠' };
    const toast = document.createElement('div');
    toast.className = `toast ${type}`;
    toast.innerHTML = `
      <span style="font-size:1.1rem; font-weight:700;">${icons[type] || icons.info}</span>
      <span>${message}</span>
    `;
    this.container.appendChild(toast);
    setTimeout(() => {
      toast.classList.add('exit');
      toast.addEventListener('animationend', () => toast.remove());
    }, duration);
  },

  success(msg) { this.show(msg, 'success'); },
  error(msg)   { this.show(msg, 'error'); },
  info(msg)    { this.show(msg, 'info'); },
  warning(msg) { this.show(msg, 'warning'); },
};

/* ══════════════════════════════════════════
   HELPERS
══════════════════════════════════════════ */

const Utils = {
  formatPrice(n) {
    return '₹' + n.toLocaleString('en-IN');
  },

  formatDate(dateStr) {
    const d = new Date(dateStr);
    return d.toLocaleDateString('en-IN', { day: '2-digit', month: 'short', year: 'numeric' });
  },

  discount(original, current) {
    if (!original || original <= current) return null;
    return Math.round((1 - current / original) * 100);
  },

  stars(rating) {
    const full = Math.floor(rating);
    const half = rating % 1 >= 0.5;
    let s = '';
    for (let i = 0; i < 5; i++) {
      if (i < full) s += '<span class="star full">★</span>';
      else if (i === full && half) s += '<span class="star half">½</span>';
      else s += '<span class="star empty">☆</span>';
    }
    return s;
  },

  statusBadge(status) {
    const map = {
      delivered:  { cls: 'success', label: 'Delivered' },
      shipped:    { cls: 'accent',  label: 'Shipped' },
      processing: { cls: 'warning', label: 'Processing' },
      cancelled:  { cls: 'danger',  label: 'Cancelled' },
    };
    const { cls, label } = map[status] || { cls: 'neutral', label: status };
    return `<span class="badge badge-${cls}">${label}</span>`;
  },

  animateCount(el, target, duration = 1200) {
    const start = performance.now();
    const from = 0;
    const update = (now) => {
      const progress = Math.min((now - start) / duration, 1);
      const ease = 1 - Math.pow(1 - progress, 3); // ease out cubic
      el.textContent = Math.round(from + ease * (target - from)).toLocaleString('en-IN');
      if (progress < 1) requestAnimationFrame(update);
    };
    requestAnimationFrame(update);
  },

  scrollReveal() {
    const els = document.querySelectorAll('[data-reveal]');
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(e => {
        if (e.isIntersecting) {
          const delay = e.target.dataset.delay || 0;
          setTimeout(() => e.target.classList.add('revealed'), parseInt(delay));
          observer.unobserve(e.target);
        }
      });
    }, { threshold: 0.1 });
    els.forEach(el => observer.observe(el));
  },

  ripple(el) {
    el.addEventListener('click', (e) => {
      const rect = el.getBoundingClientRect();
      const r = document.createElement('span');
      r.className = 'ripple';
      const size = Math.max(rect.width, rect.height);
      r.style.cssText = `width:${size}px;height:${size}px;left:${e.clientX-rect.left-size/2}px;top:${e.clientY-rect.top-size/2}px`;
      el.appendChild(r);
      r.addEventListener('animationend', () => r.remove());
    });
    el.classList.add('ripple-container');
  },
};

/* ══════════════════════════════════════════
   NAVBAR SCROLL EFFECT
══════════════════════════════════════════ */

document.addEventListener('DOMContentLoaded', () => {
  Toast.init();
  Utils.scrollReveal();

  // Navbar scroll
  const navbar = document.querySelector('.navbar');
  if (navbar) {
    const onScroll = () => navbar.classList.toggle('scrolled', window.scrollY > 20);
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
  }

  // Nav user info
  const userEl = document.getElementById('nav-user');
  if (userEl) {
    const user = Auth.getUser();
    if (user) {
      userEl.textContent = user.name;
      userEl.style.display = 'inline-flex';
    }
  }
});

// Export to window
window.Store   = Store;
window.Products = Products;
window.Cart    = Cart;
window.Auth    = Auth;
window.Orders  = Orders;
window.Toast   = Toast;
window.Utils   = Utils;
