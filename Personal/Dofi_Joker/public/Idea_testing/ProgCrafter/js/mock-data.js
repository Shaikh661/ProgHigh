/* ProgCrafter — demonstration data. All figures are dummy data; nothing here talks to a server. */
window.PC = window.PC || {};
(function (PC) {
  PC.seller = { name: 'Gulrang Handcrafts', owner: 'Seller', id: 'seller_001', shortCode: 'PC-GH4821', url: 'progcraft.example/shop/gulrang-handcrafts', city: 'Karachi', status: 'Active', profileCompletion: 82 };

  PC.categories = ['Home Decor', 'Pottery & Ceramics', 'Textiles & Rugs', 'Jewelry', 'Footwear', 'Woodwork', 'Leather Goods', 'Kitchen & Dining', 'Baby & Kids', 'Stationery'];

  // [id, name, category, price, stock, status, quality, color, sku, sold]
  var P = [
    ['PC10001', 'Hand-block Ajrak Cushion Cover', 'Home Decor', 1450, 42, 'active', 'Excellent', '#9a3b2e', 'GH-AJR-01', 128],
    ['PC10002', 'Multani Blue Pottery Vase', 'Pottery & Ceramics', 3200, 12, 'active', 'Excellent', '#476b86', 'GH-POT-02', 76],
    ['PC10003', 'Hand-knotted Wool Rug 4x6 ft', 'Textiles & Rugs', 24500, 3, 'active', 'Good', '#8a5a3c', 'GH-RUG-03', 19],
    ['PC10004', 'Sindhi Embroidered Shawl', 'Textiles & Rugs', 5800, 18, 'active', 'Excellent', '#b8892f', 'GH-SHW-04', 64],
    ['PC10005', 'Camel-skin Table Lamp', 'Home Decor', 6900, 0, 'active', 'Good', '#c2623f', 'GH-LMP-05', 31],
    ['PC10006', 'Sheesham Wood Jewellery Box', 'Woodwork', 4200, 25, 'active', 'Excellent', '#5b3a24', 'GH-WDB-06', 52],
    ['PC10007', 'Truck-art Serving Tray', 'Kitchen & Dining', 2100, 8, 'active', 'Good', '#c2623f', 'GH-TRY-07', 88],
    ['PC10008', 'Beaded Statement Necklace', 'Jewelry', 1850, 33, 'active', 'Excellent', '#6b7a3a', 'GH-NCK-08', 97],
    ['PC10009', 'Peshawari Leather Khussa', 'Footwear', 3400, 4, 'active', 'Fair', '#7a4e2d', 'GH-KHS-09', 45],
    ['PC10010', 'Handwoven Sabai Storage Basket', 'Home Decor', 1250, 60, 'inactive', 'Good', '#a98c5a', 'GH-BSK-10', 23],
    ['PC10011', 'Macramé Wall Hanging', 'Home Decor', 2300, 15, 'active', 'Excellent', '#c9b79a', 'GH-MAC-11', 58],
    ['PC10012', 'Block-print Table Linen Set', 'Kitchen & Dining', 3900, 0, 'inactive', 'Fair', '#476b86', 'GH-LIN-12', 14],
    ['PC10013', 'Embossed Leather Journal', 'Stationery', 1650, 27, 'draft', 'Poor', '#5b3a24', 'GH-JRN-13', 0],
    ['PC10014', 'Terracotta Herb Planter Trio', 'Pottery & Ceramics', 1900, 38, 'pending', 'Good', '#c2623f', 'GH-PLN-14', 0],
    ['PC10015', 'Brass Diya Set of 6', 'Home Decor', 2750, 20, 'violation', 'Fair', '#b8892f', 'GH-DYA-15', 6],
    ['PC10016', 'Crochet Baby Blanket', 'Baby & Kids', 2600, 11, 'deleted', 'Good', '#e0b9a6', 'GH-BBY-16', 9]
  ];
  PC.defaultProducts = P.map(function (r, i) {
    return { id: r[0], name: r[1], category: r[2], price: r[3], stock: r[4], status: r[5], quality: r[6], color: r[7], sku: r[8], sold: r[9],
      description: 'Handmade by artisans in Sindh using traditional techniques. Each piece is unique and may show small natural variations.',
      materials: ['Wool, cotton, natural dye', 'Clay, cobalt glaze', 'Sheesham wood', 'Cotton, thread', 'Leather', 'Brass'][i % 6],
      dimensions: '30 x 30 x 10 cm', weight: 0.6, handmade: 'Fully handmade', fulfilment: i % 4 === 3 ? 'Made-to-order' : 'Ready-made',
      leadTime: i % 4 === 3 ? 7 : 2, customizable: i % 3 === 0, variants: 'Standard', shipping: 'Ships from Karachi in 1-3 working days.',
      returns: '7-day return for damaged or incorrect items.', images: [], created: '2026-0' + (1 + i % 9) + '-1' + (i % 9) };
  });

  var names = ['Ayesha Khan', 'Bilal Ahmed', 'Sana Mirza', 'Hamza Sheikh', 'Mariam Baig', 'Usman Ali', 'Fatima Zahra', 'Omar Farooq', 'Noor Jahan', 'Kamran Siddiqui', 'Hira Malik', 'Zain Abbas'];
  var statuses = ['pending', 'processing', 'ready', 'shipped', 'delivered', 'cancelled'];
  PC.defaultOrders = [];
  for (var i = 0; i < 24; i++) {
    var p = PC.defaultProducts[i % 12], q = 1 + (i % 3), d = new Date(2026, 11, 5 - Math.floor(i / 2));
    var st = i < 4 ? 'pending' : i < 8 ? 'processing' : i < 10 ? 'ready' : i < 15 ? 'shipped' : i < 22 ? 'delivered' : 'cancelled';
    PC.defaultOrders.push({ id: 'PCO-' + (48210 - i), customer: names[i % names.length], phone: '+92 3' + (10 + i % 40) + ' ' + (1000000 + i * 37311).toString().slice(0, 7),
      address: 'House ' + (10 + i * 3) + ', Block ' + String.fromCharCode(65 + i % 8) + ', ' + ['Gulshan-e-Iqbal', 'DHA Phase 6', 'Clifton', 'North Nazimabad', 'PECHS'][i % 5] + ', Karachi',
      productId: p.id, product: p.name, qty: q, date: d.toISOString().slice(0, 10), total: p.price * q + 250, shippingFee: 250,
      payment: i % 5 === 0 ? 'Unpaid (COD)' : (st === 'delivered' ? 'Paid' : 'Paid'), method: i % 5 === 0 ? 'Cash on Delivery' : ['Card', 'JazzCash', 'Easypaisa'][i % 3], status: st,
      history: [{ s: 'Order placed', t: d.toISOString().slice(0, 10) }] });
  }
  PC.orderStatusLabels = { pending: 'Pending', processing: 'Processing', ready: 'Ready to Ship', shipped: 'Shipped', delivered: 'Delivered', cancelled: 'Cancelled' };

  PC.defaultReturns = [
    { id: 'RET-3001', orderId: 'PCO-48205', customer: 'Usman Ali', product: 'Peshawari Leather Khussa', reason: 'Size too small', type: 'Return & Refund', amount: 3400, date: '2026-12-03', status: 'requested' },
    { id: 'RET-3002', orderId: 'PCO-48199', customer: 'Noor Jahan', product: 'Multani Blue Pottery Vase', reason: 'Arrived damaged', type: 'Refund only', amount: 3200, date: '2026-12-01', status: 'approved' },
    { id: 'RET-3003', orderId: 'PCO-48190', customer: 'Hira Malik', product: 'Hand-block Ajrak Cushion Cover', reason: 'Colour differs from photos', type: 'Return & Refund', amount: 1450, date: '2026-11-29', status: 'refunded' },
    { id: 'RET-3004', orderId: 'PCO-48187', customer: 'Zain Abbas', product: 'Macramé Wall Hanging', reason: 'Changed my mind', type: 'Return & Refund', amount: 2300, date: '2026-11-27', status: 'rejected' }
  ];

  PC.defaultReviews = [
    { id: 1, customer: 'Ayesha Khan', productId: 'PC10001', product: 'Hand-block Ajrak Cushion Cover', rating: 5, text: 'Beautiful block-print work and the colours are rich. Exactly like the photos.', date: '2026-12-04', reply: '' },
    { id: 2, customer: 'Bilal Ahmed', productId: 'PC10002', product: 'Multani Blue Pottery Vase', rating: 4, text: 'Gorgeous vase, packaging was careful. Delivery took a day longer than expected.', date: '2026-12-02', reply: 'Thank you Bilal! We are working with our courier to improve delivery times.' },
    { id: 3, customer: 'Sana Mirza', productId: 'PC10004', product: 'Sindhi Embroidered Shawl', rating: 5, text: 'Such fine embroidery. A real keepsake. Will order again.', date: '2026-11-30', reply: '' },
    { id: 4, customer: 'Hamza Sheikh', productId: 'PC10009', product: 'Peshawari Leather Khussa', rating: 2, text: 'Quality is good but sizing runs small. Please add a size chart.', date: '2026-11-28', reply: '' },
    { id: 5, customer: 'Mariam Baig', productId: 'PC10008', product: 'Beaded Statement Necklace', rating: 5, text: 'Got so many compliments at a wedding. Lightweight and well made.', date: '2026-11-25', reply: '' },
    { id: 6, customer: 'Omar Farooq', productId: 'PC10006', product: 'Sheesham Wood Jewellery Box', rating: 3, text: 'Nice wood grain but the hinge feels a bit stiff.', date: '2026-11-22', reply: '' }
  ];

  PC.defaultMedia = [];
  PC.defaultNotifications = [
    { id: 1, type: 'Account', text: 'Your store profile is 82% complete. Add a banner to reach 100%.', time: '2h ago', read: false },
    { id: 2, type: 'Order', text: '4 orders are waiting for you to confirm.', time: '3h ago', read: false },
    { id: 3, type: 'Marketplace', text: 'Winter Handmade Fest registration is open until 15 Dec.', time: '1d ago', read: false },
    { id: 4, type: 'Policy', text: '"Brass Diya Set of 6" needs a corrected material description.', time: '2d ago', read: true },
    { id: 5, type: 'Finance', text: 'Your weekly payout of Rs. 48,300 is scheduled for Monday.', time: '3d ago', read: true }
  ];
  PC.announcements = [
    { t: 'Winter Handmade Fest', d: 'Register products for the 12.12 artisan sale and get homepage placement.', tag: 'Campaign' },
    { t: 'New return policy update', d: 'From 1 Jan, handmade made-to-order items follow the updated return window.', tag: 'Policy' },
    { t: 'Photography workshop', d: 'Join our free product photography session in ProgCraft Academy.', tag: 'Academy' }
  ];

  PC.sales = {
    daily: { labels: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'], data: [18400, 22100, 16800, 25900, 31200, 38700, 29400] },
    weekly: { labels: ['W1', 'W2', 'W3', 'W4', 'W5', 'W6', 'W7', 'W8'], data: [112000, 134500, 128300, 151900, 143200, 167800, 159400, 182600] },
    monthly: { labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'], data: [410000, 385000, 452000, 498000, 530000, 512000, 561000, 598000, 577000, 640000, 715000, 262000] }
  };

  PC.defaultCampaigns = [
    { id: 'CMP-101', name: 'Winter Handmade Fest', type: 'Marketplace', start: '2026-12-10', end: '2026-12-20', budget: 15000, status: 'Scheduled' },
    { id: 'CMP-102', name: 'Eid Collection Spotlight', type: 'Seller-led', start: '2026-10-01', end: '2026-10-15', budget: 9000, status: 'Ended' },
    { id: 'CMP-103', name: 'Free Shipping Weekend', type: 'Seller-led', start: '2026-12-05', end: '2026-12-08', budget: 6000, status: 'Active' }
  ];
  PC.defaultFlash = [
    { id: 'FD-201', name: '12.12 Flash Sale', slot: '12:00 - 14:00', start: '2026-12-12', products: 4, discount: 25, status: 'Scheduled' },
    { id: 'FD-202', name: 'Midnight Artisan Deal', slot: '00:00 - 02:00', start: '2026-12-01', products: 2, discount: 15, status: 'Ended' }
  ];
  PC.defaultPromos = [
    { id: 'PRM-301', name: 'Rs. 200 off Rs. 2,000', type: 'Voucher', code: 'CRAFT200', discount: 200, minSpend: 2000, usage: '64 / 200', status: 'Active' },
    { id: 'PRM-302', name: 'Buy 2 Get 10% Off', type: 'Bundle', code: 'BUNDLE10', discount: 10, minSpend: 0, usage: '31 / 100', status: 'Active' },
    { id: 'PRM-303', name: 'First Order 5%', type: 'Voucher', code: 'WELCOME5', discount: 5, minSpend: 0, usage: '120 / 500', status: 'Paused' }
  ];
  PC.defaultPrograms = [
    { id: 'MP-1', name: 'Artisan Spotlight', description: 'Feature your workshop story on the ProgCraft homepage.', joined: true },
    { id: 'MP-2', name: 'Free Shipping Programme', description: 'Offer free shipping above a threshold and get a visibility boost.', joined: false },
    { id: 'MP-3', name: 'Gift Season', description: 'Be listed in curated gift guides for festivals and weddings.', joined: false },
    { id: 'MP-4', name: 'Eco-Craft Badge', description: 'Show a badge for sustainably sourced materials.', joined: true }
  ];

  PC.topProducts = function () { return PC.getProducts().slice().sort(function (a, b) { return b.sold - a.sold; }).slice(0, 5); };
})(window.PC);
