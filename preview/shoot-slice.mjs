// 宇宙戦スライスの各カットをヘッドレスChromeで撮影する
// 使い方: npm run build && node preview/shoot-slice.mjs [cut番号カンマ区切り]
import { execSync } from 'node:child_process';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { chromium } from 'playwright-core';

const root = join(dirname(fileURLToPath(import.meta.url)), '..', 'dist');
execSync('node preview/make-single.mjs', { cwd: join(root, '..'), stdio: 'inherit' });
const base = 'file://' + join(root, '..', 'preview', 'single.html');

const browser = await chromium.launch({
  executablePath: process.env.CHROME_PATH || '/opt/hatch/bin/hatch-chromium-sandbox',
  args: ['--no-sandbox', '--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader'],
});
const page = await browser.newPage({ viewport: { width: 1600, height: 900 } });
page.on('pageerror', e => console.error('PAGEERROR', e.message));
page.on('console', m => { if (m.type() === 'error') console.error('CONSOLE', m.text()); });

// [カット, カット内オフセット秒, 撮影までの待ちms]
// [カット, カット内オフセット秒, 撮影までの待ちms]
// 1カタパルト発進 2味方艦隊スレスレ 3編隊 4中型敵母艦スレスレ＋ワープアウト 5巨大母船 6通気口突入
// 7格納庫デッキ 8内部ハッチ 9船内工場 10コア 11脱出 12大爆発
const shots = [
  [1, 1.2, 1800, 'slice-catapult-charge'], [1, 7, 2500, 'slice-catapult'], [1, 9.5, 2500, 'slice-catapult2'],
  [2, 4.5, 3500, 'slice-ally-skim'], [2, 8, 4000], [3, 7, 3500],
  [4, 2, 3500, 'slice-carrier-skim'], [4, 11, 4000], [4, 16.8, 3500, 'slice-warp'],
  [5, 4, 4000], [6, 3.0, 2500, 'slice-vent'], [6, 6.8, 3000, 'slice-vent-duct'],
  [7, 8, 3500], [8, 2.5, 3000], [9, 9, 4000], [10, 3.5, 3500],
  [11, 5, 3000], [12, 3, 3500],
];
let maxCalls = 0, maxTris = 0;
const only = process.argv[2] ? process.argv[2].split(',').map(Number) : null;
for (const [cut, t, wait, name] of shots.filter(([c]) => !only || only.includes(c))) {
  await page.goto(`${base}?cut=${cut}&t=${t}&auto=1`, { waitUntil: 'load' });
  await page.waitForTimeout(wait);
  const state = await page.evaluate(() => {
    const g = window.__sd6.game;
    return { mode: g.mode, time: +g.time.toFixed(1), cut: g.cutIndex + 1, score: g.score, hull: Math.round(g.hull), kills: g.kills,
      calls: g.renderer.info.render.calls, tris: g.renderer.info.render.triangles, stats: g.stats };
  });
  await page.screenshot({ path: join(root, '..', 'preview', `${name || `slice-cut${String(cut).padStart(2, '0')}`}.png`) });
  console.log('shot cut', cut, JSON.stringify(state));
  maxCalls = Math.max(maxCalls, state.calls); maxTris = Math.max(maxTris, state.tris);
}
console.log('MAX', JSON.stringify({ maxCalls, maxTris }));
await browser.close();
