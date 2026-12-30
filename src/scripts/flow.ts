/* Hero choice: swaps the device, marks which stages PipxLabs takes on and sends
   the cursor to where that work lands. The choice also ticks the matching
   service in the contact form, until the visitor edits it there. */
const HOP = 320;

export function flow() {
  const el = document.querySelector<HTMLElement>('[data-flow]');
  if (!el) return;
  const gate = el.querySelector('[data-gate-main] .gate')!;
  const stages = [...el.querySelectorAll<HTMLElement>('[data-stage]')];
  const boxes = [...document.querySelectorAll<HTMLInputElement>('[name="services"]')];
  const still = matchMedia('(prefers-reduced-motion: reduce)');
  let timers: number[] = [];
  let edited = false;
  boxes.forEach((b) => b.addEventListener('change', () => (edited = true)));

  const kinds = el.querySelector<HTMLElement>('[data-kinds]')!;
  const picked = (name: string) => el.querySelector<HTMLInputElement>(`[name="${name}"]:checked`)!;

  el.addEventListener('change', (e) => {
    // A new app has a second choice inside it, mobile or web, which holds the details.
    const need = picked('need');
    const isNew = need.value === 'new';
    const input = isNew ? picked('kind') : need;
    kinds.hidden = !isNew;
    const { stop = '2', device = 'phone', ours = '111', service } = input.dataset;

    el.dataset.device = device;
    stages.forEach((s, i) => s.classList.toggle('ours', ours[i] === '1'));
    el.querySelectorAll<HTMLElement>('[data-for]').forEach((p) => (p.hidden = p.dataset.for !== input.value));
    if (!edited) boxes.forEach((b) => (b.checked = b.value === service));

    // Switching between mobile and web only swaps the app; the line carries on.
    if ((e.target as HTMLInputElement).name === 'kind') return;
    timers.forEach(clearTimeout);
    timers = [];

    const land = () => {
      el.dataset.at = stop;
      gate.classList.toggle('closed', stop === '1');
    };
    gate.classList.remove('closed');
    if (still.matches) return land();
    el.dataset.reset = '';
    el.dataset.at = '0';
    void el.offsetWidth; // commit the jump back to the start before animating
    delete el.dataset.reset;
    timers.push(window.setTimeout(() => (el.dataset.at = '1'), 20));
    timers.push(window.setTimeout(land, HOP + 20));
  });
}
