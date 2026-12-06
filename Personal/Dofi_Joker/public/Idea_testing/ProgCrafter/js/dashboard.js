/* Overview dashboard (index.html) */
(function (PC) {
  PC.pages.index = function (c) {
    var orders = PC.getOrders(), products = PC.getProducts().filter(function (p) { return p.status !== 'deleted'; });
    var name = PC.load('store_name', PC.seller.name);
    var count = function (s) { return orders.filter(function (o) { return o.status === s; }).length; };
    var revenue = orders.filter(function (o) { return o.status !== 'cancelled'; }).reduce(function (a, o) { return a + o.total; }, 0);
    c.innerHTML = PC.pageHead('Dashboard', [['Overview']], '<a class="btn primary" href="' + PC.href('add-product.html') + '">' + PC.icon('plus', '') + ' New Product</a>') +
      '<div class="card mb"><div class="flex between wrap gap center"><div><h2 style="font-family:var(--serif);font-size:28px">Welcome back, Seller!</h2><p class="muted" style="margin:4px 0 0"><b>' + PC.esc(name) + '</b> &middot; Store status: ' + PC.badge(PC.seller.status, 'green') + ' &middot; ' + PC.seller.url + '</p></div>' +
      '<div style="min-width:240px"><div class="flex between small"><span>Store profile completion</span><b>' + PC.seller.profileCompletion + '%</b></div><div class="progress mt" style="margin-top:6px"><i style="width:' + PC.seller.profileCompletion + '%"></i></div><a class="small" href="' + PC.href('store-decoration.html') + '">Add a banner to complete your profile &rsaquo;</a></div></div></div>' +
      PC.demoNote('all figures on this dashboard are realistic placeholders.') +
      '<div class="grid c6 mb">' + PC.stat('Total Sales', PC.money(revenue), '+12.4%', 'trend') + PC.stat('Total Orders', orders.length, '+8.1%', 'receipt', 'olive') + PC.stat('Total Products', products.length, '+2', 'box', 'gold') + PC.stat('Pending Orders', count('pending'), '', 'zap') + PC.stat('Total Earnings', PC.money(Math.round(revenue * 0.9)), '+10.9%', 'wallet', 'olive') + PC.stat('Store Views', '18,420', '+15.2%', 'eye', 'gold') + '</div>' +
      '<div class="grid main-side mb"><div class="card"><div class="card-head"><h2>Sales Analytics</h2><div class="flex gap"><button class="btn sm" data-p="daily">Daily</button><button class="btn sm" data-p="weekly">Weekly</button><button class="btn sm" data-p="monthly">Monthly</button></div></div><div id="salesChart"></div><p class="small muted" id="salesTotal"></p></div>' +
      '<div class="card"><div class="card-head"><h2>Order Overview</h2><a class="small" href="' + PC.href('orders.html') + '">View all</a></div>' +
      [['Pending', 'pending', 'amber'], ['Processing', 'processing', 'terra'], ['Shipped', 'shipped', 'blue'], ['Delivered (Completed)', 'delivered', 'green'], ['Cancelled', 'cancelled', 'red']].map(function (r) { return '<div class="list-row"><span style="flex:1">' + r[0] + '</span>' + PC.badge(count(r[1]), r[2]) + '</div>'; }).join('') + '</div></div>' +
      '<div class="card flush mb"><div class="card-head" style="padding:16px 16px 0"><h2>Recent Orders</h2><a class="small" href="' + PC.href('orders.html') + '">View all orders &rsaquo;</a></div><div class="table-wrap"><table class="table"><thead><tr><th>Order ID</th><th>Customer</th><th>Product</th><th>Order Date</th><th>Amount</th><th>Status</th><th>Action</th></tr></thead><tbody>' +
      orders.slice(0, 6).map(function (o) { return '<tr><td><b>' + o.id + '</b></td><td>' + PC.esc(o.customer) + '</td><td>' + PC.esc(o.product) + '</td><td>' + o.date + '</td><td>' + PC.money(o.total) + '</td><td>' + PC.statusBadge(o.status, PC.orderStatusLabels[o.status]) + '</td><td><a class="btn sm" href="' + PC.href('order-details.html') + '?id=' + o.id + '">View</a></td></tr>'; }).join('') + '</tbody></table></div></div>' +
      '<div class="grid c2"><div class="card"><div class="card-head"><h2>Top Selling Products</h2></div>' + PC.topProducts().map(function (p) { return '<div class="list-row"><img class="thumb" src="' + PC.prodImg(p) + '" alt=""><div style="flex:1"><b>' + PC.esc(p.name) + '</b><div class="muted small">' + p.sold + ' units sold</div></div><b>' + PC.money(p.sold * p.price) + '</b></div>'; }).join('') + '</div>' +
      '<div class="card"><div class="card-head"><h2>Notifications and Announcements</h2></div><div id="dashNotes"></div><hr style="border:0;border-top:1px solid var(--line);margin:12px 0">' + PC.announcements.map(function (a) { return '<div class="list-row"><div style="flex:1"><b>' + a.t + '</b><div class="muted small">' + a.d + '</div></div>' + PC.badge(a.tag, 'terra') + '</div>'; }).join('') + '</div></div>';
    function chart(p) {
      var s = PC.sales[p]; PC.lineChart(c.querySelector('#salesChart'), s.labels, s.data);
      c.querySelector('#salesTotal').textContent = 'Total for period: ' + PC.money(s.data.reduce(function (a, b) { return a + b; }, 0));
      c.querySelectorAll('[data-p]').forEach(function (b) { b.classList.toggle('primary', b.dataset.p === p); });
    }
    c.querySelectorAll('[data-p]').forEach(function (b) { b.onclick = function () { chart(b.dataset.p); }; }); chart('weekly');
    var notes = PC.load('notifications', PC.defaultNotifications).slice(0, 3);
    c.querySelector('#dashNotes').innerHTML = notes.map(function (n) { return '<div class="list-row"><span class="badge ' + (n.read ? '' : 'amber') + '">' + n.type + '</span><div style="flex:1">' + PC.esc(n.text) + '</div><span class="muted small">' + n.time + '</span></div>'; }).join('');
  };
})(window.PC);
