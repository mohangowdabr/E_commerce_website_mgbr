/**
 * sales.js — Daily Sales Dashboard Logic
 * SuperShop E-Commerce
 */

document.addEventListener('DOMContentLoaded', () => {
  // Auth guard
  if (!Auth.requireAdmin()) return;

  updateUserNav();
  renderKPIs();
  renderChart();
  renderOrdersTable();
  bindDateFilter();
  bindExport();

  // Sidebar mobile toggle
  const sidebarToggle = document.getElementById('sidebar-toggle');
  const sidebar = document.querySelector('.admin-sidebar');
  if (sidebarToggle && sidebar) {
    sidebarToggle.addEventListener('click', () => sidebar.classList.toggle('open'));
  }
});

function updateUserNav() {
  const user = Auth.getUser();
  const el = document.getElementById('admin-user-name');
  if (el && user) el.textContent = user.name;
}

/* ─── KPI Cards ─── */
function renderKPIs() {
  const orders = Orders.getAll();
  const allRevenue = orders.filter(o => o.status !== 'cancelled').reduce((s, o) => s + o.amount, 0);
  const todayRevenue = Orders.todayRevenue();
  const todayCount = Orders.todayOrders().length;
  const pendingCount = orders.filter(o => o.status === 'processing' || o.status === 'shipped').length;

  const kpis = [
    { id: 'kpi-today-rev', val: todayRevenue, prefix: '₹', suffix: '' },
    { id: 'kpi-today-orders', val: todayCount, prefix: '', suffix: '' },
    { id: 'kpi-total-rev', val: allRevenue, prefix: '₹', suffix: '' },
    { id: 'kpi-pending', val: pendingCount, prefix: '', suffix: '' },
  ];

  kpis.forEach(({ id, val, prefix }) => {
    const el = document.getElementById(id);
    if (!el) return;
    if (prefix === '₹') {
      animatePriceCount(el, val);
    } else {
      Utils.animateCount(el, val);
    }
  });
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

/* ─── Chart ─── */
let chartInstance = null;

function renderChart(filter = null) {
  const canvas = document.getElementById('sales-chart');
  if (!canvas) return;

  const ctx = canvas.getContext('2d');
  const weekly = Orders.weeklyRevenue();

  const labels = weekly.map(d => {
    const date = new Date(d.date);
    return date.toLocaleDateString('en-IN', { weekday: 'short', day: 'numeric' });
  });
  const data = weekly.map(d => d.revenue);
  const maxVal = Math.max(...data, 1);

  // Size canvas
  const wrap = canvas.parentElement;
  canvas.width  = wrap.offsetWidth;
  canvas.height = wrap.offsetHeight || 260;

  const W = canvas.width;
  const H = canvas.height;
  const PAD = { top: 20, right: 20, bottom: 50, left: 70 };
  const chartW = W - PAD.left - PAD.right;
  const chartH = H - PAD.top - PAD.bottom;
  const barW = Math.min((chartW / data.length) * 0.55, 60);
  const gap = chartW / data.length;

  ctx.clearRect(0, 0, W, H);

  // Background grid
  ctx.strokeStyle = 'rgba(255,255,255,0.05)';
  ctx.lineWidth = 1;
  const gridLines = 5;
  for (let i = 0; i <= gridLines; i++) {
    const y = PAD.top + (chartH / gridLines) * i;
    ctx.beginPath();
    ctx.moveTo(PAD.left, y);
    ctx.lineTo(PAD.left + chartW, y);
    ctx.stroke();
    // Label
    const val = maxVal - (maxVal / gridLines) * i;
    ctx.fillStyle = 'rgba(148,163,184,0.7)';
    ctx.font = '11px Inter, sans-serif';
    ctx.textAlign = 'right';
    ctx.fillText(val >= 1000 ? '₹' + (val / 1000).toFixed(0) + 'k' : '₹' + val.toFixed(0), PAD.left - 8, y + 4);
  }

  // Bars with animation
  let frame = 0;
  const ANIM_FRAMES = 45;

  const animateBars = () => {
    ctx.clearRect(0, 0, W, H);

    // Redraw grid
    ctx.strokeStyle = 'rgba(255,255,255,0.05)';
    ctx.lineWidth = 1;
    for (let i = 0; i <= gridLines; i++) {
      const y = PAD.top + (chartH / gridLines) * i;
      ctx.beginPath();
      ctx.moveTo(PAD.left, y);
      ctx.lineTo(PAD.left + chartW, y);
      ctx.stroke();
      const val = maxVal - (maxVal / gridLines) * i;
      ctx.fillStyle = 'rgba(148,163,184,0.7)';
      ctx.font = '11px Inter, sans-serif';
      ctx.textAlign = 'right';
      ctx.fillText(val >= 1000 ? '₹' + (val / 1000).toFixed(0) + 'k' : '₹' + val.toFixed(0), PAD.left - 8, y + 4);
    }

    const progress = Math.min(frame / ANIM_FRAMES, 1);
    const ease = 1 - Math.pow(1 - progress, 3);

    data.forEach((val, i) => {
      const x = PAD.left + gap * i + gap / 2 - barW / 2;
      const barH = (val / maxVal) * chartH * ease;
      const y = PAD.top + chartH - barH;

      // Gradient fill
      const grad = ctx.createLinearGradient(0, y, 0, PAD.top + chartH);
      grad.addColorStop(0, 'rgba(124,58,237,0.9)');
      grad.addColorStop(1, 'rgba(6,182,212,0.3)');

      // Glow
      ctx.shadowColor = 'rgba(124,58,237,0.5)';
      ctx.shadowBlur = 15;

      // Rounded top bar
      const radius = Math.min(6, barW / 2);
      ctx.beginPath();
      ctx.moveTo(x + radius, y);
      ctx.lineTo(x + barW - radius, y);
      ctx.quadraticCurveTo(x + barW, y, x + barW, y + radius);
      ctx.lineTo(x + barW, y + barH);
      ctx.lineTo(x, y + barH);
      ctx.lineTo(x, y + radius);
      ctx.quadraticCurveTo(x, y, x + radius, y);
      ctx.closePath();
      ctx.fillStyle = grad;
      ctx.fill();

      ctx.shadowBlur = 0;

      // X label
      ctx.fillStyle = 'rgba(148,163,184,0.9)';
      ctx.font = '11px Inter, sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText(labels[i], x + barW / 2, PAD.top + chartH + 22);

      // Value label on bar
      if (val > 0 && progress > 0.7) {
        ctx.fillStyle = 'rgba(255,255,255,0.8)';
        ctx.font = 'bold 11px Inter, sans-serif';
        ctx.fillText(val >= 1000 ? '₹' + (val / 1000).toFixed(0) + 'k' : '₹' + val, x + barW / 2, y - 6);
      }
    });

    if (frame < ANIM_FRAMES) {
      frame++;
      requestAnimationFrame(animateBars);
    }
  };

  requestAnimationFrame(animateBars);
}

/* ─── Orders Table ─── */
let currentDateFilter = '';

function renderOrdersTable(dateFilter = '') {
  const tbody = document.getElementById('orders-tbody');
  if (!tbody) return;

  let orders = Orders.getAll();
  if (dateFilter) orders = orders.filter(o => o.date === dateFilter);

  if (orders.length === 0) {
    tbody.innerHTML = `
      <tr>
        <td colspan="6" style="padding:2.5rem; text-align:center; color:var(--clr-text-faint);">
          <div style="font-size:2rem; margin-bottom:0.5rem;">📋</div>
          No orders found for this date
        </td>
      </tr>
    `;
    return;
  }

  tbody.innerHTML = orders.map((o, i) => `
    <tr style="animation: fadeInUp 0.3s ease ${i * 25}ms both;">
      <td><span style="font-family:var(--font-display); font-weight:700; color:var(--clr-primary-light);">${o.id}</span></td>
      <td>
        <div style="font-weight:600;">${o.customer}</div>
      </td>
      <td style="color:var(--clr-text-muted);">${o.product}</td>
      <td><span style="font-weight:700; color:var(--clr-text);">${Utils.formatPrice(o.amount)}</span></td>
      <td>${Utils.formatDate(o.date)}</td>
      <td>${Utils.statusBadge(o.status)}</td>
    </tr>
  `).join('');

  // Summary
  const total = orders.filter(o => o.status !== 'cancelled').reduce((s, o) => s + o.amount, 0);
  const summaryEl = document.getElementById('orders-summary');
  if (summaryEl) {
    summaryEl.textContent = `${orders.length} orders · Total: ${Utils.formatPrice(total)}`;
  }
}

/* ─── Date Filter ─── */
function bindDateFilter() {
  const input = document.getElementById('date-filter');
  if (!input) return;

  // Default to today
  input.value = new Date().toISOString().split('T')[0];
  renderOrdersTable(input.value);

  input.addEventListener('change', (e) => {
    currentDateFilter = e.target.value;
    renderOrdersTable(currentDateFilter);
  });

  const clearBtn = document.getElementById('clear-date');
  if (clearBtn) {
    clearBtn.addEventListener('click', () => {
      input.value = '';
      currentDateFilter = '';
      renderOrdersTable('');
    });
  }
}

/* ─── Export CSV ─── */
function bindExport() {
  const btn = document.getElementById('export-csv');
  if (!btn) return;

  btn.addEventListener('click', () => {
    let orders = Orders.getAll();
    if (currentDateFilter) orders = orders.filter(o => o.date === currentDateFilter);

    const headers = ['Order ID', 'Customer', 'Product', 'Amount', 'Date', 'Status'];
    const rows = orders.map(o => [
      o.id, o.customer, o.product,
      o.amount, o.date, o.status
    ]);

    const csv = [headers, ...rows].map(r => r.join(',')).join('\n');
    const blob = new Blob([csv], { type: 'text/csv' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `sales_${currentDateFilter || 'all'}_${Date.now()}.csv`;
    a.click();
    URL.revokeObjectURL(url);
    Toast.success('CSV exported successfully!');
  });
}
