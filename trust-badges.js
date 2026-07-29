/* ============================================================
   PANJDHARA — Premium Trust Badges Section JavaScript
   Scroll-triggered staggered animations, hover effects,
   cursor-reactive light, and continuous ambient animations
   ============================================================ */

(function () {
  'use strict';

  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // ── Staggered Scroll Reveal ──
  const trustBadges = document.querySelectorAll('.trust-badge');
  const trustObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const badges = entry.target.querySelectorAll('.trust-badge');
          badges.forEach((badge, index) => {
            const delay = index * 120;
            if (!prefersReducedMotion) {
              badge.style.transitionDelay = `${delay}ms`;
            } else {
              badge.style.transition = 'none';
            }
            badge.classList.add('visible');
          });
          trustObserver.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.15 }
  );

  const trustSection = document.querySelector('.trust-section');
  if (trustSection) {
    trustObserver.observe(trustSection);
  }

  // ── Cursor-Reactive Light Effect ──
  const cursorLight = document.querySelector('.trust-cursor-light');
  if (cursorLight && !prefersReducedMotion) {
    trustSection.addEventListener('mousemove', (e) => {
      const rect = trustSection.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      cursorLight.style.left = `${x}px`;
      cursorLight.style.top = `${y}px`;
    });

    trustSection.addEventListener('mouseleave', () => {
      cursorLight.style.opacity = '0';
    });

    trustSection.addEventListener('mouseenter', () => {
      cursorLight.style.opacity = '1';
    });
  }

  // ── Hover Micro-Interactions ──
  trustBadges.forEach((badge) => {
    // SVG animation on hover
    const svg = badge.querySelector('.trust-badge-icon svg');
    if (svg) {
      badge.addEventListener('mouseenter', () => {
        svg.classList.add('trust-svg-animate');
        if (!prefersReducedMotion) {
          createSparkles(badge);
          createRipple(badge);
        }
      });
      badge.addEventListener('mouseleave', () => {
        svg.classList.remove('trust-svg-animate');
      });
    }
  });

  // ── Sparkle Effect ──
  function createSparkles(container) {
    if (prefersReducedMotion) return;
    const count = 4;
    for (let i = 0; i < count; i++) {
      const sparkle = document.createElement('div');
      sparkle.className = 'trust-sparkle';
      const angle = (360 / count) * i + Math.random() * 30;
      const distance = 30 + Math.random() * 25;
      const rad = (angle * Math.PI) / 180;
      const x = 50 + Math.cos(rad) * distance;
      const y = 50 + Math.sin(rad) * distance;
      sparkle.style.cssText = `
        left: ${x}%;
        top: ${y}%;
        width: ${4 + Math.random() * 5}px;
        height: ${4 + Math.random() * 5}px;
        animation-delay: ${Math.random() * 0.2}s;
        background: radial-gradient(circle, ${['#fff8c4', '#f8b400', '#ffd263', '#fff'][i]}, transparent);
      `;
      container.appendChild(sparkle);
      setTimeout(() => sparkle.remove(), 1000);
    }
  }

  // ── Ripple Effect ──
  function createRipple(container) {
    if (prefersReducedMotion) return;
    const ripple = document.createElement('div');
    ripple.className = 'trust-ripple';
    const size = 40 + Math.random() * 60;
    ripple.style.cssText = `
      width: ${size}px;
      height: ${size}px;
      left: 50%;
      top: 50%;
      transform: translate(-50%, -50%);
      animation-duration: ${0.6 + Math.random() * 0.4}s;
    `;
    container.appendChild(ripple);
    setTimeout(() => ripple.remove(), 1200);
  }

  // ── Scroll Hint Indicator (Mobile) ──
  const badgesContainer = document.querySelector('.trust-badges');
  if (badgesContainer && window.innerWidth <= 768) {
    const totalBadges = badgesContainer.querySelectorAll('.trust-badge').length;
    const hintContainer = document.querySelector('.trust-scroll-hint');
    if (hintContainer) {
      const dots = hintContainer.querySelectorAll('span');
      let currentIndex = 0;

      const updateDots = () => {
        dots.forEach((dot, i) => {
          dot.classList.toggle('active', i === currentIndex);
        });
      };

      badgesContainer.addEventListener('scroll', () => {
        const scrollLeft = badgesContainer.scrollLeft;
        const maxScroll = badgesContainer.scrollWidth - badgesContainer.clientWidth;
        const progress = maxScroll > 0 ? scrollLeft / maxScroll : 0;
        currentIndex = Math.min(
          Math.floor(progress * (totalBadges - 1)),
          totalBadges - 1
        );
        updateDots();
      });

      // Initial state
      updateDots();

      // Click dots to scroll
      dots.forEach((dot, index) => {
        dot.addEventListener('click', () => {
          const badge = badgesContainer.querySelectorAll('.trust-badge')[index];
          if (badge) {
            badge.scrollIntoView({ behavior: 'smooth', block: 'nearest', inline: 'center' });
          }
        });
      });
    }
  }

  // ── Resize Handler: Re-initialize scroll hint on orientation change ──
  let resizeTimer;
  window.addEventListener('resize', () => {
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(() => {
      // Re-check layout changes if needed
    }, 250);
  });

})();

