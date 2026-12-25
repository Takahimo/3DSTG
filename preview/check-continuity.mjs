// カット境界の連続性チェック:
// 1) 時刻→レール位置の速度が境界で跳ねないか（解析的）
// 2) 実際に _update を60fps刻みで回し、カメラ位置・向き・FOVの
//    フレーム間変化が境界付近で突出しないか、表示切替が起きないか
import { execSync } from 'node:child_process';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { chromium } from 'playwright-core';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
execSync('node preview/make-single.mjs', { cwd: root, stdio: 'inherit' });
const base = 'file://' + join(root, 'preview', 'single.html');
const browser = await chromium.launch({
  executablePath: process.env.CHROME_PATH || '/opt/hatch/bin/hatch-chromium-sandbox',
  args: ['--no-sandbox', '--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader'],
});
const page = await browser.newPage({ viewport: { width: 1280, height: 720 } });
let errors = 0;
page.on('pageerror', e => { errors++; console.error('PAGEERROR', e.message); });
await page.goto(`${base}?cut=1&auto=1`, { waitUntil: 'load' });
await page.waitForTimeout(2500);

const report = await page.evaluate(() => {
  const g = window.__sd6.game;
  // 1) レール速度（units/sec）の境界前後
  const speedAt = (t) => {
    const e = 0.02;
    const u0 = g._uAtTime(Math.max(0, t - e)).u, u1 = g._uAtTime(t + e).u;
    return (u1 - u0) / (2 * e) * g.railLength;
  };
  const boundaries = [];
  for (let i = 1; i < 12; i++) {
    const t = g.cutStartTime[i];
    boundaries.push({
      cut: i + 1, t,
      speedBefore: +speedAt(t - 0.06).toFixed(1),
      speedAt: +speedAt(t).toFixed(1),
      speedAfter: +speedAt(t + 0.06).toFixed(1),
    });
  }
  // 2) フレーム刻みシミュレーション（表示状態の変化も記録）
  const visState = () => [
    g.fleetGroup.visible, g.swarm.enemy.group.visible, g.swarm.ally.group.visible,
    g.bgBeams.visible, g.dreadnought.visible, g.mediumCarrierGroup.visible,
    g.allyPatrolGroup.visible, g.dock.visible, g.catapultGroup.visible,
    g.interiorGroup.visible, g.finaleDread.visible,
    ...g.wingmen.map(w => w.visible),
    ...g.bgShips.map(s => s.obj.visible),
  ].join('');
  g.start(0, 0);
  g.autoplay = true;
  const dt = 1 / 60;
  let prevPos = null, prevQuat = null, prevFov = null, prevVis = visState();
  let maxStep = 0, maxStepT = 0, maxAng = 0, maxAngT = 0, maxFovStep = 0;
  let visChanges = 0;
  const boundaryMax = {};
  for (let f = 0; f < 180 * 60 && g.mode === 'playing'; f++) {
    g._update(dt);
    const pos = g.rig.position, quat = g.rig.quaternion;
    if (prevPos) {
      const step = pos.distanceTo(prevPos);
      const ang = 2 * Math.acos(Math.min(1, Math.abs(quat.dot(prevQuat)))) * 180 / Math.PI;
      const fovStep = Math.abs(g.camera.fov - prevFov);
      if (step > maxStep) { maxStep = step; maxStepT = g.time; }
      if (ang > maxAng) { maxAng = ang; maxAngT = g.time; }
      maxFovStep = Math.max(maxFovStep, fovStep);
      for (let i = 1; i < 12; i++) {
        if (Math.abs(g.time - g.cutStartTime[i]) < 0.5) {
          const b = boundaryMax[i + 1] ||= { step: 0, ang: 0 };
          b.step = Math.max(b.step, step); b.ang = Math.max(b.ang, ang);
        }
      }
    }
    const vis = visState();
    if (vis !== prevVis) { visChanges++; prevVis = vis; }
    prevPos = pos.clone(); prevQuat = quat.clone(); prevFov = g.camera.fov;
  }
  return {
    boundaries,
    maxStepPerFrame: +maxStep.toFixed(2), maxStepT: +maxStepT.toFixed(1),
    maxAnglePerFrameDeg: +maxAng.toFixed(2), maxAngleT: +maxAngT.toFixed(1),
    maxFovStepPerFrame: +maxFovStep.toFixed(3),
    visibilityChangesDuringPlay: visChanges,
    boundaryMax: Object.fromEntries(Object.entries(boundaryMax)
      .map(([k, v]) => [k, { step: +v.step.toFixed(2), angDeg: +v.ang.toFixed(2) }])),
    finalMode: g.mode, score: g.score, hull: Math.round(g.hull),
    calls: g.renderer.info.render.calls, tris: g.renderer.info.render.triangles,
  };
});
console.log(JSON.stringify({ ...report, errors }, null, 2));
await browser.close();
