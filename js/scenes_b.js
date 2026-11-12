// o20 … o33：04 证明 —— 费马大定理（闷音 o24–28：希望不大；静 o29–31：第 28 小时；drop 二 o32：已合并到 main）
'use strict';
const INK = '#6B4A2E';   // 旧书墨水色

// 旧书页：印刷行 + 页边手写批注
function oldPage(x, y, w, h, o = {}) {
  const prog = o.prog === undefined ? 1 : o.prog;
  shape(G.rect(x, y, w, h, 4), { fill: '#EFE3C8', col: C.slate, w: 5, prog, seed: 1300, fdx: 12, fdy: 11 });
  if (prog < .5) return;
  X.save(); X.globalAlpha = sat(prog * 2 - 1);
  text('ARITHMETICORVM', x + w * .3, y + 80, { align: 'center', fam: FONT.latin, size: 30, col: INK, track: 6 });
  text('LIBER SECVNDVS.', x + w * .3, y + 118, { align: 'center', fam: FONT.latin, size: 22, col: INK, track: 4 });
  textLines(x + 50, y + 160, w * .5, 18, { lh: 30, th: 9, col: '#B9A47E', seed: 3 });
  pen(G.line(x + w * .62, y + 40, x + w * .62, y + h - 40), { w: 2.5, col: '#B9A47E', seed: 1301 });
  X.restore();
}
const MARGIN = ['Cuius rei demonstra-', 'tionem mirabilem sane', 'detexi. Hanc marginis', 'exiguitas non caperet.'];
function marginNote(x, y, prog, size = 30) {
  const n = MARGIN.length;
  MARGIN.forEach((s, i) => {
    const k = sat(prog * n - i); if (k <= 0) return;
    const w = measure(s, size, 400, 'LatinI');
    X.save(); X.beginPath(); X.rect(x - 4, y + i * size * 1.35 - size, w * k + 6, size * 1.5); X.clip();
    text(s, x, y + i * size * 1.35, { fam: 'LatinI', size, weight: 400, col: INK });
    X.restore();
  });
}

cap(20, '1637 年，费马在一本书的{页边空白}写了一句话');
cap(21, '“我有一个绝妙的证明，可惜这里{空白太小}，写不下”', { box: true });
shot({ name: 'fermat', o0: 20, o1: 22, bg: C.ivory, tr: 'blob', trDur: 2, trAt: [960, 540], trBand: C.kraft,
  focus: [1250, 520], zoom: c => 1 + c.k(4, 7.5, E.ioC) * .55,
  draw(c) {
    tag('04', '证明', 'PROOF', c.k(0, 1.4) * (1 - c.k(4, 5)));
    oldPage(560, 170, 820, 720, { prog: c.k(0, 1.2, E.ioC) });
    marginNote(1088, 300, c.k(1.3, 3.6, E.lin), 30);
    const ke = c.k(2.2, 3.4);
    if (ke > 0) { X.save(); X.beginPath(); X.rect(1080, 520, 300 * ke, 120); X.clip(); text('xⁿ + yⁿ = zⁿ', 1100, 600, { fam: 'LatinI, Serif', size: 50, col: C.clayD }); X.restore(); }
    const kn = c.k(3.2, 3.8);
    if (kn > 0) text('n > 2 时：没有正整数解', 1104, 660, { fam: FONT.serif, size: 26, weight: 600, col: C.clayD, alpha: kn });
    const kc = c.k(5, 6.5, E.ioC);
    if (kc > 0) pen(G.ellipse(1236, 360, 190, 110, -.05, Math.PI * .7), { w: 5, col: C.clay, prog: kc * .96, seed: 1310, amp: 2 });
  } });

cap(22, '人类找了 {358 年}，1995 年才证出来');
shot({ name: 'fermat_tl', o0: 22, o1: 23, bg: C.ivory, tr: 'slide', trDur: 1, draw(c) {
  const x0 = 260, x1 = 1660, y = 560;
  pen(G.line(x0, y, x1, y), { w: 7, col: C.slate, prog: c.k(0, 1.2, E.ioC), seed: 1320 });
  for (let yr = 1650; yr < 1995; yr += 50) { const x = lerp(x0, x1, (yr - 1637) / 358); pen(G.line(x, y - 14, x, y + 14), { w: 4, col: C.cloud, prog: c.k(.4, 1.2), seed: 1321 + yr }); text(String(yr), x, y + 56, { align: 'center', fam: FONT.latin, size: 24, col: C.gray, alpha: c.k(.6, 1.4) }); }
  const kd = E.ioC(rmp(c.bt, .6, 3.2)), xd = lerp(x0, x1, kd);
  pen(G.line(x0, y, xd, y), { w: 11, col: C.clay, seed: 1330, amp: .5 });
  shape(G.circle(xd, y, 22), { fill: C.clay, col: C.slate, w: 5, seed: 1331, fdx: 3, fdy: 3 });
  textIn('1637', x0, y - 60, c.k(0, .6), { align: 'center', fam: FONT.latin, size: 72, col: C.slate });
  textIn('费马', x0, y + 110, c.k(.2, .8), { align: 'center', size: 34, weight: 600, col: C.gray2 });
  textIn('1995', x1, y - 60, c.k(3, 3.6, E.outBack), { align: 'center', fam: FONT.latin, size: 72, col: C.slate });
  textIn('怀尔斯', x1, y + 110, c.k(3.2, 3.8), { align: 'center', size: 34, weight: 600, col: C.gray2 });
  const yrs = Math.round(358 * kd);
  text(`${yrs} 年`, (x0 + xd) / 2, y - 120, { align: 'center', fam: FONT.serif, size: 90, weight: 500, col: C.clayD, alpha: sat(kd * 5) });
} });

// Lean 代码窗口
const LEAN = ['theorem fermat_last_theorem', '    (n : ℕ) (hn : 2 < n) (a b c : ℕ)', '    (ha : a ≠ 0) (hb : b ≠ 0) (hc : c ≠ 0) :', '    a ^ n + b ^ n ≠ c ^ n := by', '  sorry'];
function leanWin(x, y, w, h, prog, o = {}) {
  winBox(x, y, w, h, { prog: o.winProg === undefined ? 1 : o.winProg, title: 'FermatLastTheorem.lean', fill: C.slate2, seed: 1400, s: 1.2, body: (bx, by) => {
    const total = LEAN.join('').length; let acc = 0;
    LEAN.forEach((s, i) => {
      const k = rmp(prog * total, acc, acc + s.length); acc += s.length; if (k <= 0) return;
      const vis = [...s].slice(0, Math.ceil(k * [...s].length)).join('');
      text(vis, bx + 34, by + 64 + i * 50, { fam: 'Mono, Sans', size: 30, col: i === 0 ? C.clayL : i === 4 ? C.clay : C.cloud });
    });
  } });
}
cap(23, '这一次，我要让计算机{逐行检查}它');
shot({ name: 'lean', o0: 23, o1: 24, bg: C.ivory, tr: 'slide', trDur: 1, draw(c) {
  leanWin(300, 200, 1320, 420, c.k(.3, 3, E.lin), { winProg: c.k(0, .7) });
  text('Lean：一种让计算机逐步验证数学证明的语言', 960, 760, { align: 'center', size: 34, weight: 500, col: C.gray2, alpha: c.k(1, 1.8) });
  const ks = c.k(3.1, 3.7);
  const ly = 200 + 34 * 1.2 + 64 + 4 * 50;
  if (ks > 0) { pen(G.ellipse(300 + 34 + 110, ly - 10, 100, 34, 0, Math.PI), { w: 4, col: C.clay, prog: ks * .95, seed: 1410, amp: 1.5 }); text('← 还没证', 300 + 34 + 240, ly, { size: 30, weight: 600, col: C.clay, alpha: ks }); }
} });

// ================================================================ 闷音：1000 个我，希望不大
cap(24, '1000 个我：{1 个}指挥，{999 个}干活', { dark: true });
cap(25, '最难的一块，组长估计成功率{不到 1%}', { dark: true });
cap(26, '指挥调了 750 个我上去，只说了一句：{“说实话，希望不大。”}', { dark: true, size: 44 });
const CREW = { cols: 12, rows: 5, x0: 280, x1: 1640, y0: 440, y1: 820 };
function crewPos(i) { const cc = i % CREW.cols, rr = Math.floor(i / CREW.cols); return [lerp(CREW.x0, CREW.x1, cc / (CREW.cols - 1)), lerp(CREW.y0, CREW.y1, rr / (CREW.rows - 1))]; }
const HARD = 29;   // 那一块：Langlands–Tunnell
shot({ name: 'team', o0: 24, o1: 27, bg: C.slate, dark: true, push: .03, draw(c) {
  const lead = [960, 210];
  spark(lead[0], lead[1], 70, { grow: c.k(0, .8), rot: c.lt * .4, think: 1, t: c.lt });
  textIn('lead', lead[0] + 100, lead[1] + 10, c.k(.4, 1), { fam: FONT.mono, size: 26, weight: 400, col: C.cloud });
  const surge = E.ioC(rmp(c.bt, 8.6, 11.5));
  for (let i = 0; i < 60; i++) {
    const [x, y] = crewPos(i); const k = c.k(.6 + i * .025, 1.4 + i * .025, E.outBack); if (k <= 0) continue;
    const hard = i === HARD, hot = hard && c.bt > 4;
    pen(G.bez(lead, [lead[0], lead[1] + 140], [x, y - 160], [x, y - 34]), { w: 2, col: hot ? C.clay : C.slate3, prog: sat(k), seed: 1500 + i, amp: 0 });
    const R = hot ? lerp(34, 62, surge) : 34;
    const dim = c.bt > 4 && !hard ? lerp(1, .35, c.k(4, 5)) : 1;
    X.save(); X.globalAlpha = dim;
    shape(G.circle(x, y, R * k), { fill: hot ? C.clay : C.slate2, col: hot ? C.clayL : C.gray2, w: 3, seed: 1600 + i, fdx: 0, fdy: 0, amp: .6 });
    const nd = hot ? Math.round(lerp(16, 80, surge)) : 16;
    for (let j = 0; j < nd; j++) { const a = j * 2.399, r = Math.sqrt((j + .5) / nd) * (R - 9) * k; X.fillStyle = hot ? C.ivory : C.clayL; X.beginPath(); X.arc(x + Math.cos(a) * r, y + Math.sin(a) * r, hot ? 2.6 : 2.8, 0, 7); X.fill(); }
    X.restore();
  }
  const kc = c.k(1.4, 2.4);
  if (kc > 0 && c.bt < 4.2) text('999 helpers · 60 crews · 16–17 each', 960, 360, { align: 'center', fam: FONT.mono, size: 26, col: C.cloud, alpha: kc * (1 - rmp(c.bt, 3.6, 4.2)) });
  if (c.bt > 4) {
    const [x, y] = crewPos(HARD);
    X.save(); X.globalAlpha = c.k(4.3, 5);
    const lx = x + 150, ly = y - 170;
    pen([[x + 40, y - 40], [lx - 10, ly + 20]], { w: 3, col: C.clayL, seed: 1700 });
    shape(G.rect(lx, ly - 54, 420, 108, 14), { fill: C.slate2, col: C.clayL, w: 3, seed: 1701, fdx: 0, fdy: 0, amp: .6 });
    text('Langlands–Tunnell', lx + 24, ly - 10, { fam: FONT.latin, size: 34, col: C.ivory });
    text('组长估计：成功率 < 1%', lx + 24, ly + 34, { size: 26, weight: 600, col: C.clayL });
    X.restore();
  }
  if (c.bt > 8) {
    const kb = c.k(8.8, 9.5, E.outBack);
    const bx = 330, by = 140;
    X.save(); X.translate(bx, by); X.scale(kb, kb);
    shape(G.rect(0, 0, 520, 120, 26), { fill: C.ivory, col: C.ivory, w: 3, seed: 1710, fdx: 0, fdy: 0, amp: .6 });
    blob([[60, 116], [110, 116], [40, 160]], C.ivory, { dx: 0, dy: 0, raw: true });
    text('“Honest odds are low.”', 34, 76, { fam: 'LatinI', size: 42, col: C.slate });
    X.restore();
    const [hx, hy] = crewPos(HARD);
    for (let j = 0; j < 160; j++) {
      const ph = (c.lt * .7 + hash(j)) % 1; const k = rmp(c.bt, 8.6, 9.4) * (1 - rmp(c.bt, 11.4, 12));
      if (k <= 0) continue;
      const [sx, sy] = crewPos(Math.floor(hash(j * 3.3) * 60));
      const e = E.ioQ(ph); X.fillStyle = C.clayL; X.globalAlpha = k * Math.sin(ph * Math.PI);
      X.beginPath(); X.arc(lerp(sx, hx, e), lerp(sy, hy, e) - Math.sin(e * Math.PI) * 80, 3, 0, 7); X.fill(); X.globalAlpha = 1;
    }
  }
} });

// ================================================================ 任务树
cap(27, '它长成了一棵 {2418} 个任务的树，{10 层}深', { dark: true });
cap(28, '换成上一代 Opus 5.5：18 小时，只做完 {26%}', { dark: true });
const TREE = (() => {
  const nodes = [{ d: 0, p: -1 }]; let frontier = [0];
  for (let d = 1; d < 10; d++) {
    const nf = [];
    for (const id of frontier) { const n = d < 3 ? 4 : 1 + Math.floor(hash(id * 7.1 + d) * (d < 6 ? 3.1 : 2.2)); for (let j = 0; j < n; j++) { nodes.push({ d, p: id }); nf.push(nodes.length - 1); } }
    frontier = nf.length > 360 ? nf.filter((_, i) => hash(i * 1.3 + d) < .5) : nf;
  }
  const kids = nodes.map(() => []); nodes.forEach((n, i) => { if (n.p >= 0) kids[n.p].push(i); });
  let leaf = 0; const pos = new Array(nodes.length);
  (function lay(i) { if (!kids[i].length) { pos[i] = leaf++; return pos[i]; } let s = 0; for (const k of kids[i]) s += lay(k); pos[i] = s / kids[i].length; return pos[i]; })(0);
  return { nodes, pos, leaves: leaf };
})();
shot({ name: 'tree', o0: 27, o1: 29, bg: C.slate, dark: true, draw(c) {
  const { nodes, pos, leaves } = TREE;
  const grow = c.bt < 4 ? E.ioQ(rmp(c.bt, .1, 3.6)) * 10 : 10;
  const fade = c.bt > 4 ? lerp(1, .08, c.k(4, 4.8)) : 1;
  const P = i => [lerp(150, 1770, pos[i] / (leaves - 1)), 120 + nodes[i].d * 76];
  X.save(); X.globalAlpha = fade;
  X.lineWidth = 1.6; X.strokeStyle = C.gray2; X.beginPath();
  for (let i = 1; i < nodes.length; i++) { const n = nodes[i]; const k = sat(grow - n.d + 1); if (k <= 0) continue; const a = P(n.p), b = P(i); X.moveTo(a[0], a[1]); X.bezierCurveTo(a[0], a[1] + 38 * k, lerp(a[0], b[0], k), lerp(a[1], b[1], k) - 38 * k, lerp(a[0], b[0], k), lerp(a[1], b[1], k)); }
  X.stroke();
  for (let i = 0; i < nodes.length; i++) { const n = nodes[i]; const k = sat(grow - n.d); if (k <= 0) continue; const [x, y] = P(i); X.fillStyle = n.d === 0 ? C.clay : hash(i * 2.2) < .12 ? C.clayL : C.cloud; X.beginPath(); X.arc(x, y, n.d === 0 ? 14 : 3.4 * k, 0, 7); X.fill(); }
  X.restore();
  if (c.bt < 4.4) {
    const n = Math.round(2418 * sat(grow / 10));
    X.save(); X.globalAlpha = 1 - c.k(4, 4.4);
    text(`tasks ${n.toLocaleString('en-US')}`, 1780, 90, { align: 'right', fam: FONT.mono, size: 30, col: C.ivory });
    text(`depth ${Math.min(10, Math.floor(grow) + 1)}`, 1780, 132, { align: 'right', fam: FONT.mono, size: 24, col: C.cloud });
    X.restore();
  }
  if (c.bt > 4) {
    const gx0 = 360, gx1 = 1560, gy0 = 800, gy1 = 220;
    X.save(); X.globalAlpha = c.k(4, 4.8);
    pen([[gx0, gy1 - 20], [gx0, gy0], [gx1 + 20, gy0]], { w: 4, col: C.cloud, seed: 1800 });
    for (const h of [0, 10, 18, 30]) text(`${h}h`, lerp(gx0, gx1, h / 30), gy0 + 44, { align: 'center', fam: FONT.mono, size: 24, col: h === 18 ? C.ivory : C.gray });
    text('100%', gx0 - 20, gy1 + 8, { align: 'right', fam: FONT.mono, size: 22, col: C.gray });
    pen([[lerp(gx0, gx1, 18 / 30), gy0], [lerp(gx0, gx1, 18 / 30), gy1]], { w: 2.5, col: C.gray2, dash: [10, 10], seed: 1801, amp: 0 });
    X.restore();
    const kp = E.ioQ(rmp(c.bt, 4.6, 7.4));
    const curve = (fn, hmax, col, sd) => { const pts = []; for (let i = 0; i <= 60; i++) { const h = i / 60 * hmax; pts.push([lerp(gx0, gx1, h / 30), lerp(gy0, gy1, fn(h))]); } pen(pts, { w: 7, col, prog: kp, seed: sd, amp: 1 }); return pts; };
    const op = curve(h => h < 18 ? .26 * Math.pow(h / 18, .8) : .26 + (h - 18) / 12 * .01, 30, C.cloud, 1810);
    const fb = curve(h => .93 * Math.pow(h / 28, 1.35), 28, C.clay, 1811);
    const kl = c.k(7, 7.6);
    if (kl > 0) {
      text('Opus 5.5 · 26%', op[36][0] + 10, op[36][1] - 30, { fam: FONT.latin, size: 34, col: C.ivory, alpha: kl });
      text('Fable 5.2 · ？', fb[60][0] - 330, fb[60][1] - 10, { fam: FONT.latin, size: 34, col: C.clayL, alpha: kl });
    }
  }
} });

// ================================================================ 静：第 28 小时
cap(29, '第 28 小时……', { dark: true });
cap(30, '最后一块，{对上了}', { dark: true });
const PZ = { n: 7, m: 4, s: 118 };
function tabsAt(i, j) {
  const h = (a, b) => (hash(a * 13.1 + b * 7.7) > .5 ? 1 : -1);
  const top = j === 0 ? 0 : -h(i, j - 1 + 100), bot = j === PZ.m - 1 ? 0 : h(i, j + 100);
  const left = i === 0 ? 0 : -h(i - 1 + 200, j), right = i === PZ.n - 1 ? 0 : h(i + 200, j);
  return [top, right, bot, left];
}
shot({ name: 'clock', o0: 29, o1: 32, bg: C.slate, dark: true, push: .05, draw(c) {
  const cx = 960, cy = 480, x0 = cx - (PZ.n - 1) * PZ.s / 2, y0 = cy - (PZ.m - 1) * PZ.s / 2;
  const hi = 3, hj = 2;
  const fadeAll = 1 - c.k(9.6, 11, E.ioC);
  const hrs = 28 + E.ioQ(rmp(c.bt, 0, 7.3)) * .7; const hh = Math.floor(hrs), mm = Math.floor((hrs - hh) * 60);
  X.save(); X.globalAlpha = c.k(0, .8) * fadeAll;
  text(`${hh}:${String(mm).padStart(2, '0')}`, cx, 130, { align: 'center', fam: FONT.mono, size: 64, col: C.ivory });
  text('h', cx + 130, 130, { fam: FONT.mono, size: 30, col: C.gray });
  X.restore();
  X.save(); X.globalAlpha = fadeAll;
  for (let j = 0; j < PZ.m; j++) for (let i = 0; i < PZ.n; i++) {
    const pts = puzzlePts(x0 + i * PZ.s, y0 + j * PZ.s, PZ.s, tabsAt(i, j));
    if (i === hi && j === hj) { pen(pts, { closed: true, w: 3, col: C.gray2, dash: [10, 9], seed: 1900, amp: .4 }); continue; }
    const k = c.k(hash(i * 3 + j * 7) * 1.4, 1.2 + hash(i * 3 + j * 7) * 1.4);
    shape(pts, { fill: [C.slate3, C.slate2][(i + j) % 2], col: C.gray2, w: 2.5, seed: 1910 + i + j * 10, fdx: 0, fdy: 0, amp: .5, alpha: k });
  }
  X.restore();
  // 最后一块：从右下飘进来，扣上时亮一下
  const kin = E.ioC(rmp(c.bt, 4.2, 7.3));
  const tx = x0 + hi * PZ.s, ty = y0 + hj * PZ.s;
  const px = lerp(1700, tx, kin), py = lerp(960, ty, kin), rot = lerp(.6, 0, kin);
  const lit = c.k(7.2, 7.8) * (1 - c.k(10.5, 11.8));
  const pk = 1 - c.k(10.8, 11.8);
  X.save(); X.translate(px, py); X.rotate(rot); X.globalAlpha = pk;
  if (lit > 0) { X.save(); X.globalAlpha *= .3 * lit; blob(G.circle(0, 0, PZ.s * 1.15), C.clay, { dx: 0, dy: 0 }); X.restore(); }
  shape(puzzlePts(0, 0, PZ.s, tabsAt(hi, hj)), { fill: C.clay, col: C.clayL, w: 3.5, seed: 1950, fdx: 0, fdy: 0, amp: .5 });
  X.restore();
} });

// ================================================================ drop 二：已合并到 main
cap(32, '费马大定理，{已合并到 main}');
cap(33, '用时 {28.7 小时}：上一次用了 11 天，这次的证明还短了 {7 倍}', { size: 44 });
shot({ name: 'qed', o0: 32, o1: 34, bg: C.ivory, push: .03, draw(c) {
  if (c.bt < 4) {
    confetti(960, 400, c.lt, 120);
    const sc = lerp(1.4, 1, E.outBack(sat(c.bt / .9)));
    X.save(); X.translate(960, 370); X.scale(sc, sc);
    shape(G.circle(0, 0, 200), { fill: C.clay, col: C.slate, w: 7, prog: c.k(0, .7, E.ioC), seed: 2000, fdx: 14, fdy: 12 });
    checkMark(0, 0, 240, c.k(.1, 1, E.outQu), { col: C.ivory, w: 30 });
    X.restore();
    shape(G.rect(430, 660, 1060, 100, 18), { fill: C.slate, col: C.slate, w: 3, seed: 2010, fdx: 0, fdy: 0, amp: .5, alpha: c.k(.6, 1) });
    if (c.bt > .6) typeText("Fermat's Last Theorem is on main.", 480, 724, rmp(c.bt, .8, 2.4), { size: 38, col: C.ivory, blinkT: c.lt, ccol: C.clay });
    textIn('✓ kernel-checked', 1490, 820, c.k(2.4, 3), { align: 'right', fam: 'Mono, Sans', size: 30, weight: 400, col: C.olive });
    return;
  }
  const b = c.bt - 4;
  text('上一次', 180, 300, { size: 40, weight: 600, col: C.gray2, alpha: rmp(b, 0, .4) });
  text('这一次', 180, 470, { size: 40, weight: 600, col: C.slate, alpha: rmp(b, 0, .4) });
  const L = 1200, x = 360, hours = 264;
  const k1 = E.outQu(rmp(b, .1, 1.4)), k2 = E.outBack(rmp(b, .5, 1.2));
  shape(G.rect(x, 250, L * k1 + 2, 70, 35), { fill: C.oat, col: C.slate, w: 4.5, seed: 2020, fdx: 6, fdy: 5, amp: .7 });
  text('11 天', x + L * k1 + 24, 302, { size: 46, weight: 600, col: C.gray2, alpha: k1 });
  shape(G.rect(x, 420, Math.max(70, L * 28.7 / hours * k2), 70, 35), { fill: C.clay, col: C.slate, w: 4.5, seed: 2021, fdx: 6, fdy: 5, amp: .7 });
  text('28.7 小时', x + Math.max(70, L * 28.7 / hours) + 40, 472, { size: 52, weight: 600, col: C.clayD, alpha: k2 });
  const ks = rmp(b, 1.4, 2.6);
  for (const [sx, n, lab, col, sd] of [[620, 21, '上一次的证明', C.oat, 2030], [1240, 3, '这一次', C.clayL, 2040]]) {
    for (let i = 0; i < n; i++) { const k = sat(ks * n - i); if (k <= 0) break; const yy = 850 - i * 13 - (1 - E.outC(k)) * 40; shape(G.rect(sx - 140, yy - 10, 280, 11, 3), { fill: col, col: C.slate, w: 2.5, seed: sd + i, fdx: 0, fdy: 0, amp: .4, alpha: sat(k * 3) }); }
    text(lab, sx, 900, { align: 'center', size: 30, weight: 600, col: C.slate, alpha: ks });
  }
  const k7 = E.outBack2(rmp(b, 2.6, 3.3));
  if (k7 > 0) { X.save(); X.translate(930, 800); X.scale(k7, k7); text('÷ 7', 0, 0, { align: 'center', fam: FONT.latin, size: 96, weight: 500, col: C.clayD }); X.restore(); }
} });
