const form = document.getElementById('contact-form');
const status = document.getElementById('contact-status');

form.addEventListener('submit', async (e) => {
  e.preventDefault();

  const payload = {
    name: form.name.value.trim(),
    email: form.email.value.trim(),
    message: form.message.value.trim(),
  };

  const submitBtn = form.querySelector('button[type="submit"]');
  submitBtn.disabled = true;
  status.textContent = 'Filing your request…';
  status.removeAttribute('data-state');

  try {
    const res = await fetch('/api/contact', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
    });
    const data = await res.json();

    if (!res.ok) throw new Error(data.error || 'Something went wrong.');

    status.textContent = 'Received — stamped and filed. I\u2019ll be in touch soon.';
    status.setAttribute('data-state', 'success');
    form.reset();
  } catch (err) {
    status.textContent = err.message || 'Could not submit right now — please try again.';
    status.setAttribute('data-state', 'error');
  } finally {
    submitBtn.disabled = false;
  }
});
