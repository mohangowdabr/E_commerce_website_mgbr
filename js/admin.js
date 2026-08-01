/**
 * admin.js — Admin Dashboard Logic
 * SuperShop E-Commerce
 */

document.addEventListener('DOMContentLoaded', () => {
  // Auth guard
  if (!Auth.requireAdmin()) return;

  renderStats();
  renderProductTable();
  bindForm();
  bindSearch();
  updateUserNav();

  // Sidebar mobile toggle
  const sidebarToggle = document.getElementById('sidebar-toggle');
  const sidebar = document.querySelector('.admin-sidebar');
  if (sidebarToggle && sidebar) {
    sidebarToggle.addEventListener('click', () => sidebar.classList.toggle('open'));
  }
});

/* ─── Nav User ─── */
function updateUserNav() {
  const user = Auth.getUser();
  const el = document.getElementById('admin-user-name');
  if (el && user) el.textContent = user.name;
}

/* ─── Stats Cards ─── */
function renderStats() {
  const products = Products.getAll();
  const orders = Orders.getAll();
  const revenue = orders.filter(o => o.status !== 'cancelled').reduce((s, o) => s + o.amount, 0);
  const delivered = orders.filter(o => o.status === 'delivered').length;

  const els = {
    totalProducts: document.getElementById('stat-products'),
    totalRevenue:  document.getElementById('stat-revenue'),
    totalOrders:   document.getElementById('stat-orders'),
    totalDelivered:document.getElementById('stat-delivered'),
  };

  if (els.totalProducts)  Utils.animateCount(els.totalProducts, products.length);
  if (els.totalRevenue)   animatePriceCount(els.totalRevenue, revenue);
  if (els.totalOrders)    Utils.animateCount(els.totalOrders, orders.length);
  if (els.totalDelivered) Utils.animateCount(els.totalDelivered, delivered);
}

function animatePriceCount(el, target, duration = 1500) {
  const start = performance.now();
  const update = (now) => {
    const progress = Math.min((now - start) / duration, 1);
    const ease = 1 - Math.pow(1 - progress, 3);
    el.textContent = Utils.formatPrice(Math.round(ease * target));
    if (progress < 1) requestAnimationFrame(update);
  };
  requestAnimationFrame(update);
}

/* ─── Product Table ─── */
let currentSearch = '';
let editingId = null;

function renderProductTable(filter = '') {
  const tbody = document.getElementById('products-tbody');
  if (!tbody) return;

  let products = Products.getAll();
  if (filter) {
    const q = filter.toLowerCase();
    products = products.filter(p =>
      p.name.toLowerCase().includes(q) ||
      p.category.toLowerCase().includes(q)
    );
  }

  if (products.length === 0) {
    tbody.innerHTML = `
      <tr>
        <td colspan="7" style="padding: 3rem; text-align: center; color: var(--clr-text-faint);">
          <div style="font-size: 2rem; margin-bottom: 0.5rem;">📦</div>
          No products found
        </td>
      </tr>
    `;
    return;
  }

  tbody.innerHTML = products.map((p, i) => `
    <tr style="animation: fadeInUp 0.3s ease ${i * 30}ms both;">
      <td>
        <div style="display:flex; align-items:center; gap:0.75rem;">
          <img src="${p.image}" alt="${p.name}"
            style="width:52px;height:52px;object-fit:cover;border-radius:0.5rem;border:1px solid var(--clr-border);"
            onerror="this.src='https://via.placeholder.com/52x52/1e1b4b/7c3aed?text=IMG'">
          <div>
            <div style="font-weight:600; font-size:0.9rem;">${p.name}</div>
            <div style="font-size:0.75rem; color:var(--clr-text-faint);">ID: ${p.id}</div>
          </div>
        </div>
      </td>
      <td><span class="badge badge-accent">${p.category}</span></td>
      <td>
        <div style="font-weight:700; color:var(--clr-primary-light);">${Utils.formatPrice(p.price)}</div>
        ${p.originalPrice ? `<div style="font-size:0.75rem; color:var(--clr-text-faint); text-decoration:line-through;">${Utils.formatPrice(p.originalPrice)}</div>` : ''}
      </td>
      <td>
        <span style="color:${p.stock < 10 ? 'var(--clr-danger)' : 'var(--clr-success)'}; font-weight:600;">
          ${p.stock}
        </span>
      </td>
      <td>
        <div style="display:flex; align-items:center; gap:4px; color:var(--clr-gold);">
          ★ <span style="color:var(--clr-text); font-weight:600;">${p.rating}</span>
        </div>
      </td>
      <td>${p.badge ? `<span class="badge badge-${p.badgeType || 'neutral'}">${p.badge}</span>` : '<span class="text-faint">—</span>'}</td>
      <td>
        <div style="display:flex; gap:0.5rem;">
          <button class="btn btn-ghost btn-sm" onclick="editProduct('${p.id}')" title="Edit">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"/>
              <path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"/>
            </svg>
            Edit
          </button>
          <button class="btn btn-danger btn-sm" onclick="deleteProduct('${p.id}')" title="Delete">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <polyline points="3 6 5 6 21 6"/><path d="M19 6l-1 14H6L5 6"/>
              <path d="M10 11v6"/><path d="M14 11v6"/>
            </svg>
            Delete
          </button>
        </div>
      </td>
    </tr>
  `).join('');

  // Update count
  const countEl = document.getElementById('products-count');
  if (countEl) countEl.textContent = `${products.length} product${products.length !== 1 ? 's' : ''}`;
}

/* ─── Search ─── */
function bindSearch() {
  const input = document.getElementById('product-search');
  if (!input) return;
  input.addEventListener('input', (e) => {
    currentSearch = e.target.value;
    renderProductTable(currentSearch);
  });
}

/* ─── Form (Add / Edit) ─── */
function bindForm() {
  const form = document.getElementById('product-form');
  const imgInput = document.getElementById('f-image');
  const imgPreview = document.getElementById('img-preview');
  const clearBtn = document.getElementById('form-clear');

  if (!form) return;

  // Image preview
  if (imgInput && imgPreview) {
    imgInput.addEventListener('input', () => {
      const url = imgInput.value.trim();
      if (url) {
        imgPreview.src = url;
        imgPreview.style.display = 'block';
        imgPreview.onerror = () => { imgPreview.style.display = 'none'; };
      } else {
        imgPreview.style.display = 'none';
      }
    });
  }

  // Clear form
  if (clearBtn) {
    clearBtn.addEventListener('click', () => {
      form.reset();
      editingId = null;
      if (imgPreview) imgPreview.style.display = 'none';
      const formTitle = document.getElementById('form-title');
      if (formTitle) formTitle.textContent = 'Add New Product';
      const submitBtn = document.getElementById('form-submit');
      if (submitBtn) submitBtn.textContent = 'Add Product';
    });
  }

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const data = getFormData();
    if (!validateForm(data)) return;

    if (editingId) {
      Products.update(editingId, data);
      Toast.success('Product updated successfully!');
      editingId = null;
    } else {
      Products.add(data);
      Toast.success('Product added successfully!');
    }

    form.reset();
    if (imgPreview) imgPreview.style.display = 'none';
    const formTitle = document.getElementById('form-title');
    if (formTitle) formTitle.textContent = 'Add New Product';
    const submitBtn = document.getElementById('form-submit');
    if (submitBtn) submitBtn.textContent = 'Add Product';

    renderProductTable(currentSearch);
    renderStats();
  });
}

function getFormData() {
  return {
    name:          document.getElementById('f-name')?.value.trim(),
    category:      document.getElementById('f-category')?.value.trim(),
    price:         parseFloat(document.getElementById('f-price')?.value) || 0,
    originalPrice: parseFloat(document.getElementById('f-original-price')?.value) || null,
    image:         document.getElementById('f-image')?.value.trim(),
    description:   document.getElementById('f-description')?.value.trim(),
    stock:         parseInt(document.getElementById('f-stock')?.value) || 0,
    badge:         document.getElementById('f-badge')?.value.trim() || null,
    badgeType:     document.getElementById('f-badge-type')?.value || null,
  };
}

function validateForm(data) {
  if (!data.name) { Toast.error('Product name is required.'); shake('f-name'); return false; }
  if (!data.category) { Toast.error('Category is required.'); shake('f-category'); return false; }
  if (!data.price || data.price <= 0) { Toast.error('Enter a valid price.'); shake('f-price'); return false; }
  if (!data.image) { Toast.error('Image URL is required.'); shake('f-image'); return false; }
  if (!data.stock || data.stock < 0) { Toast.error('Enter valid stock quantity.'); shake('f-stock'); return false; }
  return true;
}

function shake(id) {
  const el = document.getElementById(id);
  if (!el) return;
  el.classList.remove('animate-shake');
  void el.offsetWidth;
  el.classList.add('animate-shake');
  el.addEventListener('animationend', () => el.classList.remove('animate-shake'), { once: true });
}

/* ─── Edit Product ─── */
window.editProduct = function(id) {
  const p = Products.getById(id);
  if (!p) return;
  editingId = id;

  const setVal = (elId, val) => {
    const el = document.getElementById(elId);
    if (el) el.value = val ?? '';
  };

  setVal('f-name', p.name);
  setVal('f-category', p.category);
  setVal('f-price', p.price);
  setVal('f-original-price', p.originalPrice || '');
  setVal('f-image', p.image);
  setVal('f-description', p.description);
  setVal('f-stock', p.stock);
  setVal('f-badge', p.badge || '');
  setVal('f-badge-type', p.badgeType || '');

  const imgPreview = document.getElementById('img-preview');
  if (imgPreview && p.image) { imgPreview.src = p.image; imgPreview.style.display = 'block'; }

  const formTitle = document.getElementById('form-title');
  if (formTitle) formTitle.textContent = 'Edit Product';
  const submitBtn = document.getElementById('form-submit');
  if (submitBtn) submitBtn.textContent = 'Update Product';

  // Scroll to form
  document.getElementById('product-form')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
};

/* ─── Delete Product ─── */
window.deleteProduct = function(id) {
  const p = Products.getById(id);
  if (!p) return;
  if (!confirm(`Delete "${p.name}"? This cannot be undone.`)) return;
  Products.delete(id);
  Toast.success('Product deleted.');
  renderProductTable(currentSearch);
  renderStats();
};
