/* ============================================================
   PANJDHARA — Premium Background Interaction System
   Cursor glow, parallax scrolling, reduced motion detection
   ============================================================ */

(function () {
  'use strict';

  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // ════════════════════════════════════════════════════════════
  // 1. CREATE CURSOR GLOW ELEMENT
  // ════════════════════════════════════════════════════════════

  let cursorGlow = document.querySelector('.bg-cursor-glow');

  if (!cursorGlow && !prefersReducedMotion && window.innerWidth > 768) {
    cursorGlow = document.createElement('div');
    cursorGlow.className = 'bg-cursor-glow';
    document.body.appendChild(cursorGlow);

    let isVisible = false;
    let glowTimeout = null;
    let mouseX = 0;
    let mouseY = 0;
    let currentX = 0;
    let currentY = 0;
    let rafId = null;

    // Smooth follow function
    function updateGlowPosition() {
      if (!cursorGlow) return;

      // Lerp (smooth interpolation) for buttery cursor follow
      currentX += (mouseX - currentX) * 0.08;
      currentY += (mouseY - currentY) * 0.08;

      cursorGlow.style.left = `${currentX}px`;
      cursorGlow.style.top = `${currentY}px`;

      if (Math.abs(currentX - mouseX) > 0.5 || Math.abs(currentY - mouseY) > 0.5) {
        rafId = requestAnimationFrame(updateGlowPosition);
      } else {
        cursorGlow.style.left = `${mouseX}px`;
        cursorGlow.style.top = `${mouseY}px`;
        rafId = null;
      }
    }

    document.addEventListener('mousemove', (e) => {
      mouseX = e.clientX;
      mouseY = e.clientY;

      if (!isVisible) {
        isVisible = true;
        cursorGlow.style.opacity = '1';
      }

      // Clear any hide timeout
      if (glowTimeout) {
        clearTimeout(glowTimeout);
        glowTimeout = null;
      }

      // Start smooth animation if not already running
      if (!rafId) {
        currentX = mouseX;
        currentY = mouseY;
        rafId = requestAnimationFrame(updateGlowPosition);
      }
    });

    document.addEventListener('mouseleave', () => {
      isVisible = false;
      cursorGlow.style.opacity = '0';
      if (rafId) {
        cancelAnimationFrame(rafId);
        rafId = null;
      }
    });

    // Hide glow on scroll for performance
    let scrollTimer;
    window.addEventListener('scroll', () => {
      if (cursorGlow) {
        cursorGlow.style.opacity = '0.3';
      }
      clearTimeout(scrollTimer);
      scrollTimer = setTimeout(() => {
        if (cursorGlow && isVisible) {
          cursorGlow.style.opacity = '1';
        }
      }, 200);
    }, { passive: true });
  }

  // ════════════════════════════════════════════════════════════
  // 2. PARALLAX — Background Blobs Move Slower Than Content
  // ════════════════════════════════════════════════════════════

  if (!prefersReducedMotion) {
    const blobs = document.querySelectorAll('.bg-blob');
    const flowers = document.querySelectorAll('.bg-flower');
    const leaves = document.querySelectorAll('.bg-leaf');
    const rays = document.querySelectorAll('.bg-ray');
    const seeds = document.querySelectorAll('.bg-seed');
    const particles = document.querySelectorAll('.bg-particle');

    const parallaxElements = [
      { elements: blobs, factor: 0.04, offsetY: {} },
      { elements: flowers, factor: 0.06, offsetY: {} },
      { elements: leaves, factor: 0.08, offsetY: {} },
      { elements: rays, factor: 0.03, offsetY: {} },
      { elements: seeds, factor: 0.05, offsetY: {} },
      { elements: particles, factor: 0.07, offsetY: {} },
    ];

    // Store initial transforms
    parallaxElements.forEach(group => {
      group.elements.forEach((el, i) => {
        const computedStyle = window.getComputedStyle(el);
        const transform = computedStyle.transform;
        group.offsetY[i] = transform !== 'none' ? transform : '';
      });
    });

    let lastScrollY = window.scrollY;
    let ticking = false;

    function updateParallax() {
      const scrollY = window.scrollY;
      const delta = scrollY - lastScrollY;

      if (Math.abs(delta) > 1) {
        parallaxElements.forEach(group => {
          group.elements.forEach((el, i) => {
            const yOffset = scrollY * group.factor;
            // Apply subtle transform offset — keep the original animations intact
            // by using a wrapper approach: just nudge by translateY additional
            if (!el._baseTransform) {
              el._baseTransform = el.style.transform || '';
            }
            el.style.transform = `${el._baseTransform} translateY(${yOffset * 0.5}px)`;
          });
        });
      }

      lastScrollY = scrollY;
      ticking = false;
    }

    window.addEventListener('scroll', () => {
      if (!ticking) {
        requestAnimationFrame(updateParallax);
        ticking = true;
      }
    }, { passive: true });

    // Initial call
    updateParallax();
  }

  // ════════════════════════════════════════════════════════════
  // 3. GLASS SECTIONS — Apply glassmorphism to major <section>s
  // ════════════════════════════════════════════════════════════

  function applyGlassSections() {
    const sections = document.querySelectorAll('section');
    sections.forEach((section) => {
      // Don't apply to hero section (it has its own styling and video background)
      if (section.classList.contains('hero')) return;
      if (section.id === 'home') return;

      // Add glass-section class
      section.classList.add('glass-section');
    });

    // Hero section transition overlay
    const heroSections = document.querySelectorAll('.hero, .hero-section');
    heroSections.forEach((hero) => {
      // Create gradient overlay if not exists
      if (!hero.querySelector('.hero-gradient-overlay')) {
        const overlay = document.createElement('div');
        overlay.className = 'hero-gradient-overlay';
        hero.appendChild(overlay);
      }
    });
  }

  // Run after DOM ready
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', applyGlassSections);
  } else {
    applyGlassSections();
  }

  // ════════════════════════════════════════════════════════════
  // 4. OCCASIONAL GOLDEN SPARKLE (ambient)
  // ════════════════════════════════════════════════════════════

  if (!prefersReducedMotion && window.innerWidth > 768) {
    function createAmbientSparkle() {
      const sparkle = document.createElement('div');
      const size = 3 + Math.random() * 5;
      sparkle.style.cssText = `
        position: fixed;
        width: ${size}px;
        height: ${size}px;
        border-radius: 50%;
        background: radial-gradient(circle, #FFF8C4, #E9B308);
        pointer-events: none;
        z-index: 0;
        opacity: 0;
        left: ${Math.random() * 100}%;
        top: ${Math.random() * 100}%;
        animation: bgSparkle ${3 + Math.random() * 4}s ease-in-out forwards;
        animation-delay: ${Math.random() * 2}s;
      `;
      document.body.appendChild(sparkle);
      setTimeout(() => sparkle.remove(), 7000);
    }

    // Create ambient sparkles periodically
    setInterval(createAmbientSparkle, 4000);

    // Create a few initial sparkles
    for (let i = 0; i < 3; i++) {
      setTimeout(createAmbientSparkle, i * 1500);
    }
  }

  // ════════════════════════════════════════════════════════════
  // 5. RESIZE HANDLER — Re-check layout
  // ════════════════════════════════════════════════════════════

  let resizeTimer;
  window.addEventListener('resize', () => {
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(() => {
      // Re-check if cursor glow should be shown (desktop only)
      if (cursorGlow) {
        if (window.innerWidth <= 768) {
          cursorGlow.style.display = 'none';
        } else {
          cursorGlow.style.display = '';
        }
      }
    }, 250);
  }, { passive: true });

})();

