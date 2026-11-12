# 音效表（被 build_audio.py exec）：S(秒, 名称, dB, 声像)。ob(小节, 拍)
# —— 钩子：空文件夹
S(ob(-6), 'swell', -16); S(ob(-6, .1), 'pencil', -22); S(ob(-6, 2.35), 'paper', -14); S(ob(-6, 2.6), 'pop', -16); S(ob(-6, 3.05), 'tick', -20)
S(ob(-5, .2), 'pop_hi', -18); S(ob(-5, .45), 'keys', -13); S(ob(-5, 2.85), 'pop_hi', -13); S(ob(-5, 3.4), 'whoosh', -18)
# —— 分身 1000 个
S(ob(-4), 'shimmer', -16); S(ob(-4, 1.1), 'whoosh_fast', -11); S(ob(-4, 1.15), 'sparkle', -10); S(ob(-4, 1.3), 'dissolve', -18)
# —— 8 天
for k in range(8): S(ob(-3, k * .5), 'tick', -17 + k * .3, -.4 + k * .1)
S(ob(-3, .1), 'keys', -22)
# —— 笔记本 → 开机
S(ob(-2), 'pencil', -20); S(ob(-2, 1.2), 'pencil_short', -22); S(ob(-2, 2.5), 'tock', -18)
S(ob(-1), 'chime', -9); S(ob(-1, 1), 'riser', -12); S(ob(-1, 2.7), 'pop', -18); S(ob(-1, 2.9), 'pop_hi', -18); S(ob(-1, 3.0), 'whoosh_long', -12); S(ob(-1, 3.5), 'zing_short', -14)
# —— 片名
S(ob(0), 'impact', -4); S(ob(0), 'subdrop', -6); S(ob(0, .02), 'sparkle', -11); S(ob(0, .05), 'hit_bright', -13); S(ob(0, 1.4), 'pencil_short', -18)
for i in range(6): S(ob(1, .2 + i * .28), 'pop', -21, -.3 + i * .12)
# —— 01 操作系统
for at in [.3, 1.3, 4.1, 4.8, 5.5, 6.2]: S(ob(2, at + .35), 'thud', -15); S(ob(2, at + .3), 'pop', -19)
for i in range(7): S(ob(2, .8 + i * .42), 'tick', -23, .3)
for at in [4.1, 4.8, 5.5, 6.2]: S(ob(2, at + .1), 'pop_hi', -17, .4)
S(ob(2, 6.9), 'shimmer', -18)
# —— 主代码库 90%
S(ob(4), 'whoosh', -14)
for i in range(20): S(ob(4, .7 + i * .14), 'pop' if i % 2 else 'pop_hi', -23, -.8 + i * .08)
S(ob(5), 'reveal', -14); S(ob(5, .05), 'impact_soft', -12)
for i in range(18): S(ob(5, i * .12), 'tick', -26, -.8 + i * .09)
# —— Python → Rust
S(ob(6), 'whoosh', -14)
for i in range(0, 14, 2): S(ob(6, 1.1 + i * .17), 'paper', -22, -.3 + i * .05)
S(ob(7), 'whoosh', -14); S(ob(7, .55), 'pop_hi', -11); S(ob(7, 1.45), 'impact_soft', -8); S(ob(7, 1.5), 'reveal', -14); S(ob(7, 3.4), 'pop', -17)
# —— 02 一段话
S(ob(8), 'whoosh_long', -12); S(ob(8, .15), 'paper', -13); S(ob(8, .4), 'pencil', -15); S(ob(8, 1.8), 'pencil', -16)
# —— 电路板
for i in range(4): S(ob(9, .65 + i * .55), 'thud', -12); S(ob(9, .6 + i * .55), 'pop', -20)
S(ob(10), 'impact_soft', -12); S(ob(10, .2), 'pop', -15); S(ob(10, .3), 'keys', -18)
for i in range(26): S(ob(10, .4 + i * .13), 'tick', -24, -.6 + (i % 7) * .2)
# —— 三台设备
for at in [0, 1.2, 2.4]: S(ob(11, at), 'pencil', -18)
for i in range(6): S(ob(12, .35 + i * .45), 'pop', -18, -.6 + i * .24)
S(ob(12, 3.1), 'bell', -16)
S(ob(13, .3), 'msg_in', -13); S(ob(13, .8), 'msg_out', -13); S(ob(13, 1.3), 'boing', -15)
for i in range(3): S(ob(13, .5 + i * .5), 'pop_hi', -15, -.6 + i * .6)
# —— 03 机械臂
S(ob(14), 'whoosh_long', -12); S(ob(14, .3), 'pencil', -20)
S(ob(15, .9), 'snap', -13)
for i in range(6): S(ob(15, 1.05 + i * .33), 'tick', -17)
S(ob(15, 3.15), 'pop', -9); S(ob(15, 3.2), 'boing', -16)
S(ob(16, .6), 'whoosh_fast', -20); S(ob(16, 1.8), 'snap', -11); S(ob(16, 2.2), 'whoosh_fast', -20); S(ob(16, 3.4), 'snap', -11)
S(ob(17, .3), 'pencil', -12); S(ob(17, 1.8), 'pencil', -12)
# —— RoboDojo
S(ob(18), 'whoosh', -14)
for i in range(5): S(ob(18, .35 + i * .24), 'pop', -18, -.4 + i * .2)
S(ob(19, .2), 'pencil_short', -18); S(ob(19, 1.0), 'impact_soft', -8); S(ob(19, 1.05), 'reveal', -14)
# —— 04 费马
S(ob(20), 'whoosh_long', -12); S(ob(20, .1), 'paper', -12); S(ob(20, 1.3), 'pencil', -14); S(ob(20, 2.3), 'pencil_short', -16)
S(ob(21), 'whoosh', -17); S(ob(21, 1), 'pencil_short', -16)
S(ob(22), 'whoosh', -14); S(ob(22, .6), 'riser_short', -16); S(ob(22, 3), 'pop', -12); S(ob(22, 3.05), 'bell', -16)
S(ob(23), 'whoosh', -14); S(ob(23, .3), 'keys', -14); S(ob(23, 3.1), 'pencil_short', -18)
# —— 闷音：1000 个我
S(ob(24), 'shimmer', -18)
for i in range(14): S(ob(24, .6 + i * .11), 'tick', -26, -.8 + i * .12)
S(ob(25), 'heartbeat', -14); S(ob(25, .35), 'msg_in', -14)
S(ob(26), 'heartbeat', -14); S(ob(26, .6), 'dissolve', -16); S(ob(26, .85), 'msg_out', -12)
S(ob(27), 'riser', -18)
for i in range(18): S(ob(27, .2 + i * .2), 'tick', -26, -.7 + (i % 8) * .2)
S(ob(28, .6), 'pencil', -16); S(ob(28, 3), 'pop', -16)
# —— 静：第 28 小时
for k in range(12): S(ob(29, k), 'tick', -17)
S(ob(30, .2), 'paper', -18); S(ob(30, 3.3), 'snap', -6); S(ob(30, 3.32), 'chime_lo', -11)
S(ob(31, 1.6), 'riser_short', -11)
# —— drop 二：已合并到 main
S(ob(32), 'impact', -3); S(ob(32), 'subdrop', -5); S(ob(32, .02), 'sparkle', -8); S(ob(32, .05), 'hit_bright', -10)
S(ob(32, .8), 'keys', -16); S(ob(32, 2.45), 'pop', -13); S(ob(32, 2.5), 'bell', -12)
S(ob(33, .1), 'whoosh', -16); S(ob(33, .6), 'pop', -14)
for i in range(10): S(ob(33, 1.4 + i * .11), 'tick', -25)
S(ob(33, 2.65), 'impact_soft', -10)
# —— 05 黑洞
S(ob(34), 'whoosh_long', -12); S(ob(34, .6), 'swell', -16)
S(ob(35), 'pencil_short', -18); S(ob(35, 1.3), 'impact_soft', -7); S(ob(35, 1.32), 'subdrop', -12)
S(ob(36, .2), 'whoosh_down', -14); S(ob(36, 2.2), 'pop', -12)
S(ob(37, .3), 'pop', -14)
for k in range(10): S(ob(37, .4 + k * .313), 'tick', -22)
S(ob(38), 'whoosh', -14)
for k in range(24): S(ob(38, k * .15), 'paper', -27, -.3 + (k % 5) * .15)
S(ob(39, .2), 'pencil', -12); S(ob(39, 1.4), 'pencil', -14); S(ob(39, 2.8), 'pencil_short', -16)
S(ob(40, .4), 'pencil_short', -18); S(ob(40, 1.4), 'snap', -8); S(ob(40, 2.4), 'pop', -12); S(ob(40, 2.45), 'reveal', -15)
# —— 一把尺子的极限
S(ob(41), 'whoosh', -14); S(ob(41, .1), 'paper', -15); S(ob(41, 1.6), 'pop', -16)
S(ob(42), 'swell', -16); S(ob(42, .2), 'pencil_short', -18)
S(ob(43, .5), 'thud', -10); S(ob(43, .55), 'pop', -14); S(ob(43, 1.4), 'pencil', -14); S(ob(43, 1.9), 'zing_short', -16)
# —— 06 孪生
S(ob(44), 'whoosh_long', -12); S(ob(44, .1), 'shimmer', -16); S(ob(44, .6), 'shimmer', -17, .5); S(ob(44, 1.6), 'pencil_short', -18)
S(ob(45, .3), 'thud', -14); S(ob(45, 1.6), 'whoosh', -12)
S(ob(46, .5), 'thud', -10); S(ob(46, .55), 'bell', -16); S(ob(46, 1.5), 'snap', -12)
# —— Mythos
S(ob(47), 'whoosh', -12)
for i in range(30): S(ob(47, .5 + i * .1), 'tick', -27, -.8 + (i % 9) * .2)
for i in range(6): S(ob(48, .3 + i * .18), 'pop', -18, -.7 + i * .28)
S(ob(48, 1.6), 'impact_soft', -10); S(ob(48, 1.62), 'reveal', -14)
S(ob(49), 'shimmer', -14); S(ob(49, 1.3), 'impact_soft', -10)
# —— 速度
S(ob(50), 'whoosh', -13); S(ob(50, .3), 'impact_soft', -8); S(ob(50, .35), 'whoosh_fast', -14); S(ob(50, 1.3), 'impact_soft', -8)
# —— 回顾
S(ob(51), 'whoosh', -14)
for k in [51, 52, 53]: S(ob(k, 0), 'pop', -15); S(ob(k, .5), 'pencil_short', -20); S(ob(k, 1.2), 'pop_hi', -14); S(ob(k, 1.6), 'reveal', -18)
# —— 静音小节：我是 Claude Fable 5.2
S(ob(54, .05), 'chime_lo', -13)
# —— 结尾
S(ob(55, .4), 'pop', -17); S(ob(55, 1.2), 'keys_short', -17); S(ob(56, 0), 'keys_short', -21)
S(ob(57), 'shimmer', -18)
