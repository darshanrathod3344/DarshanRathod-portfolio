import { $$, calm, view } from '../utils.js';
import { hdr } from './header.js';
import { resetStory, story } from './story.js';

let queued = false;

// Phones and tablets: a card can be taller than the screen, so it sticks only
// once its end has been read. Equal heights keep a covered card from showing below.
export function layoutCards() {
  const cards = $$('#roomView .pcard'), list = cards[0]?.parentElement;
  if (!list) return;
  list.style.setProperty('--card-h', '0px');
  if (innerWidth > 960) return;
  const h = Math.max(...cards.map((c) => c.offsetHeight)), screen = document.documentElement.clientHeight;
  list.style.setProperty('--card-h', `${h}px`);
  cards.forEach((c, i) => c.style.setProperty('--stick', `${Math.min(78, screen - h - 76) + i * 12}px`));
}

export function onScroll() {
  queued = false; hdr.classList.toggle('is-stuck', scrollY > 30);
  if (view.home) return story();
  if (calm) return;
  const cards = $$('#roomView .pcard');
  cards.forEach((c, i) => {
    const nx = cards[i + 1]; if (!nx) return;
    const top = parseFloat(getComputedStyle(c).top), p = Math.max(0, Math.min(1, 1 - (nx.getBoundingClientRect().top - top) / c.offsetHeight));
    c.style.transform = `scale(${1 - p * 0.05})`;
  });
}
addEventListener('scroll', () => { if (!queued) { queued = true; requestAnimationFrame(onScroll); } }, { passive: true });
addEventListener('resize', () => { resetStory(); layoutCards(); onScroll(); });
document.fonts.ready.then(layoutCards);
