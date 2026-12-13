/* Neetushree — Services Browse & Filter Logic (classic script) */
(function () {
  window.FixItNav.init({ root: '../', active: 'services' });

  var esc = window.FixItAuth.escapeHtml;
  var qInput = document.getElementById('filter-q');
  var catSelect = document.getElementById('filter-category');
  var areaSelect = document.getElementById('filter-area');
  var ratingSelect = document.getElementById('filter-rating');
  var priceSelect = document.getElementById('filter-price');
  var resetBtn = document.getElementById('reset-filters-btn');
  var countEl = document.getElementById('results-count');
  var container = document.getElementById('providers-container');

  // Populate category and area dropdowns
  window.FixItData.getCategories().forEach(function (cat) {
    var opt = document.createElement('option');
    opt.value = cat.name;
    opt.textContent = cat.name;
    catSelect.appendChild(opt);
  });

  window.FixItData.areas.forEach(function (area) {
    var opt = document.createElement('option');
    opt.value = area;
    opt.textContent = area;
    areaSelect.appendChild(opt);
  });

  // Apply URL query parameters
  var params = new URLSearchParams(window.location.search);
  if (params.get('q')) qInput.value = params.get('q');
  if (params.get('category')) catSelect.value = params.get('category');
  if (params.get('area')) areaSelect.value = params.get('area');

  function render() {
    var q = (qInput.value || '').trim().toLowerCase();
    var cat = catSelect.value;
    var area = areaSelect.value;
    var minRating = parseFloat(ratingSelect.value) || 0;
    var maxPrice = parseFloat(priceSelect.value) || 9999;

    var allPros = window.FixItData.getProviders();
    var filtered = allPros.filter(function (p) {
      if (cat && p.category !== cat) return false;
      if (area && p.area !== area) return false;
      if ((Number(p.rating) || 0) < minRating) return false;
      if ((Number(p.price) || 0) > maxPrice) return false;
      if (q) {
        var hay = [
          p.name,
          p.category,
          p.area,
          p.bio || '',
          (p.skills || []).join(' ')
        ].join(' ').toLowerCase();
        if (hay.indexOf(q) === -1) return false;
      }
      return true;
    });

    countEl.textContent = 'Showing ' + filtered.length + ' verified ' + (filtered.length === 1 ? 'technician' : 'technicians');

    if (!filtered.length) {
      container.innerHTML =
        '<div class="empty-state">' +
          '<h3>No technicians match these filters</h3>' +
          '<p>Try broadening your Bengaluru area, increasing the visit fee limit, or clearing the search term.</p>' +
          '<button type="button" class="btn-pill btn-pill-sm" id="empty-reset-btn">Clear all filters</button>' +
        '</div>';
      var emptyBtn = document.getElementById('empty-reset-btn');
      if (emptyBtn) emptyBtn.addEventListener('click', resetFilters);
      return;
    }

    container.innerHTML = '<div class="providers-grid">' + filtered.map(function (pro) {
      var ratingText = pro.reviewCount > 0 ? ('&#9733; ' + Number(pro.rating || 0).toFixed(1) + ' (' + pro.reviewCount + ')') : 'New pro';
      return (
        '<article class="provider-list-card">' +
          '<a href="../neha/profile.html?id=' + encodeURIComponent(pro.id) + '">' +
            '<div class="provider-card-media">' +
              '<img class="provider-card-img" src="../' + esc(pro.photo) + '" alt="' + esc(pro.name) + ' — ' + esc(pro.category) + '">' +
            '</div>' +
          '</a>' +
          '<div style="display:flex;justify-content:space-between;align-items:flex-start;gap:8px;">' +
            '<div>' +
              '<a href="../neha/profile.html?id=' + encodeURIComponent(pro.id) + '" class="provider-card-name">' + esc(pro.name) + '</a>' +
              '<div class="provider-card-cat">' + esc(pro.category) + ' &bull; ' + esc(pro.area) + '</div>' +
            '</div>' +
            '<span class="avail-tag ' + (pro.available ? '' : 'off') + '">' + (pro.available ? 'Available' : 'Busy') + '</span>' +
          '</div>' +
          '<div class="provider-card-meta tabular-nums">' +
            '<span>' + ratingText + '</span>' +
            '<span style="color:var(--muted);">&bull; ' + esc(pro.experience) + ' yrs exp</span>' +
          '</div>' +
          '<div class="provider-card-footer">' +
            '<span class="tabular-nums" style="font-weight:600;">&#8377;' + esc(pro.price) + ' <span style="font-weight:400;color:var(--muted);font-size:12px;">visit</span></span>' +
            '<a href="../neha/profile.html?id=' + encodeURIComponent(pro.id) + '" class="btn-pill btn-pill-sm">View profile &rarr;</a>' +
          '</div>' +
        '</article>'
      );
    }).join('') + '</div>';
  }

  function resetFilters() {
    qInput.value = '';
    catSelect.value = '';
    areaSelect.value = '';
    ratingSelect.value = '0';
    priceSelect.value = '9999';
    render();
  }

  qInput.addEventListener('input', render);
  catSelect.addEventListener('change', render);
  areaSelect.addEventListener('change', render);
  ratingSelect.addEventListener('change', render);
  priceSelect.addEventListener('change', render);
  resetBtn.addEventListener('click', resetFilters);

  render();
})();
