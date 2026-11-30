// The Pallas reel's cast and 2D effects as lit flat cards in the 3D sets (pool/actor/fx machinery from the bridge short).
// stage(id, f, cam) returns everything with a face or an effect for shot `id` at frame f: a pure function of f.
import * as THREE from "three";
import { Pen, bodyFront, bodySide, frontPts, fxBurst, fxPuff, fxSplash, fxShadow, fxContact, fxRing, Outfit, FrontOpts, SideOpts, SKIN, Expr } from "../../engine/toon";
import * as art from "./art";
import {
  FPS, SHOTS, V3, at, HLo, PZo, SHo, clamp01, smooth, easeOut, HL, PZ, SH, CW, CH, DT, overhand, hop,
  SLAM1, UP3, POV3, POV5, SLIDE5, FLAT5, DRAW5, LOOK5, SLAP5, FREEZE6, CROSS7, SH7, HOME7, SH8, TIP8, SLIDE8, DROP8, STAMP9, PAUSE10, CARD10, DQ10, LIFT11, LOWER11, LOOK11, PHONE12, CAMS13, SWEAT13, SLIDE14, LENS14, WINK14,
} from "./story";
import { burstAt, NBURST } from "./physics";
import * as art2 from "./art2";
import { LOOKS } from "./looks";
import { NOINK } from "../../engine/ink";
import { cardShade, blobMaterial, CARD_K } from "../../engine/cardshade";

// ---------------- canvas pool ----------------
type Entry = { cv: HTMLCanvasElement; tex: THREE.CanvasTexture; w: number; h: number };
export type Req = { key: string; w: number; h: number; k: number; draw: (p: Pen) => void; tex?: THREE.CanvasTexture };
const makeEntry = (w: number, h: number): Entry => {
  const cv = document.createElement("canvas");
  cv.width = w; cv.height = h;
  const tex = new THREE.CanvasTexture(cv);
  tex.colorSpace = THREE.SRGBColorSpace; tex.anisotropy = 8;
  return { cv, tex, w, h };
};
export class Pool {
  private live = new Map<string, Entry>();
  private free: Entry[] = [];
  private reqs: Req[] = [];
  req(key: string, w: number, h: number, k: number, draw: (p: Pen) => void) {
    const r: Req = { key: `${w}x${h}|${key}`, w, h, k, draw };
    this.reqs.push(r);
    return r;
  }
  flush() {
    const want = new Map<string, Req[]>();
    for (const r of this.reqs) { const l = want.get(r.key); if (l) l.push(r); else want.set(r.key, [r]); }
    for (const [key, e] of this.live) if (!want.has(key)) { this.live.delete(key); this.free.push(e); }
    for (const [key, rs] of want) {
      let e = this.live.get(key);
      if (!e) {
        const r = rs[0], i = this.free.findIndex((x) => x.w === r.w && x.h === r.h);
        e = i >= 0 ? this.free.splice(i, 1)[0] : makeEntry(r.w, r.h);
        const g = e.cv.getContext("2d")!;
        g.setTransform(1, 0, 0, 1, 0, 0); g.clearRect(0, 0, e.w, e.h); g.setTransform(r.k, 0, 0, r.k, 0, 0);
        r.draw(new Pen(g));
        e.tex.needsUpdate = true;
        this.live.set(key, e);
      }
      for (const r of rs) r.tex = e.tex;
    }
    this.reqs = [];
  }
}

// ---------------- meshes ----------------
const blank = (() => { const c = document.createElement("canvas"); c.width = c.height = 2; return new THREE.CanvasTexture(c); })();
export const SU = 0.00216; // metres per design unit (1000 units = 2.16 m)
const BODY = (() => { const g = new THREE.PlaneGeometry(600 * SU, 1000 * SU); g.translate(0, (975 - 500) * SU, 0); return g; })();
const CARD = new THREE.PlaneGeometry(1, 1);
export class Actor {
  mesh: THREE.Mesh; mat: THREE.MeshLambertMaterial; dmat: THREE.MeshDepthMaterial; r: Req | null = null;
  constructor(parent: THREE.Object3D) {
    this.mat = cardShade(new THREE.MeshLambertMaterial({ map: blank, alphaTest: 0.5, side: THREE.DoubleSide }));
    this.dmat = new THREE.MeshDepthMaterial({ depthPacking: THREE.RGBADepthPacking, map: blank, alphaTest: 0.5, side: THREE.DoubleSide });
    this.mesh = new THREE.Mesh(BODY, this.mat);
    this.mesh.customDepthMaterial = this.dmat;
    this.mesh.onBeforeRender = (r) => { const rt = r.getRenderTarget(); CARD_K.uPx.value = (rt ? rt.height : r.domElement.height) / 1920; };
    this.mesh.castShadow = false; this.mesh.receiveShadow = true; this.mesh.visible = false;
    this.mesh.rotation.order = "YXZ"; this.mesh.renderOrder = 1; this.mesh.layers.set(NOINK);
    parent.add(this.mesh);
  }
  bind() { const t = this.r?.tex; if (t) { this.mat.map = t; this.dmat.map = t; } }
}
export class Fx {
  mesh: THREE.Mesh; mat: THREE.MeshBasicMaterial; soft: THREE.MeshBasicMaterial; blob: THREE.MeshBasicMaterial; r: Req | null = null;
  constructor(parent: THREE.Object3D) {
    this.mat = new THREE.MeshBasicMaterial({ map: blank, alphaTest: 0.5, side: THREE.DoubleSide });
    this.soft = new THREE.MeshBasicMaterial({ map: blank, transparent: true, depthWrite: false, side: THREE.DoubleSide });
    this.blob = blobMaterial(blank);
    this.mesh = new THREE.Mesh(CARD, this.mat);
    this.mesh.visible = false; this.mesh.layers.set(NOINK);
    parent.add(this.mesh);
  }
  use(soft: boolean) { this.mesh.material = soft ? this.soft : this.mat; }
  bind() {
    const t = this.r?.tex;
    if (!t) return;
    if (this.r!.key.includes("|blob|")) {
      if (t.generateMipmaps) { t.generateMipmaps = false; t.minFilter = THREE.LinearFilter; t.needsUpdate = true; }
      this.blob.map = t; this.mesh.material = this.blob; this.mesh.renderOrder = 0.5;
    } else { this.mat.map = t; this.soft.map = t; this.mesh.renderOrder = 2; }
  }
}

// ---------------- placements ----------------
export type Place = { key: string; draw: (p: Pen) => void; x: number; y: number; z: number; scale?: number; mirror?: boolean; yaw?: number; size?: [number, number, number] };
/** effect card: billboard by default; flat = lying on the ground (rot about the normal); face = fixed vertical card with that yaw */
export type FxPlace = { key: string; cw: number; ch: number; draw: (p: Pen) => void; x: number; y: number; z: number; w: number; h: number;
  flat?: boolean; rot?: number; soft?: boolean; face?: number; tilt?: number;
  /** ribbon between two world points, turned about its own axis to face the camera (true 3D, so perspective is right) */
  axis?: [V3, V3] };
export type CamInfo = { pos: THREE.Vector3; right: THREE.Vector3; fwd: THREE.Vector3; up: THREE.Vector3; sun: THREE.Vector3 };
/** moving set pieces the cast drives: the attendant's cushion, the block of 100 cards, the loupe
 */
export type PropK = { p: number[]; ry?: number; rx?: number; rz?: number; q?: [number, number, number, number]; vis?: boolean };
/** props: set-LOCAL positions of the moving set pieces (hero box, crown, chair, yacht, diamond, watch, kitchen box, bottle, bowl) */
export type Stage = { places: Place[]; fx: FxPlace[]; props: Record<string, PropK> };

const hh = (i: number, s = 0) => { const v = Math.sin(i * 127.1 + s * 311.7) * 43758.5453; return v - Math.floor(v); };
const q = (v: number, n = 120) => Math.round(v * n) / n;
const tier = (d: number): [number, number, number] =>
  d < 3.2 ? [1800, 3000, 3.0] : d < 6.5 ? [1080, 1800, 1.8] : d < 16 ? [480, 800, 0.8] : [240, 400, 0.4];
let LNAME: "day" | "golden" = "day";
const light2D = (cam: CamInfo, mirror: boolean) => {
  const sx = cam.sun.dot(cam.right) * (mirror ? -1 : 1), sy = -cam.sun.y;
  return Math.round(Math.atan2(sy, sx) / (Math.PI / 4)) * (Math.PI / 4);
};
const LID = [0.5, 1, 1, 0.5];
const lidAt = (f: number, i: number, swaps: number[] = []) => {
  for (const fs of swaps) { const k = f - fs + 3; if (k >= 0 && k < 4) return LID[k]; }
  let s = Math.round(-60 * hh(i, 9));
  for (let n = 0; s <= f && n < 400; n++) {
    const k = f - s;
    if (k >= 0 && k < 4) return LID[k];
    s += Math.round(15 + 54 * hh(i * 31 + n, 13));
  }
  return 0;
};
const fkey = (o: object) => JSON.stringify(o, (_k, v) => (typeof v === "number" ? q(v) : v));

// ---------------- the cast ----------------
const C = LOOKS;
type Who = keyof typeof C;
const IDX = Object.fromEntries(Object.keys(C).map((k, i) => [k, i + 3])) as Record<Who, number>;

/** front-facing person at (x, y, z) */
const front = (out: Stage, cam: CamInfo, who: Who, x: number, y: number, z: number, fo: FrontOpts, f: number, swaps: number[] = [], mirror = false) => {
  const i = IDX[who], d = cam.pos.distanceTo(new THREE.Vector3(x, y + 1.2, z)), [w, h, k] = tier(d);
  const f2: FrontOpts = { blink: lidAt(f, i, swaps), ...fo, light: light2D(cam, mirror), seed: i + 1 };
  out.places.push({ key: `F|${who}|${fkey(f2)}`, x, y, z, mirror, size: [w, h, k], draw: (p) => bodyFront(p, C[who], f2) });
  blob(out, x, y, z);
};
/** side view walking/standing along world direction (dx, dz) */
const side = (out: Stage, cam: CamInfo, who: Who, x: number, y: number, z: number, dx: number, dz: number, so: SideOpts, f: number) => {
  const i = IDX[who], d = cam.pos.distanceTo(new THREE.Vector3(x, y + 1.2, z)), [w, h, k] = tier(d);
  const mirror = dx * cam.right.x + dz * cam.right.z < 0;
  const s2: SideOpts = { blink: lidAt(f, i), ...so, light: light2D(cam, mirror), seed: i + 1 };
  out.places.push({ key: `S|${who}|${fkey(s2)}`, x, y, z, mirror, size: [w, h, k], draw: (p) => bodySide(p, C[who], s2) });
  blob(out, x, y, z);
};
/** walking speed 1.6 m/s per stride unit at 2 steps/s */
const walkPhase = (f: number, rate = 1) => (((f / FPS) * rate) % 1 + 1) % 1;

const CONTACT: Record<"day" | "golden", [number, number, number]> = { day: [0.2, 0.21, 0.33], golden: [0.24, 0.2, 0.33] };
const TAIL: [number, number, number] = [0.42, 0.44, 0.62];
const toSrgb = (v: number) => { const c = clamp01(v); return c <= 0.0031308 ? 12.92 * c : 1.055 * c ** (1 / 2.4) - 0.055; };
const hexOf = (c: [number, number, number], k: number) => "#" + c.map((v) => Math.round(255 * toSrgb(1 - (1 - v) * k)).toString(16).padStart(2, "0")).join("");
let SUN = new THREE.Vector3(0.5, 0.75, -0.4);
const blob = (out: Stage, x: number, y: number, z: number, sc = 1) => {
  const hl = Math.hypot(SUN.x, SUN.z) || 1, ox = -SUN.x / hl, oz = -SUN.z / hl, rot = Math.atan2(-ox, -oz);
  if (LNAME === "day" && false) { // indoors: no long sun tails, only the contact shadow
    const el = Math.asin(Math.min(0.99, Math.max(0.1, SUN.y)));
    const len = Math.min(2.4, Math.max(0.5, 1.6 / Math.tan(el))) * sc, h = len + 0.55 * sc, c = 0.3 * h, tc = hexOf(TAIL, 1);
    out.fx.push({ key: `blob|shadow|${tc}`, cw: 128, ch: 256, draw: (p) => fxShadow(p, tc), x: x + ox * c, y: y + 0.018, z: z + oz * c, w: 0.72 * sc, h, flat: true, rot });
  }
  return; // quality bar: no shadows, not even contact blobs (feet stand exactly on the floor)
  const cc = hexOf(CONTACT[LNAME], 1);
  out.fx.push({ key: `blob|contact|${cc}`, cw: 128, ch: 128, draw: (p) => fxContact(p, cc), x: x + ox * 0.03, y: y + 0.022, z: z + oz * 0.03, w: 0.52 * sc, h: 0.4 * sc, flat: true, rot });
};

// ---------------- effect helpers ----------------
const burst = (out: Stage, f: number, f0: number, x: number, y: number, z: number, s = 1, n = 8, col = "#fff3b0") => {
  if (f < f0 || f >= f0 + n) return;
  const u = q((f - f0) / n, 30);
  out.fx.push({ key: `burst${u}${col}`, cw: 500, ch: 500, draw: (p) => fxBurst(p, u, col), x, y, z, w: s, h: s });
};
const sparkle = (out: Stage, f: number, f0: number, x: number, y: number, z: number, s = 0.6, n = 14) => {
  if (f < f0 || f >= f0 + n) return;
  const u = q((f - f0) / n, 30);
  out.fx.push({ key: `spk${u}`, cw: 400, ch: 400, draw: (p) => art.sparkle(p, u), x, y, z, w: s, h: s });
};
const card = (out: Stage, key: string, cw: number, ch: number, draw: (p: Pen) => void, x: number, y: number, z: number, w: number, h: number, extra: Partial<FxPlace> = {}) =>
  out.fx.push({ key, cw, ch, draw, x, y, z, w, h, ...extra });
const faceTo = (cam: CamInfo, x: number, z: number) => Math.atan2(cam.pos.x - x, cam.pos.z - z);
// ---- stick limbs in the 3D world: an arm that really reaches an object (the card's own arm is switched off with armOff) ----
/** world position of a front card's design-unit point (card standing at x, y, z, facing the camera) */
const cardWorld = (cam: CamInfo, x: number, y: number, z: number, [u, v]: [number, number]): V3 => {
  const yaw = Math.atan2(cam.pos.x - x, cam.pos.z - z), X = (u - 300) * SU, Y = (975 - v) * SU;
  return [x + X * Math.cos(yaw), y + Y, z - X * Math.sin(yaw)];
};
const v3 = (a: V3) => new THREE.Vector3(...a);
const lerp3 = (a: V3, b: V3, k: number): V3 => [a[0] + (b[0] - a[0]) * k, a[1] + (b[1] - a[1]) * k, a[2] + (b[2] - a[2]) * k];
const add3 = (a: V3, b: V3, k = 1): V3 => [a[0] + b[0] * k, a[1] + b[1] * k, a[2] + b[2] * k];
/** one straight limb segment A -> B as a camera-facing line card (plain line, round ends; optional ink knob at B: the hand) */
const seg3d = (out: Stage, cam: CamInfo, A: V3, B: V3, wM: number, col: string, knobM = 0) => {
  const E = cam.pos, Fw = cam.fwd, M = v3(lerp3(A, B, 0.5)), dM = M.clone().sub(E).dot(Fw);
  const onPlane = (P: V3) => { const d = v3(P).sub(E), t = dM / d.dot(Fw); return E.clone().add(d.multiplyScalar(t)); };
  const a = onPlane(A), b = onPlane(B), d = b.clone().sub(a), dx = d.dot(cam.right), dy = d.dot(cam.up), L = Math.hypot(dx, dy);
  const hM = Math.max(wM, knobM), W = L + hM, ch = 48, cw = Math.max(48, Math.min(2048, Math.round((W / hM) * ch)));
  const draw = (p: Pen) => {
    const r = ch / 2, lw = (wM / hM) * ch;
    p.stroke([[r, r], [cw - r, r]], lw, col);
    if (knobM) p.dot(cw - r, r, r * 0.98);
  };
  const mid = a.clone().add(b).multiplyScalar(0.5);
  card(out, `limb|${cw}|${col}|${knobM > 0}`, cw, ch, draw, mid.x, mid.y, mid.z, W, hM, { rot: Math.atan2(dy, dx) });
};
/** a stick arm of FIXED length from the card's shoulder to a world point (two equal bones, the elbow bends outward/down).
 *  A target out of reach is never stretched to: the arm points at it and falls short (staging must move the body closer). */
const armLen = (who: Who) => { const J = frontPts(C[who], { seed: IDX[who] + 1 }); return 0.95 * J.HH * SU; };
const shoulderAt = (cam: CamInfo, who: Who, at: V3, fo: FrontOpts, side: number) => { const J = frontPts(C[who], { ...fo, seed: IDX[who] + 1 }); return cardWorld(cam, at[0], at[1], at[2], J.shoulder(side)); };
const arm3d = (out: Stage, cam: CamInfo, who: Who, at: V3, fo: FrontOpts, side: -1 | 1, hand: V3, f = 0) => {
  const J = frontPts(C[who], { ...fo, seed: IDX[who] + 1 }), S = cardWorld(cam, at[0], at[1], at[2], J.shoulder(side)), L = armLen(who);
  const v = v3(hand).sub(v3(S)), d = v.length();
  let H = hand;
  if (d > L) { H = add3(S, [v.x, v.y, v.z], (L - 1e-3) / d); if (d > L + 0.02) console.warn(`[pallas] f${f} ${who} arm short by ${(d - L).toFixed(2)} m`); }
  const dd = Math.min(d, L - 1e-3), h = Math.sqrt(Math.max(0, (L / 2) ** 2 - (dd / 2) ** 2));
  const dir = v.clone().normalize(), bend = cam.right.clone().multiplyScalar(side).add(new THREE.Vector3(0, -0.6, 0));
  bend.addScaledVector(dir, -bend.dot(dir)); if (bend.lengthSq() < 1e-6) bend.set(0, -1, 0); bend.normalize();
  const m = lerp3(S, H, 0.5), El: V3 = [m[0] + bend.x * h, m[1] + bend.y * h, m[2] + bend.z * h];
  seg3d(out, cam, S, El, J.armW * SU, J.armCol); seg3d(out, cam, El, H, J.armW * SU, J.armCol, J.hand * 2 * SU);
  return H;
};
/** where the card's hand rests (arm hanging) and a hold point beside its belly, in the world */
const restHand = (cam: CamInfo, who: Who, at: V3, fo: FrontOpts, side: number): V3 => {
  const J = frontPts(C[who], { ...fo, seed: IDX[who] + 1 }), [sx, sy] = J.shoulder(side);
  return cardWorld(cam, at[0], at[1], at[2], [sx + side * 6 * J.u, sy + 0.9 * J.HH]);
};
const holdHand = (cam: CamInfo, who: Who, at: V3, fo: FrontOpts, side: number, toLens = 0.08): V3 => {
  const J = frontPts(C[who], { ...fo, seed: IDX[who] + 1 }), [sx, sy] = J.shoulder(side);
  const w = cardWorld(cam, at[0], at[1], at[2], [sx + side * 16 * J.u, sy + 0.62 * J.HH]);
  return [w[0] - cam.fwd.x * toLens, w[1], w[2] - cam.fwd.z * toLens];
};
/** a point in front of the card's chest (both hands meet here to carry something) */
const chestAt = (cam: CamInfo, who: Who, at: V3, fo: FrontOpts, drop = 0.45, toLens = 0.16): V3 => {
  const J = frontPts(C[who], { ...fo, seed: IDX[who] + 1 }), [, sy] = J.shoulder(1);
  const w = cardWorld(cam, at[0], at[1], at[2], [300, sy + drop * J.HH]);
  return [w[0] - cam.fwd.x * toLens, w[1], w[2] - cam.fwd.z * toLens];
};
const glowAt = (out: Stage, key: string, p: V3, s: number, col = "255,214,120") => out.fx.push({ key: "glow" + key + col, cw: 128, ch: 128, draw: (pp) => art.glow(pp, col), x: p[0], y: p[1], z: p[2], w: s, h: s, soft: true });
const tcardFx = (out: Stage, key: string, p: V3, h: number, o: { bent?: number; holo?: boolean; scuff?: boolean; k?: number; rot?: number; img?: string } = {}) =>
  card(out, `tc|${key}|${q(o.bent ?? 0, 10)}|${!!o.holo}|${!!o.scuff}|${o.img ?? ""}`, 260, 360, (pp) => art.tcard(pp, (o.k ?? 0) as art.Kind, 10, 10, 250, 350, o), p[0], p[1], p[2], h * 0.72, h, { rot: o.rot ?? 0 });

// ---------------- per-shot staging ----------------
const ramp = (f: number, a: number, b: number) => clamp01((f - a) / (b - a));
const fxc = (out: Stage, key: string, cw: number, ch: number, draw: (p: Pen) => void, p: V3, w: number, h: number, extra: Partial<FxPlace> = {}) => card(out, key, cw, ch, draw, p[0], p[1], p[2], w, h, extra);
const near = (cam: CamInfo, P: V3, d = 0.45) => cam.pos.distanceTo(new THREE.Vector3(P[0], P[1] + 1.3, P[2])) < d;
/** a walk between two marks (side view), then standing */
const walkTo = (out: Stage, cam: CamInfo, who: Who, A: V3, B: V3, f: number, a: number, b: number, so: SideOpts = {}) => {
  const u = ramp(f, a, b), p = lerp3(A, B, smooth(u)), dx = B[0] - A[0], dz = B[2] - A[2];
  side(out, cam, who, ...p, dx, dz, { mode: "march", phase: walkPhase(f, 2), stride: 0.7, expr: "neutral", ...so }, f);
  return p;
};
const rest2 = (out: Stage, cam: CamInfo, who: Who, p: V3, fo: FrontOpts, f: number) => { arm3d(out, cam, who, p, fo, -1, restHand(cam, who, p, fo, -1), f); arm3d(out, cam, who, p, fo, 1, restHand(cam, who, p, fo, 1), f); };
/** both hands on an object's two ends (its centre c, half-width w along the camera's right) */
const both = (out: Stage, cam: CamInfo, who: Who, p: V3, fo: FrontOpts, c: V3, w: number, f: number, dy = 0) => {
  const r = cam.right; arm3d(out, cam, who, p, fo, -1, [c[0] - r.x * w, c[1] + dy, c[2] - r.z * w], f); arm3d(out, cam, who, p, fo, 1, [c[0] + r.x * w, c[1] + dy, c[2] + r.z * w], f);
};
const person = (out: Stage, cam: CamInfo, who: Who, p: V3, f: number, fo: FrontOpts, swaps: number[] = []) => { if (near(cam, p)) return null; front(out, cam, who, ...p, { mode: "stand", armOff: 2, ...fo }, f, swaps); return { p, fo: { mode: "stand", armOff: 2, ...fo } as FrontOpts }; };

const Wm = (o: V3, x: number, y: number, z: number) => at(o, x, y, z);
const SY = HL.stage_y, TT = HL.top, FT = SY + TT;
const hP = (m: number[], y = 0): V3 => Wm(HLo, m[0], y, m[1]);
const held = (out: Stage, key: string, cw: number, ch: number, draw: (p: Pen) => void, p: V3, w: number, h: number) => fxc(out, key, cw, ch, draw, p, w, h);
const up3 = (a: V3, dy: number): V3 => [a[0], a[1] + dy, a[2]];
const side3 = (cam: CamInfo, a: V3, d: number, dy = 0, toLens = 0): V3 => [a[0] + cam.right.x * d - cam.fwd.x * toLens, a[1] + dy, a[2] + cam.right.z * d - cam.fwd.z * toLens];
const pulse = (f: number, f0: number, n = 10) => (f < f0 - 4 || f > f0 + n + 4 ? 0 : smooth((f - (f0 - 4)) / 4) * (1 - smooth((f - (f0 + n)) / 4)));
const prop = (out: Stage, k: string, p: V3, r: { rx?: number; ry?: number; rz?: number; q?: [number, number, number, number] } = {}) => { out.props[k] = { p, ...r }; };
const H2 = Math.PI / 2;
/** deck n lying face down, base centre B (on the table top), overhand shuffle u, dir = which way along x the halves go; returns the working hand */
const deckFlat = (out: Stage, keys: [string, string], B: V3, u: number, dir: 1 | -1 = 1): V3 => {
  const o = overhand(u);
  prop(out, keys[0], [B[0] + dir * o.a[0], B[1] + DT / 4 + o.a[1], B[2] + o.a[2]], { rx: H2 });
  prop(out, keys[1], [B[0] + dir * o.b[0], B[1] + (3 * DT) / 4 + o.b[1], B[2] + o.b[2]], { rx: H2 });
  return [B[0] + dir * o.h[0], B[1] + o.h[1], B[2] + o.h[2]];
};
/** deck n standing on its edge, centre c, its bottom card facing the direction ry */
const deckUp = (out: Stage, keys: [string, string], c: V3, ry: number, rx = 0) => {
  const n: V3 = [Math.sin(ry) * Math.cos(rx), -Math.sin(rx), Math.cos(ry) * Math.cos(rx)];
  prop(out, keys[0], add3(c, n, DT / 4), { ry, rx }); prop(out, keys[1], add3(c, n, -DT / 4), { ry, rx });
};
const dk = (n: number): [string, string] => [`d${n}a`, `d${n}b`];
/** a card sliding from the deck's face up over its top edge and down its back (u 0..1); deck upright, face direction ry */
const overTop = (c: V3, ry: number, u: number): V3 => {
  const n: V3 = [Math.sin(ry), 0, Math.cos(ry)], R = DT / 2 + 0.003;
  const y = u < 0.5 ? (CH + 0.012) * smooth(u / 0.45) : (CH + 0.012) * (1 - smooth((u - 0.55) / 0.45)), d = R - 2 * R * smooth((u - 0.42) / 0.16);
  return [c[0] + n[0] * d, c[1] + y, c[2] + n[2] * d];
};
const two = (out: Stage, cam: CamInfo, who: Who, s: { p: V3; fo: FrontOpts }, L: V3 | null, R: V3 | null, f: number) => {
  arm3d(out, cam, who, s.p, s.fo, -1, L ?? restHand(cam, who, s.p, s.fo, -1), f); arm3d(out, cam, who, s.p, s.fo, 1, R ?? restHand(cam, who, s.p, s.fo, 1), f);
};
const sweat = (out: Stage, cam: CamInfo, p: V3, f: number, f0: number, n = 14) => {
  if (f < f0 || f >= f0 + n) return; const t = (f - f0) / FPS;
  for (const sd of [-1, 1]) out.fx.push({ key: "sweat", cw: 64, ch: 96, draw: (pp) => { pp.g.fillStyle = "#4fb8f2"; pp.g.beginPath(); pp.g.moveTo(32, 4); pp.g.quadraticCurveTo(60, 60, 32, 90); pp.g.quadraticCurveTo(4, 60, 32, 4); pp.g.fill(); }, x: p[0] + cam.right.x * sd * (0.24 + 0.5 * t), y: p[1] + 1.66 + 1.2 * t - 4.9 * t * t, z: p[2] + cam.right.z * sd * (0.24 + 0.5 * t) + 0.05, w: 0.045, h: 0.065 });
};
// ---- the hall's players: two per table, each shuffling the deck in front of them ----
const CRW: Who[] = ["c1", "c2", "c3", "c4", "c5", "c6", "c7", "c8", "c9", "c10", "c11", "c12", "c13", "c14", "c1", "c5", "c3", "c8", "c9", "c4"];
const SLY = [1562, 1574, 1584, 1592, 1600, 1608, 1616, 1622];
const players = (out: Stage, cam: CamInfo, f: number, id: number) => {
  HL.cols.forEach(([x, z], i) => [-1, 1].forEach((sd, j) => {
    const n = i * 2 + j, who = CRW[n], p = hP([x + sd * 0.78, z - 0.08]), moving = (n * 7) % 3 !== 0 || id === 14;
    const B: V3 = Wm(HLo, x + sd * 0.27, TT + 0.006, z - 0.02), h = deckFlat(out, [`k${n}a`, `k${n}b`], B, moving ? (f + n * 13) / 36 : 0, sd > 0 ? -1 : 1);
    const sly = id === 14 && f >= SLY[(n * 3) % 8];
    const s = person(out, cam, who, p, f, { expr: sly ? "grin" : (["smile", "neutral", "smile_closed"] as Expr[])[n % 3], facing: sly ? ((sd > 0 ? 1 : -1) as -1 | 1) : 0 }); if (!s) return;
    const inner = sd < 0 ? h : B, l: V3 = sd < 0 ? up3(side3(cam, B, -0.06), 0.03) : h, r: V3 = sd < 0 ? inner : up3(side3(cam, B, 0.06), 0.03);
    two(out, cam, who, s, l, r, f);
  }));
};
/** the three who stand alone at their tables outside their own scenes */
const extras = (out: Stage, cam: CamInfo, f: number, id: number) => {
  for (const [who, m, t, n, only] of [["doubter", HL.doubter, HL.doubt_t, 2, 6], ["nervous", HL.nervous, HL.nerv_t, 4, 13], ["last", HL.last, HL.last_t, 5, 14]] as [Who, number[], number[], number, number][]) {
    if (id === only) continue; const p = hP(m), B = Wm(HLo, t[0], TT + 0.006, t[1] - 0.16), h = deckFlat(out, dk(n), B, (f + n * 11) / 36), s = person(out, cam, who, p, f, { expr: "smile" }); if (s) two(out, cam, who, s, up3(side3(cam, B, -0.06), 0.03), h, f); }
};
const BOOTH = (out: Stage, cam: CamInfo, f: number) => { for (const [who, m] of [["judge2", HL.j1], ["judge3", HL.j2]] as [Who, number[]][]) { const p = hP(m), s = person(out, cam, who, p, f, { expr: "neutral" }); if (s) rest2(out, cam, who, p, s.fo, f); } };
const semiIdle = (out: Stage, cam: CamInfo, f: number) => { for (const [who, m, sd] of [["c14", HL.semi_l, -1], ["opp", HL.semi_r, 1]] as [Who, number[], number][]) { const p = hP(m), s = person(out, cam, who, p, f, { expr: "smile" }); if (s) rest2(out, cam, who, p, s.fo, f); void sd; } };
// ---- the final table ----
const finalTable = (out: Stage, id: number, f: number) => {
  const after = id > 2 || (id === 1 && f >= SLAM1);
  for (let i = 0; i < NBURST; i++) {
    if (!after) continue; const b = burstAt(i, id > 1 ? 1e6 : f), onT = b.p[1] > FT - 0.06; if (id >= 11 && onT && b.p[2] > -6.75) continue;
    prop(out, "c" + i, at(HLo, b.p[0], b.p[1], b.p[2]), { q: b.q });
  }
  if (!after) { deckFlat(out, dk(1), Wm(HLo, HL.final[0] - 0.3, FT + 0.006, HL.final[1] + 0.08), 0); deckFlat(out, dk(0), Wm(HLo, HL.final[0] + 0.3, FT + 0.006, HL.final[1] + 0.08), 0); }
};
const STOPC = (): V3 => Wm(HLo, HL.final[0], FT + 0.146, HL.final[1] - 0.1);
const pallasAt = (out: Stage, cam: CamInfo, f: number, fo: FrontOpts, R: V3 | null = null, sw: number[] = []) => { const p = hP(HL.fin_l, SY), s = person(out, cam, "pallas", p, f, fo, sw); if (s) two(out, cam, "pallas", s, null, R, f); return s; };
const s01 = (out: Stage, cam: CamInfo, f: number) => {
  finalTable(out, 1, f);
  const jp = hP(HL.judge, SY), hit = f >= SLAM1, wind = 0.1 * Math.sin(f * 0.25) * (f < 34 ? 1 : 0), k = f < 35 ? 0 : easeOut((f - 35) / 6);
  const lift = f < 28 ? 0 : 0.05 * smooth((f - 28) / 5) * (1 - k), hi: V3 = Wm(HLo, HL.judge[0], SY + 1.85 + lift + wind * 0.15, HL.judge[1] + 0.14), lo = STOPC(), c = hit ? lo : lerp3(hi, lo, k);
  prop(out, "stop", c, { rz: hit ? 0 : wind * 0.4 });
  const js = person(out, cam, "judge", jp, f, { expr: "stern", crouch: hit ? 0.08 : 0 }); if (js) both(out, cam, "judge", jp, js.fo, c, hit ? 0.2 : 0.15, f, -0.12);
  for (const [who, m, sd] of [["pallas", HL.fin_l, -1], ["ito", HL.fin_r, 1]] as [Who, number[], number][]) {
    const back = hit ? 0.08 * easeOut((f - SLAM1) / 6) : 0, p = hP([m[0] + sd * back, m[1]], SY + (hit ? hop(f, SLAM1, 1.3) : 0)), g = hit ? 0.55 * smooth((f - SLAM1) / 4) : 0;
    const s = person(out, cam, who, p, f, { expr: hit ? "shock" : "smile", gape: g }, [SLAM1]); if (!s) continue;
    const D: V3 = Wm(HLo, HL.final[0] + sd * 0.36, FT + DT + 0.01, HL.final[1] + 0.06), up: V3 = side3(cam, shoulderAt(cam, who, p, s.fo, sd), sd * 0.22, 0.28), tgt = hit ? up : D;
    two(out, cam, who, s, sd < 0 ? (hit ? up : null) : tgt, sd > 0 ? (hit ? up : null) : tgt, f);
  }
  if (hit && f < SLAM1 + 6) burst(out, f, SLAM1, lo[0], FT + 0.12, lo[2] + 0.12, 0.9, 6);
  if (hit && f < SLAM1 + 10) out.fx.push({ key: `puff${q((f - SLAM1) / 10, 20)}`, cw: 400, ch: 400, draw: (pp) => fxPuff(pp, (f - SLAM1) / 10), x: lo[0], y: FT + 0.04, z: lo[2] + 0.16, w: 0.8, h: 0.36 });
};
const s02 = (out: Stage, cam: CamInfo, f: number) => {
  finalTable(out, 2, f);
  const p = hP(HL.fin_l, SY), k = smooth(ramp(f, 72, 82)) * (1 - smooth(ramp(f, 150, 162)));
  const s = person(out, cam, "pallas", p, f, { expr: "grin" });
  if (s) two(out, cam, "pallas", s, lerp3(restHand(cam, "pallas", p, s.fo, -1), side3(cam, shoulderAt(cam, "pallas", p, s.fo, -1), -0.2, 0.34 + 0.03 * Math.sin(f * 0.4), 0.03), k), null, f);
  const ip = hP(HL.fin_r, SY), is = person(out, cam, "ito", ip, f, { expr: "smile" }); if (is) rest2(out, cam, "ito", ip, is.fo, f);
  const jp = hP([0, -7.6], SY), js = person(out, cam, "judge", jp, f, { expr: "smile" }); if (js) rest2(out, cam, "judge", jp, js.fo, f);
  if (f > 130) { players(out, cam, f, 2); extras(out, cam, f, 2); BOOTH(out, cam, f); semiIdle(out, cam, f); }
};
const PH: Who[] = ["c5", "c4", "c9", "c2"];
const s03 = (out: Stage, cam: CamInfo, f: number) => {
  if (f < POV3) {
    PZ.w.forEach((m, i) => { const p = Wm(PZo, m[0], 0, m[1]), u = smooth(ramp(f, UP3[i], UP3[i] + 10)), got = f >= UP3[i] + 12, s = person(out, cam, PH[i], p, f, { expr: got ? "shock" : "smile", gape: got ? 0.4 * smooth((f - UP3[i] - 12) / 5) : 0, look: got ? 0 : 0 }, [UP3[i] + 12]); if (!s) return;
      const h = lerp3(restHand(cam, PH[i], p, s.fo, 1), side3(cam, chestAt(cam, PH[i], p, s.fo, 0.2, 0.2), 0.2, 0.0), u);
      two(out, cam, PH[i], s, null, h, f); held(out, "phb" + i, 160, 300, (pp) => art.phoneBack(pp, 0), up3(h, 0.07), 0.1, 0.19);
    });
  } else {
    const c = Wm(PZo, PZ.pov[0], PZ.pov[1] - 0.005, 2.5), rx = -0.1; prop(out, "phone", c, { rx });
    // the owner's two arms rise from below the frame to the phone's lower edges
    for (const sd of [-1, 1]) seg3d(out, cam, [c[0] + sd * 0.26, c[1] - 0.5, c[2] + 0.06], [c[0] + sd * 0.068, c[1] - 0.08, c[2] + 0.015], 0.026, "#8a5a1a", 0.032);
    PZ.w.slice(2).forEach((m, i) => { const p = Wm(PZo, m[0] * 1.2, 0, m[1] - 2), s = person(out, cam, PH[i], p, f, { expr: "shock" }); if (s) rest2(out, cam, PH[i], p, s.fo, f); });
  }
};
const SB = (): V3 => Wm(HLo, HL.semi[0] - 0.24, TT + 0.006, HL.semi[1]);   // the opponent's deck, in front of Pallas
const s04 = (out: Stage, cam: CamInfo, f: number) => {
  const u = f < 366 ? 0 : (f - 366) / 26, h = deckFlat(out, dk(0), SB(), u);
  const pp = hP(HL.semi_l), s = person(out, cam, "pallas", pp, f, { expr: "neutral" }); if (s) two(out, cam, "pallas", s, up3(side3(cam, SB(), -0.06), 0.03), h, f);
  const op = hP(HL.semi_r), os = person(out, cam, "opp", op, f, { expr: "stern" }); if (os) two(out, cam, "opp", os, Wm(HLo, HL.semi[0] + 0.36, TT + 0.01, HL.semi[1] + 0.05), null, f);
  deckFlat(out, dk(1), Wm(HLo, HL.semi[0] + 0.28, TT + 0.006, HL.semi[1] + 0.04), 0);
  players(out, cam, f, 4); extras(out, cam, f, 4);
};
const s05 = (out: Stage, cam: CamInfo, f: number) => {
  deckFlat(out, dk(1), Wm(HLo, HL.semi[0] + 0.28, TT + 0.006, HL.semi[1] + 0.1), 0);
  const op = hP(HL.semi_r);
  if (f < POV5) { const h = deckFlat(out, dk(0), SB(), (f - 366) / 26); const pp = hP(HL.semi_l), s = person(out, cam, "pallas", pp, f, { expr: f >= 432 ? "stern" : "neutral" }, [432]); if (s) two(out, cam, "pallas", s, up3(side3(cam, SB(), -0.06), 0.03), h, f);
    const os = person(out, cam, "opp", op, f, { expr: "stern" }); if (os) two(out, cam, "opp", os, Wm(HLo, HL.semi[0] + 0.36, TT + 0.01, HL.semi[1] + 0.05), null, f); players(out, cam, f, 5); return; }
  // POV Pallas: the deck upright, its bottom card (Mox Diamond) facing him (-x)
  const C0: V3 = Wm(HLo, HL.semi[0] - 0.32, 1.26, HL.semi[1]), ry = -H2, Cd = Wm(HLo, HL.semi[0] - 0.02, TT + 0.006, HL.semi[1]);
  let hands: V3 = C0;
  if (f < FLAT5[0]) { deckUp(out, dk(0), C0, ry); const u = ramp(f, SLIDE5[0], SLIDE5[1]); prop(out, "mox", overTop(C0, ry, u), { ry }); }
  else { const k = smooth(ramp(f, FLAT5[0], FLAT5[1]));  // the deck tips over onto the mat: its face (toward him) turns down, the Mox ends on top
    const c = lerp3(C0, up3(Cd, DT / 2), k), rx = H2 * k; deckUp(out, dk(0), c, ry, rx); hands = c;
    const top = up3(Cd, DT + 0.003), lift = Wm(HLo, HL.semi[0] + 0.3, 1.24, HL.semi[1]), mat: V3 = Wm(HLo, HL.semi[0] + 0.12, TT + 0.012, HL.semi[1] - 0.19);
    const n: V3 = [Math.sin(ry) * Math.cos(rx), -Math.sin(rx), 0];
    if (f < DRAW5[0]) prop(out, "mox", add3(c, n, -DT / 2 - 0.003), { ry, rx });
    else if (f < DRAW5[1]) { const d = smooth(ramp(f, DRAW5[0], DRAW5[1])); prop(out, "mox", lerp3(top, lift, d), { ry: -H2, rx: H2 * (1 - d) + 2 * H2 * 0 }); if (d > 0.5) prop(out, "mox", lerp3(top, lift, d), { ry: H2, rx: -H2 * (1 - d) * 0 - 0.15 }); }
    else if (f < LOOK5 + 4) prop(out, "mox", lift, { ry: H2, rx: -0.15 });
    else { const d = easeOut(ramp(f, LOOK5 + 4, SLAP5)); prop(out, "mox", lerp3(lift, mat, d), { ry: -H2, rx: -H2 }); }
    const os = person(out, cam, "opp", op, f, { expr: f >= SLAP5 ? "sad" : f >= LOOK5 - 4 ? "shock" : "stern", gape: f >= LOOK5 - 4 && f < SLAP5 + 4 ? 0.4 * smooth((f - LOOK5 + 4) / 5) : 0 }, [LOOK5 - 4, SLAP5]);
    if (os) { const R = restHand(cam, "opp", op, os.fo, 1); let h: V3 = R; if (f >= DRAW5[0] - 8) h = f < DRAW5[0] ? lerp3(R, top, smooth(ramp(f, DRAW5[0] - 8, DRAW5[0]))) : f < SLAP5 + 8 && out.props.mox ? up3(out.props.mox.p as V3, f > LOOK5 ? 0.01 : -0.02) : lerp3(mat, R, smooth(ramp(f, SLAP5 + 8, SLAP5 + 18))); two(out, cam, "opp", os, null, h, f); }
  }
  if (f < FLAT5[0]) { const os = person(out, cam, "opp", op, f, { expr: "neutral", facing: 1 }); if (os) rest2(out, cam, "opp", op, os.fo, f); }
  // his own two arms come from below the lens to the deck's edges
  const k2 = 1 - smooth(ramp(f, FLAT5[1], FLAT5[1] + 8)), r = cam.right;
  if (k2 > 0.02) for (const sd of [-1, 1]) { const H3: V3 = [hands[0] + r.x * sd * (CW / 2 + 0.008), hands[1] - 0.03, hands[2] + r.z * sd * (CW / 2 + 0.008)], S3: V3 = [hands[0] - 0.18 + r.x * sd * 0.2, hands[1] - 0.3 - 0.4 * (1 - k2), hands[2] + r.z * sd * 0.2]; seg3d(out, cam, S3, lerp3(S3, H3, k2), 0.024, "#2f5f9f"); }
  players(out, cam, f, 5); extras(out, cam, f, 5);
};
const s06 = (out: Stage, cam: CamInfo, f: number) => {
  const p = hP(HL.doubter), B = Wm(HLo, HL.doubt_t[0] - 0.08, TT + 0.006, HL.doubt_t[1] - 0.14), fr = f >= FREEZE6;
  const t = f < FREEZE6 ? f : FREEZE6, ph = Math.min(0.16, 0.16) , u = fr ? ph : 2 + ph - (FREEZE6 - t) / 30; let h: V3;
  if (!fr) h = deckFlat(out, dk(2), B, Math.max(0.0001, ((u % 1) + 1) % 1));
  else { h = deckFlat(out, dk(2), B, ph); }
  const s = person(out, cam, "doubter", p, f, { expr: fr ? "shock" : f >= 600 ? "nervous" : "smile", gape: fr ? 0.8 * smooth((f - FREEZE6) / 5) : 0 }, [600, FREEZE6]);
  if (s) two(out, cam, "doubter", s, up3(side3(cam, B, -0.06), 0.03), h, f);
  players(out, cam, f, 6); extras(out, cam, f, 6);
};
const shopPair = (out: Stage, cam: CamInfo, f: number, ea: Expr, eb: Expr, ha: V3 | null, hb: V3 | null, ha2: V3 | null = null, hb2: V3 | null = null, sw: number[] = [], gb = 0) => {
  const pa = Wm(SHo, SH.a[0], 0, SH.a[1]), pb = Wm(SHo, SH.b[0], 0, SH.b[1]);
  const sa = person(out, cam, "fa", pa, f, { expr: ea }, sw), sb = person(out, cam, "fb", pb, f, { expr: eb, gape: gb }, sw);
  if (sa) two(out, cam, "fa", sa, ha2, ha, f); if (sb) two(out, cam, "fb", sb, hb, hb2, f);
};
const shopB = (x: number, z: number): V3 => Wm(SHo, x, TT + 0.006, z);
const s07 = (out: Stage, cam: CamInfo, f: number) => {
  const cr = smooth(ramp(f, CROSS7[0], CROSS7[1])) - smooth(ramp(f, HOME7[0], HOME7[1])), arcz = 0.1 * Math.sin(Math.PI * cr);
  const A = shopB(-0.27 + 0.54 * cr, 0.02 + arcz), B = shopB(0.27 - 0.54 * cr, 0.02 - arcz), u = f >= SH7[0] && f < SH7[1] ? (f - SH7[0]) / 18 : 0;
  const hA = deckFlat(out, dk(2), A, u, -1), hB = deckFlat(out, dk(3), B, u, 1), mid = (x: number) => Math.max(-0.14, Math.min(0.14, x));
  // each friend pushes their own deck to the middle, then takes the one that arrived
  const own = f < (CROSS7[0] + CROSS7[1]) / 2, a = own ? up3(A, 0.04) : up3(B, 0.04), b = own ? up3(B, 0.04) : up3(A, 0.04); void mid;
  const reachA = f > CROSS7[0] - 10, home = f > HOME7[1] + 4;
  const smA: V3 | null = !reachA || home ? null : u > 0 ? hB : cr > 0.35 && cr < 0.65 ? shopB(-0.2, 0.05) : a, smB: V3 | null = !reachA || home ? null : u > 0 ? hA : cr > 0.35 && cr < 0.65 ? shopB(0.2, 0.05) : b;
  shopPair(out, cam, f, f >= 788 ? "grin" : "smile", f >= 788 ? "grin" : "smile", smA, smB, null, null, [788]);
};
const s08 = (out: Stage, cam: CamInfo, f: number) => {
  const A = shopB(0.27, 0.02); let h: V3, h2: V3 | null = null;
  deckFlat(out, dk(2), A, 0);
  const B = shopB(-0.24, 0.02), C: V3 = Wm(SHo, -0.22, TT + 0.17, 0.04), ry = -H2 + 0.35;
  if (f < TIP8[0]) { h = deckFlat(out, dk(3), B, f < SH8[0] ? 0 : (f - SH8[0]) / 22); h2 = up3(side3(cam, B, -0.06), 0.03); }
  else { const k = smooth(ramp(f, TIP8[0], TIP8[1])), c = lerp3(up3(B, DT / 2), C, k), rx = H2 * (1 - k), r2 = -H2 * (1 - k) * 0 + ry * k + (1 - k) * 0; deckUp(out, dk(3), c, r2, rx);
    if (f >= TIP8[1]) { const u = ramp(f, SLIDE8[0], SLIDE8[1]); if (u > 0) prop(out, "slideA", overTop(C, ry, u), { ry }); }
    h = up3(c, f >= SLIDE8[0] && f < SLIDE8[1] ? CH / 2 + 0.03 : 0.02); h2 = side3(cam, c, -0.07, -0.03); }
  const caught = f >= DROP8, peek = f >= TIP8[1];
  shopPair(out, cam, f, caught ? "nervous" : peek ? "grin" : "smile", caught ? "shock" : f >= SLIDE8[0] ? "stern" : "smile", h, null, h2, null, [SLIDE8[0], DROP8], caught ? 0.5 * smooth((f - DROP8) / 5) : 0);
  if (caught) sweat(out, cam, Wm(SHo, SH.a[0], 0, SH.a[1]), f, DROP8 + 4);
};
const STP = (f: number): { p: V3; rx: number } => {
  const rx = H2 - 0.95, n: V3 = [0, Math.cos(rx), Math.sin(rx)], S0: V3 = Wm(HLo, HL.desk[0], 0.985 + 0.006, HL.desk[1] + 0.1);
  const d = f < 940 ? 0.1 + 0.22 * smooth(ramp(f, 929, 938)) : f < STAMP9 ? 0.32 * (1 - easeOut((f - 940) / 5)) : f < 951 ? 0.004 : 0.004 + 0.3 * smooth(ramp(f, 951, 960));
  return { p: add3(S0, n, d + 0.008), rx };
};
const headJudge = (out: Stage, cam: CamInfo, f: number, fo: FrontOpts, L: V3 | null, R: V3 | null) => { const p = hP(HL.hj), s = person(out, cam, "judge", p, f, fo); if (s) two(out, cam, "judge", s, L, R, f); return s; };
const s09 = (out: Stage, cam: CamInfo, f: number) => {
  const st = STP(f), top = add3(st.p, [0, Math.cos(st.rx), Math.sin(st.rx)], 0.28); prop(out, "stamp", st.p, { rx: st.rx });
  const pj = hP([HL.hj[0], HL.hj[1] + 0.12]), s = person(out, cam, "judge", pj, f, { expr: "stern" }); if (s) two(out, cam, "judge", s, side3(cam, top, -0.03, -0.02), side3(cam, top, 0.03, -0.02), f);
  if (f >= STAMP9 && f < STAMP9 + 8) { const c = Wm(HLo, HL.desk[0], 1.02, HL.desk[1] + 0.22); out.fx.push({ key: `puff${q((f - STAMP9) / 8, 20)}`, cw: 400, ch: 400, draw: (pp) => fxPuff(pp, (f - STAMP9) / 8), x: c[0], y: c[1] - 0.1, z: c[2], w: 0.8, h: 0.34 }); }
};
const s10 = (out: Stage, cam: CamInfo, f: number) => {
  // the two judges turn to the monitor (side views facing in), the head judge between them
  for (const [who, m, sd] of [["judge2", HL.j1, 1], ["judge3", HL.j2, -1]] as [Who, number[], number][]) side(out, cam, who, ...hP(m), sd, 0, { mode: "stand", expr: f >= DQ10 ? "stern" : f >= PAUSE10 ? "shock" : "neutral" }, f);
  const p = hP([HL.hj[0], HL.hj[1] + 0.12]), k = smooth(ramp(f, CARD10[0], CARD10[1])), s = person(out, cam, "judge", p, f, { expr: f >= PAUSE10 ? "stern" : "neutral", facing: f < CARD10[0] - 6 ? 1 : 0 }, [PAUSE10, CARD10[0] - 6]);
  const st = STP(967); prop(out, "stamp", Wm(HLo, HL.desk[0] + 0.5, 0.862, HL.desk[1]), {}); void st;
  if (s) { const R = restHand(cam, "judge", p, s.fo, 1), up = side3(cam, shoulderAt(cam, "judge", p, s.fo, 1), 0.2, 0.36, 0.06), h = lerp3(R, up, k); two(out, cam, "judge", s, null, h, f);
    if (f >= CARD10[0]) held(out, "dq", 300, 420, (pp) => art2.dqCard(pp, 300, 420), side3(cam, h, 0.02, 0.13, 0.02), 0.22, 0.31); }
};
const CONF = ["#e2453c", "#f2c23a", "#3f8fe8", "#3fa55a", "#f28ab0", "#ffffff"];
const s11 = (out: Stage, cam: CamInfo, f: number) => {
  finalTable(out, 11, f);
  const p = hP(HL.fin_r, SY), k = smooth(ramp(f, LIFT11[0], LIFT11[1])) * (1 - smooth(ramp(f, LOWER11[0], LOWER11[1])));
  const s = person(out, cam, "ito", p, f, { expr: f >= LOOK11 ? "nervous" : "grin", facing: f >= LOOK11 ? -1 : 0 }, [LOOK11]);
  if (s) { const lo = side3(cam, shoulderAt(cam, "ito", p, s.fo, 1), 0.06, -0.16, 0.16), hi = side3(cam, shoulderAt(cam, "ito", p, s.fo, 1), 0.2, 0.38, 0.05), h = lerp3(lo, hi, k); two(out, cam, "ito", s, null, h, f); prop(out, "trophy", up3(h, 0.06)); }
  for (let i = 0; i < 70; i++) { // confetti: falls with a flutter, comes to rest on the stage
    const f0 = 1078 + Math.floor(40 * hh(i, 1)), t = (f - f0) / FPS; if (t < 0) continue; const x = -1.1 + 2.6 * hh(i, 2), z = -6.9 + 1.6 * hh(i, 3) + 0.2, y0 = 4.6 + 0.8 * hh(i, 4), v = 1.0 + 0.5 * hh(i, 5), overT = Math.abs(x) < 0.5 && z < -6.35 ? FT + 0.012 : SY + 0.012, y = Math.max(overT + 0.004 * (i % 5), y0 - v * t), rest = y <= overT + 0.025;
    out.fx.push({ key: "cf" + (i % 6), cw: 32, ch: 20, draw: (pp) => { pp.g.fillStyle = CONF[i % 6]; pp.g.fillRect(2, 2, 28, 16); }, x: x + (rest ? 0 : 0.1 * Math.sin(t * 4 + i)), y, z, w: 0.07, h: 0.045, ...(rest ? { flat: true, rot: i } : { rot: t * (3 + (i % 4)) + i }) }); }
};
const s12 = (out: Stage, cam: CamInfo, f: number) => {
  finalTable(out, 12, f);
  const z = HL.final[1] + 0.12; prop(out, "hog", Wm(HLo, -0.1, FT + 0.012, z), { rx: -H2, rz: 0.12 }); prop(out, "mox2", Wm(HLo, 0.1, FT + 0.012, z + 0.01), { rx: -H2, rz: -0.1 });
  const a = PHONE12[0], bF = PHONE12[1];
  if (f >= a) { const u = ramp(f, a, bF), k = smooth(u), e: V3 = Wm(HLo, 0.0, FT + 0.03, z + 0.04), st = Wm(HLo, 0.55, FT + 0.35, z + 0.45), c = lerp3(st, e, k); prop(out, "phone", c, { rx: -H2 + 0.5 * (1 - k), rz: -0.5 * (1 - k) });
    const gone = smooth(ramp(f, bF + 4, bF + 14)); if (gone < 0.98) { const H3: V3 = [c[0] + 0.07 + 0.5 * gone, c[1] + 0.02, c[2] + 0.06 + 0.4 * gone]; seg3d(out, cam, [H3[0] + 0.45, H3[1] + 0.2, H3[2] + 0.4], H3, 0.026, "#1f7a4a", 0.032); } }
  const ip = hP(HL.fin_r, SY), is = person(out, cam, "ito", ip, f, { expr: "nervous" }); if (is) rest2(out, cam, "ito", ip, is.fo, f);
};
const s13 = (out: Stage, cam: CamInfo, f: number) => {
  const p = hP(HL.nervous), B = Wm(HLo, HL.nerv_t[0] - 0.06, TT + 0.006, HL.nerv_t[1] - 0.18), stop = 1472, u = f < 1354 ? 0 : Math.min(stop, f) / 34, h = deckFlat(out, dk(4), B, f >= stop ? 0 : u);
  const n = CAMS13.filter((c) => f >= c + 8).length, shake = n >= 4 ? 0.006 * Math.sin(f * 2.4) : 0;
  const s = person(out, cam, "nervous", [p[0] + shake, p[1], p[2]], f, { expr: n === 0 ? "smile" : n < 3 ? "neutral" : "nervous", gape: f >= stop ? 0.3 : 0, facing: n === 1 ? 1 : n === 2 ? -1 : 0 }, [CAMS13[0] + 8, CAMS13[2] + 8]);
  if (s) two(out, cam, "nervous", s, up3(side3(cam, B, -0.06), 0.03), h, f);
  sweat(out, cam, p, f, SWEAT13); sweat(out, cam, p, f, SWEAT13 + 12);
  players(out, cam, f, 13);
};
const s14 = (out: Stage, cam: CamInfo, f: number) => {
  players(out, cam, f, 14);
  { const p = hP(HL.nervous), s = person(out, cam, "nervous", p, f, { expr: "nervous" }), B = Wm(HLo, HL.nerv_t[0] - 0.06, TT + 0.006, HL.nerv_t[1] - 0.18); deckFlat(out, dk(4), B, 0); if (s) rest2(out, cam, "nervous", p, s.fo, f); }
  { const p = hP(HL.doubter), s = person(out, cam, "doubter", p, f, { expr: "shock" }); deckFlat(out, dk(2), Wm(HLo, HL.doubt_t[0], TT + 0.006, HL.doubt_t[1] - 0.14), 0); if (s) rest2(out, cam, "doubter", p, s.fo, f); }
  const p = hP(HL.last), B = Wm(HLo, HL.last_t[0], TT + 0.006, HL.last_t[1] - 0.16), C: V3 = Wm(HLo, HL.last_t[0], TT + 0.17, HL.last_t[1] - 0.12), ry = Math.PI;
  let h: V3, h2: V3 | null;
  if (f < 1618) { h = deckFlat(out, dk(5), B, f / 36); h2 = up3(side3(cam, B, -0.06), 0.03); }
  else { const k = smooth(ramp(f, 1618, 1628)), c = lerp3(up3(B, DT / 2), C, k); deckUp(out, dk(5), c, ry, H2 * (1 - k)); // the deck stands up, its face toward him, its back toward the lens
    const u = ramp(f, SLIDE14[0], SLIDE14[1]); if (u > 0) prop(out, "slideL", overTop(C, ry, u), { ry }); h = f >= SLIDE14[0] && f < SLIDE14[1] ? up3(overTop(C, ry, u), CH / 2) : side3(cam, c, 0.07, 0); h2 = side3(cam, c, -0.07, 0); }
  const s = person(out, cam, "last", p, f, { expr: f >= WINK14 ? "wink" : f >= LENS14 ? "smile" : f >= 1612 ? "grin" : "smile", facing: f >= 1612 && f < LENS14 ? (f < 1634 ? -1 : 1) : 0, blink: f >= WINK14 ? 0 : undefined }, [1612, LENS14, WINK14]); if (s) two(out, cam, "last", s, h2, h, f);
};

export const stage = (id: number, f: number, cam: CamInfo): Stage => {
  const out: Stage = { places: [], fx: [], props: {} };
  LNAME = SHOTS[id - 1].light; SUN = cam.sun.clone();
  const S: Record<number, (o: Stage, c: CamInfo, f: number) => void> = { 1: s01, 2: s02, 3: s03, 4: s04, 5: s05, 6: s06, 7: s07, 8: s08, 9: s09, 10: s10, 11: s11, 12: s12, 13: s13, 14: s14 };
  S[id](out, cam, f);
  return out;
};
void tier; void SKIN; void holdHand; void glowAt; void tcardFx; void blob; void fxBurst; void fxSplash; void fxRing; void sparkle; void faceTo; void pulse; void walkTo; void pallasAt; void headJudge; void smooth; void armLen;
