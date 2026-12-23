import { ROOMS } from '../data/site.js';
import { $, $$, calm, esc, projects, view, wait } from '../utils.js';
import { visited } from './achievements.js';
import { menu } from './header.js';
import { layoutCards, onScroll } from './scroll.js';

const home = $('#homeView'), roomEl = $('#roomView'), wipe = $('#wipe'), back = $('#back'), doors = $('.doors');
let homeY = 0, busy = false;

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
  const r = ROOMS.find((x) => x.id === id);
  if (r) { if (view.home) homeY = scrollY; renderRoom(r); } else { $$('video', roomEl).forEach((v) => clipWatch.unobserve(v)); roomEl.innerHTML = ''; }
  view.home = !r; home.hidden = !!r; roomEl.hidden = !r; back.hidden = !r;
  layoutCards();
  document.title = r ? `${r.title} | Darshan Rathod` : 'Darshan Rathod | Unity 3D & VR Developer';
  $$('#nav a').forEach((a) => (r && a.hash === `#/${id}` ? a.setAttribute('aria-current', 'page') : a.removeAttribute('aria-current')));
}
const jump = (y) => scrollTo({ top: y, behavior: 'instant' });

async function route(viaDoor) {
  if (busy) return;
  const h = location.hash, id = h.startsWith('#/') ? h.slice(2) : '', isRoom = ROOMS.some((r) => r.id === id);
  menu(false);
  if (!isRoom && view.home) { onScroll(); return; }     // normal in-page anchor
  busy = true;
  if (viaDoor && !calm) {
    const b = $('.door__hole', viaDoor).getBoundingClientRect(), s = doors.getBoundingClientRect();
    doors.style.transformOrigin = `${b.left - s.left + b.width / 2}px ${b.top - s.top + b.height * 0.52}px`;
    viaDoor.classList.add('is-open'); doors.classList.add('is-zoom'); void doors.offsetWidth;
    doors.style.transform = `scale(${Math.max(innerWidth / b.width, innerHeight / b.height) * 1.1})`;
    await wait(850);
  }
  wipe.classList.add('on'); await wait(380);
  show(isRoom ? id : '');
  if (viaDoor) { viaDoor.classList.remove('is-open'); doors.classList.remove('is-zoom'); doors.style.transform = ''; }
  if (isRoom) { jump(0); $('#main').focus({ preventScroll: true }); }
  else { const t = h.length > 1 && !h.startsWith('#/') && document.getElementById(h.slice(1)); if (t) t.scrollIntoView({ behavior: 'instant' }); else jump(homeY); }
  onScroll(); await wait(60); wipe.classList.remove('on'); busy = false;
  if (isRoom) visited(id, ROOMS.length);

  const now = location.hash; if (now !== h) route();   // changed while animating
}
let doorClicked = null;
$('#doorsRow').addEventListener('click', (e) => { const d = e.target.closest('.door'); if (d && !e.ctrlKey && !e.metaKey && !e.shiftKey) doorClicked = d; });
addEventListener('hashchange', () => { const d = doorClicked; doorClicked = null; route(d); });
