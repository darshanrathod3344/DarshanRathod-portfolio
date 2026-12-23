// 3D hero: a faceless bust wearing a VR headset. It turns toward the pointer.
// Built into js/headset.js (see README).
import * as THREE from 'three';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js';

const PALETTE = {
  light: { skin: 0x1b4a4e, cloth: 0x0f2f33, shell: 0xf4f1e8, key: 2.6, env: 0.75 },
  dark: { skin: 0x2b686c, cloth: 0x143d42, shell: 0xe9e6dc, key: 1.9, env: 0.45 },
};

function visorGeometry(w, h, depth, r, notch, bevel) {
  const s = new THREE.Shape();
  const x = w / 2, y = h / 2;
  s.moveTo(-x + r, y);
  s.lineTo(x - r, y);
  s.quadraticCurveTo(x, y, x, y - r);
  s.lineTo(x, -y + r);
  s.quadraticCurveTo(x, -y, x - r, -y);
  s.lineTo(notch * 1.5, -y);
  s.quadraticCurveTo(notch * 0.8, -y, notch * 0.55, -y + notch * 0.5);
  s.quadraticCurveTo(0, -y + notch * 1.1, -notch * 0.55, -y + notch * 0.5);
  s.quadraticCurveTo(-notch * 0.8, -y, -notch * 1.5, -y);
  s.lineTo(-x + r, -y);
  s.quadraticCurveTo(-x, -y, -x, -y + r);
  s.lineTo(-x, y - r);
  s.quadraticCurveTo(-x, y, -x + r, y);
  return new THREE.ExtrudeGeometry(s, {
    depth, bevelEnabled: true, bevelSize: bevel, bevelThickness: bevel, bevelSegments: 10, curveSegments: 28, steps: 1,
  });
}

// Extruded caps have few vertices, so split every long edge before bending.
// Splitting is decided per edge, so neighbouring triangles always match up.
function subdivide(geo, maxLen) {
  const src = geo.index ? geo.toNonIndexed() : geo;
  let tris = [], p = src.attributes.position;
  for (let i = 0; i < p.count; i += 3) tris.push([0, 1, 2].map((j) => new THREE.Vector3().fromBufferAttribute(p, i + j)));
  const mid = (a, b) => a.clone().add(b).multiplyScalar(0.5);
  for (let pass = 0; pass < 7; pass++) {
    const next = []; let any = false;
    for (let [a, b, c] of tris) {
      let l = [a.distanceTo(b), b.distanceTo(c), c.distanceTo(a)], n = l.filter((v) => v > maxLen).length;
      if (!n) { next.push([a, b, c]); continue; }
      any = true;
      if (n === 3) { const x = mid(a, b), y = mid(b, c), z = mid(c, a); next.push([a, x, z], [x, b, y], [z, y, c], [x, y, z]); continue; }
      // rotate so that the first edge is split and, with two, the third is not
      while (!(l[0] > maxLen && (n === 1 || l[1] > maxLen))) { [a, b, c] = [b, c, a]; l = [l[1], l[2], l[0]]; }
      const x = mid(a, b);
      if (n === 1) next.push([a, x, c], [x, b, c]);
      else { const y = mid(b, c); next.push([x, b, y], [a, x, y], [a, y, c]); }
    }
    tris = next; if (!any) break;
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(tris.flat().flatMap((v) => [v.x, v.y, v.z]), 3));
  return g;
}

function bend(geo, k) {
  const p = geo.attributes.position;
  for (let i = 0; i < p.count; i++) p.setZ(i, p.getZ(i) - k * p.getX(i) ** 2);
  p.needsUpdate = true;
}

function smooth(geo, creaseDeg = 38) {
  const p = geo.attributes.position, n = new Float32Array(p.count * 3), map = new Map(), faces = [];
  const a = new THREE.Vector3(), b = new THREE.Vector3(), c = new THREE.Vector3();
  const key = (i) => `${Math.round(p.getX(i) * 2000)},${Math.round(p.getY(i) * 2000)},${Math.round(p.getZ(i) * 2000)}`;
  for (let i = 0; i < p.count; i += 3) {
    a.fromBufferAttribute(p, i); b.fromBufferAttribute(p, i + 1); c.fromBufferAttribute(p, i + 2);
    const f = b.clone().sub(a).cross(c.clone().sub(a));
    const area = f.length(); f.normalize();
    faces.push({ f, area });
    for (let j = 0; j < 3; j++) { const k = key(i + j); (map.get(k) || map.set(k, []).get(k)).push(i / 3); }
  }
  const cos = Math.cos((creaseDeg * Math.PI) / 180), acc = new THREE.Vector3();
  for (let i = 0; i < p.count; i++) {
    const own = faces[(i / 3) | 0].f; acc.set(0, 0, 0);
    for (const fi of map.get(key(i))) if (faces[fi].f.dot(own) > cos) acc.addScaledVector(faces[fi].f, faces[fi].area);
    acc.normalize(); n.set([acc.x, acc.y, acc.z], i * 3);
  }
  geo.setAttribute('normal', new THREE.BufferAttribute(n, 3));
  return geo;
}

function band(rx, rz, width, thick, from, to) {
  const s = new THREE.Shape();
  const w = width / 2, t = thick / 2;
  s.moveTo(-t, -w); s.lineTo(t, -w); s.lineTo(t, w); s.lineTo(-t, w); s.closePath();
  const pts = [];
  for (let i = 0; i <= 60; i++) { const a = from + ((to - from) * i) / 60; pts.push([Math.cos(a) * rx, Math.sin(a) * rz, a]); }
  const pos = [], idx = [], ring = [[-t, -w], [t, -w], [t, w], [-t, w]];
  pts.forEach(([x, z, a]) => {
    const nx = Math.cos(a) / rx, nz = Math.sin(a) / rz, l = Math.hypot(nx, nz);
    ring.forEach(([o, y]) => pos.push(x + (nx / l) * o, y, z + (nz / l) * o));
  });
  for (let i = 0; i < 60; i++) for (let j = 0; j < 4; j++) {
    const a = i * 4 + j, b = i * 4 + ((j + 1) % 4), c = a + 4, d = b + 4;
    idx.push(a, b, c, b, d, c);
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setIndex(idx);
  return smooth(g.toNonIndexed(), 40);
}

window.createHeadset = function createHeadset(canvas, opts = {}) {
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true, preserveDrawingBuffer: !!opts.still });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFShadowMap;

  const scene = new THREE.Scene();
  const pm = new THREE.PMREMGenerator(renderer);
  scene.environment = pm.fromScene(new RoomEnvironment(), 0.03).texture;
  const cam = new THREE.PerspectiveCamera(24, 1, 0.1, 60);

  const skin = new THREE.MeshPhysicalMaterial({ roughness: 0.55, clearcoat: 0.25, clearcoatRoughness: 0.5 });
  const cloth = new THREE.MeshStandardMaterial({ roughness: 0.85 });
  const shell = new THREE.MeshPhysicalMaterial({ roughness: 0.32, clearcoat: 0.5, clearcoatRoughness: 0.25 });
  const glass = new THREE.MeshPhysicalMaterial({ color: 0x071214, roughness: 0.12, metalness: 0.2, clearcoat: 1, clearcoatRoughness: 0.04 });
  const foam = new THREE.MeshStandardMaterial({ color: 0x14181a, roughness: 0.95 });
  const strap = new THREE.MeshStandardMaterial({ color: 0xdedacd, roughness: 0.8 });
  const gold = new THREE.MeshPhysicalMaterial({ color: 0xf2a81d, roughness: 0.35, clearcoat: 0.6, emissive: 0xf2a81d, emissiveIntensity: 0.12 });
  const lens = new THREE.MeshPhysicalMaterial({ color: 0x0c3a44, roughness: 0.05, metalness: 0.6, clearcoat: 1 });

  const add = (parent, geo, mat, x = 0, y = 0, z = 0) => {
    const m = new THREE.Mesh(geo, mat); m.position.set(x, y, z); m.castShadow = m.receiveShadow = true; parent.add(m); return m;
  };

  const root = new THREE.Group(); scene.add(root);

  // shoulders
  const prof = [[0.001, 0.0], [0.4, -0.01], [0.47, -0.1], [0.62, -0.2], [0.95, -0.33], [1.2, -0.52], [1.33, -0.8], [1.36, -1.3], [1.3, -2.4]]
    .map(([x, y]) => new THREE.Vector2(x, y));
  const curve = new THREE.SplineCurve(prof).getPoints(70).map((v) => new THREE.Vector2(Math.max(v.x, 0.001), v.y));
  const torso = add(root, new THREE.LatheGeometry(curve, 96), cloth, 0, -1.22, -0.08);
  torso.scale.set(1.04, 1, 0.66);
  const collar = add(root, new THREE.TorusGeometry(0.43, 0.11, 28, 72), cloth, 0, -1.3, -0.06);
  collar.rotation.x = Math.PI / 2 + 0.12;

  // neck
  add(root, new THREE.CylinderGeometry(0.35, 0.37, 0.95, 64), skin, 0, -0.98, -0.08);

  // head
  const head = new THREE.Group(); head.position.y = -0.55; root.add(head);
  const hg = new THREE.SphereGeometry(1, 96, 72), hp = hg.attributes.position;
  for (let i = 0; i < hp.count; i++) {
    let x = hp.getX(i), y = hp.getY(i), z = hp.getZ(i);
    const t = Math.max(0, -y);
    const taper = 1 - 0.27 * Math.pow(t, 1.5);
    x *= 0.735 * taper;
    z *= 0.86 * (1 - 0.2 * Math.pow(t, 1.6));
    if (z > 0) z += 0.1 * Math.pow(t, 2) * (1 - Math.min(1, Math.abs(x) * 1.6));
    if (z < 0 && y < 0) z *= 1 - 0.18 * t;
    y *= y > 0 ? 0.93 : 1.02;
    hp.setXYZ(i, x, y, z);
  }
  hg.computeVertexNormals();
  add(head, hg, skin, 0, 0.62, 0);
  // simple nose and ears, no other facial detail
  const nose = add(head, new THREE.SphereGeometry(0.105, 32, 24), skin, 0, 0.36, 0.84); nose.scale.set(0.85, 1.05, 1.05);
  for (const s of [-1, 1]) { const ear = add(head, new THREE.SphereGeometry(0.15, 32, 24), skin, s * 0.71, 0.5, -0.04); ear.scale.set(0.38, 1.15, 0.72); ear.rotation.y = s * 0.3; }

  // headset
  const set = new THREE.Group(); set.position.set(0, 0.74, 0.62); set.rotation.x = 0.03; head.add(set);
  const mk = (w, h, d, r, n, b, k) => {
    const g = subdivide(visorGeometry(w, h, d, r, n, b), 0.12), p = g.attributes.position, flat = [];
    const A = new THREE.Vector3(), B = new THREE.Vector3(), C = new THREE.Vector3();
    for (let i = 0; i < p.count; i += 3) {
      A.fromBufferAttribute(p, i); B.fromBufferAttribute(p, i + 1).sub(A); C.fromBufferAttribute(p, i + 2).sub(A);
      const nz = B.cross(C).normalize().z; flat.push(Math.abs(nz) > 0.999 ? Math.sign(nz) : 0);
    }
    bend(g, k); smooth(g);
    // front and back faces get their exact curved normal, so reflections stay clean
    flat.forEach((s, t) => { if (s) for (let i = t * 3; i < t * 3 + 3; i++) { A.set(2 * k * p.getX(i), 0, 1).normalize().multiplyScalar(s); g.attributes.normal.setXYZ(i, A.x, A.y, A.z); } });
    return g;
  };
  add(set, mk(1.36, 0.56, 0.3, 0.22, 0.17, 0.05, 0.42), foam, 0, 0, -0.08);
  add(set, mk(1.52, 0.68, 0.24, 0.27, 0.19, 0.075, 0.34), shell, 0, 0, 0.18);
  add(set, mk(1.38, 0.55, 0.04, 0.23, 0.16, 0.03, 0.31), glass, 0, 0, 0.475).receiveShadow = false;
  const zAt = (x) => 0.55 - 0.31 * x * x;
  for (const x of [-0.42, 0.42]) {
    const g = new THREE.Group(); g.position.set(x, 0.0, zAt(x)); g.rotation.y = Math.atan(0.62 * x); set.add(g);
    const pill = add(g, new THREE.CapsuleGeometry(0.1, 0.19, 16, 32), foam, 0, 0, 0);
    pill.scale.z = 0.24;
    for (const y of [0.09, -0.09]) {
      const r = add(g, new THREE.TorusGeometry(0.058, 0.009, 16, 48), gold, 0, y, 0.026);
      r.castShadow = false;
      const l = add(g, new THREE.SphereGeometry(0.052, 32, 24), lens, 0, y, 0.016); l.scale.z = 0.45;
    }
  }
  const led = add(set, new RoundedBoxGeometry(0.16, 0.022, 0.02, 6, 0.01), gold, 0, 0.0, zAt(0));
  led.material = gold.clone(); led.material.emissiveIntensity = 1;

  // straps
  add(head, band(0.79, 0.93, 0.17, 0.045, Math.PI * 0.9, Math.PI * 2.1), strap, 0, 0.74, 0);
  for (const s of [-1, 1]) {
    const arm = add(head, new RoundedBoxGeometry(0.075, 0.2, 0.62, 8, 0.035), shell, s * 0.79, 0.74, 0.36); arm.rotation.y = s * -0.04;
    const dot = add(head, new THREE.CylinderGeometry(0.055, 0.055, 0.03, 40), gold, s * 0.835, 0.74, 0.16); dot.rotation.z = Math.PI / 2;
  }
  const top = add(head, band(0.89, 0.87, 0.15, 0.04, -Math.PI * 0.5, Math.PI * 0.34), strap, 0, 0.68, 0);
  top.geometry.rotateZ(Math.PI / 2); // now it runs front to back over the head
  top.position.set(0, 0.67, 0);

  // lights
  const key = new THREE.DirectionalLight(0xfff3dd, 2.6); key.position.set(-3.2, 4.6, 5); key.castShadow = true;
  key.shadow.mapSize.set(1024, 1024); key.shadow.radius = 6; key.shadow.bias = -0.0006; key.shadow.normalBias = 0.03;
  Object.assign(key.shadow.camera, { left: -2.6, right: 2.6, top: 2.6, bottom: -2.6 }); scene.add(key);
  const rim = new THREE.DirectionalLight(0xf2a81d, 2.2); rim.position.set(4, 1.6, -3); scene.add(rim);
  const rim2 = new THREE.DirectionalLight(0x74d0cf, 1.4); rim2.position.set(-4, 2, -3); scene.add(rim2);

  function theme(name) {
    const p = PALETTE[name] || PALETTE.light;
    skin.color.setHex(p.skin); cloth.color.setHex(p.cloth); shell.color.setHex(p.shell);
    key.intensity = p.key; scene.environmentIntensity = p.env; dirty = true;
  }

  let dirty = true, running = false, raf = 0, tx = 0, ty = 0, cx = 0, cy = 0, spin = 0, spinV = 0, drag = null, t0 = performance.now();
  const calm = opts.reduced;

  function size() {
    const r = canvas.parentElement.getBoundingClientRect();
    if (!r.width || !r.height) return;
    renderer.setSize(r.width, r.height, false);
    cam.aspect = r.width / r.height;
    // keep the bust the same size and cut off by the bottom edge
    const viewH = Math.max(3.05, 3.0 / cam.aspect);
    const dist = viewH / 2 / Math.tan((cam.fov * Math.PI) / 360);
    const bottom = -2.0;
    cam.position.set(0, bottom + viewH / 2, dist); cam.lookAt(0, bottom + viewH / 2, 0);
    cam.updateProjectionMatrix(); dirty = true;
  }

  function draw() { renderer.render(scene, cam); }
  function frame(now) {
    raf = requestAnimationFrame(frame);
    const t = (now - t0) / 1000;
    cx += (tx - cx) * 0.07; cy += (ty - cy) * 0.07;
    if (!drag) { spinV *= 0.94; spin += spinV; spin += (Math.round(spin / (Math.PI * 2)) * Math.PI * 2 - spin) * 0.035; }
    head.rotation.y = cx * 0.62 + spin + (calm ? 0 : Math.sin(t * 0.5) * 0.05);
    head.rotation.x = cy * 0.24 + (calm ? 0 : Math.sin(t * 0.8) * 0.012);
    head.rotation.z = -cx * 0.05;
    root.rotation.y = cx * 0.14;
    led.material.emissiveIntensity = calm ? 1 : 0.8 + Math.sin(t * 2.2) * 0.5;
    draw();
  }
  const start = () => { if (!running) { running = true; raf = requestAnimationFrame(frame); } };
  const stop = () => { running = false; cancelAnimationFrame(raf); };

  theme(opts.theme || 'light'); size();
  if (opts.still) {
    head.rotation.y = opts.still.y || 0; head.rotation.x = opts.still.x || 0; root.rotation.y = opts.still.r || 0; draw();
    return { renderer };
  }
  new ResizeObserver(() => { size(); draw(); }).observe(canvas.parentElement);
  addEventListener('pointermove', (e) => {
    const r = canvas.getBoundingClientRect();
    if (drag) { spinV = (e.clientX - drag) * 0.009; spin += spinV; drag = e.clientX; return; }
    if (e.pointerType === 'touch') return;
    tx = Math.max(-1, Math.min(1, (e.clientX - (r.left + r.width / 2)) / (innerWidth * 0.55)));
    ty = Math.max(-1, Math.min(1, (e.clientY - (r.top + r.height * 0.4)) / (innerHeight * 0.6)));
  }, { passive: true });
  canvas.addEventListener('pointerdown', (e) => { drag = e.clientX; });
  addEventListener('pointerup', () => { drag = null; });
  addEventListener('pointercancel', () => { drag = null; });
  new IntersectionObserver(([e]) => (e.isIntersecting ? start() : stop())).observe(canvas);
  return { theme };
};
