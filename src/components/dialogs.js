import { SKILLS } from '../data/site.js';
import { $, $$, byId, calm, esc } from '../utils.js';

export const openDlg = (d) => { d.showModal(); document.body.style.overflow = 'hidden'; };
$$('dialog').forEach((d) => {
  d.addEventListener('click', (e) => { if (e.target === d || e.target.closest('[data-close]')) d.close(); });
  d.addEventListener('close', () => { document.body.style.overflow = ''; $$('video', d).forEach((v) => v.pause()); if (d.id === 'projModal') d.innerHTML = ''; });
});

// project details popup
$('#roomView').addEventListener('click', (e) => {
  const b = e.target.closest('[data-project]'); if (!b) return;
  const p = byId(b.dataset.project), d = $('#projModal');
  d.innerHTML = `<button class="x" data-close aria-label="Close">✕</button><div class="pm__media">${p.video ? `<video controls autoplay playsinline preload="metadata" poster="${p.image}" src="${p.video}"></video>` : `<img src="${p.image}" alt="${esc(p.title)}">`}</div>
    <div class="pm__txt"><p class="pcard__cat">${esc(p.category)}</p><h2 id="projTitle">${esc(p.title)}</h2><p>${esc(p.full)}</p><h3>What I did</h3><ul class="pm__list">${p.highlights.map((h) => `<li>${esc(h)}</li>`).join('')}</ul></div>`;
  openDlg(d); d.scrollTop = 0;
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
