// Animation utilities for scroll reveal and parallax effects
export class ScrollRevealManager {
  constructor() {
    this.elements = [];
    this.observer = null;
    this.init();
  }

  init() {
    if (typeof window === 'undefined') return;

    const observerOptions = {
      threshold: 0.1,
      rootMargin: '0px 0px -50px 0px'
    };

    this.observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('active');
        }
      });
    }, observerOptions);

    setTimeout(() => this.observe(), 100);
  }

  observe() {
    document.querySelectorAll('.reveal').forEach(el => {
      this.observer?.observe(el);
    });
  }

  destroy() {
    this.observer?.disconnect();
  }
}

// Hero background animation with particles
export class HeroParticleManager {
  constructor(containerId = 'hero-particles') {
    this.container = document.getElementById(containerId);
    this.particles = [];
    this.animationId = null;
  }

  init() {
    if (!this.container) return;

    this.createParticles(15);
    this.animate();
    this.setupMouseTracking();
  }

  createParticles(count) {
    for (let i = 0; i < count; i++) {
      const particle = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
      particle.setAttribute('viewBox', '0 0 100 100');
      particle.setAttribute('width', '40');
      particle.setAttribute('height', '40');
      particle.classList.add('particle');

      const circle = document.createElementNS('http://www.w3.org/2000/svg', 'circle');
      circle.setAttribute('cx', '50');
      circle.setAttribute('cy', '50');
      circle.setAttribute('r', '20');
      circle.setAttribute('fill', 'none');
      circle.setAttribute('stroke', '#00A86B');
      circle.setAttribute('stroke-width', '2');
      circle.setAttribute('opacity', '0.4');

      particle.appendChild(circle);
      this.container?.appendChild(particle);

      const p = {
        x: Math.random() * window.innerWidth,
        y: Math.random() * window.innerHeight,
        vx: (Math.random() - 0.5) * 1,
        vy: (Math.random() - 0.5) * 1,
        element: particle,
        angle: Math.random() * Math.PI * 2
      };

      this.particles.push(p);
    }
  }

  animate() {
    this.particles.forEach(p => {
      p.x += p.vx;
      p.y += p.vy;
      p.angle += 0.02;

      if (p.x < -50) p.x = window.innerWidth + 50;
      if (p.x > window.innerWidth + 50) p.x = -50;
      if (p.y < -50) p.y = window.innerHeight + 50;
      if (p.y > window.innerHeight + 50) p.y = -50;

      p.element.style.left = p.x + 'px';
      p.element.style.top = p.y + 'px';
      p.element.style.transform = `rotate(${p.angle}rad)`;
    });

    this.animationId = requestAnimationFrame(() => this.animate());
  }

  setupMouseTracking() {
    if (typeof window === 'undefined') return;

    document.addEventListener('mousemove', (e) => {
      const mouseX = e.clientX;
      const mouseY = e.clientY;

      this.particles.forEach(p => {
        const dx = mouseX - p.x;
        const dy = mouseY - p.y;
        const distance = Math.sqrt(dx * dx + dy * dy);

        if (distance < 150) {
          const force = (150 - distance) / 150;
          p.vx -= (dx / distance) * force * 0.5;
          p.vy -= (dy / distance) * force * 0.5;
        }
      });
    });
  }

  destroy() {
    if (this.animationId) {
      cancelAnimationFrame(this.animationId);
    }
    this.particles = [];
  }
}

// Counter animation for statistics
export class CounterAnimator {
  static animateCounter(element, target, duration = 2000) {
    const start = 0;
    const startTime = Date.now();

    const updateCounter = () => {
      const elapsed = Date.now() - startTime;
      const progress = Math.min(elapsed / duration, 1);

      // Easing function (easeOutQuad)
      const easeProgress = 1 - Math.pow(1 - progress, 2);
      const current = Math.floor(start + (target - start) * easeProgress);

      element.textContent = current.toLocaleString();

      if (progress < 1) {
        requestAnimationFrame(updateCounter);
      }
    };

    updateCounter();
  }

  static observeCounters() {
    if (typeof window === 'undefined') return;

    const observerOptions = {
      threshold: 0.5
    };

    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting && !entry.target.dataset.animated) {
          const target = parseInt(entry.target.textContent.replace(/,/g, ''));
          this.animateCounter(entry.target, target);
          entry.target.dataset.animated = 'true';
          observer.unobserve(entry.target);
        }
      });
    }, observerOptions);

    document.querySelectorAll('.stat-number').forEach(el => {
      observer.observe(el);
    });
  }
}

// Theme manager
export class ThemeManager {
  static init() {
    const theme = localStorage.getItem('theme') || 'dark';
    this.setTheme(theme);
  }

  static setTheme(theme) {
    const html = document.documentElement;
    if (theme === 'light') {
      html.classList.remove('dark');
      html.classList.add('light');
    } else {
      html.classList.remove('light');
      html.classList.add('dark');
    }
    localStorage.setItem('theme', theme);
  }

  static toggle() {
    const html = document.documentElement;
    const isDark = html.classList.contains('dark');
    this.setTheme(isDark ? 'light' : 'dark');
  }
}

// Lazy loading utilities
export class LazyLoadManager {
  static init() {
    if ('IntersectionObserver' in window) {
      const imageObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            const img = entry.target;
            if (img.dataset.src) {
              img.src = img.dataset.src;
              img.removeAttribute('data-src');
              imageObserver.unobserve(img);
            }
          }
        });
      });

      document.querySelectorAll('img[data-src]').forEach(img => {
        imageObserver.observe(img);
      });
    }
  }
}

// Smooth scroll behavior
export function setupSmoothScroll() {
  if (typeof document === 'undefined') return;

  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
      const href = this.getAttribute('href');
      if (href === '#') return;

      e.preventDefault();
      const target = document.querySelector(href);

      if (target) {
        target.scrollIntoView({ behavior: 'smooth' });
      }
    });
  });
}

// Performance monitoring
export class PerformanceMonitor {
  static init() {
    if (typeof window === 'undefined' || !window.performance) return;

    window.addEventListener('load', () => {
      setTimeout(() => {
        const perfData = window.performance.timing;
        const pageLoadTime = perfData.loadEventEnd - perfData.navigationStart;
        const connectTime = perfData.responseEnd - perfData.requestStart;
        const renderTime = perfData.domComplete - perfData.domLoading;

        console.log('Performance Metrics:');
        console.log(`Page Load: ${pageLoadTime}ms`);
        console.log(`Connect: ${connectTime}ms`);
        console.log(`Render: ${renderTime}ms`);
      }, 0);
    });
  }
}

export default {
  ScrollRevealManager,
  HeroParticleManager,
  CounterAnimator,
  ThemeManager,
  LazyLoadManager,
  setupSmoothScroll,
  PerformanceMonitor
};
