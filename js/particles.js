/**
 * particles.js — Canvas-based particle system
 * SuperShop E-Commerce
 */

class ParticleSystem {
  constructor(canvasId) {
    this.canvas = document.getElementById(canvasId);
    if (!this.canvas) return;
    this.ctx = this.canvas.getContext('2d');
    this.particles = [];
    this.mouse = { x: -9999, y: -9999 };
    this.animFrame = null;
    this.PARTICLE_COUNT = 70;
    this.CONNECT_DIST = 140;
    this.MOUSE_REPEL = 120;

    this.colors = [
      'rgba(124,58,237,',   // violet
      'rgba(6,182,212,',    // cyan
      'rgba(168,85,247,',   // purple
      'rgba(245,158,11,',   // gold
    ];

    this.resize();
    this.init();
    this.bindEvents();
    this.loop();
  }

  resize() {
    this.canvas.width  = this.canvas.offsetWidth;
    this.canvas.height = this.canvas.offsetHeight;
  }

  init() {
    this.particles = [];
    for (let i = 0; i < this.PARTICLE_COUNT; i++) {
      this.particles.push(this.createParticle());
    }
  }

  createParticle(x, y) {
    const color = this.colors[Math.floor(Math.random() * this.colors.length)];
    return {
      x: x ?? Math.random() * this.canvas.width,
      y: y ?? Math.random() * this.canvas.height,
      vx: (Math.random() - 0.5) * 0.6,
      vy: (Math.random() - 0.5) * 0.6,
      radius: Math.random() * 2.5 + 1,
      color,
      alpha: Math.random() * 0.5 + 0.2,
      alphaDir: Math.random() > 0.5 ? 1 : -1,
    };
  }

  bindEvents() {
    window.addEventListener('resize', () => { this.resize(); this.init(); });

    this.canvas.closest('section')?.addEventListener('mousemove', (e) => {
      const rect = this.canvas.getBoundingClientRect();
      this.mouse.x = e.clientX - rect.left;
      this.mouse.y = e.clientY - rect.top;
    });

    this.canvas.closest('section')?.addEventListener('mouseleave', () => {
      this.mouse.x = -9999;
      this.mouse.y = -9999;
    });
  }

  update() {
    for (const p of this.particles) {
      // Subtle mouse repulsion
      const dx = p.x - this.mouse.x;
      const dy = p.y - this.mouse.y;
      const dist = Math.sqrt(dx * dx + dy * dy);
      if (dist < this.MOUSE_REPEL) {
        const force = (this.MOUSE_REPEL - dist) / this.MOUSE_REPEL;
        p.vx += (dx / dist) * force * 0.3;
        p.vy += (dy / dist) * force * 0.3;
      }

      // Velocity damping
      p.vx *= 0.98;
      p.vy *= 0.98;

      // Speed cap
      const speed = Math.sqrt(p.vx * p.vx + p.vy * p.vy);
      if (speed > 1.5) { p.vx *= 1.5 / speed; p.vy *= 1.5 / speed; }

      p.x += p.vx;
      p.y += p.vy;

      // Bounce off walls
      if (p.x < 0 || p.x > this.canvas.width)  p.vx *= -1;
      if (p.y < 0 || p.y > this.canvas.height) p.vy *= -1;
      p.x = Math.max(0, Math.min(this.canvas.width, p.x));
      p.y = Math.max(0, Math.min(this.canvas.height, p.y));

      // Alpha pulse
      p.alpha += 0.003 * p.alphaDir;
      if (p.alpha > 0.7 || p.alpha < 0.1) p.alphaDir *= -1;
    }
  }

  draw() {
    this.ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);

    // Draw connections
    for (let i = 0; i < this.particles.length; i++) {
      for (let j = i + 1; j < this.particles.length; j++) {
        const a = this.particles[i];
        const b = this.particles[j];
        const dx = a.x - b.x;
        const dy = a.y - b.y;
        const dist = Math.sqrt(dx * dx + dy * dy);
        if (dist < this.CONNECT_DIST) {
          const alpha = (1 - dist / this.CONNECT_DIST) * 0.2;
          this.ctx.beginPath();
          this.ctx.strokeStyle = `rgba(124,58,237,${alpha})`;
          this.ctx.lineWidth = 1;
          this.ctx.moveTo(a.x, a.y);
          this.ctx.lineTo(b.x, b.y);
          this.ctx.stroke();
        }
      }
    }

    // Draw particles
    for (const p of this.particles) {
      this.ctx.beginPath();
      this.ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
      this.ctx.fillStyle = `${p.color}${p.alpha})`;
      this.ctx.fill();

      // Glow
      this.ctx.beginPath();
      this.ctx.arc(p.x, p.y, p.radius * 3, 0, Math.PI * 2);
      this.ctx.fillStyle = `${p.color}${p.alpha * 0.15})`;
      this.ctx.fill();
    }
  }

  loop() {
    this.update();
    this.draw();
    this.animFrame = requestAnimationFrame(() => this.loop());
  }

  destroy() {
    cancelAnimationFrame(this.animFrame);
  }
}

// Auto-initialize
document.addEventListener('DOMContentLoaded', () => {
  if (document.getElementById('particles-canvas')) {
    window._particles = new ParticleSystem('particles-canvas');
  }
});
