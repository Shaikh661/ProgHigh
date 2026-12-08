/* ===================================================
   HANDMADE MARKETPLACE — Application Logic
   =================================================== */

// ===== DATA: Products =====
const productsData = [
  {
    id: 1,
    name: 'Terracotta Moon Vase',
    creator: 'Elena Pottery',
    sellerId: 'seller_001',
    category: 'Pottery',
    price: 68,
    originalPrice: null,
    rating: 4.9,
    reviews: 124,
    image: 'images/cat_pottery.jpg',
    badge: 'Handmade',
    description: 'A hand-thrown terracotta vase with a crescent moon texture, finished in a warm earthy glaze. Each piece is unique, shaped on the wheel and carved by hand. Perfect for dried flowers or as a standalone sculptural piece.',
    isNew: false,
    // --- Product page fields (sample inventory; extend per product as real data becomes available) ---
    sku: 'PC-0001',
    stock: 12,
    images: ['images/cat_pottery.jpg', 'images/pdp_01_b.jpg'],
    details: {
      materials: 'Terracotta with an earthy glaze',
      process: 'Thrown on the wheel, then carved by hand with a crescent moon texture'
    }
  },
  {
    id: 2,
    name: 'Gold Crescent Necklace',
    creator: 'Amara Jewels',
    sellerId: 'seller_002',
    category: 'Jewelry',
    price: 45,
    originalPrice: 60,
    rating: 4.8,
    reviews: 89,
    image: 'images/cat_jewelry.jpg',
    badge: 'Bestseller',
    description: 'Delicate hand-hammered gold-filled crescent pendant on a fine chain. Inspired by moonlit evenings and celestial beauty. Each crescent is individually hammered, making every necklace one of a kind.',
    isNew: false,
    // --- Product page fields (sample inventory; extend per product as real data becomes available) ---
    sku: 'PC-0002',
    stock: 8,
    images: ['images/cat_jewelry.jpg', 'images/pdp_02_b.jpg'],
    details: {
      materials: 'Gold-filled pendant and fine chain',
      process: 'Each crescent is individually hand-hammered'
    }
  },
  {
    id: 3,
    name: 'Macramé Wall Hanging',
    creator: 'Woven by Sarah',
    sellerId: 'seller_003',
    category: 'Home Decor',
    price: 89,
    originalPrice: null,
    rating: 5.0,
    reviews: 67,
    image: 'images/cat_homedecor.jpg',
    badge: 'Handmade',
    description: 'Large-scale macramé wall hanging crafted from natural cotton rope. Features intricate knot patterns and flowing fringe. A stunning statement piece that brings warmth and texture to any space.',
    isNew: true,
    // --- Product page fields (sample inventory; extend per product as real data becomes available) ---
    sku: 'PC-0003',
    stock: 6,
    images: ['images/cat_homedecor.jpg', 'images/pdp_03_b.jpg'],
    details: {
      materials: 'Natural cotton rope',
      process: 'Hand-knotted macramé with intricate knot patterns and flowing fringe'
    }
  },
  {
    id: 4,
    name: 'Botanical Art Print Set',
    creator: 'Amara Jewels',
    sellerId: 'seller_002',
    category: 'Art & Prints',
    price: 35,
    originalPrice: null,
    rating: 4.7,
    reviews: 156,
    image: 'images/cat_art.jpg',
    badge: 'Handmade',
    description: 'A set of three hand-illustrated botanical prints on textured cotton paper. Featuring ferns, wildflowers, and eucalyptus branches in soft earth tones. Printed with archival inks.',
    isNew: false,
    // --- Product page fields (sample inventory; extend per product as real data becomes available) ---
    sku: 'PC-0004',
    stock: 25,
    images: ['images/cat_art.jpg', 'images/pdp_04_b.jpg'],
    details: {
      materials: 'Textured cotton paper, archival inks',
      process: 'Hand-illustrated botanical prints (set of three)'
    }
  },
  {
    id: 5,
    name: 'Hand-Knit Patchwork Cardigan',
    creator: 'Woven by Sarah',
    sellerId: 'seller_003',
    category: 'Clothing',
    price: 128,
    originalPrice: 165,
    rating: 4.9,
    reviews: 43,
    image: 'images/cat_clothing.jpg',
    badge: 'Limited',
    description: 'Chunky hand-knit cardigan in a warm patchwork design. Made from 100% natural wool in cream, terracotta, and olive tones. Each cardigan takes over 40 hours to create by hand.',
    isNew: true,
    // --- Product page fields (sample inventory; extend per product as real data becomes available) ---
    sku: 'PC-0005',
    stock: 3,
    images: ['images/cat_clothing.jpg', 'images/pdp_05_b.jpg'],
    details: {
      materials: '100% natural wool in cream, terracotta and olive tones',
      process: 'Hand-knit in a patchwork design; over 40 hours of work per cardigan'
    }
  },
  {
    id: 6,
    name: 'Speckled Ceramic Mug Set',
    creator: 'Elena Pottery',
    sellerId: 'seller_001',
    category: 'Pottery',
    price: 42,
    originalPrice: null,
    rating: 4.6,
    reviews: 201,
    image: 'images/cat_pottery.jpg',
    badge: 'Handmade',
    description: 'Set of two hand-thrown stoneware mugs with a beautiful speckled glaze. Microwave and dishwasher safe. The perfect companion for your morning ritual.',
    isNew: false,
    // --- Product page fields (sample inventory; extend per product as real data becomes available) ---
    sku: 'PC-0006',
    stock: 15,
    images: ['images/cat_pottery.jpg', 'images/pdp_06_b.jpg'],
    details: {
      materials: 'Stoneware with a speckled glaze',
      process: 'Hand-thrown (set of two mugs)',
      care: 'Microwave and dishwasher safe'
    }
  },
  {
    id: 7,
    name: 'Turquoise Beaded Bracelet',
    creator: 'Amara Jewels',
    sellerId: 'seller_002',
    category: 'Jewelry',
    price: 28,
    originalPrice: null,
    rating: 4.5,
    reviews: 112,
    image: 'images/cat_jewelry.jpg',
    badge: 'Handmade',
    description: 'Hand-strung natural turquoise and gold bead bracelet. Each turquoise bead is unique in color and pattern. Finished with a handmade gold clasp.',
    isNew: false,
    // --- Product page fields (sample inventory; extend per product as real data becomes available) ---
    sku: 'PC-0007',
    stock: 20,
    images: ['images/cat_jewelry.jpg', 'images/pdp_07_b.jpg'],
    details: {
      materials: 'Natural turquoise and gold beads, handmade gold clasp',
      process: 'Hand-strung; each turquoise bead is unique in color and pattern'
    }
  },
  {
    id: 8,
    name: 'Dried Flower Arrangement',
    creator: 'Woven by Sarah',
    sellerId: 'seller_003',
    category: 'Home Decor',
    price: 55,
    originalPrice: 72,
    rating: 4.8,
    reviews: 78,
    image: 'images/cat_homedecor.jpg',
    badge: 'Handmade',
    description: 'Curated dried flower arrangement in a handmade ceramic vessel. Features lavender, eucalyptus, bunny tails, and dried grasses. Lasts for years with minimal care.',
    isNew: false,
    // --- Product page fields (sample inventory; extend per product as real data becomes available) ---
    sku: 'PC-0008',
    stock: 9,
    images: ['images/cat_homedecor.jpg', 'images/pdp_08_b.jpg'],
    details: {
      materials: 'Lavender, eucalyptus, bunny tails and dried grasses in a handmade ceramic vessel',
      process: 'Curated and arranged by hand'
    }
  },
  {
    id: 9,
    name: 'Block Print Art Collection',
    creator: 'Elena Pottery',
    sellerId: 'seller_001',
    category: 'Art & Prints',
    price: 52,
    originalPrice: null,
    rating: 4.9,
    reviews: 64,
    image: 'images/cat_art.jpg',
    badge: 'Handmade',
    description: 'A collection of four hand-carved and hand-pressed block prints. Featuring abstract botanical motifs in olive, terracotta, and charcoal. Printed on handmade paper.',
    isNew: true,
    // --- Product page fields (sample inventory; extend per product as real data becomes available) ---
    sku: 'PC-0009',
    stock: 14,
    images: ['images/cat_art.jpg', 'images/pdp_09_b.jpg'],
    details: {
      materials: 'Handmade paper; olive, terracotta and charcoal inks',
      process: 'Hand-carved and hand-pressed block prints (collection of four)'
    }
  },
  {
    id: 10,
    name: 'Hand-Dyed Indigo Scarf',
    creator: 'Woven by Sarah',
    sellerId: 'seller_003',
    category: 'Clothing',
    price: 65,
    originalPrice: null,
    rating: 4.7,
    reviews: 91,
    image: 'images/cat_clothing.jpg',
    badge: 'Handmade',
    description: 'Linen scarf hand-dyed with natural indigo using traditional shibori techniques. Every fold and tie creates a unique pattern. Soft, lightweight, and naturally antibacterial.',
    isNew: false,
    // --- Product page fields (sample inventory; extend per product as real data becomes available) ---
    sku: 'PC-0010',
    stock: 11,
    images: ['images/cat_clothing.jpg', 'images/pdp_10_b.jpg'],
    details: {
      materials: 'Linen, natural indigo dye',
      process: 'Hand-dyed with natural indigo using traditional shibori techniques'
    }
  },
  {
    id: 11,
    name: 'Woven Market Tote',
    creator: 'Woven by Sarah',
    sellerId: 'seller_003',
    category: 'Bags',
    price: 78,
    originalPrice: null,
    rating: 4.8,
    reviews: 55,
    image: 'images/cat_homedecor.jpg',
    badge: 'Handmade',
    description: 'Handwoven market tote made from sustainably sourced jute and cotton. Features a classic stripe pattern in natural and indigo. Sturdy enough for everyday use.',
    isNew: false,
    // --- Product page fields (sample inventory; extend per product as real data becomes available) ---
    sku: 'PC-0011',
    stock: 7,
    images: ['images/cat_clothing.jpg', 'images/pdp_11_b.jpg'],
    details: {
      materials: 'Sustainably sourced jute and cotton',
      process: 'Handwoven in a classic stripe pattern'
    }
  },
  {
    id: 12,
    name: 'Beeswax Taper Candles',
    creator: 'Elena Pottery',
    sellerId: 'seller_001',
    category: 'Candles',
    price: 24,
    originalPrice: null,
    rating: 4.6,
    reviews: 189,
    image: 'images/cat_pottery.jpg',
    badge: 'Handmade',
    description: 'Set of four hand-dipped pure beeswax taper candles. Naturally honey-scented with a warm golden glow. Made with 100% pure beeswax from local apiaries.',
    isNew: false,
    // --- Product page fields (sample inventory; extend per product as real data becomes available) ---
    sku: 'PC-0012',
    stock: 30,
    images: ['images/cat_pottery.jpg', 'images/pdp_12_b.jpg'],
    details: {
      materials: '100% pure beeswax',
      process: 'Hand-dipped (set of four tapers)'
    }
  }
];

// ===== DATA: Sellers (dummy profiles for the prototype) =====
// Every product references one of these through `sellerId`.
// These are SAMPLE profiles, not real businesses. `rating`, `responseRate`
// and `verification` are placeholder values for demonstration only.
const sellersData = [
  {
    id: 'seller_001',
    name: 'Elena Vasquez',
    shop: 'Elena Pottery',
    location: 'Oaxaca, Mexico',
    description: 'A small ceramics studio making wheel-thrown pottery and a few hand-finished home pieces. Everything is made in small batches.',
    bio: '"I believe every cup of coffee tastes better from a vessel shaped by human hands. My work celebrates the beauty of imperfection."',
    rating: 4.8,
    responseRate: 97,
    verification: 'verified',
    sales: 1240,
    avatar: null,
    gradient: 'linear-gradient(135deg, #A96045, #C4836A)'
  },
  {
    id: 'seller_002',
    name: 'Amara Johnson',
    shop: 'Amara Jewels',
    location: 'Portland, Oregon',
    description: 'Hand-hammered and hand-strung jewelry, plus a small selection of botanical prints, made with quiet, everyday wear in mind.',
    bio: '"Each piece I create carries a piece of my story. I want my jewelry to feel like a quiet conversation between the maker and the wearer."',
    rating: 4.9,
    responseRate: 95,
    verification: 'verified',
    sales: 2180,
    avatar: null,
    gradient: 'linear-gradient(135deg, #C8A96E, #E0CC9E)'
  },
  {
    id: 'seller_003',
    name: 'Sarah Chen',
    shop: 'Woven by Sarah',
    location: 'Byron Bay, Australia',
    description: 'Fiber artist working in macramé, weaving, knitting and natural dyeing, with a few dried-flower pieces for the home.',
    bio: '"Fiber art is my meditation. Every knot tied is an intention set. I create pieces that make spaces feel like home."',
    rating: 4.9,
    responseRate: 92,
    verification: 'pending',
    sales: 890,
    avatar: null,
    gradient: 'linear-gradient(135deg, #77745B, #9A9778)'
  }
];

// ===== DATA HELPERS =====
function getSellerById(sellerId) {
  return sellersData.find(s => s.id === sellerId) || null;
}

function getProductById(productId) {
  const id = Number(productId);
  return productsData.find(p => p.id === id) || null;
}

function getProductsBySeller(sellerId) {
  return productsData.filter(p => p.sellerId === sellerId);
}

function productUrl(productId) {
  const staticPage = window.PC_PRODUCT_PAGES && window.PC_PRODUCT_PAGES[productId];
  if (staticPage) return staticPage;
  return `${window.PC_ROOT || ''}product.html?id=${encodeURIComponent(productId)}`;
}

// Keep the denormalised `creator` label on each product in sync with its seller,
// so a seller is always shown with the same shop name everywhere.
productsData.forEach(p => {
  const seller = getSellerById(p.sellerId);
  if (seller) p.creator = seller.shop;
});


// ===== STATE =====
const CART_STORAGE_KEY = 'progcraft_cart';
const WISHLIST_STORAGE_KEY = 'progcraft_wishlist';

// Cart and wishlist live in localStorage so they survive moving between
// index.html and product.html (they are the same cart/wishlist on both pages).
function loadCart() {
  try {
    const saved = JSON.parse(localStorage.getItem(CART_STORAGE_KEY) || '[]');
    return saved
      .map(entry => {
        const product = getProductById(entry.id);
        if (product) return { ...product, qty: Math.max(1, Number(entry.qty) || 1) };
        // Keep catalog items the current page does not load as a snapshot,
        // so a cart built in pages/ survives a visit to the homepage.
        if (entry.name && Number.isFinite(Number(entry.price))) {
          return {
            id: entry.id,
            name: entry.name,
            image: entry.image,
            price: Number(entry.price),
            creator: entry.creator || '',
            stock: entry.stock,
            sellerId: entry.sellerId,
            qty: Math.max(1, Number(entry.qty) || 1)
          };
        }
        return null;
      })
      .filter(Boolean);
  } catch (e) {
    return [];
  }
}

function saveCart() {
  try {
    const snapshot = cart.map(i => ({
      id: i.id,
      qty: i.qty,
      name: i.name,
      image: i.image,
      price: i.price,
      creator: i.creator,
      stock: i.stock,
      sellerId: i.sellerId
    }));
    localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(snapshot));
  } catch (e) { /* storage unavailable: cart still works for this page view */ }
}

function loadWishlist() {
  try {
    const saved = JSON.parse(localStorage.getItem(WISHLIST_STORAGE_KEY) || '[]');
    return saved.map(Number).filter(id => Number.isFinite(id));
  } catch (e) {
    return [];
  }
}

function saveWishlist() {
  try {
    localStorage.setItem(WISHLIST_STORAGE_KEY, JSON.stringify(wishlist));
  } catch (e) { /* ignore */ }
}

let cart = loadCart();
let wishlist = loadWishlist();
let filteredProducts = [...productsData];


// ===== INITIALIZATION =====
document.addEventListener('DOMContentLoaded', () => {
  // Shared by every page (index.html and product.html)
  initNavbarScroll();
  initSearch();
  initScrollAnimations();
  updateCartBadge();
  updateWishlistBadge();
  renderCart();

  // Homepage-only content
  if (!document.getElementById('products-grid')) return;

  showSkeleton();

  setTimeout(() => {
    hideSkeleton();
    renderProducts(productsData);
    renderCreators();
    initScrollAnimations();
    applyUrlParams();
  }, 600);
});

// Lets other pages deep-link into the homepage: index.html?category=Pottery,
// ?seller=seller_001, ?q=vase, or index.html#creators
function applyUrlParams() {
  const params = new URLSearchParams(window.location.search);
  const category = params.get('category');
  const sellerId = params.get('seller');
  const query = params.get('q');

  if (sellerId && getSellerById(sellerId)) {
    showCreatorProfile(sellerId);
    return;
  }
  if (category) {
    const select = document.getElementById('filter-category');
    if ([...select.options].some(o => o.value === category)) {
      select.value = category;
      applyFilters();
      return;
    }
  }
  if (query) {
    const input = document.getElementById('search-input');
    input.value = query;
    input.dispatchEvent(new Event('input'));
    input.classList.add('expanded');
    return;
  }
  if (window.location.hash && window.location.hash.length > 1) {
    scrollToSection(window.location.hash.slice(1));
  }
}


// ===== NAVBAR =====
function initNavbarScroll() {
  const navbar = document.getElementById('navbar');
  if (!navbar) return;
  let lastScroll = 0;
  navbar.classList.toggle('scrolled', window.pageYOffset > 50);
  
  window.addEventListener('scroll', () => {
    const currentScroll = window.pageYOffset;
    
    if (currentScroll > 50) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }
    
    lastScroll = currentScroll;
  });
}

function toggleMobileNav() {
  const hamburger = document.getElementById('hamburger');
  const mobileNav = document.getElementById('mobile-nav');
  
  hamburger.classList.toggle('active');
  mobileNav.classList.toggle('open');
  
  // Prevent body scroll when menu is open
  document.body.style.overflow = mobileNav.classList.contains('open') ? 'hidden' : '';
}

function scrollToSection(id) {
  const el = document.getElementById(id);
  if (el) {
    const offset = 80;
    const top = el.getBoundingClientRect().top + window.pageYOffset - offset;
    window.scrollTo({ top, behavior: 'smooth' });
  }
  
  // Update active nav link
  document.querySelectorAll('.navbar-nav .nav-link').forEach(link => link.classList.remove('active'));
  event?.preventDefault?.();
}


// ===== SEARCH =====
function initSearch() {
  const toggle = document.getElementById('search-toggle');
  const input = document.getElementById('search-input');
  if (!toggle || !input) return;
  const onHomepage = !!document.getElementById('products-grid');
  
  toggle.addEventListener('click', () => {
    input.classList.toggle('expanded');
    if (input.classList.contains('expanded')) {
      input.focus();
    }
  });
  
  // Off the homepage there is no product grid: Enter sends the search to it.
  input.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' && !onHomepage && input.value.trim()) {
      window.location.href = `${window.PC_ROOT || ''}index.html?q=${encodeURIComponent(input.value.trim())}#products`;
    }
  });
  
  input.addEventListener('input', (e) => {
    if (!onHomepage) return;
    const query = e.target.value.toLowerCase().trim();
    if (query === '') {
      filteredProducts = [...productsData];
    } else {
      filteredProducts = productsData.filter(p =>
        p.name.toLowerCase().includes(query) ||
        p.creator.toLowerCase().includes(query) ||
        p.category.toLowerCase().includes(query)
      );
    }
    renderProducts(filteredProducts);
  });
  
  // Close search on click outside
  document.addEventListener('click', (e) => {
    if (!e.target.closest('.navbar-search')) {
      input.classList.remove('expanded');
    }
  });
}


// ===== PRODUCTS =====
function renderProducts(products) {
  const grid = document.getElementById('products-grid');
  const empty = document.getElementById('products-empty');
  
  if (products.length === 0) {
    grid.style.display = 'none';
    empty.style.display = 'block';
    return;
  }
  
  grid.style.display = '';
  empty.style.display = 'none';
  
  grid.innerHTML = products.map((product, index) => productCardHTML(product, index)).join('');
  
  // Reinitialize scroll animations for new elements
  initScrollAnimations();
}

// Single source of truth for the product card markup (homepage grid and
// the "Related products" section on the product page).
function productCardHTML(product, index = 0, options = {}) {
  const { reveal = true, creatorLink = true } = options;
  const isWishlisted = wishlist.includes(product.id);
  const starsHtml = generateStars(product.rating);
  const revealClass = reveal ? `reveal reveal-delay-${(index % 4) + 1}` : '';
  const url = productUrl(product.id);
  const soldOut = typeof product.stock === 'number' && product.stock <= 0;
  
  return `
    <div class="product-card ${revealClass}" data-product-id="${product.id}">
      <div class="product-card-image">
        <a href="${url}" aria-label="View ${product.name}" tabindex="-1">
          <img src="${product.image}" alt="${product.name}" loading="lazy">
        </a>
        
        <div class="product-badge">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" width="12" height="12"><path d="M12 2L9 9H2l6 4-2 7 6-4 6 4-2-7 6-4h-7z"/></svg>
          ${product.badge}
        </div>
        
        <button class="product-wishlist ${isWishlisted ? 'active' : ''}" onclick="toggleWishlist(${product.id})" aria-label="Add to wishlist">
          <svg viewBox="0 0 24 24"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/></svg>
        </button>
        
        <div class="product-quick-add">
          <button class="btn btn-primary" onclick="addToCart(${product.id})" ${soldOut ? 'disabled' : ''}>
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z"/><line x1="3" y1="6" x2="21" y2="6"/><path d="M16 10a4 4 0 0 1-8 0"/></svg>
            ${soldOut ? 'Out of stock' : 'Add to Cart'}
          </button>
        </div>
      </div>
      
      <div class="product-card-info">
        <span class="product-creator"${creatorLink ? ` onclick="showCreatorProfile('${product.sellerId}')"` : ''}>${product.creator}</span>
        <h3 class="product-name"><a href="${url}">${product.name}</a></h3>
        <div class="product-rating">
          <div class="stars">${starsHtml}</div>
          <span class="rating-count">(${product.reviews})</span>
        </div>
        <div class="product-price">
          $${product.price.toFixed(2)}
          ${product.originalPrice ? `<span class="original-price">$${product.originalPrice.toFixed(2)}</span>` : ''}
        </div>
      </div>
    </div>
  `;
}

function generateStars(rating) {
  let html = '';
  for (let i = 1; i <= 5; i++) {
    if (i <= Math.floor(rating)) {
      html += '<svg viewBox="0 0 24 24"><path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/></svg>';
    } else if (i - 0.5 <= rating) {
      html += '<svg viewBox="0 0 24 24"><defs><linearGradient id="half"><stop offset="50%" stop-color="#C8A96E"/><stop offset="50%" stop-color="#E8DAC6"/></linearGradient></defs><path fill="url(#half)" d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/></svg>';
    } else {
      html += '<svg viewBox="0 0 24 24" class="empty"><path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/></svg>';
    }
  }
  return html;
}

function showSkeleton() {
  document.getElementById('products-skeleton').style.display = 'grid';
  document.getElementById('products-grid').style.display = 'none';
}

function hideSkeleton() {
  document.getElementById('products-skeleton').style.display = 'none';
  document.getElementById('products-grid').style.display = '';
}


// ===== FILTERS =====
function applyFilters() {
  const category = document.getElementById('filter-category').value;
  const price = document.getElementById('filter-price').value;
  const sort = document.getElementById('filter-sort').value;
  
  let results = [...productsData];
  
  // Category filter
  if (category !== 'all') {
    results = results.filter(p => p.category === category);
  }
  
  // Price filter
  if (price !== 'all') {
    const [min, max] = price.split('-').map(Number);
    if (price === '100+') {
      results = results.filter(p => p.price >= 100);
    } else {
      results = results.filter(p => p.price >= min && p.price <= max);
    }
  }
  
  // Sort
  switch (sort) {
    case 'price-low':
      results.sort((a, b) => a.price - b.price);
      break;
    case 'price-high':
      results.sort((a, b) => b.price - a.price);
      break;
    case 'rating':
      results.sort((a, b) => b.rating - a.rating);
      break;
    case 'newest':
      results.sort((a, b) => (b.isNew ? 1 : 0) - (a.isNew ? 1 : 0));
      break;
  }
  
  // Show loading briefly
  showSkeleton();
  setTimeout(() => {
    hideSkeleton();
    filteredProducts = results;
    renderProducts(results);
  }, 300);
}

function filterByCategory(category) {
  document.getElementById('filter-category').value = category;
  applyFilters();
  scrollToSection('products');
}

function resetFilters() {
  document.getElementById('filter-category').value = 'all';
  document.getElementById('filter-price').value = 'all';
  document.getElementById('filter-sort').value = 'featured';
  filteredProducts = [...productsData];
  renderProducts(productsData);
}


// ===== CART =====
function getStockLimit(product) {
  return typeof product.stock === 'number' ? product.stock : Infinity;
}

// qty is optional (defaults to 1) so existing card buttons keep working.
// Returns true when something was added.
function addToCart(productId, qty = 1, options = {}) {
  const { openDrawer = true } = options;
  const product = getProductById(productId);
  if (!product) return false;
  
  qty = Math.max(1, Math.floor(Number(qty) || 1));
  const limit = getStockLimit(product);
  
  if (limit <= 0) {
    showToast(`${product.name} is out of stock`, 'error');
    return false;
  }
  
  const existingItem = cart.find(item => item.id === product.id);
  const inCart = existingItem ? existingItem.qty : 0;
  const allowed = Math.min(qty, limit - inCart);
  
  if (allowed <= 0) {
    showToast(`You already have all ${limit} available in your cart`, 'info');
    return false;
  }
  
  if (existingItem) {
    existingItem.qty += allowed;
  } else {
    cart.push({ ...product, qty: allowed });
  }
  
  saveCart();
  updateCartBadge();
  renderCart();
  
  if (allowed < qty) {
    showToast(`Only ${limit} of ${product.name} available — added ${allowed}`, 'info');
  } else {
    showToast(`${product.name} added to cart!`, 'success');
  }
  
  // Open cart drawer
  if (openDrawer && !document.getElementById('cart-drawer').classList.contains('open')) {
    toggleCart();
  }
  return true;
}

// "Buy Now": the prototype has no checkout page yet, so this adds the item and
// opens the existing cart drawer, whose checkout button is the current endpoint.
function buyNow(productId, qty = 1) {
  addToCart(productId, qty);
}

function removeFromCart(productId) {
  cart = cart.filter(item => item.id !== productId);
  saveCart();
  updateCartBadge();
  renderCart();
  showToast('Item removed from cart', 'info');
}

function updateCartQty(productId, delta) {
  const item = cart.find(i => i.id === productId);
  if (!item) return;
  
  if (delta > 0 && item.qty + delta > getStockLimit(item)) {
    showToast(`Only ${item.stock} available`, 'info');
    return;
  }
  
  item.qty += delta;
  if (item.qty <= 0) {
    removeFromCart(productId);
    return;
  }
  
  saveCart();
  updateCartBadge();
  renderCart();
}

function updateCartBadge() {
  const badge = document.getElementById('cart-badge');
  const total = cart.reduce((sum, item) => sum + item.qty, 0);
  badge.textContent = total;
  badge.classList.toggle('show', total > 0);
}

function toggleCart() {
  const drawer = document.getElementById('cart-drawer');
  const overlay = document.getElementById('cart-overlay');
  
  drawer.classList.toggle('open');
  overlay.classList.toggle('open');
  document.body.style.overflow = drawer.classList.contains('open') ? 'hidden' : '';
  
  renderCart();
}

function renderCart() {
  const cartItems = document.getElementById('cart-items');
  const cartFooter = document.getElementById('cart-footer');
  
  if (cart.length === 0) {
    cartItems.innerHTML = `
      <div class="cart-empty">
        <svg viewBox="0 0 24 24" stroke-linecap="round" stroke-linejoin="round">
          <path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z"/>
          <line x1="3" y1="6" x2="21" y2="6"/>
          <path d="M16 10a4 4 0 0 1-8 0"/>
        </svg>
        <h3>Your cart is empty</h3>
        <p>Discover handmade treasures and add them here.</p>
        <button class="btn btn-secondary" onclick="toggleCart(); scrollToSection('products')">Browse Products</button>
      </div>
    `;
    cartFooter.style.display = 'none';
    return;
  }
  
  cartFooter.style.display = 'block';
  
  cartItems.innerHTML = cart.map(item => `
    <div class="cart-item">
      <div class="cart-item-image">
        <img src="${item.image}" alt="${item.name}">
      </div>
      <div class="cart-item-details">
        <div class="cart-item-name"><a href="${productUrl(item.id)}">${item.name}</a></div>
        <div class="cart-item-creator">${item.creator}</div>
        <div class="cart-item-bottom">
          <span class="cart-item-price">$${(item.price * item.qty).toFixed(2)}</span>
          <div class="cart-item-qty">
            <button onclick="updateCartQty(${item.id}, -1)">−</button>
            <span>${item.qty}</span>
            <button onclick="updateCartQty(${item.id}, 1)">+</button>
          </div>
          <button class="cart-item-remove" onclick="removeFromCart(${item.id})" aria-label="Remove item">
            <svg viewBox="0 0 24 24"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>
          </button>
        </div>
      </div>
    </div>
  `).join('');
  
  // Update total
  const total = cart.reduce((sum, item) => sum + (item.price * item.qty), 0);
  document.getElementById('cart-total').textContent = `$${total.toFixed(2)}`;
}


// ===== WISHLIST =====
function updateWishlistBadge() {
  const badge = document.getElementById('wishlist-badge');
  if (!badge) return;
  badge.textContent = wishlist.length;
  badge.classList.toggle('show', wishlist.length > 0);
}

function toggleWishlist(productId) {
  const index = wishlist.indexOf(productId);
  const product = getProductById(productId);
  if (!product) return;
  
  if (index > -1) {
    wishlist.splice(index, 1);
    showToast(`${product.name} removed from wishlist`, 'info');
  } else {
    wishlist.push(productId);
    showToast(`${product.name} added to wishlist!`, 'success');
  }
  
  saveWishlist();
  updateWishlistBadge();
  
  // Update button states (product cards)
  document.querySelectorAll('.product-wishlist').forEach(btn => {
    const card = btn.closest('.product-card');
    if (card) {
      const id = parseInt(card.dataset.productId);
      btn.classList.toggle('active', wishlist.includes(id));
    }
  });
  
  // Update any other wishlist controls (e.g. the product page button)
  document.querySelectorAll('[data-wishlist-id]').forEach(btn => {
    const active = wishlist.includes(Number(btn.dataset.wishlistId));
    btn.classList.toggle('active', active);
    btn.setAttribute('aria-pressed', String(active));
    const label = btn.querySelector('[data-wishlist-label]');
    if (label) label.textContent = active ? 'In your wishlist' : 'Add to Wishlist';
  });
}


// ===== PRODUCT PAGE =====
// The old quick-view modal was replaced by a dedicated page (product.html?id=N).
// This tiny helper keeps any remaining openProductModal(id) callers working.
function openProductPage(productId) {
  window.location.href = productUrl(productId);
}

function openProductModal(productId) {
  openProductPage(productId);
}


// ===== CREATORS =====
function renderCreators() {
  const grid = document.getElementById('creators-grid');
  
  grid.innerHTML = sellersData.map((creator, index) => {
    const delayClass = `reveal-delay-${index + 1}`;
    const productCount = getProductsBySeller(creator.id).length;
    const initials = creator.name.split(' ').map(n => n[0]).join('');
    
    return `
      <div class="creator-card reveal ${delayClass}">
        <div class="creator-avatar">
          <div class="creator-avatar-svg" style="background:${creator.gradient};">
            <span style="font-family:var(--font-heading);font-size:1.6rem;font-weight:600;color:var(--white);">${initials}</span>
          </div>
        </div>
        <h3 class="creator-name">${creator.name}</h3>
        <div class="creator-location">
          <svg viewBox="0 0 24 24"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/></svg>
          ${creator.location}
        </div>
        <p class="creator-bio">${creator.bio}</p>
        <div class="creator-stats">
          <div>
            <span class="creator-stat-number">${productCount}</span>
            <span class="creator-stat-label">Products</span>
          </div>
          <div>
            <span class="creator-stat-number">${creator.sales.toLocaleString()}</span>
            <span class="creator-stat-label">Sales</span>
          </div>
        </div>
        <button class="btn btn-secondary btn-sm" onclick="showCreatorProfile('${creator.id}')">View Shop</button>
      </div>
    `;
  }).join('');
}

function showCreatorProfile(creatorId) {
  const creator = getSellerById(creatorId);
  if (!creator) return;

  const select = document.getElementById('filter-category');
  if (!select) {
    // On the PDP or a catalog page there is no homepage filter: send the
    // visitor to the maker's catalog category instead of failing.
    const product = productsData.find(p => p.sellerId === creatorId);
    const categoryPage = product && window.PC_CATEGORY_PAGES && window.PC_CATEGORY_PAGES[product.category];
    if (categoryPage) {
      window.location.href = categoryPage;
      return;
    }
    window.location.href = `${window.PC_ROOT || ''}index.html?seller=${encodeURIComponent(creatorId)}#products`;
    return;
  }

  // Filter products by this creator
  select.value = 'all';
  const creatorProducts = getProductsBySeller(creatorId);
  renderProducts(creatorProducts);
  scrollToSection('products');
  showToast(`Showing products by ${creator.shop}`, 'info');
}


// ===== AUTH MODAL =====
function openAuthModal(mode = 'login') {
  const modal = document.getElementById('auth-modal');
  modal.classList.add('open');
  document.body.style.overflow = 'hidden';
  switchAuth(mode);
}

function closeAuthModal() {
  document.getElementById('auth-modal').classList.remove('open');
  document.body.style.overflow = '';
}

function switchAuth(mode) {
  const login = document.getElementById('auth-login');
  const signup = document.getElementById('auth-signup');
  
  if (mode === 'signup') {
    login.style.display = 'none';
    signup.style.display = 'block';
  } else {
    login.style.display = 'block';
    signup.style.display = 'none';
  }
}

function handleLogin(e) {
  e.preventDefault();
  closeAuthModal();
  showToast('Welcome back to Handmade Marketplace!', 'success');
}

function handleSignup(e) {
  e.preventDefault();
  closeAuthModal();
  showToast('Welcome to Handmade Marketplace! 🎉', 'success');
}


// ===== NEWSLETTER =====
function handleNewsletter(e) {
  e.preventDefault();
  const email = document.getElementById('newsletter-email');
  showToast(`Subscribed! We'll send handmade stories to ${email.value}`, 'success');
  email.value = '';
}


// ===== TOAST NOTIFICATIONS =====
function showToast(message, type = 'info') {
  const container = document.getElementById('toast-container');
  const toast = document.createElement('div');
  toast.className = `toast toast-${type}`;
  
  let icon = '';
  switch (type) {
    case 'success':
      icon = '<svg viewBox="0 0 24 24" fill="none" stroke="#6B8E5E" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><polyline points="22 4 12 14.01 9 11.01"/></svg>';
      break;
    case 'error':
      icon = '<svg viewBox="0 0 24 24" fill="none" stroke="#C45B4A" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><line x1="15" y1="9" x2="9" y2="15"/><line x1="9" y1="9" x2="15" y2="15"/></svg>';
      break;
    case 'info':
      icon = '<svg viewBox="0 0 24 24" fill="none" stroke="#C8A96E" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><line x1="12" y1="16" x2="12" y2="12"/><line x1="12" y1="8" x2="12.01" y2="8"/></svg>';
      break;
  }
  
  toast.innerHTML = `${icon}<span>${message}</span>`;
  container.appendChild(toast);
  
  // Auto remove
  setTimeout(() => {
    toast.classList.add('removing');
    setTimeout(() => toast.remove(), 300);
  }, 3000);
}


// ===== SCROLL ANIMATIONS =====
function initScrollAnimations() {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  }, {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
  });
  
  document.querySelectorAll('.reveal:not(.visible)').forEach(el => {
    observer.observe(el);
  });
}


// ===== KEYBOARD SHORTCUTS =====
document.addEventListener('keydown', (e) => {
  // Escape key to close modals
  if (e.key === 'Escape') {
    closeAuthModal();
    if (document.getElementById('cart-drawer').classList.contains('open')) {
      toggleCart();
    }
    if (document.getElementById('mobile-nav').classList.contains('open')) {
      toggleMobileNav();
    }
  }
  
  // Ctrl+K for search
  if ((e.ctrlKey || e.metaKey) && e.key === 'k') {
    e.preventDefault();
    const input = document.getElementById('search-input');
    input.classList.add('expanded');
    input.focus();
  }
});
