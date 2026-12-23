import { ROOMS } from '../data/site.js';
import { $, byId, esc, projects } from '../utils.js';

$('#doorsRow').innerHTML = ROOMS.map((r) => {
  const n = projects.filter((p) => p.room === r.id).length;
  return `<a class="door" href="#/${r.id}" data-room="${r.id}" style="--c:${r.color}" aria-label="${esc(r.title)}, ${n} projects">
    <span class="door__hole"><span class="door__in" style="background-image:url(${byId(r.peek).image})"></span>
      <span class="door__leaf"><span class="lens"><b style="background-image:url(${byId(r.lens).image})"></b></span>
      <span class="plate">${esc(r.name)}</span><span class="handle"></span></span></span></a>`;
}).join('');
