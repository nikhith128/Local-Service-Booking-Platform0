/* Naveen — Contact Page Logic (classic script) */
(function () {
  window.FixItNav.init({ root: '../', active: 'contact' });

  var form = document.getElementById('contact-form');
  var feedback = document.getElementById('contact-feedback');

  form.addEventListener('submit', function (e) {
    e.preventDefault();
    var name = document.getElementById('ct-name').value.trim();
    var email = document.getElementById('ct-email').value.trim();
    var msg = document.getElementById('ct-msg').value.trim();

    feedback.className = 'alert-box';
    if (name.length < 2) {
      feedback.classList.add('alert-error');
      feedback.textContent = 'Please enter your name.';
      feedback.hidden = false;
      return;
    }
    if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      feedback.classList.add('alert-error');
      feedback.textContent = 'Please enter a valid email address.';
      feedback.hidden = false;
      return;
    }
    if (msg.length < 8) {
      feedback.classList.add('alert-error');
      feedback.textContent = 'Please write a short message (at least 8 characters).';
      feedback.hidden = false;
      return;
    }

    feedback.classList.add('alert-success');
    feedback.textContent = 'Message received! Our Bengaluru support desk will reply to ' + email + ' within one business day.';
    feedback.hidden = false;
    form.reset();
  });
})();
