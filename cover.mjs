// 导出封面全套：node cover.mjs → covers/（7 种尺寸）
import puppeteer from 'puppeteer-core';
import { pathToFileURL, fileURLToPath } from 'node:url';
import path from 'node:path';
import fs from 'node:fs';
const here = path.dirname(fileURLToPath(import.meta.url));
const SIZES = [
  [1920, 1080, '封面_16x9_1920x1080_抖音横封面-视频号-快手-微博'], [1080, 1440, '封面_3x4_1080x1440_抖音竖封面-小红书-快手'],
  [1080, 1920, '封面_9x16_1080x1920_竖屏全屏封面'], [1080, 1080, '封面_1x1_1080x1080_通用方图'], [1920, 1200, '封面_16x10_1920x1200_B站'],
  [1440, 1080, '封面_4x3_1440x1080_4比3横封面'], [1880, 800, '封面_2.35x1_1880x800_公众号头图'],
];
const b = await puppeteer.launch({ executablePath: 'C:/Program Files/Google/Chrome/Application/chrome.exe', headless: true, args: ['--allow-file-access-from-files'] });
const p = await b.newPage();
p.on('pageerror', e => console.error('PAGE ERROR', e.message));
const out = path.join(here, 'covers'); fs.mkdirSync(out, { recursive: true });
for (const [w, h, name] of SIZES) {
  await p.setViewport({ width: w, height: h });
  await p.goto(pathToFileURL(path.join(here, 'cover.html')).href + `?s=${w}x${h}`);
  await p.waitForFunction(() => window.__ready === true);
  const data = await p.evaluate(() => document.getElementById('c').toDataURL('image/jpeg', 0.93).split(',')[1]);
  fs.writeFileSync(path.join(out, name + '.jpg'), Buffer.from(data, 'base64'));
}
await b.close();
console.log('ok');
