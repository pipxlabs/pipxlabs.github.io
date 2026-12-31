/* Sends the chosen change down the line, one gate per step, and closes the
   gate that stops it. Each hop is one --m-slow transition. */
const HOP = 320;

export function demo() {
  const el = document.querySelector<HTMLElement>('[data-demo]');
  if (!el) return;
  const gates = [...el.querySelectorAll<SVGElement>('.gate')];
  const cards = [...el.querySelectorAll<HTMLElement>('[data-card]')];
  const still = matchMedia('(prefers-reduced-motion: reduce)');
  let timers: number[] = [];

  const land = (stop: number, card: number) => {
    el.dataset.at = String(stop);
    delete el.dataset.running;
    gates[stop - 1]?.classList.add('closed');
    cards.forEach((c, i) => (c.hidden = i !== card));
  };

  const run = (stop: number, card: number) => {
    timers.forEach(clearTimeout);
    timers = [];
    gates.forEach((g) => g.classList.remove('closed'));
    if (still.matches) return land(stop, card);

    el.dataset.running = '';
    el.dataset.reset = '';
    el.dataset.at = '0';
    void el.offsetWidth; // commit the jump back to the start before animating
    delete el.dataset.reset;
    for (let i = 1; i <= stop; i++) {
      timers.push(window.setTimeout(() => (el.dataset.at = String(i)), (i - 1) * HOP + 20));
    }
    timers.push(window.setTimeout(() => land(stop, card), stop * HOP));
  };

  el.addEventListener('change', (e) => {
    const input = e.target as HTMLInputElement;
    run(Number(input.dataset.stop), Number(input.value));
  });
}
