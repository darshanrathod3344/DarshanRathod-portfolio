import { PROJECTS } from './data/projects.js';

export const $ = (s, r = document) => r.querySelector(s);
export const $$ = (s, r = document) => [...r.querySelectorAll(s)];
export const root = document.documentElement;
export const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
export const wait = (ms) => new Promise((r) => setTimeout(r, calm ? 0 : ms));

// never start a line with the dash
export const projects = PROJECTS.map((p) => ({ ...p, title: p.title.replace(' – ', '\u00a0– ') }));
export const byId = (id) => projects.find((p) => p.id === id);
export const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));

// true while the home page is showing, false inside a room
export const view = { home: true };
