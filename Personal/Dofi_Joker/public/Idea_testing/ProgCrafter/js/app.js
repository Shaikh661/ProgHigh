/* ProgCrafter — shared core: storage, helpers, layout shell, generic page builders */
window.PC = window.PC || {};
(function (PC) {
  PC.pages = PC.pages || {};
  PC.root = document.body.getAttribute('data-root') || '';
  PC.page = document.body.getAttribute('data-page') || 'index';

  /* ---------- storage ---------- */
  PC.load = function (k, def) { try { var v = localStorage.getItem('pc_' + k); return v ? JSON.parse(v) : (typeof def === 'function' ? def() : JSON.parse(JSON.stringify(def))); } catch (e) { return JSON.parse(JSON.stringify(def)); } };
  PC.save = function (k, v) { try { localStorage.setItem('pc_' + k, JSON.stringify(v)); return true; } catch (e) { PC.toast('Storage is full - demo data not saved', 'error'); return false; } };
  PC.getProducts = function () { return PC.load('products', PC.defaultProducts); };
  PC.saveProducts = function (v) { PC.save('products', v); };
  PC.getOrders = function () { return PC.load('orders', PC.defaultOrders); };
  PC.saveOrders = function (v) { PC.save('orders', v); };
  PC.resetDemo = function () { Object.keys(localStorage).filter(function (k) { return k.indexOf('pc_') === 0; }).forEach(function (k) { localStorage.removeItem(k); }); location.reload(); };

  /* ---------- helpers ---------- */
  PC.esc = function (s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); };
  PC.money = function (n) { return 'Rs. ' + Number(n || 0).toLocaleString('en-PK'); };
  PC.href = function (p) { return p === 'index.html' ? PC.root + 'index.html' : (PC.root ? '' : 'pages/') + p; };
  PC.img = function (color, label) {
    var t = (label || '').split(' ').slice(0, 2).map(function (w) { return w[0] || ''; }).join('').toUpperCase();
    var svg = '<svg xmlns="http://www.w3.org/2000/svg" width="200" height="200"><rect width="200" height="200" fill="' + color + '"/><circle cx="100" cy="100" r="62" fill="none" stroke="rgba(255,255,255,.45)" stroke-width="3"/><path d="M50 150 Q100 70 150 150" fill="none" stroke="rgba(255,255,255,.35)" stroke-width="3"/><text x="100" y="116" font-family="Georgia,serif" font-size="46" text-anchor="middle" fill="#fff">' + t + '</text></svg>';
    return 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(svg);
  };
  PC.prodImg = function (p) { return (p.images && p.images[0]) || PC.img(p.color || '#c2623f', p.name); };
  PC.icons = {
    home: 'M3 11l9-8 9 8M5 10v10h5v-6h4v6h5V10', box: 'M21 8l-9-5-9 5v8l9 5 9-5zM3 8l9 5 9-5M12 13v8', trend: 'M3 17l6-6 4 4 8-8M15 7h6v6',
    receipt: 'M5 3h14v18l-3-2-2 2-2-2-2 2-2-2-3 2zM9 8h6M9 12h6', megaphone: 'M3 11v2a1 1 0 001 1h3l8 4V6L7 10H4a1 1 0 00-1 1zM19 9a4 4 0 010 6', target: 'M12 21a9 9 0 100-18 9 9 0 000 18zM12 16a4 4 0 100-8 4 4 0 000 8z',
    chart: 'M4 20V10M10 20V4M16 20v-8M22 20H2', book: 'M4 4h12a4 4 0 014 4v12H8a4 4 0 01-4-4zM4 16a4 4 0 014-4h12', store: 'M3 9l2-5h14l2 5M4 9v11h16V9M9 20v-6h6v6', wallet: 'M3 7h16a2 2 0 012 2v9a2 2 0 01-2 2H5a2 2 0 01-2-2zM3 7l12-3v3M17 14h2', cog: 'M12 15a3 3 0 100-6 3 3 0 000 6zM19 12a7 7 0 00-.1-1.2l2-1.5-2-3.4-2.3 1a7 7 0 00-2-1.2L14.3 3h-4l-.4 2.7a7 7 0 00-2 1.2l-2.3-1-2 3.4 2 1.5a7 7 0 000 2.4l-2 1.5 2 3.4 2.3-1a7 7 0 002 1.2l.4 2.7h4l.4-2.7a7 7 0 002-1.2l2.3 1 2-3.4-2-1.5c.1-.4.1-.8.1-1.2z',
    chev: 'M6 9l6 6 6-6', search: 'M11 19a8 8 0 100-16 8 8 0 000 16zM21 21l-4.3-4.3', bell: 'M18 8a6 6 0 10-12 0c0 7-3 9-3 9h18s-3-2-3-9M13.7 21a2 2 0 01-3.4 0', menu: 'M3 6h18M3 12h18M3 18h18', plus: 'M12 5v14M5 12h14', user: 'M20 21v-2a4 4 0 00-4-4H8a4 4 0 00-4 4v2M12 11a4 4 0 100-8 4 4 0 000 8z', users: 'M17 21v-2a4 4 0 00-4-4H5a4 4 0 00-4 4v2M9 11a4 4 0 100-8 4 4 0 000 8zM23 21v-2a4 4 0 00-3-3.9M16 3.1a4 4 0 010 7.8',
    image: 'M3 5h18v14H3zM8.5 10a1.5 1.5 0 100-3 1.5 1.5 0 000 3zM21 15l-5-5-9 9', truck: 'M1 6h13v10H1zM14 10h4l3 3v3h-7zM6 19a2 2 0 100-4 2 2 0 000 4zM17 19a2 2 0 100-4 2 2 0 000 4z', star: 'M12 2l3 7 7 .6-5.3 4.7 1.7 7.2L12 17.8 5.6 21.5l1.7-7.2L2 9.6 9 9z',
    tag: 'M20 12l-8 8-9-9V3h8zM7.5 7.5h.01', zap: 'M13 2L3 14h8l-1 8 10-12h-8z', coin: 'M12 21a9 9 0 100-18 9 9 0 000 18zM9 9.5c0-1 1-2 3-2s3 .8 3 2-1 1.7-3 2-3 .8-3 2 1 2 3 2 3-1 3-2M12 6v1.5M12 16.5V18', shield: 'M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6z', cap: 'M2 9l10-5 10 5-10 5zM6 11v5c0 1.5 3 3 6 3s6-1.5 6-3v-5', chat: 'M21 12a8 8 0 01-11.5 7.2L3 21l1.8-5.5A8 8 0 1121 12z',
    layers: 'M12 3l9 5-9 5-9-5zM3 13l9 5 9-5', lamp: 'M9 21h6M10 17h4M12 3a6 6 0 00-3 11.2V17h6v-2.8A6 6 0 0012 3z', file: 'M14 3H6a1 1 0 00-1 1v16a1 1 0 001 1h12a1 1 0 001-1V8zM14 3v5h5', pin: 'M12 21s7-6.5 7-12a7 7 0 10-14 0c0 5.5 7 12 7 12zM12 11a2 2 0 100-4 2 2 0 000 4z', bank: 'M3 10l9-6 9 6M5 10v8M9 10v8M15 10v8M19 10v8M3 21h18', percent: 'M19 5L5 19M7 9a2 2 0 100-4 2 2 0 000 4zM17 19a2 2 0 100-4 2 2 0 000 4z', key: 'M21 2l-2 2M15.5 8.5L19 5M11.6 12.4a5 5 0 11-1-1L15 7', trophy: 'M8 21h8M12 17v4M7 4h10v5a5 5 0 01-10 0zM17 5h3v2a3 3 0 01-3 3M7 5H4v2a3 3 0 003 3', eye: 'M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12zM12 15a3 3 0 100-6 3 3 0 000 6z', check: 'M5 12l5 5 9-10', x: 'M6 6l12 12M18 6L6 18'
  };
  PC.icon = function (n, cls) { return '<svg class="' + (cls || 'nav-ico') + '" viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="' + (PC.icons[n] || PC.icons.box) + '"/></svg>'; };
  PC.badge = function (text, color) { return '<span class="badge ' + (color || '') + '">' + PC.esc(text) + '</span>'; };
  var statusColor = { active: 'green', inactive: '', draft: 'amber', pending: 'amber', violation: 'red', deleted: '', delivered: 'green', shipped: 'blue', processing: 'terra', ready: 'blue', cancelled: 'red', paid: 'green', refunded: 'green', approved: 'blue', requested: 'amber', rejected: 'red', scheduled: 'blue', ended: '', paused: 'amber', completed: 'green', excellent: 'green', good: 'blue', fair: 'amber', poor: 'red' };
  PC.statusBadge = function (s, label) { var k = String(s).toLowerCase().split(' ')[0]; return PC.badge(label || s, statusColor[k] || ''); };

  /* ---------- toast / modal ---------- */
  PC.toast = function (msg, type) {
    var box = document.querySelector('.toasts'); if (!box) { box = document.createElement('div'); box.className = 'toasts'; document.body.appendChild(box); }
    var t = document.createElement('div'); t.className = 'toast ' + (type || ''); t.textContent = msg; box.appendChild(t); setTimeout(function () { t.remove(); }, 3200);
  };
  PC.modal = function (o) {
    var back = document.createElement('div'); back.className = 'modal-back';
    back.innerHTML = '<div class="modal" role="dialog" aria-modal="true" style="max-width:' + (o.width || 560) + 'px"><div class="modal-head"><h3>' + PC.esc(o.title) + '</h3><button aria-label="Close" data-x>&times;</button></div><div class="modal-body">' + (o.body || '') + '</div>' +
      (o.hideFoot ? '' : '<div class="modal-foot"><button class="btn" data-x>Cancel</button><button class="btn ' + (o.danger ? 'danger' : 'primary') + '" data-ok>' + PC.esc(o.confirmText || 'Save') + '</button></div>') + '</div>';
    document.body.appendChild(back);
    function close() { back.remove(); document.removeEventListener('keydown', esc); }
    function esc(e) { if (e.key === 'Escape') close(); }
    document.addEventListener('keydown', esc);
    back.addEventListener('click', function (e) { if (e.target === back || e.target.hasAttribute('data-x')) close(); });
    var ok = back.querySelector('[data-ok]');
    if (ok) ok.addEventListener('click', function () { if (!o.onConfirm || o.onConfirm(back) !== false) close(); });
    var first = back.querySelector('input,select,textarea'); if (first) first.focus();
    if (o.onOpen) o.onOpen(back);
    back.close = close; return back;
  };
  PC.confirm = function (msg, cb, label) { PC.modal({ title: 'Please confirm', body: '<p>' + PC.esc(msg) + '</p>', confirmText: label || 'Confirm', danger: true, onConfirm: function () { cb(); } }); };

  /* ---------- forms ---------- */
  PC.field = function (f, val) {
    var id = f.id, v = val == null ? (f.value == null ? '' : f.value) : val, req = f.required ? ' <span class="req">*</span>' : '', h = '';
    if (f.type === 'switch') return '<div class="field ' + (f.full ? 'full' : '') + '"><label>' + PC.esc(f.label) + '</label><label class="switch"><input type="checkbox" name="' + id + '" ' + (v ? 'checked' : '') + '><span></span></label>' + (f.hint ? '<div class="hint">' + PC.esc(f.hint) + '</div>' : '') + '</div>';
    if (f.type === 'checkbox') return '<div class="field ' + (f.full ? 'full' : '') + '"><label style="font-weight:500"><input type="checkbox" name="' + id + '" ' + (v ? 'checked' : '') + '> ' + PC.esc(f.label) + '</label></div>';
    var attrs = ' name="' + id + '" id="f_' + id + '"' + (f.required ? ' required' : '') + (f.min != null ? ' min="' + f.min + '"' : '') + (f.max != null ? ' max="' + f.max + '"' : '') + (f.placeholder ? ' placeholder="' + PC.esc(f.placeholder) + '"' : '') + (f.minlength ? ' minlength="' + f.minlength + '"' : '') + (f.pattern ? ' pattern="' + f.pattern + '"' : '') + (f.readonly ? ' readonly' : '');
    if (f.type === 'select') h = '<select' + attrs + '>' + (f.required ? '<option value="">Select...</option>' : '') + f.options.map(function (o) { var ov = o.v != null ? o.v : o, ol = o.l != null ? o.l : o; return '<option value="' + PC.esc(ov) + '"' + (String(ov) === String(v) ? ' selected' : '') + '>' + PC.esc(ol) + '</option>'; }).join('') + '</select>';
    else if (f.type === 'textarea') h = '<textarea' + attrs + '>' + PC.esc(v) + '</textarea>';
    else h = '<input type="' + (f.type || 'text') + '"' + attrs + ' value="' + PC.esc(v) + '">';
    return '<div class="field ' + (f.full ? 'full' : '') + '"><label for="f_' + id + '">' + PC.esc(f.label) + req + '</label>' + h + (f.hint ? '<div class="hint">' + PC.esc(f.hint) + '</div>' : '') + '<div class="err">' + PC.esc(f.error || 'Please enter a valid value') + '</div></div>';
  };
  PC.fieldsHTML = function (fields, data) { data = data || {}; return '<div class="form-grid">' + fields.map(function (f) { return PC.field(f, data[f.id]); }).join('') + '</div>'; };
  PC.validate = function (root) {
    var ok = true;
    root.querySelectorAll('.field').forEach(function (fd) {
      var el = fd.querySelector('input,select,textarea'); if (!el || el.type === 'checkbox') return;
      var valid = el.checkValidity() && !(el.required && !String(el.value).trim()); fd.classList.toggle('invalid', !valid); if (!valid) ok = false;
    });
    var bad = root.querySelector('.field.invalid input,.field.invalid select,.field.invalid textarea'); if (bad) bad.focus();
    return ok;
  };
  PC.collect = function (root, fields) {
    var o = {}; fields.forEach(function (f) { var el = root.querySelector('[name="' + f.id + '"]'); if (!el) return; o[f.id] = (f.type === 'switch' || f.type === 'checkbox') ? el.checked : (f.type === 'number' && el.value !== '' ? Number(el.value) : el.value.trim()); }); return o;
  };

  /* ---------- charts (inline SVG) ---------- */
  PC.lineChart = function (el, labels, data, color) {
    var W = 700, H = 260, pl = 54, pr = 14, pt = 14, pb = 30, max = Math.max.apply(null, data) * 1.1, n = data.length;
    var x = function (i) { return pl + (W - pl - pr) * (n === 1 ? .5 : i / (n - 1)); }, y = function (v) { return pt + (H - pt - pb) * (1 - v / max); };
    var g = '', pts = data.map(function (v, i) { return x(i) + ',' + y(v); });
    for (var k = 0; k <= 4; k++) { var gv = max * k / 4, gy = y(gv); g += '<line x1="' + pl + '" x2="' + (W - pr) + '" y1="' + gy + '" y2="' + gy + '" stroke="#e6dccb"/><text x="' + (pl - 8) + '" y="' + (gy + 4) + '" text-anchor="end">' + (gv >= 1000 ? Math.round(gv / 1000) + 'k' : Math.round(gv)) + '</text>'; }
    var xl = labels.map(function (l, i) { return '<text x="' + x(i) + '" y="' + (H - 8) + '" text-anchor="middle">' + PC.esc(l) + '</text>'; }).join('');
    var c = color || '#c2623f';
    el.innerHTML = '<svg class="chart" viewBox="0 0 ' + W + ' ' + H + '" preserveAspectRatio="none" role="img" aria-label="Line chart">' + g + xl + '<polygon points="' + x(0) + ',' + y(0) + ' ' + pts.join(' ') + ' ' + x(n - 1) + ',' + y(0) + '" fill="' + c + '" opacity=".1"/><polyline points="' + pts.join(' ') + '" fill="none" stroke="' + c + '" stroke-width="2.5"/>' + data.map(function (v, i) { return '<circle cx="' + x(i) + '" cy="' + y(v) + '" r="4" fill="' + c + '"><title>' + labels[i] + ': ' + v.toLocaleString() + '</title></circle>'; }).join('') + '</svg>';
  };
  PC.barChart = function (el, labels, data, color, fmt) {
    var max = Math.max.apply(null, data) || 1; fmt = fmt || function (v) { return v >= 1000 ? Math.round(v / 1000) + 'k' : v; };
    el.innerHTML = '<div class="bars">' + data.map(function (v, i) { return '<div class="col"><span>' + fmt(v) + '</span><i style="height:' + Math.max(2, v / max * 100 * .8) + '%;' + (color ? 'background:' + color : '') + '" title="' + PC.esc(labels[i]) + '"></i><span>' + PC.esc(labels[i]) + '</span></div>'; }).join('') + '</div>';
  };

  /* ---------- navigation config ---------- */
  PC.nav = [
    { single: true, label: 'Overview', icon: 'home', href: 'index.html', key: 'index' },
    { label: 'Products', icon: 'box', items: [['Manage Products', 'products', ['products', 'edit-product']], ['Add Products', 'add-product'], ['Media Center', 'media-center'], ['Inventory', 'inventory'], ['Fulfilment', 'fulfilment'], ['Brand Management', 'brand-management'], ['Opportunity Center', 'opportunity-center']] },
    { single: true, label: 'Assortment Growth', icon: 'trend', href: 'assortment-growth.html', key: 'assortment-growth' },
    { label: 'Orders and Reviews', icon: 'receipt', items: [['Orders', 'orders', ['orders', 'order-details']], ['Return Orders', 'return-orders'], ['Reviews', 'reviews']] },
    { label: 'Marketing Center', icon: 'megaphone', items: [['Campaigns', 'campaigns'], ['Flash Deals', 'flash-deals'], ['Promotions', 'promotions'], ['Coins Discount', 'coins-discount'], ['Marketing Programs', 'marketing-programs']] },
    { label: 'Marketing Solutions', icon: 'target', items: [['Overview', 'marketing-overview'], ['Ads Performance', 'ads-performance']] },
    { label: 'Data Insight', icon: 'chart', items: [['Business Advisor', 'business-advisor'], ['Account Health', 'account-health']] },
    { single: true, label: 'Learn and Grow', icon: 'book', href: 'academy.html', key: 'academy', sub: 'ProgCraft Academy' },
    { label: 'Store', icon: 'store', items: [['Store Decoration', 'store-decoration'], ['Store Settings', 'store-settings']] },
    { label: 'Finance', icon: 'wallet', items: [['Earnings', 'earnings'], ['Seller Finance', 'seller-finance'], ['Payouts', 'payouts'], ['Shared Wallet', 'shared-wallet']] },
    { label: 'Settings and Support', icon: 'cog', items: [['Settings', 'settings', ['settings', 'seller-profile', 'business-information', 'bank-account', 'commission', 'warehouse', 'delivery-service', 'shipping-provider', 'invoice-settings', 'role-management', 'notification-settings', 'intellectual-property']], ['User Management', 'user-management'], ['Account Settings', 'account-settings'], ['Chat Settings', 'quick-replies', ['quick-replies', 'auto-replies', 'chat-notifications', 'chat-keyword-tags']]] }
  ];
  PC.titles = { index: 'Overview', products: 'Manage Products', 'add-product': 'Add Product', 'edit-product': 'Edit Product', 'media-center': 'Media Center', inventory: 'Inventory', fulfilment: 'Fulfilment', 'brand-management': 'Brand Management', 'opportunity-center': 'Opportunity Center', 'assortment-growth': 'Assortment Growth', orders: 'Orders', 'order-details': 'Order Details', 'return-orders': 'Return Orders', reviews: 'Reviews', campaigns: 'Campaigns', 'flash-deals': 'Flash Deals', promotions: 'Promotions', 'coins-discount': 'Coins Discount', 'marketing-programs': 'Marketing Programs', 'marketing-overview': 'Marketing Overview', 'ads-performance': 'Ads Performance', 'business-advisor': 'Business Advisor', 'account-health': 'Account Health', academy: 'ProgCraft Academy', 'store-decoration': 'Store Decoration', 'store-settings': 'Store Settings', earnings: 'Earnings', 'seller-finance': 'Seller Finance', payouts: 'Payouts', 'shared-wallet': 'Shared Wallet', settings: 'Settings', 'seller-profile': 'Seller Profile', 'business-information': 'Business Information', 'bank-account': 'Bank Account', commission: 'Commission', warehouse: 'Warehouse', 'delivery-service': 'Delivery Service', 'shipping-provider': 'Shipping Provider', 'invoice-settings': 'Invoice Number', 'user-management': 'User Management', 'role-management': 'Role Management', 'account-settings': 'Account Settings', 'quick-replies': 'Quick Replies', 'auto-replies': 'Auto Replies', 'chat-notifications': 'Chat Notifications', 'chat-keyword-tags': 'Chat Keyword Tags', 'notification-settings': 'Notification Settings', 'intellectual-property': 'Intellectual Property Protection' };
  PC.settingsParents = ['seller-profile', 'business-information', 'bank-account', 'commission', 'warehouse', 'delivery-service', 'shipping-provider', 'invoice-settings', 'role-management', 'notification-settings', 'intellectual-property'];

  PC.sidebarHTML = function () {
    var h = '<a class="brand" href="' + PC.href('index.html') + '"><img src="' + PC.root + 'assets/images/logo/progcrafter-logo.svg" alt="ProgCrafter logo"><span class="brand-name">ProgCrafter<small>Seller Centre</small></span></a><nav class="nav" aria-label="Main">';
    PC.nav.forEach(function (g) {
      if (g.single) { h += '<div class="nav-group"><a class="nav-single ' + (PC.page === g.key ? 'active' : '') + '" href="' + PC.href(g.href) + '">' + PC.icon(g.icon) + '<span>' + (g.sub ? g.sub : g.label) + '</span></a></div>'; return; }
      var active = g.items.some(function (i) { return (i[2] || [i[1]]).indexOf(PC.page) > -1; });
      h += '<div class="nav-group ' + (active ? 'open has-active' : '') + '"><button class="nav-head" aria-expanded="' + active + '">' + PC.icon(g.icon) + '<span>' + g.label + '</span>' + PC.icon('chev', 'nav-ico chev') + '</button><div class="nav-sub">';
      g.items.forEach(function (i) { h += '<a href="' + PC.href(i[1] + '.html') + '" class="' + ((i[2] || [i[1]]).indexOf(PC.page) > -1 ? 'active' : '') + '">' + i[0] + '</a>'; });
      h += '</div></div>';
    });
    return h + '</nav><div class="nav-foot">ProgCrafter &middot; part of ProgCraft<br>Demo build - dummy data</div>';
  };
  PC.headerHTML = function () {
    var notes = PC.load('notifications', PC.defaultNotifications), unread = notes.filter(function (n) { return !n.read; }).length;
    return '<button class="menu-btn" id="menuBtn" aria-label="Toggle menu">' + PC.icon('menu', '') + '</button>' +
      '<div class="top-search"><svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2"><path d="' + PC.icons.search + '"/></svg><input id="globalSearch" type="search" placeholder="Search pages, e.g. inventory, payouts..." autocomplete="off"><div class="results" id="searchResults"></div></div>' +
      '<div class="top-actions"><a class="btn outline sm" href="' + PC.root + '../index.html" id="toMarket" title="Opens the ProgCraft marketplace (sibling project)">View Marketplace</a>' +
      '<div class="dropdown" id="notifDD"><button class="icon-btn" aria-label="Notifications" data-dd>' + PC.icon('bell', '') + (unread ? '<span class="dot" id="notifDot">' + unread + '</span>' : '') + '</button><div class="dropdown-menu" style="width:340px"><div class="card-head" style="padding:12px 14px;margin:0;border-bottom:1px solid var(--line)"><b>Notifications</b><button class="btn sm" id="markAll">Mark all read</button></div><div id="notifList"></div></div></div>' +
      '<div class="dropdown" id="userDD"><button class="user-btn" data-dd><span class="avatar">GH</span><span class="user-name">' + PC.esc(PC.load('store_name', PC.seller.name)) + '</span></button><div class="dropdown-menu"><a href="' + PC.href('seller-profile.html') + '">Seller Profile</a><a href="' + PC.href('account-settings.html') + '">Account Settings</a><a href="' + PC.href('settings.html') + '">Settings</a><button class="item" id="resetDemo">Reset demo data</button><button class="item" id="logoutBtn">Log out (demo)</button></div></div></div>';
  };
  PC.renderNotifs = function () {
    var notes = PC.load('notifications', PC.defaultNotifications), list = document.getElementById('notifList'); if (!list) return;
    list.innerHTML = notes.map(function (n) { return '<div class="notif-item ' + (n.read ? '' : 'unread') + '" data-id="' + n.id + '"><b>' + PC.esc(n.type) + '</b> <span class="muted small">' + PC.esc(n.time) + '</span><div>' + PC.esc(n.text) + '</div></div>'; }).join('');
    var dot = document.getElementById('notifDot'), u = notes.filter(function (n) { return !n.read; }).length; if (dot) { dot.textContent = u; dot.style.display = u ? '' : 'none'; }
    list.querySelectorAll('.notif-item').forEach(function (el) { el.onclick = function () { notes.forEach(function (n) { if (String(n.id) === el.dataset.id) n.read = true; }); PC.save('notifications', notes); PC.renderNotifs(); }; });
  };

  PC.pageHead = function (title, crumbs, actions) {
    return '<div class="page-head"><div><div class="breadcrumb"><a href="' + PC.href('index.html') + '">Homepage</a>' + (crumbs || []).map(function (c) { return ' &rsaquo; ' + (c[1] ? '<a href="' + PC.href(c[1]) + '">' + c[0] + '</a>' : c[0]); }).join('') + '</div><h1>' + PC.esc(title) + '</h1></div><div class="actions">' + (actions || '') + '</div></div>';
  };
  PC.demoNote = function (t) { return '<div class="demo-banner">Demonstration data: ' + PC.esc(t || 'changes are saved only in this browser (LocalStorage) and no real transaction takes place.') + '</div>'; };
  PC.tabs = function (el, tabs, active, cb) {
    el.innerHTML = '<div class="tabs" role="tablist">' + tabs.map(function (t) { return '<button class="tab ' + (t.k === active ? 'active' : '') + '" role="tab" data-k="' + t.k + '">' + PC.esc(t.l) + (t.n != null ? '<span class="count" style="' + (t.n === 0 ? 'background:var(--muted)' : '') + '">' + t.n + '</span>' : '') + '</button>'; }).join('') + '</div>';
    el.querySelectorAll('.tab').forEach(function (b) { b.onclick = function () { cb(b.dataset.k); }; });
  };

  /* ---------- shell ---------- */
  PC.mount = function () {
    var app = document.getElementById('app');
    app.className = 'app';
    app.innerHTML = '<aside class="sidebar" id="sidebar">' + PC.sidebarHTML() + '</aside><div class="scrim" id="scrim"></div><div class="main"><header class="topbar">' + PC.headerHTML() + '</header><main class="content" id="content"></main><footer class="footer"><span>&copy; 2026 ProgCrafter &middot; Seller Centre for ProgCraft. Demonstration build.</span><span>Academy &middot; Help Centre &middot; Seller Guidelines</span></footer></div>';
    document.title = (PC.titles[PC.page] || 'Seller Centre') + ' - ProgCrafter';
    PC.renderNotifs();
    var c = document.getElementById('content');
    if (PC.pages[PC.page]) PC.pages[PC.page](c); else c.innerHTML = PC.pageHead(PC.titles[PC.page] || 'Page') + '<div class="card">This page is not configured.</div>';
    if (PC.initNav) PC.initNav();
  };

  /* ---------- generic: settings-style form page ---------- */
  PC.formPage = function (cfg) {
    return function (c) {
      var data = PC.load('form_' + cfg.key, cfg.defaults || {});
      var all = []; cfg.sections.forEach(function (s) { all = all.concat(s.fields); });
      c.innerHTML = PC.pageHead(cfg.title, cfg.crumbs || [['Settings', 'settings.html'], [cfg.title]], cfg.actions || '') + PC.demoNote() + (cfg.before || '') +
        '<form id="pageForm" novalidate>' + cfg.sections.map(function (s) { return '<div class="card mb"><div class="card-head"><h2>' + PC.esc(s.title) + '</h2></div>' + (s.note ? '<p class="muted">' + PC.esc(s.note) + '</p>' : '') + PC.fieldsHTML(s.fields, data) + '</div>'; }).join('') +
        '<div class="flex gap"><button class="btn primary" type="submit">' + (cfg.submit || 'Save changes') + '</button><button class="btn" type="button" id="resetForm">Discard changes</button></div></form>';
      var form = c.querySelector('#pageForm');
      form.onsubmit = function (e) { e.preventDefault(); if (!PC.validate(form)) { PC.toast('Please fix the highlighted fields', 'error'); return; } var d = PC.collect(form, all); if (cfg.onSave && cfg.onSave(d, data) === false) return; PC.save('form_' + cfg.key, d); PC.toast((cfg.title) + ' saved (demo)', 'success'); };
      c.querySelector('#resetForm').onclick = function () { PC.pages[PC.page](c); PC.toast('Changes discarded'); };
      if (cfg.after) cfg.after(c, data);
    };
  };

  /* ---------- generic: list + add/edit/delete page ---------- */
  PC.crudPage = function (cfg) {
    return function (c) {
      var rows = PC.load('crud_' + cfg.key, cfg.data || []), q = '', tab = 'all';
      function persist() { PC.save('crud_' + cfg.key, rows); }
      function openForm(row) {
        var edit = !!row;
        PC.modal({ title: (edit ? 'Edit ' : 'Add ') + (cfg.singular || 'item'), body: '<form id="crudForm" novalidate>' + PC.fieldsHTML(cfg.fields, row) + '</form>', confirmText: edit ? 'Save changes' : (cfg.addLabel || 'Add'), width: cfg.modalWidth || 600,
          onConfirm: function (m) { var f = m.querySelector('#crudForm'); if (!PC.validate(f)) return false; var d = PC.collect(f, cfg.fields);
            if (cfg.beforeSave) { var r = cfg.beforeSave(d, rows, row); if (r === false) return false; }
            if (edit) Object.assign(row, d); else { d.id = (cfg.idPrefix || 'ID-') + (Date.now() % 100000); if (cfg.defaults) Object.keys(cfg.defaults).forEach(function (k) { if (d[k] == null) d[k] = cfg.defaults[k]; }); rows.unshift(d); }
            persist(); draw(); PC.toast((edit ? 'Updated ' : 'Added ') + (cfg.singular || 'item') + ' (demo)', 'success'); } });
      }
      function draw() {
        var list = rows.filter(function (r) { var hit = !q || (cfg.searchKeys || ['name']).some(function (k) { return String(r[k] || '').toLowerCase().indexOf(q) > -1; }); return hit && (tab === 'all' || String(r[cfg.tabKey]).toLowerCase() === tab); });
        var tabsEl = c.querySelector('#crudTabs');
        if (cfg.tabKey) { var vals = Array.from(new Set(rows.map(function (r) { return r[cfg.tabKey]; }))); PC.tabs(tabsEl, [{ k: 'all', l: 'All', n: rows.length }].concat(vals.map(function (v) { return { k: String(v).toLowerCase(), l: v, n: rows.filter(function (r) { return r[cfg.tabKey] === v; }).length }; })), tab, function (k) { tab = k; draw(); }); }
        c.querySelector('#crudBody').innerHTML = list.length ? list.map(function (r) {
          return '<tr>' + cfg.columns.map(function (col) { var v = col.render ? col.render(r) : PC.esc(r[col.k]); return '<td>' + v + '</td>'; }).join('') + '<td class="nowrap">' + (cfg.rowActions || []).map(function (a) { return '<button class="btn sm" data-act="' + a.k + '" data-id="' + r.id + '">' + a.label + '</button> '; }).join('') + '<button class="btn sm" data-act="edit" data-id="' + r.id + '">Edit</button> <button class="btn sm danger" data-act="del" data-id="' + r.id + '">Delete</button></td></tr>';
        }).join('') : '<tr class="empty"><td colspan="' + (cfg.columns.length + 1) + '">No ' + (cfg.plural || 'items') + ' found.</td></tr>';
        c.querySelector('#crudCount').textContent = list.length + ' of ' + rows.length + ' ' + (cfg.plural || 'items');
        c.querySelectorAll('[data-act]').forEach(function (b) { b.onclick = function () {
          var r = rows.filter(function (x) { return String(x.id) === b.dataset.id; })[0], a = b.dataset.act;
          if (a === 'edit') openForm(r); else if (a === 'del') PC.confirm('Delete "' + (r.name || r.title || r.id) + '"? This is demo data only.', function () { rows = rows.filter(function (x) { return x !== r; }); persist(); draw(); PC.toast('Deleted', 'success'); }, 'Delete');
          else { var act = cfg.rowActions.filter(function (x) { return x.k === a; })[0]; act.fn(r, rows); persist(); draw(); }
        }; });
        c.querySelectorAll('[data-toggle]').forEach(function (cb) { cb.onchange = function () { var r = rows.filter(function (x) { return String(x.id) === cb.dataset.id; })[0]; r[cb.dataset.toggle] = cb.checked; persist(); PC.toast('Updated (demo)', 'success'); }; });
      }
      c.innerHTML = PC.pageHead(cfg.title, cfg.crumbs, '<button class="btn primary" id="addBtn">' + PC.icon('plus', '') + ' ' + (cfg.addLabel || 'Add') + '</button>') + PC.demoNote() + (cfg.intro ? '<p class="muted mb">' + PC.esc(cfg.intro) + '</p>' : '') + (cfg.before || '') +
        '<div class="card flush"><div style="padding:16px 16px 0"><div id="crudTabs"></div><div class="filter-bar mb"><input class="grow" type="search" id="crudSearch" placeholder="Search ' + (cfg.plural || 'items') + '..."><span class="muted small" id="crudCount"></span></div></div><div class="table-wrap"><table class="table"><thead><tr>' + cfg.columns.map(function (x) { return '<th>' + x.label + '</th>'; }).join('') + '<th>Actions</th></tr></thead><tbody id="crudBody"></tbody></table></div></div>';
      c.querySelector('#addBtn').onclick = function () { openForm(null); };
      c.querySelector('#crudSearch').oninput = function (e) { q = e.target.value.toLowerCase(); draw(); };
      draw();
    };
  };

  PC.card = function (title, body, extra) { return '<div class="card ' + (extra || '') + '"><div class="card-head"><h2>' + title + '</h2></div>' + body + '</div>'; };
  PC.stat = function (label, value, delta, icon, tone) { return '<div class="card stat"><div class="stat-ico ' + (tone || '') + '">' + PC.icon(icon || 'chart', '') + '</div><span class="label">' + label + '</span><span class="value">' + value + '</span>' + (delta ? '<span class="delta ' + (String(delta).charAt(0) === '-' ? 'down' : 'up') + '">' + delta + ' vs last period</span>' : '') + '</div>'; };

  document.addEventListener('DOMContentLoaded', PC.mount);
})(window.PC);
