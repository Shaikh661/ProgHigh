/* Manage Products, Add/Edit Product, Media Center */
(function (PC) {
  var tabsDef = [['all', 'All'], ['active', 'Active'], ['inactive', 'Inactive'], ['draft', 'Draft'], ['pending', 'Pending Review'], ['violation', 'Violations'], ['deleted', 'Deleted']];

  PC.pages.products = function (c) {
    var items = PC.getProducts(), st = { tab: 'all', q: '', cat: '', stock: '', sort: '', sel: {} };
    function save() { PC.saveProducts(items); }
    function filtered() {
      var l = items.filter(function (p) {
        if (st.tab === 'all' ? p.status === 'deleted' : p.status !== st.tab) return false;
        if (st.q && (p.name + p.id + p.sku).toLowerCase().indexOf(st.q) < 0) return false;
        if (st.cat && p.category !== st.cat) return false;
        if (st.stock === 'out' && p.stock !== 0) return false; if (st.stock === 'low' && !(p.stock > 0 && p.stock <= 5)) return false; if (st.stock === 'in' && p.stock <= 5) return false;
        return true;
      });
      if (st.sort === 'price-asc') l.sort(function (a, b) { return a.price - b.price; }); if (st.sort === 'price-desc') l.sort(function (a, b) { return b.price - a.price; });
      if (st.sort === 'stock-asc') l.sort(function (a, b) { return a.stock - b.stock; }); if (st.sort === 'sold') l.sort(function (a, b) { return b.sold - a.sold; }); if (st.sort === 'name') l.sort(function (a, b) { return a.name.localeCompare(b.name); });
      return l;
    }
    c.innerHTML = PC.pageHead('Manage Products', [['Products'], ['Manage Products']], '<button class="btn outline" id="exportBtn">Export</button><div class="dropdown" id="bulkDD"><button class="btn outline" data-dd>Bulk Manage &#9662;</button><div class="dropdown-menu"><button class="item" data-bulk="active">Activate selected</button><button class="item" data-bulk="inactive">Deactivate selected</button><button class="item" data-bulk="deleted">Delete selected</button></div></div><a class="btn primary" href="' + PC.href('add-product.html') + '">' + PC.icon('plus', '') + ' New Product</a>') +
      '<div class="card mb"><div class="flex center gap wrap"><h3>Product Overview</h3><div class="progress" style="flex:1;min-width:120px"><i id="ovBar"></i></div><span id="ovTxt" class="muted"></span></div></div>' +
      '<div class="card mb"><div id="tabsEl"></div><div class="filter-bar"><input class="grow" type="search" id="q" placeholder="Search by product name, ID or SKU"><select id="cat"><option value="">All categories</option>' + PC.categories.map(function (x) { return '<option>' + x + '</option>'; }).join('') + '</select><select id="stock"><option value="">Any stock</option><option value="in">In stock</option><option value="low">Low stock (1-5)</option><option value="out">Out of stock</option></select><select id="sort"><option value="">Sort by</option><option value="price-asc">Price: low to high</option><option value="price-desc">Price: high to low</option><option value="stock-asc">Stock: lowest first</option><option value="sold">Best selling</option><option value="name">Name A-Z</option></select></div></div>' +
      '<div class="card flush"><div class="flex center gap" style="padding:12px 16px"><span class="muted" id="selTxt">0 products selected</span></div><div class="table-wrap"><table class="table"><thead><tr><th><input type="checkbox" id="selAll" aria-label="Select all"></th><th>Product</th><th>Product ID</th><th>Category</th><th>Price</th><th>Stock</th><th>Status</th><th>Content Quality</th><th>Actions</th></tr></thead><tbody id="rows"></tbody></table></div></div>';
    function draw() {
      var live = items.filter(function (p) { return p.status !== 'deleted'; }).length;
      c.querySelector('#ovBar').style.width = (live / 500 * 100) + '%'; c.querySelector('#ovTxt').textContent = live + ' / 500 listings';
      PC.tabs(c.querySelector('#tabsEl'), tabsDef.map(function (t) { var n = t[0] === 'all' ? items.filter(function (p) { return p.status !== 'deleted'; }).length : items.filter(function (p) { return p.status === t[0]; }).length; return { k: t[0], l: t[1], n: n }; }), st.tab, function (k) { st.tab = k; st.sel = {}; draw(); });
      var l = filtered();
      c.querySelector('#rows').innerHTML = l.length ? l.map(function (p) {
        return '<tr><td><input type="checkbox" data-sel="' + p.id + '" ' + (st.sel[p.id] ? 'checked' : '') + '></td><td><div class="prod-cell"><img class="thumb" src="' + PC.prodImg(p) + '" alt=""><div><b>' + PC.esc(p.name) + '</b><div class="muted small">SKU: ' + PC.esc(p.sku) + ' &middot; ' + p.sold + ' sold</div></div></div></td><td>' + p.id + '</td><td>' + PC.esc(p.category) + '</td><td>' + PC.money(p.price) + '</td><td>' + (p.stock === 0 ? '<b style="color:var(--danger)">Sold out</b>' : p.stock) + '</td><td>' + PC.statusBadge(p.status, p.status === 'pending' ? 'Pending Review' : p.status.charAt(0).toUpperCase() + p.status.slice(1)) + '</td><td>' + PC.statusBadge(p.quality) + '</td><td class="nowrap">' +
          (p.status === 'deleted' ? '<button class="btn sm" data-restore="' + p.id + '">Restore</button>' : '<a class="btn sm" href="' + PC.href('edit-product.html') + '?id=' + p.id + '">Edit</a> <button class="btn sm" data-view="' + p.id + '">View</button> <button class="btn sm danger" data-del="' + p.id + '">Delete</button>') + '</td></tr>';
      }).join('') : '<tr class="empty"><td colspan="9">No products match your filters.</td></tr>';
      var n = Object.keys(st.sel).filter(function (k) { return st.sel[k]; }).length; c.querySelector('#selTxt').textContent = n + ' products selected';
      c.querySelectorAll('[data-sel]').forEach(function (b) { b.onchange = function () { st.sel[b.dataset.sel] = b.checked; draw(); }; });
      c.querySelectorAll('[data-del]').forEach(function (b) { b.onclick = function () { var p = items.filter(function (x) { return x.id === b.dataset.del; })[0]; PC.confirm('Delete "' + p.name + '"? It will move to the Deleted tab.', function () { p.status = 'deleted'; save(); draw(); PC.toast('Product deleted', 'success'); }, 'Delete'); }; });
      c.querySelectorAll('[data-restore]').forEach(function (b) { b.onclick = function () { items.filter(function (x) { return x.id === b.dataset.restore; })[0].status = 'inactive'; save(); draw(); PC.toast('Product restored as Inactive', 'success'); }; });
      c.querySelectorAll('[data-view]').forEach(function (b) { b.onclick = function () { var p = items.filter(function (x) { return x.id === b.dataset.view; })[0]; PC.modal({ title: p.name, hideFoot: true, body: '<div class="flex gap"><img class="thumb lg" src="' + PC.prodImg(p) + '" alt=""><div><p>' + PC.esc(p.description) + '</p></div></div><dl class="kv mt"><dt>Product ID</dt><dd>' + p.id + '</dd><dt>Category</dt><dd>' + p.category + '</dd><dt>Price</dt><dd>' + PC.money(p.price) + '</dd><dt>Stock</dt><dd>' + p.stock + '</dd><dt>Materials</dt><dd>' + PC.esc(p.materials) + '</dd><dt>Dimensions</dt><dd>' + PC.esc(p.dimensions) + '</dd><dt>Type</dt><dd>' + PC.esc(p.fulfilment) + '</dd></dl>' }); }; });
    }
    c.querySelector('#q').oninput = function (e) { st.q = e.target.value.toLowerCase(); draw(); };
    ['cat', 'stock', 'sort'].forEach(function (id) { c.querySelector('#' + id).onchange = function (e) { st[id] = e.target.value; draw(); }; });
    c.querySelector('#selAll').onchange = function (e) { filtered().forEach(function (p) { st.sel[p.id] = e.target.checked; }); draw(); };
    c.querySelectorAll('[data-bulk]').forEach(function (b) { b.onclick = function () { var ids = Object.keys(st.sel).filter(function (k) { return st.sel[k]; }); if (!ids.length) { PC.toast('Select at least one product first', 'error'); return; } items.forEach(function (p) { if (ids.indexOf(p.id) > -1) p.status = b.dataset.bulk; }); save(); st.sel = {}; draw(); PC.toast(ids.length + ' product(s) updated', 'success'); document.getElementById('bulkDD').classList.remove('open'); }; });
    c.querySelector('#exportBtn').onclick = function () {
      var l = filtered(), csv = 'ID,Name,Category,Price,Stock,Status\n' + l.map(function (p) { return [p.id, '"' + p.name + '"', p.category, p.price, p.stock, p.status].join(','); }).join('\n');
      var a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([csv], { type: 'text/csv' })); a.download = 'progcrafter-products.csv'; a.click(); PC.toast('Exported ' + l.length + ' products (CSV)', 'success');
    };
    draw();
  };

  /* ---- Add / Edit product ---- */
  var sections = [
    ['Basic Information', [{ id: 'name', label: 'Product Name', required: true, full: true, minlength: 5, error: 'Enter at least 5 characters', placeholder: 'e.g. Hand-block Ajrak Cushion Cover' }, { id: 'description', label: 'Product Description', type: 'textarea', required: true, full: true, minlength: 20, error: 'Describe the product in at least 20 characters' }, { id: 'category', label: 'Category', type: 'select', required: true, options: PC.categories }, { id: 'sku', label: 'SKU', required: true, placeholder: 'GH-XXX-00' }]],
    ['Images', null],
    ['Pricing and Stock', [{ id: 'price', label: 'Price (Rs.)', type: 'number', required: true, min: 1, error: 'Price must be at least Rs. 1' }, { id: 'stock', label: 'Available Stock', type: 'number', required: true, min: 0, error: 'Stock cannot be negative' }, { id: 'variants', label: 'Product Variants', placeholder: 'e.g. Red, Blue, Green or Small, Large', hint: 'Separate variants with commas', full: true }]],
    ['Craft Details', [{ id: 'materials', label: 'Materials', required: true, placeholder: 'e.g. Sheesham wood, brass fittings' }, { id: 'dimensions', label: 'Product Dimensions', placeholder: 'L x W x H in cm' }, { id: 'weight', label: 'Product Weight (kg)', type: 'number', min: 0 }, { id: 'handmade', label: 'Handmade Status', type: 'select', options: ['Fully handmade', 'Partly handmade', 'Handmade with machine assistance'] }, { id: 'fulfilment', label: 'Ready-made or Made-to-order', type: 'select', options: ['Ready-made', 'Made-to-order'] }, { id: 'leadTime', label: 'Manufacturing Time (days)', type: 'number', min: 0, hint: 'Days needed before dispatch for made-to-order items' }, { id: 'customizable', label: 'Customization Available', type: 'switch' }]],
    ['Shipping and Returns', [{ id: 'shipping', label: 'Shipping Information', type: 'textarea', full: true, required: true }, { id: 'returns', label: 'Return Policy', type: 'textarea', full: true, required: true }]]
  ];
  function productForm(c, existing) {
    var isEdit = !!existing, p = existing ? JSON.parse(JSON.stringify(existing)) : { images: [], handmade: 'Fully handmade', fulfilment: 'Ready-made', leadTime: 2, shipping: 'Ships from Karachi in 1-3 working days.', returns: '7-day return for damaged or incorrect items.', stock: 1 };
    c.innerHTML = PC.pageHead(isEdit ? 'Edit Product' : 'Add Product', [['Products'], ['Manage Products', 'products.html'], [isEdit ? 'Edit' : 'Add']], '') + '<div class="steps" id="steps">' + sections.map(function (s, i) { return '<button class="step-pill" type="button" data-i="' + i + '">' + (i + 1) + '. ' + s[0] + '</button>'; }).join('') + '</div><form id="pf" novalidate>' +
      sections.map(function (s, i) { return '<div class="card mb" id="sec' + i + '"><div class="card-head"><h2>' + s[0] + '</h2></div>' + (s[1] ? PC.fieldsHTML(s[1], p) : '<div class="drop" id="drop">Click or drag images here to upload (JPG/PNG, up to 5 images)<input type="file" id="file" accept="image/*" multiple hidden></div><div class="previews" id="previews"></div><p class="hint">The first image is used as the main product photo.</p>') + '</div>'; }).join('') +
      '<div class="flex gap wrap"><button class="btn" type="button" id="draftBtn">Save as Draft</button><button class="btn primary" type="submit">Publish Product</button><a class="btn" href="' + PC.href('products.html') + '">Cancel</a></div></form>';
    var form = c.querySelector('#pf'), all = []; sections.forEach(function (s) { if (s[1]) all = all.concat(s[1]); });
    c.querySelectorAll('.step-pill').forEach(function (b) { b.onclick = function () { c.querySelector('#sec' + b.dataset.i).scrollIntoView({ behavior: 'smooth', block: 'start' }); c.querySelectorAll('.step-pill').forEach(function (x) { x.classList.toggle('active', x === b); }); }; });
    function previews() {
      c.querySelector('#previews').innerHTML = p.images.map(function (src, i) { return '<div class="preview"><img src="' + src + '" alt="Preview ' + (i + 1) + '"><button type="button" data-rm="' + i + '" aria-label="Remove image">&times;</button><div class="cap">' + (i === 0 ? 'Main image' : 'Image ' + (i + 1)) + '</div></div>'; }).join('');
      c.querySelectorAll('[data-rm]').forEach(function (b) { b.onclick = function () { p.images.splice(+b.dataset.rm, 1); previews(); }; });
    }
    function addFiles(files) {
      Array.from(files).forEach(function (f) { if (!/^image\//.test(f.type)) { PC.toast(f.name + ' is not an image', 'error'); return; } if (p.images.length >= 5) { PC.toast('Maximum 5 images', 'error'); return; }
        var r = new FileReader(); r.onload = function () { var im = new Image(); im.onload = function () { var s = Math.min(1, 480 / Math.max(im.width, im.height)), cv = document.createElement('canvas'); cv.width = im.width * s; cv.height = im.height * s; cv.getContext('2d').drawImage(im, 0, 0, cv.width, cv.height); p.images.push(cv.toDataURL('image/jpeg', .75)); previews(); }; im.src = r.result; }; r.readAsDataURL(f); });
    }
    var drop = c.querySelector('#drop'), file = c.querySelector('#file');
    drop.onclick = function () { file.click(); }; file.onchange = function () { addFiles(file.files); };
    drop.ondragover = function (e) { e.preventDefault(); drop.classList.add('over'); }; drop.ondragleave = function () { drop.classList.remove('over'); }; drop.ondrop = function (e) { e.preventDefault(); drop.classList.remove('over'); addFiles(e.dataTransfer.files); };
    previews();
    function submit(status) {
      if (status !== 'draft' && !PC.validate(form)) { PC.toast('Please complete the required fields', 'error'); return; }
      if (status === 'draft' && !form.querySelector('[name=name]').value.trim()) { form.querySelector('[name=name]').closest('.field').classList.add('invalid'); PC.toast('A product name is needed to save a draft', 'error'); return; }
      var d = PC.collect(form, all), items = PC.getProducts();
      if (items.some(function (x) { return x.sku === d.sku && x.sku && (!isEdit || x.id !== existing.id); })) { PC.toast('SKU already exists - use a unique SKU', 'error'); return; }
      if (isEdit) { var t = items.filter(function (x) { return x.id === existing.id; })[0]; Object.assign(t, d, { images: p.images, status: status === 'draft' ? 'draft' : (t.status === 'draft' ? 'pending' : t.status) }); }
      else items.unshift(Object.assign({ id: 'PC' + (10000 + items.length + 1), color: '#c2623f', sold: 0, quality: 'Good', created: new Date().toISOString().slice(0, 10) }, d, { images: p.images, status: status === 'draft' ? 'draft' : 'pending' }));
      PC.saveProducts(items); PC.toast(status === 'draft' ? 'Saved as draft' : (isEdit ? 'Product updated' : 'Product submitted for review (demo)'), 'success'); setTimeout(function () { location.href = PC.href('products.html'); }, 700);
    }
    form.onsubmit = function (e) { e.preventDefault(); submit('publish'); }; c.querySelector('#draftBtn').onclick = function () { submit('draft'); };
  }
  PC.pages['add-product'] = function (c) { productForm(c, null); };
  PC.pages['edit-product'] = function (c) {
    var id = new URLSearchParams(location.search).get('id'), p = PC.getProducts().filter(function (x) { return x.id === id; })[0];
    if (!p) { c.innerHTML = PC.pageHead('Edit Product', [['Products'], ['Manage Products', 'products.html']]) + '<div class="card">Product not found. <a href="' + PC.href('products.html') + '">Back to products</a></div>'; return; }
    productForm(c, p);
  };

  /* ---- Media Center ---- */
  PC.pages['media-center'] = function (c) {
    var media = PC.load('media', PC.defaultMedia), folder = 'All', folders = ['All', 'Product Photos', 'Banners', 'Workshop'];
    PC.defaultProducts.slice(0, 6).forEach(function (p) { if (!media.some(function (m) { return m.seed === p.id; })) media.push({ id: 'seed' + p.id, seed: p.id, name: p.name + '.jpg', folder: 'Product Photos', src: PC.img(p.color, p.name), size: '240 KB' }); });
    function persist() { PC.save('media', media.filter(function (m) { return !m.seed; })); }
    c.innerHTML = PC.pageHead('Media Center', [['Products'], ['Media Center']], '<button class="btn primary" id="upBtn">' + PC.icon('plus', '') + ' Upload Images</button><input type="file" id="mfile" accept="image/*" multiple hidden>') + PC.demoNote('uploads are resized and stored only in this browser.') +
      '<div class="card"><div class="filter-bar mb"><select id="mfolder">' + folders.map(function (f) { return '<option>' + f + '</option>'; }).join('') + '</select><input class="grow" type="search" id="mq" placeholder="Search media..."><span class="muted small" id="mcount"></span></div><div class="drop" id="mdrop">Drag and drop images here, or click Upload</div><div class="previews" id="grid" style="grid-template-columns:repeat(auto-fill,minmax(150px,1fr))"></div></div>';
    var q = '';
    function draw() {
      var l = media.filter(function (m) { return (folder === 'All' || m.folder === folder) && m.name.toLowerCase().indexOf(q) > -1; }); c.querySelector('#mcount').textContent = l.length + ' files';
      c.querySelector('#grid').innerHTML = l.length ? l.map(function (m) { return '<div class="preview"><img src="' + m.src + '" alt="' + PC.esc(m.name) + '" style="height:140px" data-open="' + m.id + '"><button data-del="' + m.id + '" aria-label="Delete">&times;</button><div class="cap">' + PC.esc(m.name) + '<br><span class="muted">' + m.folder + '</span></div></div>'; }).join('') : '<p class="muted">No media in this folder.</p>';
      c.querySelectorAll('[data-del]').forEach(function (b) { b.onclick = function () { PC.confirm('Delete this image?', function () { media = media.filter(function (m) { return m.id !== b.dataset.del; }); persist(); draw(); PC.toast('Image deleted', 'success'); }, 'Delete'); }; });
      c.querySelectorAll('[data-open]').forEach(function (b) { b.onclick = function () { var m = media.filter(function (x) { return x.id === b.dataset.open; })[0]; PC.modal({ title: m.name, hideFoot: true, width: 640, body: '<img src="' + m.src + '" alt="" style="margin:auto;max-height:60vh"><div class="field mt"><label>Move to folder</label><select id="mv">' + folders.slice(1).map(function (f) { return '<option ' + (f === m.folder ? 'selected' : '') + '>' + f + '</option>'; }).join('') + '</select></div>', onOpen: function (md) { md.querySelector('#mv').onchange = function (e) { m.folder = e.target.value; persist(); draw(); PC.toast('Moved to ' + m.folder, 'success'); }; } }); }; });
    }
    function add(files) { Array.from(files).forEach(function (f) { if (!/^image\//.test(f.type)) { PC.toast(f.name + ' is not an image', 'error'); return; } var r = new FileReader(); r.onload = function () { var im = new Image(); im.onload = function () { var s = Math.min(1, 480 / Math.max(im.width, im.height)), cv = document.createElement('canvas'); cv.width = im.width * s; cv.height = im.height * s; cv.getContext('2d').drawImage(im, 0, 0, cv.width, cv.height); media.unshift({ id: 'm' + Date.now() + Math.random().toString(16).slice(2, 5), name: f.name, folder: folder === 'All' ? 'Product Photos' : folder, src: cv.toDataURL('image/jpeg', .75), size: Math.round(f.size / 1024) + ' KB' }); persist(); draw(); PC.toast('Uploaded ' + f.name, 'success'); }; im.src = r.result; }; r.readAsDataURL(f); }); }
    var mf = c.querySelector('#mfile'); c.querySelector('#upBtn').onclick = c.querySelector('#mdrop').onclick = function () { mf.click(); }; mf.onchange = function () { add(mf.files); };
    var dz = c.querySelector('#mdrop'); dz.ondragover = function (e) { e.preventDefault(); dz.classList.add('over'); }; dz.ondragleave = function () { dz.classList.remove('over'); }; dz.ondrop = function (e) { e.preventDefault(); dz.classList.remove('over'); add(e.dataTransfer.files); };
    c.querySelector('#mfolder').onchange = function (e) { folder = e.target.value; draw(); }; c.querySelector('#mq').oninput = function (e) { q = e.target.value.toLowerCase(); draw(); };
    draw();
  };
})(window.PC);
