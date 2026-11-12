// 用法：
//   node render.mjs                                   → 并行渲染完整视频 output.mp4（默认 60fps、4 路）
//   STILLS=0.5,3,17.5 OUTDIR=shots node render.mjs    → 只导出指定时间点的截图
//   START=0 END=30 node render.mjs                    → 渲染片段
//   FPS=30 JOBS=3 node render.mjs
import puppeteer from 'puppeteer-core';
import { spawn } from 'node:child_process';
import { pathToFileURL, fileURLToPath } from 'node:url';
import path from 'node:path';
import fs from 'node:fs';
import http from 'node:http';

const here = path.dirname(fileURLToPath(import.meta.url));
const FPS = +(process.env.FPS || 60);
const CHROME = process.env.CHROME || 'C:/Program Files/Google/Chrome/Application/chrome.exe';
const AUDIO = path.join(here, 'audio', 'mix.wav');

// ES module（three.js）不能从 file:// 加载，所以起一个本地静态服务器
const MIME = { '.svg': 'image/svg+xml', '.html': 'text/html', '.js': 'text/javascript', '.mjs': 'text/javascript', '.json': 'application/json', '.wav': 'audio/wav', '.ttf': 'font/ttf', '.png': 'image/png', '.jpg': 'image/jpeg', '.glsl': 'text/plain' };
async function serve() {
  const server = http.createServer((req, res) => {
    const p = path.join(here, decodeURIComponent(req.url.split('?')[0]));
    fs.readFile(p, (err, data) => { if (err) { res.writeHead(404); res.end(); return; } res.writeHead(200, { 'Content-Type': MIME[path.extname(p)] || 'application/octet-stream' }); res.end(data); });
  });
  await new Promise(r => server.listen(0, '127.0.0.1', r));
  return server;
}
async function open() {
  const server = await serve();
  const browser = await puppeteer.launch({
    executablePath: CHROME, headless: true, protocolTimeout: 600000,
    args: ['--allow-file-access-from-files', '--force-device-scale-factor=1', '--use-angle=d3d11', '--enable-gpu', '--ignore-gpu-blocklist', '--enable-gpu-rasterization'],
    defaultViewport: { width: 1920, height: 1080 },
  });
  const page = await browser.newPage(); page.setDefaultNavigationTimeout(600000); page.setDefaultTimeout(0);
  page.on('pageerror', e => console.error('PAGE ERROR', e.message));
  page.on('console', m => { if (m.type() === 'error' || m.type() === 'warn') console.error('CONSOLE', m.text()); });
  await page.goto(`http://127.0.0.1:${server.address().port}/index.html?export=1${process.env.QS ? '&' + process.env.QS : ''}`);
  await page.evaluate(() => window.__ready);
  const END = await page.evaluate(() => window.__END);
  const grab = (t, q = 0.95) => page.evaluate((t, q) => { window.renderAt(t); return document.getElementById('c').toDataURL('image/jpeg', q).split(',')[1]; }, t, q);
  const close = async () => { await browser.close(); server.close(); };
  if (process.env.GPU) console.log('GPU:', await page.evaluate(() => { const c = document.createElement('canvas').getContext('webgl2'); const e = c.getExtension('WEBGL_debug_renderer_info'); return e ? c.getParameter(e.UNMASKED_RENDERER_WEBGL) : 'n/a'; }));
  return { browser: { close }, page, END, grab };
}

// —— 子进程：渲染 [F0, F1) 帧 → PART
if (process.env.PART) {
  const { browser, grab } = await open();
  const F0 = +process.env.F0, F1 = +process.env.F1;
  const ff = spawn('ffmpeg', ['-y', '-loglevel', 'error', '-f', 'image2pipe', '-framerate', String(FPS), '-c:v', 'mjpeg', '-i', '-',
    '-c:v', 'libx264', '-preset', 'slow', '-crf', '17', '-maxrate', '45M', '-bufsize', '90M', '-pix_fmt', 'yuv420p', '-r', String(FPS), '-g', String(FPS * 2), process.env.PART], { stdio: ['pipe', 'inherit', 'inherit'] });
  const t0 = Date.now();
  for (let i = F0; i < F1; i++) {
    const buf = Buffer.from(await grab(i / FPS), 'base64');
    if (!ff.stdin.write(buf)) await new Promise(r => ff.stdin.once('drain', r));
    if ((i - F0) % (FPS * 5) === 0) { const el = (Date.now() - t0) / 1000, n = i - F0 + 1; console.log(`[${process.env.JOB}] ${n}/${F1 - F0}  ${(el / n * 1000).toFixed(0)}ms/帧  剩余 ${((F1 - i) * el / n / 60).toFixed(1)} 分钟`); }
  }
  ff.stdin.end(); await new Promise(r => ff.on('close', r)); await browser.close(); process.exit(0);
}

// —— 截图
if (process.env.STILLS) {
  const { browser, grab } = await open();
  const dir = process.env.OUTDIR || path.join(here, 'shots'); fs.mkdirSync(dir, { recursive: true });
  for (const s of process.env.STILLS.split(',')) {
    const t = +s; fs.writeFileSync(path.join(dir, `t${t.toFixed(2).padStart(7, '0')}.jpg`), Buffer.from(await grab(t, 0.9), 'base64'));
  }
  await browser.close(); process.exit(0);
}

// —— 主进程：分段并行
const probe = await open(); const END_ALL = probe.END; await probe.browser.close();
const START = +(process.env.START || 0), END = +(process.env.END || END_ALL);
const OUT = process.env.OUT || path.join(here, 'output.mp4');
const JOBS = +(process.env.JOBS || 4);
const F0 = Math.round(START * FPS), F1 = Math.round(END * FPS), per = Math.ceil((F1 - F0) / JOBS);
const tmp = path.join(here, 'logs', 'parts'); fs.mkdirSync(tmp, { recursive: true });
const t0 = Date.now(); const parts = [];
await Promise.all(Array.from({ length: JOBS }, (_, j) => {
  const a = F0 + j * per, b = Math.min(F1, a + per); if (a >= b) return null;
  const part = path.join(tmp, `part${j}.mp4`); parts.push(part);
  return new Promise((res, rej) => {
    const p = spawn(process.execPath, [fileURLToPath(import.meta.url)], { env: { ...process.env, PART: part, F0: String(a), F1: String(b), JOB: String(j) }, stdio: 'inherit' });
    p.on('close', c => c === 0 ? res() : rej(new Error('job ' + j + ' failed')));
  });
}));
parts.sort();
fs.writeFileSync(path.join(tmp, 'list.txt'), parts.map(p => `file '${p.replace(/\\/g, '/')}'`).join('\n'));
await new Promise((res, rej) => {
  const p = spawn('ffmpeg', ['-y', '-loglevel', 'error', '-f', 'concat', '-safe', '0', '-i', path.join(tmp, 'list.txt'),
    ...(fs.existsSync(AUDIO) ? ['-ss', String(START), '-t', String(END - START), '-i', AUDIO, '-map', '0:v', '-map', '1:a', '-c:a', 'aac', '-b:a', '320k', '-shortest'] : []), '-c:v', 'copy', '-movflags', '+faststart', OUT], { stdio: 'inherit' });
  p.on('close', c => c === 0 ? res() : rej(new Error('mux failed')));
});
console.log(`完成 → ${OUT}  用时 ${((Date.now() - t0) / 60000).toFixed(1)} 分钟`);
