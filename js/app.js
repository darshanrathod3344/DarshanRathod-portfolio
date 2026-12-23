(() => {
  'use strict';
  const EMAIL = 'darshan.live0205@gmail.com';

  /* ---------- content you can edit ---------- */
  const PAD = ['VR games', 'Safety training', 'Multiscreen', 'Virtual labs', '360° tours'];

  const ROOMS = [
    { id: 'vr-games', name: 'VR Games', title: 'VR Games & Music', color: '#12535c', peek: 'vadya-sangeet-vr', lens: 'tool-spin-vr',
      lead: 'Physics-driven play for standalone headsets, with controllers or bare hands.' },
    { id: 'multiscreen', name: 'Multiscreen', title: 'Multiscreen Installations', color: '#2c4a94', peek: 'mars-terraforming', lens: 'make-your-planet',
      lead: 'A touch console below, a live planet above. Two screens kept in sync by one Unity build.' },
    { id: 'safety', name: 'Safety Training', title: 'Safety Training', color: '#c07412', peek: 'topsoe-vr', lens: 'drone-control-vr',
      lead: 'Simulations where people can make the mistake, see what happens and try again without the risk.' },
    { id: 'education', name: 'Education & Tours', title: 'Education & Tours', color: '#9c3a4c', peek: 'kec-virtual-tour', lens: 'chemistry-atom-vr',
      lead: 'Labs, lessons and 360° places that are easier to understand from the inside.' },
  ];

  const STORY = [
    { big: 'Now', when: 'Present', title: 'Unity 3D & VR developer', org: 'Moxmind Interactive, Rajkot', glow: '#f2a81d',
      pts: ['VR apps for Oculus Quest and PICO, with controller and hand-tracking input.', 'Multiscreen setups that keep content in sync across displays and resolutions.', 'SDK work with AVPro Video, PICO, Upano and DOTween, plus multiplayer in Photon PUN.'] },
    { big: '2022', when: 'May 2022', title: 'Joined Moxmind Interactive', org: 'Unity developer', glow: '#2f9b94',
      pts: ['The start of 4+ years of building VR applications, simulations and multiscreen installations in Unity.'] },
    { big: 'B.E.', when: 'Degree', title: 'B.E. in Computer Engineering', org: 'Darshan Institute of Engineering and Technology, Rajkot', glow: '#4a74c9',
      pts: ['Software engineering, object-oriented programming, data structures and computer graphics.'] },
    { big: 'HSC', when: 'Higher secondary', title: 'Higher Secondary, Science', org: 'Shree Shubham Higher Secondary School, Rajkot', glow: '#c9566a', pts: [] },
    { big: 'SSC', when: 'Secondary', title: 'Secondary School', org: 'Shree Shubham School, Rajkot', glow: '#e08a2c', pts: [] },
  ];

  const SKILLS = [['Unity 3D & 2D', 95], ['XR Interaction Toolkit', 95], ['C# scripting', 94], ['Hand tracking', 92], ['Multiscreen sync', 90], ['Photon PUN', 85]];

  /* ---------- helpers ---------- */
  const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const root = document.documentElement;
  const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const wait = (ms) => new Promise((r) => setTimeout(r, calm ? 0 : ms));
  window.PROJECTS.forEach((p) => { p.title = p.title.replace(' – ', '\u00a0– '); });   // never start a line with the dash
  const projects = window.PROJECTS, byId = (id) => projects.find((p) => p.id === id);
  const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));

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

  /* ---------- clock (Rajkot time) ---------- */
  const clock = () => {
    const d = new Date(), z = { timeZone: 'Asia/Kolkata' };
    $('[data-time]').textContent = d.toLocaleTimeString('en-US', { ...z, hour: 'numeric', minute: '2-digit' }).toLowerCase();
    $('[data-date]').textContent = d.toLocaleDateString('en-GB', { ...z, day: 'numeric', month: 'long', year: 'numeric' });
  };
  clock(); setInterval(clock, 10000);

  /* ---------- header ---------- */
  const hdr = $('#hdr'), menuBtn = $('#menuBtn');
  const menu = (on) => { hdr.classList.toggle('is-open', on); menuBtn.setAttribute('aria-expanded', on); menuBtn.textContent = on ? 'Close' : 'Menu'; };
  menuBtn.onclick = () => menu(!hdr.classList.contains('is-open'));
  addEventListener('keydown', (e) => { if (e.key === 'Escape' && hdr.classList.contains('is-open')) { menu(false); menuBtn.focus(); } });

  /* ---------- flip pad ---------- */
  const stack = $('.pad__stack');
  $('.pad__rings').innerHTML = '<i></i>'.repeat(10);
  const page = (i) => { const d = document.createElement('div'); d.className = 'pad__page'; d.innerHTML = `${esc(PAD[i])}<small>${i + 1}/${PAD.length}</small>`; return d; };
  let pi = 0, cur = page(0); stack.append(cur);
  if (!calm) setInterval(() => {
    if (document.hidden || !homeOn) return;
    pi = (pi + 1) % PAD.length;
    const next = page(pi), old = cur; stack.prepend(next); cur = next;
    old.classList.add('flip'); setTimeout(() => old.remove(), 760);
  }, 2600);

  /* ---------- doors ---------- */
  $('#doorsRow').innerHTML = ROOMS.map((r) => {
    const n = projects.filter((p) => p.room === r.id).length;
    return `<a class="door" href="#/${r.id}" data-room="${r.id}" style="--c:${r.color}" aria-label="${esc(r.title)}, ${n} projects">
      <span class="door__hole"><span class="door__in" style="background-image:url(${byId(r.peek).image})"></span>
        <span class="door__leaf"><span class="lens"><b style="background-image:url(${byId(r.lens).image})"></b></span>
        <span class="plate">${esc(r.name)}</span><span class="handle"></span></span></span></a>`;
  }).join('');

  /* ---------- rooms ---------- */
  const home = $('#homeView'), roomEl = $('#roomView'), wipe = $('#wipe'), back = $('#back'), doors = $('.doors');
  let homeOn = true, homeY = 0, busy = false;

  const device = (p) => `<div class="dev dev--${p.frame}"${p.id === 'make-your-planet' ? ' style="--ar:576/720"' : ''}><div class="dev__body"><div class="dev__scr">
    <img src="${p.image}" alt="${esc(p.title)}" loading="lazy">${p.clip && !calm ? `<video muted loop playsinline preload="none" src="${p.clip}" poster="${p.image}" aria-hidden="true" tabindex="-1"></video>` : ''}</div></div></div>`;

  const clipWatch = new IntersectionObserver((es) => es.forEach((e) => {
    if (e.isIntersecting) e.target.play().catch(() => {}); else e.target.pause();
  }), { threshold: 0.35 });

  function renderRoom(r) {
    const list = projects.filter((p) => p.room === r.id);
    roomEl.innerHTML = `<div class="room"><h1>${esc(r.title)}</h1><p class="room__lead">${esc(r.lead)}</p><div class="room__list">` +
      list.map((p, i) => `<article class="pcard" style="--i:${i}"><div class="pcard__txt"><p class="pcard__cat">${esc(p.category)}</p><h2>${esc(p.title)}</h2><p>${esc(p.short)}</p>
        <ul class="tags">${p.tags.map((t) => `<li>${esc(t)}</li>`).join('')}</ul>
        <button class="btn btn--main" data-project="${p.id}">${p.video ? 'Watch and read more' : 'Read more'} <i class="arr">→</i></button>${p.video ? '' : '<p class="pcard__note">Image shown is cover art.</p>'}</div>${device(p)}</article>`).join('') + '</div></div>';
    $$('video', roomEl).forEach((v) => clipWatch.observe(v));
  }

  function show(id) {
    const r = ROOMS.find((x) => x.id === id);
    if (r) { if (homeOn) homeY = scrollY; renderRoom(r); } else { $$('video', roomEl).forEach((v) => clipWatch.unobserve(v)); roomEl.innerHTML = ''; }
    homeOn = !r; home.hidden = !!r; roomEl.hidden = !r; back.hidden = !r;
    document.title = r ? `${r.title} | Darshan Rathod` : 'Darshan Rathod | Unity 3D & VR Developer';
    $$('#nav a').forEach((a) => (r && a.hash === `#/${id}` ? a.setAttribute('aria-current', 'page') : a.removeAttribute('aria-current')));
  }
  const jump = (y) => scrollTo({ top: y, behavior: 'instant' });

  async function route(viaDoor) {
    if (busy) return;
    const h = location.hash, id = h.startsWith('#/') ? h.slice(2) : '', isRoom = ROOMS.some((r) => r.id === id);
    menu(false);
    if (!isRoom && homeOn) { onScroll(); return; }     // normal in-page anchor
    busy = true;
    if (viaDoor && !calm) {
      const b = $('.door__hole', viaDoor).getBoundingClientRect(), s = doors.getBoundingClientRect();
      doors.style.transformOrigin = `${b.left - s.left + b.width / 2}px ${b.top - s.top + b.height * 0.52}px`;
      viaDoor.classList.add('is-open'); doors.classList.add('is-zoom'); void doors.offsetWidth;
      doors.style.transform = `scale(${Math.max(innerWidth / b.width, innerHeight / b.height) * 1.1})`;
      await wait(850);
    }
    wipe.classList.add('on'); await wait(380);
    show(isRoom ? id : '');
    if (viaDoor) { viaDoor.classList.remove('is-open'); doors.classList.remove('is-zoom'); doors.style.transform = ''; }
    if (isRoom) { jump(0); $('#main').focus({ preventScroll: true }); }
    else { const t = h.length > 1 && !h.startsWith('#/') && document.getElementById(h.slice(1)); if (t) t.scrollIntoView({ behavior: 'instant' }); else jump(homeY); }
    onScroll(); await wait(60); wipe.classList.remove('on'); busy = false;
    const now = location.hash; if (now !== h) route();   // changed while animating
  }
  let doorClicked = null;
  $('#doorsRow').addEventListener('click', (e) => { const d = e.target.closest('.door'); if (d && !e.ctrlKey && !e.metaKey && !e.shiftKey) doorClicked = d; });
  addEventListener('hashchange', () => { const d = doorClicked; doorClicked = null; route(d); });

  /* ---------- story timeline ---------- */
  const line = $('#line'), roller = $('#roller');
  line.innerHTML = STORY.map((s) => `<li><time>${esc(s.when)}</time><h3>${esc(s.title)}</h3><p class="line__org">${esc(s.org)}</p>${s.pts.length ? `<ul>${s.pts.map((p) => `<li>${esc(p)}</li>`).join('')}</ul>` : ''}</li>`).join('') + '<li class="line__dot" aria-hidden="true"></li>';
  const items = [...line.children].filter((l) => !l.classList.contains('line__dot'));
  roller.innerHTML = STORY.map((s) => `<span>${esc(s.big)}</span>`).join('');
  $('#storyT').textContent = STORY.length;
  let at = -1;
  function story() {
    const r = line.getBoundingClientRect(), pt = parseFloat(getComputedStyle(line).paddingTop), mark = innerHeight * (innerWidth > 960 ? 0.5 : 0.58);
    if (r.top > innerHeight || r.bottom < 0) return;
    const last = items[items.length - 1], max = last.offsetTop - pt + 14;
    const fill = Math.max(0, Math.min(max, mark - r.top - pt));
    line.style.setProperty('--fill', fill + 'px');
    let n = 0; items.forEach((el, i) => { if (el.offsetTop - pt <= fill + 40) n = i; });
    if (n === at) return; at = n;
    items.forEach((el, i) => el.classList.toggle('on', i === n));
    roller.style.transform = `translateY(${-100 / STORY.length * n}%)`;
    $('#storyN').textContent = n + 1; $('#storyBar').style.width = `${((n + 1) / STORY.length) * 100}%`;
    $('.story').style.setProperty('--g', STORY[n].glow);
  }

  /* ---------- scroll ---------- */
  let queued = false;
  function onScroll() {
    queued = false; hdr.classList.toggle('is-stuck', scrollY > 30);
    if (homeOn) return story();
    if (calm || innerWidth <= 960) return;
    const cards = $$('.pcard', roomEl);
    cards.forEach((c, i) => {
      const nx = cards[i + 1]; if (!nx) return;
      const top = 78 + i * 12, p = Math.max(0, Math.min(1, 1 - (nx.getBoundingClientRect().top - top) / c.offsetHeight));
      c.style.transform = `scale(${1 - p * 0.05})`;
    });
  }
  addEventListener('scroll', () => { if (!queued) { queued = true; requestAnimationFrame(onScroll); } }, { passive: true });
  addEventListener('resize', () => { at = -1; onScroll(); });

  /* ---------- dialogs ---------- */
  const openDlg = (d) => { d.showModal(); document.body.style.overflow = 'hidden'; };
  $$('dialog').forEach((d) => {
    d.addEventListener('click', (e) => { if (e.target === d || e.target.closest('[data-close]')) d.close(); });
    d.addEventListener('close', () => { document.body.style.overflow = ''; $$('video', d).forEach((v) => v.pause()); if (d.id === 'projModal') d.innerHTML = ''; });
  });

  roomEl.addEventListener('click', (e) => {
    const b = e.target.closest('[data-project]'); if (!b) return;
    const p = byId(b.dataset.project), d = $('#projModal');
    d.innerHTML = `<button class="x" data-close aria-label="Close">✕</button><div class="pm__media">${p.video ? `<video controls autoplay playsinline preload="metadata" poster="${p.image}" src="${p.video}"></video>` : `<img src="${p.image}" alt="${esc(p.title)}">`}</div>
      <div class="pm__txt"><p class="pcard__cat">${esc(p.category)}</p><h2 id="projTitle">${esc(p.title)}</h2><p>${esc(p.full)}</p><h3>What I did</h3><ul class="pm__list">${p.highlights.map((h) => `<li>${esc(h)}</li>`).join('')}</ul></div>`;
    openDlg(d); d.scrollTop = 0;
  });

  $('#scardList').innerHTML = SKILLS.map(([n, v]) => `<li>${esc(n)}<i style="--v:${v}%"></i><b>${v}</b></li>`).join('');
  $('#cardBtn').onclick = () => openDlg($('#cardModal'));
  const sc = $('#scard');
  sc.addEventListener('pointermove', (e) => {
    if (calm) return;
    const r = sc.getBoundingClientRect(), x = (e.clientX - r.left) / r.width, y = (e.clientY - r.top) / r.height;
    sc.style.cssText = `--ry:${(x - 0.5) * 26}deg;--rx:${(0.5 - y) * 20}deg;--fx:${100 - x * 100}%;--fy:${100 - y * 100}%`;
  });
  sc.addEventListener('pointerleave', () => { sc.style.cssText = ''; });

  /* ---------- talk form: opens the visitor's own email app ---------- */
  const form = $('#talkForm'); let step = 1;
  const setStep = (n) => {
    step = n; $$('fieldset', form).forEach((f) => { f.hidden = +f.dataset.step !== n; });
    $('#talkN').textContent = `${n} of 3`; $('#talkBar').style.width = `${(n / 3) * 100}%`;
    $('#talkBack').hidden = n === 1; $('#talkNext').firstChild.textContent = n === 3 ? 'Open email ' : 'Next '; $('#talkErr').textContent = '';
  };
  $$('[data-talk]').forEach((b) => (b.onclick = () => { setStep(1); openDlg($('#talkModal')); }));
  form.addEventListener('change', () => { $('#talkErr').textContent = ''; });
  $('#talkBack').onclick = () => setStep(step - 1);
  form.onsubmit = (e) => {
    e.preventDefault(); const f = new FormData(form), err = $('#talkErr');
    if (step === 1 && !f.get('what')) return (err.textContent = 'Pick one to continue.');
    if (step === 2 && !f.get('when')) return (err.textContent = 'Pick a start time to continue.');
    if (step < 3) { setStep(step + 1); $('fieldset:not([hidden]) input', form).focus(); return; }
    const name = f.get('name').trim(); if (!name) { err.textContent = 'Add your name so I know who is writing.'; form.name.focus(); return; }
    const body = `Hi Darshan,\n\n${f.get('msg').trim()}\n\nAbout: ${f.get('what')}\nStart: ${f.get('when')}\n\n${name}`;
    location.href = `mailto:${EMAIL}?subject=${encodeURIComponent(`${f.get('what')} (${name})`)}&body=${encodeURIComponent(body)}`;
  };

  /* ---------- theme + pull cable ---------- */
  let head3d = null;
  const setTheme = (t) => {
    root.dataset.theme = t; $('meta[name=theme-color]').content = t === 'dark' ? '#0a1719' : '#dfe7e3';
    try { localStorage.setItem('theme', t); } catch (e) {} if (head3d) head3d.theme(t);
  };
  const toggle = () => setTheme(root.dataset.theme === 'dark' ? 'light' : 'dark');

  (() => {
    const N = 14, knob = $('#knob'), paths = $$('#cable path');
    let ax, seg, pts, grab = null, moved = 0, idle = 0, raf = 0, startY = 0, startX = 0;
    const layout = () => {
      const small = innerWidth <= 1180, len = small ? 92 : Math.min(300, innerHeight * 0.32);
      ax = innerWidth - (small ? 34 : Math.max(34, parseFloat(getComputedStyle($('.hdr__in')).paddingRight) * 0.62)) - (innerWidth - root.clientWidth);
      seg = len / (N - 1); pts = Array.from({ length: N }, (_, i) => ({ x: ax, y: i * seg - 4, px: ax, py: i * seg - 4 })); wake();
    };
    const step = () => {
      let move = 0;
      for (let i = 1; i < N; i++) { const p = pts[i], vx = (p.x - p.px) * 0.96, vy = (p.y - p.py) * 0.96; p.px = p.x; p.py = p.y; p.x += vx; p.y += vy + 0.55; move += Math.abs(vx) + Math.abs(vy); }
      if (grab) { const l = pts[N - 1]; l.x = grab.x; l.y = grab.y; }
      for (let k = 0; k < 16; k++) for (let i = 0; i < N - 1; i++) {
        const a = pts[i], b = pts[i + 1], dx = b.x - a.x, dy = b.y - a.y, d = Math.hypot(dx, dy) || 1, f = (d - seg) / d / 2;
        const la = i === 0, lb = grab && i + 1 === N - 1;
        if (!la) { a.x += dx * f * (lb ? 2 : 1); a.y += dy * f * (lb ? 2 : 1); }
        if (!lb) { b.x -= dx * f * (la ? 2 : 1); b.y -= dy * f * (la ? 2 : 1); }
      }
      let d = `M${pts[0].x} ${pts[0].y}`;
      for (let i = 1; i < N - 1; i++) d += `Q${pts[i].x} ${pts[i].y} ${(pts[i].x + pts[i + 1].x) / 2} ${(pts[i].y + pts[i + 1].y) / 2}`;
      const e = pts[N - 1], q = pts[N - 3]; d += `L${e.x} ${e.y}`; paths.forEach((p) => p.setAttribute('d', d));
      knob.style.transform = `translate(${e.x}px,${e.y}px) rotate(${Math.atan2(q.x - e.x, e.y - q.y)}rad)`;
      return move;
    };
    const loop = () => { const m = step(); idle = m < 0.35 && !grab ? idle + 1 : 0; raf = idle > 50 ? 0 : requestAnimationFrame(loop); };
    const wake = () => { idle = 0; if (!raf) raf = requestAnimationFrame(loop); };
    knob.addEventListener('pointerdown', (e) => { knob.setPointerCapture(e.pointerId); startX = e.clientX; startY = e.clientY; const l = pts[N - 1]; grab = { x: l.x, y: l.y, ox: l.x - e.clientX, oy: l.y - e.clientY }; moved = 0; wake(); });
    knob.addEventListener('pointermove', (e) => {
      if (!grab) return; moved = Math.max(moved, Math.hypot(e.clientX - startX, e.clientY - startY));
      // the cable stretches a little, then resists
      const x = e.clientX + grab.ox - ax, y = e.clientY + grab.oy, d = Math.hypot(x, y) || 1, L = seg * (N - 1) + 90, k = d > L ? L / d : 1;
      grab.x = ax + x * k; grab.y = y * k;
    });
    const drop = () => { if (!grab) return; grab = null; if (moved > 24) toggle(); wake(); };
    knob.addEventListener('pointerup', drop); knob.addEventListener('pointercancel', () => { grab = null; wake(); });
    knob.addEventListener('click', () => { if (moved > 24) { moved = 0; return; } moved = 0; toggle(); if (!calm) { pts[N - 1].py -= 16; pts[N - 1].px += 9; } wake(); });
    let ly = scrollY; addEventListener('scroll', () => { if (calm) return; const v = Math.max(-14, Math.min(14, scrollY - ly)); ly = scrollY; pts[N - 1].px += v * 0.12; wake(); }, { passive: true });
    addEventListener('resize', layout); layout(); if (calm) for (let i = 0; i < 80; i++) step();
  })();

  /* ---------- 3D headset ---------- */
  addEventListener('DOMContentLoaded', () => {
    try { head3d = window.createHeadset($('#headset'), { theme: root.dataset.theme, reduced: calm }); }
    catch (e) { $('#headset').hidden = true; $('.hero__fig').classList.add('no-gl'); }
  });

  if (location.hash.startsWith('#/')) show(location.hash.slice(2));
  onScroll();
})();
