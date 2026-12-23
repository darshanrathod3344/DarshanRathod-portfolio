import { $ } from '../utils.js';

export const hdr = $('#hdr');
const menuBtn = $('#menuBtn');
export const menu = (on) => { hdr.classList.toggle('is-open', on); menuBtn.setAttribute('aria-expanded', on); menuBtn.textContent = on ? 'Close' : 'Menu'; };
menuBtn.onclick = () => menu(!hdr.classList.contains('is-open'));
addEventListener('keydown', (e) => { if (e.key === 'Escape' && hdr.classList.contains('is-open')) { menu(false); menuBtn.focus(); } });
