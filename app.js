import * as THREE from 'three';
import { OrbitControls } from './vendor/OrbitControls.js';
import { mergeGeometries } from './vendor/BufferGeometryUtils.js';
import { RoomEnvironment } from './vendor/RoomEnvironment.js';
import { SOURCES, OPTIONS, PRESET, SPECS, dynSpecs } from './data.js';

// Units: inches. +Z = bike forward, +Y = up, +X = bike right side. Rear axle (stock) at z = 0.
const DEG = Math.PI / 180;
const v3 = (x, y, z) => new THREE.Vector3(x, y, z);
const LOW = new URLSearchParams(location.search).get('q') === 'low' || innerWidth <= 720;

// ---------- renderer / scene ----------
const canvas = document.getElementById('c');
const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, preserveDrawingBuffer: true });
renderer.setPixelRatio(Math.min(devicePixelRatio, LOW ? 1.5 : 2));
renderer.toneMapping = THREE.ACESFilmicToneMapping; renderer.toneMappingExposure = 0.82;
renderer.shadowMap.enabled = true; renderer.shadowMap.type = THREE.PCFSoftShadowMap;
const scene = new THREE.Scene(); scene.background = new THREE.Color(0xdedcd6);
const pmrem = new THREE.PMREMGenerator(renderer);
scene.environment = pmrem.fromScene(new RoomEnvironment(), 0.04).texture; scene.environmentIntensity = 0.55;
const camera = new THREE.PerspectiveCamera(36, 1, 1, 3000);
const controls = new OrbitControls(camera, canvas);
controls.enableDamping = true; controls.dampingFactor = 0.08; controls.minDistance = 30; controls.maxDistance = 300;
controls.maxPolarAngle = 88 * DEG;
controls.mouseButtons.MIDDLE = THREE.MOUSE.ROTATE;
const preventMiddleAutoscroll = (e) => { if (e.button === 1) e.preventDefault(); };
canvas.addEventListener('mousedown', preventMiddleAutoscroll);
canvas.addEventListener('pointerdown', preventMiddleAutoscroll);
canvas.addEventListener('auxclick', preventMiddleAutoscroll);
const HERO = { pos: v3(150, 42, 52), tgt: v3(0, 33, 8) };

// lights: fluorescent-style overhead
scene.add(new THREE.HemisphereLight(0xffffff, 0x6f6c66, 0.55));
const sun = new THREE.DirectionalLight(0xffffff, 1.25); sun.position.set(60, 200, 40); sun.castShadow = true;
sun.shadow.mapSize.set(LOW ? 1024 : 2048, LOW ? 1024 : 2048); Object.assign(sun.shadow.camera, { left: -90, right: 90, top: 90, bottom: -90, near: 50, far: 400 });
sun.shadow.bias = -0.0005; sun.shadow.normalBias = 0.4; sun.shadow.radius = 5; scene.add(sun);
const fill = new THREE.DirectionalLight(0xfff4e8, 0.55); fill.position.set(160, 70, 120); scene.add(fill);
const back = new THREE.DirectionalLight(0xe8f0ff, 0.35); back.position.set(-150, 90, -60); scene.add(back);

// ---------- canvas textures ----------
function canvasTex(w, h, draw, rep) { const c = document.createElement('canvas'); c.width = w; c.height = h; const g = c.getContext('2d'); draw(g, w, h); const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4; if (rep) { t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(rep[0], rep[1]); } return t; }
let seed = 7; const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
const floorTex = canvasTex(1024, 1024, (g, w, h) => { g.fillStyle = '#8e8d88'; g.fillRect(0, 0, w, h);
  for (let i = 0; i < 9000; i++) { const s = 0.4 + rnd() * 0.25; g.fillStyle = 'rgba(' + [90, 90, 88].map(c => c | 0).join(',') + ',' + (rnd() * 0.06) + ')'; g.fillRect(rnd() * w, rnd() * h, 2 + rnd() * 3, 2 + rnd() * 3); }
  for (let i = 0; i < 40; i++) { const x = rnd() * w, y = rnd() * h, r = 20 + rnd() * 120; const gr = g.createRadialGradient(x, y, 0, x, y, r); const dark = rnd() < 0.6; gr.addColorStop(0, dark ? 'rgba(70,66,60,' + (0.08 + rnd() * 0.14) + ')' : 'rgba(235,235,230,0.12)'); gr.addColorStop(1, 'rgba(0,0,0,0)'); g.fillStyle = gr; g.fillRect(x - r, y - r, 2 * r, 2 * r); }
  g.strokeStyle = 'rgba(60,60,58,0.12)'; for (let i = 0; i < 60; i++) { g.lineWidth = 1 + rnd() * 2; g.beginPath(); const x = rnd() * w, y = rnd() * h; g.moveTo(x, y); g.lineTo(x + (rnd() - 0.5) * 140, y + (rnd() - 0.5) * 30); g.stroke(); }
  g.strokeStyle = 'rgba(80,80,78,0.35)'; g.lineWidth = 2; g.beginPath(); g.moveTo(0, h / 2); g.lineTo(w, h / 2); g.moveTo(w / 2, 0); g.lineTo(w / 2, h); g.stroke(); }, [4, 4]);
const blockTex = canvasTex(512, 512, (g, w, h) => { g.fillStyle = '#eceae3'; g.fillRect(0, 0, w, h); g.strokeStyle = '#cfccc3'; g.lineWidth = 4;
  for (let r = 0; r < 8; r++) { const y = r * 64; g.beginPath(); g.moveTo(0, y); g.lineTo(w, y); g.stroke(); for (let c = 0; c < 5; c++) { const x = c * 128 + (r % 2) * 64; g.beginPath(); g.moveTo(x, y); g.lineTo(x, y + 64); g.stroke(); } }
  for (let i = 0; i < 2500; i++) { g.fillStyle = 'rgba(120,115,105,' + rnd() * 0.05 + ')'; g.fillRect(rnd() * w, rnd() * h, 2, 2); } }, [1, 1]);
const ceilTex = canvasTex(512, 512, (g, w, h) => { g.fillStyle = '#f3f2ee'; g.fillRect(0, 0, w, h); for (let i = 0; i < 6000; i++) { g.fillStyle = 'rgba(150,150,145,' + rnd() * 0.18 + ')'; g.fillRect(rnd() * w, rnd() * h, 1.5, 1.5); }
  g.strokeStyle = '#d9d7d0'; g.lineWidth = 10; g.strokeRect(0, 0, w, h); g.beginPath(); g.moveTo(0, h / 2); g.lineTo(w, h / 2); g.stroke(); }, [1, 1]);
const plateTex = canvasTex(256, 256, (g, w, h) => { g.fillStyle = '#1b1c1e'; g.fillRect(0, 0, w, h); for (let y = 0; y < 8; y++) for (let x = 0; x < 8; x++) { g.save(); g.translate(x * 32 + 16 + (y % 2) * 16, y * 32 + 16); g.rotate((y % 2 ? 1 : -1) * 0.785); g.fillStyle = '#3a3c40'; g.fillRect(-9, -2.5, 18, 5); g.fillStyle = '#56585d'; g.fillRect(-9, -2.5, 18, 1.5); g.restore(); } }, [6, 2]);
const cubeTex = canvasTex(128, 128, (g, w, h) => { g.fillStyle = '#3f5f8f'; g.fillRect(0, 0, w, h); for (let i = 0; i < 1500; i++) { g.fillStyle = 'rgba(20,30,60,' + rnd() * 0.25 + ')'; g.fillRect(rnd() * w, rnd() * h, 1, 1); } }, [2, 1]);
const bannerTex = canvasTex(2048, 820, (g, w, h) => {
  g.fillStyle = '#17181a'; g.fillRect(0, 0, w, h);
  for (let i = 0; i < 14000; i++) { g.fillStyle = 'rgba(255,255,255,' + rnd() * 0.035 + ')'; g.fillRect(rnd() * w, rnd() * h, 2, 2); }
  for (let i = 0; i < 18; i++) { const y = rnd() * h; const gr = g.createLinearGradient(0, y - 30, 0, y + 30); gr.addColorStop(0, 'rgba(0,0,0,0)'); gr.addColorStop(0.5, 'rgba(255,255,255,0.035)'); gr.addColorStop(1, 'rgba(0,0,0,0)'); g.fillStyle = gr; g.fillRect(0, y - 30, w, 60); }
  g.strokeStyle = '#f2f0ea'; g.lineWidth = 10; g.strokeRect(46, 46, w - 92, h - 92);
  g.fillStyle = '#f4f2ec'; g.textAlign = 'center'; g.textBaseline = 'middle';
  g.font = '900 250px Impact, "Arial Black", "Helvetica Neue", Arial, sans-serif'; g.fillText('VULTURE', w / 2, h * 0.36);
  g.font = '900 190px Impact, "Arial Black", "Helvetica Neue", Arial, sans-serif'; g.fillText('CUSTOMS', w / 2, h * 0.70);
  g.fillStyle = '#c9c6bd'; for (const [x, y] of [[24, 24], [w - 24, 24], [24, h - 24], [w - 24, h - 24], [w / 2, 24], [w / 2, h - 24], [w / 4, 24], [w * 0.75, 24], [w / 4, h - 24], [w * 0.75, h - 24]]) { g.beginPath(); g.arc(x, y, 13, 0, 7); g.fill(); g.fillStyle = '#111'; g.beginPath(); g.arc(x, y, 6, 0, 7); g.fill(); g.fillStyle = '#c9c6bd'; } });

// ---------- warehouse (not selectable) ----------
const env = new THREE.Group(); env.name = 'warehouse'; scene.add(env);
const RX0 = -270, RX1 = 330, RZ0 = -460, RZ1 = 460, RH = 138;
function envMesh(geo, mat, pos, rot, shadow) { const m = new THREE.Mesh(geo, mat); if (pos) m.position.copy(pos); if (rot) m.rotation.set(rot[0], rot[1], rot[2]); m.receiveShadow = !!shadow; m.castShadow = shadow === 2; env.add(m); return m; }
const std = (o) => new THREE.MeshStandardMaterial(o);
{ const fm = std({ map: floorTex, roughness: 0.82, metalness: 0 }); envMesh(new THREE.PlaneGeometry(RX1 - RX0, RZ1 - RZ0), fm, v3((RX0 + RX1) / 2, 0, 0), [-Math.PI / 2, 0, 0], 1);
  const wall = (len, rep) => { const t = blockTex.clone(); t.needsUpdate = true; t.repeat.set(len / 64, RH / 64); return std({ map: t, roughness: 0.9 }); };
  // back wall with two openings: cubicle room (right, -z) and bright doorway (far left, +z)
  const backWall = (z0, z1, y0 = 0, y1 = RH) => { const w = z1 - z0, h = y1 - y0; const t = blockTex.clone(); t.needsUpdate = true; t.repeat.set(w / 64, h / 64); envMesh(new THREE.PlaneGeometry(w, h), std({ map: t, roughness: 0.9 }), v3(RX0, (y0 + y1) / 2, (z0 + z1) / 2), [0, Math.PI / 2, 0], 1); };
  backWall(RZ0, -380); backWall(-250, 300); backWall(350, RZ1); backWall(-380, -250, 96, RH); backWall(300, 350, 90, RH);
  envMesh(new THREE.PlaneGeometry(RZ1 - RZ0, RH), wall(RZ1 - RZ0), v3(RX1, RH / 2, 0), [0, -Math.PI / 2, 0], 1);
  envMesh(new THREE.PlaneGeometry(RX1 - RX0, RH), wall(RX1 - RX0), v3((RX0 + RX1) / 2, RH / 2, RZ0), [0, 0, 0], 1);
  envMesh(new THREE.PlaneGeometry(RX1 - RX0, RH), wall(RX1 - RX0), v3((RX0 + RX1) / 2, RH / 2, RZ1), [0, Math.PI, 0], 1);
  // bright doorway (daylight)
  envMesh(new THREE.PlaneGeometry(50, 90), new THREE.MeshBasicMaterial({ color: 0xffffff }), v3(RX0 - 6, 45, 325), [0, Math.PI / 2, 0]);
  envMesh(new THREE.BoxGeometry(4, 94, 4), std({ color: 0x9a9890 }), v3(RX0 + 1, 47, 298)); envMesh(new THREE.BoxGeometry(4, 94, 4), std({ color: 0x9a9890 }), v3(RX0 + 1, 47, 352));
  // second room with blue cubicle partitions
  const rm = std({ color: 0xe9e7e0, roughness: 0.9 });
  envMesh(new THREE.PlaneGeometry(200, 300), std({ map: floorTex, roughness: 0.85 }), v3(RX0 - 100, 0.05, -315), [-Math.PI / 2, 0, 0]);
  envMesh(new THREE.PlaneGeometry(300, RH), rm, v3(RX0 - 200, RH / 2, -315), [0, Math.PI / 2, 0]);
  envMesh(new THREE.PlaneGeometry(200, RH), rm, v3(RX0 - 100, RH / 2, -465), [0, 0, 0]);
  envMesh(new THREE.PlaneGeometry(200, RH), rm, v3(RX0 - 100, RH / 2, -165), [0, Math.PI, 0]);
  envMesh(new THREE.PlaneGeometry(200, 300), std({ map: ceilTex, roughness: 1 }), v3(RX0 - 100, RH, -315), [Math.PI / 2, 0, 0]);
  const cub = std({ map: cubeTex, roughness: 0.95 });
  for (let i = 0; i < 4; i++) { envMesh(new THREE.BoxGeometry(70, 60, 2.5), cub, v3(RX0 - 60 - (i % 2) * 70, 30, -270 - Math.floor(i / 2) * 70)); envMesh(new THREE.BoxGeometry(2.5, 60, 66), cub, v3(RX0 - 25 - (i % 2) * 70, 30, -305 - Math.floor(i / 2) * 70)); }
  envMesh(new THREE.PlaneGeometry(60, 20), new THREE.MeshBasicMaterial({ color: 0xffffff }), v3(RX0 - 100, RH - 0.5, -300), [Math.PI / 2, 0, 0]);
  // drop-tile ceiling
  const ct = ceilTex.clone(); ct.needsUpdate = true; ct.repeat.set((RX1 - RX0) / 24, (RZ1 - RZ0) / 48);
  envMesh(new THREE.PlaneGeometry(RX1 - RX0, RZ1 - RZ0), std({ map: ct, roughness: 1 }), v3((RX0 + RX1) / 2, RH, 0), [Math.PI / 2, 0, 0]);
  // fluorescent tube fixtures (rows along z)
  const fx = []; const tubeMat = new THREE.MeshBasicMaterial({ color: 0xffffff }); const fixMat = std({ color: 0xdcdcd8, roughness: 0.5 });
  for (const x of [-170, -60, 60, 180, 290]) for (let z = -400; z <= 400; z += 100) { const b = new THREE.BoxGeometry(10, 2, 92); b.translate(x, RH - 1.2, z); fx.push(b); }
  envMesh(mergeGeometries(fx), fixMat);
  const tb = []; for (const x of [-170, -60, 60, 180, 290]) for (let z = -400; z <= 400; z += 100) for (const dx of [-2.5, 2.5]) { const g = new THREE.CylinderGeometry(0.8, 0.8, 88, 8); g.rotateX(Math.PI / 2); g.translate(x + dx, RH - 2.6, z); tb.push(g); }
  envMesh(mergeGeometries(tb), tubeMat);
  // exposed ducts and conduit
  const duct = std({ color: 0xb9bcc0, metalness: 0.7, roughness: 0.4 });
  { const g = new THREE.CylinderGeometry(9, 9, RZ1 - RZ0, 20); g.rotateX(Math.PI / 2); envMesh(g, duct, v3(-215, RH - 16, 0)); }
  { const g = new THREE.BoxGeometry(14, 10, RZ1 - RZ0); envMesh(g, duct, v3(235, RH - 9, 0)); }
  const cd = []; for (const [x, y] of [[-245, RH - 6], [-240, RH - 9], [250, RH - 20]]) { const g = new THREE.CylinderGeometry(0.6, 0.6, RZ1 - RZ0, 6); g.rotateX(Math.PI / 2); g.translate(x, y, 0); cd.push(g); }
  { const g = new THREE.CylinderGeometry(0.6, 0.6, RH - 40, 6); g.translate(RX0 + 3, (RH + 40) / 2, -140); cd.push(g); }
  envMesh(mergeGeometries(cd), std({ color: 0x9da1a5, metalness: 0.8, roughness: 0.35 }));
  // banner on the back wall
  const bw = 230, bh = bw * 820 / 2048; const ban = envMesh(new THREE.PlaneGeometry(bw, bh, 24, 6), std({ map: bannerTex, roughness: 0.75, side: THREE.DoubleSide }), v3(RX0 + 2.5, 82, 20), [0, Math.PI / 2, 0], 1);
  { const p = ban.geometry.attributes.position; for (let i = 0; i < p.count; i++) { const x = p.getX(i), y = p.getY(i); p.setZ(i, Math.sin(x * 0.09) * 0.5 + Math.sin(y * 0.2 + x * 0.03) * 0.35); } ban.geometry.computeVertexNormals(); }
  // yellow steel column + step ladder
  const yel = std({ color: 0xe8b81a, roughness: 0.5 }); envMesh(new THREE.BoxGeometry(10, RH, 10), yel, v3(-120, RH / 2, -175), null, 2);
  { const lad = std({ color: 0xd2431c, roughness: 0.55 }); const L = []; const H = 72;
    for (const [dz, back] of [[-9, 0], [9, 0]]) { const r1 = new THREE.BoxGeometry(1.2, H, 3); r1.rotateZ(0.13); r1.translate(-121 + 15, H / 2, -150 + dz); L.push(r1); const r2 = new THREE.BoxGeometry(1.2, H, 2); r2.rotateZ(-0.13); r2.translate(-121 + 15 + 18, H / 2, -150 + dz); L.push(r2); }
    for (let i = 1; i < 5; i++) { const s = new THREE.BoxGeometry(5, 1, 18); s.translate(-121 + 15 + 4.6 - i * 0.0 + (H - i * 14) * 0.13 * 0 + i * 1.7, i * 14, -150); L.push(s); }
    const top = new THREE.BoxGeometry(14, 2, 20); top.translate(-121 + 15 + 9, H + 1, -150); L.push(top);
    envMesh(mergeGeometries(L), lad, null, null, 2); }
  // workbench, tool carts, fridge, tires (low poly)
  const red = std({ color: 0xa3201b, roughness: 0.45, metalness: 0.3 }), steelM = std({ color: 0x5b5f64, roughness: 0.5, metalness: 0.6 }), wood = std({ color: 0x8b6b45, roughness: 0.8 }), white = std({ color: 0xf1f1ee, roughness: 0.35 }), rubber = std({ color: 0x151517, roughness: 0.9 });
  envMesh(new THREE.BoxGeometry(30, 2, 96), wood, v3(RX0 + 16, 36, -60), null, 2);
  envMesh(new THREE.BoxGeometry(28, 34, 92), steelM, v3(RX0 + 16, 17, -60), null, 2);
  envMesh(new THREE.BoxGeometry(18, 40, 30), red, v3(RX0 + 30, 20, -125), null, 2); envMesh(new THREE.BoxGeometry(18, 10, 30), red, v3(RX0 + 30, 45, -125), null, 2);
  envMesh(new THREE.BoxGeometry(18, 34, 26), red, v3(-40, 18, -150), null, 2);
  envMesh(new THREE.BoxGeometry(28, 66, 28), white, v3(RX0 + 16, 33, 200), null, 2);
  envMesh(new THREE.BoxGeometry(0.6, 20, 1.2), steelM, v3(RX0 + 30.5, 46, 190));
  for (let i = 0; i < 3; i++) { const g = new THREE.TorusGeometry(10.5, 3.6, 8, 20); g.rotateX(Math.PI / 2); envMesh(g, rubber, v3(-90, 3.6 + i * 7.2, 120), null, 2); }
  { const g = new THREE.TorusGeometry(12, 3.5, 8, 20); envMesh(g, rubber, v3(-125, 15.5, 150), [0, 0.5, 0], 2); }
  envMesh(new THREE.BoxGeometry(22, 14, 16), std({ color: 0x2c3e66, roughness: 0.6 }), v3(-140, 7, 20), null, 2);
}
// motorcycle lift table (black diamond plate) under the bike: bike rests on it (not selectable)
const LIFT_H = 7.5;
{ const deck = std({ map: plateTex, roughness: 0.45, metalness: 0.8, color: 0x9a9a9a });
  envMesh(new THREE.BoxGeometry(28, 2, 94), deck, v3(0, LIFT_H - 1, 6), null, 2);
  envMesh(new THREE.BoxGeometry(24, LIFT_H - 2, 80), std({ color: 0x1a1b1d, roughness: 0.6, metalness: 0.5 }), v3(0, (LIFT_H - 2) / 2, 6), null, 2);
  const ramp = new THREE.BoxGeometry(24, 1.2, 30); ramp.rotateX(-0.22); envMesh(ramp, deck, v3(0, LIFT_H / 2, -54), null, 2);
  envMesh(new THREE.BoxGeometry(8, 7, 10), std({ color: 0x1a1b1d }), v3(0, LIFT_H + 3.5, 58), null, 2); }

// ---------- materials ----------
const MAT = {
  paint: () => std({ color: 0x08090a, roughness: 0.18, metalness: 0.35, envMapIntensity: 1.4 }),
  paint2: () => std({ color: 0x08090a, roughness: 0.2, metalness: 0.35, side: THREE.DoubleSide }),
  frame: () => std({ color: 0x0c0d0e, roughness: 0.3, metalness: 0.4 }),
  satin: () => std({ color: 0x151618, roughness: 0.55, metalness: 0.4 }),
  chrome: () => std({ color: 0xf0f2f5, roughness: 0.08, metalness: 1 }),
  alu: () => std({ color: 0xc7cacd, roughness: 0.35, metalness: 0.9 }),
  aluD: () => std({ color: 0x9da1a6, roughness: 0.5, metalness: 0.8 }),
  rubber: () => std({ color: 0x141416, roughness: 0.92, metalness: 0 }),
  black: () => std({ color: 0x1b1c1f, roughness: 0.6, metalness: 0.2 }),
  seat: () => std({ color: 0x1a1512, roughness: 0.7, metalness: 0 }),
  glass: () => std({ color: 0xfff7e0, roughness: 0.1, metalness: 0.2, emissive: 0x333022 }),
  red: () => std({ color: 0x8a0f0f, roughness: 0.3, emissive: 0x220000 }),
  coat: () => std({ color: 0x232426, roughness: 0.75, metalness: 0.3 }),
};

// ---------- geometry helpers ----------
const Yup = v3(0, 1, 0);
function cylBetween(a, b, r, seg = 14, r2 = r) { const d = b.clone().sub(a), L = d.length(); const g = new THREE.CylinderGeometry(r2, r, L, seg); g.applyQuaternion(new THREE.Quaternion().setFromUnitVectors(Yup, d.normalize())); const m = a.clone().add(b).multiplyScalar(0.5); g.translate(m.x, m.y, m.z); return g; }
function tubeG(pts, r, seg = 40, rs = 10) { return new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts, false, 'centripetal'), seg, r, rs, false); }
function box(w, h, d, p) { const g = new THREE.BoxGeometry(w, h, d); g.translate(p.x, p.y, p.z); return g; }
function cylX(r, w, p, seg = 28) { const g = new THREE.CylinderGeometry(r, r, w, seg); g.rotateZ(Math.PI / 2); g.translate(p.x, p.y, p.z); return g; }
function helixG(a, b, r, turns, wire) { const d = b.clone().sub(a), L = d.length(); const pts = []; const N = Math.round(turns * 18); for (let i = 0; i <= N; i++) { const t = i / N, an = t * turns * Math.PI * 2; pts.push(v3(Math.cos(an) * r, t * L, Math.sin(an) * r)); } const g = new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), N, wire, 5, false); g.applyQuaternion(new THREE.Quaternion().setFromUnitVectors(Yup, d.normalize())); g.translate(a.x, a.y, a.z); return g; }
const mirror = (fn) => [fn(1), fn(-1)];
const P2 = (z, y, x = 0) => v3(x, y, z);

// ---------- geometry solver ----------
const NB = { z: 47.0, y: 27.5 }; const R0 = 27 * DEG; const HEAD = 7.0;
const U = v3(0, Math.cos(R0), -Math.sin(R0)), D = U.clone().negate(), PF = v3(0, Math.sin(R0), Math.cos(R0));
const RR = 26.57 / 2;
function solve(cfg) {
  const Rf = cfg.wheel === '21' ? 26.9 / 2 : 26.4 / 2;
  const over = { spr0: 0, spr2: 2, spr4: 4, spr6: 6, tele: 0 }[cfg.front];
  const tele = cfg.front === 'tele';
  const Lf = tele ? 17.04 : 17.3 + over, off = tele ? 1.95 : 1.0;
  const nb = P2(NB.z, NB.y);
  const fa = nb.clone().addScaledVector(D, Lf).addScaledVector(PF, off);
  const ra = cfg.rear === 'ht' ? P2(-3, RR + 0.9) : P2(0, RR);
  const dz = fa.z - ra.z, dy = fa.y - ra.y, rho = Math.hypot(dz, dy), phi = Math.atan2(dy, dz);
  const a = phi - Math.asin((Rf - RR) / rho);   // frame rotation (x-axis); negative = nose up
  const toW = (p) => { const q = p.clone().sub(ra); const y = q.y * Math.cos(a) - q.z * Math.sin(a), z = q.y * Math.sin(a) + q.z * Math.cos(a); return v3(p.x, y + RR, z); };
  const faW = toW(fa), nbW = toW(nb);
  const uW = v3(0, U.y * Math.cos(a) - U.z * Math.sin(a), U.y * Math.sin(a) + U.z * Math.cos(a));
  const t = nbW.y / uW.y; const gz = nbW.z - uW.z * t; const trail = gz - faW.z;
  const rake = Math.atan2(-uW.z, uW.y) / DEG;
  const seatPt = cfg.seat === 'solo' ? P2(8.5, 29.6) : P2(9, 29.3); if (cfg.rear === 'sa') seatPt.y += 3.0;
  const seatH = toW(seatPt).y;
  const lowW = Math.min(toW(P2(38, 5.9)).y, toW(P2(22, 5.9)).y);
  return { a, ra, fa, Rf, Lf, off, over, tele, rake, trail, wb: faW.z - toW(ra).z, seatH, neckH: toW(nb.clone().addScaledVector(U, HEAD)).y, clear: lowW };
}

// ---------- parts ----------
const bike = new THREE.Group(); bike.name = 'bike'; scene.add(bike);
const chassis = new THREE.Group(); bike.add(chassis);
const parts = {}; // id -> { obj, explode: Vector3, info }
let cfg = { ...PRESET }; let G = solve(cfg);
function addPart(id, list, explode) {
  const grp = new THREE.Group(); grp.name = id; const byMat = new Map();
  for (const [g, mk] of list) { if (!byMat.has(mk)) byMat.set(mk, []); const gg = g.index ? g.toNonIndexed() : g; ['uv', 'uv1', 'tangent'].forEach(k => gg.deleteAttribute(k)); if (!gg.attributes.normal) gg.computeVertexNormals(); byMat.get(mk).push(gg); }
  for (const [mk, gs] of byMat) { const m = new THREE.Mesh(gs.length > 1 ? mergeGeometries(gs) : gs[0], MAT[mk]()); m.castShadow = m.receiveShadow = true; m.userData.partId = id; grp.add(m); }
  chassis.add(grp); parts[id] = { obj: grp, explode: explode || v3(0, 0, 0) };
}
function frameParts() {
  const nb = P2(NB.z, NB.y), nt = nb.clone().addScaledVector(U, HEAD);
  const L = [];
  L.push([cylBetween(nb.clone().addScaledVector(U, -0.6), nt.clone().addScaledVector(U, 0.6), 1.05, 20), 'frame']);
  const bbEnd = P2(15, 30.3);
  L.push([tubeG([nt.clone().addScaledVector(PF, -0.5), P2(34, 32.4), P2(24, 31.4), bbEnd], 0.75), 'frame']);
  for (const s of [1, -1]) {
    L.push([tubeG([nb.clone().add(v3(s * 0.9, -0.5, -0.4)), P2(44.5, 21, s * 2.6), P2(42.5, 10, s * 3.6), P2(40, 6.6, s * 3.8), P2(36, 6.0, s * 3.8), P2(23, 6.0, s * 3.8), P2(20.2, 7.0, s * 3.8)], 0.56, 50), 'frame']);
    L.push([tubeG([P2(20.2, 7.0, s * 3.8), P2(20.4, 13.6, s * 3.9), P2(18.5, 24, s * 3.4), P2(16, 29.6, s * 2.2), bbEnd.clone().add(v3(s * 0.6, -0.3, 0))], 0.56, 40), 'frame']);
  }
  L.push([cylX(0.55, 7.8, P2(20.5, 13.6)), 'frame']); L.push([cylX(0.45, 7.6, P2(40.5, 8)), 'frame']);
  addPart('frame', L, v3(0, 0, 0));
  const R = [];
  if (cfg.rear === 'ht') { const ax = P2(-3, RR + 0.9);
    for (const s of [1, -1]) { const x = s * 4.2;
      R.push([tubeG([P2(20.2, 7.4, s * 3.8), P2(14, 9.5, x), P2(3, 12.6, x), P2(-1.5, ax.y - 0.6, x)], 0.56, 30), 'frame']);
      R.push([tubeG([P2(16.5, 28.8, s * 2.4), P2(10, 25.5, x * 0.95), P2(2, 19.5, x), P2(-1.8, ax.y + 1.4, x)], 0.56, 30), 'frame']);
      const pl = new THREE.Shape([[-3.2, -1.6], [2.4, -1.4], [3.0, 2.6], [-2.4, 3.0]].map(p => new THREE.Vector2(p[0], p[1]))); const pg = new THREE.ExtrudeGeometry(pl, { depth: 0.375, bevelEnabled: false }); pg.rotateY(-Math.PI / 2); pg.translate(x + (s > 0 ? 0.19 : 0.19), ax.y, ax.z); R.push([pg, 'frame']);
    }
    R.push([cylBetween(P2(8, 23.0, 3.9), P2(8, 23.0, -3.9), 0.4), 'frame']); R.push([cylBetween(P2(9, 10.8, 4.2), P2(9, 10.8, -4.2), 0.45), 'frame']);
    addPart('rearHT', R, v3(0, 0, -14));
  } else { const ax = P2(0, RR);
    for (const s of [1, -1]) { R.push([tubeG([P2(16, 29.6, s * 2.2), P2(6, 30.2, s * 3.6), P2(-5, 30.4, s * 3.6)], 0.5), 'frame']); R.push([cylBetween(P2(4, 30.2, s * 3.6), P2(-1, 26.8, s * 4.3), 0.45), 'frame']); }
    addPart('rearHT', R, v3(0, 6, -10));
    const S = []; for (const s of [1, -1]) { S.push([box(1.2, 1.6, 20.5, P2(10.2, 13.45, s * 4.4)), 'frame']); } S.push([cylX(0.7, 9.4, P2(20.5, 13.6)), 'frame']); S.push([box(8.8, 1.2, 1.5, P2(16, 13.5)), 'frame']);
    addPart('swingarm', S, v3(0, -6, -8));
    const K = []; for (const s of [1, -1]) { const a = P2(1.4, 14.6, s * 4.9), b = P2(-0.6, 27.4, s * 4.6); K.push([cylBetween(a, b, 0.55), 'chrome']); K.push([helixG(a.clone().lerp(b, 0.25), a.clone().lerp(b, 0.85), 1.15, 7, 0.27), 'satin']); }
    addPart('shocks', K, v3(0, 4, -12));
  }
}
function engineParts() {
  const crank = P2(31, 14.5), tilt = 10 * DEG, ax = v3(0, Math.cos(tilt), Math.sin(tilt));
  const C = []; // crankcase
  const prof = new THREE.Shape([[-9, -6], [7.5, -6], [9.6, -3], [9.8, 1.8], [7.5, 3.5], [-6, 3.5], [-9.5, 2], [-10.5, -2]].map(p => new THREE.Vector2(p[0], p[1])));
  const cg = new THREE.ExtrudeGeometry(prof, { depth: 11.6, bevelEnabled: true, bevelThickness: 0.6, bevelSize: 0.6, bevelSegments: 3, curveSegments: 10 }); cg.rotateY(Math.PI / 2); cg.translate(-6.1, 0, 0); cg.translate(0, crank.y, crank.z); C.push([cg, 'alu']);
  C.push([cylX(4.0, 1.6, P2(33.5, 14.2, -6.9), 36), 'alu']); C.push([cylX(3.1, 0.6, P2(33.5, 14.2, -7.9), 36), 'aluD']);
  C.push([cylX(4.6, 1.6, P2(27.5, 13.5, 6.9), 36), 'alu']); C.push([cylX(3.2, 0.6, P2(27.5, 13.5, 7.9), 36), 'aluD']); C.push([cylX(1.4, 1.2, P2(36, 16.5, 6.9), 20), 'alu']);
  C.push([box(9, 1.2, 15, P2(30, 8.0)), 'aluD']);
  addPart('engCase', C, v3(0, -10, 0));
  const T = []; T.push([box(11.2, 6.5, 6.5, P2(23.4, 12.5)), 'aluD']); T.push([cylX(0.35, 2.2, P2(22.8, 10.8, -6.8)), 'chrome']); T.push([cylX(2.2, 1.0, P2(22.6, 11.5, -6.6), 24), 'alu']);
  addPart('trans', T, v3(0, -6, -10));
  const E = []; const base = crank.clone().addScaledVector(ax, 3.5);
  const cylBlk = (len, w, d, y0) => { const g = new THREE.BoxGeometry(w, len, d); g.translate(0, y0 + len / 2, 0); g.rotateX(tilt); g.translate(base.x, base.y, base.z); return g; };
  E.push([cylBlk(5.6, 9.2, 4.2, 0), 'aluD']);
  for (let i = 0; i < 7; i++) E.push([cylBlk(0.18, 11.4, 6.8, 0.5 + i * 0.75), 'alu']);
  E.push([cylBlk(3.2, 10.2, 5.2, 5.6), 'aluD']); for (let i = 0; i < 4; i++) E.push([cylBlk(0.18, 11.8, 7.2, 5.9 + i * 0.7), 'alu']);
  { const cc = cylX(1.6, 11.6, v3(0, 0, 0), 28); cc.translate(0, 9.6, 0); cc.rotateX(tilt); cc.translate(base.x, base.y, base.z); E.push([cc, 'alu']); }
  { const cc = cylX(1.9, 1.0, v3(6.3, 9.6, 0), 28); cc.rotateX(tilt); cc.translate(base.x, base.y, base.z); E.push([cc, 'alu']); const c2 = cylX(1.9, 1.0, v3(-6.3, 9.6, 0), 28); c2.rotateX(tilt); c2.translate(base.x, base.y, base.z); E.push([c2, 'alu']); }
  addPart('engTop', E, v3(0, 12, 2));
  const K = []; for (const s of [1, -1]) { const c = P2(26.8, 22.3, s * 2.4); K.push([cylBetween(P2(28.8, 22.6, s * 2.4), c, 0.9), 'black']); K.push([box(2.4, 3.0, 2.6, c), 'alu']); K.push([cylX(1.3, 0.6, P2(26.8, 24.3, s * 2.4), 18), 'aluD']); K.push([cylBetween(P2(25.3, 22.1, s * 2.4), P2(23.2, 21.8, s * 2.4), 1.2, 18, 1.55), 'chrome']); }
  addPart('carbs', K, v3(0, 4, -12));
}
function exhaustPart() {
  const L = []; const r = 0.75;
  for (const s of [1, -1]) { const port = P2(38.8, 23.3, s * 2.6);
    let pts;
    if (cfg.exhaust === 'shot') { const yOff = s > 0 ? 0 : 1.9; pts = [port, P2(41.2, 21, s * 2.9), P2(41.6, 15, 5.2), P2(38.5, 9.2 + yOff, 6.6), P2(30, 8.6 + yOff, 7.2), P2(12, 9.8 + yOff, 7.4), P2(-6, 11.2 + yOff, 7.4)]; }
    else { const end = cfg.exhaust === 'fish' ? -4 : -7; pts = [port, P2(41.2, 21, s * 3.0), P2(41.8, 15, s * 4.3), P2(39.5, 10.6, s * 5.6), P2(32, 9.8, s * 6.4), P2(18, 10.6, s * 6.9), P2(end, 12.6, s * 7.0)]; }
    L.push([tubeG(pts, r, 80, 12), 'coat']);
    const end = pts[pts.length - 1], prev = pts[pts.length - 2];
    if (cfg.exhaust === 'fish') { const d = end.clone().sub(prev).normalize(); const m = end.clone(); L.push([cylBetween(m.clone().addScaledVector(d, -12), m, 0.92, 16), 'coat']);
      const f = new THREE.Shape([[0, -0.9], [7.1, -2.8], [7.1, 2.8], [0, 0.9]].map(p => new THREE.Vector2(p[0], p[1]))); const fg = new THREE.ExtrudeGeometry(f, { depth: 0.8, bevelEnabled: true, bevelSize: 0.3, bevelThickness: 0.3, bevelSegments: 2 }); fg.translate(0, 0, -0.4); fg.rotateY(Math.PI / 2); fg.rotateX(Math.atan2(d.y, -d.z)); fg.rotateY(Math.PI); fg.translate(m.x, m.y, m.z); L.push([fg, 'chrome']); }
    else L.push([cylBetween(end.clone().addScaledVector(end.clone().sub(prev).normalize(), -0.2), end.clone().addScaledVector(end.clone().sub(prev).normalize(), 0.3), r * 0.98, 16), 'black']);
    L.push([box(2.2, 2.2, 0.4, port), 'chrome']);
  }
  addPart('exhaust', L, v3(0, -4, 10));
}
function wheelGeo(R, tireW, rimR, rimW, hubR, hubW, spokes, center) {
  const L = [];
  const tire = new THREE.TorusGeometry(R - tireW / 2, tireW / 2, 16, 64); tire.scale(1, 1, 1); tire.rotateY(Math.PI / 2); tire.translate(center.x, center.y, center.z); L.push([tire, 'rubber']);
  const tread = []; for (let i = 0; i < 60; i++) { const a = i / 60 * Math.PI * 2; const g = new THREE.BoxGeometry(tireW * 0.5, 0.18, 0.35); g.translate(0, R - 0.02, 0); g.rotateX(a); g.translate(center.x, center.y, center.z); tread.push(g); } L.push([mergeGeometries(tread), 'rubber']);
  const rim = new THREE.CylinderGeometry(rimR, rimR, rimW, 64, 1, true); rim.rotateZ(Math.PI / 2); rim.translate(center.x, center.y, center.z); L.push([rim, 'paint']);
  const rimIn = new THREE.TorusGeometry(rimR - 0.25, 0.32, 8, 64); rimIn.rotateY(Math.PI / 2); rimIn.translate(center.x, center.y, center.z); L.push([rimIn, 'paint']);
  L.push([cylX(hubR, hubW, center, 28), 'paint']);
  const sp = []; for (let i = 0; i < spokes; i++) { const a = i / spokes * Math.PI * 2, s = i % 2 ? 1 : -1; const h = v3(center.x + s * hubW * 0.42, center.y + Math.cos(a + 0.25 * s) * hubR * 0.9, center.z + Math.sin(a + 0.25 * s) * hubR * 0.9); const r = v3(center.x + s * 0.3, center.y + Math.cos(a) * (rimR - 0.5), center.z + Math.sin(a) * (rimR - 0.5)); sp.push(cylBetween(h, r, 0.07, 4)); }
  L.push([mergeGeometries(sp), 'chrome']);
  return L;
}
function wheelParts() {
  const fa = G.fa, ra = G.ra;
  addPart('fWheel', cfg.wheel === '21' ? wheelGeo(G.Rf, 3.0, 10.7, 2.15, 1.7, 3.27, 40, fa) : wheelGeo(G.Rf, 3.5, 9.7, 1.85, 2.6, 4.6, 36, fa), v3(0, 0, 16));
  addPart('rWheel', wheelGeo(RR, 4.25, 9.25, 2.15, 2.4, 5.6, 36, ra), v3(0, 0, -16));
  const B = [ [cylX(4.1, 1.8, ra.clone().add(v3(3.5, 0, 0)), 36), 'satin'], [cylX(3.0, 0.4, ra.clone().add(v3(4.5, 0, 0)), 36), 'alu'] ];
  const arm = new THREE.BoxGeometry(0.4, 4.2, 0.7); arm.translate(4.7, ra.y - 3.5, ra.z + 1.2); B.push([arm, 'satin']);
  B.push([cylBetween(ra.clone().add(v3(4.7, -5.4, 1.4)), P2(20, 8.5, 6.2), 0.12, 6), 'black']);
  addPart('rBrake', B, v3(8, 0, -6));
  const fs = P2(22.5, 11.5, -5.0), rsC = ra.clone().add(v3(-5.0, 0, 0)), rf = 1.7, rr2 = 3.39; const C = [];
  C.push([cylX(rf, 0.35, fs, 24), 'satin']); C.push([cylX(rr2, 0.3, rsC, 40), 'satin']);
  const dz = fs.z - rsC.z, dy = fs.y - rsC.y, d = Math.hypot(dz, dy), an = Math.atan2(dy, dz), off = Math.asin((rr2 - rf) / d);
  for (const sgn of [1, -1]) { const nA = an + sgn * (Math.PI / 2 + off) * 1; const nx = Math.cos(an + sgn * (Math.PI / 2 - off)), ny = Math.sin(an + sgn * (Math.PI / 2 - off));
    const pA = v3(-5.0, rsC.y + ny * rr2, rsC.z + nx * rr2), pB = v3(-5.0, fs.y + ny * rf, fs.z + nx * rf); C.push([cylBetween(pA, pB, 0.22, 6), 'satin']); }
  C.push([new THREE.TorusGeometry(rr2, 0.22, 6, 48).rotateY(Math.PI / 2).translate(rsC.x, rsC.y, rsC.z), 'satin']);
  C.push([new THREE.TorusGeometry(rf, 0.22, 6, 24).rotateY(Math.PI / 2).translate(fs.x, fs.y, fs.z), 'satin']);
  addPart('drive', C, v3(-8, 0, -4));
}
function frontParts() {
  const nb = P2(NB.z, NB.y), nt = nb.clone().addScaledVector(U, HEAD), fa = G.fa; const L = [];
  let topClamp;
  if (G.tele) {
    const tt = nt.clone().addScaledVector(U, 1.6).addScaledVector(PF, G.off), bt = nb.clone().addScaledVector(U, -0.8).addScaledVector(PF, G.off);
    for (const s of [1, -1]) { const top = tt.clone().add(v3(s * 3.6, 0, 0)), bot = fa.clone().add(v3(s * 3.6, 0, 0)), mid = top.clone().lerp(bot, 0.55);
      L.push([cylBetween(top, mid, 0.69, 20), 'chrome']); L.push([cylBetween(mid.clone().addScaledVector(U, 1), bot.clone().addScaledVector(U, -0.8), 0.95, 20), 'satin']); }
    L.push([box(9.6, 0.9, 2.6, tt), 'satin']); L.push([box(9.6, 1.4, 2.8, bt), 'satin']); L.push([cylX(0.4, 8.6, fa), 'chrome']);
    topClamp = tt.clone().addScaledVector(U, 0.5);
    addPart('front', L, v3(0, 0, 14));
    const B = [[cylX(5.87, 0.28, fa.clone().add(v3(2.6, 0, 0)), 48), 'alu'], [box(1.8, 3.4, 4.4, fa.clone().add(v3(3.4, 3.2, -4.0))), 'satin']];
    addPart('fBrake', B, v3(8, 0, 14));
  } else {
    const rp = fa.clone().addScaledVector(PF, -2.5).addScaledVector(U, 0.2); // rocker pivot at rear-leg bottom
    const flb = rp.clone().addScaledVector(PF, 4.2).addScaledVector(U, 0.6);  // front-leg bottom
    const topB = nt.clone().addScaledVector(U, 0.9), botB = nb.clone().addScaledVector(U, -0.7);
    const rlTop = topB.clone().addScaledVector(PF, 0.3);
    for (const s of [1, -1]) { const x = s * 3.3;
      L.push([cylBetween(rlTop.clone().add(v3(x, 0, 0)), rp.clone().add(v3(x, 0, 0)), 0.62, 14, 0.5), 'paint']);  // rear legs (one piece)
      const flTop = flb.clone().addScaledVector(U, (rlTop.clone().sub(rp)).dot(U) - 6.2);
      L.push([cylBetween(flb.clone().add(v3(x, 0, 0)), flTop.clone().add(v3(x, 0, 0)), 0.5, 14), 'paint']);       // front legs 1 in
      // springs: lower (main) and upper (rebound) on the front-leg rods
      const sb = flTop.clone().add(v3(x, 0, 0)), st = topB.clone().addScaledVector(PF, 4.5).add(v3(x, 0, 0));
      L.push([cylBetween(sb, st.clone().addScaledVector(U, 2.2), 0.22, 8), 'chrome']);
      L.push([helixG(sb.clone().addScaledVector(U, 0.4), st.clone().addScaledVector(U, -0.5), 0.72, 9, 0.17), 'chrome']);
      L.push([helixG(st.clone().addScaledVector(U, 0.6), st.clone().addScaledVector(U, 2.0), 0.55, 3, 0.13), 'chrome']);
      // rocker: pivot -> axle -> front leg link
      const rk = tubeG([rp.clone().add(v3(x * 1.08, 0, 0)), fa.clone().add(v3(x * 1.08, 0.2, 0)), flb.clone().add(v3(x * 1.08, 0, 0))], 0.42, 12, 8); L.push([rk, 'paint']);
      for (const q of [rp, flb]) L.push([cylX(0.42, 0.7, q.clone().add(v3(x * 1.2, 0, 0)), 12), 'chrome']);
    }
    L.push([box(7.6, 0.9, 5.8, topB.clone().addScaledVector(PF, 2.2)), 'paint']); L.push([box(7.6, 1.2, 2.4, botB.clone().addScaledVector(PF, 0.3)), 'paint']);
    L.push([box(7.6, 0.6, 1.6, topB.clone().addScaledVector(PF, 4.5).addScaledVector(U, 2.4)), 'paint']);
    L.push([cylX(0.375, 8.6, fa), 'chrome']); L.push([cylX(0.6, 0.6, fa.clone().add(v3(4.4, 0, 0)), 6), 'chrome']);
    topClamp = topB.clone().addScaledVector(U, 0.5);
    addPart('front', L, v3(0, 0, 14));
  }
  // headlight on the lower bracket
  const hl = nb.clone().addScaledVector(PF, 6.2).addScaledVector(U, -1.0); const H = [];
  const shell = new THREE.SphereGeometry(3.0, 24, 12, 0, Math.PI * 2, 0, Math.PI / 2); shell.scale(1, 1.25, 1); shell.rotateX(-Math.PI / 2 + R0 * 0.3); shell.rotateY(Math.PI); shell.translate(hl.x, hl.y, hl.z); H.push([shell, 'paint']);
  const lens = new THREE.CircleGeometry(2.85, 24); lens.rotateY(0); lens.translate(hl.x, hl.y, hl.z + 0.05); H.push([lens, 'glass']);
  H.push([cylBetween(hl.clone().addScaledVector(PF, -2.8), nb.clone().addScaledVector(PF, 1.2).addScaledVector(U, -0.6), 0.3, 8), 'paint']);
  addPart('headlight', H, v3(0, 0, 18));
  return topClamp;
}
function barsParts(topClamp) {
  const L = []; const base = topClamp.clone(); const C = [];
  const riserH = cfg.bars === 'drag' ? 4 : cfg.bars === 'tbar' ? 0 : 1.6;
  for (const s of [1, -1]) if (riserH) L.push([cylBetween(base.clone().add(v3(s * 2.375, 0, 0)), base.clone().add(v3(s * 2.375, riserH, 0)), 0.55, 12), 'paint']);
  const b0 = base.clone().add(v3(0, riserH + 0.4, 0));
  const spec = { ape8: { rise: 8, W: 28.5, cw: 5.5, pb: 6 }, ape12: { rise: 12, W: 32, cw: 4.75, pb: 2 }, drag: { rise: 0.5, W: 30, cw: 6, pb: 1 }, tbar: { rise: 10, W: 30, cw: 0, pb: 2.5 } }[cfg.bars];
  const grips = [];
  if (cfg.bars === 'tbar') {
    L.push([cylBetween(b0.clone().add(v3(0, -0.4, 0)), b0.clone().add(v3(0, spec.rise, -0.5)), 0.75, 14), 'paint']);
    L.push([box(6, 1.4, 1.6, b0.clone().add(v3(0, 0, 0))), 'paint']);
    for (const s of [1, -1]) { const p = [b0.clone().add(v3(0, spec.rise, -0.5)), b0.clone().add(v3(s * 6, spec.rise + 0.4, -1.2)), b0.clone().add(v3(s * (spec.W / 2 - 4.5), spec.rise + 0.6, -spec.pb)), b0.clone().add(v3(s * spec.W / 2, spec.rise + 0.6, -spec.pb))]; L.push([tubeG(p, 0.5, 30, 10), 'paint']); grips.push([p[2], p[3]]); }
  } else {
    for (const s of [1, -1]) { const h = spec.rise, cw = spec.cw / 2;
      const p = cfg.bars === 'drag' ? [b0.clone(), b0.clone().add(v3(s * 6, 0, 0)), b0.clone().add(v3(s * 10.5, 0.2, -0.4)), b0.clone().add(v3(s * (spec.W / 2 - 4.5), 0.4, -spec.pb)), b0.clone().add(v3(s * spec.W / 2, 0.4, -spec.pb))]
        : [b0.clone(), b0.clone().add(v3(s * cw, 0, 0)), b0.clone().add(v3(s * (cw + 0.4), h * 0.55, -spec.pb * 0.08)), b0.clone().add(v3(s * (cw + 1.6), h, -spec.pb * 0.35)), b0.clone().add(v3(s * (cw + 4.0), h - 0.2, -spec.pb * 0.75)), b0.clone().add(v3(s * (spec.W / 2 - 4.5), h - 0.6, -spec.pb)), b0.clone().add(v3(s * spec.W / 2, h - 0.6, -spec.pb))];
      L.push([tubeG(p, 0.5, 60, 10), 'paint']); grips.push([p[p.length - 2], p[p.length - 1]]); }
  }
  addPart('bars', L, v3(0, 10, 4));
  for (const [a, b] of grips) { const s = Math.sign(b.x); C.push([cylBetween(a.clone().add(v3(s * 0.4, 0, 0)), b.clone().add(v3(s * 0.3, 0, 0)), 0.68, 14), 'rubber']);
    const lv = a.clone().add(v3(s * 0.8, 0, 0)); C.push([box(1.2, 1.4, 1.6, lv), 'black']); C.push([tubeG([lv.clone().add(v3(0, 0, 0.6)), lv.clone().add(v3(s * 3.5, -0.3, 2.4)), lv.clone().add(v3(s * 6.4, -0.5, 1.8))], 0.17, 10, 6), 'black']);
    C.push([tubeG([lv.clone().add(v3(-s * 0.3, -0.6, 0.3)), lv.clone().add(v3(-s * 3, -6, 1.5)), P2(NB.z - 1, NB.y + 3, s * 2), P2(NB.z - 6, NB.y + 1, s * 1.2)], 0.13, 30, 5), 'black']); }
  addPart('handCtl', C, v3(0, 12, 6));
}
function tankPart() {
  const L = []; let tankC, len, w, h;
  if (cfg.tank === 'stock') { tankC = P2(33.5, 35.0); len = 21; w = 11.5; h = 9.0; }
  else if (cfg.tank === 'pnFrisco') { tankC = P2(36.8, 37.2); len = 16.5; w = 8.5; h = 6.4; }
  else { tankC = P2(36.0, 34.8); len = 16.5; w = 8.5; h = 7.0; }
  const g = new THREE.SphereGeometry(1, 40, 24); const p = g.attributes.position;
  for (let i = 0; i < p.count; i++) { let x = p.getX(i), y = p.getY(i), z = p.getZ(i);
    const t = (z + 1) / 2; const taper = cfg.tank === 'stock' ? 0.85 + 0.15 * t : 0.62 + 0.38 * Math.sin(Math.min(1, t * 1.15) * Math.PI * 0.62);
    x *= w / 2 * taper; y = y * h / 2 * (cfg.tank === 'stock' ? 1 : (0.75 + 0.25 * t)); if (y < -h * 0.18) y = -h * 0.18 + (y + h * 0.18) * 0.25; z *= len / 2; p.setXYZ(i, x, y, z); }
  g.computeVertexNormals(); g.rotateX(cfg.tank === 'pnFrisco' ? -0.06 : -0.03); g.translate(tankC.x, tankC.y, tankC.z); L.push([g, 'paint']);
  L.push([cylBetween(tankC.clone().add(v3(0, h * 0.42, len * 0.12)), tankC.clone().add(v3(0, h * 0.42 + 0.8, len * 0.12)), 1.1, 20), 'chrome']);
  L.push([cylBetween(tankC.clone().add(v3(1.6, -h * 0.2, -len * 0.18)), tankC.clone().add(v3(1.6, -h * 0.2 - 1.3, -len * 0.2)), 0.3, 8), 'chrome']);
  if (cfg.tank === 'pnFrisco') for (const z of [-5, 5]) L.push([box(1.2, tankC.y - h * 0.2 - 32.2, 1.2, P2(tankC.z + z, (tankC.y - h * 0.2 + 32.6) / 2)), 'frame']);
  addPart('tank', L, v3(0, 14, 2));
}
function seatFenderParts() {
  const ra = G.ra; const L = [];
  const sa = cfg.rear === 'sa' ? 3.0 : 0;
  if (cfg.seat === 'solo') {
    const g = new THREE.SphereGeometry(1, 32, 16); const p = g.attributes.position;
    for (let i = 0; i < p.count; i++) { let x = p.getX(i), y = p.getY(i), z = p.getZ(i); const t = (z + 1) / 2; const wv = 5.6 + 2.6 * (1 - t); p.setXYZ(i, x * wv * (1 - 0.35 * Math.abs(y)), Math.max(y, -0.2) * 1.5, z * 6.2); } g.computeVertexNormals(); g.translate(0, 28.2 + sa, 9.2); L.push([g, 'seat']);
    for (const s of [1, -1]) { const a = P2(5.5, 27.6 + sa, s * 3.6), b = P2(5.0, 22.6 + sa, s * 3.6); L.push([helixG(b, a, 0.8, 6, 0.17), 'chrome']); }
    L.push([cylBetween(P2(14.4, 28.0 + sa), P2(15.6, 29.6 + sa), 0.35, 8), 'chrome']);
  } else {
    const mk = (zc, len, wv, hy) => { const g = new THREE.SphereGeometry(1, 32, 16); const p = g.attributes.position; for (let i = 0; i < p.count; i++) { const x = p.getX(i), y = p.getY(i), z = p.getZ(i); p.setXYZ(i, x * wv, Math.max(y, -0.2) * 1.7, z * len / 2); } g.computeVertexNormals(); g.translate(0, hy, zc); return g; };
    L.push([mk(10.5, 12, 6.2, 28.0 + sa), 'seat']); L.push([mk(-0.5, 10, 5.2, 30.2 + sa), 'seat']);
    for (const s of [1, -1]) L.push([tubeG([P2(-2, 26 + sa, s * 4.2), P2(-5.5, 34 + sa, s * 3.6), P2(-7.0, 44 + sa, s * 2.6), P2(-7.5, 46 + sa, 0)], 0.38, 30, 8), 'paint']);
  }
  addPart('seat', L, v3(0, 12, -2));
  const F = []; const R = RR + 1.0; const a0 = cfg.fender === 'bob' ? 52 : 32, a1 = cfg.fender === 'bob' ? 150 : 196;
  const fg = new THREE.CylinderGeometry(R, R, 6.25, 72, 1, true, a0 * DEG, (a1 - a0) * DEG); fg.rotateZ(Math.PI / 2); fg.translate(ra.x, ra.y, ra.z); F.push([fg, 'paint2']);
  for (const s of [1, -1]) F.push([cylBetween(ra.clone().add(v3(s * 3.4, 0.5, -0.5)), ra.clone().add(v3(s * 3.3, Math.sin(120 * DEG) * R, Math.cos(120 * DEG) * R)), 0.3, 8), 'paint']);
  addPart('fender', F, v3(0, 6, -12));
  const ta = a1 * DEG; const tp = ra.clone().add(v3(0, Math.sin(ta) * (R + 0.3) * 1, Math.cos(ta) * (R + 0.3) * 1));
  // fender arc: point at angle measured from +z toward +y
  const tla = (a1 - 10) * DEG; const tl = ra.clone().add(v3(0, Math.sin(tla) * (R + 0.9), Math.cos(tla) * (R + 0.9)));
  const T = [[box(2.6, 1.6, 2.0, tl), 'black'], [box(2.1, 1.0, 0.3, tl.clone().add(v3(0, 0, -1.1))), 'red'], [box(0.4, 4.4, 7.2, tl.clone().add(v3(5.2, -3.5, 2.2))), 'satin'], [cylBetween(tl.clone().add(v3(1, -0.5, 0)), tl.clone().add(v3(5.0, -2.5, 1.5)), 0.2, 6), 'satin']];
  addPart('tail', T, v3(0, 4, -14));
}
function miscParts() {
  const M = []; const pegY = 12.4;
  for (const s of [1, -1]) { const x = s * 4.2; const peg = P2(24.5, pegY, s * 9.2);
    M.push([box(0.4, 4.5, 2.2, P2(23.8, 9.6, x)), 'paint']); M.push([cylBetween(P2(24.3, pegY, x), peg, 0.5, 14), 'rubber']); M.push([cylBetween(P2(24.3, pegY, x), P2(24.3, pegY, s * 5.4), 0.35, 8), 'chrome']);
    if (s > 0) M.push([tubeG([P2(24.0, pegY, 5.6), P2(27.5, pegY + 0.6, 6.0), P2(30.5, pegY + 1.4, 6.2)], 0.25, 10, 6), 'paint']), M.push([box(1.6, 0.4, 2.2, P2(31.0, pegY + 1.6, 6.4)), 'rubber']);
    else M.push([tubeG([P2(22.8, 11.0, -6.8), P2(25.2, 12.2, -7.0), P2(29.5, pegY + 1.8, -6.6)], 0.25, 10, 6), 'paint']), M.push([cylBetween(P2(29.5, pegY + 1.8, -6.6), P2(29.5, pegY + 1.8, -8.0), 0.35, 8), 'rubber']); }
  addPart('midCtl', M, v3(0, -6, 6));
  const B = []; B.push([box(5.9, 5.5, 4.25, P2(11.0, 19.6)), 'paint']); B.push([box(5.0, 0.6, 3.5, P2(11.0, 22.6)), 'black']);
  const tk = cylX(2.25, 8, P2(12.8, 22.0, 0), 28); B.push([tk, 'paint']); B.push([cylX(2.3, 0.4, P2(12.8, 22.0, 4.1), 28), 'chrome']); B.push([cylX(2.3, 0.4, P2(12.8, 22.0, -4.1), 28), 'chrome']);
  addPart('battery', B, v3(0, 0, -6));
}
function build() {
  for (const id in parts) { const o = parts[id].obj; chassis.remove(o); o.traverse(m => { if (m.isMesh) { m.geometry.dispose(); m.material.dispose(); } }); delete parts[id]; }
  G = solve(cfg);
  frameParts(); engineParts(); exhaustPart(); wheelParts(); const tc = frontParts(); barsParts(tc); tankPart(); seatFenderParts(); miscParts();
  // place chassis so wheels sit on the lift deck
  chassis.position.set(0, 0, 0); chassis.rotation.set(0, 0, 0);
  const pivot = new THREE.Matrix4().makeTranslation(0, RR, 0).multiply(new THREE.Matrix4().makeRotationX(G.a)).multiply(new THREE.Matrix4().makeTranslation(-G.ra.x, -G.ra.y, -G.ra.z));
  chassis.matrixAutoUpdate = false; chassis.matrix.copy(pivot);
  bike.position.set(0, LIFT_H, -(G.wb / 2) - (cfg.rear === 'ht' ? -3 : 0) + 4);
  for (const id in parts) parts[id].base = parts[id].obj.position.clone();
  applyExplode(); applyVisual(); updateStats(); renderGarage(); renderList(); if (sel && !parts[sel]) closeInfo(); else if (sel) openInfo(sel);
}

// ---------- names for parts list ----------
const ORDER = ['frame', 'rearHT', 'swingarm', 'shocks', 'front', 'bars', 'handCtl', 'midCtl', 'tank', 'seat', 'fender', 'engTop', 'engCase', 'trans', 'carbs', 'exhaust', 'fWheel', 'rWheel', 'fBrake', 'rBrake', 'drive', 'battery', 'headlight', 'tail'];
function cardFor(id) {
  if (id === 'rearHT') return cfg.rear === 'ht' ? SPECS.rearHT : { sys: 'Frame', name: 'Stock rear frame loop & shock mounts', fn: 'Stock seat rails and upper shock mounts (kept with the swingarm).', specs: [{ k: 'Source frame', v: 'Stock 2F0 frame, rear section', st: '1', s: ['SM'] }] };
  if (id === 'swingarm') return SPECS.rearSA;
  const d = dynSpecs(id, cfg, G); const b = SPECS[id] || {};
  return d ? { sys: b.sys, ...d } : b;
}

// ---------- selection / isolate / x-ray / explode ----------
let sel = null, iso = false, xray = false, explode = 0;
function applyVisual() {
  for (const id in parts) parts[id].obj.traverse(m => { if (!m.isMesh) return; const mt = m.material; let op = 1;
    if (iso && sel && id !== sel) op = 0.06; else if (xray && id !== sel) op = 0.22;
    mt.transparent = op < 1; mt.opacity = op; mt.depthWrite = op >= 1; m.castShadow = op >= 1;
    mt.emissive && mt.emissive.setHex(id === sel ? 0x4a2200 : (mt.userData.e0 ?? (mt.userData.e0 = mt.emissive.getHex(), mt.userData.e0)));
    mt.needsUpdate = true; });
}
function applyExplode() { for (const id in parts) { const p = parts[id]; p.obj.position.copy(p.base || v3()).addScaledVector(p.explode, explode); } }
const ray = new THREE.Raycaster(), mouse = new THREE.Vector2(); let downAt = null;
canvas.addEventListener('pointerdown', e => { downAt = e.button === 0 ? [e.clientX, e.clientY] : null; });
canvas.addEventListener('pointerup', e => { if (e.button !== 0 || !downAt || Math.hypot(e.clientX - downAt[0], e.clientY - downAt[1]) > 6) return; const r = canvas.getBoundingClientRect(); mouse.set((e.clientX - r.left) / r.width * 2 - 1, -(e.clientY - r.top) / r.height * 2 + 1); ray.setFromCamera(mouse, camera);
  const hits = ray.intersectObjects(bike.children, true).filter(h => h.object.userData.partId && (!iso || h.object.userData.partId === sel || !sel) && h.object.material.opacity > 0.1);
  if (hits.length) select(hits[0].object.userData.partId); else if (!iso) { select(null); } });
const $ = (id) => document.getElementById(id);
function badge(st) { return { v: '<span class="badge ok">✓ verified</span>', 1: '<span class="badge one">1 source</span>', d: '<span class="badge calc">calculated</span>', e: '<span class="badge est">estimate</span>' }[st] || ''; }
function srcLinks(ids) { return (ids || []).map(s => SOURCES[s] ? (SOURCES[s].u ? '<a href="' + SOURCES[s].u + '" target="_blank" rel="noopener" title="' + SOURCES[s].t.replace(/"/g, '') + '">' + s + '</a>' : '<span title="' + SOURCES[s].t + '">' + s + '</span>') : s).join(' · '); }
function openInfo(id) { const c = cardFor(id); $('infoSys').textContent = c.sys || ''; $('infoName').textContent = c.name || id; $('infoFn').textContent = c.fn || '';
  $('infoSpecs').innerHTML = (c.specs || []).map(s => '<div class="spec"><div class="k">' + s.k + ' ' + badge(s.st) + '</div><div class="v">' + s.v + '</div>' + (s.note ? '<div class="note">' + s.note + '</div>' : '') + (s.s && s.s.length ? '<div class="src">Sources: ' + srcLinks(s.s) + '</div>' : '') + '</div>').join('');
  $('info').hidden = false; $('isoBtn').textContent = iso ? 'Show all' : 'Isolate'; $('isoBtn').classList.toggle('active', iso); }
function closeInfo() { $('info').hidden = true; }
function select(id) { sel = id; if (!id) { iso = false; closeInfo(); } else openInfo(id); applyVisual(); renderList(); $('isoBar').hidden = !iso; if (iso) $('isoName').textContent = cardFor(sel).name; if (id && innerWidth <= 720) document.body.classList.remove('garage-open'); }
function setIso(on) { iso = on && !!sel; applyVisual(); $('isoBar').hidden = !iso; if (iso) $('isoName').textContent = cardFor(sel).name; if (sel) openInfo(sel); if (iso && sel) focusPart(sel); }
function focusPart(id) { const b = new THREE.Box3().setFromObject(parts[id].obj); const c = b.getCenter(v3()), s = b.getSize(v3()).length(); const dir = camera.position.clone().sub(controls.target).normalize(); tween(c.clone().addScaledVector(dir, Math.max(45, s * 2.2)), c); }
$('isoBtn').onclick = () => setIso(!iso); $('backBtn').onclick = () => setIso(false); $('infoClose').onclick = () => select(null);
$('xrayBtn').onclick = () => { xray = !xray; $('xrayBtn').classList.toggle('active', xray); applyVisual(); };
$('explode').oninput = (e) => { explode = +e.target.value; applyExplode(); };
$('resetBtn').onclick = () => { iso = false; xray = false; explode = 0; $('explode').value = 0; $('xrayBtn').classList.remove('active'); select(null); const [p, t] = fitView(); tween(p, t); };
$('presetBtn').onclick = () => { cfg = { ...PRESET }; build(); };
$('partsBtn').onclick = () => { $('list').hidden = !$('list').hidden; document.body.classList.remove('garage-open'); };
$('listClose').onclick = () => { $('list').hidden = true; };
$('garageBtn').onclick = () => { document.body.classList.toggle('garage-open'); $('list').hidden = true; };
$('garageClose').onclick = () => document.body.classList.remove('garage-open');
$('refsBtn').onclick = () => { renderRefs(); $('refs').hidden = false; }; $('refsClose').onclick = () => { $('refs').hidden = true; };
$('noteBtn').onclick = () => { $('assume').hidden = !$('assume').hidden; }; $('assumeClose').onclick = () => { $('assume').hidden = true; };
$('search').oninput = () => renderList();
function renderList() { const q = $('search').value.trim().toLowerCase(); const groups = {};
  for (const id of ORDER) { if (!parts[id]) continue; const c = cardFor(id); const txt = (c.name + ' ' + (c.specs || []).map(s => s.v).join(' ')).toLowerCase(); if (q && !txt.includes(q)) continue; (groups[c.sys || 'Other'] = groups[c.sys || 'Other'] || []).push([id, c]); }
  $('listBody').innerHTML = Object.entries(groups).map(([g, items]) => '<div class="grp">' + g + '</div>' + items.map(([id, c]) => '<button class="item' + (id === sel ? ' sel' : '') + '" data-id="' + id + '">' + c.name + '</button>').join('')).join('');
  $('listBody').querySelectorAll('.item').forEach(b => b.onclick = () => { select(b.dataset.id); focusPart(b.dataset.id); if (innerWidth <= 720) $('list').hidden = true; }); }
function renderGarage() {
  $('garageBody').innerHTML = Object.entries(OPTIONS).map(([k, o]) => '<div class="gcat"><div class="glab">' + o.label + '</div><div class="gopts">' + o.items.map(it => '<button class="gopt' + (cfg[k] === it.id ? ' on' : '') + '" data-k="' + k + '" data-v="' + it.id + '" title="' + it.name + '">' + it.short + '</button>').join('') + '</div></div>').join('') +
    '<p class="muted small">' + (cfg.front !== 'tele' && cfg.wheel === '19' ? '⚠ The stock XS650 19 in wheel does not fit the springer; this means an H-D pattern 19 in wheel. ' : '') + (cfg.front === 'tele' && cfg.wheel === '21' ? '⚠ A 21 in wheel in the stock fork needs custom spacers. ' : '') + 'Every swap rebuilds the bike live. Tap a part to see its spec card.</p>';
  $('garageBody').querySelectorAll('.gopt').forEach(b => b.onclick = () => { cfg[b.dataset.k] = b.dataset.v; build(); flashStats(); });
}
function updateStats() { const f = (x) => x.toFixed(1);
  $('stats').innerHTML = '<div><b>' + f(G.rake) + '°</b><small>rake</small></div><div><b>' + f(G.trail) + '"</b><small>trail</small></div><div><b>' + f(G.wb) + '"</b><small>wheelbase</small></div><div><b>' + f(G.seatH) + '"</b><small>seat height</small></div><div><b>' + f(G.clear) + '"</b><small>ground clear.</small></div><div class="estlab">estimates · stock: 27° / 4.5" / 56.5" / 32.1"</div>'; }
function flashStats() { $('stats').classList.remove('flash'); void $('stats').offsetWidth; $('stats').classList.add('flash'); }
function renderRefs() { const used = {}; for (const k in SPECS) (SPECS[k].specs || []).forEach(s => (s.s || []).forEach(x => used[x] = 1));
  $('refsBody').innerHTML = '<p class="muted">Rule: <span class="badge ok">✓ verified</span> = two independent sources agree. <span class="badge one">1 source</span> = one source only. <span class="badge calc">calculated</span> = from the steering-geometry solver in this planner. <span class="badge est">estimate</span> = drawn or assumed, not verified. Part numbers are only shown where a source lists them.</p><ol class="refs">' + Object.entries(SOURCES).map(([k, s]) => '<li><b>' + k + '</b> ' + s.t + (s.u ? ' <a href="' + s.u + '" target="_blank" rel="noopener">' + s.u.replace(/^https?:\/\//, '').slice(0, 70) + '</a>' : '') + '</li>').join('') + '</ol>'; }

// ---------- camera ----------
let tw = null; function tween(pos, tgt, ms = 700) { tw = { p0: camera.position.clone(), t0: controls.target.clone(), p1: pos.clone(), t1: tgt.clone(), s: performance.now(), ms }; }
function resize() { const w = innerWidth, h = innerHeight; renderer.setSize(w, h, false); camera.aspect = w / h; camera.updateProjectionMatrix(); }
addEventListener('resize', resize);
function frame(now) { requestAnimationFrame(frame); if (tw) { const k = Math.min(1, (now - tw.s) / tw.ms), e = k < 0.5 ? 2 * k * k : 1 - (-2 * k + 2) ** 2 / 2; camera.position.lerpVectors(tw.p0, tw.p1, e); controls.target.lerpVectors(tw.t0, tw.t1, e); if (k >= 1) tw = null; } controls.update(); renderer.render(scene, camera); }
function fitView() { const narrow = camera.aspect < 1; const dir = (narrow ? v3(0.78, 0.13, 0.62) : HERO.pos.clone().sub(HERO.tgt)).normalize(); const vf = camera.fov * DEG / 2, hf = Math.atan(Math.tan(vf) * camera.aspect); const R = narrow ? 44 : 52; const d = Math.max(150, R / Math.sin(Math.min(vf, hf)) * 0.95); const t = narrow ? v3(0, 30, 6) : HERO.tgt.clone(); return [t.clone().addScaledVector(dir, d), t]; }
resize(); const mob = innerWidth <= 720; if (mob) document.body.classList.remove('garage-open'); controls.maxDistance = 420; { const [p, t] = fitView(); camera.position.copy(p); controls.target.copy(t); }
build(); requestAnimationFrame(frame); $('loading').hidden = true;
window.__chop = { view: (p, t) => { camera.position.set(...p); controls.target.set(...t); }, hero: () => { camera.position.copy(HERO.pos); controls.target.copy(HERO.tgt); }, select, setIso, setCfg: (c) => { Object.assign(cfg, c); build(); }, stats: () => G, parts: () => Object.keys(parts), ui: (on) => document.body.classList.toggle('clean', !on), project: (id) => { const c = new THREE.Box3().setFromObject(parts[id].obj).getCenter(v3()).project(camera); return [(c.x + 1) / 2 * innerWidth, (1 - c.y) / 2 * innerHeight]; }, sel: () => sel };
