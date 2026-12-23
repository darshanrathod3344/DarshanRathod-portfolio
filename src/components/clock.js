import { $ } from '../utils.js';

/* ---------- clock (Rajkot time) ---------- */
const clock = () => {
  const d = new Date(), z = { timeZone: 'Asia/Kolkata' };
  $('[data-time]').textContent = d.toLocaleTimeString('en-US', { ...z, hour: 'numeric', minute: '2-digit' }).toLowerCase();
  $('[data-date]').textContent = d.toLocaleDateString('en-GB', { ...z, day: 'numeric', month: 'long', year: 'numeric' });
};
clock(); setInterval(clock, 10000);
