// Scene / Play switch for the 3D figure, like the play button in a game editor
import { $, calm } from '../utils.js';
import { unlock } from './achievements.js';
import { figure } from './theme.js';

const fig = $('.hero__fig'), btn = $('#playBtn');
let playing = calm;
const paint = () => {
  fig.classList.toggle('is-scene', !playing);
  btn.innerHTML = playing ? '<i class="ico ico--mesh"></i>Scene view' : '<i class="ico ico--play"></i>Press play';
};
paint();

figure.then((f) => {
  if (!f) { btn.hidden = true; fig.classList.remove('is-scene'); return; }
  const set = (on) => { playing = on; f.play(on); paint(); };
  btn.addEventListener('click', () => { touched = true; set(!playing); if (!playing) unlock('scene'); });
  let touched = false;
  if (calm) return;
  // on arrival the figure starts as a scene and presses play by itself, once the loader is gone
  const go = () => setTimeout(() => { if (!touched) set(true); }, 900);
  const wait = () => { const l = $('#loader'); if (l && !l.classList.contains('done')) setTimeout(wait, 120); else go(); };
  wait();
});
