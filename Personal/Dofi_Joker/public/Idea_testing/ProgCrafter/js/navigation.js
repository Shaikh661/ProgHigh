/* Sidebar expand/collapse, dropdowns, mobile menu, global page search */
(function (PC) {
  PC.initNav = function () {
    document.querySelectorAll('.nav-head').forEach(function (b) {
      b.addEventListener('click', function () { var g = b.parentElement; g.classList.toggle('open'); b.setAttribute('aria-expanded', g.classList.contains('open')); });
    });
    var sb = document.getElementById('sidebar'), sc = document.getElementById('scrim'), mb = document.getElementById('menuBtn');
    function toggle(open) { sb.classList.toggle('open', open); sc.classList.toggle('show', open); }
    mb.onclick = function () { toggle(!sb.classList.contains('open')); }; sc.onclick = function () { toggle(false); };
    document.querySelectorAll('[data-dd]').forEach(function (b) { b.addEventListener('click', function (e) { e.stopPropagation(); var d = b.closest('.dropdown'), was = d.classList.contains('open'); document.querySelectorAll('.dropdown.open').forEach(function (x) { x.classList.remove('open'); }); if (!was) d.classList.add('open'); }); });
    document.addEventListener('click', function (e) { if (!e.target.closest('.dropdown-menu')) document.querySelectorAll('.dropdown.open').forEach(function (x) { x.classList.remove('open'); }); });
    var all = document.getElementById('markAll'); if (all) all.onclick = function () { var n = PC.load('notifications', PC.defaultNotifications); n.forEach(function (x) { x.read = true; }); PC.save('notifications', n); PC.renderNotifs(); };
    document.getElementById('resetDemo').onclick = function () { PC.confirm('Reset all demo data in this browser?', PC.resetDemo, 'Reset'); };
    document.getElementById('logoutBtn').onclick = function () { PC.toast('Demo only: there is no real session to end.'); };
    var tm = document.getElementById('toMarket'); if (tm) tm.onclick = function (e) { e.preventDefault(); PC.toast('Demo: this would open the ProgCraft marketplace.'); };
    var inp = document.getElementById('globalSearch'), res = document.getElementById('searchResults');
    inp.addEventListener('input', function () {
      var q = inp.value.toLowerCase().trim(); if (!q) { res.style.display = 'none'; return; }
      var hits = Object.keys(PC.titles).filter(function (k) { return PC.titles[k].toLowerCase().indexOf(q) > -1; }).slice(0, 8);
      res.innerHTML = hits.length ? hits.map(function (k) { return '<a href="' + PC.href(k + '.html') + '">' + PC.titles[k] + '</a>'; }).join('') : '<a href="#" onclick="return false">No matching pages</a>'; res.style.display = 'block';
    });
    inp.addEventListener('keydown', function (e) { if (e.key === 'Enter') { var a = res.querySelector('a[href]:not([href="#"])'); if (a) location.href = a.href; } });
    document.addEventListener('click', function (e) { if (!e.target.closest('.top-search')) res.style.display = 'none'; });
  };
})(window.PC);
