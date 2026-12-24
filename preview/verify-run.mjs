// 通しプレイ検証: オートプレイ+高速で開始→スコア画面まで進むか確認
import { execSync } from 'node:child_process';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { chromium } from 'playwright-core';
const root = join(dirname(fileURLToPath(import.meta.url)), '..', 'dist');
execSync('node preview/make-single.mjs', { cwd: join(root, '..'), stdio: 'inherit' });
const base = 'file://' + join(root, '..', 'preview', 'single.html');
const browser = await chromium.launch({ executablePath: process.env.CHROME_PATH || '/opt/hatch/bin/hatch-chromium-sandbox',
 args:['--no-sandbox','--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader'] });
const page = await browser.newPage({ viewport:{width:1280,height:720} });
let errors = 0;
page.on('pageerror',e=>{errors++; console.error('PAGEERROR',e.message);});
// ロビー撮影
await page.goto(base,{waitUntil:'load'});
await page.waitForTimeout(4000);
await page.screenshot({ path: join(root,'..','preview','slice-lobby.png') });
console.log('lobby shot');
// 通しプレイ
await page.goto(`${base}?cut=1&auto=1&speed=40`,{waitUntil:'load'});
const t0 = Date.now();
let last = null, maxCalls = 0, maxTris = 0;
while (Date.now() - t0 < 240000) {
  await page.waitForTimeout(5000);
  last = await page.evaluate(()=>{const g=window.__sd6.game; return {mode:g.mode,time:+g.time.toFixed(1),cut:g.cutIndex+1,
    score:g.score,hull:Math.round(g.hull),kills:g.kills,shots:g.shots,hits:g.hits,
    calls:g.renderer.info.render.calls,tris:g.renderer.info.render.triangles};});
  maxCalls = Math.max(maxCalls, last.calls); maxTris = Math.max(maxTris, last.tris);
  console.log(JSON.stringify(last));
  if (last.mode === 'done') break;
}
await page.waitForTimeout(2500);
await page.screenshot({ path: join(root,'..','preview','slice-result.png') });
const resultVisible = await page.evaluate(()=>!document.getElementById('result-screen').classList.contains('hidden'));
console.log('RESULT', JSON.stringify({ ...last, resultVisible, errors, maxCalls, maxTris }));
await browser.close();
