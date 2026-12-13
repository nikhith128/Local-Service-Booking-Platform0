/* Nitin — Admin Console Logic (classic script) */
(function () {
  window.FixItNav.init({ root: '../', active: 'admin' });

  var esc = window.FixItAuth.escapeHtml;
  var rootEl = document.getElementById('admin-root');
  var user = window.FixItAuth.requireRole(['admin'], '../', rootEl);
  if (!user) return;

  function render() {
    var stats = window.FixItData.getStats();
    var allPros = window.FixItData.getProviders({ includePending: true });
    var pendingPros = allPros.filter(function (p) { return !p.approved; });
    var approvedPros = allPros.filter(function (p) { return p.approved; });
    var categories = window.FixItData.getCategories();

    var pendingHtml = pendingPros.length
      ? pendingPros.map(function (p) {
          return (
            '<div class="admin-row">' +
              '<div>' +
                '<strong>' + esc(p.name) + '</strong>' +
                '<div style="font-size:13px;color:var(--muted);">' + esc(p.category) + ' &bull; ' + esc(p.area) + ' &bull; &#8377;' + esc(p.price) + ' &bull; ' + esc(p.experience) + ' yrs</div>' +
              '</div>' +
              '<button type="button" class="btn-pill btn-pill-sm" data-approve="' + esc(p.id) + '" data-val="true">Approve</button>' +
            '</div>'
          );
        }).join('')
      : '<p style="color:var(--muted);font-size:14px;margin:8px 0 0;">No pending technician applications right now.</p>';

    var approvedHtml = approvedPros.length
      ? approvedPros.map(function (p) {
          return (
            '<div class="admin-row">' +
              '<div>' +
                '<strong>' + esc(p.name) + '</strong>' +
                '<div style="font-size:13px;color:var(--muted);">' + esc(p.category) + ' &bull; ' + esc(p.area) + ' &bull; &#8377;' + esc(p.price) + '</div>' +
              '</div>' +
              '<button type="button" class="btn-pill btn-pill-danger btn-pill-sm" data-approve="' + esc(p.id) + '" data-val="false">Suspend</button>' +
            '</div>'
          );
        }).join('')
      : '<p style="color:var(--muted);font-size:14px;margin:8px 0 0;">No approved providers yet.</p>';

    var categoriesHtml = categories.length
      ? categories.map(function (c) {
          return (
            '<div class="admin-row">' +
              '<div>' +
                '<strong>' + esc(c.name) + '</strong>' +
                '<div style="font-size:12px;color:var(--muted);">Base &#8377;' + esc(c.basePrice) + '</div>' +
              '</div>' +
              '<button type="button" class="btn-pill btn-pill-danger btn-pill-sm" data-del-cat="' + esc(c.id) + '">Remove</button>' +
            '</div>'
          );
        }).join('')
      : '<p style="color:var(--muted);font-size:14px;margin:8px 0 0;">No categories configured. Add one below.</p>';

    rootEl.innerHTML =
      '<div class="page-header" style="display:flex;justify-content:space-between;align-items:flex-end;flex-wrap:wrap;gap:16px;">' +
        '<div>' +
          '<span class="eyebrow">Platform governance</span>' +
          '<h1>Admin console</h1>' +
          '<p>Verify technician signups, manage service categories and reset demo data.</p>' +
        '</div>' +
        '<button type="button" class="btn-pill btn-pill-danger btn-pill-sm" id="reset-demo-btn">Reset demo data</button>' +
      '</div>' +

      '<div class="admin-stats">' +
        '<div class="stat-card"><span class="eyebrow">Approved pros</span><div class="stat-val tabular-nums">' + stats.totalProviders + '</div></div>' +
        '<div class="stat-card"><span class="eyebrow">Pending approvals</span><div class="stat-val tabular-nums">' + stats.pendingProviders + '</div></div>' +
        '<div class="stat-card"><span class="eyebrow">Categories</span><div class="stat-val tabular-nums">' + stats.totalCategories + '</div></div>' +
        '<div class="stat-card"><span class="eyebrow">Total bookings</span><div class="stat-val tabular-nums">' + stats.totalBookings + '</div></div>' +
        '<div class="stat-card"><span class="eyebrow">Completed value</span><div class="stat-val tabular-nums">&#8377;' + stats.totalRevenue + '</div></div>' +
      '</div>' +

      '<div class="admin-columns">' +
        '<div style="display:flex;flex-direction:column;gap:24px;">' +
          '<section class="surface-card">' +
            '<span class="eyebrow">Queue</span>' +
            '<h2 style="font-size:22px;margin:6px 0 12px;">Pending provider approvals</h2>' +
            pendingHtml +
          '</section>' +
          '<section class="surface-card">' +
            '<span class="eyebrow">Directory</span>' +
            '<h2 style="font-size:22px;margin:6px 0 12px;">Approved providers (' + approvedPros.length + ')</h2>' +
            approvedHtml +
          '</section>' +
        '</div>' +

        '<section class="surface-card">' +
          '<span class="eyebrow">Taxonomy</span>' +
          '<h2 style="font-size:22px;margin:6px 0 12px;">Manage categories</h2>' +
          '<div style="margin-bottom:20px;">' + categoriesHtml + '</div>' +

          '<form id="add-cat-form" style="border-top:1px solid var(--border);padding-top:18px;" novalidate>' +
            '<h3 style="font-size:16px;margin-bottom:12px;">Add new category</h3>' +
            '<div id="cat-error" class="alert-box alert-error" hidden></div>' +
            '<div class="form-group">' +
              '<label class="form-label" for="new-cat-name">Category name</label>' +
              '<input class="form-input" type="text" id="new-cat-name" required placeholder="e.g. Pest Control">' +
            '</div>' +
            '<div class="form-group">' +
              '<label class="form-label" for="new-cat-price">Base visit fee (&#8377;)</label>' +
              '<input class="form-input" type="number" id="new-cat-price" min="99" value="399">' +
            '</div>' +
            '<button type="submit" class="btn-pill btn-pill-sm" style="width:100%;">Add category</button>' +
          '</form>' +
        '</section>' +
      '</div>';

    var approveBtns = rootEl.querySelectorAll('[data-approve]');
    for (var i = 0; i < approveBtns.length; i++) {
      approveBtns[i].addEventListener('click', function () {
        var id = this.getAttribute('data-approve');
        var val = this.getAttribute('data-val') === 'true';
        window.FixItData.approveProvider(id, val);
        render();
      });
    }

    var delCatBtns = rootEl.querySelectorAll('[data-del-cat]');
    for (var j = 0; j < delCatBtns.length; j++) {
      delCatBtns[j].addEventListener('click', function () {
        var id = this.getAttribute('data-del-cat');
        window.FixItData.deleteCategory(id);
        render();
      });
    }

    var addCatForm = document.getElementById('add-cat-form');
    var catErr = document.getElementById('cat-error');
    addCatForm.addEventListener('submit', function (e) {
      e.preventDefault();
      catErr.hidden = true;
      var name = document.getElementById('new-cat-name').value.trim();
      var price = Number(document.getElementById('new-cat-price').value);
      if (name.length < 2) {
        catErr.textContent = 'Enter a valid category name.';
        catErr.hidden = false;
        return;
      }
      var dup = categories.some(function (c) { return c.name.toLowerCase() === name.toLowerCase(); });
      if (dup) {
        catErr.textContent = 'This category already exists.';
        catErr.hidden = false;
        return;
      }
      if (!price || price < 99) {
        catErr.textContent = 'Base visit fee must be at least ₹99.';
        catErr.hidden = false;
        return;
      }
      window.FixItData.addCategory({ name: name, basePrice: price });
      render();
    });

    document.getElementById('reset-demo-btn').addEventListener('click', function () {
      window.FixItData.resetDemoData();
      window.FixItAuth.login('admin@fixit.in', 'admin123');
      render();
    });
  }

  render();
})();
