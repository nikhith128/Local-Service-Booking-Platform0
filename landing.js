/* Nikhith — Landing Page Logic (classic script) */
(function () {
  window.FixItNav.init({ root: '', active: 'home' });

  var esc = window.FixItAuth.escapeHtml;
  var areaSelect = document.getElementById('hero-area');
  var searchForm = document.getElementById('hero-search-form');
  var queryInput = document.getElementById('hero-query');
  var countBadge = document.getElementById('pro-count-badge');
  var servicesList = document.getElementById('landing-services-list');
  var topProvidersEl = document.getElementById('landing-top-providers');

  // Populate Bengaluru areas
  if (areaSelect) {
    window.FixItData.areas.forEach(function (area) {
      var opt = document.createElement('option');
      opt.value = area;
      opt.textContent = area;
      areaSelect.appendChild(opt);
    });
  }

  // Forward search params to the services directory
  if (searchForm) {
    searchForm.addEventListener('submit', function (e) {
      e.preventDefault();
      var q = encodeURIComponent((queryInput.value || '').trim());
      var area = encodeURIComponent(areaSelect.value || '');
      var params = [];
      if (q) params.push('q=' + q);
      if (area) params.push('area=' + area);
      window.location.href = 'neetushree/services.html' + (params.length ? '?' + params.join('&') : '');
    });
  }

  // Dynamic approved provider count
  var approvedPros = window.FixItData.getProviders();
  if (countBadge) {
    countBadge.textContent = approvedPros.length + ' verified pros across Bengaluru';
  }

  // Render numbered services list
  if (servicesList) {
    var categories = window.FixItData.getCategories();
    servicesList.innerHTML = categories.map(function (cat, idx) {
      var num = (idx + 1 < 10 ? '0' : '') + (idx + 1);
      return (
        '<a class="service-row" href="neetushree/services.html?category=' + encodeURIComponent(cat.name) + '">' +
          '<div class="service-row-left">' +
            '<span class="service-num">' + num + '</span>' +
            '<span class="service-name">' + esc(cat.name) + '</span>' +
          '</div>' +
          '<div class="service-row-right">' +
            '<span class="service-arrow" aria-hidden="true">&rarr;</span>' +
            '<img class="service-thumb" src="' + esc(cat.image) + '" alt="' + esc(cat.name) + ' technician at work">' +
          '</div>' +
        '</a>'
      );
    }).join('');
  }

  // Render top 4 rated providers
  if (topProvidersEl) {
    var topFour = approvedPros.slice().sort(function (a, b) {
      return (b.rating - a.rating) || (b.reviewCount - a.reviewCount);
    }).slice(0, 4);

    topProvidersEl.innerHTML = topFour.map(function (pro) {
      var ratingText = pro.reviewCount > 0 ? Number(pro.rating || 0).toFixed(1) : 'New';
      return (
        '<a class="provider-card" href="neha/profile.html?id=' + encodeURIComponent(pro.id) + '">' +
          '<div class="provider-card-media">' +
            '<img class="provider-card-img" src="' + esc(pro.photo) + '" alt="' + esc(pro.name) + ' — ' + esc(pro.category) + '">' +
          '</div>' +
          '<div>' +
            '<div class="provider-card-name">' + esc(pro.name) + '</div>' +
            '<div class="provider-card-cat">' + esc(pro.category) + ' &bull; &#8377;' + esc(pro.price) + '</div>' +
          '</div>' +
          '<div class="provider-card-meta tabular-nums">' +
            '<span>&#9733; ' + esc(ratingText) + '</span>' +
            '<span style="color:var(--muted);">(' + esc(pro.reviewCount) + ' reviews)</span>' +
          '</div>' +
          '<div class="provider-card-sub">' + esc(pro.badge) + ' &bull; ' + esc(pro.area) + '</div>' +
        '</a>'
      );
    }).join('');
  }
})();
