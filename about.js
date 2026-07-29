// Smooth navigation, reveal animations, and animated counters for the About experience.
const header = document.getElementById('header');
const mobileToggle = document.getElementById('mobileToggle');
const mobileMenu = document.getElementById('mobileMenu');
const revealElements = document.querySelectorAll('.reveal');
const counterElements = document.querySelectorAll('.counter');
const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

const handleScroll = () => {
  header.classList.toggle('scrolled', window.scrollY > 30);
};

window.addEventListener('scroll', handleScroll, { passive: true });
handleScroll();

mobileToggle.addEventListener('click', () => {
  mobileToggle.classList.toggle('open');
  mobileMenu.classList.toggle('open');
  const expanded = mobileToggle.getAttribute('aria-expanded') === 'true';
  mobileToggle.setAttribute('aria-expanded', String(!expanded));
});

document.querySelectorAll('.mobile-menu a').forEach((link) => {
  link.addEventListener('click', () => {
    mobileToggle.classList.remove('open');
    mobileMenu.classList.remove('open');
    mobileToggle.setAttribute('aria-expanded', 'false');
  });
});

const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        revealObserver.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.16 }
);

revealElements.forEach((element) => revealObserver.observe(element));

const animateCounter = (counter) => {
  const target = Number(counter.getAttribute('data-target') || 0);
  const duration = 1400;
  const startTime = performance.now();

  const tick = (currentTime) => {
    const progress = Math.min((currentTime - startTime) / duration, 1);
    const eased = 1 - Math.pow(1 - progress, 3);
    const value = Math.round(target * eased);
    counter.textContent = `${value}+`;

    if (progress < 1) {
      requestAnimationFrame(tick);
    } else {
      counter.textContent = `${target}+`;
    }
  };

  requestAnimationFrame(tick);
};

if (!prefersReducedMotion) {
  const counterObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          animateCounter(entry.target);
          counterObserver.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.4 }
  );

  counterElements.forEach((counter) => counterObserver.observe(counter));
}

window.addEventListener('load', () => {
  document.body.classList.add('loaded');
});
