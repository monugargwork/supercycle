# Sound for the Troyes reel (Maxime's collection at Ivoire Troyes): an original synthesized underscore (a bright accordion-like
# pluck waltz feel in C for the saleroom and the street, an accelerating pluck run for the 94 hammer strikes, a tense pizzicato for
# the bidding duel, calm vibes for the "you see" and the cake, a warm resolving pad for the record and a music box for the 1999
# flashback), SFX on the picture's event frames (mirrors src/videos/troyes/story.ts and plan.json), and a few of the user's meme
# sounds where the sound is the joke: ka-ching on 85 000, the bonk on the 11 904 hammer, huh on the beret man, suspicious on
# "Khoan", wow on the Dracaufeu, the camera shutter on the poster, the realization sting at the end.
# Music ducked under speech, -14 LUFS, TP < -1.
# Output: public/troyes/mix.wav (48 kHz stereo, exact length) + stems.   python3 troyes_audio.py ../public/troyes/voice.wav ../public/troyes/mix.wav
import os, subprocess, sys
import numpy as np
from dsp import (SR, TAU, ns, tt, rng, lp, hp, bp, colored, fades, place, pan, widen, make_ir, convolve_st, integrated,
                 true_peak, dbg, read_wav, write_wav, phase, st)
from instruments import m2f, pluck, vibes, glock, musicbox, snare, brush, cymbal, timpani, pad, triangle, brass
from sfx_gen import whoosh, clink, rattle, wood_crack, creak, stroll_step, push_thump, bird_chirps, breeze

FPS = 30
TOTAL = 2010
DUR = TOTAL / FPS
fr = lambda f: f / FPS
R = rng(7)
N = ns(DUR)
MEMES = os.path.join(os.path.dirname(__file__), "..", "public", "troyes", "memes")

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
    plucks(fr(0), fr(560), 0.38, 0, C)                                          # S01-S03 the box, the street, Maxime
    box(fr(29), [84, 88, 91], 0.07, 0.25); box(fr(221), [79, 84, 88, 91], 0.08, 0.25)
    plucks(fr(560), fr(760), 0.4, 2, C, accel=0.45); drums(fr(565), fr(640), 0.2, B / 3)   # S04 the 94 strikes
    box(fr(746), [84, 88, 91, 96], 0.07, 0.3)
    padrun(fr(760), fr(990), 0.3, 900, 0, C); box(fr(779), [88, 91, 96, 100], 0.09, 0.28)  # S05 the star lot
    plucks(fr(990), fr(1080), 0.42, 0, Am, accel=0.35)                          # S06 the duel
    padrun(fr(1080), fr(1235), 0.22, 400, -12, Am)                              # S07-S08 the doubter, "Khoan": held low
    t = fr(1235); k = 0                                                         # S09 the calm "you see": vibes
    while t < fr(1340):
        place(mus, pan(vibes(m2f([72, 76, 79, 76, 74, 77, 81, 77][k % 8]), 0.45, r, 1.6), 0.2 * np.sin(k)), t, 0.34); t += B; k += 1
    plucks(fr(1340), fr(1452), 0.38, 0, Am, beat=B * 0.8)                       # S10 the duel again: tense
    plucks(fr(1452), fr(1610), 0.36, 5, C, beat=B * 0.9)                        # S11 the cake: playful
    padrun(fr(1610), fr(1785), 0.36, 1200, 0, C)                                # S12 the record: warm
    box(fr(1790), [72, 76, 79, 84, 79, 76, 72, 79, 84, 88, 84, 79], 0.32, 0.3)   # S13 the 1999 flashback: music box
    padrun(fr(1785), fr(2010), 0.3, 900, 0, C)
    box(fr(1970), [72, 76, 79, 84], 0.12, 0.35)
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
    # S01 the box thumps down; the gavel; twelve tag flips rising
    P(thud(80, 0.35, r, 0.6), fr(29), 0.4); bang(96, 0.5)
    for i in range(12): P(S(click(r), glock(m2f(84 + i), 0.12, r, 0.6) * 0.4), fr(round(127 + 4.6 * i) + 2), 0.18, -0.3 + 0.05 * i)
    # S02 out of the window, the street
    W(fr(195), 0.3, 0.6); street(190, 334); P(glock(m2f(96), 0.3, r, 1.0), fr(260), 0.08); W(fr(336), 0.3, 0.6)
    # S03 card flicks, the slap
    P(noise_burst(0.15, 1500, 6000, r, 0.005, 0.05), fr(447), 0.2); P(noise_burst(0.15, 1500, 6000, r, 0.005, 0.05), fr(472), 0.2)
    P(S(noise_burst(0.12, 400, 4000, r, 0.002, 0.05), thud(200, 0.12, r, 0.6)), fr(540), 0.4)
    # S04 the gavel rhythm, paddles
    g, f, gs = 12, 565.0, []
    while f <= 640: gs.append(round(f)); f += g; g = max(3, g * 0.8)
    for f0 in gs: bang(f0, 0.3)
    murmur(612, 700, 0.1); bang(746, 0.5)
    # S05 the card clicks onto the easel, the spotlight
    steps(760, 772, 6, 0.15); P(click(r), fr(779), 0.3); P(chime([m2f(91), m2f(96)], r, 0.05), fr(779), 0.15); P(noise_burst(0.3, 1200, 5000, r, 0.01, 0.2), fr(926), 0.12)
    # S06 paddle swishes, the hammer
    for f0 in [1000, 1012, 1024, 1036, 1046, 1055, 1062]: W(fr(f0), 0.12, 0.25)
    murmur(990, 1069, 0.08); bang(1069, 0.55); P(crowd(1.0, r), fr(1070), 0.16)
    # S09 the loupe, the doors
    P(clink(r, 3000, 0.2), fr(1242), 0.15); P(creak(0.6, r) if False else noise_burst(0.5, 200, 1200, r, 0.05, 0.3), fr(1320), 0.15); P(thud(70, 0.3, r, 0.4), fr(1334), 0.3)
    # S10 paddle swishes, sweat
    for f0 in [1369, 1391, 1409, 1429]: W(fr(f0), 0.14, 0.25)
    # S11 plate scrapes, coin chinks as the flag climbs
    for f0 in [1490, 1530, 1566]: P(noise_burst(0.25, 600, 3000, r, 0.02, 0.15), fr(f0 - 6), 0.15); P(clink(r, 2200, 0.25), fr(f0 + 2), 0.18)
    # S12 the street, the pins
    street(1610, 1785, 0.1)
    for k in range(4): P(click(r), fr(1650) + 0.06 * k, 0.25)
    # S13 the card slides in, the lid
    P(noise_burst(0.3, 1500, 6000, r, 0.02, 0.15), fr(1850), 0.15); P(thud(220, 0.12, r, 0.3), fr(1918), 0.3)
    # S14 the envelope, the lid
    P(noise_burst(0.2, 800, 4000, r, 0.01, 0.1), fr(1958), 0.15); P(thud(220, 0.12, r, 0.3), fr(1968), 0.3)
    return out

def memes():
    out = np.zeros((2, N))
    for name, f0, g, secs in [("Kaching Sound FX.mp3", 744, 0.3, None), ("Wowwwwwwwwwwwwwwwww.mp3", 830, 0.2, 1.4), ("Doge Bonk.mp3", 1067, 0.32, None),
                              ("Huh5544.mp3", 1084, 0.45, None), ("Suspicious Sound.mp3", 1160, 0.28, 1.6), ("Camera_shutter.mp3", 1660, 0.35, None),
                              ("Realization Sound.mp3", 1974, 0.35, None)]:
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
