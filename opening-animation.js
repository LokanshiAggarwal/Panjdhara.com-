/* ============================================================
   PANJDHARA — Premium Brand Opening Animation Engine
   "Golden Mustard Oil Pour" Intro Experience
   One-time per browser session using sessionStorage
   ============================================================ */

(function () {
  'use strict';

  // ════════════════════════════════════════════════════════════
  // CHECK SESSION — Only play once per browser session
  // ════════════════════════════════════════════════════════════

  if (sessionStorage.getItem('panjdharaIntroPlayed')) {
    return;
  }

  // Skip for reduced motion
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    return;
  }

  // ════════════════════════════════════════════════════════════
  // CONFIGURATION
  // ════════════════════════════════════════════════════════════

  const CONFIG = {
    // Desktop particle counts
    desktopParticles: 60,
    desktopDissolveParticles: 100,

    // Timing (seconds from start) — compressed to 3s total
    scenes: {
      scene1: { start: 0, end: 1.6 },
      scene6: { start: 1.4, end: 2.5 },
      final: { start: 2.4, end: 2.8 },
      end: 3.0,
    },
  };

  // ════════════════════════════════════════════════════════════
  // STATE
  // ════════════════════════════════════════════════════════════

  let isMobile = window.innerWidth < 768;
  let isTablet = window.innerWidth >= 768 && window.innerWidth < 1024;
  let particleCount = isMobile
    ? 20
    : isTablet
    ? 40
    : CONFIG.desktopParticles;
  let dissolveCount = isMobile
    ? 40
    : isTablet
    ? 80
    : CONFIG.desktopDissolveParticles;

  let startTime = null;
  let animationId = null;
  let particleCanvas = null;
  let particleCtx = null;
  let particles = [];
  let dissolveParticles = [];
  let isDissolving = false;

  // ════════════════════════════════════════════════════════════
  // BUILD THE OVERLAY
  // ════════════════════════════════════════════════════════════

  function buildOverlay() {
    const overlay = document.createElement('div');
    overlay.id = 'brand-intro';
    overlay.className = 'active';
    overlay.setAttribute('aria-hidden', 'true');

    // ─── Backdrop ───
    const backdrop = document.createElement('div');
    backdrop.className = 'intro-backdrop';
    backdrop.id = 'intro-backdrop';
    overlay.appendChild(backdrop);

    // ─── Scene 1: Logo glow + sparkles (the glittery part) ───
    const scene1 = document.createElement('div');
    scene1.className = 'intro-scene-1';
    scene1.id = 'intro-scene-1';

    const glow = document.createElement('div');
    glow.className = 'intro-logo-glow';
    scene1.appendChild(glow);

    const logoText = document.createElement('div');
    logoText.className = 'intro-logo-text';
    logoText.textContent = 'PANJDHARA';
    scene1.appendChild(logoText);

    // Sparkles
    for (let i = 0; i < (isMobile ? 4 : 8); i++) {
      const sparkle = document.createElement('div');
      sparkle.className = 'intro-sparkle';
      scene1.appendChild(sparkle);
    }

    overlay.appendChild(scene1);

    // ─── Scene 6: Dissolve particles ───
    const scene6 = document.createElement('div');
    scene6.className = 'intro-scene-6';
    scene6.id = 'intro-scene-6';

    const sunlight = document.createElement('div');
    sunlight.className = 'intro-sunlight';

    const ray = document.createElement('div');
    ray.className = 'intro-sunlight-ray';
    sunlight.appendChild(ray);

    scene6.appendChild(sunlight);

    const dissolveGlow = document.createElement('div');
    dissolveGlow.className = 'intro-dissolve-glow';
    scene6.appendChild(dissolveGlow);

    overlay.appendChild(scene6);

    // ─── Particle canvases ───
    const canvasLayer = document.createElement('div');
    canvasLayer.className = 'intro-canvas-layer';

    // Particle canvas for floating gold particles
    const pCanvas = document.createElement('canvas');
    pCanvas.id = 'intro-particle-canvas';
    canvasLayer.appendChild(pCanvas);

    overlay.appendChild(canvasLayer);

    // ─── Final scene: Logo sparkle ───
    const finalScene = document.createElement('div');
    finalScene.className = 'intro-final';
    finalScene.id = 'intro-final';

    const finalSparkle = document.createElement('div');
    finalSparkle.className = 'intro-final-sparkle';
    finalScene.appendChild(finalSparkle);

    overlay.appendChild(finalScene);

    document.body.appendChild(overlay);

    // Store canvas references
    particleCanvas = pCanvas;
    particleCtx = pCanvas.getContext('2d');
  }

  // ════════════════════════════════════════════════════════════
  // CANVAS SETUP
  // ════════════════════════════════════════════════════════════

  function setupCanvases() {
    const resizeCanvas = () => {
      const w = window.innerWidth;
      const h = window.innerHeight;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);

      if (particleCanvas) {
        particleCanvas.width = w * dpr;
        particleCanvas.height = h * dpr;
        particleCanvas.style.width = w + 'px';
        particleCanvas.style.height = h + 'px';
        particleCtx.scale(dpr, dpr);
      }
    };

    resizeCanvas();
    window.addEventListener('resize', resizeCanvas);
  }

  // ════════════════════════════════════════════════════════════
  // PARTICLE SYSTEM — Floating golden particles (glittery)
  // ════════════════════════════════════════════════════════════

  class Particle {
    constructor() {
      this.reset();
    }

    reset() {
      this.x = Math.random() * window.innerWidth;
      this.y = Math.random() * window.innerHeight;
      this.size = 1.5 + Math.random() * 3.5;
      this.speedX = (Math.random() - 0.5) * 0.4;
      this.speedY = -0.2 - Math.random() * 0.5;
      this.opacity = 0.2 + Math.random() * 0.6;
      this.maxOpacity = this.opacity;
      this.life = Math.random() * 100;
      this.maxLife = 80 + Math.random() * 120;
      this.hue = 38 + Math.random() * 20;
      this.saturation = 60 + Math.random() * 30;
      this.lightness = 50 + Math.random() * 30;
      this.rotation = Math.random() * Math.PI * 2;
      this.rotationSpeed = (Math.random() - 0.5) * 0.03;
    }

    update() {
      this.x += this.speedX;
      this.y += this.speedY;
      this.life++;

      if (this.life < 20) {
        this.opacity = (this.life / 20) * this.maxOpacity;
      } else if (this.life > this.maxLife - 20) {
        this.opacity = ((this.maxLife - this.life) / 20) * this.maxOpacity;
      }

      this.rotation += this.rotationSpeed;

      if (
        this.life > this.maxLife ||
        this.x < -20 ||
        this.x > window.innerWidth + 20 ||
        this.y < -20
      ) {
        this.reset();
        this.y = window.innerHeight + 10;
        this.x = Math.random() * window.innerWidth;
        this.life = 0;
      }
    }

    draw(ctx) {
      ctx.save();
      ctx.translate(this.x, this.y);
      ctx.rotate(this.rotation);
      ctx.globalAlpha = this.opacity;

      // Glow
      const gradient = ctx.createRadialGradient(0, 0, 0, 0, 0, this.size * 3);
      gradient.addColorStop(0, `hsla(${this.hue}, ${this.saturation}%, ${this.lightness}%, 0.3)`);
      gradient.addColorStop(0.5, `hsla(${this.hue}, ${this.saturation}%, ${this.lightness}%, 0.1)`);
      gradient.addColorStop(1, 'transparent');
      ctx.fillStyle = gradient;
      ctx.beginPath();
      ctx.arc(0, 0, this.size * 3, 0, Math.PI * 2);
      ctx.fill();

      // Core
      ctx.fillStyle = `hsla(${this.hue}, ${this.saturation}%, ${this.lightness}%, 0.9)`;
      ctx.beginPath();
      ctx.arc(0, 0, this.size, 0, Math.PI * 2);
      ctx.fill();

      // Sparkle highlight
      ctx.fillStyle = `hsla(48, 100%, 90%, ${this.opacity * 0.5})`;
      ctx.beginPath();
      ctx.arc(-this.size * 0.25, -this.size * 0.25, this.size * 0.35, 0, Math.PI * 2);
      ctx.fill();

      ctx.restore();
    }
  }

  // ════════════════════════════════════════════════════════════
  // DISSOLVE PARTICLES — Burst transition effect
  // ════════════════════════════════════════════════════════════

  class DissolveParticle {
    constructor(x, y) {
      this.x = x;
      this.y = y;
      const angle = Math.random() * Math.PI * 2;
      const speed = 1 + Math.random() * 4;
      this.vx = Math.cos(angle) * speed;
      this.vy = Math.sin(angle) * speed - 1.5;
      this.size = 2 + Math.random() * 6;
      this.opacity = 0.7 + Math.random() * 0.3;
      this.hue = 38 + Math.random() * 15;
      this.saturation = 70 + Math.random() * 20;
      this.lightness = 50 + Math.random() * 30;
      this.gravity = 0.03;
      this.friction = 0.98;
      this.life = 0;
      this.maxLife = 40 + Math.random() * 40;
    }

    update() {
      this.vx *= this.friction;
      this.vy *= this.friction;
      this.vy += this.gravity;
      this.x += this.vx;
      this.y += this.vy;
      this.life++;

      if (this.life > this.maxLife * 0.5) {
        this.opacity *= 0.96;
      }

      if (this.life > this.maxLife * 0.6) {
        this.size *= 0.97;
      }

      this.rotation = (this.rotation || 0) + 0.08;
    }

    draw(ctx) {
      if (this.opacity < 0.01) return;

      ctx.save();
      ctx.globalAlpha = this.opacity;
      ctx.translate(this.x, this.y);
      ctx.rotate(this.rotation || 0);

      const gradient = ctx.createRadialGradient(0, 0, 0, 0, 0, this.size * 2);
      gradient.addColorStop(0, `hsla(${this.hue}, ${this.saturation}%, ${this.lightness}%, 0.6)`);
      gradient.addColorStop(0.5, `hsla(${this.hue}, ${this.saturation}%, ${this.lightness}%, 0.2)`);
      gradient.addColorStop(1, 'transparent');
      ctx.fillStyle = gradient;
      ctx.beginPath();
      ctx.arc(0, 0, this.size * 2, 0, Math.PI * 2);
      ctx.fill();

      ctx.fillStyle = `hsla(${this.hue}, ${this.saturation}%, ${this.lightness}%, 0.9)`;
      ctx.beginPath();
      ctx.arc(0, 0, this.size, 0, Math.PI * 2);
      ctx.fill();

      ctx.restore();
    }
  }

  // ════════════════════════════════════════════════════════════
  // INIT PARTICLES
  // ════════════════════════════════════════════════════════════

  function initParticles() {
    particles = [];
    for (let i = 0; i < particleCount; i++) {
      const p = new Particle();
      p.life = Math.random() * p.maxLife;
      particles.push(p);
    }
  }

  function initDissolveParticles() {
    dissolveParticles = [];
    const w = window.innerWidth;
    const h = window.innerHeight;

    for (let i = 0; i < dissolveCount; i++) {
      const x = w * 0.15 + Math.random() * w * 0.7;
      const y = h * 0.1 + Math.random() * h * 0.7;
      dissolveParticles.push(new DissolveParticle(x, y));
    }
  }

  // ════════════════════════════════════════════════════════════
  // ANIMATION LOOP
  // ════════════════════════════════════════════════════════════

  function animate(timestamp) {
    if (!startTime) {
      startTime = timestamp;
    }

    const elapsed = (timestamp - startTime) / 1000;
    const w = window.innerWidth;
    const h = window.innerHeight;

    // Clear canvas
    if (particleCtx) {
      particleCtx.clearRect(0, 0, w, h);
    }

    // Backdrop fade in
    const backdrop = document.getElementById('intro-backdrop');
    if (backdrop && elapsed > 0.05) {
      backdrop.classList.add('visible');
    }

    // ─── Scene 1: Logo + ambient glitter particles ───
    if (elapsed >= 0 && elapsed < 1.6) {
      particles.forEach((p) => {
        p.update();
        p.draw(particleCtx);
      });
    }

    // ─── Scene 6: Dissolve burst ───
    if (elapsed >= 1.4 && elapsed < 2.5) {
      if (!isDissolving) {
        isDissolving = true;
        initDissolveParticles();
      }

      if (particleCtx) {
        particleCtx.clearRect(0, 0, w, h);
      }

      dissolveParticles.forEach((p) => {
        p.update();
        p.draw(particleCtx);
      });

      dissolveParticles = dissolveParticles.filter(
        (p) => p.opacity > 0.01 && p.life < p.maxLife
      );
    }

    // End animation
    if (elapsed >= CONFIG.scenes.end) {
      endAnimation();
      return;
    }

    animationId = requestAnimationFrame(animate);
  }

  // ════════════════════════════════════════════════════════════
  // END ANIMATION
  // ════════════════════════════════════════════════════════════

  function endAnimation() {
    const overlay = document.getElementById('brand-intro');
    if (!overlay) return;

    overlay.classList.add('fade-out');
    sessionStorage.setItem('panjdharaIntroPlayed', 'true');

    setTimeout(() => {
      if (overlay.parentNode) {
        overlay.parentNode.removeChild(overlay);
      }
      if (animationId) {
        cancelAnimationFrame(animationId);
        animationId = null;
      }
    }, 600);

    document.body.style.overflow = '';
  }

  // ════════════════════════════════════════════════════════════
  // RESIZE HANDLER
  // ════════════════════════════════════════════════════════════

  let resizeTimeout;
  window.addEventListener('resize', () => {
    clearTimeout(resizeTimeout);
    resizeTimeout = setTimeout(() => {
      const wasMobile = isMobile;
      const wasTablet = isTablet;
      isMobile = window.innerWidth < 768;
      isTablet = window.innerWidth >= 768 && window.innerWidth < 1024;

      if (wasMobile !== isMobile || wasTablet !== isTablet) {
        particleCount = isMobile ? 20 : isTablet ? 40 : CONFIG.desktopParticles;
        dissolveCount = isMobile ? 40 : isTablet ? 80 : CONFIG.desktopDissolveParticles;
      }
    }, 300);
  });

  // ════════════════════════════════════════════════════════════
  // START
  // ════════════════════════════════════════════════════════════

  function startIntro() {
    document.body.style.overflow = 'hidden';
    buildOverlay();
    setupCanvases();
    initParticles();
    animationId = requestAnimationFrame(animate);
  }

  if (document.readyState === 'complete') {
    startIntro();
  } else {
    window.addEventListener('load', startIntro);
  }
})();

