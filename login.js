/* Neetushree — Login Page Logic (classic script) */
(function () {
  window.FixItNav.init({ root: '../', active: 'login' });

  var form = document.getElementById('login-form');
  var emailInput = document.getElementById('login-email');
  var passInput = document.getElementById('login-password');
  var errBox = document.getElementById('login-error');

  function redirectAfterLogin(user) {
    var params = new URLSearchParams(window.location.search);
    var next = params.get('next');
    if (next) {
      window.location.href = next;
      return;
    }
    window.location.href = window.FixItAuth.getDashboardPath(user.role, '../');
  }

  function attemptLogin(email, pass) {
    errBox.hidden = true;
    if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      errBox.textContent = 'Please enter a valid email address.';
      errBox.hidden = false;
      emailInput.focus();
      return;
    }
    if (!pass || pass.length < 4) {
      errBox.textContent = 'Please enter your password.';
      errBox.hidden = false;
      passInput.focus();
      return;
    }
    var res = window.FixItAuth.login(email, pass);
    if (!res.ok) {
      errBox.textContent = res.error;
      errBox.hidden = false;
      return;
    }
    redirectAfterLogin(res.user);
  }

  form.addEventListener('submit', function (e) {
    e.preventDefault();
    attemptLogin(emailInput.value.trim(), passInput.value);
  });

  var demoButtons = document.querySelectorAll('[data-demo-email]');
  for (var i = 0; i < demoButtons.length; i++) {
    demoButtons[i].addEventListener('click', function () {
      var email = this.getAttribute('data-demo-email');
      var pass = this.getAttribute('data-demo-pass');
      emailInput.value = email;
      passInput.value = pass;
      attemptLogin(email, pass);
    });
  }
})();
