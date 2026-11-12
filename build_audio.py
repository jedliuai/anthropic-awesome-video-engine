# 我是 Claude Fable 5.2 · 配乐重排 + 音效 → audio/mix.wav、timeline.js
# 用法：python build_audio.py
# 成片小节号 o：第一次 drop（撞击 + 片名）= o0；ob(k, beat) = 第 k 小节第 beat 拍的秒数
import json, os
import numpy as np, soundfile as sf
from scipy import signal
from scipy.ndimage import maximum_filter1d, minimum_filter1d

HERE = os.path.dirname(os.path.abspath(__file__))
SR = 48000
B = 0.531421; BAR = 4 * B; D1s = 16.893
bt = lambda k: D1s + k * BAR            # 原曲小节号 → 原曲秒

# 原曲：-8…-1 前奏（-3 起没有镲）/ 0…27 第一段 drop / 28…32 闷音间奏 / 33…35 静 / 36…65 第二段 drop / 66 静音小节 / 67… 尾声
PARTS = [
    (bt(-6), bt(20)),    # o-6…o19：钩子（空文件夹 → 开机）→ 片名 → 01 写代码 / 02 造东西 / 03 机器人
    (bt(24), bt(36)),    # o20…o31：费马（o20–23 drop 一尾）→ 闷音 o24–28（希望不大）→ 静 o29–31（第 28 小时）
    (bt(36), bt(58)),    # o32…o53：drop 二（已合并到 main）→ 黑洞 → 孪生 Mythos → 回顾
    (bt(66), bt(72.5)),  # o54 静音小节（我是 Claude Fable 5.2）→ o55… 尾声
]
BGM, bsr = sf.read(os.path.join(HERE, 'bgm.wav')); assert bsr == SR
XF = 0.04
out = np.zeros((int(170 * SR), 2)); pos = 0; starts = []
for i, (a, b) in enumerate(PARTS):
    starts.append(pos / SR)
    if i == 0:
        s = BGM[int(a * SR):int(b * SR)].copy(); st = pos
        s[:int(0.03 * SR)] *= np.linspace(0, 1, int(0.03 * SR))[:, None]
    else:
        n = int(XF * SR)
        s = BGM[int(a * SR) - n:int(b * SR)].copy(); st = pos - n
        w = np.linspace(0, np.pi / 2, n)
        out[st:pos] *= np.cos(w)[:, None]; s[:n] *= np.sin(w)[:, None]
    out[st:st + len(s)] += s; pos = st + len(s)
MEND = pos / SR
O0 = 6 * BAR
def ob(k, beat=0.0): return O0 + k * BAR + beat * B

# 音乐自动化：o31 最后一拍半吸走，让 drop 二砸下来
music = out[:pos].copy()
def gain_ramp(t0, t1, g0, g1):
    a, b = int(t0 * SR), int(t1 * SR); music[a:b] *= np.linspace(g0, g1, b - a)[:, None]
gain_ramp(ob(31, 2.2), ob(31, 3.7), 1, 0.0); music[int(ob(31, 3.7) * SR):int(ob(32) * SR)] *= 0

TAIL = 4.0
ir = np.random.default_rng(5).standard_normal(int(3.0 * SR)) * np.exp(-np.arange(int(3.0 * SR)) / SR * 2.0)
ir = signal.sosfilt(signal.butter(2, 5000, 'lowpass', fs=SR, output='sos'), ir); ir /= np.sqrt((ir ** 2).sum())
last = music[-int(0.5 * SR):]
wet = np.stack([signal.fftconvolve(last[:, c], ir) for c in range(2)], 1) * 0.5
s0 = len(music) - int(0.5 * SR)
music = np.concatenate([music, np.zeros((int(TAIL * SR), 2))])
n = min(len(wet), len(music) - s0); music[s0:s0 + n] += wet[:n]
music[-int(0.8 * SR):] *= np.linspace(1, 0, int(0.8 * SR))[:, None]
END = len(music) / SR

# ---------------- 音效表（成片时间, 名称, dB, 声像） ----------------
SFX = []
def S(t, name, db, pan=0.0): SFX.append((t, name, db, pan))
exec(open(os.path.join(HERE, 'sfx_cues.py'), encoding='utf-8').read())

def load(name):
    x, r = sf.read(os.path.join(HERE, 'sfx', name + '.wav'))
    if x.ndim == 1: x = np.stack([x, x], 1)
    if r != SR: x = signal.resample_poly(x, SR, r, axis=0)
    return x
cache = {}
fx = np.zeros_like(music)
for t, name, db, pan in SFX:
    if name not in cache: cache[name] = load(name)
    x = cache[name] * 10 ** (db / 20)
    g = np.array([np.cos((pan + 1) * np.pi / 4), np.sin((pan + 1) * np.pi / 4)]) * np.sqrt(2)
    a = int(t * SR); b = min(len(fx), a + len(x))
    if a < len(fx): fx[a:b] += x[:b - a] * g

# 音效来时让音乐让一下（侧链压缩）
env = np.abs(fx).max(1)
env = signal.sosfilt(signal.butter(1, 8, 'lowpass', fs=SR, output='sos'), env)
duck = 1 - np.clip(env * 0.9, 0, 0.4)
mix = music * 0.9 * duck[:, None] + fx
peak = np.abs(mix).max()
thr = 0.95
a = maximum_filter1d(np.abs(mix).max(1), size=int(.004 * SR))
g = np.minimum(1, thr / np.maximum(a, 1e-9))
gs = minimum_filter1d(g, size=int(.02 * SR))
gs = signal.filtfilt(*signal.butter(1, 12, 'lowpass', fs=SR), gs)
mix *= np.minimum(gs, g)[:, None]
mix = np.clip(mix, -0.99, 0.99)
os.makedirs(os.path.join(HERE, 'audio'), exist_ok=True)
sf.write(os.path.join(HERE, 'audio', 'mix.wav'), mix.astype(np.float32), SR, subtype='PCM_24')

TL = dict(B=B, BAR=BAR, O0=O0, END=END, MEND=MEND, starts=starts, sfx=[(round(t, 3), n, d) for t, n, d, p in sorted(SFX)])
open(os.path.join(HERE, 'timeline.js'), 'w', encoding='utf-8').write('window.TL=' + json.dumps(TL) + ';\n')
print(f'END={END:.2f}s  MEND={MEND:.2f}s  O0={O0:.3f}  音效 {len(SFX)} 个  峰值 {peak:.2f}')
