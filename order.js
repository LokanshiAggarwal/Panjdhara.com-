const products = [
  {
    id: 'yellow-mustard-oil',
    name: 'Yellow Mustard Oil',
    description: 'Cold-pressed premium yellow mustard oil with a rich aroma and smooth finish.',
    accent: '#d4a017',
    accentDark: '#7a4c0f',
    sizes: [
      { label: '1 L', price: 220 },
      { label: '2 L', price: 440 },
      { label: '5 L', price: 1100 }
    ],
    image: 'yellow'
  },
  {
    id: 'black-mustard-oil',
    name: 'Black Mustard Oil',
    description: 'Bold black mustard oil crafted for authentic flavor and everyday cooking.',
    accent: '#2f4f2f',
    accentDark: '#18361b',
    sizes: [
      { label: '1 L', price: 180 },
      { label: '2 L', price: 350 },
      { label: '5 L', price: 870 }
    ],
    image: 'black'
  }
];

const state = {
  cart: [],
  selectedSizes: {}
};

function createBottleSvg(type, accent, accentDark) {
  const isBlack = type === 'black';
  const bottleBody = isBlack ? '#2f3b2f' : '#f5c94a';
  const bottleCap = isBlack ? '#6d3a16' : '#7a4c0f';
  const labelColor = isBlack ? '#fff6d2' : '#5b2d0c';

  return `
    <svg viewBox="0 0 220 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="${type} mustard oil bottle">
      <rect x="58" y="32" width="104" height="170" rx="20" fill="${bottleBody}" />
      <rect x="74" y="16" width="72" height="28" rx="10" fill="${bottleCap}" />
      <rect x="80" y="44" width="60" height="92" rx="14" fill="rgba(255,255,255,0.18)" />
      <rect x="74" y="148" width="72" height="30" rx="10" fill="${accent}" />
      <rect x="76" y="180" width="68" height="48" rx="16" fill="${accentDark}" />
      <rect x="70" y="212" width="80" height="18" rx="9" fill="${accentDark}" />
      <rect x="88" y="98" width="28" height="42" rx="8" fill="${labelColor}" opacity="0.85" />
      <path d="M84 144h52" stroke="${labelColor}" stroke-width="4" stroke-linecap="round" opacity="0.7" />
      <text x="110" y="126" text-anchor="middle" font-family="Arial, sans-serif" font-size="18" font-weight="700" fill="${labelColor}">OIL</text>
    </svg>
  `;
}

function renderProducts() {
  const grid = document.getElementById('productsGrid');
  if (!grid) return;

  grid.innerHTML = products.map((product) => {
    const selectedSize = state.selectedSizes[product.id] || product.sizes[0].label;
    const selectedSizeData = product.sizes.find((size) => size.label === selectedSize) || product.sizes[0];
    const quantity = state.selectedSizes[`${product.id}-qty`] || 1;

    return `
      <article class="product-card">
        <div class="product-image">
          <img src="${product.image === 'yellow' ? 'mergeyellow .png' : 'mainsblack.png'}" alt="${product.name}" />
        </div>
        <div class="product-details">
          <h3>${product.name}</h3>
          <p>${product.description}</p>
          <div class="size-label">Choose size</div>
          <div class="size-options">
            ${product.sizes.map((size) => `
              <button type="button" class="size-button ${size.label === selectedSize ? 'active' : ''}" data-product-id="${product.id}" data-size="${size.label}">
                ${size.label}
              </button>
            `).join('')}
          </div>
          <div class="product-footer">
            <div class="price-block">
              <span class="price-label">Price</span>
              <span class="current-price">₹${selectedSizeData.price}</span>
            </div>
            <div class="quantity-control" aria-label="Quantity selector">
              <button type="button" class="qty-button" data-action="decrease" data-product-id="${product.id}">−</button>
              <span class="qty-value">${quantity}</span>
              <button type="button" class="qty-button" data-action="increase" data-product-id="${product.id}">+</button>
            </div>
          </div>
          <button type="button" class="add-button" data-product-id="${product.id}">Add to Order</button>
        </div>
      </article>
    `;
  }).join('');
}

function renderCart() {
  const cartList = document.getElementById('cartList');
  const emptyCart = document.getElementById('emptyCart');
  const cartTotal = document.getElementById('cartTotal');

  if (!cartList || !cartTotal) return;

  if (!state.cart.length) {
    cartList.innerHTML = '<div class="empty-cart" id="emptyCart">Your cart is empty. Add a product to get started.</div>';
    cartTotal.textContent = '₹ 0';
    return;
  }

  const total = state.cart.reduce((sum, item) => sum + item.quantity * item.price, 0);
  cartList.innerHTML = state.cart.map((item) => `
    <div class="cart-item">
      <div class="item-info">
        <strong>${item.name}</strong>
        <small>${item.size} • Qty ${item.quantity}</small>
      </div>
      <div class="item-actions">
        <span>₹${item.quantity * item.price}</span>
        <button type="button" class="remove-button" data-id="${item.id}">Remove</button>
      </div>
    </div>
  `).join('');

  cartTotal.textContent = `₹ ${total}`;
  updateOrderSummary();
}

function updateOrderSummary() {
  const oiltypeInput = document.getElementById('oiltype');
  if (!oiltypeInput) return;

  if (!state.cart.length) {
    oiltypeInput.value = '';
    return;
  }

  const summary = state.cart.map((item) => `${item.name} • ${item.size} • Qty ${item.quantity}`).join(' | ');
  oiltypeInput.value = summary;
}

function addItemToCart(productId) {
  const product = products.find((entry) => entry.id === productId);
  if (!product) return;

  const size = state.selectedSizes[productId] || product.sizes[0].label;
  const sizeData = product.sizes.find((entry) => entry.label === size) || product.sizes[0];
  const quantity = state.selectedSizes[`${productId}-qty`] || 1;

  state.cart.push({
    id: `${productId}-${Date.now()}`,
    name: product.name,
    size,
    quantity,
    price: sizeData.price
  });

  renderCart();
  renderProducts();
}

function attachEvents() {
  const grid = document.getElementById('productsGrid');
  const form = document.getElementById('contactForm');

  if (grid) {
    grid.addEventListener('click', (event) => {
      const target = event.target;

      if (target.matches('.size-button')) {
        const { productId, size } = target.dataset;
        state.selectedSizes[productId] = size;
        renderProducts();
        return;
      }

      if (target.matches('.qty-button')) {
        const { productId, action } = target.dataset;
        const currentQty = state.selectedSizes[`${productId}-qty`] || 1;
        const nextQty = action === 'increase' ? currentQty + 1 : Math.max(1, currentQty - 1);
        state.selectedSizes[`${productId}-qty`] = nextQty;
        renderProducts();
        return;
      }

      if (target.matches('.add-button')) {
        addItemToCart(target.dataset.productId);
      }
    });
  }

  if (form) {
    form.addEventListener('submit', async (event) => {
      event.preventDefault();

      const name = document.getElementById('name')?.value?.trim() || '';
      const email = document.getElementById('email')?.value?.trim() || '';
      const phone = document.getElementById('phone')?.value?.trim() || '';
      const address = document.getElementById('address')?.value?.trim() || '';
      const oiltype = document.getElementById('oiltype')?.value?.trim() || '';

      if (!state.cart.length) {
        alert('Please add at least one item to your order.');
        return;
      }

      const total = state.cart.reduce((sum, item) => sum + item.quantity * item.price, 0);
      const payload = {
        name,
        email,
        phone,
        address,
        oiltype,
        items: state.cart,
        total
      };

      try {
        const response = await fetch('http://localhost:5000/place-order', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(payload)
        });

        const text = await response.text();
        let data = null;
        try {
          data = text ? JSON.parse(text) : null;
        } catch {
          data = null;
        }

        if (!response.ok) {
          throw new Error(data?.message || text || `Request failed with ${response.status}`);
        }

        if (data?.success) {
          const confirmationPanel = document.getElementById('confirmationPanel');
          if (confirmationPanel) {
            confirmationPanel.textContent = `Order placed successfully for ${state.cart.length} item(s).`;
            confirmationPanel.classList.add('visible');
          }
          state.cart = [];
          renderCart();
          form.reset();
          updateOrderSummary();
          alert('Order placed successfully!');
        } else {
          throw new Error(data?.message || 'Unable to place your order.');
        }
      } catch (error) {
        console.error(error);
        alert(error.message || 'Unable to place your order right now.');
      }
    });
  }

  const cartList = document.getElementById('cartList');
  if (cartList) {
    cartList.addEventListener('click', (event) => {
      const target = event.target;
      if (target.matches('.remove-button')) {
        const id = target.dataset.id;
        state.cart = state.cart.filter((item) => item.id !== id);
        renderCart();
      }
    });
  }
}

document.addEventListener('DOMContentLoaded', () => {
  renderProducts();
  renderCart();
  attachEvents();
  updateOrderSummary();
});