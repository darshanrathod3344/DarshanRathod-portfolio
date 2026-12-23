// The pull cable that switches light and dark
import { $, $$, calm, root } from '../utils.js';
import { toggle } from './theme.js';

const N = 14, knob = $('#knob'), paths = $$('#cable path');
let ax, seg, pts, grab = null, moved = 0, idle = 0, raf = 0, startY = 0, startX = 0;
const layout = () => {
  const small = innerWidth <= 1180, len = small ? 92 : Math.min(300, innerHeight * 0.32);
  ax = innerWidth - (small ? 34 : Math.max(34, parseFloat(getComputedStyle($('.hdr__in')).paddingRight) * 0.62)) - (innerWidth - root.clientWidth);
  seg = len / (N - 1); pts = Array.from({ length: N }, (_, i) => ({ x: ax, y: i * seg - 4, px: ax, py: i * seg - 4 })); wake();
};
const step = () => {
  let move = 0;
  for (let i = 1; i < N; i++) { const p = pts[i], vx = (p.x - p.px) * 0.96, vy = (p.y - p.py) * 0.96; p.px = p.x; p.py = p.y; p.x += vx; p.y += vy + 0.55; move += Math.abs(vx) + Math.abs(vy); }
  if (grab) { const l = pts[N - 1]; l.x = grab.x; l.y = grab.y; }
  for (let k = 0; k < 16; k++) for (let i = 0; i < N - 1; i++) {
    const a = pts[i], b = pts[i + 1], dx = b.x - a.x, dy = b.y - a.y, d = Math.hypot(dx, dy) || 1, f = (d - seg) / d / 2;
    const la = i === 0, lb = grab && i + 1 === N - 1;
    if (!la) { a.x += dx * f * (lb ? 2 : 1); a.y += dy * f * (lb ? 2 : 1); }
    if (!lb) { b.x -= dx * f * (la ? 2 : 1); b.y -= dy * f * (la ? 2 : 1); }
  }
  let d = `M${pts[0].x} ${pts[0].y}`;
  for (let i = 1; i < N - 1; i++) d += `Q${pts[i].x} ${pts[i].y} ${(pts[i].x + pts[i + 1].x) / 2} ${(pts[i].y + pts[i + 1].y) / 2}`;
  const e = pts[N - 1], q = pts[N - 3]; d += `L${e.x} ${e.y}`; paths.forEach((p) => p.setAttribute('d', d));
  knob.style.transform = `translate(${e.x}px,${e.y}px) rotate(${Math.atan2(q.x - e.x, e.y - q.y)}rad)`;
  return move;
};
const loop = () => { const m = step(); idle = m < 0.35 && !grab ? idle + 1 : 0; raf = idle > 50 ? 0 : requestAnimationFrame(loop); };
const wake = () => { idle = 0; if (!raf) raf = requestAnimationFrame(loop); };
knob.addEventListener('pointerdown', (e) => { knob.setPointerCapture(e.pointerId); startX = e.clientX; startY = e.clientY; const l = pts[N - 1]; grab = { x: l.x, y: l.y, ox: l.x - e.clientX, oy: l.y - e.clientY }; moved = 0; wake(); });
knob.addEventListener('pointermove', (e) => {
  if (!grab) return; moved = Math.max(moved, Math.hypot(e.clientX - startX, e.clientY - startY));
  // the cable stretches a little, then resists
  const x = e.clientX + grab.ox - ax, y = e.clientY + grab.oy, d = Math.hypot(x, y) || 1, L = seg * (N - 1) + 90, k = d > L ? L / d : 1;
  grab.x = ax + x * k; grab.y = y * k;
});
const drop = () => { if (!grab) return; grab = null; if (moved > 24) toggle(); wake(); };
knob.addEventListener('pointerup', drop); knob.addEventListener('pointercancel', () => { grab = null; wake(); });
knob.addEventListener('click', () => { if (moved > 24) { moved = 0; return; } moved = 0; toggle(); if (!calm) { pts[N - 1].py -= 16; pts[N - 1].px += 9; } wake(); });
let ly = scrollY; addEventListener('scroll', () => { if (calm) return; const v = Math.max(-14, Math.min(14, scrollY - ly)); ly = scrollY; pts[N - 1].px += v * 0.12; wake(); }, { passive: true });
addEventListener('resize', layout); layout(); if (calm) for (let i = 0; i < 80; i++) step();
