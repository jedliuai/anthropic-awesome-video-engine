# 新音效（柔和、纸面感）：python sfx_new.py → sfx/*.wav
import os, numpy as np, soundfile as sf
from scipy import signal
SR = 48000; rng = np.random.default_rng(12); HERE = os.path.dirname(os.path.abspath(__file__))
T = lambda d: np.arange(int(d * SR)) / SR
def bp(x, lo, hi, o=2): return signal.sosfilt(signal.butter(o, [lo, hi], 'bandpass', fs=SR, output='sos'), x)
def lp(x, f, o=2): return signal.sosfilt(signal.butter(o, f, 'lowpass', fs=SR, output='sos'), x)
def hp(x, f, o=2): return signal.sosfilt(signal.butter(o, f, 'highpass', fs=SR, output='sos'), x)
def rev(x, d=1.6, k=3.5, mix=.25):
    ir = rng.standard_normal(int(d * SR)) * np.exp(-T(d) * k); ir = lp(ir, 6000); ir /= np.sqrt((ir ** 2).sum())
    w = signal.fftconvolve(x, ir)[:len(x) + int(d * SR)]; y = np.concatenate([x, np.zeros(int(d * SR))]); n = min(len(y), len(w)); return y[:n] + w[:n] * mix
def save(n, x, peak=.85):
    x = x / (np.abs(x).max() + 1e-9) * peak
    if x.ndim == 1: x = np.stack([x, np.concatenate([np.zeros(int(.009 * SR)), x])[:len(x)]], 1)
    f = np.linspace(0, 1, min(400, len(x)))[:, None]; x[-len(f):] *= f[::-1]
    sf.write(os.path.join(HERE, 'sfx', n + '.wav'), x.astype(np.float32), SR)
# pop：气泡声（正弦下滑 + 一点噪声起音）
def pop(f0=900, f1=320, d=.16):
    t = T(d); ph = 2 * np.pi * np.cumsum(f1 + (f0 - f1) * np.exp(-t * 40)) / SR
    return np.sin(ph) * np.exp(-t * 30) + bp(rng.standard_normal(len(t)), 2000, 6000) * np.exp(-t * 300) * .3
save('pop', rev(pop(), .6, 8, .15)); save('pop_hi', rev(pop(1400, 600, .12), .6, 8, .15))
# pencil：铅笔在纸上划（带随机起伏的高频噪声）
def pencil(d=1.4):
    t = T(d); n = rng.standard_normal(len(t)); n = bp(n, 2500, 9000)
    am = np.abs(np.sin(2 * np.pi * t * 7.5 + np.sin(t * 13) * 1.5)) ** .6 * (.5 + .5 * lp(np.abs(rng.standard_normal(len(t))), 20) * 6)
    env = np.minimum(1, t / .05) * np.minimum(1, (d - t) / .2)
    return n * am * env
save('pencil', pencil(1.4), .5); save('pencil_short', pencil(.6), .5)
# keys：键盘连打
def keys(d=2.0, rate=13):
    out = np.zeros(int(d * SR)); t = 0.0
    while t < d - .05:
        a = int(t * SR); L = int(.04 * SR); tt = T(.04)
        k = bp(rng.standard_normal(L), 1500, 7000) * np.exp(-tt * 160) + np.sin(2 * np.pi * (180 + rng.random() * 60) * tt) * np.exp(-tt * 90) * .5
        out[a:a + L] += k * (.6 + .4 * rng.random()); t += 1 / rate * (.6 + .8 * rng.random())
    return out
save('keys', rev(keys(), .5, 10, .1), .6); save('keys_short', rev(keys(.8), .5, 10, .1), .6)
# chime：温暖的开机和弦（F 小调里：A♭ 大三和弦，带钟声泛音）
def chime(d=3.2, notes=(415.3, 523.25, 622.25, 830.6)):
    t = T(d); x = np.zeros(len(t))
    for i, f in enumerate(notes):
        st = int(i * .06 * SR); tt = t[:len(t) - st]
        v = (np.sin(2 * np.pi * f * tt) + .3 * np.sin(2 * np.pi * f * 2.01 * tt) * np.exp(-tt * 3) + .12 * np.sin(2 * np.pi * f * 3.98 * tt) * np.exp(-tt * 6)) * np.exp(-tt * 1.6) * np.minimum(1, tt / .01)
        x[st:] += v
    return rev(x, 2.2, 2.2, .35)
save('chime', chime(), .7)
save('chime_lo', chime(3.6, (207.65, 311.1, 415.3, 523.25)), .7)
# snap：拼图咔嗒（木质）
def snap():
    t = T(.12); return (np.sin(2 * np.pi * 1300 * t) * .6 + bp(rng.standard_normal(len(t)), 800, 4000)) * np.exp(-t * 90)
save('snap', rev(snap(), .8, 6, .2))
# paper：纸张滑动
def paper(d=.5):
    t = T(d); n = bp(rng.standard_normal(len(t)), 1200, 7000); env = np.sin(np.pi * t / d) ** 1.5
    return n * env * (.6 + .4 * np.sin(2 * np.pi * t * 30))
save('paper', paper(), .55)
# sparkle：亮晶晶（彩纸）
def sparkle(d=1.6):
    out = np.zeros(int(d * SR))
    for i in range(26):
        st = rng.random() * (d - .3); f = 2000 + rng.random() * 4500; tt = T(.25)
        a = int(st * SR); out[a:a + len(tt)] += np.sin(2 * np.pi * f * tt) * np.exp(-tt * 25) * (1 - st / d)
    return rev(out, 1.2, 4, .3)
save('sparkle', sparkle(), .5)
# thud：柔和低音落地
def thud():
    t = T(.6); ph = 2 * np.pi * np.cumsum(55 + 90 * np.exp(-t * 25)) / SR; return np.sin(ph) * np.exp(-t * 7) + lp(rng.standard_normal(len(t)), 300) * np.exp(-t * 30) * .4
save('thud', thud(), .9)
print('ok')
