/* Neetushree — Signup Page Logic (classic script) */
(function () {
  window.FixItNav.init({ root: '../', active: 'signup' });

  var roleInput = document.getElementById('signup-role');
  var providerFields = document.getElementById('provider-fields');
  var areaSelect = document.getElementById('signup-area');
  var catSelect = document.getElementById('signup-category');
  var errBox = document.getElementById('signup-error');
  var form = document.getElementById('signup-form');
  var roleTabs = document.querySelectorAll('.role-tab');

  // Populate areas and categories
  window.FixItData.areas.forEach(function (area) {
    var opt = document.createElement('option');
    opt.value = area;
    opt.textContent = area;
    areaSelect.appendChild(opt);
  });

  window.FixItData.getCategories().forEach(function (cat) {
    var opt = document.createElement('option');
    opt.value = cat.name;
    opt.textContent = cat.name;
    catSelect.appendChild(opt);
  });

  function setRole(role) {
    var nextRole = role === 'provider' ? 'provider' : 'customer';
    roleInput.value = nextRole;
    providerFields.hidden = nextRole !== 'provider';
    for (var i = 0; i < roleTabs.length; i++) {
      var tabRole = roleTabs[i].getAttribute('data-role');
      var isActive = tabRole === nextRole;
      roleTabs[i].classList.toggle('active', isActive);
      roleTabs[i].setAttribute('aria-selected', isActive ? 'true' : 'false');
    }
  }

  for (var i = 0; i < roleTabs.length; i++) {
    roleTabs[i].addEventListener('click', function () {
      setRole(this.getAttribute('data-role'));
    });
  }

  var params = new URLSearchParams(window.location.search);
  if (params.get('role') === 'provider') {
    setRole('provider');
  }

  form.addEventListener('submit', function (e) {
    e.preventDefault();
    errBox.hidden = true;

    var name = document.getElementById('signup-name').value.trim();
    var email = document.getElementById('signup-email').value.trim();
    var phone = document.getElementById('signup-phone').value.trim();
    var phoneDigits = phone.replace(/\D/g, '');
    var area = areaSelect.value;
    var password = document.getElementById('signup-password').value;
    var role = roleInput.value;
    var price = Number(document.getElementById('signup-price').value);
    var experience = Number(document.getElementById('signup-exp').value);

    if (name.length < 2) {
      errBox.textContent = 'Please enter your full name.';
      errBox.hidden = false;
      return;
    }
    if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      errBox.textContent = 'Please enter a valid email address.';
      errBox.hidden = false;
      return;
    }
    if (phoneDigits.length < 8) {
      errBox.textContent = 'Please enter a valid phone number.';
      errBox.hidden = false;
      return;
    }
    if (!password || password.length < 6) {
      errBox.textContent = 'Password must be at least 6 characters.';
      errBox.hidden = false;
      return;
    }
    if (role === 'provider') {
      if (!price || price < 99 || price > 5000) {
        errBox.textContent = 'Visit fee must be between ₹99 and ₹5000.';
        errBox.hidden = false;
        return;
      }
      if (isNaN(experience) || experience < 0 || experience > 50) {
        errBox.textContent = 'Experience must be between 0 and 50 years.';
        errBox.hidden = false;
        return;
      }
    }

    var res = window.FixItAuth.signup({
      name: name,
      email: email,
      phone: phone,
      area: area,
      password: password,
      role: role,
      category: catSelect.value,
      price: price,
      experience: experience,
      skills: document.getElementById('signup-skills').value
    });

    if (!res.ok) {
      errBox.textContent = res.error;
      errBox.hidden = false;
      return;
    }

    window.location.href = window.FixItAuth.getDashboardPath(res.user.role, '../');
  });
})();
