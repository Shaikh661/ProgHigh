/* ===================================================
   HANDMADE MARKETPLACE — Product Detail Page (product.html?id=N)

   Depends on app.js, which owns the shared data and state:
   productsData, sellersData, cart, wishlist, addToCart, buyNow,
   toggleWishlist, showToast, generateStars, productCardHTML ...
   Nothing here duplicates that data.
   =================================================== */
(function () {
  'use strict';

  /* ---------------------------------------------------
     SAMPLE CONTENT (clearly labelled in the UI)
     There is no logistics or review backend yet, so these values are
     configurable placeholders. Replace them when real data exists.
     --------------------------------------------------- */
  const DELIVERY_CONFIG = {
    defaultRegion: 'us',
    storageKey: 'progcraft_delivery_region',
    regions: [
      { id: 'us',   label: 'United States',  standard: { min: 5, max: 9,  cost: 8 },  express: { min: 2, max: 4, cost: 22 }, cod: false },
      { id: 'ca',   label: 'Canada',         standard: { min: 7, max: 12, cost: 12 }, express: { min: 3, max: 6, cost: 28 }, cod: false },
      { id: 'gb',   label: 'United Kingdom', standard: { min: 7, max: 12, cost: 14 }, express: { min: 3, max: 6, cost: 30 }, cod: false },
      { id: 'pk',   label: 'Pakistan',       standard: { min: 8, max: 14, cost: 14 }, express: { min: 4, max: 7, cost: 32 }, cod: true },
      { id: 'intl', label: 'Rest of world',  standard: { min: 10, max: 18, cost: 18 }, express: null,                         cod: false }
    ],
    returns: [
      'Sample policy: returns accepted within 14 days of delivery for unused items.',
      'Sample policy: refunds go back to the original payment method once the item is received.'
    ]
  };

  // Placeholder reviews, shown only under a "sample content" banner.
  // `date: null` renders as "Sample date"; put a real ISO date here once reviews are real.
  const SAMPLE_REVIEWS = [
    { name: 'Sample reviewer A', avatar: 'A', rating: 5, date: null, text: 'Placeholder review text. It arrived carefully wrapped and the finish looks hand-made, small variations included.' },
    { name: 'Sample reviewer B', avatar: 'B', rating: 5, date: null, text: 'Placeholder review text. Lovely colours and a good weight in the hand. Exactly the warm, earthy feel the photos suggest.' },
    { name: 'Sample reviewer C', avatar: 'C', rating: 4, date: null, text: 'Placeholder review text. Nice piece overall. Shipping took a little longer than I expected, but the care in the making shows.' }
  ];

  const ICONS = {
    heart: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/></svg>',
    bag: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z"/><line x1="3" y1="6" x2="21" y2="6"/><path d="M16 10a4 4 0 0 1-8 0"/></svg>',
    pin: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/></svg>',
    check: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"/></svg>',
    clock: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>',
    box: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 8l-9-5-9 5v8l9 5 9-5z"/><path d="M3 8l9 5 9-5"/><line x1="12" y1="13" x2="12" y2="21"/></svg>',
    cash: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="6" width="20" height="12" rx="2"/><circle cx="12" cy="12" r="3"/></svg>',
    undo: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="1 4 1 10 7 10"/><path d="M3.51 15a9 9 0 1 0 2.13-9.36L1 10"/></svg>',
    zoom: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/><line x1="11" y1="8" x2="11" y2="14"/><line x1="8" y1="11" x2="14" y2="11"/></svg>',
    prev: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="15 18 9 12 15 6"/></svg>',
    next: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="9 18 15 12 9 6"/></svg>',
    close: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>',
    sparkle: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 2L9 9H2l6 4-2 7 6-4 6 4-2-7 6-4h-7z"/></svg>'
  };

  /* ---------------------------------------------------
     STATE + SMALL HELPERS
     --------------------------------------------------- */
  const state = {
    product: null,
    seller: null,
    qty: 1,
    galleryIndex: 0,
    regionId: DELIVERY_CONFIG.defaultRegion,
    lightboxZoomed: false
  };

  const $ = (selector, scope = document) => scope.querySelector(selector);
  const $$ = (selector, scope = document) => [...scope.querySelectorAll(selector)];

  function esc(value) {
    return String(value ?? '').replace(/[&<>"']/g, c => (
      { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]
    ));
  }

  const money = n => `$${Number(n).toFixed(2)}`;

  // Accepts ?id=7 and also ?id=product_007 style values. A duplicated
  // static page (pages/products/*.html) fixes the product with data-product-id.
  function parseProductId() {
    const fixed = document.body.getAttribute('data-product-id');
    if (fixed && /^\d+$/.test(fixed)) return Number(fixed);
    const raw = new URLSearchParams(window.location.search).get('id');
    if (!raw) return null;
    const digits = raw.replace(/\D/g, '');
    return digits ? parseInt(digits, 10) : null;
  }

  function categoryUrl(category) {
    const pages = window.PC_CATEGORY_PAGES || {};
    return pages[category] || `index.html?category=${encodeURIComponent(category)}#products`;
  }

  function stockInfo(product) {
    const stock = typeof product.stock === 'number' ? product.stock : Infinity;
    if (stock <= 0) return { stock, key: 'out', text: 'Out of stock' };
    if (stock <= 5) return { stock, key: 'low', text: `Only ${stock} left` };
    return { stock, key: 'in', text: 'In stock' };
  }

  function shortDescription(text) {
    const match = String(text || '').match(/^.*?[.!?](\s|$)/);
    return match ? match[0].trim() : String(text || '');
  }

  function initials(name) {
    return String(name).split(' ').map(n => n[0]).join('').slice(0, 2);
  }

  /* ---------------------------------------------------
     INIT
     --------------------------------------------------- */
  document.addEventListener('DOMContentLoaded', () => {
    const product = getProductById(parseProductId());
    state.product = product;
    state.seller = product ? getSellerById(product.sellerId) : null;

    try {
      const saved = localStorage.getItem(DELIVERY_CONFIG.storageKey);
      if (DELIVERY_CONFIG.regions.some(r => r.id === saved)) state.regionId = saved;
    } catch (e) { /* ignore */ }

    renderProductPage();
    bindEvents();
  });

  /* ---------------------------------------------------
     PAGE
     --------------------------------------------------- */
  function renderProductPage() {
    const root = $('#pdp-root');
    const product = state.product;

    if (!product) {
      renderBreadcrumb(null);
      document.title = 'Product not found — Handmade Marketplace';
      root.innerHTML = `
        <div class="pdp-notfound">
          <h1 class="pdp-title">We couldn't find that piece</h1>
          <p>The product link may be mistyped, or the piece is no longer listed. Browse the collection to find something similar.</p>
          <a class="btn btn-primary btn-lg" href="index.html#products">Browse handmade products</a>
        </div>`;
      return;
    }

    document.title = `${product.name} — Handmade Marketplace`;
    const meta = $('#meta-description');
    if (meta) meta.setAttribute('content', shortDescription(product.description));

    renderBreadcrumb(product);

    root.innerHTML = `
      <section class="pdp-main" aria-label="Product overview">
        ${renderGallery(product)}
        ${renderProductInfo(product)}
      </section>

      <div class="pdp-aside-grid">
        ${renderSellerInfo(product)}
        ${renderDelivery(product)}
      </div>

      ${renderProductDetails(product)}
      ${renderReviews(product)}
      ${renderRelatedProducts(product)}
    `;

    renderMobileBar(product);
    updateGallery();
    updateQtyControls();
    setupMobileBarObserver();
  }

  function renderBreadcrumb(product) {
    const nav = $('#pdp-breadcrumb');
    const items = [
      `<li><a href="index.html">Home</a></li>`,
      `<li><a href="index.html#products">Shop</a></li>`
    ];
    if (product) {
      items.push(`<li><a href="${categoryUrl(product.category)}">${esc(product.category)}</a></li>`);
      items.push(`<li aria-current="page"><span>${esc(product.name)}</span></li>`);
    } else {
      items.push(`<li aria-current="page"><span>Product not found</span></li>`);
    }
    nav.innerHTML = `<ol>${items.join('')}</ol>`;
  }

  /* ---------------------------------------------------
     GALLERY
     --------------------------------------------------- */
  function getImages(product) {
    const list = Array.isArray(product.images) && product.images.length ? product.images : [product.image];
    return list.filter(Boolean);
  }

  function renderGallery(product) {
    const images = getImages(product);
    const multiple = images.length > 1;

    return `
      <div class="pdp-gallery" id="pdp-gallery">
        <div class="pdp-stage" id="pdp-stage">
          <button type="button" class="pdp-stage-image" data-action="open-lightbox" aria-label="Open image in full screen">
            <img id="pdp-main-img" src="${esc(images[0])}" alt="${esc(product.name)}">
          </button>
          <button type="button" class="pdp-zoom-btn" data-action="open-lightbox" aria-label="Zoom image">${ICONS.zoom}</button>
          ${multiple ? `
            <button type="button" class="pdp-nav pdp-nav-prev" data-action="gallery-prev" aria-label="Previous image">${ICONS.prev}</button>
            <button type="button" class="pdp-nav pdp-nav-next" data-action="gallery-next" aria-label="Next image">${ICONS.next}</button>
            <span class="pdp-counter" id="pdp-counter" aria-live="polite">1 / ${images.length}</span>
          ` : ''}
        </div>
        ${multiple ? `
          <div class="pdp-thumbs" role="group" aria-label="Product images">
            ${images.map((src, i) => `
              <button type="button" class="pdp-thumb" data-action="gallery-go" data-index="${i}" aria-label="Show image ${i + 1} of ${images.length}">
                <img src="${esc(src)}" alt="" loading="lazy">
              </button>`).join('')}
          </div>` : ''}
      </div>`;
  }

  function setGalleryIndex(index) {
    const images = getImages(state.product);
    state.galleryIndex = (index + images.length) % images.length;
    state.lightboxZoomed = false;
    updateGallery();
    updateLightbox();
  }

  function updateGallery() {
    const product = state.product;
    if (!product) return;
    const images = getImages(product);
    const i = state.galleryIndex;

    const main = $('#pdp-main-img');
    if (main) {
      main.src = images[i];
      main.alt = images.length > 1 ? `${product.name} — image ${i + 1} of ${images.length}` : product.name;
    }
    const counter = $('#pdp-counter');
    if (counter) counter.textContent = `${i + 1} / ${images.length}`;

    $$('.pdp-thumb').forEach((thumb, idx) => {
      const active = idx === i;
      thumb.classList.toggle('active', active);
      if (active) thumb.setAttribute('aria-current', 'true'); else thumb.removeAttribute('aria-current');
    });
  }

  /* ---------------------------------------------------
     PRODUCT INFO
     --------------------------------------------------- */
  function renderProductInfo(product) {
    const seller = state.seller;
    const stock = stockInfo(product);
    const hasDiscount = product.originalPrice && product.originalPrice > product.price;
    const discount = hasDiscount ? Math.round((1 - product.price / product.originalPrice) * 100) : 0;
    const wished = wishlist.includes(product.id);
    const outOfStock = stock.key === 'out';

    const extraBadge = product.badge && product.badge.toLowerCase() !== 'handmade'
      ? `<span class="pdp-badge pdp-badge-accent">${esc(product.badge)}</span>` : '';

    return `
      <div class="pdp-info">
        <div class="pdp-badges">
          <span class="pdp-badge">${ICONS.sparkle} Handmade</span>
          ${extraBadge}
          ${product.isNew ? '<span class="pdp-badge pdp-badge-accent">New</span>' : ''}
        </div>

        <a class="pdp-category" href="${categoryUrl(product.category)}">${esc(product.category)}</a>
        <h1 class="pdp-title">${esc(product.name)}</h1>

        <div class="pdp-rating">
          <span class="pdp-stars" aria-hidden="true">${generateStars(product.rating)}</span>
          <span class="pdp-rating-number">${product.rating.toFixed(1)}</span>
          <a href="${window.location.pathname}#pdp-reviews" class="pdp-rating-link">${product.reviews} review${product.reviews === 1 ? '' : 's'}</a>
          <span class="sr-only">Rated ${product.rating} out of 5</span>
        </div>

        ${seller ? `
          <p class="pdp-maker">Sold by
            <button type="button" class="pdp-maker-link" data-action="open-seller" data-seller-id="${esc(seller.id)}">${esc(seller.shop)}</button>
          </p>` : ''}

        <div class="pdp-price-block">
          <span class="pdp-price">${money(product.price)}</span>
          ${hasDiscount ? `
            <span class="pdp-price-original"><span class="sr-only">Original price </span>${money(product.originalPrice)}</span>
            <span class="pdp-discount">${discount}% off</span>` : ''}
        </div>

        <p class="pdp-summary">${esc(shortDescription(product.description))}
          <a href="#pdp-details" class="pdp-readmore" data-action="goto-details">Full details</a>
        </p>

        <div class="pdp-buy">
          <div class="pdp-qty-row">
            <label class="pdp-label" for="pdp-qty-input">Quantity</label>
            <div class="pdp-qty">
              <button type="button" data-action="qty-minus" aria-label="Decrease quantity">−</button>
              <input id="pdp-qty-input" type="number" inputmode="numeric" min="1" ${stock.stock !== Infinity ? `max="${stock.stock}"` : ''} value="1" ${outOfStock ? 'disabled' : ''}>
              <button type="button" data-action="qty-plus" aria-label="Increase quantity">+</button>
            </div>
            <span class="pdp-stock pdp-stock-${stock.key}" id="pdp-stock">${stock.text}</span>
          </div>

          <div class="pdp-actions" id="pdp-actions">
            <button type="button" class="btn btn-primary btn-lg" data-action="add-to-cart" ${outOfStock ? 'disabled' : ''}>
              ${ICONS.bag} Add to Cart
            </button>
            <button type="button" class="btn btn-terracotta btn-lg" data-action="buy-now" ${outOfStock ? 'disabled' : ''}>
              Buy Now
            </button>
            <button type="button" class="btn btn-secondary pdp-wish ${wished ? 'active' : ''}" data-action="wishlist" data-wishlist-id="${product.id}" aria-pressed="${wished}">
              ${ICONS.heart} <span data-wishlist-label>${wished ? 'In your wishlist' : 'Add to Wishlist'}</span>
            </button>
          </div>
        </div>

        <dl class="pdp-meta">
          <div><dt>SKU</dt><dd>${esc(product.sku || `PC-${String(product.id).padStart(4, '0')}`)}</dd></div>
          <div><dt>Product ID</dt><dd>${product.id}</dd></div>
        </dl>
      </div>`;
  }

  function setQty(value) {
    const stock = stockInfo(state.product).stock;
    const max = stock === Infinity ? 99 : Math.max(stock, 1);
    state.qty = Math.min(Math.max(1, Math.floor(Number(value) || 1)), max);
    updateQtyControls();
  }

  function updateQtyControls() {
    const product = state.product;
    if (!product) return;
    const stock = stockInfo(product).stock;
    const input = $('#pdp-qty-input');
    if (input) input.value = state.qty;
    const minus = $('[data-action="qty-minus"]');
    const plus = $('[data-action="qty-plus"]');
    if (minus) minus.disabled = state.qty <= 1 || stock <= 0;
    if (plus) plus.disabled = stock <= 0 || (stock !== Infinity && state.qty >= stock);
  }

  /* ---------------------------------------------------
     SELLER INFO (card on the page)
     --------------------------------------------------- */
  function verificationLabel(seller) {
    return seller.verification === 'verified'
      ? 'Verified handmade seller (sample)'
      : 'Verification pending (sample)';
  }

  function sellerAvatarHTML(seller, size = '') {
    return seller.avatar
      ? `<span class="seller-avatar ${size}"><img src="${esc(seller.avatar)}" alt=""></span>`
      : `<span class="seller-avatar ${size}" style="background:${seller.gradient}" aria-hidden="true">${esc(initials(seller.name))}</span>`;
  }

  function verificationPill(seller) {
    const ok = seller.verification === 'verified';
    return `<span class="seller-pill ${ok ? 'is-verified' : 'is-pending'}">${ok ? ICONS.check : ICONS.clock} ${verificationLabel(seller)}</span>`;
  }

  function renderSellerInfo(product) {
    const seller = getSellerById(product.sellerId);
    if (!seller) {
      return `<section class="pdp-card pdp-seller" aria-labelledby="pdp-seller-title">
        <h2 class="pdp-h2" id="pdp-seller-title">The maker</h2>
        <p class="pdp-empty">Seller information isn't available for this product yet.</p>
      </section>`;
    }
    const count = getProductsBySeller(seller.id).length;

    return `
      <section class="pdp-card pdp-seller" aria-labelledby="pdp-seller-title">
        <h2 class="pdp-h2" id="pdp-seller-title">The maker</h2>
        <button type="button" class="pdp-seller-head" data-action="open-seller" data-seller-id="${esc(seller.id)}" aria-label="Open ${esc(seller.shop)} shop profile">
          ${sellerAvatarHTML(seller)}
          <span class="pdp-seller-names">
            <span class="pdp-seller-shop">${esc(seller.shop)}</span>
            <span class="pdp-seller-name">${esc(seller.name)}</span>
          </span>
        </button>
        ${verificationPill(seller)}
        <ul class="pdp-seller-facts">
          <li><span class="pdp-stars" aria-hidden="true">${generateStars(seller.rating)}</span> <strong>${seller.rating.toFixed(1)}</strong> seller rating</li>
          <li>${ICONS.pin} ${esc(seller.location)}</li>
          <li>${ICONS.box} ${count} piece${count === 1 ? '' : 's'} in this marketplace</li>
        </ul>
        <button type="button" class="btn btn-secondary" data-action="open-seller" data-seller-id="${esc(seller.id)}">View Shop</button>
        <p class="pdp-sample-note">Sample seller profile for this prototype.</p>
      </section>`;
  }

  /* ---------------------------------------------------
     DELIVERY (sample data)
     --------------------------------------------------- */
  function getRegion() {
    return DELIVERY_CONFIG.regions.find(r => r.id === state.regionId) || DELIVERY_CONFIG.regions[0];
  }

  function renderDelivery() {
    return `
      <section class="pdp-card pdp-delivery" aria-labelledby="pdp-delivery-title">
        <div class="pdp-card-head">
          <h2 class="pdp-h2" id="pdp-delivery-title">Delivery &amp; returns</h2>
          <span class="pdp-sample-tag">Sample information</span>
        </div>

        <div class="pdp-region">
          <label class="pdp-label" for="pdp-region">Deliver to</label>
          <select id="pdp-region" class="filter-select">
            ${DELIVERY_CONFIG.regions.map(r => `<option value="${r.id}" ${r.id === state.regionId ? 'selected' : ''}>${esc(r.label)}</option>`).join('')}
          </select>
        </div>

        <div id="pdp-delivery-body">${renderDeliveryBody()}</div>
      </section>`;
  }

  function renderDeliveryBody() {
    const region = getRegion();
    const method = (key, title, data) => `
      <li>
        <span class="pdp-delivery-icon">${ICONS.box}</span>
        <span class="pdp-delivery-text">
          <strong>${title}</strong>
          <span>Estimated ${data.min}–${data.max} business days</span>
        </span>
        <span class="pdp-delivery-cost">${money(data.cost)}</span>
      </li>`;

    return `
      <ul class="pdp-delivery-list">
        ${method('standard', 'Standard tracked delivery', region.standard)}
        ${region.express
          ? method('express', 'Express delivery', region.express)
          : `<li class="is-muted"><span class="pdp-delivery-icon">${ICONS.box}</span><span class="pdp-delivery-text"><strong>Express delivery</strong><span>Not offered for this location</span></span></li>`}
        <li class="${region.cod ? '' : 'is-muted'}">
          <span class="pdp-delivery-icon">${ICONS.cash}</span>
          <span class="pdp-delivery-text">
            <strong>Cash on Delivery</strong>
            <span>${region.cod ? 'Available for this location' : 'Not available for this location'}</span>
          </span>
        </li>
      </ul>

      <div class="pdp-returns">
        <h3 class="pdp-h3">${ICONS.undo} Return &amp; refund</h3>
        <ul>${DELIVERY_CONFIG.returns.map(line => `<li>${esc(line)}</li>`).join('')}</ul>
      </div>
      <p class="pdp-sample-note">Delivery times, shipping costs and return terms shown here are placeholder values for the prototype, not confirmed information.</p>`;
  }

  /* ---------------------------------------------------
     PRODUCT DETAILS (tabs)
     --------------------------------------------------- */
  function renderProductDetails(product) {
    const seller = state.seller;
    const d = product.details || {};

    const specRows = [
      ['Category', product.category],
      ['SKU', product.sku],
      ['Materials', d.materials],
      ['Handmade process', d.process],
      ['Dimensions', d.dimensions],
      ['Weight', d.weight],
      ['Customization', d.customization],
      ['Made by', seller ? seller.shop : null]
    ].filter(([, value]) => value);

    const missing = [];
    if (!d.dimensions) missing.push('dimensions');
    if (!d.weight) missing.push('weight');
    if (!d.customization) missing.push('customization options');

    const tabs = [
      {
        id: 'description', label: 'Description',
        html: `<p class="pdp-prose">${esc(product.description)}</p>`
      },
      {
        id: 'specs', label: 'Specifications',
        html: `
          <dl class="pdp-specs">
            ${specRows.map(([k, v]) => `<div><dt>${esc(k)}</dt><dd>${esc(v)}</dd></div>`).join('')}
          </dl>
          ${missing.length ? `<p class="pdp-empty-note">The maker hasn't listed ${missing.join(', ').replace(/, ([^,]*)$/, ' or $1')} for this piece yet.</p>` : ''}`
      },
      {
        id: 'story', label: 'Artisan story',
        html: seller ? `
          <figure class="pdp-story">
            <blockquote>${esc(seller.bio)}</blockquote>
            <figcaption>${esc(seller.name)}, ${esc(seller.shop)} · ${esc(seller.location)}</figcaption>
          </figure>
          <p class="pdp-prose">${esc(seller.description)}</p>` :
          `<p class="pdp-empty-note">The artisan's story for this piece hasn't been shared yet.</p>`
      },
      {
        id: 'care', label: 'Care & shipping',
        html: `
          <div class="pdp-two-col">
            <div>
              <h3 class="pdp-h3">Care instructions</h3>
              ${d.care ? `<p class="pdp-prose">${esc(d.care)}</p>` : `<p class="pdp-empty-note">No care instructions have been added for this piece yet.</p>`}
            </div>
            <div>
              <h3 class="pdp-h3">Shipping &amp; packaging</h3>
              ${d.packaging ? `<p class="pdp-prose">${esc(d.packaging)}</p>` : `<p class="pdp-empty-note">Packaging details haven't been listed. See Delivery &amp; returns above for the sample shipping options.</p>`}
            </div>
          </div>`
      }
    ];

    return `
      <section class="pdp-card pdp-details" id="pdp-details" aria-labelledby="pdp-details-title">
        <h2 class="pdp-h2" id="pdp-details-title">About this piece</h2>
        <div class="pdp-tabs" role="tablist" aria-label="Product information">
          ${tabs.map((t, i) => `
            <button type="button" role="tab" class="pdp-tab" id="tab-${t.id}" aria-controls="panel-${t.id}" aria-selected="${i === 0}" tabindex="${i === 0 ? 0 : -1}">${t.label}</button>`).join('')}
        </div>
        ${tabs.map((t, i) => `
          <div role="tabpanel" class="pdp-tabpanel" id="panel-${t.id}" aria-labelledby="tab-${t.id}" ${i === 0 ? '' : 'hidden'} tabindex="0">${t.html}</div>`).join('')}
      </section>`;
  }

  function selectTab(tab) {
    $$('.pdp-tab').forEach(t => {
      const active = t === tab;
      t.setAttribute('aria-selected', String(active));
      t.tabIndex = active ? 0 : -1;
      const panel = document.getElementById(t.getAttribute('aria-controls'));
      if (panel) panel.hidden = !active;
    });
    tab.focus();
  }

  /* ---------------------------------------------------
     REVIEWS
     --------------------------------------------------- */
  // The data only holds an average rating and a count, so the per-star
  // spread is estimated from them (largest-remainder rounding, sums to the count).
  function estimateDistribution(average, total) {
    const avg = Math.min(5, Math.max(1, average));
    const meanFor = k => {
      const w = [1, 2, 3, 4, 5].map(s => Math.exp(k * s));
      const sum = w.reduce((a, b) => a + b, 0);
      return w.reduce((acc, x, i) => acc + x * (i + 1), 0) / sum;
    };
    let lo = -5, hi = 20;
    for (let i = 0; i < 60; i++) {
      const mid = (lo + hi) / 2;
      if (meanFor(mid) < avg) lo = mid; else hi = mid;
    }
    const k = (lo + hi) / 2;
    const weights = [1, 2, 3, 4, 5].map(s => Math.exp(k * s));
    const sum = weights.reduce((a, b) => a + b, 0);
    const exact = weights.map(w => (w / sum) * total);
    const counts = exact.map(Math.floor);
    let remainder = total - counts.reduce((a, b) => a + b, 0);
    exact
      .map((value, i) => ({ i, frac: value - Math.floor(value) }))
      .sort((a, b) => b.frac - a.frac)
      .forEach(({ i }) => { if (remainder > 0) { counts[i]++; remainder--; } });
    return [5, 4, 3, 2, 1].map(star => ({ star, count: counts[star - 1] }));
  }

  function formatReviewDate(date) {
    if (!date) return 'Sample date';
    const parsed = new Date(date);
    return isNaN(parsed) ? 'Sample date' : parsed.toLocaleDateString('en-US', { year: 'numeric', month: 'short', day: 'numeric' });
  }

  function renderReviews(product) {
    const distribution = estimateDistribution(product.rating, product.reviews);
    const reviews = Array.isArray(product.reviewList) && product.reviewList.length ? product.reviewList : SAMPLE_REVIEWS;
    const isSample = reviews === SAMPLE_REVIEWS;

    return `
      <section class="pdp-card pdp-reviews" id="pdp-reviews" aria-labelledby="pdp-reviews-title">
        <h2 class="pdp-h2" id="pdp-reviews-title">Ratings &amp; reviews</h2>
        <p class="pdp-sample-banner">The average rating and review count come from the product data. The star breakdown is estimated from them${isSample ? ', and the review texts below are placeholder samples, not from real customers' : ''}.</p>

        <div class="pdp-reviews-grid">
          <div class="pdp-rating-summary">
            <div class="pdp-rating-big">${product.rating.toFixed(1)}<span> / 5</span></div>
            <div class="pdp-stars" aria-hidden="true">${generateStars(product.rating)}</div>
            <p class="pdp-rating-count">${product.reviews} rating${product.reviews === 1 ? '' : 's'}</p>
            <ul class="pdp-bars" aria-label="Estimated rating distribution">
              ${distribution.map(({ star, count }) => `
                <li>
                  <span class="pdp-bar-label">${star} star${star === 1 ? '' : 's'}</span>
                  <span class="pdp-bar"><span style="width:${product.reviews ? (count / product.reviews * 100).toFixed(1) : 0}%"></span></span>
                  <span class="pdp-bar-count">${count}</span>
                </li>`).join('')}
            </ul>
          </div>

          <ul class="pdp-review-list">
            ${reviews.map(r => `
              <li class="pdp-review">
                <div class="pdp-review-head">
                  <span class="pdp-review-avatar" aria-hidden="true">${esc(r.avatar || String(r.name).trim().charAt(0) || '?')}</span>
                  <div>
                    <strong>${esc(r.name)}</strong>
                    <span class="pdp-review-date">${formatReviewDate(r.date)}</span>
                  </div>
                  <span class="pdp-stars pdp-review-stars" role="img" aria-label="${r.rating} out of 5 stars">${generateStars(r.rating)}</span>
                </div>
                <p>${esc(r.text)}</p>
                ${Array.isArray(r.images) && r.images.length ? `<div class="pdp-review-images">${r.images.map(src => `<img src="${esc(src)}" alt="Photo from ${esc(r.name)}">`).join('')}</div>` : ''}
              </li>`).join('')}
          </ul>
        </div>
      </section>`;
  }

  /* ---------------------------------------------------
     RELATED PRODUCTS
     --------------------------------------------------- */
  function renderRelatedProducts(product) {
    const related = productsData.filter(p => p.category === product.category && p.id !== product.id);

    return `
      <section class="pdp-related" aria-labelledby="pdp-related-title">
        <h2 class="pdp-h2" id="pdp-related-title">More in ${esc(product.category)}</h2>
        ${related.length
          ? `<div class="products-grid pdp-related-grid">${related.map((p, i) => productCardHTML(p, i, { reveal: false })).join('')}</div>`
          : `<div class="pdp-card pdp-related-empty">
              <p>There are no other pieces in ${esc(product.category)} yet. New handmade work is added all the time.</p>
              <a class="btn btn-secondary" href="index.html#products">Browse all handmade</a>
            </div>`}
      </section>`;
  }

  /* ---------------------------------------------------
     SELLER MODAL (one modal, reused for every seller)
     --------------------------------------------------- */
  function renderSellerModal(seller) {
    const products = getProductsBySeller(seller.id);
    const currentId = state.product ? state.product.id : null;
    const inCatalog = window.PC_CATALOG && window.PC_CATALOG.products.some(p => p.sellerId === seller.id);
    const shopHref = inCatalog
      ? `${window.PC_ROOT || ''}pages/pages.html`
      : `index.html?seller=${encodeURIComponent(seller.id)}#products`;

    return `
      <button type="button" class="seller-modal-close" data-action="close-seller" aria-label="Close seller profile">${ICONS.close}</button>

      <header class="seller-modal-head">
        ${sellerAvatarHTML(seller, 'is-large')}
        <div>
          <h2 class="seller-modal-title" id="seller-modal-title">${esc(seller.shop)}</h2>
          <p class="seller-modal-name">${esc(seller.name)}</p>
          <p class="seller-modal-location">${ICONS.pin} ${esc(seller.location)}</p>
        </div>
      </header>

      ${verificationPill(seller)}

      <dl class="seller-stats">
        <div><dt>Seller rating</dt><dd>${seller.rating.toFixed(1)} <span class="pdp-stars" aria-hidden="true">${generateStars(seller.rating)}</span></dd></div>
        <div><dt>Products listed</dt><dd>${products.length}</dd></div>
        ${seller.responseRate ? `<div><dt>Response rate</dt><dd>${seller.responseRate}%</dd></div>` : ''}
      </dl>

      <p class="seller-modal-about">${esc(seller.description)}</p>

      <h3 class="pdp-h3">From this shop</h3>
      <ul class="seller-mini-grid">
        ${products.map(p => `
          <li>
            <a class="seller-mini" href="${productUrl(p.id)}" data-product-id="${p.id}">
              <img src="${esc(p.image)}" alt="" loading="lazy">
              <span class="seller-mini-name">${esc(p.name)}${p.id === currentId ? ' <em>(you are here)</em>' : ''}</span>
              <span class="seller-mini-price">${money(p.price)}</span>
            </a>
          </li>`).join('')}
      </ul>

      <footer class="seller-modal-foot">
        <a class="btn btn-primary" href="${shopHref}">View Full Shop</a>
        <p class="pdp-sample-note">Sample seller profile. Rating, response rate and verification are placeholder values.</p>
      </footer>`;
  }

  function openSellerModal(sellerId, opener) {
    const seller = getSellerById(sellerId);
    if (!seller) {
      showToast('Seller information is not available', 'error');
      return;
    }
    const modal = $('#seller-modal');
    $('#seller-modal-content').innerHTML = renderSellerModal(seller);
    openLayer(modal, '.seller-modal-close', opener);
  }

  function closeSellerModal() {
    closeLayer($('#seller-modal'));
  }

  /* ---------------------------------------------------
     LIGHTBOX
     --------------------------------------------------- */
  function updateLightbox() {
    const box = $('#pdp-lightbox');
    if (!box || box.hidden || !state.product) return;
    const images = getImages(state.product);
    const img = $('#pdp-lightbox-img');
    img.src = images[state.galleryIndex];
    img.alt = `${state.product.name} — image ${state.galleryIndex + 1} of ${images.length}`;
    img.classList.toggle('is-zoomed', state.lightboxZoomed);
    img.style.transformOrigin = '50% 50%';
    $('#pdp-lightbox-count').textContent = `${state.galleryIndex + 1} / ${images.length}`;
    const single = images.length < 2;
    $$('.pdp-lightbox-nav', box).forEach(btn => { btn.hidden = single; });
  }

  function openLightbox(opener) {
    const box = $('#pdp-lightbox');
    state.lightboxZoomed = false;
    box.hidden = false;
    updateLightbox();
    openLayer(box, '.pdp-lightbox-close', opener);
  }

  function closeLightbox() {
    closeLayer($('#pdp-lightbox'));
  }

  /* ---------------------------------------------------
     LAYERS (modal/lightbox): focus handling + scroll lock
     --------------------------------------------------- */
  function openLayer(el, focusSelector, opener) {
    el._opener = opener || document.activeElement;
    el.hidden = false;
    el.setAttribute('aria-hidden', 'false');
    requestAnimationFrame(() => el.classList.add('open'));
    document.body.style.overflow = 'hidden';
    const target = $(focusSelector, el) || el;
    setTimeout(() => target.focus(), 30);
  }

  function closeLayer(el) {
    if (!el || el.hidden) return;
    el.classList.remove('open');
    el.setAttribute('aria-hidden', 'true');
    setTimeout(() => {
      if (!el.classList.contains('open')) el.hidden = true;
    }, 220);
    const opener = el._opener;
    el._opener = null;
    if (opener && document.contains(opener) && typeof opener.focus === 'function') opener.focus();

    const others = ['#seller-modal', '#pdp-lightbox'].some(sel => {
      const other = $(sel);
      return other !== el && !other.hidden && other.classList.contains('open');
    });
    const cartOpen = $('#cart-drawer') && $('#cart-drawer').classList.contains('open');
    if (!others && !cartOpen) document.body.style.overflow = '';
  }

  function topLayer() {
    const lightbox = $('#pdp-lightbox');
    const seller = $('#seller-modal');
    if (!lightbox.hidden && lightbox.classList.contains('open')) return lightbox;
    if (!seller.hidden && seller.classList.contains('open')) return seller;
    return null;
  }

  function trapFocus(e, layer) {
    const focusable = $$('a[href], button:not([disabled]), input:not([disabled]), select, [tabindex]:not([tabindex="-1"])', layer)
      .filter(el => !el.hidden && el.offsetParent !== null);
    if (!focusable.length) return;
    const first = focusable[0];
    const last = focusable[focusable.length - 1];
    if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
    else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
  }

  /* ---------------------------------------------------
     STICKY MOBILE BAR
     --------------------------------------------------- */
  function renderMobileBar(product) {
    const bar = $('#pdp-mobile-bar');
    const out = stockInfo(product).key === 'out';
    bar.innerHTML = `
      <div class="pdp-mobile-bar-price">
        <span class="pdp-mobile-bar-name">${esc(product.name)}</span>
        <strong>${money(product.price)}</strong>
      </div>
      <button type="button" class="btn btn-primary btn-sm" data-action="add-to-cart" ${out ? 'disabled' : ''}>Add to Cart</button>
      <button type="button" class="btn btn-terracotta btn-sm" data-action="buy-now" ${out ? 'disabled' : ''}>Buy Now</button>`;
  }

  function setupMobileBarObserver() {
    const target = $('#pdp-actions');
    const bar = $('#pdp-mobile-bar');
    if (!target || !bar || !('IntersectionObserver' in window)) return;

    new IntersectionObserver(([entry]) => {
      const show = !entry.isIntersecting;
      bar.classList.toggle('is-visible', show);
      bar.setAttribute('aria-hidden', String(!show));
      document.body.classList.toggle('has-mobile-bar', show);
    }, { threshold: 0 }).observe(target);
  }

  /* ---------------------------------------------------
     EVENTS
     --------------------------------------------------- */
  function bindEvents() {
    document.addEventListener('click', onClick);
    document.addEventListener('keydown', onKeydown);

    document.addEventListener('change', e => {
      if (e.target.id === 'pdp-region') {
        state.regionId = e.target.value;
        try { localStorage.setItem(DELIVERY_CONFIG.storageKey, state.regionId); } catch (err) { /* ignore */ }
        $('#pdp-delivery-body').innerHTML = renderDeliveryBody();
      }
      if (e.target.id === 'pdp-qty-input') setQty(e.target.value);
    });

    // Desktop hover-zoom follows the pointer
    document.addEventListener('mousemove', e => {
      const stage = e.target.closest && e.target.closest('.pdp-stage-image');
      if (stage) {
        const rect = stage.getBoundingClientRect();
        const img = stage.querySelector('img');
        img.style.transformOrigin = `${((e.clientX - rect.left) / rect.width * 100).toFixed(1)}% ${((e.clientY - rect.top) / rect.height * 100).toFixed(1)}%`;
      }
      const zoomed = e.target.id === 'pdp-lightbox-img' && state.lightboxZoomed;
      if (zoomed) {
        const rect = e.target.getBoundingClientRect();
        e.target.style.transformOrigin = `${((e.clientX - rect.left) / rect.width * 100).toFixed(1)}% ${((e.clientY - rect.top) / rect.height * 100).toFixed(1)}%`;
      }
    });

    // Swipe on the gallery (touch devices)
    let touchStartX = null;
    document.addEventListener('touchstart', e => {
      touchStartX = e.target.closest('.pdp-stage') ? e.touches[0].clientX : null;
    }, { passive: true });
    document.addEventListener('touchend', e => {
      if (touchStartX === null || !state.product || getImages(state.product).length < 2) return;
      const dx = e.changedTouches[0].clientX - touchStartX;
      touchStartX = null;
      if (Math.abs(dx) > 40) setGalleryIndex(state.galleryIndex + (dx < 0 ? 1 : -1));
    }, { passive: true });
  }

  function onClick(e) {
    // Links to the product you are already viewing just close the seller modal
    const miniLink = e.target.closest('.seller-mini');
    if (miniLink && state.product && Number(miniLink.dataset.productId) === state.product.id) {
      e.preventDefault();
      closeSellerModal();
      return;
    }

    const el = e.target.closest('[data-action]');
    if (!el) return;
    const action = el.dataset.action;
    const product = state.product;

    switch (action) {
      case 'gallery-prev': setGalleryIndex(state.galleryIndex - 1); break;
      case 'gallery-next': setGalleryIndex(state.galleryIndex + 1); break;
      case 'gallery-go': setGalleryIndex(Number(el.dataset.index)); break;

      case 'open-lightbox': openLightbox(el); break;
      case 'close-lightbox': closeLightbox(); break;
      case 'lightbox-prev': setGalleryIndex(state.galleryIndex - 1); break;
      case 'lightbox-next': setGalleryIndex(state.galleryIndex + 1); break;
      case 'lightbox-zoom':
        state.lightboxZoomed = !state.lightboxZoomed;
        el.classList.toggle('is-zoomed', state.lightboxZoomed);
        if (!state.lightboxZoomed) el.style.transformOrigin = '50% 50%';
        break;

      case 'qty-minus': setQty(state.qty - 1); break;
      case 'qty-plus': setQty(state.qty + 1); break;

      case 'add-to-cart': if (product) addToCart(product.id, state.qty); break;
      case 'buy-now': if (product) buyNow(product.id, state.qty); break;
      case 'wishlist': if (product) toggleWishlist(product.id); break;

      case 'open-seller': openSellerModal(el.dataset.sellerId, el); break;
      case 'close-seller': closeSellerModal(); break;

      case 'goto-details': {
        e.preventDefault();
        $('#pdp-details').scrollIntoView({ behavior: 'smooth', block: 'start' });
        break;
      }
    }
  }

  function onKeydown(e) {
    const layer = topLayer();

    if (layer) {
      if (e.key === 'Escape') {
        e.preventDefault();
        if (layer.id === 'pdp-lightbox') closeLightbox(); else closeSellerModal();
        return;
      }
      if (e.key === 'Tab') trapFocus(e, layer);
      if (layer.id === 'pdp-lightbox') {
        if (e.key === 'ArrowLeft') setGalleryIndex(state.galleryIndex - 1);
        if (e.key === 'ArrowRight') setGalleryIndex(state.galleryIndex + 1);
      }
      return;
    }

    // Arrow keys inside the gallery
    if (e.target.closest && e.target.closest('#pdp-gallery') && state.product && getImages(state.product).length > 1) {
      if (e.key === 'ArrowLeft') { setGalleryIndex(state.galleryIndex - 1); }
      if (e.key === 'ArrowRight') { setGalleryIndex(state.galleryIndex + 1); }
    }

    // Arrow keys move between tabs
    const tab = e.target.closest && e.target.closest('.pdp-tab');
    if (tab) {
      const tabs = $$('.pdp-tab');
      const i = tabs.indexOf(tab);
      if (e.key === 'ArrowRight') { e.preventDefault(); selectTab(tabs[(i + 1) % tabs.length]); }
      if (e.key === 'ArrowLeft') { e.preventDefault(); selectTab(tabs[(i - 1 + tabs.length) % tabs.length]); }
      if (e.key === 'Home') { e.preventDefault(); selectTab(tabs[0]); }
      if (e.key === 'End') { e.preventDefault(); selectTab(tabs[tabs.length - 1]); }
    }
  }

  // Tabs: click selects (delegated here because tabs are rendered dynamically)
  document.addEventListener('click', e => {
    const tab = e.target.closest && e.target.closest('.pdp-tab');
    if (tab) selectTab(tab);
  });
})();
