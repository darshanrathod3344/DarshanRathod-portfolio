import { STORY } from '../data/site.js';
import { $, calm, esc } from '../utils.js';
import { unlock } from './achievements.js';

const line = $('#line'), roller = $('#roller');
line.innerHTML = STORY.map((s) => `<li><time>${esc(s.when)}</time><h3>${esc(s.title)}</h3><p class="line__org">${esc(s.org)}</p>${s.pts.length ? `<ul>${s.pts.map((p) => `<li>${esc(p)}</li>`).join('')}</ul>` : ''}</li>`).join('') + '<li class="line__dot" aria-hidden="true"><i></i></li>';
const items = [...line.children].filter((l) => !l.classList.contains('line__dot'));
roller.innerHTML = STORY.map((s) => `<span>${esc(s.big)}</span>`).join('');
$('#storyT').textContent = STORY.length;
let at = -1;
export function story() {
  const r = line.getBoundingClientRect(), pt = parseFloat(getComputedStyle(line).paddingTop), mark = innerHeight * (innerWidth > 960 ? 0.5 : 0.58);
  if (r.top > innerHeight || r.bottom < 0) return;
  const last = items[items.length - 1], max = last.offsetTop - pt + 14;
  const fill = Math.max(0, Math.min(max, mark - r.top - pt));
  line.style.setProperty('--fill', fill + 'px');
  let n = 0; items.forEach((el, i) => { if (el.offsetTop - pt <= fill + 40) n = i; });
  if (n === at) return;
  if (at >= 0 && !calm) { const d = $('.line__dot i'); d.classList.remove('hop'); void d.offsetWidth; d.classList.add('hop'); }
  at = n; if (n === items.length - 1) unlock('rewind');
  items.forEach((el, i) => el.classList.toggle('on', i === n));
  roller.style.transform = `translateY(${-100 / STORY.length * n}%)`;
  $('#storyN').textContent = n + 1; $('#storyBar').style.width = `${((n + 1) / STORY.length) * 100}%`;
  $('.story').style.setProperty('--g', STORY[n].glow);
}

export const resetStory = () => { at = -1; };
