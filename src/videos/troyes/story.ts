// Timeline of the Troyes reel (Maxime's collection at Ivoire Troyes), timed to the Vietnamese voice (public/troyes/words.json, 66.6 s).
// Everything a camera needs (keys, glides, pushes, kicks, dissolves) is read from plan.json, the direction's source of truth
// (videos/french-auction-troyes/plan.json, written by mkplan.py): numbers are never retyped here.
// Sets: STREET (bus stop, cafe, cinema, plaza and the listings board, one set), ROOM (her creator room), MARKET (the resale shop), DOCK.
import plan from "../../../videos/french-auction-troyes/plan.json";
export const FPS = 30;
export const TOTAL = plan.frames;
export type V3 = [number, number, number];
export const clamp01 = (x: number) => Math.max(0, Math.min(1, x));
export const smooth = (x: number) => { const u = clamp01(x); return u * u * (3 - 2 * u); };
export const easeOut = (u: number) => 1 - (1 - clamp01(u)) ** 3;
export const glide = (u: number) => { const x = clamp01(u); return x * x * x * (x * (6 * x - 15) + 10); };
export const pop = (f: number, f0: number, n = 8) => {
  const u = (f - f0) / n;
  if (u <= 0) return 0;
  if (u >= 2) return 1;
  return u < 1 ? 1.15 * Math.sin((u * Math.PI) / 2) : 1 + 0.15 * Math.cos(((u - 1) * Math.PI) / 2);
};
export const at = (o: V3, x: number, y: number, z: number): V3 => [o[0] + x, o[1] + y, o[2] + z];
type SetName = keyof typeof plan.sets;
export const ORIGIN = Object.fromEntries(Object.entries(plan.sets).map(([k, s]) => [k, s.origin as V3])) as Record<SetName, V3>;
export const SRo = ORIGIN.saleroom, KTo = ORIGIN.kitchen, BRo = ORIGIN.bedroom;
/** a mark from the plan: the character's feet in the world */
export const mark = (set: SetName, who: string, y = 0): V3 => { const m = (plan.sets[set].marks as Record<string, number[]>)[who]; return at(ORIGIN[set], m[0], y, m[1]); };
/** an object's centre from the plan, in the world */
export const obj = (set: SetName, id: string): { p: V3; s: V3 } => { const o = plan.sets[set].objects.find((x) => x.id === id)!; return { p: at(ORIGIN[set], o.pos[0], o.pos[1], o.pos[2]), s: o.size as V3 }; };


// ---------------- beats (frames; the plan's scene cards give the same numbers in words) ----------------
export const SR = plan.saleroom, STP = plan.street, KT = plan.kitchen, BR = plan.bedroom;
export const THUMP1 = 29, GAVEL1 = 96, TAGS1 = Array.from({ length: 12 }, (_, i) => Math.round(127 + 4.6 * i));          // S01
export const TORT3 = [430, 447], SERRA3 = [455, 472], SLAP3 = [520, 540];                                             // S03
export const GAVELS4 = (() => { const a: number[] = []; let f = 565, g = 12; while (f <= 640) { a.push(Math.round(f)); f += g; g = Math.max(3, g * 0.8); } return a; })();
export const TOTAL4 = [691, 746];                                                                                     // S04
export const WALK5 = [760, 772], SET5 = [772, 779], SPOT5 = 779, EST5 = 926;                                          // S05 the Dracaufeu
export const BIDS6 = [1000, 1012, 1024, 1036, 1046, 1055, 1062], HAMMER6 = 1069;                                      // S06
export const SHEET7 = [1080, 1095], GAPE7 = 1106;                                                                     // S07
export const CAT8 = 1159;                                                                                             // S08
export const LOUPE9 = [1240, 1290], SHRUG9 = [1296, 1312], DOORS9 = [1320, 1334];                                     // S09
export const BIDS10 = [1369, 1391, 1409, 1429], SWEAT10 = 1436;                                                       // S10
export const TUGS11 = [1490, 1530, 1566];                                                                             // S11
export const PIN12 = [1625, 1650], PROUD12 = 1658;                                                                    // S12
export const HOLD13 = [1800, 1835], SLIDE13 = [1840, 1862], PAT13 = 1897, LID13 = [1905, 1918];                       // S13
export const ENV14 = [1945, 1960], LID14 = [1960, 1968], WINK14 = 1975;                                               // S14
const k01 = (f: number, a: number, b: number) => clamp01((f - a) / (b - a));
/** both price boards draw this: the small top line, the big line, and a red ADJUGE lamp */
export type Board = { top: string; main: string; sold: boolean };
const eur = (v: number) => Math.round(v).toLocaleString("fr-FR").replace(/ | /g, " ") + " EUR";
const climb = (f: number, a: number, b: number, v0: number, v1: number, steps = 14) => { const u = k01(f, a, b); const s = Math.floor(u * steps) / steps; return u >= 1 ? v1 : Math.round((v0 + (v1 - v0) * s) / 100) * 100; };
export const boardAt = (id: number, f: number): Board => {
  if (id <= 3) return { top: "LOT 1 / 94", main: "", sold: false };
  if (id === 4) {
    if (f < TOTAL4[0]) { const n = GAVELS4.filter((g) => g <= f).length, lot = Math.min(94, Math.round(1 + (93 * n) / GAVELS4.length)); return { top: `LOT ${f >= 598 ? 94 : lot} / 94`, main: f >= 598 ? "94 / 94 VENDUS" : "", sold: f >= 598 }; }
    return { top: "94 / 94 VENDUS", main: "TOTAL " + eur(climb(f, TOTAL4[0], TOTAL4[1], 0, 85000, 18)), sold: f >= TOTAL4[1] };
  }
  if (id === 5) return { top: "LOT 37 · DRACAUFEU", main: f >= EST5 ? "ESTIM. 2 500 - 3 000 EUR" : "", sold: false };
  if (id === 6) return { top: f >= HAMMER6 ? "ADJUGE" : "LOT 37 · DRACAUFEU", main: eur(climb(f, 995, 1064, 3000, 11904, 7)), sold: f >= HAMMER6 };
  if (id === 7 || id === 8) return { top: "ADJUGE", main: eur(11904), sold: true };
  if (id === 9) return { top: "", main: "", sold: false };
  if (id === 10) return { top: "LOT 37 · DRACAUFEU", main: eur(climb(f, 1343, 1443, 3000, 11904, 8)), sold: false };
  return { top: "94 / 94 VENDUS", main: "TOTAL 85 000 EUR", sold: true };
};
/** lot tag i: 0 = white LOT side up, PI = flipped forward to red VENDU */
export const tagFlip = (id: number, f: number, i: number) => {
  if (SHOTS[id - 1].place !== "saleroom") return 0;
  if (id === 9) return 0;
  if (id > 1) return Math.PI;
  const f0 = TAGS1[i]; if (f < f0) return 0; const u = (f - f0) / 6; return u >= 1 ? Math.PI + 0.06 * Math.sin(Math.min(1, (u - 1) * 0.8) * Math.PI) * (1 - Math.min(1, u - 1)) : Math.PI * smooth(u);
};
/** the shoebox in the saleroom: its centre lift above the table (S01 coming down) and the lid state */
export const boxLift = (id: number, f: number) => (id === 1 ? (f < THUMP1 ? 0.42 * (1 - smooth(f / THUMP1)) : hop(f, THUMP1, 0.16) * 0.06) : 0);
/** the saleroom box lid: 1 = on, 0 = off (beside the box). S01 on (lid hop), S03 off (he takes cards), S14 off until LID14 */
export const lidOn = (id: number, f: number) => (id <= 2 ? 1 : id === 14 ? smooth(k01(f, LID14[0], LID14[1])) : 0);
export const lidHop = (id: number, f: number) => (id === 1 && f >= THUMP1 ? hop(f, THUMP1, 0.22) * 0.25 : 0);
/** bedroom box lid 1 = on */
export const kidLidOn = (id: number, f: number) => (id === 13 ? smooth(k01(f, LID13[0], LID13[1])) : 0);
/** the door leaves' swing (radians), S09 on */
export const doorSwing = (id: number, f: number) => { if (id < 9) return 0; if (id > 9) return 1.4; const u = k01(f, DOORS9[0], DOORS9[1]); return 1.4 * smooth(u) + (u >= 1 ? 0.05 * Math.sin(Math.min(1, (f - DOORS9[1]) / 8) * Math.PI) : 0); };
/** the easel card: on the easel from SPOT5 on (S05), before that in the porter's hands */
export const cardOnEasel = (id: number, f: number) => SHOTS[id - 1].place === "saleroom" && (id > 5 || (id === 5 && f >= SET5[1]) || id === 9);
export const spotOn = (id: number, f: number) => (id === 5 ? k01(f, SPOT5, SPOT5 + 3) : id === 9 ? 0 : id > 5 && SHOTS[id - 1].place === "saleroom" ? 1 : 0);
/** the crowd stands behind the rail in S04-S08 and S10 */
export const crowdIn = (id: number) => [4, 5, 6, 7, 8, 10].includes(id);
/** S11: the plate's slide along x (kitchen-local) and the flag's price */
export const plateX = (id: number, f: number) => {
  if (id !== 11) return 0;
  const tg = [-0.1, 0.1, -0.1]; let x = 0;
  TUGS11.forEach((t, i) => { x += (tg[i] - x) * smooth(k01(f, t - 6, t + 2)); });
  return x;
};
export const flagPrice = (id: number, f: number) => (id !== 11 ? 1 : f >= TUGS11[2] + 2 ? 10 : f >= TUGS11[1] + 2 ? 5 : f >= TUGS11[0] + 2 ? 2 : 1);
/** S12: the poster on the notice board (from PIN12[1] on) */
export const posterUp = (id: number, f: number) => id === 12 && f >= PIN12[1];
/** S13: the Dracaufeu in the binder pocket from SLIDE13[1] */
export const inBinder = (id: number, f: number) => id === 13 && f >= SLIDE13[1];
export const hop = (f: number, f0: number, v0: number) => {
  let t = (f - f0) / FPS, v = v0;
  if (t < 0) return 0;
  for (let i = 0; i < 3; i++) { const T = (2 * v) / 9.8; if (t < T) return v * t - 4.9 * t * t; t -= T; v *= 0.35; }
  return 0;
};

export const lightAt = (_id: number, _f: number): { k: number; sat: number } => ({ k: 1, sat: 1 }); // quality bar: no dims

export type Light = "day" | "golden";
export type Place = SetName;
export type ShotDef = { id: number; a: number; b: number; light: Light; place: Place; sunAz?: number; sunEl?: number };
export const SHOTS: ShotDef[] = plan.scenes.map((s, i) => ({ id: i + 1, a: s.f[0], b: s.f[1], light: s.light as Light, place: s.set as Place,
  sunAz: (plan.sets[s.set as SetName].sun as number[])[0], sunEl: (plan.sets[s.set as SetName].sun as number[])[1] }));
/** sets built and shown per place */
export const SHOWN: Record<string, string[]> = { saleroom: ["saleroom", "street"], street: ["saleroom", "street"], kitchen: ["kitchen"], bedroom: ["bedroom"] };
/** dissolves between scenes (the plan's In): time jumps dissolve, the screen-to-card match is a through-object dissolve */
export const XFADE: Record<number, number> = Object.fromEntries(plan.scenes.map((s, i) => [i + 1, (s.in as { n?: number }).n ?? 0]).filter(([, n]) => n > 0));
export const FLASH_AT = -100;
export const shotAt = (f: number) => SHOTS.find((s) => f >= s.a && f < s.b) ?? SHOTS[SHOTS.length - 1];
export const layersAt = (f: number): { id: number; alpha: number }[] => {
  for (const s of SHOTS) {
    const x = XFADE[s.id];
    if (x && f >= s.a - x / 2 && f < s.a + x / 2) return [{ id: s.id - 1, alpha: 1 }, { id: s.id, alpha: (f - (s.a - x / 2) + 1) / (x + 1) }];
  }
  return [{ id: shotAt(f).id, alpha: 1 }];
};

// ---------------- camera (same runner as the plan check: scripts/plan_lib.py) ----------------
export type Cam = { pos: V3; look: V3; fov: number; roll: number };
type PKey = { f: number; pos: number[]; look: number[]; fov: number; roll?: number; push?: number; punch?: number[]; glide?: number; cut?: boolean; blur?: number; focus?: number[] };
const mixC = (a: Cam, b: Cam, k: number): Cam => ({
  pos: a.pos.map((v, i) => v + (b.pos[i] - v) * k) as V3, look: a.look.map((v, i) => v + (b.look[i] - v) * k) as V3,
  fov: a.fov + (b.fov - a.fov) * k, roll: a.roll + (b.roll - a.roll) * k,
});
const pushK = (f: number, f0: number, rate: number, punch = 0, n = 30) => {
  const x = Math.max(0, f - f0);
  let s = rate * x;
  if (punch > rate) for (let i = 0; i < Math.min(x, n); i++) s += (punch - rate) * Math.max(0, Math.min(1, (i + 0.5) / 8, (n - i - 0.5) / 8));
  return Math.exp(-s);
};
const keyCam = (o: V3, k: PKey, f: number): Cam => {
  const kk = pushK(f, k.f, k.push ?? 0, k.punch?.[0] ?? 0, k.punch?.[1] ?? 30), L = at(o, k.look[0], k.look[1], k.look[2]), P = at(o, k.pos[0], k.pos[1], k.pos[2]);
  return { pos: [L[0] + (P[0] - L[0]) * kk, L[1] + (P[1] - L[1]) * kk, L[2] + (P[2] - L[2]) * kk], look: L, fov: k.fov, roll: k.roll ?? 0 };
};
const run = (id: number, f: number): Cam => {
  const sc = plan.scenes[id - 1], o = ORIGIN[sc.set as SetName], keys = sc.cams as PKey[];
  let cur = keyCam(o, keys[0], f);
  // a scene that comes in by a glide, tilt or hold starts from where the previous scene's camera ended
  const inT = (sc.in as { type?: string }).type ?? "";
  if (id > 1 && keys[0].glide && ["glide", "tilt", "hold"].includes(inT) && f < keys[0].f + keys[0].glide) cur = mixC(run(id - 1, sc.f[0] - 1), cur, glide((f - keys[0].f) / keys[0].glide));
  for (let i = 1; i < keys.length; i++) {
    const k = keys[i];
    if (f < k.f) break;
    cur = k.cut ? keyCam(o, k, f) : mixC(cur, keyCam(o, k, f), glide((f - k.f) / (k.glide ?? 24)));
  }
  return cur;
};
export const KICKS: [number, number][] = plan.scenes.flatMap((s) => s.kicks as [number, number][]);
const kickAt = (f: number) => {
  let a = 0;
  for (const [f0, g] of KICKS) { const n = f - f0; if (n >= 0 && n < 7) a += g * (n % 2 ? -1 : 1) * (1 - n / 7) ** 1.5; }
  return a;
};
export const camAt = (id: number, f: number): Cam => {
  const c = run(id, f), a = kickAt(f);
  if (!a) return c;
  const d: V3 = [c.look[0] - c.pos[0], c.look[1] - c.pos[1], c.look[2] - c.pos[2]];
  const L = Math.hypot(...d), h = Math.hypot(d[0], d[2]) || 1;
  const m = (3 / 640) * Math.tan((c.fov * Math.PI) / 360) * L * a;
  return { ...c, look: [c.look[0] - (d[2] / h) * m, c.look[1] + 0.6 * m, c.look[2] + (d[0] / h) * m], roll: c.roll + a * 0.004 };
};

// ---------------- lens: every camera key carries its blur and focus ----------------
type DofKey = { f: number; dur: number; cInf: number; focus: V3 };
const DOF: DofKey[] = plan.scenes.flatMap((s) => (s.cams as PKey[]).map((k, i) => {
  const o = ORIGIN[s.set as SetName], p = k.focus ?? k.look;
  return { f: k.f, dur: i === 0 || k.cut ? 0 : k.glide ?? 24, cInf: k.blur ?? 0, focus: at(o, p[0], p[1], p[2]) };
}));
export const dofAt = (f: number) => {
  let i = 0; while (i + 1 < DOF.length && f >= DOF[i + 1].f) i++;
  const d = DOF[i], p = DOF[Math.max(0, i - 1)], k = d.dur ? glide((f - d.f) / d.dur) : 1;
  return { cInf: p.cInf + (d.cInf - p.cInf) * k, focus: (() => [p.focus[0] + (d.focus[0] - p.focus[0]) * k, p.focus[1] + (d.focus[1] - p.focus[1]) * k, p.focus[2] + (d.focus[2] - p.focus[2]) * k] as V3) };
};
export const TITLES = plan.titles as { f: number; out: number; text: string; style: number; from: string }[];
/** the shoebox lids (set-local centre): `on` 0..1 blends from lying beside the box to sitting on it, with an arc */
export const lidPose = (kid: boolean, on: number, lift = 0): V3 => {
  const [bw, bh] = SR.box_size, B = kid ? BR.box : SR.box, T = kid ? BR.top : SR.table_top;
  const offP: V3 = kid ? [B[0], T + 0.018, B[1] + 0.17] : [B[0] + 0.4, T + 0.018, B[1]], onP: V3 = [B[0], T + bh + 0.018 + lift, B[1]];
  const u = smooth(on), arc = 0.12 * Math.sin(Math.PI * u);
  void bw; return [offP[0] + (onP[0] - offP[0]) * u, offP[1] + (onP[1] - offP[1]) * u + arc, offP[2] + (onP[2] - offP[2]) * u];
};
