import { SKILLS } from '../data/site.js';
import { $, $$, byId, calm, esc } from '../utils.js';

const proj = $('#projModal');
let from = null;     // the project's screen in the room; the popup grows out of it and goes back into it

const atScreen = () => {
  const a = from.getBoundingClientRect(), b = proj.getBoundingClientRect();
  return `translate(${a.left + a.width / 2 - b.left - b.width / 2}px,${a.top + a.height / 2 - b.top - b.height / 2}px) scale(${(a.width / b.width).toFixed(3)})`;
};
function shut(d) {
  if (d !== proj || calm || !from) return d.close();
  if (d.classList.contains('is-closing')) return;
  const to = atScreen(); d.classList.add('is-closing');
  const a = d.animate([{ transform: 'none', opacity: 1 }, { opacity: 1, offset: 0.55 }, { transform: to, opacity: 0 }], { duration: 340, easing: 'cubic-bezier(.5,0,.8,.4)', fill: 'forwards' });
  a.onfinish = () => { d.close(); d.classList.remove('is-closing'); a.cancel(); };
}

export const openDlg = (d) => { d.showModal(); document.body.style.overflow = 'hidden'; };
$$('dialog').forEach((d) => {
  d.addEventListener('click', (e) => { if (e.target === d || e.target.closest('[data-close]')) shut(d); });
  d.addEventListener('cancel', (e) => { if (d === proj && !calm) { e.preventDefault(); shut(d); } });
  d.addEventListener('close', () => { document.body.style.overflow = ''; $$('video', d).forEach((v) => { v.pause(); if (d === proj) { v.removeAttribute('src'); v.load(); } }); if (d === proj) d.innerHTML = ''; });
});

// no "Save video as" on project media; this only discourages saving, the files stay public
document.addEventListener('contextmenu', (e) => { if (e.target.closest('.pm__media, .dev__scr')) e.preventDefault(); });

// project details popup
$('#roomView').addEventListener('click', (e) => {
  const b = e.target.closest('[data-project]'); if (!b) return;
  const p = byId(b.dataset.project), d = proj;
  d.innerHTML = `<button class="x" data-close aria-label="Close">✕</button><div class="pm__media">${p.video ? `<video controls controlslist="nodownload noremoteplayback" disablepictureinpicture autoplay playsinline preload="metadata" poster="${p.image}" src="${p.video}"></video>` : `<img src="${p.image}" alt="${esc(p.title)}">`}</div>
    <div class="pm__txt"><p class="pcard__cat">${esc(p.category)}</p><h2 id="projTitle">${esc(p.title)}</h2><p>${esc(p.full)}</p>${p.link ? `<a class="btn btn--main pm__link" href="${p.link.url}" target="_blank" rel="noopener">${esc(p.link.label)} <i class="arr" aria-hidden="true">→</i></a>` : ''}<h3>What I did</h3><ul class="pm__list">${p.highlights.map((h) => `<li>${esc(h)}</li>`).join('')}</ul></div>`;
  from = $('.dev__scr', b.closest('.pcard'));
  openDlg(d); d.scrollTop = 0;
  if (!calm) d.animate([{ transform: atScreen(), opacity: 0 }, { opacity: 1, offset: 0.3 }, { transform: 'none', opacity: 1 }], { duration: 620, easing: 'cubic-bezier(.2,.9,.25,1)' });
});

// skill card
$('#scardList').innerHTML = SKILLS.map(([n, v]) => `<li>${esc(n)}<i style="--v:${v}%"></i><b>${v}</b></li>`).join('');
$('#cardBtn').onclick = () => openDlg($('#cardModal'));
const sc = $('#scard');
sc.addEventListener('pointermove', (e) => {
  if (calm) return;
  const r = sc.getBoundingClientRect(), x = (e.clientX - r.left) / r.width, y = (e.clientY - r.top) / r.height;
  sc.style.cssText = `--ry:${(x - 0.5) * 26}deg;--rx:${(0.5 - y) * 20}deg;--fx:${100 - x * 100}%;--fy:${100 - y * 100}%`;
});
sc.addEventListener('pointerleave', () => { sc.style.cssText = ''; });
