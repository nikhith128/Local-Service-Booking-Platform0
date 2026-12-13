/* Naveen — Customer My Bookings Logic (classic script) */
(function () {
  window.FixItNav.init({ root: '../', active: 'bookings' });

  var esc = window.FixItAuth.escapeHtml;
  var rootEl = document.getElementById('my-bookings-root');
  var user = window.FixItAuth.requireRole(['customer'], '../', rootEl);
  if (!user) return;

  var banner = document.getElementById('bookings-banner');
  var params = new URLSearchParams(window.location.search);
  if (params.get('booked') === '1') {
    banner.textContent = 'Booking confirmed! The technician will review and accept your request shortly.';
    banner.hidden = false;
  } else if (params.get('reviewed') === '1') {
    banner.textContent = 'Thank you! Your review has been published on the technician\'s profile.';
    banner.hidden = false;
  }

  var currentStatus = 'All';
  var listEl = document.getElementById('bookings-list');
  var tabButtons = document.querySelectorAll('#booking-tabs .tab-pill');

  function badgeClass(status) {
    return 'status-badge status-' + status.toLowerCase().replace(/\s+/g, '-');
  }

  function render() {
    var all = window.FixItData.getBookingsForCustomer(user.id);
    var filtered = currentStatus === 'All'
      ? all
      : all.filter(function (b) { return b.status === currentStatus; });

    if (!filtered.length) {
      listEl.innerHTML =
        '<div class="empty-state">' +
          '<h3>No ' + (currentStatus === 'All' ? '' : esc(currentStatus.toLowerCase()) + ' ') + 'bookings</h3>' +
          '<p>Browse verified Bengaluru technicians to schedule your next repair.</p>' +
          '<a href="../neetushree/services.html" class="btn-pill btn-pill-sm">Browse services</a>' +
        '</div>';
      return;
    }

    listEl.innerHTML = filtered.map(function (bk) {
      var actions = '';
      if (bk.status === 'Pending') {
        actions = '<button type="button" class="btn-pill btn-pill-danger btn-pill-sm" data-cancel="' + esc(bk.id) + '">Cancel booking</button>';
      } else if (bk.status === 'Completed') {
        if (window.FixItData.hasReviewForBooking(bk.id)) {
          actions = '<a href="../neha/profile.html?id=' + encodeURIComponent(bk.providerId) + '" class="btn-pill btn-pill-outline btn-pill-sm">Reviewed &bull; View pro</a>';
        } else {
          actions = '<a href="../neha/review.html?bookingId=' + encodeURIComponent(bk.id) + '" class="btn-pill btn-pill-sm">Leave a review &rarr;</a>';
        }
      } else {
        actions = '<a href="../neha/profile.html?id=' + encodeURIComponent(bk.providerId) + '" class="btn-pill btn-pill-outline btn-pill-sm">View pro</a>';
      }

      return (
        '<article class="surface-card booking-row">' +
          '<div>' +
            '<div style="display:flex;align-items:center;gap:10px;flex-wrap:wrap;margin-bottom:8px;">' +
              '<span class="' + badgeClass(bk.status) + '">' + esc(bk.status) + '</span>' +
              '<span style="font-size:12px;color:var(--muted);" class="tabular-nums">' + esc(bk.date) + ' &bull; ' + esc(bk.timeSlot) + '</span>' +
            '</div>' +
            '<h2 style="font-size:20px;margin-bottom:4px;">' + esc(bk.providerName) + ' <span style="font-weight:500;color:var(--muted);font-size:14px;">(' + esc(bk.category) + ')</span></h2>' +
            '<p style="margin:0 0 8px;color:var(--muted);font-size:14px;">' + esc(bk.description) + '</p>' +
            '<div style="font-size:13px;color:var(--muted);">' + esc(bk.address) + ' &bull; <strong class="tabular-nums" style="color:var(--text);">&#8377;' + esc(bk.price) + '</strong></div>' +
          '</div>' +
          '<div style="display:flex;gap:10px;align-items:center;">' + actions + '</div>' +
        '</article>'
      );
    }).join('');

    var cancelBtns = listEl.querySelectorAll('[data-cancel]');
    for (var i = 0; i < cancelBtns.length; i++) {
      cancelBtns[i].addEventListener('click', function () {
        var id = this.getAttribute('data-cancel');
        window.FixItData.updateBookingStatus(id, 'Cancelled');
        render();
      });
    }
  }

  for (var i = 0; i < tabButtons.length; i++) {
    tabButtons[i].addEventListener('click', function () {
      currentStatus = this.getAttribute('data-status');
      for (var j = 0; j < tabButtons.length; j++) {
        tabButtons[j].classList.toggle('active', tabButtons[j] === this);
      }
      render();
    });
  }

  render();
})();
