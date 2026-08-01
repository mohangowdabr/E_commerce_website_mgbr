/**
 * ═══════════════════════════════════════════════
 *  ShopBot — AI Chatbot for SuperShop
 *  Floating chat widget with smart responses
 * ═══════════════════════════════════════════════
 */

(function () {
  'use strict';

  const BOT_NAME = 'ShopBot';
  const BOT_ICON = '⚡';

  // ── Knowledge base ──
  const RESPONSES = [
    {
      patterns: ['hello','hi','hey','helo','howdy','namaste','good morning','good evening'],
      replies: [
        "Hey there! 👋 I'm ShopBot, your smart shopping assistant. What can I help you find today?",
        "Hello! Welcome to SuperShop 🛍️ I can help you find products, track orders, or answer questions!",
        "Hi! Great to see you! Ask me anything about our products or your orders 😊"
      ]
    },
    {
      patterns: ['product','item','buy','shop','find','looking for','need','want','search'],
      replies: [
        "Great! We have Electronics, Accessories, and Wearables. What category interests you? 🎯",
        "I can help you find the perfect product! Try our search bar above, or tell me what you're looking for 🔍"
      ],
      quickReplies: ['Electronics', 'Accessories', 'Wearables', 'Best Sellers']
    },
    {
      patterns: ['headphone','earphone','airpod','earbud','audio','music','sound'],
      replies: [
        "🎧 We have premium noise-cancelling headphones starting at ₹18,999! Check out our **Quantum Noise-Cancelling Headphones** — rated 4.8/5 by 342 customers.",
        "Looking for audio gear? Our Quantum Headphones with 40-hour battery are a bestseller! 🎵"
      ],
      action: { type: 'product', id: 'p1' }
    },
    {
      patterns: ['keyboard','mechanical','typing','gaming'],
      replies: [
        "⌨️ We have the Cyberpunk Mechanical Keyboard with RGB lighting at ₹12,499! Perfect for gamers and typists alike.",
        "Our Cyberpunk Mechanical Keyboard is super popular right now 🔥 It's got custom switches and an aluminum frame!"
      ],
      action: { type: 'product', id: 'p2' }
    },
    {
      patterns: ['laptop','stand','desk','office','work','workspace'],
      replies: [
        "🖥️ The Ultra-Slim Pro Laptop Stand is perfect for your workspace — just ₹3,499! Adjustable height and cable management included.",
      ]
    },
    {
      patterns: ['watch','smartwatch','wearable','fitness','tracker','band'],
      replies: [
        "⌚ Check out our Wearables section! We have smartwatches and fitness trackers with health monitoring features.",
        "Our wearables collection is 🔥 right now — smartwatches with heart rate, GPS and 7-day battery life!"
      ]
    },
    {
      patterns: ['price','cost','cheap','affordable','budget','expensive','under'],
      replies: [
        "💰 Our products range from ₹999 to ₹45,000. Use the **price filter** on the products page to find exactly what fits your budget!",
        "We have options for every budget! 🎯 What's your budget range? I'll suggest the best products."
      ],
      quickReplies: ['Under ₹2,000', 'Under ₹10,000', 'Under ₹20,000', 'No limit!']
    },
    {
      patterns: ['order','track','status','where','delivery','package','shipment','tracking'],
      replies: [
        "📦 To track your order, go to **My Orders** page or check your email for the tracking link. You can also search by your Order ID!",
        "Your order status can be found in the **Orders** section. Orders usually ship within 24 hours! 🚚"
      ],
      action: { type: 'link', url: 'orders.html', label: 'View My Orders' }
    },
    {
      patterns: ['return','refund','exchange','cancel','wrong'],
      replies: [
        "↩️ We have a **7-day hassle-free return** policy! Just go to your order and click 'Request Return'. Refund is processed in 3-5 business days.",
        "No worries! Returns are super easy. Items must be unused and in original packaging. Refunds go back to your original payment method 💳"
      ]
    },
    {
      patterns: ['shipping','deliver','fast','express','free'],
      replies: [
        "🚀 **Free delivery** on orders above ₹499! Standard delivery takes 3-5 days. Express delivery (1-2 days) available at checkout.",
        "We ship with SuperShip Express! Free shipping on orders ₹499+. Most orders arrive in 3-5 days 📦"
      ]
    },
    {
      patterns: ['coupon','discount','offer','code','promo','deal','sale'],
      replies: [
        "🏷️ Active coupons: **SUPER5** (5% off), **FIRST10** (10% off orders ₹999+), **SAVE15** (15% off orders ₹4999+). Use at checkout!",
        "Lucky you! Try these codes at checkout: **SUPER5** for 5% off, **FIRST10** for 10% off (min ₹999) 🎉"
      ]
    },
    {
      patterns: ['payment','pay','upi','card','cod','cash','gpay','phonepe','paytm'],
      replies: [
        "💳 We accept UPI (GPay, PhonePe, Paytm, BHIM), Credit/Debit Cards, Net Banking, and Cash on Delivery!",
        "Multiple payment options available: UPI, Cards, Net Banking, and COD. All payments are 100% secure 🔒"
      ]
    },
    {
      patterns: ['help','support','contact','issue','problem','complaint'],
      replies: [
        "🆘 I'm here to help! You can also reach our support team at **support@supershop.com** or call **1800-SHOP-NOW** (Mon-Sat, 9AM-6PM).",
        "Need human help? Our support team is available Mon-Sat 9AM-6PM. Email: support@supershop.com 📧"
      ]
    },
    {
      patterns: ['admin','manage','dashboard','login as admin','staff'],
      replies: [
        "🔐 To access the admin dashboard, login with admin credentials on the login page. Ask your store owner for access.",
      ]
    },
    {
      patterns: ['recommend','suggest','best','popular','trending','hot'],
      replies: [
        "🌟 Our bestsellers right now: **Quantum Headphones** (4.8★), **Cyberpunk Keyboard** (4.7★), and **SmartVision Glasses** (4.6★)!",
        "Trending this week: 1. Quantum Headphones 🎧 2. Neon Gaming Mouse 🖱️ 3. FlexBand Pro ⌚ — all under ₹20,000!"
      ]
    },
    {
      patterns: ['electronics','phone','mobile','computer','tech','gadget'],
      replies: [
        "⚡ Electronics section has headphones, keyboards, mice, monitors and more! Check the Electronics category on our homepage.",
      ]
    },
    {
      patterns: ['bye','goodbye','thanks','thank','ok','done','exit'],
      replies: [
        "Happy shopping! 🛍️ Come back anytime. Have an awesome day! ⚡",
        "Thanks for chatting! If you need anything else, just tap the chat icon. Happy shopping! 😊"
      ]
    },
  ];

  const DEFAULT_REPLIES = [
    "Hmm, I'm not sure about that! 🤔 Can you rephrase? Or ask me about **products, orders, shipping, or discounts**.",
    "I didn't quite get that! Try asking about our products, tracking your order, or available coupons 🛍️",
    "Not sure I understood! I can help with: **products, orders, shipping, returns, or payment methods** 💬"
  ];

  // ── State ──
  let isOpen = false;
  let messageCount = 0;
  let unreadCount = 0;
  let typingTimer = null;

  // ── Build UI ──
  function buildChatbot() {
    const el = document.createElement('div');
    el.id = 'shopbot-container';
    el.innerHTML = `
      <style>
        #shopbot-container {
          position: fixed;
          bottom: 88px;
          right: 20px;
          z-index: 999;
          font-family: var(--font-body, 'Inter', sans-serif);
        }
        @media (max-width: 768px) { #shopbot-container { bottom: 78px; right: 12px; } }

        /* Bubble */
        .bot-bubble {
          width: 56px; height: 56px;
          background: linear-gradient(135deg, #7c3aed, #06b6d4);
          border-radius: 50%;
          display: flex; align-items: center; justify-content: center;
          cursor: pointer;
          box-shadow: 0 8px 30px rgba(124,58,237,0.5);
          transition: transform 0.2s ease, box-shadow 0.2s ease;
          position: relative;
          margin-left: auto;
          border: 2px solid rgba(255,255,255,0.15);
        }
        .bot-bubble:hover { transform: scale(1.1); box-shadow: 0 12px 40px rgba(124,58,237,0.7); }
        .bot-bubble:active { transform: scale(0.95); }
        .bot-bubble-icon { font-size: 1.5rem; line-height: 1; }
        .bot-unread {
          position: absolute; top: -4px; right: -4px;
          min-width: 20px; height: 20px;
          background: #ef4444; border-radius: 10px;
          font-size: 0.7rem; font-weight: 800; color: white;
          display: none; align-items: center; justify-content: center;
          border: 2px solid #070b14; padding: 0 3px;
        }
        .bot-unread.show { display: flex; }

        /* Pulse ring */
        .bot-bubble::after {
          content: '';
          position: absolute; inset: -4px;
          border-radius: 50%;
          border: 2px solid rgba(124,58,237,0.5);
          animation: bot-pulse 2s ease-in-out infinite;
        }
        @keyframes bot-pulse {
          0%, 100% { transform: scale(1); opacity: 0.8; }
          50% { transform: scale(1.15); opacity: 0; }
        }

        /* Window */
        .bot-window {
          position: absolute;
          bottom: 68px; right: 0;
          width: 340px;
          background: rgba(10,14,24,0.97);
          backdrop-filter: blur(30px);
          border: 1px solid rgba(255,255,255,0.1);
          border-radius: 20px;
          overflow: hidden;
          box-shadow: 0 25px 80px rgba(0,0,0,0.6), 0 0 0 1px rgba(124,58,237,0.2);
          display: none;
          flex-direction: column;
          height: 480px;
          animation: bot-open 0.3s ease both;
        }
        @media (max-width: 480px) { .bot-window { width: calc(100vw - 24px); right: 0; } }
        .bot-window.open { display: flex; }
        @keyframes bot-open {
          from { opacity: 0; transform: translateY(20px) scale(0.95); }
          to   { opacity: 1; transform: translateY(0) scale(1); }
        }

        /* Header */
        .bot-header {
          padding: 1rem 1.1rem;
          background: linear-gradient(135deg, rgba(124,58,237,0.3), rgba(6,182,212,0.2));
          border-bottom: 1px solid rgba(255,255,255,0.08);
          display: flex; align-items: center; gap: 0.75rem;
        }
        .bot-avatar {
          width: 38px; height: 38px;
          background: linear-gradient(135deg, #7c3aed, #06b6d4);
          border-radius: 50%;
          display: flex; align-items: center; justify-content: center;
          font-size: 1.1rem; flex-shrink: 0;
          box-shadow: 0 0 15px rgba(124,58,237,0.5);
        }
        .bot-header-info .bot-name { font-weight: 700; font-size: 0.95rem; }
        .bot-status {
          font-size: 0.72rem; color: #6ee7b7;
          display: flex; align-items: center; gap: 0.3rem;
        }
        .bot-status::before {
          content: ''; width: 6px; height: 6px;
          background: #10b981; border-radius: 50%;
          display: inline-block;
          animation: blink 1.5s ease-in-out infinite;
        }
        @keyframes blink { 0%,100%{opacity:1}50%{opacity:0.3} }
        .bot-close {
          margin-left: auto; background: none; border: none;
          color: rgba(255,255,255,0.5); cursor: pointer;
          padding: 0.25rem; border-radius: 6px; font-size: 1.1rem;
          transition: color 0.2s, background 0.2s;
        }
        .bot-close:hover { color: white; background: rgba(255,255,255,0.1); }

        /* Messages */
        .bot-messages {
          flex: 1; overflow-y: auto; padding: 1rem;
          display: flex; flex-direction: column; gap: 0.75rem;
          scroll-behavior: smooth;
        }
        .bot-messages::-webkit-scrollbar { width: 4px; }
        .bot-messages::-webkit-scrollbar-track { background: transparent; }
        .bot-messages::-webkit-scrollbar-thumb { background: rgba(255,255,255,0.1); border-radius: 4px; }

        .bot-msg { display: flex; gap: 0.5rem; align-items: flex-end; }
        .bot-msg.user { flex-direction: row-reverse; }

        .bot-msg-avatar {
          width: 26px; height: 26px; border-radius: 50%; flex-shrink: 0;
          background: linear-gradient(135deg, #7c3aed, #06b6d4);
          display: flex; align-items: center; justify-content: center;
          font-size: 0.75rem;
        }
        .bot-msg.user .bot-msg-avatar { background: linear-gradient(135deg, #374151, #6b7280); }

        .bot-msg-bubble {
          max-width: 80%; padding: 0.65rem 0.9rem;
          border-radius: 16px;
          font-size: 0.85rem; line-height: 1.55;
          animation: msg-in 0.2s ease both;
        }
        @keyframes msg-in {
          from { opacity: 0; transform: translateY(8px); }
          to   { opacity: 1; transform: translateY(0); }
        }
        .bot-msg.bot .bot-msg-bubble {
          background: rgba(255,255,255,0.07);
          border: 1px solid rgba(255,255,255,0.08);
          border-bottom-left-radius: 4px;
          color: #e2e8f0;
        }
        .bot-msg.user .bot-msg-bubble {
          background: linear-gradient(135deg, rgba(124,58,237,0.6), rgba(6,182,212,0.4));
          border: 1px solid rgba(124,58,237,0.4);
          border-bottom-right-radius: 4px;
          color: white;
        }

        /* Typing indicator */
        .bot-typing { display: flex; gap: 4px; align-items: center; padding: 0.55rem 0.9rem; }
        .bot-typing span {
          width: 7px; height: 7px; background: rgba(255,255,255,0.4);
          border-radius: 50%;
          animation: typing-dot 1.2s ease-in-out infinite;
        }
        .bot-typing span:nth-child(2) { animation-delay: 0.2s; }
        .bot-typing span:nth-child(3) { animation-delay: 0.4s; }
        @keyframes typing-dot {
          0%,80%,100% { transform: scale(1); opacity: 0.4; }
          40%          { transform: scale(1.3); opacity: 1; }
        }

        /* Quick replies */
        .bot-quick-replies {
          display: flex; flex-wrap: wrap; gap: 0.4rem;
          padding: 0 1rem 0.5rem;
        }
        .bot-qr {
          padding: 0.3rem 0.7rem;
          border: 1px solid rgba(124,58,237,0.4);
          border-radius: 99px;
          font-size: 0.75rem; font-weight: 500;
          color: rgba(167,139,250,1);
          background: rgba(124,58,237,0.1);
          cursor: pointer; font-family: inherit;
          transition: all 0.15s ease;
        }
        .bot-qr:hover { background: rgba(124,58,237,0.25); border-color: rgba(124,58,237,0.7); }

        /* CTA button */
        .bot-cta {
          display: inline-flex; align-items: center; gap: 0.4rem;
          margin-top: 0.5rem;
          padding: 0.4rem 0.85rem;
          background: linear-gradient(135deg, #7c3aed, #06b6d4);
          border-radius: 99px;
          font-size: 0.78rem; font-weight: 600; color: white;
          text-decoration: none; cursor: pointer;
          border: none; font-family: inherit;
        }

        /* Input area */
        .bot-input-area {
          padding: 0.75rem 1rem;
          border-top: 1px solid rgba(255,255,255,0.07);
          display: flex; gap: 0.5rem; align-items: center;
          background: rgba(0,0,0,0.2);
        }
        .bot-input {
          flex: 1; background: rgba(255,255,255,0.07);
          border: 1px solid rgba(255,255,255,0.1);
          border-radius: 99px; padding: 0.55rem 1rem;
          color: white; font-size: 0.875rem; font-family: inherit;
          outline: none; transition: border-color 0.2s;
        }
        .bot-input::placeholder { color: rgba(255,255,255,0.3); }
        .bot-input:focus { border-color: rgba(124,58,237,0.6); }
        .bot-send {
          width: 36px; height: 36px; border-radius: 50%; flex-shrink: 0;
          background: linear-gradient(135deg, #7c3aed, #06b6d4);
          border: none; cursor: pointer; color: white;
          display: flex; align-items: center; justify-content: center;
          transition: transform 0.15s, box-shadow 0.15s;
        }
        .bot-send:hover { transform: scale(1.1); box-shadow: 0 4px 15px rgba(124,58,237,0.5); }
        .bot-send:active { transform: scale(0.95); }

        .bot-msg-bubble strong { color: #a78bfa; }
      </style>

      <!-- Chat Window -->
      <div class="bot-window" id="bot-window">
        <div class="bot-header">
          <div class="bot-avatar">${BOT_ICON}</div>
          <div class="bot-header-info">
            <div class="bot-name">${BOT_NAME}</div>
            <div class="bot-status">Online • Always here to help</div>
          </div>
          <button class="bot-close" onclick="ShopBot.close()">✕</button>
        </div>
        <div class="bot-messages" id="bot-messages"></div>
        <div class="bot-quick-replies" id="bot-qr"></div>
        <div class="bot-input-area">
          <input class="bot-input" id="bot-input" type="text" placeholder="Ask me anything..." autocomplete="off">
          <button class="bot-send" onclick="ShopBot.send()">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5">
              <line x1="22" y1="2" x2="11" y2="13"/><polygon points="22 2 15 22 11 13 2 9 22 2"/>
            </svg>
          </button>
        </div>
      </div>

      <!-- Bubble -->
      <div class="bot-bubble" id="bot-bubble" onclick="ShopBot.toggle()" title="Chat with ShopBot">
        <span class="bot-bubble-icon" id="bot-bubble-icon">${BOT_ICON}</span>
        <span class="bot-unread" id="bot-unread"></span>
      </div>
    `;
    document.body.appendChild(el);

    // Bind enter key
    document.getElementById('bot-input').addEventListener('keydown', (e) => {
      if (e.key === 'Enter') ShopBot.send();
    });

    // Auto-greet after 3 seconds
    setTimeout(() => {
      if (!isOpen) {
        showUnread(1);
        ShopBot._queueBotMessage("👋 Hi! I'm **ShopBot**. Need help finding products, tracking orders, or using coupons? Ask me anything!");
      }
    }, 3000);
  }

  function showUnread(n) {
    unreadCount = n;
    const el = document.getElementById('bot-unread');
    if (el) { el.textContent = n; el.classList.toggle('show', n > 0); }
  }

  function scrollMessages() {
    const msgs = document.getElementById('bot-messages');
    if (msgs) msgs.scrollTop = msgs.scrollHeight;
  }

  function addMessage(text, role = 'bot', extras = {}) {
    const msgs = document.getElementById('bot-messages');
    if (!msgs) return;

    const msg = document.createElement('div');
    msg.className = `bot-msg ${role}`;

    // Format markdown-like bold
    const formatted = text.replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>');

    let extra = '';
    if (extras.cta) {
      extra = `<div><a class="bot-cta" href="${extras.cta.url}">${extras.cta.label} →</a></div>`;
    }

    msg.innerHTML = `
      <div class="bot-msg-avatar">${role === 'bot' ? BOT_ICON : '👤'}</div>
      <div class="bot-msg-bubble">${formatted}${extra}</div>
    `;
    msgs.appendChild(msg);
    scrollMessages();
    messageCount++;
  }

  function showTyping() {
    const msgs = document.getElementById('bot-messages');
    if (!msgs) return;
    const typing = document.createElement('div');
    typing.className = 'bot-msg bot';
    typing.id = 'bot-typing';
    typing.innerHTML = `
      <div class="bot-msg-avatar">${BOT_ICON}</div>
      <div class="bot-msg-bubble bot-typing"><span></span><span></span><span></span></div>
    `;
    msgs.appendChild(typing);
    scrollMessages();
  }

  function removeTyping() {
    const el = document.getElementById('bot-typing');
    if (el) el.remove();
  }

  function setQuickReplies(qrs) {
    const container = document.getElementById('bot-qr');
    if (!container) return;
    container.innerHTML = '';
    if (qrs && qrs.length) {
      qrs.forEach(label => {
        const btn = document.createElement('button');
        btn.className = 'bot-qr';
        btn.textContent = label;
        btn.onclick = () => {
          document.getElementById('bot-input').value = label;
          ShopBot.send();
        };
        container.appendChild(btn);
      });
    }
  }

  function findResponse(input) {
    const lower = input.toLowerCase();
    for (const item of RESPONSES) {
      if (item.patterns.some(p => lower.includes(p))) {
        return item;
      }
    }
    return null;
  }

  window.ShopBot = {
    open() {
      isOpen = true;
      document.getElementById('bot-window').classList.add('open');
      document.getElementById('bot-bubble-icon').textContent = '✕';
      showUnread(0);

      if (messageCount === 0) {
        setTimeout(() => {
          addMessage("👋 Hi! I'm **ShopBot**, your AI shopping assistant! How can I help you today?", 'bot');
          setQuickReplies(['Find Products 🛍️', 'Track My Order 📦', 'Coupons & Deals 🏷️', 'Return Policy ↩️']);
        }, 200);
      }
    },

    close() {
      isOpen = false;
      document.getElementById('bot-window').classList.remove('open');
      document.getElementById('bot-bubble-icon').textContent = BOT_ICON;
    },

    toggle() {
      if (isOpen) this.close(); else this.open();
    },

    send() {
      const input = document.getElementById('bot-input');
      const text = input.value.trim();
      if (!text) return;
      input.value = '';

      addMessage(text, 'user');
      setQuickReplies([]);

      // Show typing
      showTyping();
      const delay = 600 + Math.random() * 800;

      setTimeout(() => {
        removeTyping();
        const match = findResponse(text);

        if (match) {
          const reply = match.replies[Math.floor(Math.random() * match.replies.length)];
          const extras = {};
          if (match.action?.type === 'link') {
            extras.cta = { url: match.action.url, label: match.action.label };
          }
          addMessage(reply, 'bot', extras);
          if (match.quickReplies) setQuickReplies(match.quickReplies);
        } else {
          const reply = DEFAULT_REPLIES[Math.floor(Math.random() * DEFAULT_REPLIES.length)];
          addMessage(reply, 'bot');
          setQuickReplies(['Products 🛍️', 'Orders 📦', 'Coupons 🏷️', 'Help 🆘']);
        }
        scrollMessages();
      }, delay);
    },

    // Queue a bot message (for auto-greet)
    _queueBotMessage(text, qrs = null) {
      const msgs = document.getElementById('bot-messages');
      if (!msgs) return;
      showTyping();
      setTimeout(() => {
        removeTyping();
        addMessage(text, 'bot');
        if (qrs) setQuickReplies(qrs);
      }, 1000);
    }
  };

  // Init
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', buildChatbot);
  } else {
    buildChatbot();
  }
})();
