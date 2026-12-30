/* Approving opens the gate and lets the last step finish. */
export function automation() {
  const el = document.querySelector<HTMLElement>('[data-automation]');
  if (!el) return;
  const button = el.querySelector<HTMLButtonElement>('[data-decide]')!;
  const gate = el.querySelector('.gate')!;
  const lit = el.querySelector<HTMLElement>('.lit')!;
  const line = lit.parentElement!;
  const [decision, result] = [3, 4].map((i) => el.querySelector<HTMLElement>(`[data-detail="${i}"]`)!);
  const waiting = [decision.textContent, result.textContent];
  const { approved, done, approve, again } = el.dataset;

  // Until it is approved, the lit part of the line stops just above the gate.
  const measure = () => {
    if ('on' in el.dataset) return;
    const l = line.getBoundingClientRect();
    if (l.height) el.style.setProperty('--stop', String((gate.getBoundingClientRect().top - 4 - l.top) / l.height));
  };
  new ResizeObserver(measure).observe(el);

  button.addEventListener('click', () => {
    const on = el.toggleAttribute('data-on');
    gate.classList.toggle('closed', !on);
    decision.textContent = on ? approved! : waiting[0];
    result.textContent = on ? done! : waiting[1];
    button.textContent = on ? again! : approve!;
    measure();
  });
}
