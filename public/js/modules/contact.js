/** Contact form: client-side validation, JSON submit to /api/contact, inline errors. */
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export function initContact() {
  const form = document.querySelector('[data-contact-form]');
  if (!form) return;
  const status = form.querySelector('[data-form-status]');
  const button = form.querySelector('button[type="submit"]');
  const label = button.querySelector('.btn__label');
  const original = label.textContent;

  const setError = (name, msg) => {
    const input = form.elements[name];
    const field = input.closest('.field');
    const err = form.querySelector(`#err-${name}`);
    field.classList.toggle('has-error', !!msg);
    input.setAttribute('aria-invalid', msg ? 'true' : 'false');
    if (msg) input.setAttribute('aria-describedby', `err-${name}`);
    err.textContent = msg || '';
  };

  const validate = (data) => {
    const errors = {};
    if ((data.name || '').trim().length < 2) errors.name = 'Please tell me your name.';
    if (!EMAIL_RE.test((data.email || '').trim())) errors.email = 'That email doesn’t look right.';
    if ((data.message || '').trim().length < 10) errors.message = 'A few more words, please (10+ characters).';
    return errors;
  };

  // Clear an error as soon as the user fixes it
  ['name', 'email', 'message'].forEach((n) =>
    form.elements[n].addEventListener('input', () => {
      if (form.elements[n].closest('.field').classList.contains('has-error')) {
        const errs = validate(Object.fromEntries(new FormData(form)));
        setError(n, errs[n]);
      }
    })
  );

  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    const data = Object.fromEntries(new FormData(form));
    const errors = validate(data);
    ['name', 'email', 'message'].forEach((n) => setError(n, errors[n]));
    status.classList.remove('is-error');
    if (Object.keys(errors).length) {
      status.textContent = '';
      form.elements[Object.keys(errors)[0]].focus();
      return;
    }

    button.disabled = true;
    label.textContent = 'Sending…';
    status.textContent = '';
    try {
      const res = await fetch(form.action, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify(data)
      });
      const json = await res.json().catch(() => ({}));
      if (res.ok && json.ok) {
        form.reset();
        form.querySelector('input[name="topic"]').checked = true;
        status.textContent = json.message || 'Thank you, message received!';
        label.textContent = 'Sent ✦';
        setTimeout(() => (label.textContent = original), 4000);
      } else {
        if (json.errors) Object.entries(json.errors).forEach(([n, m]) => setError(n, m));
        throw new Error(json.message || 'Please check the highlighted fields.');
      }
    } catch (err) {
      status.classList.add('is-error');
      status.textContent = err.message || 'Network error. Please try again.';
      label.textContent = original;
    } finally {
      button.disabled = false;
    }
  });
}
