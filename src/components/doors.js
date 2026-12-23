import { ROOMS } from '../data/site.js';
import { $, $$, byId, calm, esc, projects, root, wait } from '../utils.js';

const OPEN = 70, CRACK = 7;            // degrees the leaf swings into the room
const section = $('.doors'), row = $('#doorsRow'), info = $('#doorInfo'), badge = $('#doorBadge');
const inRoom = (r) => projects.filter((p) => p.room === r.id);

row.insertAdjacentHTML('afterbegin', ROOMS.map((r) => `<a class="door" href="#/${r.id}" data-room="${r.id}" style="--c:${r.color}" aria-label="${esc(r.title)}, ${inRoom(r).length} projects">
    <span class="door__hole"><span class="door__leaf"><span class="lens"><b style="background-image:url(${byId(r.lens).image})"></b></span>
      <span class="plate">${esc(r.name)}</span><span class="handle"></span><span class="door__shade"></span></span></span></a>`).join(''));

// every leaf hangs on its own spring, so it settles like a real door
const doors = $$('.door', row).map((el) => {
  const leaf = $('.door__leaf', el);
  let at = 0, to = 0, v = 0, last = 0, on = false;
  const draw = () => { const a = Math.max(0, at); leaf.style.transform = a ? `rotateY(${a}deg)` : ''; el.style.setProperty('--o', (a / OPEN).toFixed(3)); };
  const tick = (now) => {
    let dt = Math.min(0.05, (now - last) / 1000); last = now;
    for (; dt > 0; dt -= 0.008) { const h = Math.min(dt, 0.008); v += ((to - at) * 120 - v * 14) * h; at += v * h; }
    if (Math.abs(to - at) < 0.02 && Math.abs(v) < 0.05) { at = to; v = 0; on = false; }
    draw(); if (on) requestAnimationFrame(tick);
  };
  const swing = (deg, now) => {
    to = deg;
    if (now || calm) { at = deg; v = 0; draw(); } else if (!on) { on = true; last = performance.now(); requestAnimationFrame(tick); }
  };
  return { el, id: el.dataset.room, swing };
});
export const doorOf = (id) => doors.find((d) => d.id === id);

/* hover: the door cracks open, the others step back and its projects are listed on the wall */
const wide = matchMedia('(min-width:961px)'), mouse = matchMedia('(hover:hover) and (pointer:fine)');
let active = -1, walking = false, turn = 0, px = -1, py = -1, rest = null;

function describe(i) {
  const my = ++turn, r = ROOMS[i];
  const place = () => {
    if (my !== turn) return;
    info.innerHTML = `<h3>${esc(r.title)}</h3><p>${esc(r.lead)}</p><ul>${inRoom(r).map((p) => `<li>${esc(p.title)}</li>`).join('')}</ul>`;
    const a = doors[i < 2 ? i + 1 : i - 2].el, b = doors[i < 2 ? i + 2 : i - 1].el;
    const left = a.offsetLeft, right = b.offsetLeft + b.offsetWidth, w = Math.min(right - left, 380);
    info.style.width = `${w}px`; info.style.left = `${left + (right - left - w) / 2}px`;
    info.style.top = `${(a.offsetHeight - info.offsetHeight) / 2}px`;
    info.classList.add('on');
  };
  if (info.classList.contains('on')) { info.classList.remove('on'); setTimeout(place, 130); } else place();
}
function hover(i) {
  if (walking) i = -1;
  if (i === active) return;
  active = i;
  doors.forEach((d, k) => { d.el.classList.toggle('on', k === i); if (!walking) d.swing(k === i ? CRACK : 0); });
  const talk = i >= 0 && wide.matches;
  section.classList.toggle('is-focus', talk);
  if (talk) describe(i); else { turn++; info.classList.remove('on'); }
}
const under = (el) => doors.findIndex((d) => d.el === el?.closest?.('.door'));
const follow = (el) => {
  const i = under(el); hover(i); badge.classList.toggle('on', i >= 0 && !walking);
  if (i >= 0) badge.style.transform = `translate(${px}px,${py}px) translate(-50%,-50%)`;
};
if (mouse.matches) {
  addEventListener('pointermove', (e) => {
    px = e.clientX; py = e.clientY;
    if (rest && Math.hypot(px - rest[0], py - rest[1]) < 8) return;
    rest = null; follow(e.target);
  }, { passive: true });
  addEventListener('scroll', () => { if (px >= 0 && !rest) follow(document.elementFromPoint(px, py)); }, { passive: true });
  root.addEventListener('pointerleave', () => { px = -1; follow(null); });
}
doors.forEach((d, i) => {
  d.el.addEventListener('focus', () => { if (d.el.matches(':focus-visible')) hover(i); });
  d.el.addEventListener('blur', () => { if (active === i && (px < 0 || under(document.elementFromPoint(px, py)) !== i)) hover(-1); });
});

/* walking: the whole wall grows around the gap beside the open leaf until the room's light fills the screen */
const stop = (e) => e.preventDefault();
const stopKeys = (e) => { if (['ArrowDown', 'ArrowUp', 'PageDown', 'PageUp', ' ', 'Home', 'End'].includes(e.key)) e.preventDefault(); };
function hold(on) {
  const f = on ? addEventListener : removeEventListener;
  f('wheel', stop, { passive: false }); f('touchmove', stop, { passive: false }); f('keydown', stopKeys);
}
function camera(d) {
  const s = section.getBoundingClientRect(), hole = $('.door__hole', d.el).getBoundingClientRect(), leaf = $('.door__leaf', d.el).getBoundingClientRect();
  const W = root.clientWidth, H = innerHeight, left = Math.min(Math.max(leaf.right, hole.left), hole.right - 10), gap = hole.right - left;
  const x = left + gap / 2, y = hole.top + hole.height / 2, end = Math.max(W / gap, H / hole.height) * 1.15;
  const clamp = (v, lo, hi) => Math.max(lo, Math.min(hi, v));
  section.style.transformOrigin = `${x - s.left}px ${y - s.top}px`;
  return (e) => {
    const k = Math.exp(Math.log(end) * e), f = Math.min(1, e * 1.6);
    // drift towards the gap, but never so far that the edge of the wall shows
    const tx = clamp((W / 2 - x) * f, -(s.right - x) * k + W - x, (x - s.left) * k - x);
    const ty = clamp((H / 2 - y) * f, Math.min(H, s.bottom) - y - (s.bottom - y) * k, Math.max(0, s.top) - y + (y - s.top) * k);
    section.style.transform = `translate(${tx}px,${ty}px) scale(${k})`;
  };
}
const run = (ms, draw) => new Promise((done) => {
  const t0 = performance.now();
  const step = (now) => { const p = Math.min(1, Math.max(0, (now - t0) / ms)); if (draw(p) === false || p === 1) done(); else requestAnimationFrame(step); };
  requestAnimationFrame(step);
});
// wait until the page draws smoothly again (it was hidden while the room was open)
const steady = () => { let good = 0, last = performance.now(); return run(900, () => { const now = performance.now(); good = now - last < 34 ? good + 1 : 0; last = now; return good < 4; }); };
const start = () => { walking = true; hover(-1); badge.classList.remove('on'); hold(true); };
const finish = () => { section.style.transform = section.style.transformOrigin = ''; section.classList.remove('is-walk'); root.classList.remove('walking'); hold(false); walking = false; };

// scroll so that a door stands in front of the visitor
const facing = (d) => { const b = d.el.getBoundingClientRect(); return b.top > 40 && b.top + b.height * 0.7 < innerHeight; };
export function face(d, smooth) {
  if (facing(d)) return Promise.resolve();
  const b = d.el.getBoundingClientRect(), top = Math.max(0, Math.round(scrollY + b.top - Math.max(84, (innerHeight - b.height) / 2)));
  scrollTo({ top, behavior: smooth ? 'smooth' : 'instant' });
  return smooth ? run(1500, () => Math.abs(scrollY - top) > 3) : Promise.resolve();
}

export async function walkIn(d) {
  start();
  doors.forEach((o) => { if (o !== d) o.swing(0); });
  d.el.classList.add('press'); await wait(170);
  d.swing(OPEN); await wait(210);
  d.el.classList.remove('press'); await wait(380);
  section.classList.add('is-walk'); root.classList.add('walking');
  const cam = camera(d);
  await run(1400, (p) => { const e = p < 0.5 ? 4 * p ** 3 : 1 - (2 - 2 * p) ** 3 / 2; cam(e); return e < 0.985; });
}
export function arrived(d) { d.swing(0, true); finish(); }

// the way back: start inside the doorway, step out, then the door falls shut
export async function stand(d) {
  start(); d.swing(OPEN, true);
  section.classList.add('is-walk'); root.classList.add('walking');
  await steady();                       // painted at normal size first, then only scaled
  const cam = camera(d); cam(1);
  await steady();
  return async () => {
    await run(1300, (p) => cam((1 - p) ** 3));
    rest = [px, py];                    // no hover until the mouse moves, so the door is seen closing
    finish(); d.swing(0); d.el.focus({ preventScroll: true });
  };
}
