// プレビューをヘッドレスChromeで撮影する
import { join, dirname } from 'node:path';
import { chromium } from 'playwright-core';
import { fileURLToPath } from 'node:url';
const root = join(dirname(fileURLToPath(import.meta.url)), '..');

const browser = await chromium.launch({
  executablePath: process.env.CHROME_PATH || '/opt/hatch/bin/hatch-chromium-sandbox',
  args: ['--no-sandbox', '--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--allow-file-access-from-files'],
});
const page = await browser.newPage({ viewport: { width: 1600, height: 1000 } });
page.on('pageerror', e => console.error('PAGEERROR', e.message));
page.on('console', m => { if (m.type() === 'error') console.error('CONSOLE', m.text()); });

const shots = [
  ['player', 'm=player&az=32&el=16&spin=0'],
  ['player-rear', 'm=player&az=212&el=20&spin=0'],
  ['fighter-front', 'm=fighter&az=28&el=14&spin=0'],
  ['fighter-rear', 'm=fighter&az=205&el=20&spin=0'],
  ['zako-lineup', 'm=zako&az=0&el=6&spin=0'],
  ['zako-fang', 'm=zako0&az=0&el=8&spin=0'],
  ['zako-scythe', 'm=zako1&az=0&el=8&spin=0'],
  ['zako-lance', 'm=zako2&az=0&el=8&spin=0'],
  ['zako-claw', 'm=zako3&az=0&el=8&spin=0'],
  ['zako-halberd', 'm=zako4&az=0&el=8&spin=0'],
  ['formation', 'm=formation&az=18&el=12&spin=0'],
  ['cruiser', 'm=cruiser&az=36&el=15&spin=0'],
  ['cruiser-rear', 'm=cruiser&az=215&el=18&spin=0'],
  ['dreadnought', 'm=dread&az=34&el=14&spin=0'],
  ['dreadnought-hatch', 'm=dread&az=6&el=4&spin=0&hatch=1&dist=300'],
  ['dreadnought-rear', 'm=dread&az=218&el=20&spin=0'],
  ['ally', 'm=ally&az=36&el=15&spin=0'],
  ['medium-carrier', 'm=medium&az=24&el=10&spin=0'],
  ['medium-carrier-front', 'm=medium&az=4&el=4&spin=0'],
  ['medium-carrier-side', 'm=medium&az=76&el=8&spin=0'],
  ['scale', 'm=scale&az=0&el=4&spin=0'],
  ['fleet', 'm=fleet&az=24&el=10&spin=0'],
];
const only = process.argv[2] ? process.argv[2].split(',') : null;
for (const [name, q] of shots.filter(([n]) => !only || only.some(o => n.includes(o)))) {
  await page.goto(`file://${join(root, 'preview', 'shot.html')}?${q}&ui=0`, { waitUntil: 'load' });
  await page.waitForFunction(() => window.__ready === true, null, { timeout: 20000 });
  await page.waitForTimeout(700);
  await page.screenshot({ path: join(root, 'preview', name + '.png') });
  console.log('shot', name);
}
await browser.close();
