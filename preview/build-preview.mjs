// プレビューHTML生成: src/game のモデルコードをインライン化した単体HTMLを作る
// - index.html : Three.js CDN版（ブラウザでそのまま開ける）
// - shot.html  : ローカル node_modules 版（スクリーンショット撮影用）
import { readFileSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const here = dirname(fileURLToPath(import.meta.url));
const root = join(here, '..');

function stripModule(code) {
  return code
    .replace(/^import[\s\S]*?from\s+'[^']+';$/gm, '')
    .replace(/^export\s+(?=(function|const|class))/gm, '');
}
const builder = stripModule(readFileSync(join(root, 'src/game/modelBuilder.js'), 'utf8'));
const models = stripModule(readFileSync(join(root, 'src/game/enemyModels.js'), 'utf8'));

const app = String.raw`
const params = new URLSearchParams(location.search);
const canvas = document.getElementById('c');
const renderer = new THREE.WebGLRenderer({ canvas, antialias: true });
renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
renderer.toneMapping = THREE.ACESFilmicToneMapping;
renderer.toneMappingExposure = 1.28;
renderer.outputColorSpace = THREE.SRGBColorSpace;

const scene = new THREE.Scene();
scene.background = new THREE.Color(0x04060d);
scene.fog = new THREE.FogExp2(0x04060d, 0.00055);

// 星空
{
  const N = 2600, pos = new Float32Array(N * 3), col = new Float32Array(N * 3);
  const r = rng(777);
  for (let i = 0; i < N; i++) {
    const th = r() * Math.PI * 2, ph = Math.acos(2 * r() - 1), d = 900 + r() * 900;
    pos.set([d*Math.sin(ph)*Math.cos(th), d*Math.cos(ph), d*Math.sin(ph)*Math.sin(th)], i*3);
    const c = 0.45 + r() * 0.55, warm = r() < 0.25;
    col.set(warm ? [c, c*0.82, c*0.62] : [c*0.8, c*0.88, c], i*3);
  }
  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
  geo.setAttribute('color', new THREE.BufferAttribute(col, 3));
  scene.add(new THREE.Points(geo, new THREE.PointsMaterial({
    size: 2.4, sizeAttenuation: false, vertexColors: true, fog: false })));
}
// 遠景の惑星（下側にうっすら。雑魚ラインナップでは隠す）
const planetGroup = new THREE.Group();
scene.add(planetGroup);
{
  const planet = new THREE.Mesh(new THREE.SphereGeometry(640, 40, 28),
    new THREE.MeshStandardMaterial({ color: 0x18324f, roughness: 0.9, metalness: 0, flatShading: true }));
  planet.position.set(-520, -1080, -1250);
  planetGroup.add(planet);
  const atmo = new THREE.Mesh(new THREE.SphereGeometry(658, 40, 28),
    new THREE.MeshBasicMaterial({ color: 0x2a6ab0, transparent: true, opacity: 0.14, fog: false }));
  atmo.position.copy(planet.position);
  planetGroup.add(atmo);
}

// ライティング: 温かい主光 + 青いリム + 弱い環境光
const sun = new THREE.DirectionalLight(0xffffff, 3.0);
sun.position.set(60, 85, 55);
scene.add(sun);
const rim = new THREE.DirectionalLight(0x9fc4e8, 1.1);
rim.position.set(-70, -25, -80);
scene.add(rim);
scene.add(new THREE.HemisphereLight(0xaFC4d8, 0x1a1d24, 0.7));
const fill = new THREE.DirectionalLight(0xd8e4f0, 0.45);
fill.position.set(-40, 10, 90);
scene.add(fill);

const camera = new THREE.PerspectiveCamera(42, 1, 0.1, 5000);
camera.layers.enable(1);

// ---- モデル構築 ----
function formation() {
  const g = new THREE.Group();
  const offsets = [[0,0,7],[-8.5,0.7,0],[8.5,0.7,0],[-17,1.6,-8],[17,1.6,-8],[0,-2.6,-5]];
  offsets.forEach(([x,y,z], i) => {
    const f = createZako(i % 5, ZAKO_COLORS[i % 3].id);
    f.position.set(x, y, z);
    f.rotation.z = (i % 2 ? -1 : 1) * 0.16;
    f.rotation.x = 0.05;
    g.add(f);
  });
  return g;
}
// 雑魚ラインナップ: 横5種類 × 縦3色（灰色/赤色/黒＋蛍光ミドリ）＝15機
function zakoLineup() {
  const g = new THREE.Group();
  ZAKO_COLORS.forEach((c, row) => {
    ZAKO_TYPES.forEach((t, col) => {
      const f = createZako(col, c.id);
      f.position.set((col - 2) * 7.4 + 2.2, (1 - row) * 6.8, 0);
      f.rotation.y = col === 2 ? 0.6 : 0.38;
      f.rotation.x = 0.1;
      g.add(f);
    });
    const sp = labelSprite(c.label, 0.1);
    sp.position.set(-19.6, (1 - row) * 6.8, 0);
    sp.layers.set(1);
    g.add(sp);
  });
  ZAKO_TYPES.forEach((t, col) => {
    const sp = labelSprite(t.label, 0.1);
    sp.position.set((col - 2) * 7.4 + 2.2, -11.2, 0);
    sp.layers.set(1);
    g.add(sp);
  });
  return g;
}
// 種類別: 1種類を3色並べる
function zakoTypeScene(type) {
  return () => {
    const g = new THREE.Group();
    ZAKO_COLORS.forEach((c, i) => {
      const f = createZako(type, c.id);
      f.position.set((i - 1) * 7.6, 0, 0);
      f.rotation.y = type === 2 ? 0.6 : 0.38;
      f.rotation.x = 0.1;
      g.add(f);
      const sp = labelSprite(c.label, 0.11);
      sp.position.set((i - 1) * 7.6, -4.4, 0);
      sp.layers.set(1);
      g.add(sp);
    });
    return g;
  };
}
function fleetScene() {
  const g = new THREE.Group();
  const dread = createEnemyDreadnought();
  dread.userData.setHatchOpen(1);
  dread.rotation.y = -0.38; dread.position.set(30, 0, -60);
  g.add(dread);
  g.userData.dread = dread;
  const c1 = createEnemyCruiser();
  c1.position.set(-255, -60, -90); c1.rotation.z = 0.1;
  g.add(c1);
  const c2 = createEnemyCruiser();
  c2.position.set(275, 95, -180); c2.rotation.z = -0.14; c2.scale.setScalar(0.9);
  g.add(c2);
  const ally = createAllyBattleship();
  ally.position.set(-300, 125, -300); ally.rotation.y = 2.0;
  g.add(ally);
  const form = formation();
  form.position.set(85, -115, 210); form.rotation.y = 2.9; form.scale.setScalar(3.4);
  g.add(form);
  const player = createPlayerShip();
  player.position.set(-95, -120, 260); player.rotation.y = 0.45; player.scale.setScalar(5.2);
  g.add(player);
  const beamMat = new THREE.MeshBasicMaterial({ color: 0xff5a2a, transparent: true, opacity: 0.85 });
  const beamMat2 = new THREE.MeshBasicMaterial({ color: 0x35e0ff, transparent: true, opacity: 0.8 });
  const beam = (a, b, m, rad=1.5) => {
    const dir = new THREE.Vector3().subVectors(b, a);
    const len = dir.length();
    const mesh = new THREE.Mesh(new THREE.CylinderGeometry(rad, rad, len, 6), m);
    mesh.position.copy(a).addScaledVector(dir, 0.5);
    mesh.quaternion.setFromUnitVectors(new THREE.Vector3(0,1,0), dir.normalize());
    g.add(mesh);
  };
  beam(new THREE.Vector3(-270, 145, -260), new THREE.Vector3(-40, 60, -80), beamMat2, 1.7);
  beam(new THREE.Vector3(-285, 110, -270), new THREE.Vector3(-245, -35, -80), beamMat2, 1.2);
  beam(new THREE.Vector3(-245, -25, -75), new THREE.Vector3(-280, 140, -270), beamMat);
  beam(new THREE.Vector3(262, 120, -165), new THREE.Vector3(-60, 90, -120), beamMat, 1.2);
  beam(new THREE.Vector3(60, 130, -90), new THREE.Vector3(-260, 155, -260), beamMat, 1.1);
  return g;
}

function labelSprite(text, scale=1) {
  const cv = document.createElement('canvas'); cv.width = 512; cv.height = 112;
  const ctx = cv.getContext('2d');
  ctx.fillStyle = 'rgba(6,12,24,0.72)';
  ctx.beginPath(); ctx.roundRect(6, 18, 500, 76, 18); ctx.fill();
  ctx.strokeStyle = 'rgba(120,180,240,0.8)'; ctx.lineWidth = 3; ctx.stroke();
  ctx.fillStyle = '#e8f2fc'; ctx.font = 'bold 44px sans-serif';
  ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  ctx.fillText(text, 256, 58);
  const tex = new THREE.CanvasTexture(cv);
  const sp = new THREE.Sprite(new THREE.SpriteMaterial({ map: tex, depthTest: false, transparent: true }));
  sp.scale.set(64 * scale, 14 * scale, 1);
  sp.renderOrder = 10;
  return sp;
}

// 同スケール対比図: 下端を揃えて自機→ドレッドノートを並べる
function scaleScene() {
  const g = new THREE.Group();
  const baseY = -320;
  const items = [
    { build: createPlayerShip, x: -540, h: 2.7, label: '自機 ×1', labelDx: -16 },
    { build: createEnemyFighter, x: -518, h: 4.8, label: '敵戦闘機 ×1.3', labelDx: 30 },
    { build: createEnemyCruiser, x: -438, h: 92.7, label: '敵巡洋艦 ×25' },
    { build: createAllyBattleship, x: -218, h: 116, label: '味方戦艦 ×59', ry: Math.PI/2 },
    // 母船はゲーム内スケール×6.0（直径約2,032 ≒ 自機の約549倍）
    { build: createEnemyDreadnought, x: 190, h: 338.6 * 6.0, label: '敵母船 ×549', hatch: true, scale: 6.0 },
  ];
  for (const it of items) {
    const o = it.build();
    if (it.scale) o.scale.setScalar(it.scale);
    o.position.set(it.x, baseY + it.h / 2, 0);
    if (it.ry) o.rotation.y = it.ry;
    if (it.hatch) { o.userData.setHatchOpen(1); g.userData.dread = o; }
    g.add(o);
    const sp = labelSprite(it.label, it.h < 10 ? 1.15 : 2.9);
    sp.position.set(it.x + (it.labelDx ?? 0), baseY + it.h + (it.h < 10 ? 17 : 26), 0);
    sp.layers.set(1);
    g.add(sp);
  }
  // 自機・敵戦闘機の拡大コピー（左上）
  const bigPlayer = createPlayerShip();
  bigPlayer.scale.setScalar(16);
  bigPlayer.position.set(-560, -150, 0);
  bigPlayer.rotation.y = 0.5;
  g.add(bigPlayer);
  const bigFighter = createEnemyFighter();
  bigFighter.scale.setScalar(16);
  bigFighter.position.set(-425, -150, 0);
  bigFighter.rotation.y = -0.4;
  g.add(bigFighter);
  const sp2 = labelSprite('自機・敵戦闘機（×16拡大）', 2.2);
  sp2.position.set(-492, -95, 0);
  sp2.layers.set(1);
  g.add(sp2);
  // 基準線
  const line = new THREE.Mesh(new THREE.BoxGeometry(1180, 0.9, 0.9),
    new THREE.MeshBasicMaterial({ color: 0x4a7ab0, transparent: true, opacity: 0.65 }));
  line.position.set(0, baseY - 1.2, 0);
  line.layers.set(1);
  g.add(line);
  return g;
}

const BUILDERS = {
  player:    { label: '自機ガンシップ（全長約3.7）', build: createPlayerShip, dist: 11 },
  fighter:   { label: '敵戦闘機（自機の1.3倍）', build: createEnemyFighter, dist: 13.5 },
  zako:      { label: '雑魚ラインナップ 5種類×3色（灰色/赤色/黒＋蛍光ミドリ）', build: zakoLineup, dist: 35 },
  zako0:     { label: '雑魚 ファング（矢じり型）×3色', build: zakoTypeScene(0), dist: 17 },
  zako1:     { label: '雑魚 サイス（鎌型・非対称）×3色', build: zakoTypeScene(1), dist: 17 },
  zako2:     { label: '雑魚 ランス（槍型）×3色', build: zakoTypeScene(2), dist: 17 },
  zako3:     { label: '雑魚 クロウ（鉤爪型）×3色', build: zakoTypeScene(3), dist: 17 },
  zako4:     { label: '雑魚 ハルバード（斧槍型）×3色', build: zakoTypeScene(4), dist: 17 },
  formation: { label: '敵戦闘機 編隊（6機・種類と色は混成）', build: formation, dist: 30 },
  cruiser:   { label: '敵巡洋艦（自機の25倍）', build: createEnemyCruiser, dist: 195 },
  medium:    { label: '中型敵母艦（縦長くさび形・ゲーム内代表スケールで自機の約58倍）', build: createEnemyMediumCarrier, dist: 330 },
  dread:     { label: '敵母船ドレッドノート（ゲーム内×6.0で自機の約549倍・円形離発着口付き）', build: createEnemyDreadnought, dist: 570 },
  ally:      { label: '味方戦艦（自機の59倍）', build: createAllyBattleship, dist: 410 },
  scale:     { label: '同スケール対比図（母船はゲーム内×6.0）', build: scaleScene, dist: 3400 },
  fleet:     { label: '艦隊戦イメージ', build: fleetScene, dist: 660 },
};

let current = null, currentKey = null, hatchT = 0, hatchTarget = 0, spinners = [];
let az = parseFloat(params.get('az') ?? '38') * Math.PI/180;
let el = parseFloat(params.get('el') ?? '16') * Math.PI/180;
let dist = 100, autoRotate = params.get('spin') !== '0';

function show(key) {
  if (current) { scene.remove(current); }
  currentKey = key;
  planetGroup.visible = !key.startsWith('zako');
  current = BUILDERS[key].build();
  scene.add(current);
  dist = BUILDERS[key].dist;
  const c = countTriangles(current);
  document.getElementById('info').textContent =
    BUILDERS[key].label + ' — ' + c.tris.toLocaleString() + '面 / ' + c.meshes.toLocaleString() + 'パーツ';
  document.querySelectorAll('#bar button[data-m]').forEach(b =>
    b.classList.toggle('on', b.dataset.m === key));
  spinners = [];
  current.traverse(o => { if (o.userData && o.userData.spinners) spinners.push(...o.userData.spinners); });
  document.getElementById('insetLabel').style.display = 'none';
  const dread = key === 'dread' ? current : current.userData.dread;
  document.getElementById('hatchBtn').style.display = dread ? '' : 'none';
  if (params.get('hatch') === '1' && dread) { hatchT = hatchTarget = 1; }
}
document.querySelectorAll('#bar button[data-m]').forEach(b =>
  b.addEventListener('click', () => show(b.dataset.m)));
document.getElementById('hatchBtn').addEventListener('click', () => {
  hatchTarget = hatchTarget > 0.5 ? 0 : 1;
});
document.getElementById('spinBtn').addEventListener('click', (e) => {
  autoRotate = !autoRotate;
  e.target.classList.toggle('on', autoRotate);
});
if (params.get('ui') === '0') {
  document.getElementById('bar').style.display = 'none';
  document.getElementById('info').style.display = 'none';
}

// ドラッグで回転 / ホイール・ピンチでズーム
let dragging = false, px = 0, py = 0, pinchD = 0;
canvas.addEventListener('pointerdown', e => { dragging = true; px = e.clientX; py = e.clientY; canvas.setPointerCapture(e.pointerId); });
canvas.addEventListener('pointermove', e => {
  if (!dragging) return;
  az -= (e.clientX - px) * 0.008;
  el = Math.max(-1.35, Math.min(1.35, el + (e.clientY - py) * 0.006));
  px = e.clientX; py = e.clientY;
});
canvas.addEventListener('pointerup', () => dragging = false);
canvas.addEventListener('wheel', e => { e.preventDefault(); dist *= (1 + Math.sign(e.deltaY) * 0.09); }, { passive: false });
canvas.addEventListener('touchmove', e => {
  if (e.touches.length === 2) {
    const d = Math.hypot(e.touches[0].clientX - e.touches[1].clientX,
                         e.touches[0].clientY - e.touches[1].clientY);
    if (pinchD) dist *= pinchD / d;
    pinchD = d;
  }
}, { passive: true });
canvas.addEventListener('touchend', () => pinchD = 0);

function resize() {
  renderer.setSize(innerWidth, innerHeight);
  camera.aspect = innerWidth / innerHeight;
  camera.updateProjectionMatrix();
}
addEventListener('resize', resize);
resize();
show(params.get('m') || 'dread');
if (params.get('dist')) dist = parseFloat(params.get('dist'));

const clock = new THREE.Clock();
let t = 0;
function animate() {
  requestAnimationFrame(animate);
  const dt = Math.min(clock.getDelta(), 0.05);
  t += dt;
  if (autoRotate && !dragging) az += dt * 0.22;
  camera.position.set(
    dist * Math.cos(el) * Math.sin(az),
    dist * Math.sin(el),
    dist * Math.cos(el) * Math.cos(az));
  camera.lookAt(0, 0, 0);
  if (current) {
    const dread = currentKey === 'dread' ? current : current.userData.dread;
    if (dread) {
      hatchT += (hatchTarget - hatchT) * Math.min(1, dt * 2.2);
      dread.userData.setHatchOpen(hatchT);
    }
    for (const sp of spinners) sp.obj.rotation[sp.axis] += dt * sp.speed;
  }
  renderer.render(scene, camera);
  window.__ready = true;
}
animate();
`;

function page(importmap) {
  return `<!DOCTYPE html>
<html lang="ja">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, maximum-scale=1, user-scalable=no">
<title>STAR DRAGOON 6 モデルプレビュー</title>
<style>
  html,body{margin:0;height:100%;background:#04060d;overflow:hidden;font-family:sans-serif}
  #c{width:100%;height:100%;display:block;touch-action:none}
  #bar{position:fixed;top:10px;left:50%;transform:translateX(-50%);display:flex;gap:6px;flex-wrap:wrap;justify-content:center;z-index:2}
  #bar button{background:rgba(16,24,40,.85);color:#cfe2f5;border:1px solid #33507a;border-radius:8px;padding:8px 13px;font-size:14px;cursor:pointer}
  #bar button.on{background:#8a2f1d;border-color:#ff7a3c;color:#fff}
  #insetLabel{position:fixed;left:22px;top:calc(36vh + 22px);color:#ffd98a;font-size:14px;background:rgba(8,14,26,.75);padding:5px 12px;border-radius:8px;z-index:2}
  #info{position:fixed;bottom:12px;left:50%;transform:translateX(-50%);color:#9fc0e0;font-size:14px;background:rgba(8,14,26,.7);padding:6px 14px;border-radius:8px;white-space:nowrap;z-index:2}
</style>
<script type="importmap">${JSON.stringify(importmap)}</script>
</head>
<body>
<canvas id="c"></canvas>
<div id="bar">
  <button data-m="player">自機</button>
  <button data-m="fighter">敵戦闘機</button>
  <button data-m="zako">雑魚15種</button>
  <button data-m="formation">編隊</button>
  <button data-m="cruiser">敵巡洋艦</button>
  <button data-m="dread">敵戦艦</button>
  <button data-m="ally">味方戦艦</button>
  <button data-m="scale">対比図</button>
  <button data-m="fleet">艦隊戦</button>
  <button id="hatchBtn">ハッチ開閉</button>
  <button id="spinBtn" class="on">回転</button>
</div>
<div id="info"></div>
<div id="insetLabel" style="display:none">自機・敵戦闘機（拡大）</div>
<script type="module">
import * as THREE from 'three';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';
${builder}
${models}
${app}
</script>
</body>
</html>
`;
}

writeFileSync(join(here, 'index.html'), page({
  imports: {
    three: 'https://cdn.jsdelivr.net/npm/three@0.170.0/build/three.module.js',
    'three/addons/': 'https://cdn.jsdelivr.net/npm/three@0.170.0/examples/jsm/',
  },
}));
writeFileSync(join(here, 'shot.html'), page({
  imports: {
    three: '../node_modules/three/build/three.module.js',
    'three/addons/': '../node_modules/three/examples/jsm/',
  },
}));
console.log('preview generated');
