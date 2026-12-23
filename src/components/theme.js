import { $, calm, root } from '../utils.js';
import { unlock } from './achievements.js';

let head3d = null;
const setTheme = (t) => {
  root.dataset.theme = t; $('meta[name=theme-color]').content = t === 'dark' ? '#0a1719' : '#dfe7e3';
  try { localStorage.setItem('theme', t); } catch (e) {} if (head3d) head3d.theme(t);
};
export const toggle = () => { setTheme(root.dataset.theme === 'dark' ? 'light' : 'dark'); unlock('lights'); };

// The 3D figure loads after the page, so the text shows first.
export const figure = import('./headset.js')
  .then(({ createHeadset }) => { head3d = createHeadset($('#headset'), { theme: root.dataset.theme, reduced: calm, intro: true }); return head3d; })
  .catch(() => { $('#headset').hidden = true; $('.hero__fig').classList.add('no-gl'); });
