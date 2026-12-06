/* Orders, Order Details, Return Orders, Reviews */
(function (PC) {
  var L = PC.orderStatusLabels, flow = ['pending', 'processing', 'ready', 'shipped', 'delivered'];
  function nextAction(s) { return { pending: ['Confirm Order', 'processing'], processing: ['Mark Ready to Ship', 'ready'], ready: ['Mark Shipped', 'shipped'], shipped: ['Mark Delivered', 'delivered'] }[s]; }
  function setStatus(o, s) { o.status = s; o.history.push({ s: L[s], t: new Date().toISOString().slice(0, 10) }); }

  PC.pages.orders = function (c) {
    var orders = PC.getOrders(), st = { tab: 'all', q: '', pay: '' };
    c.innerHTML = PC.pageHead('Orders', [['Orders and Reviews'], ['Orders']], '<button class="btn outline" id="exp">Export</button>') + PC.demoNote('order status changes are simulated and saved in this browser.') +
      '<div class="card flush"><div style="padding:16px 16px 0"><div id="tabsEl"></div><div class="filter-bar mb"><input class="grow" type="search" id="q" placeholder="Search order ID, customer or product"><select id="pay"><option value="">All payments</option><option>Paid</option><option>Unpaid (COD)</option></select></div></div><div class="table-wrap"><table class="table"><thead><tr><th>Order ID</th><th>Customer</th><th>Product</th><th>Qty</th><th>Order Date</th><th>Total</th><th>Payment</th><th>Status</th><th>Actions</th></tr></thead><tbody id="rows"></tbody></table></div></div>';
    function draw() {
      var tabs = [{ k: 'all', l: 'All Orders', n: orders.length }].concat(flow.concat(['cancelled']).map(function (s) { return { k: s, l: L[s], n: orders.filter(function (o) { return o.status === s; }).length }; }));
      PC.tabs(c.querySelector('#tabsEl'), tabs, st.tab, function (k) { st.tab = k; draw(); });
      var l = orders.filter(function (o) { return (st.tab === 'all' || o.status === st.tab) && (!st.pay || o.payment === st.pay) && (!st.q || (o.id + o.customer + o.product).toLowerCase().indexOf(st.q) > -1); });
      c.querySelector('#rows').innerHTML = l.length ? l.map(function (o) { var na = nextAction(o.status);
        return '<tr><td><a href="' + PC.href('order-details.html') + '?id=' + o.id + '"><b>' + o.id + '</b></a></td><td>' + PC.esc(o.customer) + '</td><td>' + PC.esc(o.product) + '</td><td>' + o.qty + '</td><td>' + o.date + '</td><td>' + PC.money(o.total) + '</td><td>' + PC.statusBadge(o.payment, o.payment) + '</td><td>' + PC.statusBadge(o.status, L[o.status]) + '</td><td class="nowrap"><a class="btn sm" href="' + PC.href('order-details.html') + '?id=' + o.id + '">View</a> ' + (na ? '<button class="btn sm primary" data-next="' + o.id + '">' + na[0] + '</button> ' : '') + (o.status === 'pending' || o.status === 'processing' ? '<button class="btn sm danger" data-cancel="' + o.id + '">Cancel</button>' : '') + '</td></tr>'; }).join('') : '<tr class="empty"><td colspan="9">No orders found.</td></tr>';
      c.querySelectorAll('[data-next]').forEach(function (b) { b.onclick = function () { var o = orders.filter(function (x) { return x.id === b.dataset.next; })[0]; setStatus(o, nextAction(o.status)[1]); PC.saveOrders(orders); draw(); PC.toast(o.id + ' is now ' + L[o.status], 'success'); }; });
      c.querySelectorAll('[data-cancel]').forEach(function (b) { b.onclick = function () { PC.confirm('Cancel order ' + b.dataset.cancel + '?', function () { var o = orders.filter(function (x) { return x.id === b.dataset.cancel; })[0]; setStatus(o, 'cancelled'); PC.saveOrders(orders); draw(); PC.toast('Order cancelled', 'success'); }, 'Cancel order'); }; });
    }
    c.querySelector('#q').oninput = function (e) { st.q = e.target.value.toLowerCase(); draw(); }; c.querySelector('#pay').onchange = function (e) { st.pay = e.target.value; draw(); };
    c.querySelector('#exp').onclick = function () { var csv = 'Order,Customer,Product,Qty,Date,Total,Status\n' + orders.map(function (o) { return [o.id, o.customer, '"' + o.product + '"', o.qty, o.date, o.total, o.status].join(','); }).join('\n'); var a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([csv], { type: 'text/csv' })); a.download = 'progcrafter-orders.csv'; a.click(); };
    draw();
  };

  PC.pages['order-details'] = function (c) {
    var id = new URLSearchParams(location.search).get('id'), orders = PC.getOrders(), o = orders.filter(function (x) { return x.id === id; })[0];
    if (!o) { c.innerHTML = PC.pageHead('Order Details', [['Orders and Reviews'], ['Orders', 'orders.html']]) + '<div class="card">Order not found. <a href="' + PC.href('orders.html') + '">Back to orders</a></div>'; return; }
    var p = PC.getProducts().filter(function (x) { return x.id === o.productId; })[0] || { color: '#c2623f', name: o.product };
    function draw() { var na = nextAction(o.status), idx = flow.indexOf(o.status);
      c.innerHTML = PC.pageHead('Order ' + o.id, [['Orders and Reviews'], ['Orders', 'orders.html'], [o.id]], (na ? '<button class="btn primary" id="adv">' + na[0] + '</button>' : '') + (o.status === 'pending' || o.status === 'processing' ? '<button class="btn danger" id="can">Cancel Order</button>' : '') + '<button class="btn" onclick="window.print()">Print</button>') +
        '<div class="card mb"><div class="steps">' + flow.map(function (s, i) { return '<span class="step-pill ' + (o.status !== 'cancelled' && i <= idx ? 'active' : '') + '">' + L[s] + '</span>'; }).join('') + (o.status === 'cancelled' ? '<span class="badge red">Cancelled</span>' : '') + '</div></div>' +
        '<div class="grid main-side"><div><div class="card mb"><div class="card-head"><h2>Item</h2>' + PC.statusBadge(o.status, L[o.status]) + '</div><div class="list-row"><img class="thumb lg" src="' + PC.prodImg(p) + '" alt=""><div style="flex:1"><b>' + PC.esc(o.product) + '</b><div class="muted small">' + o.productId + ' &middot; Qty ' + o.qty + '</div></div><b>' + PC.money(o.total - o.shippingFee) + '</b></div><dl class="kv mt"><dt>Shipping fee</dt><dd>' + PC.money(o.shippingFee) + '</dd><dt>Order total</dt><dd><b>' + PC.money(o.total) + '</b></dd><dt>Payment</dt><dd>' + o.method + ' - ' + o.payment + '</dd></dl></div>' +
        '<div class="card"><div class="card-head"><h2>Order Timeline</h2></div><ul class="timeline">' + o.history.slice().reverse().map(function (h) { return '<li><b>' + h.s + '</b><div class="muted small">' + h.t + '</div></li>'; }).join('') + '</ul></div></div>' +
        '<div class="card"><div class="card-head"><h2>Customer</h2></div><dl class="kv"><dt>Name</dt><dd>' + PC.esc(o.customer) + '</dd><dt>Phone</dt><dd>' + o.phone + '</dd><dt>Address</dt><dd>' + PC.esc(o.address) + '</dd><dt>Order date</dt><dd>' + o.date + '</dd></dl></div></div>';
      var a = c.querySelector('#adv'); if (a) a.onclick = function () { setStatus(o, na[1]); PC.saveOrders(orders); draw(); PC.toast('Status updated to ' + L[o.status], 'success'); };
      var x = c.querySelector('#can'); if (x) x.onclick = function () { PC.confirm('Cancel this order?', function () { setStatus(o, 'cancelled'); PC.saveOrders(orders); draw(); }, 'Cancel order'); };
    }
    draw();
  };

  PC.pages['return-orders'] = function (c) {
    var rows = PC.load('returns', PC.defaultReturns), tab = 'all';
    var labels = { requested: 'Requested', approved: 'Approved', rejected: 'Rejected', refunded: 'Refunded' };
    c.innerHTML = PC.pageHead('Return Orders', [['Orders and Reviews'], ['Return Orders']]) + PC.demoNote('refunds are simulated; no money moves.') + '<div class="card flush"><div style="padding:16px 16px 0" id="tabsEl"></div><div class="table-wrap"><table class="table"><thead><tr><th>Return ID</th><th>Order</th><th>Customer</th><th>Product</th><th>Reason</th><th>Type</th><th>Amount</th><th>Status</th><th>Actions</th></tr></thead><tbody id="rows"></tbody></table></div></div>';
    function draw() {
      PC.tabs(c.querySelector('#tabsEl'), [{ k: 'all', l: 'All', n: rows.length }].concat(Object.keys(labels).map(function (k) { return { k: k, l: labels[k], n: rows.filter(function (r) { return r.status === k; }).length }; })), tab, function (k) { tab = k; draw(); });
      var l = rows.filter(function (r) { return tab === 'all' || r.status === tab; });
      c.querySelector('#rows').innerHTML = l.length ? l.map(function (r) { return '<tr><td><b>' + r.id + '</b></td><td><a href="' + PC.href('order-details.html') + '?id=' + r.orderId + '">' + r.orderId + '</a></td><td>' + PC.esc(r.customer) + '</td><td>' + PC.esc(r.product) + '</td><td>' + PC.esc(r.reason) + '</td><td>' + r.type + '</td><td>' + PC.money(r.amount) + '</td><td>' + PC.statusBadge(r.status, labels[r.status]) + '</td><td class="nowrap">' +
        (r.status === 'requested' ? '<button class="btn sm olive" data-a="approved" data-id="' + r.id + '">Approve</button> <button class="btn sm danger" data-a="rejected" data-id="' + r.id + '">Reject</button>' : r.status === 'approved' ? '<button class="btn sm primary" data-a="refunded" data-id="' + r.id + '">Issue Refund</button>' : '<span class="muted small">No action</span>') + '</td></tr>'; }).join('') : '<tr class="empty"><td colspan="9">No return requests.</td></tr>';
      c.querySelectorAll('[data-a]').forEach(function (b) { b.onclick = function () { var r = rows.filter(function (x) { return x.id === b.dataset.id; })[0], a = b.dataset.a;
        if (a === 'rejected') PC.modal({ title: 'Reject return ' + r.id, body: '<div class="field"><label>Reason for rejection <span class="req">*</span></label><textarea id="rr" required minlength="10"></textarea><div class="err">Give the customer a reason (min 10 characters)</div></div>', confirmText: 'Reject request', danger: true, onConfirm: function (m) { var f = m.querySelector('.field'); if (!PC.validate(m)) return false; r.status = 'rejected'; PC.save('returns', rows); draw(); PC.toast('Return rejected', 'success'); } });
        else { r.status = a; PC.save('returns', rows); draw(); PC.toast(a === 'approved' ? 'Return approved' : 'Refund of ' + PC.money(r.amount) + ' issued (demo)', 'success'); } }; });
    }
    draw();
  };

  PC.pages.reviews = function (c) {
    var rows = PC.load('reviews', PC.defaultReviews), st = { rating: '', q: '', unanswered: false };
    c.innerHTML = PC.pageHead('Reviews', [['Orders and Reviews'], ['Reviews']]) + '<div class="grid c3 mb" id="sum"></div><div class="card"><div class="filter-bar mb"><input class="grow" type="search" id="q" placeholder="Search by customer, product or review text"><select id="rt"><option value="">All ratings</option>' + [5, 4, 3, 2, 1].map(function (n) { return '<option value="' + n + '">' + n + ' stars</option>'; }).join('') + '</select><label><input type="checkbox" id="un"> Needs reply</label></div><div id="list"></div></div>';
    function draw() {
      var avg = rows.reduce(function (a, r) { return a + r.rating; }, 0) / (rows.length || 1);
      c.querySelector('#sum').innerHTML = PC.stat('Average Rating', avg.toFixed(1) + ' / 5', '', 'star', 'gold') + PC.stat('Total Reviews', rows.length, '', 'chat') + PC.stat('Awaiting Reply', rows.filter(function (r) { return !r.reply; }).length, '', 'zap', 'olive');
      var l = rows.filter(function (r) { return (!st.rating || r.rating === +st.rating) && (!st.unanswered || !r.reply) && (!st.q || (r.customer + r.product + r.text).toLowerCase().indexOf(st.q) > -1); });
      c.querySelector('#list').innerHTML = l.length ? l.map(function (r) { return '<div class="list-row" style="align-items:flex-start"><div class="avatar">' + r.customer[0] + '</div><div style="flex:1"><div><b>' + PC.esc(r.customer) + '</b> <span class="stars">' + '★'.repeat(r.rating) + '☆'.repeat(5 - r.rating) + '</span> <span class="muted small">' + r.date + '</span></div><div class="muted small">' + PC.esc(r.product) + '</div><p style="margin:6px 0">' + PC.esc(r.text) + '</p>' + (r.reply ? '<div class="card" style="background:var(--cream);padding:10px"><b class="small">Your reply</b><div>' + PC.esc(r.reply) + '</div></div>' : '') + '</div><button class="btn sm" data-r="' + r.id + '">' + (r.reply ? 'Edit reply' : 'Reply') + '</button></div>'; }).join('') : '<p class="muted">No reviews match.</p>';
      c.querySelectorAll('[data-r]').forEach(function (b) { b.onclick = function () { var r = rows.filter(function (x) { return String(x.id) === b.dataset.r; })[0];
        PC.modal({ title: 'Reply to ' + r.customer, body: '<p class="muted">"' + PC.esc(r.text) + '"</p><div class="field"><label>Your reply <span class="req">*</span></label><textarea required minlength="5" maxlength="500">' + PC.esc(r.reply) + '</textarea><div class="err">Reply must be 5-500 characters</div></div>', confirmText: 'Post reply', onConfirm: function (m) { if (!PC.validate(m)) return false; r.reply = m.querySelector('textarea').value.trim(); PC.save('reviews', rows); draw(); PC.toast('Reply posted (demo)', 'success'); } }); }; });
    }
    c.querySelector('#q').oninput = function (e) { st.q = e.target.value.toLowerCase(); draw(); }; c.querySelector('#rt').onchange = function (e) { st.rating = e.target.value; draw(); }; c.querySelector('#un').onchange = function (e) { st.unanswered = e.target.checked; draw(); };
    draw();
  };
})(window.PC);
