/* Nitin — Provider Edit Profile Logic (classic script) */
(function () {
  window.FixItNav.init({ root: '../', active: 'edit-profile' });

  var esc = window.FixItAuth.escapeHtml;
  var rootEl = document.getElementById('edit-profile-root');
  var user = window.FixItAuth.requireRole(['provider'], '../', rootEl);
  if (!user) return;

  var pro = user.providerId
    ? window.FixItData.getProviderById(user.providerId)
    : window.FixItData.getProviderByUserId(user.id);

  if (!pro) {
    rootEl.innerHTML = '<div class="empty-state" style="margin:48px 0;"><h3>Provider profile not found</h3></div>';
    return;
  }

  var categories = window.FixItData.getCategories();
  var catOptions = categories.map(function (c) {
    return '<option value="' + esc(c.name) + '"' + (c.name === pro.category ? ' selected' : '') + '>' + esc(c.name) + '</option>';
  }).join('');

  var areaOptions = window.FixItData.areas.map(function (a) {
    return '<option value="' + esc(a) + '"' + (a === pro.area ? ' selected' : '') + '>' + esc(a) + '</option>';
  }).join('');

  rootEl.innerHTML =
    '<div class="page-header" style="display:flex;justify-content:space-between;align-items:flex-end;flex-wrap:wrap;gap:16px;">' +
      '<div>' +
        '<span class="eyebrow">Provider settings</span>' +
        '<h1>Edit your profile</h1>' +
        '<p>Update your service category, rupee visit fee, working hours and availability.</p>' +
      '</div>' +
      '<a href="../naveen/provider-dashboard.html" class="btn-pill btn-pill-outline btn-pill-sm">&larr; Back to dashboard</a>' +
    '</div>' +

    '<div style="max-width:680px;padding-bottom:72px;">' +
      '<form class="surface-card" id="edit-profile-form" novalidate>' +
        '<div id="ep-status" class="alert-box" hidden></div>' +

        '<div class="grid-2" style="gap:14px;">' +
          '<div class="form-group">' +
            '<label class="form-label" for="ep-category">Primary service</label>' +
            '<select class="form-select" id="ep-category">' + catOptions + '</select>' +
          '</div>' +
          '<div class="form-group">' +
            '<label class="form-label" for="ep-area">Bengaluru area</label>' +
            '<select class="form-select" id="ep-area">' + areaOptions + '</select>' +
          '</div>' +
        '</div>' +

        '<div class="grid-2" style="gap:14px;">' +
          '<div class="form-group">' +
            '<label class="form-label" for="ep-price">Visit fee (&#8377;)</label>' +
            '<input class="form-input" type="number" id="ep-price" min="99" max="5000" value="' + esc(pro.price) + '">' +
          '</div>' +
          '<div class="form-group">' +
            '<label class="form-label" for="ep-hours">Working hours</label>' +
            '<input class="form-input" type="text" id="ep-hours" value="' + esc(pro.workingHours) + '">' +
          '</div>' +
        '</div>' +

        '<div class="form-group">' +
          '<label class="form-label" for="ep-skills">Skills (comma separated)</label>' +
          '<input class="form-input" type="text" id="ep-skills" value="' + esc((pro.skills || []).join(', ')) + '">' +
        '</div>' +

        '<div class="form-group">' +
          '<label class="form-label" for="ep-bio">Short bio</label>' +
          '<textarea class="form-textarea" id="ep-bio">' + esc(pro.bio) + '</textarea>' +
        '</div>' +

        '<div class="form-group" style="flex-direction:row;align-items:center;gap:10px;">' +
          '<input type="checkbox" id="ep-available" ' + (pro.available ? 'checked' : '') + ' style="width:18px;height:18px;">' +
          '<label for="ep-available" style="font-size:14px;font-weight:500;cursor:pointer;">Available for new bookings</label>' +
        '</div>' +

        '<button type="submit" class="btn-pill">Save changes &rarr;</button>' +
      '</form>' +
    '</div>';

  var form = document.getElementById('edit-profile-form');
  var statusBox = document.getElementById('ep-status');

  form.addEventListener('submit', function (e) {
    e.preventDefault();
    var price = Number(document.getElementById('ep-price').value);
    var hours = document.getElementById('ep-hours').value.trim();
    var skillsRaw = document.getElementById('ep-skills').value;
    var bio = document.getElementById('ep-bio').value.trim();

    statusBox.className = 'alert-box';
    if (!price || price < 99 || price > 5000) {
      statusBox.classList.add('alert-error');
      statusBox.textContent = 'Visit fee must be between ₹99 and ₹5000.';
      statusBox.hidden = false;
      return;
    }
    if (!hours) {
      statusBox.classList.add('alert-error');
      statusBox.textContent = 'Please enter your working hours.';
      statusBox.hidden = false;
      return;
    }

    var skills = skillsRaw.split(',').map(function (s) { return s.trim(); }).filter(Boolean);

    window.FixItData.updateProvider(pro.id, {
      category: document.getElementById('ep-category').value,
      area: document.getElementById('ep-area').value,
      price: price,
      workingHours: hours,
      skills: skills,
      bio: bio,
      available: document.getElementById('ep-available').checked
    });

    statusBox.classList.add('alert-success');
    statusBox.textContent = 'Profile updated successfully.';
    statusBox.hidden = false;
  });
})();
