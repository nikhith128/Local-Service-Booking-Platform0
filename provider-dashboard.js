/* Naveen — Provider Dashboard Logic (classic script) */
(function () {
  window.FixItNav.init({ root: '../', active: 'dashboard' });

  var esc = window.FixItAuth.escapeHtml;
  var rootEl = document.getElementById('pro-dash-root');
  var user = window.FixItAuth.requireRole(['provider'], '../', rootEl);
  if (!user) return;

  var pro = user.providerId
    ? window.FixItData.getProviderById(user.providerId)
    : window.FixItData.getProviderByUserId(user.id);

  if (!pro) {
    rootEl.innerHTML = '<div class="empty-state" style="margin:48px 0;"><h3>Provider profile not linked</h3><p>Contact FixIt support to link your technician profile.</p></div>';
    return;
  }

  function badgeClass(status) {
    return 'status-badge status-' + status.toLowerCase().replace(/\s+/g, '-');
  }

  function render() {
    var bookings = window.FixItData.getBookingsForProvider(pro.id);
    var todayStr = window.FixItData.toLocalDateStr(new Date());
    var todaysJobs = bookings.filter(function (b) { return b.date === todayStr && b.status !== 'Cancelled'; });
    var pendingCount = bookings.filter(function (b) { return b.status === 'Pending'; }).length;
    var completed = bookings.filter(function (b) { return b.status === 'Completed'; });
    var earnings = completed.reduce(function (sum, b) { return sum + (Number(b.price) || 0); }, 0);

    var approvalNotice = !pro.approved
      ? '<div class="alert-box alert-info" style="margin-bottom:24px;">Your profile is currently <strong>pending admin approval</strong>. Once approved, customers can discover and book you in public search.</div>'
      : '';

    var jobsHtml = bookings.length
      ? bookings.map(function (bk) {
          var actionBtns = '';
          if (bk.status === 'Pending') {
            actionBtns =
              '<button type="button" class="btn-pill btn-pill-sm" data-status-id="' + esc(bk.id) + '" data-next="Accepted">Accept</button>' +
              '<button type="button" class="btn-pill btn-pill-danger btn-pill-sm" data-status-id="' + esc(bk.id) + '" data-next="Cancelled">Reject</button>';
          } else if (bk.status === 'Accepted') {
            actionBtns = '<button type="button" class="btn-pill btn-pill-sm" data-status-id="' + esc(bk.id) + '" data-next="In progress">Start job</button>';
          } else if (bk.status === 'In progress') {
            actionBtns = '<button type="button" class="btn-pill btn-pill-sm" data-status-id="' + esc(bk.id) + '" data-next="Completed">Mark completed</button>';
          }

          return (
            '<article class="surface-card job-row">' +
              '<div>' +
                '<div style="display:flex;align-items:center;gap:10px;flex-wrap:wrap;margin-bottom:8px;">' +
                  '<span class="' + badgeClass(bk.status) + '">' + esc(bk.status) + '</span>' +
                  '<span style="font-size:12px;color:var(--muted);" class="tabular-nums">' + esc(bk.date) + ' &bull; ' + esc(bk.timeSlot) + '</span>' +
                '</div>' +
                '<h2 style="font-size:19px;margin-bottom:4px;">' + esc(bk.customerName) + ' &mdash; ' + esc(bk.area) + '</h2>' +
                '<p style="margin:0 0 8px;color:var(--muted);font-size:14px;">' + esc(bk.description) + '</p>' +
                '<div style="font-size:13px;color:var(--muted);">' + esc(bk.address) + ' &bull; <strong class="tabular-nums" style="color:var(--text);">&#8377;' + esc(bk.price) + '</strong></div>' +
              '</div>' +
              '<div style="display:flex;gap:8px;flex-wrap:wrap;">' + actionBtns + '</div>' +
            '</article>'
          );
        }).join('')
      : '<div class="empty-state"><h3>No bookings yet</h3><p>New customer requests in ' + esc(pro.area) + ' will appear here.</p></div>';

    rootEl.innerHTML =
      '<div class="page-header" style="display:flex;justify-content:space-between;align-items:flex-end;flex-wrap:wrap;gap:16px;">' +
        '<div>' +
          '<span class="eyebrow">' + esc(pro.category) + ' &bull; ' + esc(pro.area) + '</span>' +
          '<h1>Welcome, ' + esc(pro.name.split(' ')[0]) + '</h1>' +
          '<p>Accept incoming requests, update job progress and track your earnings.</p>' +
        '</div>' +
        '<a href="../nitin/edit-profile.html" class="btn-pill btn-pill-outline btn-pill-sm">Edit profile &amp; hours</a>' +
      '</div>' +
      approvalNotice +
      '<div class="stats-grid">' +
        '<div class="stat-card"><span class="eyebrow">Today\'s jobs</span><div class="stat-val tabular-nums">' + todaysJobs.length + '</div></div>' +
        '<div class="stat-card"><span class="eyebrow">Pending requests</span><div class="stat-val tabular-nums">' + pendingCount + '</div></div>' +
        '<div class="stat-card"><span class="eyebrow">Completed jobs</span><div class="stat-val tabular-nums">' + completed.length + '</div></div>' +
        '<div class="stat-card"><span class="eyebrow">Earnings</span><div class="stat-val tabular-nums">&#8377;' + earnings + '</div></div>' +
      '</div>' +
      '<h2 style="font-size:22px;margin-bottom:16px;">All job requests</h2>' +
      '<div style="display:flex;flex-direction:column;gap:14px;padding-bottom:72px;">' + jobsHtml + '</div>';

    var btns = rootEl.querySelectorAll('[data-status-id]');
    for (var i = 0; i < btns.length; i++) {
      btns[i].addEventListener('click', function () {
        var bkId = this.getAttribute('data-status-id');
        var nextStatus = this.getAttribute('data-next');
        window.FixItData.updateBookingStatus(bkId, nextStatus);
        render();
      });
    }
  }

  render();
})();
