/**
 * Random Stickers — Dense Edition
 * Mustard sprig, yellow heart, and mustard plant stickers randomly placed
 * ALL OVER the page (not just edges) like stickers pasted everywhere in a notebook.
 * Biased toward mustard plant & yellow heart.
 */
(function () {
  'use strict';

  // ── SVG Sticker 1: Mustard Sprig (original) ──
  const MUSTARD_SPRIG_SVG = `
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 80 100" width="100%" height="100%">
      <!-- stem -->
      <path d="M40 95 Q38 75 42 60 Q40 50 38 40 Q36 30 40 18" 
        stroke="#4a7c3f" stroke-width="3" fill="none" stroke-linecap="round"/>
      <!-- leaves -->
      <ellipse cx="28" cy="55" rx="10" ry="5" fill="#6aad5c" transform="rotate(-30 28 55)" opacity="0.9"/>
      <ellipse cx="54" cy="45" rx="9" ry="4.5" fill="#5a9e4b" transform="rotate(25 54 45)" opacity="0.9"/>
      <ellipse cx="32" cy="75" rx="8" ry="4" fill="#7bbd6e" transform="rotate(-20 32 75)" opacity="0.85"/>
      <!-- small yellow flowers -->
      <circle cx="42" cy="18" r="4" fill="#f5d742" stroke="#e0a800" stroke-width="0.8"/>
      <circle cx="36" cy="22" r="3.5" fill="#f8e04a" stroke="#e0a800" stroke-width="0.8"/>
      <circle cx="47" cy="22" r="3" fill="#fae55a" stroke="#e0a800" stroke-width="0.8"/>
      <circle cx="40" cy="14" r="3" fill="#fdd966" stroke="#e0a800" stroke-width="0.8"/>
      <circle cx="50" cy="14" r="2.5" fill="#fce08a" stroke="#e0a800" stroke-width="0.5"/>
      <!-- tiny flower dots -->
      <circle cx="39" cy="16" r="1.2" fill="#fff8c4"/>
      <circle cx="44" cy="19" r="1" fill="#fff8c4"/>
      <circle cx="36" cy="20" r="1" fill="#fff8c4"/>
      <!-- buds -->
      <circle cx="52" cy="28" r="2" fill="#c5d83a" stroke="#8ab83a" stroke-width="0.6"/>
      <circle cx="30" cy="38" r="1.8" fill="#c5d83a" stroke="#8ab83a" stroke-width="0.6"/>
    </svg>
  `;

  // ── SVG Sticker 2: Yellow Heart ──
  const YELLOW_HEART_SVG = `
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 80 80" width="100%" height="100%">
      <defs>
        <linearGradient id="heartGrad" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stop-color="#ffe066"/>
          <stop offset="50%" stop-color="#fdd835"/>
          <stop offset="100%" stop-color="#f9a825"/>
        </linearGradient>
      </defs>
      <path d="M40 70 C12 42 8 28 18 16 28 4 40 12 40 24 40 12 52 4 62 16 72 28 68 42 40 70Z"
        fill="url(#heartGrad)" stroke="#e6a100" stroke-width="1.5"/>
      <!-- shine highlight -->
      <ellipse cx="30" cy="24" rx="8" ry="6" fill="rgba(255,255,255,0.35)" transform="rotate(-20 30 24)"/>
    </svg>
  `;

  // ── SVG Sticker 3: Yellow Mustard Plant (fuller, no border) ──
  const MUSTARD_PLANT_SVG = `
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 80 110" width="100%" height="100%">
      <!-- main thick stem -->
      <path d="M40 105 Q36 85 40 68 Q38 55 42 42 Q44 30 40 16" 
        stroke="#3d7a33" stroke-width="3.5" fill="none" stroke-linecap="round"/>
      <!-- side branch -->
      <path d="M40 68 Q28 58 18 52" 
        stroke="#4a8c3f" stroke-width="2.5" fill="none" stroke-linecap="round"/>
      <!-- leaves on stem -->
      <ellipse cx="50" cy="78" rx="12" ry="5" fill="#6aad5c" transform="rotate(15 50 78)" opacity="0.9"/>
      <ellipse cx="28" cy="48" rx="10" ry="4.5" fill="#5a9e4b" transform="rotate(-25 28 48)" opacity="0.9"/>
      <ellipse cx="48" cy="55" rx="9" ry="4" fill="#7bbd6e" transform="rotate(20 48 55)" opacity="0.85"/>
      <!-- leaf on branch -->
      <ellipse cx="22" cy="56" rx="8" ry="3.5" fill="#6fb862" transform="rotate(-40 22 56)" opacity="0.85"/>
      <!-- large top flower cluster -->
      <circle cx="40" cy="16" r="6" fill="#f5d742" stroke="#e0a800" stroke-width="1"/>
      <circle cx="32" cy="22" r="5" fill="#f8e04a" stroke="#e0a800" stroke-width="0.9"/>
      <circle cx="48" cy="22" r="5" fill="#fae55a" stroke="#e0a800" stroke-width="0.9"/>
      <circle cx="36" cy="12" r="4.5" fill="#fdd966" stroke="#e0a800" stroke-width="0.8"/>
      <circle cx="44" cy="12" r="4.5" fill="#fce08a" stroke="#e0a800" stroke-width="0.8"/>
      <circle cx="52" cy="16" r="4" fill="#fde99a" stroke="#e0a800" stroke-width="0.7"/>
      <circle cx="28" cy="16" r="3.5" fill="#fced88" stroke="#e0a800" stroke-width="0.7"/>
      <circle cx="40" cy="24" r="4" fill="#f5d742" stroke="#e0a800" stroke-width="0.8"/>
      <!-- flower center dots -->
      <circle cx="40" cy="16" r="1.5" fill="#fff8c4"/>
      <circle cx="32" cy="22" r="1.2" fill="#fff8c4"/>
      <circle cx="48" cy="22" r="1.2" fill="#fff8c4"/>
      <circle cx="40" cy="24" r="1.2" fill="#fff8c4"/>
      <!-- side flower on branch -->
      <circle cx="18" cy="50" r="3.5" fill="#f8e04a" stroke="#e0a800" stroke-width="0.7"/>
      <circle cx="14" cy="54" r="2.5" fill="#fae55a" stroke="#e0a800" stroke-width="0.6"/>
      <circle cx="18" cy="50" r="1" fill="#fff8c4"/>
      <!-- buds -->
      <circle cx="52" cy="32" r="2.5" fill="#c5d83a" stroke="#8ab83a" stroke-width="0.7"/>
      <circle cx="30" cy="36" r="2" fill="#c5d83a" stroke="#8ab83a" stroke-width="0.6"/>
    </svg>
  `;

  // ── Sticker type definitions ──
  // Weighted array: Mustard Plant (40%), Yellow Heart (40%), Mustard Sprig (20%)
  const STICKER_TYPES = [
    { svg: MUSTARD_SPRIG_SVG, aspectRatio: 0.8 },
    { svg: YELLOW_HEART_SVG, aspectRatio: 1.0 },
    { svg: MUSTARD_PLANT_SVG, aspectRatio: 0.73 },
  ];

  // Weighted selection: index 0 = 20%, index 1 = 40%, index 2 = 40%
  const WEIGHTED_INDICES = [0, 1, 1, 2, 2];

  // ── Detect if this is the Order page ──
  const isOrderPage = (() => {
    try {
      return (
        window.location.pathname.includes('Order') ||
        window.location.pathname.includes('order') ||
        document.querySelector('.order-page') !== null
      );
    } catch {
      return false;
    }
  })();

  // ── Detect mobile viewport ──
  const isMobile = window.innerWidth < 768;

  // Sticker configuration — fewer stickers on Order page and mobile to avoid overlapping content
  let STICKER_COUNT, MIN_SIZE, MAX_SIZE, CONTENT_PADDING, MAX_RETRIES;

  if (isMobile) {
    // On mobile: much fewer and smaller stickers with higher padding
    STICKER_COUNT = isOrderPage ? 10 : 15;
    MIN_SIZE = 18;
    MAX_SIZE = 38;
    CONTENT_PADDING = 35;
    MAX_RETRIES = 50;
  } else if (isOrderPage) {
    // Desktop order page: moderate stickers with extra padding
    STICKER_COUNT = 25;
    MIN_SIZE = 28;
    MAX_SIZE = 60;
    CONTENT_PADDING = 40;
    MAX_RETRIES = 30;
  } else {
    // Desktop default: full sticker experience
    STICKER_COUNT = 65;
    MIN_SIZE = 28;
    MAX_SIZE = 60;
    CONTENT_PADDING = 15;
    MAX_RETRIES = 30;
  }

  // Generate a random float between min and max
  const rand = (min, max) => Math.random() * (max - min) + min;

  // Generate a random integer between min and max (inclusive)
  const randInt = (min, max) => Math.floor(Math.random() * (max - min + 1)) + min;

  // ── Content detection: gather bounding rects of images, text, and interactive elements ──
  function getContentRects() {
    // Core content tags: images, headings, paragraphs, links, buttons, form elements, lists, quotes, tables, iframes
    const contentSelectors = [
      'img', 'picture', 'figure', 'video',
      'h1', 'h2', 'h3', 'h4', 'h5', 'h6',
      'p', 'a', 'button', 'label',
      'input', 'textarea', 'select',
      'li', 'blockquote', 'th', 'td', 'iframe',
    ];

    // Content container class names that group meaningful UI
    const containerSelectors = [
      '.product-card', '.feature-box', '.feature-card',
      '.info-card', '.benefit-card', '.review-card',
      '.contact-card', '.map-card', '.hero-card',
      '.story-card', '.stat-card', '.value-card',
      '.glass-card', '.gallery-item', '.comparison-table',
      '.about-card', '.about-content', '.contact-form',
      '.cta-box', '.cta-card', '.trust-card',
      '.hero-copy', '.hero-content',
      '.faq-item', '.faq-question',
      '.product-card-content', '.card-body',
      '.timeline-step',
      // Order page specific containers
      '.order-layout', '.products-section', '.cart-section',
      '.hero-panel', '.thanks-note',
      '.product-image', '.product-details', '.size-options',
      '.price-block', '.quantity-control', '.add-button',
      '.cart-card', '.checkout-card',
      '.cart-header', '.cart-list', '.cart-summary',
      '.cart-item', '.checkout-header', '.input-box',
      '.confirmation-panel', '.empty-cart', '.summary-row',
      '.hero-note',
    ];

    // Gather all candidate elements and deduplicate via a Set of element references
    const elements = new Set();

    document.querySelectorAll(contentSelectors.join(',')).forEach(el => elements.add(el));
    document.querySelectorAll(containerSelectors.join(',')).forEach(el => elements.add(el));

    // Always exclude the header and footer so stickers don't sit over nav/logo/footer-links
    const headerEl = document.querySelector('header');
    const footerEl = document.querySelector('footer');
    const whatsappEl = document.querySelector('.whatsapp-float');
    const heroBgEl = document.getElementById('heroBg');

    if (headerEl) elements.add(headerEl);
    if (footerEl) elements.add(footerEl);
    if (whatsappEl) elements.add(whatsappEl);
    if (heroBgEl) elements.add(heroBgEl);

    // Convert to bounding rects with padding
    const scrollX = window.pageXOffset || document.documentElement.scrollLeft || 0;
    const scrollY = window.pageYOffset || document.documentElement.scrollTop || 0;
    const rects = [];

    elements.forEach(el => {
      if (!el || !el.getBoundingClientRect) return;
      const r = el.getBoundingClientRect();
      // Skip off-screen / zero-size elements
      if (r.width === 0 && r.height === 0) return;

      rects.push({
        left:   r.left   + scrollX - CONTENT_PADDING,
        top:    r.top    + scrollY - CONTENT_PADDING,
        right:  r.right  + scrollX + CONTENT_PADDING,
        bottom: r.bottom + scrollY + CONTENT_PADDING,
      });
    });

    return rects;
  }

  // ── Rectangle overlap check (with axis-aligned bounding box) ──
  function rectsOverlap(a, b) {
    return !(a.right < b.left || a.left > b.right || a.bottom < b.top || a.top > b.bottom);
  }

  // ── Check if a sticker rect overlaps ANY content rect ──
  function isFreeSpace(stickerRect, contentRects) {
    for (let i = 0; i < contentRects.length; i++) {
      if (rectsOverlap(stickerRect, contentRects[i])) {
        return false;
      }
    }
    return true;
  }

  function createStickers() {
    // Use body as relative container
    const body = document.body;
    body.style.position = 'relative';

    // Gather all content bounding rects once (they won't change while creating stickers)
    const contentRects = getContentRects();

    // Total scrollable height estimate (prevent stickers going off bottom)
    const totalHeight = Math.max(
      document.documentElement.scrollHeight,
      window.innerHeight
    );

    // Vertical margin from top/bottom to avoid header/footer areas
    const topMargin = 40;
    const bottomMargin = 40;
    const availableHeight = totalHeight - topMargin - bottomMargin;

    // Viewport width to constrain horizontal placement
    const viewportWidth = Math.max(
      document.documentElement.clientWidth,
      window.innerWidth,
      320
    );

    let placedCount = 0;

    for (let i = 0; i < STICKER_COUNT; i++) {
      // Pick a random sticker type with weighting toward plant & heart
      const typeIndex = WEIGHTED_INDICES[randInt(0, WEIGHTED_INDICES.length - 1)];
      const stickerType = STICKER_TYPES[typeIndex];
      const svgDataUri = 'data:image/svg+xml,' + encodeURIComponent(stickerType.svg);

      // Random size
      const size = rand(MIN_SIZE, MAX_SIZE);
      const stickerWidth = size * stickerType.aspectRatio;
      const stickerHeight = size;

      // Random rotation: -40 to +40 degrees for that "casually pasted" look
      const rotation = rand(-40, 40);
      const opacity = rand(0.68, 0.95);
      const zIndex = randInt(1, 80);

      // Attempt to find a position that doesn't overlap content
      let placed = false;

      for (let attempt = 0; attempt < MAX_RETRIES; attempt++) {
        const maxLeft = viewportWidth - stickerWidth + 10;
        const left = rand(-6, Math.max(maxLeft, 20));
        const topPos = topMargin + Math.random() * availableHeight;

        // Compute the sticker's bounding box (approximate, ignoring rotation for simplicity)
        const stickerRect = {
          left,
          top: topPos,
          right: left + stickerWidth,
          bottom: topPos + stickerHeight,
        };

        if (isFreeSpace(stickerRect, contentRects)) {
          // Found a safe spot — create the sticker
          const sticker = document.createElement('div');
          sticker.className = 'mustard-sticker';

          sticker.style.cssText = `
            position: absolute;
            top: ${topPos}px;
            left: ${left}px;
            width: ${stickerWidth}px;
            height: ${stickerHeight}px;
            z-index: ${zIndex};
            opacity: ${opacity};
            transform: rotate(${rotation}deg);
            pointer-events: none;
            user-select: none;
            background-image: url('${svgDataUri}');
            background-size: contain;
            background-repeat: no-repeat;
            background-position: center;
            filter: drop-shadow(0 1px 2px rgba(0,0,0,0.08)) drop-shadow(0 0 0.5px rgba(255,255,255,0.6));
            transition: opacity 0.3s ease;
          `;

          // Stagger the append to avoid layout thrash
          setTimeout(() => {
            body.appendChild(sticker);
          }, placedCount * 40);

          placed = true;
          placedCount++;
          break;
        }
      }

      // If after MAX_RETRIES no safe spot found, silently skip this sticker
      if (!placed) {
        // Optionally log for debugging:
        // console.warn(`Sticker #${i} could not be placed without overlapping content`);
      }
    }
  }

  // Run when DOM is ready
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', createStickers);
  } else {
    createStickers();
  }
})();

