# Sound for the Pallas reel (the Mox Diamond shuffle): synthesized underscore (tense pluck, a low held pad and heartbeat for the slide,
# calm vibes for the shop, a bright run for the trophy), SFX on the plan's event frames, and a few of the user's meme sounds.
# Music ducked under speech, -14 LUFS, TP < -1.  cd audio && python3 pallas_audio.py ../public/pallas/voice.wav ../public/pallas/mix.wav
import os, subprocess, sys
import numpy as np
from dsp import (SR, TAU, ns, tt, rng, lp, hp, bp, colored, fades, place, pan, widen, make_ir, convolve_st, integrated,
                 true_peak, dbg, read_wav, write_wav, phase, st)
from instruments import m2f, pluck, vibes, glock, musicbox, snare, brush, cymbal, timpani, pad, triangle, brass
from sfx_gen import whoosh, clink, rattle, wood_crack, creak, stroll_step, push_thump, bird_chirps, breeze

FPS = 30
TOTAL = 1700
DUR = TOTAL / FPS
fr = lambda f: f / FPS
R = rng(7)
N = ns(DUR)
MEMES = os.path.join(os.path.dirname(__file__), "..", "public", "pallas", "memes")

def S(*xs):
    n = max(len(x) for x in xs); out = np.zeros(n)
    for x in xs: out[: len(x)] += x
    return out

def thud(f0=70, dur=0.35, r=R, click=0.4):
    t = tt(dur)
    y = np.sin(TAU * f0 * t * (1 + 0.6 * np.exp(-t / 0.03))) * np.exp(-t / 0.09)
    y += lp(r.standard_normal(len(t)), 1200) * np.exp(-t / 0.02) * click
    return fades(y, 0.0005, 0.03)

def noise_burst(dur, lo, hi, r=R, att=0.005, dec=0.08):
    t = tt(dur)
    return fades(bp(r.standard_normal(len(t)), lo, hi) * (1 - np.exp(-t / att)) * np.exp(-t / dec), 0.001, 0.02)

def chime(fs, r=R, gap=0.07):
    out = np.zeros(ns(1.6 + gap * len(fs)))
    for i, f in enumerate(fs):
        g = glock(f, 0.6, r, 1.5); out[ns(i * gap): ns(i * gap) + len(g)] += g
    return out

def click(r=R):
    return S(noise_burst(0.03, 2000, 8000, r, 0.0005, 0.006), thud(1400, 0.02, r, 0.2) * 0.3)

def flick(r=R):
    return noise_burst(0.08, 2500, 9000, r, 0.002, 0.02)

def crowd(dur, r, cheer=False):
    t = tt(dur)
    y = bp(colored(len(t), r, 0.4), 300 if cheer else 250, 3200 if cheer else 1800) * (1 + 0.35 * np.sin(TAU * 0.6 * t))
    if cheer: y *= np.minimum(1, t / 0.15) * np.exp(-np.maximum(0, t - 1.2) / 1.0)
    return fades(y * 0.4, 0.05, 0.4)

def meme(name, secs=None, fade=0.05):
    """decode one of the user's meme mp3s (mono, 48 kHz), optionally trimmed to its first `secs` seconds"""
    raw = subprocess.run(["ffmpeg", "-v", "error", "-i", os.path.join(MEMES, name), "-ac", "1", "-ar", str(SR), "-f", "f32le", "-"], capture_output=True, check=True).stdout
    y = np.frombuffer(raw, np.float32).astype(np.float64)
    if secs: y = y[: ns(secs)]
    y = fades(y, 0.003, fade)
    return y / (np.sqrt(np.mean(y ** 2)) + 1e-9) * 0.1  # roughly level-matched; the mix sets the bus level

# ================================================================ score
B = 60.0 / 112

def score():
    mus = np.zeros((2, N)); r = rng(11)
    C = [[48, 55, 60, 64], [45, 52, 57, 60], [41, 48, 53, 57], [43, 50, 55, 59]]  # C Am F G
    Am = [[45, 52, 57, 60], [41, 48, 53, 57], [43, 50, 55, 59], [40, 47, 52, 55]]
    def plucks(t0, t1, g=0.5, up=0, chords=C, inst=pluck, beat=B, accel=0.0):
        t = t0; k = 0
        while t < t1 - 0.2:
            ch = chords[(k // 8) % len(chords)]; m = ch[[0, 2, 1, 3, 2, 1, 3, 2][k % 8]] + 12 + up
            place(mus, pan(inst(m2f(m), 0.55 if k % 2 == 0 else 0.4, r, 0.5), 0.25 * np.sin(k * 1.3)), t, g)
            if k % 4 == 0: place(mus, pan(pluck(m2f(ch[0] - 12 + up), 0.6, r, 0.8, bright=0.3), 0), t, g * 0.9)
            step = beat / 2 * (1 - accel * min(1, (t - t0) / max(0.1, t1 - t0)))
            t += step; k += 1
    def padrun(t0, t1, g=0.5, warm=700, up=0, chords=C):
        t = t0; k = 0
        while t < t1 - 0.3:
            d = min(8 * B, t1 - t); place(mus, pad([m2f(m + up) for m in chords[k % 4][1:]], d, 0.28, r, att=0.4, rel=0.8, warm=warm), t, g); t += 8 * B; k += 1
    def box(t0, notes, gap, g=0.35):
        for i, m in enumerate(notes): place(mus, pan(musicbox(m2f(m), 0.6, r, 1.4), 0.2 * np.sin(i)), t0 + i * gap, g)
    def drums(t0, t1, g=0.35, beat=B / 2):
        t = t0; k = 0
        while t < t1 - 0.1:
            place(mus, pan(snare(0.6, r) if k % 2 else timpani(m2f(41), 0.5, r, 0.3), 0.1), t, g * (0.7 if k % 2 else 1)); t += beat; k += 1
    plucks(fr(0), fr(41), 0.4, 0, Am, beat=B * 0.8); drums(fr(8), fr(41), 0.22, B / 2)      # S01 tension to the slam
    padrun(fr(41), fr(66), 0.3, 500, -12, Am)
    plucks(fr(66), fr(249), 0.4, 0, C); box(fr(104), [76, 79], 0.27, 0.25); box(fr(122), [84, 88, 91], 0.07, 0.3); box(fr(199), [79, 84, 88, 91], 0.07, 0.28)   # S02
    plucks(fr(249), fr(361), 0.38, 0, Am, accel=0.4)                             # S03 it spreads
    plucks(fr(361), fr(445), 0.3, -5, Am, beat=B * 1.1)                          # S04
    padrun(fr(445), fr(575), 0.32, 420, -12, Am); drums(fr(474), fr(526), 0.14, B)   # S05 the slide: held low, a heartbeat
    box(fr(474), [88, 93, 96], 0.1, 0.25)
    padrun(fr(575), fr(681), 0.2, 400, -12, Am)                                  # the dead card, the doubter
    t = fr(681); k = 0                                                           # S07 the calm "you see": vibes
    while t < fr(811):
        place(mus, pan(vibes(m2f([72, 76, 79, 76, 74, 77, 81, 77][k % 8]), 0.45, r, 1.6), 0.2 * np.sin(k)), t, 0.34); t += B; k += 1
    plucks(fr(811), fr(862), 0.28, 0, C); plucks(fr(862), fr(929), 0.34, -2, Am, beat=B * 0.9)   # S08
    padrun(fr(929), fr(968), 0.3, 500, -12, Am); drums(fr(931), fr(945), 0.25, B / 2)
    plucks(fr(968), fr(1040), 0.38, 0, Am, accel=0.3); padrun(fr(1040), fr(1064), 0.25, 400, -12, Am)   # S10
    plucks(fr(1064), fr(1143), 0.42, 5, C); box(fr(1080), [84, 88, 91, 96], 0.07, 0.32)          # S11 the trophy
    padrun(fr(1143), fr(1227), 0.3, 700, 0, Am); box(fr(1168), [76, 74, 72], 0.2, 0.25)            # the empty side
    padrun(fr(1227), fr(1342), 0.32, 700, 0, Am)                                 # S12
    plucks(fr(1342), fr(1487), 0.36, 0, Am, accel=0.5)                           # S13 the cameras
    padrun(fr(1487), fr(1700), 0.26, 800, 0, Am); plucks(fr(1487), fr(1630), 0.32, -5, Am, beat=B * 0.95)   # S14
    box(fr(1666), [72, 76, 79, 84], 0.1, 0.35)
    wet = convolve_st(mus, make_ir(1.6, 3, hf=0.6))[:, :N]
    return mus * 0.85 + wet * 0.25

# ================================================================ sfx (synthesized)
def sfx():
    out = np.zeros((2, N)); r = rng(23)
    P = lambda x, t, g=1.0, p=0.0: place(out, pan(x, p) if np.ndim(x) == 1 else x, t, g)
    W = lambda t, g=0.3, d=0.5: P(widen(whoosh(d, r, peak=d * 0.45), r), t - d * 0.45, g)
    murmur = lambda f0, f1, g=0.1: P(crowd(fr(f1) - fr(f0), r), fr(f0), g)
    steps = lambda a, b, every=9, g=0.2, p=0.3: [P(stroll_step(r), fr(f), g, p) for f in range(a, b, every)]
    clatter = lambda f0, g=0.3: [P(click(r), fr(f0) + k * 0.05, g * (1 - 0.2 * k), -0.2) for k in range(4)]
    bang = lambda f0, g=0.5: P(S(thud(110, 0.3, r, 0.8), clink(r, 900, 0.15) * 0.5), fr(f0), g, 0.2)
    street = lambda f0, f1, g=0.12: (P(breeze(fr(f1) - fr(f0), r, 0.6), fr(f0), g), P(bird_chirps(fr(f1) - fr(f0), r, 0.4), fr(f0), g * 0.8))
    # S01 the slam, the cards
    W(fr(36), 0.35, 0.4); P(S(thud(70, 0.45, r, 0.9), wood_crack(r) if False else thud(140, 0.2, r, 0.6)), fr(41), 0.7)
    for i in range(16): P(noise_burst(0.1, 1500, 7000, r, 0.004, 0.04), fr(44) + 0.05 * i + 0.03 * r.random(), 0.14, 0.6 * (r.random() - 0.5))
    # S02 plates, the pull back
    for f0 in [104, 112, 122]: P(click(r), fr(f0), 0.3)
    W(fr(172), 0.25, 0.9); murmur(160, 249, 0.14)
    # S03 outdoors, phones
    street(249, 361, 0.1)
    for f0 in [256, 276, 292, 306]: W(fr(f0 + 6), 0.1, 0.25)
    W(fr(352), 0.35, 0.5)
    # S04 the shuffle
    for f0 in [375, 388, 401, 414]: P(flick(r), fr(f0), 0.3); P(thud(220, 0.08, r, 0.5), fr(f0) + 0.03, 0.15)
    # S05 tip, slide, lay, draw, dead
    P(noise_burst(0.12, 800, 4000, r, 0.01, 0.06), fr(449), 0.2); P(noise_burst(0.9, 1800, 6000, r, 0.1, 0.5), fr(488), 0.2); P(chime([m2f(91), m2f(96)], r, 0.05), fr(485), 0.14)
    P(thud(180, 0.15, r, 0.5), fr(533), 0.25); P(flick(r), fr(546), 0.3); P(S(noise_burst(0.12, 400, 4000, r, 0.002, 0.05), thud(90, 0.3, r, 0.6)), fr(575), 0.5)
    # S06 the half deck hangs
    for f0 in [608, 626, 642]: P(flick(r), fr(f0), 0.2)
    # S07 decks slide across, shuffle, home
    P(noise_burst(0.6, 600, 2500, r, 0.05, 0.4), fr(714), 0.16)
    for f0 in [750, 757, 768, 775]: P(flick(r), fr(f0), 0.28)
    P(noise_burst(0.35, 600, 2500, r, 0.05, 0.25), fr(785), 0.16)
    # S08
    for f0 in [822, 832]: P(flick(r), fr(f0), 0.28)
    P(noise_burst(0.12, 800, 4000, r, 0.01, 0.06), fr(842), 0.2); P(noise_burst(0.6, 1800, 6000, r, 0.1, 0.4), fr(864), 0.2)
    # S09 the stamp
    W(fr(940), 0.2, 0.25); P(S(thud(85, 0.4, r, 0.9), thud(200, 0.12, r, 0.5)), fr(945), 0.6)
    # S10 the card goes up
    P(click(r), fr(1008), 0.3); W(fr(1032), 0.2, 0.35)
    # S11 the trophy, the crowd
    P(chime([m2f(84), m2f(88), m2f(91), m2f(96)], r, 0.05), fr(1079), 0.18); P(crowd(2.2, r, True), fr(1080), 0.3)
    # S12 the phone is laid down
    W(fr(1300), 0.14, 0.4); P(S(thud(150, 0.15, r, 0.6), click(r)), fr(1312), 0.4)
    # S13 cameras drop
    for f0 in [1378, 1422, 1435, 1445, 1453, 1460, 1470]: W(fr(f0 + 3), 0.16, 0.25); P(S(clink(r, 1400, 0.2), thud(160, 0.1, r, 0.4)), fr(f0 + 7), 0.3)
    for f0 in range(1356, 1470, 17): P(flick(r), fr(f0), 0.12)
    # S14 the whole hall shuffling
    murmur(1487, 1640, 0.1)
    for f0 in range(1490, 1640, 5): P(flick(r), fr(f0) + 0.05 * r.random(), 0.1, 1.2 * (r.random() - 0.5))
    P(noise_burst(0.6, 1800, 6000, r, 0.1, 0.4), fr(1634), 0.22)
    return out

def memes():
    out = np.zeros((2, N))
    for name, f0, g, secs in [("Boxing Bell.mp3", 42, 0.28, 1.0), ("Discord Notification.mp3", 260, 0.25, 0.8), ("Discord Notification.mp3", 296, 0.25, 0.8), ("Suspicious Sound.mp3", 447, 0.26, 1.5),
                              ("Instagram Thud.mp3", 574, 0.32, None), ("Huh5544.mp3", 650, 0.45, None), ("Buzzer.mp3", 1040, 0.24, 0.8), ("Kids Cheering.mp3", 1080, 0.2, 2.0),
                              ("Camera_shutter.mp3", 1444, 0.25, None), ("Camera_shutter.mp3", 1474, 0.25, None), ("Realization Sound.mp3", 1666, 0.35, None)]:
        place(out, pan(meme(name, secs), 0.0), fr(f0), g)
    return out

# ================================================================ mix
def main(voice_path, out_path):
    v, sr = read_wav(voice_path); assert sr == SR
    v = st(v)[:, :N]; v = np.pad(v, ((0, 0), (0, N - v.shape[1])))
    mus, fx = score(), sfx(); mm = memes()
    hop = SR // 100
    def env_duck(sig, db):
        m = sig.mean(0); nb = len(m) // hop
        e = np.sqrt((m[: nb * hop].reshape(nb, hop) ** 2).mean(1)); on = np.clip((20 * np.log10(e + 1e-6) + 40) / 10, 0, 1)
        g = np.zeros_like(on); a, rl = 1 - np.exp(-1 / 4.0), 1 - np.exp(-1 / 30.0)
        for i in range(1, len(on)): g[i] = g[i - 1] + (a if on[i] > g[i - 1] else rl) * (on[i] - g[i - 1])
        return dbg(db * np.interp(np.arange(len(m)) / hop, np.arange(nb), g))
    vl = integrated(v)
    mus = mus * dbg((vl - 15) - integrated(mus))
    fx = fx * dbg((vl - 10) - integrated(fx))
    duck = env_duck(v, -7)                               # music dips under speech
    mix = v + mus * duck[None, :] + fx + mm * env_duck(v, -3)[None, :]
    mix = mix * dbg(-14 - integrated(mix))
    if true_peak(mix) > -1.0: lim = dbg(-1.0); mix = np.tanh(mix / lim) * lim
    write_wav(out_path, mix, 16)
    for nm, x in [("music", mus), ("sfx", fx)]: write_wav(out_path.replace(".wav", f"_{nm}.wav"), x, 16)
    print("mix", out_path, "LUFS", round(integrated(mix), 2), "TP", round(true_peak(mix), 2), "len", mix.shape[1] / SR)

if __name__ == "__main__":
    main(sys.argv[1], sys.argv[2])
