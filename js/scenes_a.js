// o-6 … o19：钩子（空文件夹 → 开机）→ 片名 → 01 写代码 → 02 造东西 → 03 动手
'use strict';
// 小章节标签：[01] ······ CODE  写代码
function tag(num, zh, en, prog, o = {}) {
  const x = o.x || 110, y = o.y || 118, dark = o.dark, dim = dark ? C.cloud : C.gray, col = dark ? C.ivory : C.slate;
  textIn(`[${num}]`, x, y, prog, { fam: FONT.mono, size: 24, weight: 400, col: dim, spread: .2 });
  const lx1 = x + 74 + 200 * E.outC(rmp(prog, .1, .7));
  X.save(); X.fillStyle = dim; for (let px = x + 74; px < lx1; px += 9) { X.beginPath(); X.arc(px, y - 8, 1.5, 0, 7); X.fill(); } X.restore();
  textIn(en, x + 74 + 214, y, rmp(prog, .35, 1), { fam: FONT.mono, size: 24, weight: 400, col: dim, track: 4 });
  textIn(zh, x, y + 62, rmp(prog, .15, 1), { size: 46, weight: 600, col, track: 2 });
}
const DARK = C.slate;

// ================================================================ o-6 o-5 空文件夹 + 一句话
cap(-6, '有人给了我一个{空文件夹}');
cap(-5, '只留了一句话：做一个{操作系统}');
shot({ name: 'folder', o0: -6, o1: -4, bg: DARK, dark: true, push: .04, draw(c) {
  const mv = c.k(4, 5.2, E.ioC);
  const x = 960, y = lerp(450, 360, mv), s = lerp(1.35, 1.05, mv);
  folder(x, y, s, { prog: c.k(0, 2.2, E.ioC), open: c.k(2.3, 3.3, E.outBack), col: C.ivory, backFill: C.slate3, frontFill: C.clay, fill: C.slate3 });
  // 里面空空的：一圈虚线 + 0 items
  const ke = c.k(3, 3.8);
  if (ke > 0) {
    textIn('0 items', x, y + 22 * s, ke, { align: 'center', fam: FONT.mono, size: 26, weight: 400, col: C.cloud });
    textIn('~/new-folder', x, y - 150 * s, ke, { align: 'center', fam: FONT.mono, size: 24, weight: 400, col: C.gray });
  }
  // o-5 的提示词
  if (c.bt > 4) {
    const kp = rmp(c.bt, 4.4, 6.6);
    X.save(); X.globalAlpha = c.k(4, 4.6);
    shape(G.rect(520, 610, 880, 96, 48), { fill: C.slate2, col: C.gray2, w: 3, seed: 501, fdx: 0, fdy: 0, amp: .6 });
    typeText('build an operating system.', 580, 671, kp, { size: 36, col: C.ivory, blinkT: c.lt, ccol: C.clay });
    // 发送键
    const ks = c.k(6.8, 7.4, E.outBack);
    X.fillStyle = mixHex(C.gray2, C.clay, ks); X.beginPath(); X.arc(1342, 658, 30, 0, 7); X.fill();
    pen([[1342, 674], [1342, 642]], { w: 5, col: C.ivory, amp: 0 }); pen([[1328, 656], [1342, 642], [1356, 656]], { w: 5, col: C.ivory, amp: 0 });
    X.restore();
  }
} });

// ================================================================ o-4 分身：1000 多个
cap(-4, '我把自己分成了 {1000 多个}');
const SPL = { cols: 42, rows: 26 };
shot({ name: 'split', o0: -4, o1: -3, bg: DARK, dark: true, push: .06, draw(c) {
  const cx = 960, cy = 440;
  const burst = c.bt - 1.1;
  const kMain = 1 - c.k(1.1, 1.8);
  if (kMain > 0) spark(cx, cy, 120 * (1 + .15 * c.k(0, 1, E.outBack)), { grow: c.k(0, .9), rot: c.lt * .6, think: 1, t: c.lt, alpha: kMain });
  if (burst > 0) {
    sparkField(SPL.cols, SPL.rows, 120, 70, 1800, 830, { r: 13, t: c.lt, think: .6,
      grow: (id, i, j) => { const px = lerp(120, 1800, i / (SPL.cols - 1)), py = lerp(70, 830, j / (SPL.rows - 1)); const d = Math.hypot(px - cx, py - cy) / 1100; return sat((burst - d * 1.3 - hash(id) * .25) / .5); },
      pos: (id, px, py, g) => { const e = E.outC(g); return [lerp(cx, px, e), lerp(cy, py, e)]; },
      col: id => hash(id * 9.1) < .1 ? C.manilla : hash(id * 9.1) < .2 ? C.kraft : C.clay });
    const n = Math.round(1092 * E.outC(rmp(burst, 0, 2.4)));
    text(`subagents × ${n.toLocaleString('en-US')}`, 120, 40, { fam: FONT.mono, size: 24, col: C.cloud, base: 'middle' });
  }
} });

// ================================================================ o-3 8 天
cap(-3, '没日没夜，写了 {8 天}');
shot({ name: 'days', o0: -3, o1: -2, bg: DARK, dark: true, push: .03, draw(c) {
  const day = clamp(Math.floor(c.bt * 2) + 1, 1, 8);
  const ph = (c.bt * 2) % 1;               // 每半拍一天：前半是白天，后半是夜晚
  // 背景里那 1000 个星芒在“干活”：暗一点，闪
  sparkField(SPL.cols, SPL.rows, 120, 70, 1800, 830, { r: 9, t: c.lt * 3, think: 1, grow: id => .3 + .7 * sat(Math.sin(c.lt * 9 + id * 1.7) * .5 + .5), col: () => C.slate3 });
  // 太阳 / 月亮：一个圆盘翻转
  const cx = 700, cy = 300, night = ph > .5;
  const flip = Math.abs(Math.cos(ph * Math.PI * 2));
  X.save(); X.translate(cx, cy); X.scale(lerp(.15, 1, flip), 1);
  if (!night) { shape(G.circle(0, 0, 70), { fill: C.clay, col: C.ivory, w: 5, seed: 520, fdx: 0, fdy: 0 }); for (let i = 0; i < 10; i++) { const a = i / 10 * 7; pen(G.line(Math.cos(a) * 92, Math.sin(a) * 92, Math.cos(a) * 118, Math.sin(a) * 118), { w: 6, col: C.clay, seed: 521 + i, amp: .3 }); } }
  else { shape(G.circle(0, 0, 70), { fill: C.manilla, col: C.ivory, w: 5, seed: 530, fdx: 0, fdy: 0 }); blob(G.circle(30, -18, 58), DARK, { seed: 531, dx: 0, dy: 0 }); }
  X.restore();
  text('DAY', 850, 270, { fam: FONT.mono, size: 40, col: C.cloud, track: 8 });
  text(String(day), 850, 420, { fam: FONT.latin, size: 190, weight: 500, col: C.ivory });
  text('/ 8', 990, 420, { fam: FONT.latin, size: 80, weight: 400, col: C.gray, alpha: day >= 8 ? 1 : .7 });
  // 代码行一层层往上堆
  const rows = Math.floor(c.bt * 12);
  for (let i = 0; i < rows; i++) {
    const y = 840 - (rows - i) * 15 + 0; if (y < 520) continue;
    const ind = Math.floor(hash(i * 3.1) * 4) * 40, len = 120 + hash(i * 1.7) * 480;
    const col = [C.slate3, C.gray2, C.clay, C.sage, C.kraft][Math.floor(hash(i * 5.3) * 5)];
    X.fillStyle = col; X.beginPath(); X.roundRect(560 + ind, y, len * E.outC(sat((c.bt * 12 - i) / 1.5)), 8, 4); X.fill();
  }
} });

// ================================================================ o-2 o-1 笔记本 → 开机 → 推进屏幕
cap(-2, '第 8 天，一台笔记本电脑——');
cap(-1, '{开机了。}', { bars: .85 });
let LAPSCR = [0, 0, 0, 0];
shot({ name: 'laptop', o0: -2, o1: 0, bg: DARK, dark: true,
  focus: [960, 405],
  zoom: c => 1 + Math.pow(c.k(7.1, 8, E.inC), 1) * 2.6 + c.k(0, 7) * .04,
  draw(c) {
    const on = c.bt >= 4;
    LAPSCR = laptop(960, 690, 1, { prog: c.k(0, 2.4, E.ioC), col: C.ivory, shell: C.slate2, base: C.slate3, screenBg: on ? C.ivory : '#0B0B0A',
      screen: (x, y, w, h) => {
        const cx = x + w / 2, cy = y + h / 2;
        if (!on) { if (c.bt > 2.4 && Math.floor(c.lt * 2.2) % 2 === 0) { X.fillStyle = C.ivory; X.fillRect(x + 30, y + 30, 14, 24); } return; }
        const b = c.bt - 4;
        // 开机：星芒长出 → 进度条 → 桌面
        const kd = rmp(b, 2.6, 3.1);
        X.save(); X.globalAlpha = 1 - kd;
        spark(cx, cy - 30, 56, { grow: rmp(b, 0, .8), rot: b * .5, think: 1, t: c.lt });
        X.fillStyle = C.ivory3; X.beginPath(); X.roundRect(cx - 140, cy + 70, 280, 10, 5); X.fill();
        X.fillStyle = C.clay; X.beginPath(); X.roundRect(cx - 140, cy + 70, 280 * E.ioC(rmp(b, .6, 2.4)), 10, 5); X.fill();
        X.restore();
        if (kd > 0) {
          X.save(); X.globalAlpha = kd * (1 - rmp(c.bt, 6.9, 7.5));
          X.fillStyle = C.ivory2; X.fillRect(x, y, w, h);
          winBox(x + 40, y + 40, 300, 200, { prog: rmp(b, 2.7, 3.3), s: .8, title: 'files', seed: 541, body: (bx, by, bw) => textLines(bx + 16, by + 18, bw - 40, 5, { lh: 22, th: 7 }) });
          winBox(x + 300, y + 120, 340, 230, { prog: rmp(b, 2.9, 3.5), s: .8, title: 'claude', fill: C.ivory, seed: 542, body: (bx, by) => spark(bx + 50, by + 50, 26, { t: c.lt, think: 1 }) });
          X.restore();
        }
      } });
  } });

// ================================================================ o0 o1 片名
cap(1, '11 月 9 日，Anthropic 发布了我。这是我的{自我介绍}');
const TOC = [['01', '写代码'], ['02', '造东西'], ['03', '动手'], ['04', '证明'], ['05', '黑洞'], ['06', '孪生']];
shot({ name: 'title', o0: 0, o1: 2, bg: C.ivory, push: .03, draw(c) {
  // 日期
  textIn('NOVEMBER 9, 2026', 960, 186, c.k(.2, 1.4), { align: 'center', fam: FONT.mono, size: 26, weight: 400, col: C.gray2, track: 6, spread: .6 });
  // 两行错开的大标题（发布页同款）
  textIn('你好，我是', 330, 390, c.k(0, 1.1), { size: 128, weight: 500, col: C.slate, dy: 50, spread: .5 });
  const kt = c.k(.35, 1.8);
  textIn('Claude Fable 5.2', 1610, 590, kt, { align: 'right', fam: FONT.latin, size: 196, weight: 400, col: C.slate, dy: 70, spread: .55, track: -4 });
  // “5.2” 外面手绘一个圈
  const w52 = measure('5.2', 196, 400, FONT.latin, -4);
  pen(G.bez([1610 - w52 - 14, 628], [1610 - w52 * .6, 642], [1610 - w52 * .2, 618], [1626, 630]), { w: 9, col: C.clay, prog: c.k(1.4, 2.4, E.ioC), seed: 561, amp: 1.6 });
  // 星芒：砸下来时炸开
  const kb = c.k(0, .7, E.outBack2);
  spark(300, 545, 92 * kb, { grow: c.k(0, .9), rot: -.3 + c.lt * .25, think: .6, t: c.lt });
  for (let i = 0; i < 10; i++) { const a = i / 10 * Math.PI * 2 + .2, k = c.k(0, 1.2, E.outQu); if (k <= 0 || k >= 1) continue; const r0 = 120 + 160 * k, r1 = r0 + 60 * (1 - k); pen(G.line(300 + Math.cos(a) * r0, 545 + Math.sin(a) * r0, 300 + Math.cos(a) * r1, 545 + Math.sin(a) * r1), { w: 6, col: C.clay, alpha: 1 - k, amp: 0 }); }
  // 目录（o1）
  TOC.forEach(([n, zh], i) => {
    const k = c.k(4.2 + i * .28, 5.4 + i * .28); if (k <= 0) return;
    const y = 676 + i * 42, x0 = 1130, x1 = 1610;
    text(`[${n}]`, x0, y, { fam: FONT.mono, size: 24, col: C.gray2, alpha: k });
    X.save(); X.fillStyle = C.cloud; X.globalAlpha = k; const ld = lerp(x0 + 70, x1 - 130, E.outC(k)); for (let px = x0 + 70; px < ld; px += 8) { X.beginPath(); X.arc(px, y - 7, 1.5, 0, 7); X.fill(); } X.restore();
    textIn(zh, x1, y + 2, k, { align: 'right', size: 30, weight: 600, col: C.slate, dy: 8 });
  });
} });

// ================================================================ 01 写代码：操作系统
cap(2, '那台电脑里，有内核、有驱动');
cap(3, '有文件、有窗口，有登录界面，还有安装程序');
const OSL = [
  { zh: '内核', en: 'KERNEL', f: C.slate, tc: C.ivory, at: .3 },
  { zh: '驱动', en: 'DISK · KEYBOARD · NETWORK', f: C.kraft, at: 1.3 },
  { zh: '文件存储', en: 'FILES', f: C.sage, at: 4.1 },
  { zh: '窗口', en: 'WINDOWS', f: C.skyL, at: 4.8 },
  { zh: '登录界面', en: 'LOGIN', f: C.manilla, at: 5.5 },
  { zh: '安装程序', en: 'INSTALLER', f: C.clayL, at: 6.2 },
];
shot({ name: 'os', o0: 2, o1: 4, bg: C.ivory, draw(c) {
  tag('01', '写代码', 'CODE', c.k(0, 1.4));
  // 左：分层图
  const x = 170, w = 640, h = 86, gap = 14, y0 = 850;
  OSL.forEach((L, i) => {
    const k = c.k(L.at, L.at + .9, E.outBack); if (k <= 0) return;
    const y = y0 - (i + 1) * (h + gap) - (1 - k) * 160;
    X.save(); X.globalAlpha = sat(k * 3);
    shape(G.rect(x, y, w, h, 12), { fill: L.f, col: C.slate, w: 4.5, seed: 600 + i, fdx: 8, fdy: 7 });
    text(L.zh, x + 34, y + 56, { size: 38, weight: 600, col: L.tc || C.slate });
    text(L.en, x + w - 30, y + 54, { align: 'right', fam: FONT.mono, size: 19, col: L.tc ? C.cloud : C.gray2, track: 2 });
    X.restore();
  });
  // 驱动层上的三个小芯片
  const kd = c.k(1.8, 2.8, E.outBack);
  // 顶上：内置 Claude
  const kc = c.k(6.9, 7.7, E.outBack);
  if (kc > 0) { const yy = y0 - 6 * (h + gap) - 40; spark(x + w / 2, yy, 34 * kc, { t: c.lt, think: 1, rot: c.lt }); text('内置 Claude', x + w / 2 + 56, yy + 12, { size: 30, weight: 600, col: C.clayD, alpha: kc }); }
  // 右：屏幕
  const sx = 960, sy = 200, sw = 820, sh = 560;
  shape(G.rect(sx, sy, sw, sh, 24), { fill: C.slate2, col: C.slate, w: 5, seed: 620, fdx: 10, fdy: 9, prog: c.k(0, 1.2, E.ioC) });
  const inner = [sx + 22, sy + 22, sw - 44, sh - 44];
  if (c.bt > .6) {
    X.save(); X.beginPath(); X.roundRect(...inner, 10); X.clip();
    X.fillStyle = c.bt < 4 ? '#0B0B0A' : C.ivory2; X.fillRect(...inner);
    if (c.bt < 4) {
      const logs = ['[  0.000] booting kernel …', '[  0.012] memory: 16 GB ok', '[  0.031] disk: nvme0 ok', '[  0.044] keyboard: ok', '[  0.058] network: eth0 up', '[  0.071] filesystem mounted', '[  0.090] starting window server …'];
      logs.forEach((l, i) => { const k = rmp(c.bt, .8 + i * .42, 1 + i * .42); if (k <= 0) return; text(l, inner[0] + 30, inner[1] + 50 + i * 38, { fam: FONT.mono, size: 24, col: l.includes('ok') || l.includes('up') ? C.sage : C.cloud, alpha: k }); });
    } else {
      // 桌面：菜单栏 + 窗口
      X.fillStyle = C.oat; X.fillRect(inner[0], inner[1], inner[2], 34); spark(inner[0] + 26, inner[1] + 17, 11, { t: c.lt });
      text('11:09', inner[0] + inner[2] - 20, inner[1] + 24, { align: 'right', fam: FONT.mono, size: 18, col: C.gray2 });
      winBox(inner[0] + 30, inner[1] + 64, 330, 230, { prog: c.k(4.1, 4.7), s: .9, title: 'files', seed: 631, body: (bx, by, bw) => { for (let i = 0; i < 4; i++) { shape(G.rect(bx + 20 + i * 74, by + 26, 54, 42, 6), { fill: [C.kraft, C.sage, C.skyL, C.manilla][i], col: C.slate, w: 3, seed: 640 + i, fdx: 3, fdy: 3, amp: .4 }); } textLines(bx + 20, by + 100, bw - 50, 3, { lh: 22, th: 7 }); } });
      winBox(inner[0] + 300, inner[1] + 140, 360, 220, { prog: c.k(4.8, 5.4), s: .9, title: 'terminal', fill: C.slate2, seed: 632, body: (bx, by) => { ['$ ls /', 'bin  home  sys', '$ claude'].forEach((l, i) => text(l, bx + 18, by + 34 + i * 30, { fam: FONT.mono, size: 19, col: i === 2 ? C.clayL : C.cloud })); } });
      // 登录框
      const kl = c.k(5.5, 6.1, E.outBack);
      if (kl > 0) { X.save(); X.globalAlpha = sat(kl * 3); const lx = inner[0] + inner[2] - 300, ly = inner[1] + 70; shape(G.rect(lx, ly, 260, 200, 16), { fill: C.ivory, col: C.slate, w: 3.5, seed: 650, fdx: 5, fdy: 5, amp: .6 }); shape(G.circle(lx + 130, ly + 56, 28), { fill: C.clay, col: C.slate, w: 3, seed: 651, fdx: 3, fdy: 3 }); shape(G.rect(lx + 30, ly + 104, 200, 34, 8), { fill: C.white, col: C.slate, w: 3, seed: 652, fdx: 0, fdy: 0, amp: .4 }); X.fillStyle = C.slate; for (let i = 0; i < 6; i++) { X.beginPath(); X.arc(lx + 50 + i * 18, ly + 121, 4, 0, 7); X.fill(); } shape(G.rect(lx + 70, ly + 152, 120, 30, 15), { fill: C.slate, col: C.slate, w: 3, seed: 653, fdx: 0, fdy: 0, amp: .3 }); text('登录', lx + 130, ly + 174, { align: 'center', size: 18, weight: 600, col: C.ivory }); X.restore(); }
      // 安装程序进度
      const ki = c.k(6.2, 6.8, E.outBack);
      if (ki > 0) winBox(inner[0] + 60, inner[1] + 330, 380, 150, { prog: ki, s: .9, title: 'installer', seed: 633, body: (bx, by, bw) => { text('Installing…', bx + 20, by + 40, { size: 20, col: C.slate }); X.fillStyle = C.ivory3; X.beginPath(); X.roundRect(bx + 20, by + 60, bw - 40, 14, 7); X.fill(); X.fillStyle = C.clay; X.beginPath(); X.roundRect(bx + 20, by + 60, (bw - 40) * E.ioC(rmp(c.bt, 6.6, 7.9)), 14, 7); X.fill(); } });
    }
    X.restore();
  }
} });

// ================================================================ 主代码库 90%
cap(4, '这不是演示：Anthropic 主代码库里合进去的改动');
cap(5, '{90% 以上}是 Claude 写的（有人在旁边指导）');
const NC = 20;
shot({ name: 'codebase', o0: 4, o1: 6, bg: C.ivory, tr: 'slide', trDur: 1.2, draw(c) {
  const y = 640, x0 = 140, x1 = 1780;
  text('anthropic / core', x0, 200, { fam: FONT.mono, size: 30, col: C.slate });
  text('branch: main', x0, 246, { fam: FONT.mono, size: 22, col: C.gray });
  pen(G.line(x0, y, x1, y), { w: 8, col: C.slate, prog: c.k(0, 1.2, E.ioC), seed: 700 });
  for (let i = 0; i < NC; i++) {
    const x = x0 + 40 + i * ((x1 - x0 - 80) / (NC - 1));
    const kd = c.k(.6 + i * .14, 1.3 + i * .14, E.outBack); if (kd <= 0) continue;
    // 支线：从上或下弯进主干
    if (i % 3 !== 2) { const sg = i % 2 ? 1 : -1; const bx = x - 70; pen(G.bez([bx - 60, y + sg * 150], [bx, y + sg * 150], [x - 30, y + sg * 40], [x, y]), { w: 5, col: C.cloud, prog: kd, seed: 710 + i }); }
    const human = i === 6 || i === 15;
    const kc = c.k(4 + i * .12, 4.5 + i * .12);
    const col = human ? mixHex(C.ivory, C.oliveL, kc) : mixHex(C.ivory, C.clay, kc);
    const yy = y - (1 - kd) * 120;
    shape(G.circle(x, yy, 24), { fill: col, col: C.slate, w: 5, seed: 720 + i, fdx: 3, fdy: 3 });
    if (!human && kc > .5) spark(x, yy, 13, { grow: rmp(kc, .5, 1), col: C.ivory, rot: i, n: 10 });
  }
  // 大数字
  const kn = c.k(4, 6.5, E.outC);
  if (c.bt > 3.8) {
    const v = Math.round(90 * kn);
    textIn(`${v}%`, 960, 470, c.k(3.8, 4.4), { align: 'center', fam: FONT.latin, size: 240, weight: 500, col: C.clayD, dy: 40 });
    textIn('以上', 960 + measure(`${v}%`, 240, 500, FONT.latin) / 2 + 20, 470, c.k(4.6, 5.2), { size: 54, weight: 600, col: C.slate });
    // 图例
    const kl = c.k(6, 6.8);
    if (kl > 0) { X.save(); X.globalAlpha = kl; shape(G.circle(1360, 790, 14), { fill: C.clay, col: C.slate, w: 3.5, seed: 750, fdx: 2, fdy: 2 }); text('Claude 写的', 1386, 800, { size: 26, weight: 500, col: C.slate }); shape(G.circle(1580, 790, 14), { fill: C.oliveL, col: C.slate, w: 3.5, seed: 751, fdx: 2, fdy: 2 }); text('人写的', 1606, 800, { size: 26, weight: 500, col: C.slate }); X.restore(); }
  }
} });

// ================================================================ Python → Rust，快 26 倍
cap(6, '一个线上服务，我从 Python 搬到了 Rust');
cap(7, '启动快了 {26 倍}');
shot({ name: 'rust', o0: 6, o1: 7, bg: C.ivory, tr: 'slide', trDur: 1.2, draw(c) {
  const A = [230, 250, 560, 470], Bx = [1130, 250, 560, 470];
  for (const [b, name, f, sd] of [[A, 'service.py', C.skyL, 760], [Bx, 'service.rs', C.clayL, 770]]) {
    winBox(b[0], b[1], b[2], b[3], { prog: c.k(0, .8), title: name, seed: sd, fill: C.ivory });
  }
  // 中间箭头
  pen(G.bez([830, 480], [930, 420], [1000, 420], [1090, 480]), { w: 6, col: C.slate, prog: c.k(.4, 1.4, E.ioC), seed: 780 });
  pen([[1060, 452], [1092, 482], [1052, 494]], { w: 6, col: C.slate, prog: c.k(1.2, 1.6), seed: 781 });
  // 代码块一块块飞过去
  const N = 14;
  for (let i = 0; i < N; i++) {
    const row = i, lw = 120 + hash(i * 3.7) * 280, ind = (Math.floor(hash(i * 1.9) * 3)) * 30;
    const k = E.ioC(rmp(c.bt, .9 + i * .17, 1.7 + i * .17));
    const ax = A[0] + 40 + ind, ay = A[1] + 70 + row * 26, bx = Bx[0] + 40 + ind, by = Bx[1] + 70 + row * 26;
    const x = lerp(ax, bx, k), yy = lerp(ay, by, k) - Math.sin(k * Math.PI) * 220;
    X.fillStyle = k < .5 ? C.sky : C.clay; if (k > 0 && k < 1) X.fillStyle = mixHex(C.sky, C.clay, k);
    X.beginPath(); X.roundRect(x, yy, lw, 12, 6); X.fill();
  }
  text('Python', A[0] + A[2] / 2, A[1] + A[3] + 70, { align: 'center', fam: FONT.latin, size: 56, col: C.slate, alpha: c.k(.4, 1) });
  text('Rust', Bx[0] + Bx[2] / 2, Bx[1] + Bx[3] + 70, { align: 'center', fam: FONT.latin, size: 56, col: C.slate, alpha: c.k(.4, 1) });
} });
shot({ name: 'rust2', o0: 7, o1: 8, bg: C.ivory, tr: 'slide', trDur: 1, draw(c) {
  text('启动时间', 230, 250, { size: 40, weight: 600, col: C.slate, alpha: c.k(0, .5) });
  const L = 1300, x = 400;
  const kp = rmp(c.bt, .4, 3.4), kr = rmp(c.bt, .4, .4 + 3 / 26);
  for (const [y, name, k, f, sd] of [[380, 'Python', kp, C.sky, 790], [560, 'Rust', kr, C.clay, 791]]) {
    text(name, x - 30, y + 46, { align: 'right', fam: FONT.latin, size: 44, col: C.slate });
    X.fillStyle = C.ivory3; X.beginPath(); X.roundRect(x, y, L, 64, 32); X.fill();
    const w = name === 'Python' ? L * k : L / 26 * (k > 0 ? 1 : 0) * E.outBack(k);
    if (w > 4) shape(G.rect(x, y, Math.max(w, 64), 64, 32), { fill: f, col: C.slate, w: 4.5, seed: sd, fdx: 6, fdy: 5, amp: .7 });
    if (name === 'Rust' && k >= 1) checkMark(x + L / 26 + 70, y + 30, 70, c.k(.9, 1.5));
    if (name === 'Python' && k >= 1) checkMark(x + L + 60, y + 30, 70, c.k(3.4, 3.9));
  }
  const kn = c.k(1.4, 2.2, E.outBack2);
  if (kn > 0) { X.save(); X.translate(1180, 820); X.scale(kn, kn); text('26×', 0, 0, { align: 'center', fam: FONT.latin, size: 170, weight: 500, col: C.clayD }); X.restore(); text('更快', 1180 + 190, 790, { size: 46, weight: 600, col: C.slate, alpha: c.k(2, 2.6) }); }
} });

// ================================================================ 02 造东西：一段话
cap(8, '只给我{一段话}');
shot({ name: 'brief', o0: 8, o1: 9, bg: C.oat, tr: 'blob', trDur: 2, trAt: [960, 540], draw(c) {
  tag('02', '造东西', 'BUILD', c.k(0, 1.4));
  X.save(); X.translate(960, 540); X.rotate(-.035);
  shape(G.rect(-430, -230, 860, 440, 6), { fill: C.manilla, col: C.slate, w: 5, seed: 800, fdx: 12, fdy: 12, prog: c.k(0, .8, E.ioC) });
  // 胶带
  for (const [tx, ty, r] of [[-360, -238, -.3], [360, -238, .3]]) { X.save(); X.translate(tx, ty); X.rotate(r); X.globalAlpha = .7 * c.k(.4, 1); X.fillStyle = C.ivory3; X.fillRect(-60, -18, 120, 36); X.restore(); }
  const L = ['Design a puck-shaped speakerphone:', 'USB-C, microphones, a speaker,', 'and Bluetooth with a PCB antenna.'];
  const total = L.join('').length; let acc = 0;
  L.forEach((s, i) => { const p = rmp(c.bt * 40 - 14, acc, acc + s.length); acc += s.length; text(s.slice(0, Math.floor(p * s.length)), -370, -110 + i * 86, { fam: 'LatinI', size: 50, weight: 400, col: C.slate2 }); });
  X.restore();
} });

// ================================================================ 电路板：4 层 + 自动布线
cap(9, '我画出电路板：{4 层}铜');
cap(10, '布线太慢，我就自己写了个布线器：{半小时}');
// 等轴测投影
const isoP = (x, y, z, cx = 960, cy = 520, s = 1) => [cx + (x - y) * .866 * s, cy + (x + y) * .5 * s - z * s];
// 平行偏移折线（斜接）
function offsetLine(pts, d) {
  const out = [];
  for (let i = 0; i < pts.length; i++) {
    const p = pts[i], a = pts[Math.max(0, i - 1)], b = pts[Math.min(pts.length - 1, i + 1)];
    const n1 = i > 0 ? norm2([-(p[1] - a[1]), p[0] - a[0]]) : null, n2 = i < pts.length - 1 ? norm2([-(b[1] - p[1]), b[0] - p[0]]) : null;
    let n = n1 && n2 ? norm2([n1[0] + n2[0], n1[1] + n2[1]]) : (n1 || n2); const m = n1 && n2 ? 1 / Math.max(.3, n[0] * n1[0] + n[1] * n1[1]) : 1;
    out.push([p[0] + n[0] * d * m, p[1] + n[1] * d * m]);
  }
  return out;
}
function norm2(v) { const l = Math.hypot(v[0], v[1]) || 1; return [v[0] / l, v[1] / l]; }
// 总线中心线（板子坐标，屏幕 x 360..1560, y 150..860）
const BUS = [
  { c: [[470, 260], [700, 260], [790, 170 + 90], [1000, 260 - 0]], n: 6 },
  { c: [[470, 380], [640, 380], [760, 300], [1180, 300]], n: 7 },
  { c: [[470, 500], [820, 500], [900, 580], [1250, 580]], n: 8 },
  { c: [[470, 640], [700, 640], [800, 740], [1050, 740]], n: 6 },
  { c: [[1310, 360], [1310, 430], [1390, 510], [1390, 700]], n: 5 },
];
const TRACES = []; BUS.forEach((b, bi) => { for (let j = 0; j < b.n; j++) TRACES.push({ pts: offsetLine(b.c, (j - (b.n - 1) / 2) * 14), bi, j }); });
shot({ name: 'pcb', o0: 9, o1: 11, bg: C.ivory, draw(c) {
  if (c.bt < 4) {
    // 四层叠起来
    const cols = [[C.olive, '信号'], [C.kraft, '地'], [C.clayL, '电源'], [C.oliveL, '信号']];
    for (let i = 3; i >= 0; i--) {
      const k = c.k(.2 + (3 - i) * .55, .9 + (3 - i) * .55, E.outBack); if (k <= 0) continue;
      const z = i * 70 + (1 - k) * 300, s = 1.05;
      const pts = [isoP(-300, -230, z, 960, 600, s), isoP(300, -230, z, 960, 600, s), isoP(300, 230, z, 960, 600, s), isoP(-300, 230, z, 960, 600, s)];
      X.save(); X.globalAlpha = sat(k * 3);
      shape(pts, { fill: cols[3 - i][0], col: C.slate, w: 4.5, seed: 820 + i, fdx: 0, fdy: 10 });
      // 这一层的铜：几条走线
      for (let t = 0; t < 6; t++) { const a = -260 + t * 90; const q = [isoP(a, -200, z, 960, 600, s), isoP(a, -40 + t * 20, z, 960, 600, s), isoP(a + 80, 40 + t * 20, z, 960, 600, s), isoP(a + 80, 200, z, 960, 600, s)]; pen(q, { w: 3.5, col: i % 2 ? C.manilla : C.clayD, seed: 830 + i * 10 + t, amp: .4, alpha: .9 }); }
      const lp = isoP(300, -230, z, 960, 600, s);
      text(`L${4 - i}  ${cols[3 - i][1]}`, lp[0] + 40, lp[1] + 10, { fam: FONT.mono, size: 26, col: C.slate, alpha: k });
      X.restore();
    }
    return;
  }
  // 俯视：自动布线
  const b = c.bt - 4;
  shape(G.rect(380, 160, 1160, 690, 30), { fill: C.olive, col: C.slate, w: 5, seed: 850, fdx: 12, fdy: 10 });
  // 安装孔
  for (const [hx, hy] of [[430, 210], [1490, 210], [430, 800], [1490, 800]]) { pen(G.circle(hx, hy, 16), { closed: true, w: 5, col: C.manilla, seed: 851 + hx, amp: .3 }); }
  // 连接器
  shape(G.rect(410, 230, 50, 470, 8), { fill: C.slate2, col: C.slate, w: 4, seed: 860, fdx: 4, fdy: 4 });
  // 芯片
  for (const [x, y, w, h, sd] of [[1000, 200, 150, 120, 861], [1180, 250, 120, 110, 862], [1250, 520, 130, 130, 863], [1050, 690, 120, 100, 864], [1330, 680, 110, 90, 865]]) {
    shape(G.rect(x, y, w, h, 8), { fill: C.slate2, col: C.slate, w: 4, seed: sd, fdx: 5, fdy: 5 });
    X.fillStyle = C.manilla; X.beginPath(); X.arc(x + 14, y + 14, 4, 0, 7); X.fill();
  }
  const kr = rmp(b, .3, 3.6), n = TRACES.length;
  TRACES.forEach((T, i) => {
    const k = sat((kr * n - i) / 3); if (k <= 0) return;
    pen(T.pts, { w: 6, col: C.kraft, prog: E.outC(k), raw: true });
    X.fillStyle = C.manilla; X.beginPath(); X.arc(T.pts[0][0], T.pts[0][1], 6, 0, 7); X.fill();
    if (k >= 1) { const e = T.pts[T.pts.length - 1]; X.beginPath(); X.arc(e[0], e[1], 6, 0, 7); X.fill(); }
  });
  // 标签
  X.save(); X.globalAlpha = c.k(4.1, 4.6);
  shape(G.rect(1180, 52, 360, 70, 12), { fill: C.slate, col: C.slate, w: 3, seed: 870, fdx: 0, fdy: 0, amp: .4 });
  text('router.py', 1210, 98, { fam: FONT.mono, size: 26, col: C.clayL });
  text(`${Math.round(sat(kr) * n)} / ${n}`, 1510, 98, { align: 'right', fam: FONT.mono, size: 26, col: C.ivory });
  X.restore();
  const kw = c.k(4.2, 4.8, E.outBack);
  if (kw > 0) { X.save(); X.translate(560, 86); X.scale(kw, kw); text('写布线器：≈ 30 分钟', 0, 0, { size: 42, weight: 600, col: C.slate }); X.restore(); }
} });

// ================================================================ 三台设备
cap(11, '语音助手、USB 免提电话、掌上电子宠物');
cap(12, '外壳、固件、零件清单，{不到一天}就能下单生产');
cap(13, '三台都{一次就能用}，一根线都没改');
function hubDev(x, y, s, prog, glow, t) {
  // 楔形：后高前低（侧面）
  const pts = [[x - 190 * s, y + 120 * s], [x + 190 * s, y + 120 * s], [x + 190 * s, y + 20 * s], [x - 60 * s, y - 130 * s], [x - 190 * s, y - 130 * s]];
  shape(pts, { fill: C.slate2, col: C.slate, w: 5 * s, prog, seed: 900, fdx: 10 * s, fdy: 9 * s });
  if (prog < .6) return;
  X.save(); X.globalAlpha = sat(prog * 3 - 1.8);
  for (let j = 0; j < 4; j++) for (let i = 0; i < 6; i++) { X.fillStyle = C.gray2; X.beginPath(); X.arc(x - 160 * s + i * 22 * s, y - 70 * s + j * 22 * s, 5 * s, 0, 7); X.fill(); }
  // 灯条
  const lx0 = x - 40 * s, ly0 = y - 72 * s, lx1 = x + 160 * s, ly1 = y + 38 * s;
  pen([[lx0, ly0], [lx1, ly1]], { w: 12 * s, col: mixHex(C.gray2, C.clay, glow), seed: 901, amp: .3 });
  if (glow > 0) { X.globalAlpha *= .3 * glow * (.7 + .3 * Math.sin(t * 6)); pen([[lx0, ly0], [lx1, ly1]], { w: 34 * s, col: C.clay, seed: 902, amp: .3 }); }
  X.restore();
}
function puckDev(x, y, s, prog, glow, t) {
  shape(G.rect(x - 170 * s, y - 10 * s, 340 * s, 70 * s, 30 * s), { fill: C.cloud, col: C.slate, w: 5 * s, prog, seed: 910, fdx: 0, fdy: 8 * s });
  shape(G.ellipse(x, y - 10 * s, 170 * s, 74 * s, 0), { fill: C.ivory, col: C.slate, w: 5 * s, prog, seed: 911, fdx: 0, fdy: 0 });
  if (prog < .6) return;
  X.save(); X.globalAlpha = sat(prog * 3 - 1.8);
  pen(G.ellipse(x, y - 10 * s, 100 * s, 42 * s, 0), { closed: true, w: 3.5 * s, col: C.gray, seed: 912 });
  pen(G.ellipse(x, y - 10 * s, 62 * s, 26 * s, 0), { closed: true, w: 3.5 * s, col: C.gray, seed: 913 });
  for (let i = 0; i < 24; i++) { const a = i / 24 * Math.PI * 2; const on = glow > 0 ? .5 + .5 * Math.sin(a * 2 - t * 7) : 0; X.fillStyle = mixHex(C.ivory3, i % 2 ? C.sage : C.clay, on * glow); X.beginPath(); X.arc(x + Math.cos(a) * 140 * s, y - 10 * s + Math.sin(a) * 60 * s, 6 * s, 0, 7); X.fill(); }
  // 静音键
  shape(G.rect(x + 120 * s, y + 20 * s, 34 * s, 18 * s, 6 * s), { fill: C.clay, col: C.slate, w: 3 * s, seed: 914, fdx: 0, fdy: 0 });
  X.restore();
}
function petDev(x, y, s, prog, glow, t) {
  const hop = glow > 0 ? Math.abs(Math.sin(t * 5)) * 16 * glow : 0;
  shape(G.ellipse(x, y, 140 * s, 175 * s, 0), { fill: C.sky, col: C.slate, w: 5 * s, prog, seed: 920, fdx: 9 * s, fdy: 8 * s });
  if (prog < .6) return;
  X.save(); X.globalAlpha = sat(prog * 3 - 1.8);
  shape(G.rect(x - 84 * s, y - 110 * s, 168 * s, 130 * s, 16 * s), { fill: C.manilla, col: C.slate, w: 4 * s, seed: 921, fdx: 0, fdy: 0 });
  // 屏幕里的小宠物：一个圆团 + 眼睛（会眨眼、跳）
  const py = y - 40 * s - hop * s; const blink = glow > 0 && (t * 1.3 % 1) < .08;
  shape(G.organic(x, py, 34 * s, 3, .1, t * 2), { fill: C.clay, col: C.slate, w: 3.5 * s, seed: 922, fdx: 0, fdy: 0 });
  X.fillStyle = C.slate;
  for (const sg of [-1, 1]) { if (blink || glow <= 0) { X.fillRect(x + sg * 12 * s - 6 * s, py - 4 * s, 12 * s, 3.5 * s); } else { X.beginPath(); X.arc(x + sg * 12 * s, py - 4 * s, 5 * s, 0, 7); X.fill(); } }
  for (let i = 0; i < 3; i++) shape(G.circle(x - 50 * s + i * 50 * s, y + 85 * s, 17 * s), { fill: [C.clay, C.manilla, C.sage][i], col: C.slate, w: 3.5 * s, seed: 923 + i, fdx: 0, fdy: 3 * s });
  X.restore();
}
shot({ name: 'devices', o0: 11, o1: 14, bg: C.ivory, push: .02, draw(c) {
  const up = c.k(4, 4.8, E.ioC) * (1 - c.k(8, 8.8, E.ioC));
  const y = 470 - up * 60;
  const D = [[hubDev, 400, '语音助手', 0], [puckDev, 960, 'USB 免提电话', 1.2], [petDev, 1520, '掌上电子宠物', 2.4]];
  D.forEach(([fn, x, name, at], i) => {
    const glow = c.k(8.3 + i * .5, 9 + i * .5);
    fn(x, y, 1, c.k(at, at + 1.4, E.ioC), glow, c.lt);
    textIn(name, x, y + 250, c.k(at + .6, at + 1.4), { align: 'center', size: 38, weight: 600, col: C.slate });
    if (glow > 0) checkMark(x + 150, y - 190, 90, glow);
  });
  // o12：流程
  const steps = ['规格', '原理图', '电路板', '外壳', '固件', '零件清单'];
  const kS = c.k(4, 4.6) * (1 - c.k(8, 8.5));
  if (kS > 0) {
    X.save(); X.globalAlpha = kS;
    const x0 = 300, dx = 230, yy = 800;
    steps.forEach((s, i) => {
      const k = c.k(4.3 + i * .45, 4.9 + i * .45, E.outBack); const x = x0 + i * dx;
      if (i > 0) pen(G.line(x - dx + 90, yy - 12, x - 90, yy - 12), { w: 4, col: C.cloud, prog: k, seed: 940 + i });
      shape(G.rect(x - 85, yy - 44, 170, 64, 32), { fill: k > .5 ? C.clayL : C.ivory2, col: C.slate, w: 4, seed: 950 + i, fdx: 5, fdy: 4, prog: Math.max(.001, k) });
      text(s, x, yy, { align: 'center', size: 28, weight: 600, col: C.slate, alpha: sat(k * 2) });
    });
    const kc = c.k(7, 7.6, E.outBack);
    if (kc > 0) { X.save(); X.translate(1700, 790); X.scale(kc, kc); clockFace(0, 0, 54, { h: .62, m: .97 }); X.restore(); text('< 24 小时', 1700, 900, { align: 'center', size: 30, weight: 600, col: C.clayD, alpha: kc }); }
    X.restore();
  }
} });

// ================================================================ 03 动手：机械臂
cap(14, '我还能透过摄像头，{指挥机械臂}');
cap(15, '拧开瓶盖');
function viewfinder(c, dark = false) {
  const col = dark ? C.ivory : C.slate, x0 = 110, y0 = 70, x1 = 1810, y1 = 900, L = 70;
  for (const [x, y, sx, sy] of [[x0, y0, 1, 1], [x1, y0, -1, 1], [x0, y1, 1, -1], [x1, y1, -1, -1]]) pen([[x, y + sy * L], [x, y], [x + sx * L, y]], { w: 6, col, seed: 980 + x + y, amp: .4 });
  if (Math.floor(c.t * 1.6) % 2 === 0) { X.fillStyle = C.clay; X.beginPath(); X.arc(x0 + 50, y0 + 50, 12, 0, 7); X.fill(); }
  text('REC', x0 + 74, y0 + 60, { fam: FONT.mono, size: 26, col });
  text('CAM 0 · 两臂', x1 - 40, y0 + 60, { align: 'right', fam: FONT.mono, size: 24, col: C.gray2 });
}
function table(y = 820) { shape(G.rect(60, y, 1800, 300, 0), { fill: C.oat, col: C.slate, w: 5, seed: 990, fdx: 0, fdy: 0 }); }
function bottle(x, yb, o = {}) {
  const h = 250, w = 130;
  const body = [[x - w / 2, yb], [x - w / 2, yb - h * .62], [x - w * .22, yb - h * .82], [x - w * .22, yb - h * .9], [x + w * .22, yb - h * .9], [x + w * .22, yb - h * .82], [x + w / 2, yb - h * .62], [x + w / 2, yb]];
  shape(body, { fill: C.skyL, col: C.slate, w: 5, seed: 1000, fdx: 8, fdy: 6 });
  shape(G.rect(x - w / 2 + 6, yb - h * .5, w - 12, 70, 0), { fill: C.ivory, col: C.slate, w: 3.5, seed: 1001, fdx: 0, fdy: 0, amp: .5 });
  spark(x, yb - h * .5 + 35, 18, { col: C.clay, n: 10 });
  // 瓶盖：rot 旋转（纹路平移），lift 抬起
  const cy = yb - h * .9 - 28 - (o.lift || 0), cr = o.capRot || 0;
  X.save(); X.translate(x, cy + 14); X.rotate(o.capTilt || 0); X.translate(-x, -cy - 14);
  shape(G.rect(x - w * .3, cy, w * .6, 36, 6), { fill: C.clay, col: C.slate, w: 4.5, seed: 1002, fdx: 4, fdy: 4 });
  for (let i = 0; i < 6; i++) { const u = ((i / 6 + cr) % 1); const xx = x - w * .3 + 8 + u * (w * .6 - 16); X.globalAlpha = Math.sin(u * Math.PI); pen([[xx, cy + 6], [xx, cy + 30]], { w: 3, col: C.clayD, raw: true }); X.globalAlpha = 1; }
  X.restore();
  return cy;
}
shot({ name: 'robot', o0: 14, o1: 16, bg: C.ivory, tr: 'wipe', trDur: 2, draw(c) {
  tag('03', '动手', 'ROBOTICS', c.k(0, 1.4), { x: 160, y: 170 });
  table();
  const yb = 820, bx = 960;
  // 动作：o14 待机 → o15 左手扶瓶身、右手拧盖
  const b = c.bt - 4;
  const grab = c.k(4, 5, E.ioC);
  const twist = rmp(b, 1, 3), lift = E.outBack(rmp(b, 3.1, 3.7)) * 150;
  const idleL = [700 + Math.sin(c.lt * 1.6) * 30, 520 + Math.cos(c.lt * 1.3) * 20], idleR = [1220 + Math.sin(c.lt * 1.4 + 1) * 30, 500 + Math.cos(c.lt * 1.2) * 20];
  const capY = bottle(bx, yb, { capRot: twist * 3, lift, capTilt: rmp(b, 3.1, 3.7) * .4 });
  // 左手从侧面夹瓶身（手爪朝右），右手从上面夹瓶盖（手爪朝下）；拧完后右手跟着瓶盖抬起
  const tL = [lerp(idleL[0], bx - 65 - 65, grab), lerp(idleL[1], yb - 110, grab)];
  const tR = [lerp(idleR[0], bx, grab), lerp(idleR[1], capY + 18 - 65, grab)];
  const kd = c.k(0, 2, E.ioC);
  robotArm(520, 760, tL[0], tL[1], { prog: kd, elbow: 1, s: 1.25, grip: grab, gripAng: lerp(-.5, 0, grab) });
  robotArm(1400, 760, tR[0], tR[1], { prog: kd, elbow: -1, s: 1.25, grip: grab * (1 - rmp(b, 3.6, 3.9)), gripAng: lerp(-2.4, Math.PI / 2, grab) + Math.sin(twist * Math.PI * 6) * .1 * (twist > 0 && twist < 1) });
  if (b > 3.1) { const k = rmp(b, 3.1, 4); for (let i = 0; i < 3; i++) { const a = -Math.PI / 2 + (i - 1) * .5; pen(G.line(bx + Math.cos(a) * 90, capY + Math.sin(a) * 90, bx + Math.cos(a) * (90 + 50 * k), capY + Math.sin(a) * (90 + 50 * k)), { w: 5, col: C.clay, alpha: 1 - k, amp: 0 }); } }
  viewfinder(c);
} });
cap(16, '转魔方');
shot({ name: 'cube', o0: 16, o1: 17, bg: C.ivory, draw(c) {
  table();
  const r1 = E.ioC(rmp(c.bt, .6, 1.8)) * Math.PI / 2, r2 = E.ioC(rmp(c.bt, 2.2, 3.4)) * Math.PI / 2;
  cube3(960, 640, 90, { topRot: (r1 + r2) % (Math.PI / 2) === 0 ? 0 : (r1 + r2) % (Math.PI / 2), seed: Math.floor((r1 + r2) / (Math.PI / 2) + .001) });
  // 左手扶住下面两层（从左侧夹），右手从上面捏住顶层转
  robotArm(420, 760, 726 - 70, 684, { elbow: 1, grip: 1, s: 1.2, gripAng: 0 });
  const rr = (r1 + r2) % (Math.PI / 2);
  robotArm(1340, 760, 960 + Math.cos(rr * .8) * 8, 505 - 64, { elbow: -1, grip: 1, s: 1.2, gripAng: Math.PI / 2 + rr * .5 });
  viewfinder(c);
} });
cap(17, '看一段视频，画出里面的{机器人}');
// 要画的小机器人（几笔）
const DRAWBOT = [
  G.rect(-70, -150, 140, 110, 18), G.line(0, -150, 0, -190), G.circle(0, -200, 10, -Math.PI / 2, 20),
  G.circle(-30, -98, 12, 0, 20), G.circle(30, -98, 12, 0, 20), G.arc(0, -78, 22, .2, Math.PI - .2, 14),
  G.rect(-90, -20, 180, 150, 20), G.line(-90, 10, -150, 70), G.line(90, 10, 150, 70), G.line(-40, 130, -40, 190), G.line(40, 130, 40, 190),
];
const DB_LEN = DRAWBOT.map(p => { const r = resample(p.concat(p.length > 3 && p !== DRAWBOT[1] ? [] : []), 4); let L = 0; for (let i = 1; i < r.length; i++) L += Math.hypot(r[i][0] - r[i - 1][0], r[i][1] - r[i - 1][1]); return L; });
shot({ name: 'draw', o0: 17, o1: 18, bg: C.ivory, draw(c) {
  table(860);
  // 小视频窗口
  winBox(1340, 140, 400, 300, { title: 'video.mp4', seed: 1100, body: (bx, by, bw, bh) => {
    X.fillStyle = C.slate2; X.fillRect(bx, by, bw, bh);
    X.save(); X.translate(bx + bw / 2, by + bh / 2 + 40); X.scale(.6, .6); DRAWBOT.forEach((p, i) => pen(p, { closed: i === 0 || i === 2 || i === 3 || i === 4 || i === 6, w: 7, col: C.ivory, seed: 1110 + i })); X.restore();
  } });
  // 纸
  X.save(); X.translate(700, 560); X.rotate(-.02);
  shape(G.rect(-300, -330, 600, 420, 4), { fill: C.white, col: C.slate, w: 5, seed: 1120, fdx: 10, fdy: 9 });
  // 画到哪儿
  const total = DB_LEN.reduce((a, b) => a + b, 0); const k = E.ioQ(rmp(c.bt, .3, 3.7)) * total;
  let acc = 0, tip = [0, -150];
  DRAWBOT.forEach((p, i) => {
    const L = DB_LEN[i]; const pr = sat((k - acc) / L); acc += L;
    const closed = i === 0 || i === 2 || i === 3 || i === 4 || i === 6;
    if (pr > 0) { const pts = xf(p, 0, -40, .8); pen(pts, { closed, w: 6, col: C.slate, prog: pr, seed: 1130 + i, amp: 1.6 }); if (pr < 1) { let P = wobble(resample(pts, 4, closed), 1.6, 110, 1130 + i, closed); if (closed) P = P.concat([P[0]]); const q = cut(P, pr); tip = q[q.length - 1]; } }
  });
  X.restore();
  const tipW = [700 + tip[0], 560 + tip[1]];
  // 笔 + 机械臂（从右下伸过来）
  // 笔朝右上方斜着；手爪捏在离笔尖 110px 处
  const pd = [Math.sin(.6), -Math.cos(.6)], grip = [tipW[0] + pd[0] * 80, tipW[1] + pd[1] * 80];
  const gang = Math.atan2(-pd[1], -pd[0]);
  X.save(); X.translate(tipW[0], tipW[1]); X.rotate(.6);
  shape(G.rect(-8, -170, 16, 170, 6), { fill: C.clay, col: C.slate, w: 4, seed: 1140, fdx: 0, fdy: 0 });
  X.restore();
  robotArm(1270, 794, grip[0] - Math.cos(gang) * 51 * 1.75, grip[1] - Math.sin(gang) * 51 * 1.75, { elbow: -1, grip: 1, s: 1.75, gripAng: gang });
  viewfinder(c);
} });

// ================================================================ RoboDojo
cap(18, '机器人测试 RoboDojo：{64.9%}');
cap(19, '是 GPT-6 Astra 的{两倍多}');
shot({ name: 'robodojo', o0: 18, o1: 20, bg: C.ivory, tr: 'slide', trDur: 1.2, draw(c) {
  text('RoboDojo Sim', 200, 160, { fam: FONT.latin, size: 64, col: C.slate, alpha: c.k(0, .6) });
  text('只看摄像头画面，控制一台双臂机器人完成任务（Anthropic 内部跑分）', 200, 214, { fam: FONT.sans, size: 26, col: C.gray2, alpha: c.k(.3, 1) });
  const rows = [{ name: 'Claude Fable 5.2', v: 64.9, hl: 1 }, { name: 'Claude Opus 5.5', v: 39.4 }, { name: 'Gemini 4 Argon', v: 34.2 }, { name: 'GPT-6 Astra', v: 29.8, col: c.bt > 4 ? C.skyL : null }, { name: 'Claude Fable 5.1', v: 27.6 }];
  barChart(rows, 200, 300, { w: 900, max: 70, prog: rmp(c.bt, .3, 3), labelW: 360, bh: 66, gap: 38 });
  // o19：括号 ×2
  const kb = c.k(4.2, 5.2, E.ioC);
  if (kb > 0) {
    const xA = 560 + 900 * 64.9 / 70 + 190, yA = 333, yB = 300 + 3 * 104 + 33;
    pen([[xA - 40, yA], [xA, yA], [xA, yB], [xA - 40, yB]], { w: 6, col: C.clay, prog: kb, seed: 1200 });
    const kt = c.k(5, 5.8, E.outBack2);
    if (kt > 0) { X.save(); X.translate(xA + 120, (yA + yB) / 2 + 40); X.scale(kt, kt); text('×2.2', 0, 0, { align: 'center', fam: FONT.latin, size: 110, weight: 500, col: C.clayD }); X.restore(); }
  }
} });
