// dist を単一HTML化する（サンドボックスChromiumがlocalhostに届かないため file:// 撮影用）
// 使い方: npm run build && node preview/make-single.mjs
import { readFileSync, writeFileSync, readdirSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const assets = readdirSync(join(root, 'dist', 'assets'));
const js = assets.find(f => f.endsWith('.js'));
const css = assets.find(f => f.endsWith('.css'));
let html = readFileSync(join(root, 'dist', 'index.html'), 'utf8');
html = html.replace(/<script type="module"[^>]*src="[^"]*"><\/script>/,
  () => `<script type="module">\n${readFileSync(join(root, 'dist', 'assets', js), 'utf8').replaceAll('</script', '<\\/script')}\n</script>`);
html = html.replace(/<link rel="stylesheet"[^>]*href="\.\/assets\/[^"]*">/,
  () => `<style>\n${readFileSync(join(root, 'dist', 'assets', css), 'utf8')}\n</style>`);
const out = join(root, 'preview', 'single.html');
writeFileSync(out, html);
console.log('single.html', html.length, 'bytes');
