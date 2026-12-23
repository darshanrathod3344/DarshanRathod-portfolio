// Skill blocks with real physics: they fall in, can be picked up and thrown, and gravity can be switched off
import { BLOCKS } from '../data/site.js';
import { $, calm, esc } from '../utils.js';
import { unlock } from './achievements.js';

const box = $('#blocks'), btn = $('#gravityBtn'), STEP = 1000 / 60;
let M, engine, items = [], walls = [], raf = 0, seen = false, last = 0, acc = 0, width = 0, floating = false, grab = null, age = 0;

function build() {
  const { Bodies, Composite, Engine } = M;
  cancelAnimationFrame(raf); raf = 0; grab = null; age = 0; acc = 0;
  engine = Engine.create({ enableSleeping: true }); engine.gravity.y = floating ? 0 : 1.15;
  box.innerHTML = BLOCKS.map(([t, c]) => (t ? `<span class="block" style="--c:${c}">${esc(t)}</span>` : '<span class="block block--coin"></span>')).join('');
  width = box.clientWidth; const h = box.clientHeight, T = 400, still = { isStatic: true, friction: 0.7 };
  walls = [Bodies.rectangle(width / 2, h + T / 2, width + T * 2, T, still), Bodies.rectangle(-T / 2, h / 2, T, 6000, still), Bodies.rectangle(width + T / 2, h / 2, T, 6000, still)];
  items = [...box.children].map((el, i) => {
    const w = el.offsetWidth, eh = el.offsetHeight, coin = el.classList.contains('block--coin');
    const x = w / 2 + 8 + ((i * 0.381966 * 1.7 + 0.13) % 1) * Math.max(1, width - w - 16), y = -40 - i * 46;
    const opt = { restitution: coin ? 0.62 : 0.34, friction: 0.35, frictionAir: 0.012, density: 0.0016, angle: Math.sin(i * 5.3) * 0.5 };
    const b = coin ? Bodies.circle(x, y, w / 2, opt) : Bodies.rectangle(x, y, w, eh, { ...opt, chamfer: { radius: 12 } });
    return { el, b, w, h: eh };
  });
  Composite.add(engine.world, [...walls, ...items.map((o) => o.b)]);
  draw();
}

function draw() { for (const { el, b, w, h } of items) el.style.transform = `translate(${(b.position.x - w / 2).toFixed(2)}px,${(b.position.y - h / 2).toFixed(2)}px) rotate(${b.angle.toFixed(4)}rad)`; }

function tick() {
  M.Engine.update(engine, STEP); age += STEP;
  // a lid keeps thrown blocks in reach, after everything has fallen in
  if (age > 2600 && walls.length === 3) { const lid = M.Bodies.rectangle(width / 2, -120 - 200, width + 800, 400, { isStatic: true }); walls.push(lid); M.Composite.add(engine.world, lid); }
  for (const { b, w } of items) {
    if (b.speed > 38) M.Body.setSpeed(b, 38);
    if (age > 2600 && (b.position.y > box.clientHeight + 60 || b.position.y < -600 || b.position.x < -w || b.position.x > width + w)) { M.Body.setPosition(b, { x: width / 2, y: 0 }); M.Body.setSpeed(b, 0); }
  }
}
function loop(now) {
  raf = requestAnimationFrame(loop);
  acc = Math.min(acc + now - last, STEP * 3); last = now;
  while (acc >= STEP - 0.01) { tick(); acc -= STEP; }
  draw();
}
const run = () => { if (!raf && engine && seen) { last = performance.now(); raf = requestAnimationFrame(loop); } };
const wake = () => items.forEach(({ b }) => M.Sleeping.set(b, false));

function gravity(on) {
  floating = !on; if (!engine) return;
  engine.gravity.y = on ? 1.15 : 0; wake();
  items.forEach(({ b }, i) => {
    b.frictionAir = on ? 0.012 : 0.004; b.restitution = on ? 0.34 : 0.85;
    if (!on) { M.Body.setVelocity(b, { x: Math.sin(i * 7.1) * 2.6, y: -1.6 - (i % 5) * 0.75 }); M.Body.setAngularVelocity(b, Math.sin(i * 3.7) * 0.035); }
  });
  btn.textContent = on ? 'Turn gravity off' : 'Turn gravity on';
  if (!on) unlock('gravity');
}

const at = (e) => { const r = box.getBoundingClientRect(); return { x: e.clientX - r.left, y: e.clientY - r.top }; };
box.addEventListener('pointerdown', (e) => {
  const it = items.find((o) => o.el === e.target); if (!it) return;
  const p = at(e); wake();
  const s = Math.sin(-it.b.angle), c = Math.cos(-it.b.angle), dx = p.x - it.b.position.x, dy = p.y - it.b.position.y;
  // pointB must be in the body's current rotation, matter turns it with the body
  grab = { it, id: e.pointerId, joint: M.Constraint.create({ pointA: p, bodyB: it.b, pointB: { x: dx, y: dy }, length: 0, stiffness: 0.16, damping: 0.12 }), local: [dx * c - dy * s, dx * s + dy * c] };
  M.Composite.add(engine.world, grab.joint); it.el.classList.add('held'); it.el.setPointerCapture(e.pointerId);
});
box.addEventListener('pointermove', (e) => { if (grab && e.pointerId === grab.id) { grab.joint.pointA = at(e); M.Sleeping.set(grab.it.b, false); } });
const drop = (e) => {
  if (!grab || e.pointerId !== grab.id) return;
  M.Composite.remove(engine.world, grab.joint); grab.it.el.classList.remove('held');
  const { b } = grab.it; if (b.speed > 9) unlock('throw');
  // on touch a tap gives the block a hop, because dragging up and down scrolls the page
  if (e.pointerType === 'touch' && e.type === 'pointerup' && b.speed < 3) M.Body.setVelocity(b, { x: (b.position.x < width / 2 ? 1 : -1) * 4, y: -15 });
  grab = null;
};
box.addEventListener('pointerup', drop); box.addEventListener('pointercancel', drop);
btn.addEventListener('click', () => gravity(floating));

if (matchMedia('(pointer: coarse)').matches) $('.kit__hint span').textContent = 'Tap one to make it jump.';
if (calm) $('.kit__play').hidden = true;
else {
  // the physics code loads only when this part of the page is near
  const near = new IntersectionObserver(async ([e]) => {
    if (!e.isIntersecting) return; near.disconnect();
    const mod = await import('matter-js'); M = mod.default || mod; await document.fonts.ready;
    const inView = new IntersectionObserver(([v]) => {
      seen = v.isIntersecting;
      if (seen) { if (!engine) build(); run(); } else { cancelAnimationFrame(raf); raf = 0; }
    }, { threshold: 0.12 });
    inView.observe(box);
    addEventListener('resize', () => { if (engine && box.clientWidth && Math.abs(box.clientWidth - width) > 2) { build(); run(); } });
  }, { rootMargin: '700px' });
  near.observe(box);
}
