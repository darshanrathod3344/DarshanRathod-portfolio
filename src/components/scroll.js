import { $$, calm, view } from '../utils.js';
import { hdr } from './header.js';
import { resetStory, story } from './story.js';

let queued = false;
export function onScroll() {
  queued = false; hdr.classList.toggle('is-stuck', scrollY > 30);
  if (view.home) return story();
  if (calm || innerWidth <= 960) return;
  const cards = $$('#roomView .pcard');
  cards.forEach((c, i) => {
    const nx = cards[i + 1]; if (!nx) return;
    const top = 78 + i * 12, p = Math.max(0, Math.min(1, 1 - (nx.getBoundingClientRect().top - top) / c.offsetHeight));
    c.style.transform = `scale(${1 - p * 0.05})`;
  });
}
addEventListener('scroll', () => { if (!queued) { queued = true; requestAnimationFrame(onScroll); } }, { passive: true });
addEventListener('resize', () => { resetStory(); onScroll(); });
