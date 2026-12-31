/* The picker. Choosing a need sends the cursor down its line, one step per
   --m-slow, to where that example stops. */
const HOP = 320;

export function needs() {
  const el = document.querySelector<HTMLElement>('[data-needs]');
  if (!el) return;
  const still = matchMedia('(prefers-reduced-motion: reduce)');
  const panel = (id: string) => el.querySelector<HTMLElement>(`[data-panel="${id}"]`)!;
  let timers: number[] = [];

  const settle = (line: HTMLElement, stop: number, closed: number) => {
    line.style.setProperty('--at', String(stop));
    line.querySelectorAll('li').forEach((li, i) => {
      li.classList.toggle('later', i > stop);
      li.querySelector('.gate')?.classList.toggle('closed', i === closed);
    });
  };

  /* Travel from one step to another, then close the gate that stops it, if any. */
  const run = (line: HTMLElement, from: number, stop: number, closed = -1) => {
    timers.forEach(clearTimeout);
    timers = [];
    if (still.matches) return settle(line, stop, closed);
    line.dataset.reset = '';
    settle(line, from, -1);
    void line.offsetWidth; // commit the start before animating
    delete line.dataset.reset;
    for (let i = from + 1; i <= stop; i++) {
      timers.push(window.setTimeout(() => settle(line, i, -1), (i - from - 1) * HOP + 20));
    }
    timers.push(window.setTimeout(() => settle(line, stop, closed), (stop - from) * HOP));
  };

  const fill = (line: HTMLElement, key: 'before' | 'after') =>
    line.querySelectorAll<HTMLElement>('[data-after]').forEach((p) => (p.textContent = p.dataset[key]!));

  const button = el.querySelector<HTMLButtonElement>('[data-approve]')!;
  const steps = panel('automation').querySelectorAll<HTMLElement>('.what p');
  const automation = (approved: boolean) => {
    steps[3].textContent = approved ? button.dataset.approved! : steps[3].dataset.before!;
    steps[4].textContent = approved ? button.dataset.done! : steps[4].dataset.before!;
    button.textContent = approved ? button.dataset.again! : button.dataset.idle!;
    button.toggleAttribute('data-on', approved);
  };

  const play = (id: string) => {
    const line = panel(id).querySelector<HTMLElement>('.line')!;
    if (id === 'automation') { automation(false); run(line, 0, 3, 3); }
    if (id === 'pipeline') run(line, 0, 1, 1);
    if (id === 'app') {
      const fixed = el.querySelector<HTMLInputElement>('[name="fix"]:checked')!.value === 'after';
      fill(line, fixed ? 'after' : 'before');
      fixed ? run(line, 0, 1, 1) : run(line, 0, 2);
    }
  };

  button.addEventListener('click', () => {
    if (button.hasAttribute('data-on')) return play('automation');
    automation(true);
    run(panel('automation').querySelector<HTMLElement>('.line')!, 3, 4);
  });

  el.addEventListener('change', (e) => {
    const { name, value } = e.target as HTMLInputElement;
    if (name === 'need') {
      el.querySelectorAll<HTMLElement>('[data-panel]').forEach((p) => p.classList.toggle('on', p.dataset.panel === value));
      play(value);
    }
    if (name === 'fix') play('app');
    if (name === 'kind') el.querySelector<HTMLElement>('[data-device]')!.dataset.device = value;
  });
}
