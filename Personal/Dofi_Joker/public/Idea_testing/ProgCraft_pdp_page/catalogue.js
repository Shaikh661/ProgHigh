/* ===================================================
   CATEGORY CATALOGUE PAGES — search / filter / sort / render
   Runs on every catalogue page (crochet, sculpture, jewelry, pottery, bracelets). Depends on app.js
   (productsData, productCardHTML, productUrl, wishlist + cart).
   =================================================== */
(function () {
  const root = document.getElementById('catalogue');
  if (!root) return;

  const categoryId = root.dataset.categoryId;
  const products = getProductsByCategoryId(categoryId);
  const grid = document.getElementById('catalogue-grid');
  const empty = document.getElementById('catalogue-empty');
  const searchInput = document.getElementById('cat-search-input');
  const priceSelect = document.getElementById('cat-filter-price');
  const sortSelect = document.getElementById('cat-filter-sort');
  const statusEl = document.getElementById('cat-count');

  const state = { q: '', price: 'all', sort: 'featured' };

  // Price filter values: "min-max" (min inclusive, max exclusive) or "min+".
  function inPriceRange(p, range) {
    if (range === 'all') return true;
    if (range.endsWith('+')) return p.price >= Number(range.slice(0, -1));
    const [min, max] = range.split('-').map(Number);
    return p.price >= min && p.price < max;
  }

  function sortList(list, sort) {
    const out = [...list];
    switch (sort) {
      case 'price-low':  out.sort((a, b) => a.price - b.price); break;
      case 'price-high': out.sort((a, b) => b.price - a.price); break;
      case 'rating':     out.sort((a, b) => b.rating - a.rating || b.reviews - a.reviews); break;
      case 'newest':     out.sort((a, b) => (b.isNew ? 1 : 0) - (a.isNew ? 1 : 0) || b.id - a.id); break;
      default: break; // featured = catalogue order
    }
    return out;
  }

  function getVisible() {
    const q = state.q.trim().toLowerCase();
    const filtered = products.filter(p =>
      (!q || p.name.toLowerCase().includes(q)) && inPriceRange(p, state.price)
    );
    return sortList(filtered, state.sort);
  }

  function render() {
    const list = getVisible();
    grid.innerHTML = list.map((p, i) => productCardHTML(p, i, { reveal: false, viewButton: true })).join('');
    grid.hidden = list.length === 0;
    empty.hidden = list.length !== 0;
    statusEl.textContent = list.length === products.length
      ? `Showing all ${products.length} products`
      : `Showing ${list.length} of ${products.length} products`;
    syncUrl();
  }

  // Keep the current view in the URL so Back from a product page restores it.
  function syncUrl() {
    const params = new URLSearchParams();
    if (state.q.trim()) params.set('q', state.q.trim());
    if (state.price !== 'all') params.set('price', state.price);
    if (state.sort !== 'featured') params.set('sort', state.sort);
    const qs = params.toString();
    try { history.replaceState(null, '', qs ? `?${qs}` : location.pathname); } catch (e) { /* file:// etc. */ }
  }

  function readUrl() {
    const params = new URLSearchParams(location.search);
    const price = params.get('price');
    const sort = params.get('sort');
    state.q = params.get('q') || '';
    if (price && [...priceSelect.options].some(o => o.value === price)) state.price = price;
    if (sort && [...sortSelect.options].some(o => o.value === sort)) state.sort = sort;
    searchInput.value = state.q;
    priceSelect.value = state.price;
    sortSelect.value = state.sort;
  }

  window.resetCatalogueFilters = function () {
    state.q = ''; state.price = 'all'; state.sort = 'featured';
    searchInput.value = ''; priceSelect.value = 'all'; sortSelect.value = 'featured';
    render();
  };

  searchInput.addEventListener('input', e => { state.q = e.target.value; render(); });
  priceSelect.addEventListener('change', e => { state.price = e.target.value; render(); });
  sortSelect.addEventListener('change', e => { state.sort = e.target.value; render(); });
  document.getElementById('cat-search-form').addEventListener('submit', e => e.preventDefault());

  // Whole card opens the product page; real buttons/links keep their own behaviour.
  grid.addEventListener('click', e => {
    if (e.target.closest('a, button, .product-creator')) return;
    const card = e.target.closest('.product-card');
    if (card) window.location.href = productUrl(card.dataset.productId);
  });

  document.querySelectorAll('[data-cat-total]').forEach(el => { el.textContent = products.length; });

  readUrl();
  render();
})();
