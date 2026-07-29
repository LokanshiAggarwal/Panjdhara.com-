document.addEventListener('DOMContentLoaded', () => {
  const header = document.querySelector('.site-header');
  const mobileToggle = document.getElementById('mobileToggle');
  const mobileMenu = document.getElementById('mobileMenu');

  if (window.AOS) {
    window.AOS.init({ duration: 800, once: true, offset: 80, easing: 'ease-out-cubic' });
  }

  if (window.gsap) {
    gsap.from('.hero h1', { duration: 1.1, y: 30, opacity: 0, ease: 'power3.out' });
    gsap.from('.hero-copy p, .hero-actions', { duration: 1, y: 20, opacity: 0, delay: 0.2, stagger: 0.12, ease: 'power3.out' });
    gsap.from('.hero-card', { duration: 1.1, y: 40, opacity: 0, delay: 0.25, ease: 'power3.out' });
  }

  const setHeaderState = () => {
    if (window.scrollY > 30) {
      header?.classList.add('scrolled');
    } else {
      header?.classList.remove('scrolled');
    }
  };

  setHeaderState();
  window.addEventListener('scroll', setHeaderState, { passive: true });

  mobileToggle?.addEventListener('click', () => {
    mobileToggle.classList.toggle('open');
    mobileMenu?.classList.toggle('open');
  });

  document.querySelectorAll('.faq-question').forEach((button) => {
    button.addEventListener('click', () => {
      const item = button.parentElement;
      const isOpen = item.classList.contains('open');

      document.querySelectorAll('.faq-item').forEach((faq) => faq.classList.remove('open'));
      if (!isOpen) item.classList.add('open');
    });
  });

  const animateCounters = () => {
    document.querySelectorAll('[data-count]').forEach((el) => {
      if (el.dataset.animated === 'true') return;
      const value = Number(el.dataset.count || 0);
      const suffix = el.dataset.suffix || '';
      const duration = 1400;
      const startTime = performance.now();

      const step = (currentTime) => {
        const progress = Math.min((currentTime - startTime) / duration, 1);
        const current = Math.floor(progress * value);
        el.textContent = current.toLocaleString() + suffix;
        if (progress < 1) requestAnimationFrame(step);
        else {
          el.textContent = value.toLocaleString() + suffix;
          el.dataset.animated = 'true';
        }
      };

      requestAnimationFrame(step);
    });
  };

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        if (entry.target.classList.contains('stats-shell')) {
          animateCounters();
        }
      }
    });
  }, { threshold: 0.2 });

  document.querySelectorAll('.reveal').forEach((item) => observer.observe(item));

  document.querySelectorAll('.btn, .card-btn').forEach((button) => {
    button.addEventListener('click', (event) => {
      const rect = button.getBoundingClientRect();
      const ripple = document.createElement('span');
      ripple.className = 'btn-ripple';
      ripple.style.left = `${event.clientX - rect.left}px`;
      ripple.style.top = `${event.clientY - rect.top}px`;
      button.appendChild(ripple);
      setTimeout(() => ripple.remove(), 700);
    });
  });

  const hero = document.querySelector('.hero');
  if (hero) {
    window.addEventListener('mousemove', (event) => {
      const x = (event.clientX / window.innerWidth - 0.5) * 8;
      const y = (event.clientY / window.innerHeight - 0.5) * 8;
      hero.style.transform = `translate3d(${x}px, ${y}px, 0)`;
    });
  }
});
