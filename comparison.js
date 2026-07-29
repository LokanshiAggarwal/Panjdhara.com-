/* ============================================================
   PANJDHARA — Premium Oil Comparison Section JavaScript
   Scroll-triggered staggered animations, hover effects,
   cursor-reactive light, and continuous ambient animations
   ============================================================ */

(function () {
  'use strict';

  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // ── Staggered Scroll Reveal ──
  const comparisonPanels = document.querySelectorAll('.comparison-panel');
  const comparisonObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const panel = entry.target;
          if (!prefersReducedMotion) {
            const delay = panel.classList.contains('comparison-panel--right') ? 200 : 0;
            panel.style.transitionDelay = `${delay}ms`;
          } else {
            panel.style.transition = 'none';
          }
          panel.classList.add('visible');
          comparisonObserver.unobserve(panel);
        }
      });
    },
    { threshold: 0.15 }
  );

  comparisonPanels.forEach((panel) => {
    comparisonObserver.observe(panel);
  });

  // ── Cursor-Reactive Light Effect ──
  const cursorLight = document.querySelector('.comparison-cursor-light');
  const comparisonSection = document.querySelector('.comparison-section');
  if (cursorLight && comparisonSection && !prefersReducedMotion) {
    comparisonSection.addEventListener('mousemove', (e) => {
      const rect = comparisonSection.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      cursorLight.style.left = `${x}px`;
      cursorLight.style.top = `${y}px`;
    });

    comparisonSection.addEventListener('mouseleave', () => {
      cursorLight.style.opacity = '0';
    });

    comparisonSection.addEventListener('mouseenter', () => {
      cursorLight.style.opacity = '1';
    });
  }

  // ── Hover Micro-Interactions ──
  comparisonPanels.forEach((panel) => {
    // SVG animation on hover
    const svgElements = panel.querySelectorAll('.comparison-illustration svg g');
    const svg = panel.querySelector('.comparison-illustration svg');
    if (svg) {
      panel.addEventListener('mouseenter', () => {
        svg.classList.add('comparison-svg-animate');
        if (!prefersReducedMotion) {
          createSparkles(panel);
          createRipple(panel);
        }
      });
      panel.addEventListener('mouseleave', () => {
        svg.classList.remove('comparison-svg-animate');
      });
    }

    // Advantage item hover sparkle
    const advantages = panel.querySelectorAll('.comparison-advantage');
    advantages.forEach((item) => {
      item.addEventListener('mouseenter', () => {
        if (!prefersReducedMotion) {
          createAdvantageSparkle(item);
        }
      });
    });
  });

  // ── Sparkle Effect ──
  function createSparkles(container) {
    if (prefersReducedMotion) return;
    const count = 4;
    for (let i = 0; i < count; i++) {
      const sparkle = document.createElement('div');
      sparkle.className = 'comparison-advantage-sparkle';
      const angle = (360 / count) * i + Math.random() * 30;
      const distance = 25 + Math.random() * 20;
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
        position: absolute;
        border-radius: 50%;
        pointer-events: none;
        opacity: 0;
        z-index: 3;
        animation: comparisonSparklePop 0.8s ease-out forwards;
      `;
      container.appendChild(sparkle);
      setTimeout(() => sparkle.remove(), 1000);
    }
  }

  // ── Advantage Item Sparkle ──
  function createAdvantageSparkle(item) {
    const sparkle = document.createElement('div');
    sparkle.className = 'comparison-advantage-sparkle';
    const offsetX = 10 + Math.random() * 30;
    const offsetY = -10 + Math.random() * 20;
    sparkle.style.cssText = `
      left: ${offsetX}%;
      top: ${50 + offsetY}%;
      width: ${3 + Math.random() * 4}px;
      height: ${3 + Math.random() * 4}px;
      animation-delay: ${Math.random() * 0.1}s;
      background: radial-gradient(circle, #fff8c4, #f8b400);
      position: absolute;
      border-radius: 50%;
      pointer-events: none;
      opacity: 0;
      z-index: 3;
      animation: comparisonSparklePop 0.7s ease-out forwards;
    `;
    item.appendChild(sparkle);
    setTimeout(() => sparkle.remove(), 800);
  }

  // ── Ripple Effect ──
  function createRipple(container) {
    if (prefersReducedMotion) return;
    const ripple = document.createElement('div');
    ripple.className = 'comparison-advantage-sparkle';
    const size = 30 + Math.random() * 40;
    ripple.style.cssText = `
      width: ${size}px;
      height: ${size}px;
      left: 50%;
      top: 50%;
      transform: translate(-50%, -50%);
      position: absolute;
      border-radius: 50%;
      border: 1px solid rgba(248, 180, 0, 0.25);
      pointer-events: none;
      z-index: 1;
      animation: trustRippleExpand 0.8s ease-out forwards;
    `;
    container.appendChild(ripple);
    setTimeout(() => ripple.remove(), 1200);
  }

  // ── Scroll Hint Indicator (Mobile) ──
  const panelsContainer = document.querySelector('.comparison-panels');
  if (panelsContainer && window.innerWidth <= 768) {
    const hintContainer = document.querySelector('.comparison-scroll-hint');
    if (hintContainer) {
      const dots = hintContainer.querySelectorAll('span');
      let currentIndex = 0;

      const updateDots = () => {
        dots.forEach((dot, i) => {
          dot.classList.toggle('active', i === currentIndex);
        });
      };

      // We can't scroll horizontal on stacked mobile, but we track panel visibility
      const panelObserver = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              const index = Array.from(comparisonPanels).indexOf(entry.target);
              if (index >= 0) {
                currentIndex = index;
                updateDots();
              }
            }
          });
        },
        { threshold: 0.3 }
      );

      comparisonPanels.forEach((panel) => panelObserver.observe(panel));

      // Click dots to scroll to panel
      dots.forEach((dot, index) => {
        dot.addEventListener('click', () => {
          if (comparisonPanels[index]) {
            comparisonPanels[index].scrollIntoView({ behavior: 'smooth', block: 'nearest' });
          }
        });
      });

      // Initial state
      updateDots();
    }
  }

  // ── Resize Handler ──
  let resizeTimer;
  window.addEventListener('resize', () => {
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(() => {
      // Re-check layout changes if needed
    }, 250);
  });

})();

