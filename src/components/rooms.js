import { ROOMS } from '../data/site.js';
import { $, $$, calm, esc, projects, view, wait } from '../utils.js';
import { visited } from './achievements.js';
import { arrived, doorOf, face, stand, walkIn } from './doors.js';
import { menu } from './header.js';
import { layoutCards, onScroll } from './scroll.js';

const home = $('#homeView'), roomEl = $('#roomView'), wipe = $('#wipe'), back = $('#back');
let homeY = 0, here = '', busy = false;

const device = (p) => `<div class="dev dev--${p.frame}"${p.id === 'make-your-planet' ? ' style="--ar:576/720"' : ''}><div class="dev__body"><div class="dev__scr">
  <img src="${p.image}" alt="${esc(p.title)}" loading="lazy">${p.clip && !calm ? `<video muted loop playsinline preload="none" src="${p.clip}" poster="${p.image}" aria-hidden="true" tabindex="-1"></video>` : ''}</div></div></div>`;

const clipWatch = new IntersectionObserver((es) => es.forEach((e) => {
  if (e.isIntersecting) e.target.play().catch(() => {}); else e.target.pause();
}), { threshold: 0.35 });

// screens switch on when they come into view
const powerOn = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { e.target.classList.add('lit'); powerOn.unobserve(e.target); } }), { threshold: 0.45 });

function renderRoom(r) {
  const list = projects.filter((p) => p.room === r.id);
  roomEl.innerHTML = `<div class="room"><h1>${esc(r.title)}</h1><p class="room__lead">${esc(r.lead)}</p><div class="room__list">` +
    list.map((p, i) => `<article class="pcard" style="--i:${i}"><div class="pcard__txt"><p class="pcard__cat">${esc(p.category)}</p><h2>${esc(p.title)}</h2><p>${esc(p.short)}</p>
      <ul class="tags">${p.tags.map((t) => `<li>${esc(t)}</li>`).join('')}</ul>
      <button class="btn btn--main" data-project="${p.id}">${p.video ? 'Watch and read more' : 'Read more'} <i class="arr">→</i></button>${p.video ? '' : '<p class="pcard__note">Image shown is cover art.</p>'}</div>${device(p)}</article>`).join('') + '</div></div>';
  $$('video', roomEl).forEach((v) => clipWatch.observe(v));
  $$('.dev', roomEl).forEach((d) => (calm ? d.classList.add('lit') : powerOn.observe(d)));
}

export function show(id) {
  here = id;
  const r = ROOMS.find((x) => x.id === id);
  if (r) { if (view.home) homeY = scrollY; renderRoom(r); } else { $$('video', roomEl).forEach((v) => clipWatch.unobserve(v)); roomEl.innerHTML = ''; }
  view.home = !r; home.hidden = !!r; roomEl.hidden = !r; back.hidden = !r;
  layoutCards();
  document.title = r ? `${r.title} | Darshan Rathod` : 'Darshan Rathod | Unity 3D & VR Developer';
  $$('#nav a').forEach((a) => (r && a.hash === `#/${id}` ? a.setAttribute('aria-current', 'page') : a.removeAttribute('aria-current')));
}
const jump = (y) => scrollTo({ top: y, behavior: 'instant' });

const veil = async (cls, on, ms) => { wipe.className = `wipe ${cls}`; void wipe.offsetWidth; wipe.classList.toggle('on', on); await wait(ms); };

async function route() {
  if (busy) return;
  const h = location.hash, id = h.startsWith('#/') ? h.slice(2) : '', isRoom = ROOMS.some((r) => r.id === id);
  menu(false);
  if (!isRoom && view.home) { onScroll(); return; }     // normal in-page anchor
  busy = true;
  const door = calm ? null : doorOf(isRoom ? id : here);
  if (isRoom) {
    if (view.home && door) {                            // walk up to the door and through it
      await face(door, true); await walkIn(door);
      await veil('now', true, 0); show(id); arrived(door);
    } else { await veil('', true, 400); show(id); }
    jump(0); $('#main').focus({ preventScroll: true });
    onScroll(); await wait(60); await veil('slow on', false, 500);
  } else {
    await veil('', true, 460);
    show('');
    const target = h.length > 1 && h !== '#work' && document.getElementById(h.slice(1));
    let stepOut = null;
    if (target) target.scrollIntoView({ behavior: 'instant' });
    else { jump(homeY); if (door) { face(door); stepOut = await stand(door); } else $('.doors').scrollIntoView({ behavior: 'instant' }); }
    onScroll(); if (!stepOut) await wait(120); veil('on', false, 0);
    if (stepOut) await stepOut();
  }
  here = isRoom ? id : ''; busy = false;
  if (isRoom) visited(id, ROOMS.length);

  const now = location.hash; if (now !== h) route();   // changed while animating
}
// the browser must not move the page by itself on the way back
document.addEventListener('click', (e) => { if (e.target.closest?.('a[href^="#/"]')) history.scrollRestoration = 'manual'; }, true);
addEventListener('hashchange', route);
