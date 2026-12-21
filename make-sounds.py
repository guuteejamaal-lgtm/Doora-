#!/usr/bin/env python3
"""Makes resources/sounds/alarm_01..20.wav (long, escalating wake-up version, 24 s: under iOS's 30 s limit)
and resources/sounds/notif_01..20.wav (short single play). Same 20 tones as DOORA_ALARM_TONES in index.html (same order)."""
import wave, pathlib, numpy as np

SR = 16000
seq = lambda n, st: [i * st for i in range(n)]
# [wave, freqs, offsets, gain, decay, opts]
TONES = [
    ('square',   [880, 880, 880], seq(3, .22), .18, .15, {}),
    ('sine',     [523.25, 659.25, 783.99, 1046.5], seq(4, .18), .25, .45, {}),
    ('triangle', [440, 554.37, 659.25, 554.37, 440], seq(5, .25), .28, .6, {}),
    ('sawtooth', [1100, 1400, 1100, 1650], seq(4, .12), .14, .1, {}),
    ('sine',     [140, 140], seq(2, .35), .45, .3, {'slide': (65, .28)}),
    ('sine',     [392, 493.88, 587.33, 783.99, 987.77], seq(5, .11), .22, .25, {}),
    ('sawtooth', [600], [0], .16, .75, {'siren': True}),
    ('sine',     [1318.51, 1975.53], seq(2, .08), .2, .8, {'floor': .0008}),
    ('square',   [330, 392, 659, 523, 587, 784], seq(6, .09), .14, .08, {}),
    ('triangle', [293.66, 369.99, 440, 587.33], seq(4, .16), .32, .22, {}),
    ('sine',     [1500, 1500], seq(2, .45), .24, .38, {'floor': .0005}),
    ('triangle', [260, 260, 260, 260], [0, .15, .45, .6], .4, .09, {'slide': (90, .08)}),
    ('sawtooth', [988, 740] * 4, seq(8, .14), .3, .12, {}),
    ('sine',     [261.63, 329.63, 392, 523.25, 659.25, 783.99, 1046.5], seq(7, .26), .34, .5, {}),
    ('square',   [1568, 1318.5] * 3, seq(6, .09), .24, .08, {}),
    ('triangle', [1046.5, 1318.5, 1568, 2093, 1568, 1318.5], seq(6, .12), .3, .35, {}),
    ('sawtooth', [900, 1300] * 4, seq(8, .08), .2, .08, {}),
    ('sine',     [783.99, 587.33, 783.99, 587.33], [0, .55, 1.1, 1.65], .42, .9, {}),
    ('sine',     [1800] * 4, seq(4, .32), .28, .3, {'slide': (300, .28)}),
    ('square',   [220, 277.18, 329.63, 220, 277.18, 329.63], [0, 0, 0, .6, .6, .6], .2, .5, {}),
]

def osc(kind, ph):
    x = ph % 1.0
    if kind == 'sine': return np.sin(2 * np.pi * ph)
    if kind == 'square': return np.where(x < .5, 1.0, -1.0) * .6
    if kind == 'sawtooth': return (2 * x - 1) * .6
    return (4 * np.abs(x - .5) - 1) * -1  # triangle

def render(t, mul=1.0):
    kind, freqs, offs, gain, decay, o = t
    length = max(offs) + decay + 0.05
    out = np.zeros(int(length * SR))
    for f, off in zip(freqs, offs):
        n = int((decay + .01) * SR); tt = np.arange(n) / SR
        if o.get('slide'):
            f2, d = o['slide']; fr = np.where(tt < d, f * (f2 / f) ** (np.minimum(tt, d) / d), f2)
        elif o.get('siren'):
            fr = np.where(tt < .35, 600 + (1250 - 600) * tt / .35, 1250 + (600 - 1250) * np.clip((tt - .35) / .35, 0, 1))
        else:
            fr = np.full(n, float(f))
        ph = np.cumsum(fr) / SR
        floor = o.get('floor', .001); g = min(.9, gain * mul)
        env = g * (floor / g) ** (tt / decay)
        a = int(off * SR); seg = osc(kind, ph) * env; out[a:a + n] += seg[:len(out) - a]
    return out

def save(path, x, peak):
    x = x / (np.max(np.abs(x)) + 1e-9) * peak
    w = wave.open(str(path), 'wb'); w.setnchannels(1); w.setsampwidth(2); w.setframerate(SR)
    w.writeframes((x * 32767).astype('<i2').tobytes()); w.close()

out = pathlib.Path(__file__).resolve().parent.parent / 'resources' / 'sounds'; out.mkdir(parents=True, exist_ok=True)
TOTAL = 24.0
for i, t in enumerate(TONES, 1):
    one = render(t, 1.0); gap = 0.7; step = len(one) / SR + gap
    buf = np.zeros(int(TOTAL * SR)); k = 0; pos = 0.0
    while pos + len(one) / SR <= TOTAL:      # every repeat is louder: soft start, full volume by ~12 s
        vol = min(1.0, 0.45 + k * 0.55 * step / 12.0)
        a = int(pos * SR); buf[a:a + len(one)] += one * vol; pos += step; k += 1
    save(out / ('alarm_%02d.wav' % i), buf, .95)
    save(out / ('notif_%02d.wav' % i), render(t, 1.0), .85)
print('made', len(TONES) * 2, 'files in', out)
