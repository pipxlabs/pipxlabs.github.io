export function contact() {
  const form = document.querySelector<HTMLFormElement>('[data-contact]');
  if (!form) return;
  const email = form.elements.namedItem('email') as HTMLInputElement;
  const button = form.querySelector('button')!;
  const status = form.querySelector<HTMLElement>('[role="status"]')!;
  const label = button.textContent!;
  form.noValidate = true;

  const say = (text = '', kind = '') => { status.textContent = text; status.dataset.kind = kind; };
  const check = () => {
    const ok = email.validity.valid;
    email.setAttribute('aria-invalid', String(!ok));
    ok ? say() : say(form.dataset.invalid, 'error');
    return ok;
  };

  // Validate on blur, then live once the field has errored.
  email.addEventListener('blur', () => email.value && check());
  email.addEventListener('input', () => email.getAttribute('aria-invalid') === 'true' && check());

  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    if (!check()) return email.focus();
    button.disabled = true;
    button.textContent = form.dataset.sending!;
    try {
      const res = await fetch(form.action, { method: 'POST', body: new FormData(form), headers: { Accept: 'application/json' } });
      // Refused is not the same as unreachable. Either way the message stays in the box.
      if (!res.ok) return say(form.dataset.refused, 'error');
      form.reset();
      say(form.dataset.ok, 'ok');
    } catch {
      say(form.dataset.failed, 'error');
    } finally {
      button.disabled = false;
      button.textContent = label;
    }
  });
}
