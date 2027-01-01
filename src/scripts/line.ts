/* The pipeline line. It leaves the hero diagram, turns into the left rail, runs
   through every gate on the page and ends at the contact form.
   Anchors are [data-line] elements in document order:
     start  where the line leaves the hero diagram
     turn   the height at which it runs across to the rail
     rail   a point on the rail
     end    the cursor beside the form
   Segments are plain elements lit with transforms, so scrolling never repaints
   or relayouts. Below 1024px there is no rail and the line stays in the hero. */
const R = 20;
const NS = 'http://www.w3.org/2000/svg';

interface Seg { lit: HTMLElement; y0: number; y1: number; flat: boolean }

export function line() {
  const main = document.querySelector<HTMLElement>('main');
  if (!main?.querySelector('[data-line="start"]')) return;
  const wide = matchMedia('(min-width: 1024px)');
  const layer = document.createElement('div');
  layer.className = 'pipeline';
  layer.setAttribute('aria-hidden', 'true');
  main.append(layer);
  let segs: Seg[] = [];
  let corners: { el: SVGElement; y: number }[] = [];
  let gates: { el: Element; y: number }[] = [];

  const at = (el: Element) => {
    const r = el.getBoundingClientRect(), m = main.getBoundingClientRect();
    return { x: r.left + r.width / 2 - m.left, y: r.top + r.height / 2 - m.top, bottom: r.bottom - m.top };
  };

  const segment = (x0: number, y0: number, x1: number, y1: number) => {
    const flat = y0 === y1;
    const base = document.createElement('i');
    base.className = flat ? 'h' : 'v';
    base.style.cssText = flat
      ? `left:${Math.min(x0, x1)}px;top:${y0 - 1}px;width:${Math.abs(x1 - x0)}px`
      : `left:${x0 - 1}px;top:${y0}px;height:${y1 - y0}px`;
    const lit = document.createElement('b');
    if (flat && x1 < x0) lit.style.transformOrigin = 'right';
    base.append(lit);
    layer.append(base);
    segs.push({ lit, y0, y1, flat });
  };

  const corner = (x: number, y: number, d: string) => {
    const svg = document.createElementNS(NS, 'svg');
    svg.setAttribute('width', String(R + 2));
    svg.setAttribute('height', String(R + 2));
    svg.style.cssText = `left:${x}px;top:${y}px`;
    for (const c of ['base', 'on']) {
      const p = document.createElementNS(NS, 'path');
      p.setAttribute('d', d);
      p.setAttribute('class', c);
      svg.append(p);
    }
    layer.append(svg);
    corners.push({ el: svg, y: y + R / 2 });
  };

  const draw = () => {
    layer.replaceChildren();
    segs = []; corners = []; gates = [];
    if (!wide.matches) return;
    const pick = (k: string) => main.querySelector(`[data-line="${k}"]`)!;
    const start = at(pick('start')), turn = at(pick('turn')), rail = at(pick('rail')), end = at(pick('end'));
    const sx = Math.round(start.x), ty = Math.round(turn.y), rx = Math.round(rail.x);
    const ey = Math.round(end.y), ex = Math.round(end.x) - 16;

    segment(sx, start.bottom, sx, ty - R);
    corner(sx - R - 1, ty - R - 1, `M${R + 1} 1V1A${R} ${R} 0 0 1 1 ${R + 1}`);
    segment(sx - R, ty, rx + R, ty);
    corner(rx - 1, ty - 1, `M${R + 1} 1A${R} ${R} 0 0 0 1 ${R + 1}`);
    segment(rx, ty + R, rx, ey - R);
    corner(rx - 1, ey - R - 1, `M1 1A${R} ${R} 0 0 0 ${R + 1} ${R + 1}`);
    segment(rx + R, ey, ex, ey);
    gates = [...main.querySelectorAll('[data-gate]')].map((el) => ({ el, y: at(el).y }));
    scroll();
  };

  const scroll = () => {
    const front = innerHeight * 0.6 - main.getBoundingClientRect().top;
    for (const s of segs) {
      const p = s.flat ? Number(front >= s.y0) : Math.min(1, Math.max(0, (front - s.y0) / (s.y1 - s.y0)));
      s.lit.style.transform = s.flat ? `scaleX(${p})` : `scaleY(${p})`;
    }
    for (const c of corners) c.el.toggleAttribute('data-on', front >= c.y);
    for (const g of gates) g.el.toggleAttribute('data-on', front >= g.y);
  };

  let queued = false;
  const onScroll = () => {
    if (queued) return;
    queued = true;
    requestAnimationFrame(() => { queued = false; scroll(); });
  };
  addEventListener('scroll', onScroll, { passive: true });
  new ResizeObserver(draw).observe(main);
  document.fonts?.ready.then(draw);
}
