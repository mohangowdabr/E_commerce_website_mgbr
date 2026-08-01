/**
 * ═══════════════════════════════════════════════
 *  Live Activity Feed — SuperShop
 *  Shows real-time purchase/viewing notifications
 * ═══════════════════════════════════════════════
 */

(function () {
  'use strict';

  const NAMES = [
    'Priya','Rahul','Anjali','Vikram','Kavya','Arjun','Sneha','Rohan','Divya','Kiran',
    'Meera','Aditya','Pooja','Siddharth','Neha','Amit','Riya','Deepak','Swati','Nikhil'
  ];

  const CITIES = [
    'Mumbai','Delhi','Bengaluru','Hyderabad','Chennai','Pune','Kolkata',
    'Ahmedabad','Jaipur','Surat','Lucknow','Nagpur','Bhopal','Indore'
  ];

  const EVENTS = [
    { type: 'purchase', icon: '🛒', template: (name, city, product) =>
      `<strong>${name}</strong> from ${city} just ordered <em>${product}</em>` },
    { type: 'viewing',  icon: '👀', template: (count, product) =>
      `<strong>${count} people</strong> are viewing <em>${product}</em> right now` },
    { type: 'review',   icon: '⭐', template: (name, product, stars) =>
      `<strong>${name}</strong> rated <em>${product}</em> ${stars} stars!` },
    { type: 'wishlist', icon: '❤️', template: (name, product) =>
      `<strong>${name}</strong> wishlisted <em>${product}</em>` },
    { type: 'lowstock', icon: '🔥', template: (product, left) =>
      `Only <strong>${left} left</strong> in stock — <em>${product}</em>!` },
  ];

  let container = null;
  let productNames = [];
  let feedInterval = null;

  function rand(arr) { return arr[Math.floor(Math.random() * arr.length)]; }
  function randInt(min, max) { return Math.floor(Math.random() * (max - min + 1)) + min; }

  function getProductNames() {
    try {
      const prods = Products ? Products.getAll() : [];
      if (prods.length) return prods.map(p => p.name.split(' ').slice(0, 3).join(' '));
    } catch(e) {}
    return ['Quantum Headphones','Cyberpunk Keyboard','Smart Watch Pro','Gaming Mouse','Laptop Stand'];
  }

  function buildContainer() {
    const div = document.createElement('div');
    div.id = 'live-feed-container';
    div.style.cssText = `
      position: fixed;
      bottom: 155px;
      left: 20px;
      z-index: 900;
      width: 300px;
      pointer-events: none;
      display: flex;
      flex-direction: column;
      gap: 8px;
    `;
    document.body.appendChild(div);
    container = div;

    // CSS
    if (!document.getElementById('live-feed-style')) {
      const style = document.createElement('style');
      style.id = 'live-feed-style';
      style.textContent = `
        .live-feed-toast {
          background: rgba(10, 14, 24, 0.92);
          backdrop-filter: blur(20px);
          border: 1px solid rgba(255,255,255,0.1);
          border-radius: 14px;
          padding: 0.65rem 0.9rem;
          display: flex;
          align-items: flex-start;
          gap: 0.6rem;
          pointer-events: all;
          animation: lf-in 0.4s ease both;
          box-shadow: 0 8px 30px rgba(0,0,0,0.4);
          max-width: 100%;
        }
        .live-feed-toast.removing { animation: lf-out 0.4s ease both; }
        @keyframes lf-in {
          from { opacity: 0; transform: translateX(-30px); }
          to   { opacity: 1; transform: translateX(0); }
        }
        @keyframes lf-out {
          from { opacity: 1; transform: translateX(0); }
          to   { opacity: 0; transform: translateX(-30px); }
        }
        .lf-icon {
          font-size: 1.2rem;
          flex-shrink: 0;
          line-height: 1;
          margin-top: 1px;
        }
        .lf-text {
          font-size: 0.8rem;
          line-height: 1.45;
          color: rgba(226,232,240,0.9);
        }
        .lf-text strong { color: white; }
        .lf-text em { color: rgba(167,139,250,1); font-style: normal; }
        .lf-time {
          font-size: 0.68rem;
          color: rgba(255,255,255,0.3);
          margin-top: 2px;
        }
        @media (max-width: 600px) {
          #live-feed-container {
            left: 8px;
            bottom: 145px;
            width: calc(100vw - 120px);
          }
        }
      `;
      document.head.appendChild(style);
    }
  }

  function showFeedItem() {
    if (!container || document.hidden) return;
    if (container.children.length >= 3) return; // max 3 visible

    productNames = getProductNames();
    const event = rand(EVENTS);
    const product = rand(productNames);
    const name = rand(NAMES);
    const city = rand(CITIES);

    let text = '';
    switch (event.type) {
      case 'purchase': text = event.template(name, city, product); break;
      case 'viewing':  text = event.template(randInt(8, 34), product); break;
      case 'review':   text = event.template(name, product, '★'.repeat(randInt(4,5))); break;
      case 'wishlist': text = event.template(name, product); break;
      case 'lowstock': text = event.template(product, randInt(2, 8)); break;
    }

    const toast = document.createElement('div');
    toast.className = 'live-feed-toast';
    const timeAgo = randInt(1, 5);
    toast.innerHTML = `
      <div class="lf-icon">${event.icon}</div>
      <div>
        <div class="lf-text">${text}</div>
        <div class="lf-time">${timeAgo} min${timeAgo > 1 ? 's' : ''} ago</div>
      </div>
    `;

    container.insertBefore(toast, container.firstChild);

    // Auto remove after 5 seconds
    setTimeout(() => {
      toast.classList.add('removing');
      setTimeout(() => toast.remove(), 400);
    }, 5000);
  }

  function start() {
    buildContainer();
    // Show first after 4 seconds, then every 6-12 seconds
    setTimeout(() => {
      showFeedItem();
      feedInterval = setInterval(() => {
        showFeedItem();
      }, randInt(6000, 12000));
    }, 4000);
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', start);
  } else {
    start();
  }
})();
