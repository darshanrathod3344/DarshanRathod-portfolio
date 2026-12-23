// Small game-style achievements. Each one is shown once and remembered in this browser.
import { ACHIEVEMENTS } from '../data/site.js';
import { esc } from '../utils.js';

const KEY = 'achievements';
let got = []; try { got = JSON.parse(localStorage.getItem(KEY)) || []; } catch { got = []; }
if (!Array.isArray(got)) got = [];

const box = document.createElement('div');
box.className = 'toast'; box.setAttribute('role', 'status'); box.setAttribute('popover', 'manual');
document.body.append(box);
const queue = []; let busy = false;

function next() {
  const a = queue.shift(); if (!a) { busy = false; return; }
  busy = true;
  const all = ACHIEVEMENTS.length;
  box.innerHTML = `<span class="toast__cup"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 3h10v2h4v3a5 5 0 0 1-4.6 5A5 5 0 0 1 13 15.9V18h3v3H8v-3h3v-2.1A5 5 0 0 1 7.600 13 5 5 0 0 1 3 8V5h4zm0 4H5v1a3 3 0 0 0 2 2.800zm10 0v3.800A3 3 0 0 0 19 8V7z"/></svg></span>
    <span class="toast__txt"><b>${esc(a.name)}</b><span>${esc(a.how)}</span><i><em style="--from:${(a.n - 1) / all};--to:${a.n / all}"></em></i></span><span class="toast__n">${a.n}/${all}</span>`;
  // a popover sits above open dialogs too
  try { box.hidePopover(); } catch { /* not open */ }
  try { box.showPopover(); } catch { /* old browser: it still shows as a fixed box */ }
  box.classList.remove('on'); void box.offsetWidth; box.classList.add('on');
  setTimeout(() => { box.classList.remove('on'); setTimeout(() => { try { box.hidePopover(); } catch { /* closed */ } next(); }, 450); }, 3200);
}

export function unlock(id) {
  const a = ACHIEVEMENTS.find((x) => x.id === id);
  if (!a || got.includes(id)) return;
  got.push(id); try { localStorage.setItem(KEY, JSON.stringify(got)); } catch { /* private mode */ }
  queue.push({ ...a, n: got.filter((g) => ACHIEVEMENTS.some((x) => x.id === g)).length });
  if (!busy) next();
}

// remembers which rooms were opened
export function visited(room, total) {
  let v = []; try { v = JSON.parse(localStorage.getItem('rooms')) || []; } catch { v = []; }
  if (!v.includes(room)) v.push(room);
  try { localStorage.setItem('rooms', JSON.stringify(v)); } catch { /* private mode */ }
  unlock('door'); if (v.length >= total) unlock('doors');
}
