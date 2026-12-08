/* ===================================================
   CROCHET CATALOG — renders product grids for pages.html
   and the category pages from pages/catalog-data.js.
   Uses app.js helpers (productCardHTML, initScrollAnimations)
   so cards match the homepage exactly.
   =================================================== */
(function () {
  'use strict';

  const catalog = window.PC_CATALOG || { categories: [], products: [] };

  function renderGrid(grid) {
    const key = grid.getAttribute('data-catalog-products');
    const list = key === 'all'
      ? catalog.products
      : catalog.products.filter(product => product.category === key);

    if (!list.length) {
      grid.innerHTML = '<p class="catalog-empty">No pieces in this category yet. New handmade work is added all the time.</p>';
      return;
    }

    grid.innerHTML = list
      .map((product, index) => productCardHTML(product, index, { creatorLink: false }))
      .join('');
  }

  document.addEventListener('DOMContentLoaded', () => {
    document.querySelectorAll('[data-catalog-products]').forEach(renderGrid);
    if (typeof initScrollAnimations === 'function') initScrollAnimations();
  });
})();
