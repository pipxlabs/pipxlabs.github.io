import { demo } from './demo';
import { flow } from './flow';
import { automation } from './automation';
import { line } from './line';
import { contact } from './contact';

const root = document.documentElement;

function theme() {
  document.querySelector('[data-theme-toggle]')?.addEventListener('click', () => {
    const now = root.dataset.theme ?? (matchMedia('(prefers-color-scheme: light)').matches ? 'light' : 'dark');
    const next = now === 'light' ? 'dark' : 'light';
    root.dataset.theme = next;
    try { localStorage.setItem('pipx-theme', next); } catch {}
  });
}

function menu() {
  const button = document.querySelector<HTMLButtonElement>('[data-menu]');
  const panel = document.getElementById('nav');
  if (!button || !panel) return;
  const set = (open: boolean) => {
    panel.classList.toggle('open', open);
    button.setAttribute('aria-expanded', String(open));
  };
  button.addEventListener('click', () => set(!panel.classList.contains('open')));
  panel.addEventListener('click', (e) => (e.target as Element).closest('a') && set(false));
  panel.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') { set(false); button.focus(); }
  });
}

export function init() {
  theme();
  menu();
  flow();
  automation();
  demo();
  line();
  contact();
}
