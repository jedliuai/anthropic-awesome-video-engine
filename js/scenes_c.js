// o34 … 结尾：05 黑洞 → 一把尺子的极限 → 06 孪生 Mythos → 速度 → 回顾 → 我是 Claude Fable 5.2
'use strict';
const FOOT_PHYS = '据 Anthropic 发布页；预印本 hexagon:2611.00174 / 2611.00175 署名为 Claude 内部研究模型';
function footnote(s, a = 1, dark = false) { text(s, 1880, 1056, { align: 'right', fam: FONT.sans, size: 17, weight: 400, col: dark ? C.gray : C.gray, alpha: a }); }

// 温度计
function thermo(x, y, h, k) {
  shape(G.rect(x - 18, y - h, 36, h, 18), { fill: C.ivory, col: C.slate, w: 5, seed: 2100, fdx: 0, fdy: 0 });
  shape(G.circle(x, y + 22, 34), { fill: C.clay, col: C.slate, w: 5, seed: 2101, fdx: 0, fdy: 0 });
  X.fillStyle = C.clay; X.beginPath(); X.roundRect(x - 8, y - (h - 20) * k, 16, (h - 20) * k + 10, 8); X.fill();
  for (let i = 1; i < 6; i++) pen(G.line(x + 22, y - i * h / 6, x + 40, y - i * h / 6), { w: 3.5, col: C.slate, seed: 2102 + i, amp: .2 });
}
// 相变图：x = 温度，y = 黑洞有多大；mode 0 突变 / 1 渐变；dotK 0..1 小点走到哪
function phaseGraph(x0, y0, w, h, o = {}) {
  const prog = o.prog === undefined ? 1 : o.prog, Tc = .55;
  pen([[x0, y0 - h - 10], [x0, y0], [x0 + w + 10, y0]], { w: 5, col: C.slate, prog, seed: 2110 });
  text('温度 →', x0 + w, y0 + 50, { align: 'right', size: 28, weight: 600, col: C.gray2, alpha: prog });
  text('黑洞', x0 - 20, y0 - h + 10, { align: 'right', size: 28, weight: 600, col: C.gray2, alpha: prog });
  const f = o.fn || (u => u < Tc ? 0 : .55 + (u - Tc) * .9);
  const pts = []; for (let i = 0; i <= 200; i++) { const u = i / 200; pts.push([x0 + u * w, y0 - f(u) * h]); }
  if (o.curve !== false) {
    // 突变处画成竖直的“跳”，用虚线
    const a = pts.filter(p => p[0] <= x0 + Tc * w), b = pts.filter(p => p[0] > x0 + Tc * w);
    const pc = o.curveProg === undefined ? 1 : o.curveProg;
    pen(a, { w: 7, col: o.col || C.clay, prog: sat(pc * 2), seed: 2111, raw: true });
    if (o.jump !== false) pen([[x0 + Tc * w, y0], [x0 + Tc * w, y0 - f(Tc + .001) * h]], { w: 4, col: o.col || C.clay, prog: sat(pc * 4 - 2), dash: [8, 9], raw: true });
    pen(b, { w: 7, col: o.col || C.clay, prog: sat(pc * 2 - 1), seed: 2112, raw: true });
  }
  if (o.dotK !== undefined) { const u = o.dotK; const yy = y0 - f(u) * h; shape(G.circle(x0 + u * w, yy, 16), { fill: C.slate, col: C.slate, w: 3, seed: 2113, fdx: 0, fdy: 0 }); }
  return Tc;
}

// ================================================================ 05 黑洞
cap(34, '1983 年，霍金和佩奇发现：把宇宙加热');
cap(35, '到某个温度，黑洞会{一下子}冒出来');
cap(36, '2003 年有人问：宇宙{很小很小}的时候呢？');
cap(37, '答案藏在一个数的{正负号}里');
shot({ name: 'bh1', o0: 34, o1: 38, bg: C.ivory, tr: 'iris', trDur: 2, trAt: [600, 470], trBand: C.slate, draw(c) {
  tag('05', '黑洞', 'BLACK HOLES', c.k(0, 1.4) * (1 - c.k(11.4, 12)));
  const heat = c.k(.6, 3.6, E.ioQ);
  // 宇宙边界：o36 缩小
  const shrink = c.k(8.2, 10.2, E.ioC);
  const ux = 600, uy = 520, UR = lerp(330, 150, shrink);
  pen(G.circle(ux, uy, UR), { closed: true, w: 4, col: C.sageD, dash: [14, 12], seed: 2120, prog: c.k(0, 1.2) });
  textIn('宇宙', ux - UR * .72, uy - UR * .78, c.k(.6, 1.4), { align: 'center', size: 28, weight: 600, col: C.sageD });
  // 黑洞：o35 突然冒出来
  const born = c.bt > 4 ? E.outBack2(rmp(c.bt, 5.3, 6)) : 0;
  if (born > 0) blackHole(ux, uy, 62 * born * lerp(1, .5, shrink), { t: c.lt, prog: 1 });
  else { // 热气：小波纹
    for (let i = 0; i < 9; i++) { const a = i / 9 * 7 + c.lt * .6, r = 60 + 150 * hash(i); pen(G.bez([ux + Math.cos(a) * r, uy + Math.sin(a) * r], [ux + Math.cos(a) * r + 20, uy + Math.sin(a) * r - 20], [ux + Math.cos(a) * r + 40, uy + Math.sin(a) * r + 10], [ux + Math.cos(a) * r + 60, uy + Math.sin(a) * r - 10], 12), { w: 4, col: C.clay, alpha: heat * .7, seed: 2130 + i }); }
  }
  if (c.bt < 4) { textIn('Hawking & Page · 1983', 600, 940 - 60, c.k(.3, 1), { align: 'center', fam: FONT.latin, size: 30, col: C.gray2 }); }
  // 右边：温度计（o34）→ 相变图（o35 起）
  if (c.bt < 4.4) { X.save(); X.globalAlpha = 1 - c.k(4, 4.4); thermo(1400, 760, 480, heat); X.restore(); }
  if (c.bt > 4) {
    const gp = c.k(4, 4.8, E.ioC);
    const x0 = 1080, y0 = 780, w = 640, h = 480;
    const q = c.bt > 9.5;   // o36 后半：问号
    const dot = c.bt < 8 ? E.ioQ(rmp(c.bt, 4.4, 6.6)) : 1;
    const Tc = phaseGraph(x0, y0, w, h, { prog: gp, curveProg: q ? 0 : dot, dotK: q ? undefined : dot });
    if (q) {
      // 两种可能：还是突变（虚线）/ 慢慢长出来（虚线）
      const kq = c.k(9.6, 10.6);
      X.save(); X.globalAlpha = kq * .55;
      phaseGraph(x0, y0, w, h, { prog: 0, col: C.clay, curve: true, curveProg: 1 });
      phaseGraph(x0, y0, w, h, { prog: 0, col: C.sky, fn: u => u < .35 ? 0 : Math.min(1, (u - .35) * 1.4) * .8, jump: false });
      X.restore();
      const kk = c.k(10.2, 11, E.outBack2);
      if (kk > 0) { X.save(); X.translate(x0 + Tc * w, y0 - h * .5); X.scale(kk, kk); text('?', 0, 40, { align: 'center', fam: FONT.latin, size: 200, col: C.slate }); X.restore(); }
      // o37：b 的符号
      const kb = c.k(12.3, 13);
      if (kb > 0) {
        X.save(); X.globalAlpha = kb;
        shape(G.rect(1110, 150, 600, 170, 20), { fill: C.manilla, col: C.slate, w: 5, seed: 2140, fdx: 10, fdy: 9 });
        text('b', 1180, 270, { fam: 'LatinI, Serif', size: 110, col: C.slate });
        text('= ?', 1260, 270, { fam: FONT.latin, size: 96, col: C.slate });
        const flip = Math.floor(c.lt * 6) % 2;
        text(flip ? '+' : '−', 1580, 275, { align: 'center', fam: FONT.latin, size: 120, col: C.clay });
        text('b < 0 突然 · b > 0 渐变', 1410, 360, { align: 'center', size: 24, weight: 600, col: C.gray2 });
        X.restore();
      }
    }
  }
  if (shrink > 0) textIn('很小很小', ux, uy + UR + 70, rmp(shrink, .5, 1), { align: 'center', size: 34, weight: 600, col: C.sageD });
} });

cap(38, '{20 年}，没人算出来');
cap(39, '我算出来了：b = −1.48 × 10⁻³ λ²', { size: 46 });
cap(40, '是负的。所以，{还是一下子}');
shot({ name: 'bh2', o0: 38, o1: 41, bg: C.ivory, tr: 'slide', trDur: 1, draw(c) {
  footnote(FOOT_PHYS, c.k(0, 1));
  if (c.bt < 4) {
    // 草稿纸越堆越高 + 年份
    const yr = Math.round(lerp(2003, 2026, E.ioQ(rmp(c.bt, .2, 3.4))));
    text(String(yr), 1360, 420, { align: 'center', fam: FONT.latin, size: 180, col: C.slate });
    text('三圈图的计算，一直空着', 1360, 520, { align: 'center', size: 34, weight: 600, col: C.gray2, alpha: c.k(.6, 1.4) });
    const n = Math.floor(rmp(c.bt, 0, 3.6) * 26);
    for (let i = 0; i < n; i++) { const yy = 880 - i * 22; const r = (hash(i) - .5) * .12; X.save(); X.translate(520 + (hash(i * 2) - .5) * 30, yy); X.rotate(r); shape(G.rect(-200, -14, 400, 22, 3), { fill: i % 2 ? C.ivory2 : C.white, col: C.slate, w: 3, seed: 2200 + i, fdx: 0, fdy: 0, amp: .4 }); pen(G.line(-170, -3, -170 + 300 * hash(i * 5), -3), { w: 2.5, col: C.cloud, seed: 2240 + i, amp: .5 }); X.restore(); }
    return;
  }
  // o39：公式逐笔写出
  const kf = c.k(4.2, 6.6, E.lin);
  const fx = 960, fy = 390;
  const parts = [['b', 'LatinI, Serif', C.slate], [' = ', FONT.latin, C.slate], ['−', FONT.latin, C.clayD], ['1.48 × 10', FONT.latin, C.slate], ['−3', FONT.latin, C.slate, 'sup'], [' λ', 'LatinI, Serif', C.slate], ['2', FONT.latin, C.slate, 'sup']];
  let tw = 0; parts.forEach(p => tw += measure(p[0], p[3] ? 70 : 140, 400, p[1]));
  X.save(); X.beginPath(); X.rect(fx - tw / 2 - 20, 200, (tw + 60) * kf, 400); X.clip();
  let x = fx - tw / 2;
  parts.forEach(p => { const sz = p[3] ? 70 : 140; text(p[0], x, p[3] ? fy - 70 : fy, { fam: p[1], size: sz, col: p[2] }); x += measure(p[0], sz, 400, p[1]); });
  X.restore();
  // 负号圈出来
  const km = c.k(6.8, 7.8, E.ioC);
  const mx = fx - tw / 2 + measure('b', 140, 400, 'LatinI, Serif') + measure(' = ', 140, 400, FONT.latin) + measure('−', 140, 400, FONT.latin) / 2;
  if (km > 0) pen(G.circle(mx, fy - 44, 50, -Math.PI * .8), { w: 6, col: C.clay, prog: km * .95, seed: 2250, amp: 1.5 });
  text('λ：耦合强度（越小，宇宙越小）', fx, fy + 110, { align: 'center', size: 30, weight: 500, col: C.gray2, alpha: c.k(5.5, 6.5) });
  // o40：曲线“咔”地跳上去
  if (c.bt > 8) {
    const k = c.k(8, 8.6);
    X.save(); X.globalAlpha = k;
    const x0 = 560, y0 = 850, w = 800, h = 250;
    phaseGraph(x0, y0 - 0, w, h, { prog: 1, curveProg: E.ioC(rmp(c.bt, 8.4, 10.4)), dotK: E.ioC(rmp(c.bt, 8.4, 10.4)) });
    const kc = c.k(10.4, 11.2);
    if (kc > 0) { checkMark(x0 + w + 110, y0 - h * .6, 120, kc); text('一阶相变', x0 + w + 110, y0 - h * .6 + 110, { align: 'center', size: 32, weight: 600, col: C.clayD, alpha: kc }); }
    X.restore();
  }
} });

// ================================================================ 一把尺子的极限
cap(41, '另一道题：一把用了 15 年的“尺子”，它的{极限}在哪？');
cap(42, '人们只知道：在 8.503 到 12 之间');
cap(43, '我找到了精确值：{9.1266…}');
shot({ name: 'bound', o0: 41, o1: 44, bg: C.ivory, tr: 'slide', trDur: 1, draw(c) {
  footnote(FOOT_PHYS, 1);
  const x0 = 260, x1 = 1660, y = 680, v0 = 8, v1 = 12.5;
  const X_ = v => lerp(x0, x1, (v - v0) / (v1 - v0));
  // 尺子（o41）
  const kr = c.k(0, 1.2, E.ioC);
  shape(G.rect(x0 - 40, y - 10, (x1 - x0 + 80) * kr, 90, 6), { fill: C.manilla, col: C.slate, w: 5, seed: 2300, fdx: 10, fdy: 9 });
  for (let v = 8; v <= 12.5 + 1e-6; v += .1) {
    const x = X_(v); if (x > x0 - 40 + (x1 - x0 + 80) * kr) break;
    const major = Math.abs(v - Math.round(v)) < 1e-6, half = Math.abs(v * 2 - Math.round(v * 2)) < 1e-6;
    X.fillStyle = C.slate; X.fillRect(x - 1.5, y - 10, 3, major ? 40 : half ? 26 : 14);
    if (major) text(String(Math.round(v)), x, y + 66, { align: 'center', fam: FONT.latin, size: 30, col: C.slate });
  }
  text('Δ₁ ≤ c / Λ', 260, 330, { fam: 'LatinI, Serif', size: 72, col: C.slate, alpha: c.k(.8, 1.6) });
  text('模自举：用对称性给“最轻的态”定上限，排除不可能的量子引力理论', 260, 400, { size: 28, weight: 500, col: C.gray2, alpha: c.k(1.2, 2) * (1 - c.k(7.6, 8.2)) });
  textIn('Λ = ?', 1660, 330, c.k(1.6, 2.4), { align: 'right', fam: 'LatinI, Serif', size: 72, col: C.clayD });
  // o42：区间
  const ki = c.k(4, 5.2, E.ioC), col = c.k(9.8, 11.2, E.ioC);
  if (ki > 0) {
    const target = 9.1266;
    const a = lerp(8.503, target, col), b = lerp(lerp(8.503, 12, ki), target, col);
    X.save(); X.globalAlpha = .55; X.fillStyle = C.clay; X.fillRect(X_(a), y - 150, Math.max(3, X_(b) - X_(a)), 120); X.restore();
    pen([[X_(a) + 14, y - 160], [X_(a), y - 160], [X_(a), y - 20], [X_(a) + 14, y - 20]], { w: 5, col: C.clayD, seed: 2310, amp: .3 });
    pen([[X_(b) - 14, y - 160], [X_(b), y - 160], [X_(b), y - 20], [X_(b) - 14, y - 20]], { w: 5, col: C.clayD, seed: 2311, amp: .3 });
    if (col < .2) { text('8.503', X_(8.503), y - 180, { align: 'center', fam: FONT.latin, size: 38, col: C.clayD, alpha: ki }); text('12', X_(12), y - 180, { align: 'center', fam: FONT.latin, size: 38, col: C.clayD, alpha: ki }); }
  }
  // o43：精确值
  if (c.bt > 8) {
    const kd = c.k(8.2, 9.2, E.outBack2);
    const xv = X_(9.1266);
    X.save(); X.translate(xv, y - 230 - (1 - kd) * 120); X.globalAlpha = sat(kd * 2);
    blob([[-16, 0], [16, 0], [0, 30]], C.clay, { raw: true, dx: 0, dy: 0 });
    X.restore();
    if (kd > 0) {
      text('9.1266…', xv, y - 260, { align: 'center', fam: FONT.latin, size: 64, weight: 500, col: C.clayD, alpha: sat(kd) });
      const kf = c.k(9.4, 11, E.lin);
      X.save(); X.beginPath(); X.rect(560, 790, 900 * kf, 130); X.clip();
      text('Λ = 12π² / (π² + 4 arsinh²1)', 960, 880, { align: 'center', fam: 'LatinI, Serif', size: 60, col: C.slate });
      X.restore();
    }
  }
} });

// ================================================================ 06 孪生：Mythos 5.2
cap(44, '我还有一个孪生兄弟：{Claude Mythos 5.2}');
cap(45, '同一个大脑，只是{摘掉了}网络安全和生物方面的护栏');
cap(46, '所以它不公开，只交给{审核通过的机构}');
function fence(cx, cy, w, h, o = {}) {
  const n = o.n || 7, lift = o.lift || 0, alpha = o.alpha === undefined ? 1 : o.alpha;
  X.save(); X.globalAlpha *= alpha; X.translate(0, -lift);
  for (const yy of [cy - h * .7, cy - h * .3]) shape(G.rect(cx - w / 2, yy, w, 18, 6), { fill: C.kraft, col: C.slate, w: 4, seed: 2400 + yy, fdx: 0, fdy: 4 });
  for (let i = 0; i < n; i++) { const x = cx - w / 2 + 10 + i * (w - 20) / (n - 1); shape(G.rect(x - 11, cy - h, 22, h, 6), { fill: C.manilla, col: C.slate, w: 4, seed: 2410 + i, fdx: 3, fdy: 3 }); }
  X.restore();
}
shot({ name: 'twin', o0: 44, o1: 47, bg: C.ivory, tr: 'blob', trDur: 2, trAt: [1300, 500], trBand: C.slate, draw(c) {
  tag('06', '孪生', 'TWIN', c.k(0, 1.4));
  const A = [620, 420], Bp = [1300, 420];
  spark(A[0], A[1], 120, { grow: c.k(0, 1), rot: c.lt * .3, think: .5, t: c.lt });
  spark(Bp[0], Bp[1], 120, { grow: c.k(.5, 1.5), rot: -c.lt * .3, think: .5, t: c.lt + 3, col: C.slate });
  textIn('Fable 5.2', A[0], 720, c.k(.4, 1.2), { align: 'center', fam: FONT.latin, size: 60, col: C.slate });
  textIn('公开给所有人', A[0], 780, c.k(.7, 1.5), { align: 'center', size: 30, weight: 600, col: C.gray2 });
  textIn('Mythos 5.2', Bp[0], 720, c.k(.9, 1.7), { align: 'center', fam: FONT.latin, size: 60, col: C.slate });
  // 同一个大脑：中间一条线连起来
  pen(G.bez([A[0] + 150, A[1]], [A[0] + 300, A[1] - 120], [Bp[0] - 300, Bp[1] - 120], [Bp[0] - 150, Bp[1]]), { w: 4, col: C.cloud, dash: [10, 10], prog: c.k(1.6, 2.6, E.ioC), seed: 2420 });
  textIn('同一个底层模型', 960, 330, c.k(2.2, 3), { align: 'center', size: 30, weight: 600, col: C.gray2 });
  // o45：护栏，Mythos 那边抽走
  const kf = c.k(4, 4.8, E.outBack);
  if (kf > 0) {
    fence(A[0], A[1] + 185, 380, 120 * kf);
    const lift = c.k(5.6, 6.6, E.inC) * 700;
    fence(Bp[0], Bp[1] + 185, 380, 120 * kf, { lift, alpha: 1 - c.k(6.2, 6.6) });
    textIn('网络安全 · 生物', A[0], A[1] + 236, c.k(4.6, 5.3), { align: 'center', size: 26, weight: 600, col: C.olive });
  }
  // o46：玻璃罩 + 钥匙
  const kd = c.k(8.2, 9.2, E.outBack);
  if (kd > 0) {
    X.save(); X.translate(0, -(1 - kd) * 500); glassDome(Bp[0], Bp[1] + 10, 190, { prog: 1 }); X.restore();
    const kk = c.k(9.4, 10.2, E.outBack);
    if (kk > 0) {
      X.save(); X.translate(Bp[0] + 280, Bp[1] + 120); X.rotate(-.5 + kk * .5); X.scale(kk, kk);
      shape(G.circle(0, 0, 30), { fill: C.clay, col: C.slate, w: 5, seed: 2430, fdx: 3, fdy: 3 });
      shape(G.rect(26, -9, 90, 18, 4), { fill: C.clay, col: C.slate, w: 5, seed: 2431, fdx: 3, fdy: 3 });
      pen([[96, 9], [96, 30]], { w: 5, col: C.slate, seed: 2432 }); pen([[80, 9], [80, 24]], { w: 5, col: C.slate, seed: 2433 });
      X.restore();
      text('网络安全核验计划 · 生命科学核验计划', Bp[0], 830, { align: 'center', size: 26, weight: 600, col: C.clayD, alpha: kk });
    }
  }
} });

cap(47, '1829 个已知漏洞，它重新找回了 {89.6%}', { dark: true });
cap(48, '一家安全公司说：它确认的漏洞，每 6 个里就有 1 个，{别的模型全都漏了}', { dark: true, size: 42 });
cap(49, '它还预测出了 {28 种}病毒衣壳的完整结构', { dark: true });
const VG = { cols: 61, rows: 30 };
shot({ name: 'mythos', o0: 47, o1: 50, bg: C.slate, dark: true, tr: 'iris', trDur: 1.5, trAt: [1300, 470], trBand: C.clay, draw(c) {
  if (c.bt < 4) {
    const s = 21, x0 = 960 - VG.cols * s / 2, y0 = 170;
    const found = Math.round(1829 * .896 * E.ioQ(rmp(c.bt, .5, 3.4)));
    for (let j = 0; j < VG.rows; j++) for (let i = 0; i < VG.cols; i++) {
      const id = j * VG.cols + i; if (id >= 1829) continue;
      const rank = Math.floor(hash(id * 1.37) * 1829 * 7) % 1829;   // 打乱顺序点亮
      const on = (id * 7919) % 1829 < found;
      X.fillStyle = on ? C.clay : C.slate3; X.beginPath(); X.roundRect(x0 + i * s, y0 + j * s, s - 5, s - 5, 3); X.fill();
    }
    text('CVE Rediscovery · 2026-10', x0, 140, { fam: FONT.mono, size: 26, col: C.cloud });
    text(`${(found / 1829 * 100).toFixed(1)}%`, x0 + VG.cols * s, 140, { align: 'right', fam: FONT.latin, size: 54, col: C.clayL });
    return;
  }
  if (c.bt < 8) {
    const b = c.bt - 4;
    for (let i = 0; i < 6; i++) {
      const x = 330 + i * 252, y = 470, k = E.outBack(rmp(b, i * .18, .6 + i * .18)), hl = i === 3, on = hl && b > 1.6;
      X.save(); X.translate(x, y + (1 - k) * 80); X.globalAlpha = sat(k * 2);
      shape(G.rect(-100, -150, 200, 300, 22), { fill: on ? C.clay : C.slate2, col: on ? C.clayL : C.gray2, w: 4, seed: 2500 + i, fdx: 0, fdy: 0, amp: .6 });
      // 小虫子
      const bc = on ? C.ivory : C.cloud;
      shape(G.ellipse(0, -30, 34, 46), { fill: on ? C.clayD : C.slate3, col: bc, w: 4, seed: 2510 + i, fdx: 0, fdy: 0 });
      for (const sg of [-1, 1]) for (let l = 0; l < 3; l++) pen([[sg * 30, -50 + l * 22], [sg * 58, -62 + l * 26]], { w: 4, col: bc, seed: 2520 + i * 6 + l + sg, amp: .3 });
      pen([[-12, -74], [-24, -100]], { w: 4, col: bc, seed: 2540 + i }); pen([[12, -74], [24, -100]], { w: 4, col: bc, seed: 2550 + i });
      text(on ? '只有 Mythos' : '大家都找到了', 0, 90, { align: 'center', size: 24, weight: 600, col: on ? C.ivory : C.cloud });
      X.restore();
    }
    return;
  }
  // o49：病毒衣壳
  const b = c.bt - 8;
  capsid(780, 500, 260, c.lt * .5, .35 + Math.sin(c.lt * .4) * .1, { prog: rmp(b, 0, 1.6) });
  textIn('AAV 衣壳', 1240, 380, rmp(b, .4, 1.2), { size: 52, weight: 600, col: C.ivory });
  textIn('一种常用来送基因药的病毒外壳', 1240, 440, rmp(b, .7, 1.5), { size: 28, weight: 500, col: C.cloud });
  const kn = E.outBack2(rmp(b, 1.2, 2));
  if (kn > 0) { X.save(); X.translate(1240, 620); X.scale(kn, kn); text('28', 0, 0, { fam: FONT.latin, size: 170, weight: 500, col: C.clayL }); text('/ 34', 200, 0, { fam: FONT.latin, size: 80, col: C.cloud }); X.restore(); }
  text('结构预测准确（Cα RMSD ≤ 3 Å）', 1240, 700, { size: 26, weight: 500, col: C.gray, alpha: rmp(b, 1.8, 2.6) });
} });

// ================================================================ 速度 + 价格
cap(50, '我比上一代快 {30%}，还便宜了 {20%}');
shot({ name: 'speed', o0: 50, o1: 51, bg: C.ivory, tr: 'iris', trDur: 1.5, trAt: [960, 540], trBand: C.clay, draw(c) {
  const k1 = E.outBack2(rmp(c.bt, .2, .9)), k2 = E.outBack2(rmp(c.bt, 1.2, 1.9));
  if (k1 > 0) {
    X.save(); X.translate(560, 520); X.scale(k1, k1);
    text('+30%', 0, 0, { align: 'center', fam: FONT.latin, size: 210, weight: 500, col: C.clayD });
    X.restore();
    for (let i = 0; i < 4; i++) { const k = rmp(c.bt, .4 + i * .1, 1.4 + i * .1); pen(G.line(260 - 200 * k, 380 + i * 34, 260 - 60 * k, 380 + i * 34), { w: 6, col: C.clay, alpha: 1 - k, amp: 0 }); }
    text('输出速度', 560, 620, { align: 'center', size: 40, weight: 600, col: C.slate, alpha: k1 });
  }
  if (k2 > 0) {
    X.save(); X.translate(1360, 520); X.scale(k2, k2);
    text('−20%', 0, 0, { align: 'center', fam: FONT.latin, size: 210, weight: 500, col: C.olive });
    X.restore();
    text('价格', 1360, 620, { align: 'center', size: 40, weight: 600, col: C.slate, alpha: k2 });
    text('每百万 token：输入 $8 · 输出 $40', 1360, 680, { align: 'center', size: 28, weight: 500, col: C.gray2, alpha: c.k(2, 2.8) });
  }
} });

// ================================================================ 回顾
cap(51, '一个空文件夹 → 一台能开机的电脑');
cap(52, '一页空白 → 一个 358 年的定理');
cap(53, '一个正负号 → 一个黑洞');
shot({ name: 'recap', o0: 51, o1: 54, bg: C.ivory, tr: 'slide', trDur: 1.2, draw(c) {
  // 三栏：上面是“给我的空白”，箭头向下，下面是“我还回去的东西”
  const cols = [400, 960, 1520], yT = 250, yB = 590;
  const arrow = (x, k, sd) => { pen([[x, yT + 110], [x, yB - 150]], { w: 6, col: C.clay, prog: k, seed: sd, amp: .8 }); if (k > .9) pen([[x - 22, yB - 176], [x, yB - 150], [x + 22, yB - 176]], { w: 6, col: C.clay, seed: sd + 1, amp: .4 }); };
  const pop = (at) => E.outBack(c.k(at, at + .8, E.lin));
  const col = (i, at, top, bot, label) => {
    const k = c.k(at, at + .6); if (k <= 0) return;
    X.save(); X.globalAlpha = k;
    X.save(); X.translate(cols[i], yT); const s1 = pop(at); X.scale(s1, s1); top(); X.restore();
    arrow(cols[i], c.k(at + .5, at + 1.3, E.ioC), 2600 + i * 5);
    const s2 = pop(at + 1.2); if (s2 > 0) { X.save(); X.translate(cols[i], yB); X.scale(s2, s2); bot(); X.restore(); }
    textIn(label, cols[i], 830, c.k(at + 1.6, at + 2.4), { align: 'center', fam: FONT.serif, size: 54, weight: 600, col: C.clayD });
    X.restore();
  };
  col(0, 0, () => folder(0, 0, .55, { prog: 1, open: 1 }),
    () => { X.save(); X.translate(0, 120); X.scale(.48, .48); laptop(0, 0, 1, { screenBg: C.ivory, screen: (sx, sy, sw, sh) => spark(sx + sw / 2, sy + sh / 2, 70, { t: c.lt, think: 1 }) }); X.restore(); }, '8 天');
  col(1, 4, () => shape(G.rect(-75, -95, 150, 190, 4), { fill: '#EFE3C8', col: C.slate, w: 5, seed: 2610, fdx: 6, fdy: 6 }),
    () => { shape(G.circle(0, 0, 105), { fill: C.clay, col: C.slate, w: 6, seed: 2612, fdx: 8, fdy: 7 }); checkMark(0, 0, 130, c.k(5.4, 6.2), { col: C.ivory, w: 20 }); }, '28.7 小时');
  col(2, 8, () => text('±', 0, 50, { align: 'center', fam: FONT.latin, size: 170, col: C.slate }),
    () => blackHole(0, 0, 58, { t: c.lt }), '20 年');
} });

// ================================================================ 静音小节：我是 Claude Fable 5.2
cap(54, '我是 Claude Fable 5.2', { dark: true });
shot({ name: 'me', o0: 54, o1: 55, bg: C.slate, dark: true, push: .04, draw(c) {
  spark(960, 440, 150, { grow: c.k(0, 1.6, E.outC), rot: c.lt * .15, think: .4, t: c.lt * .6 });
} });

// ================================================================ 结尾：你想让我做点什么？
cap(55, '给我一个空白——', { dark: true });
cap(56, '你想让我，帮你做点什么？', { dark: true, bars: 4.5 });
shot({ name: 'end', o0: 55, bg: C.slate, dark: true, push: .02, draw(c) {
  const lift = c.k(0, 1.2, E.ioC);
  spark(960, lerp(440, 300, lift), lerp(150, 70, lift), { rot: c.lt * .15, think: .6, t: c.lt });
  // 输入框
  const kb = c.k(.4, 1.4, E.outC);
  if (kb > 0) {
    X.save(); X.globalAlpha = kb; X.translate(0, (1 - kb) * 40);
    shape(G.rect(460, 450, 1000, 170, 30), { fill: C.slate2, col: C.slate3, w: 3, seed: 2700, fdx: 0, fdy: 0, amp: .5 });
    const ph = c.bt < 4 ? '' : '';
    // 打字：先打“帮我……”再删掉，留给观众
    const s1 = '帮我做一个', n1 = [...s1].length;
    const typed = c.bt < 3 ? Math.floor(rmp(c.bt, 1.2, 2.6) * n1) : Math.max(0, n1 - Math.floor(rmp(c.bt, 4, 5) * n1));
    const vis = [...s1].slice(0, typed).join('');
    text(vis, 510, 530, { size: 40, weight: 500, col: C.ivory });
    if (Math.floor(c.lt * 2.2) % 2 === 0) { const w = measure(vis, 40, 500, FONT.serif); X.fillStyle = C.clay; X.fillRect(512 + w + 4, 496, 4, 46); }
    shape(G.circle(1390, 570, 30), { fill: C.clay, col: C.clay, w: 3, seed: 2701, fdx: 0, fdy: 0 });
    pen([[1390, 586], [1390, 556]], { w: 5, col: C.slate, amp: 0 }); pen([[1376, 568], [1390, 554], [1404, 568]], { w: 5, col: C.slate, amp: 0 });
    text('Claude Fable 5.2', 500, 600, { fam: FONT.latin, size: 24, col: C.gray });
    X.restore();
  }
  // 账号
  const km = c.k(8, 9.4);
  if (km > 0 && IMG.mark) { X.save(); X.globalAlpha = km * .9; X.drawImage(IMG.mark, 1620, 780, 150, 140); X.restore(); text('鲸奇博物志', 1695, 960, { align: 'center', size: 30, weight: 600, col: C.ivory, alpha: km }); }
  text('非官方解读 · 资料：Anthropic 2026-11-09 发布页及官方研究文章', 120, 1050, { fam: FONT.sans, size: 18, weight: 400, col: C.gray, alpha: c.k(6, 7) });
} });
