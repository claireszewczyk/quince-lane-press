(function () {
  var form = document.querySelector('form.signup');
  if (!form) return;
  var err = form.querySelector('.error');
  var btn = form.querySelector('button');
  form.addEventListener('submit', function (e) {
    e.preventDefault();
    err.textContent = '';
    var email = form.email.value.trim();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) {
      err.textContent = 'That email address looks incomplete. Check it and try again.';
      form.email.focus();
      return;
    }
    btn.disabled = true;
    var label = btn.textContent;
    btn.textContent = 'Sending…';
    fetch('/api/subscribe', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email: email, pen: form.pen.value, website: form.website.value })
    })
      .then(function (r) { return r.json().then(function (d) { return { ok: r.ok, d: d }; }); })
      .then(function (res) {
        if (!res.ok || !res.d.ok) throw new Error(res.d && res.d.error);
        var done = document.createElement('div');
        done.className = 'done';
        done.setAttribute('role', 'status');
        done.setAttribute('tabindex', '-1');
        done.innerHTML = form.getAttribute('data-done');
        form.replaceWith(done);
        done.focus();
      })
      .catch(function (x) {
        btn.disabled = false;
        btn.textContent = label;
        err.textContent = (x && x.message) || 'Something went wrong on our end. Try again in a minute.';
      });
  });
})();
