import { PAD } from '../data/site.js';
import { $, calm, esc, view } from '../utils.js';

const stack = $('.pad__stack');
$('.pad__rings').innerHTML = '<i></i>'.repeat(10);
const page = (i) => { const d = document.createElement('div'); d.className = 'pad__page'; d.innerHTML = `${esc(PAD[i])}<small>${i + 1}/${PAD.length}</small>`; return d; };
let pi = 0, cur = page(0); stack.append(cur);
if (!calm) setInterval(() => {
  if (document.hidden || !view.home) return;
  pi = (pi + 1) % PAD.length;
  const next = page(pi), old = cur; stack.prepend(next); cur = next;
  old.classList.add('flip'); setTimeout(() => old.remove(), 760);
}, 2600);
