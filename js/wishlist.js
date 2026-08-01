/**
 * ═══════════════════════════════════════════════
 *  WISHLIST SYSTEM
 * ═══════════════════════════════════════════════
 */

const Wishlist = {
  KEY: 'ss_wishlist',

  getAll() {
    return Store.get(this.KEY, []);
  },

  has(productId) {
    return this.getAll().some(item => item.id === productId);
  },

  add(productId) {
    const product = Products.getById(productId);
    if (!product) return;
    const list = this.getAll();
    if (!list.find(i => i.id === productId)) {
      list.unshift({
        id: productId,
        addedAt: Date.now(),
        alertPriceDrop: true
      });
      Store.set(this.KEY, list);
      this.updateUI();
      Toast.success(`Added ${product.name} to wishlist ❤️`);
      
      // Heart animation
      this.playHeartAnimation();
    }
  },

  remove(productId) {
    const list = this.getAll().filter(i => i.id !== productId);
    Store.set(this.KEY, list);
    this.updateUI();
  },

  toggle(productId, btnElement) {
    if (this.has(productId)) {
      this.remove(productId);
      if (btnElement) {
        btnElement.classList.remove('active');
        btnElement.innerHTML = '♡';
      }
    } else {
      this.add(productId);
      if (btnElement) {
        btnElement.classList.add('active');
        btnElement.innerHTML = '❤️';
      }
    }
  },

  toggleAlert(productId, checked) {
    const list = this.getAll();
    const item = list.find(i => i.id === productId);
    if (item) {
      item.alertPriceDrop = checked;
      Store.set(this.KEY, list);
    }
  },

  count() {
    return this.getAll().length;
  },

  updateUI() {
    // Update badge in nav if it exists
    const badge = document.getElementById('wishlist-badge');
    if (badge) {
      const c = this.count();
      badge.textContent = c;
      badge.style.display = c > 0 ? 'inline-flex' : 'none';
      
      // pulse animation
      if (c > 0) {
        badge.style.transform = 'scale(1.3)';
        setTimeout(() => badge.style.transform = 'scale(1)', 200);
      }
    }
    
    // Update all heart buttons on page
    document.querySelectorAll('.wishlist-btn').forEach(btn => {
      const id = btn.getAttribute('data-id');
      if (id) {
        if (this.has(id)) {
          btn.classList.add('active');
          btn.innerHTML = '❤️';
        } else {
          btn.classList.remove('active');
          btn.innerHTML = '♡';
        }
      }
    });
  },

  playHeartAnimation() {
    const heart = document.createElement('div');
    heart.innerHTML = '❤️';
    heart.style.cssText = `
      position: fixed; top: 50%; left: 50%;
      transform: translate(-50%, -50%) scale(0);
      font-size: 8rem; z-index: 9999;
      pointer-events: none;
      filter: drop-shadow(0 0 20px rgba(239, 68, 68, 0.5));
      animation: heart-pop 0.8s cubic-bezier(0.175, 0.885, 0.32, 1.275) forwards;
    `;
    document.body.appendChild(heart);
    
    if (!document.getElementById('heart-pop-style')) {
      const s = document.createElement('style');
      s.id = 'heart-pop-style';
      s.textContent = `@keyframes heart-pop {
        0% { transform: translate(-50%, -50%) scale(0); opacity: 0; }
        50% { transform: translate(-50%, -50%) scale(1.2); opacity: 1; }
        100% { transform: translate(-50%, -50%) scale(1.5); opacity: 0; }
      }`;
      document.head.appendChild(s);
    }
    
    setTimeout(() => heart.remove(), 1000);
  },

  init() {
    document.addEventListener('DOMContentLoaded', () => {
      this.updateUI();
    });
  }
};

Wishlist.init();
