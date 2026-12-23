import { $, calm } from '../utils.js';

/* ---------- loader: two eye views line up into one ---------- */
const loader = $('#loader');
let seen = false; try { seen = sessionStorage.getItem('seen'); } catch (e) {}
if (calm || seen) loader.remove();
else {
  const t0 = performance.now(), D = 1500;
  const tick = (now) => {
    const p = Math.min(1, Math.max(0, now - t0) / D), e = 1 - Math.pow(1 - p, 3);
    $('#loaderCount').textContent = Math.round(e * 100);
    loader.style.setProperty('--gap', 1 - e);
    if (p < 1) requestAnimationFrame(tick);
    else { loader.classList.add('done'); setTimeout(() => loader.remove(), 1000); try { sessionStorage.setItem('seen', 1); } catch (e) {} }
  };
  requestAnimationFrame(tick);
}
