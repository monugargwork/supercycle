// The Troyes reel's cast and 2D effects as lit flat cards in the 3D sets (pool/actor/fx machinery from the bridge short).
// stage(id, f, cam) returns everything with a face or an effect for shot `id` at frame f: a pure function of f.
import * as THREE from "three";
import { Pen, bodyFront, bodySide, frontPts, fxBurst, fxPuff, fxSplash, fxShadow, fxContact, fxRing, Outfit, FrontOpts, SideOpts, SKIN, Expr } from "../../engine/toon";
import * as art from "./art";
import {
  FPS, SHOTS, V3, at, SRo, KTo, BRo, clamp01, smooth, easeOut, SR, STP, KT, BR, boxLift, lidOn, lidHop, kidLidOn, lidPose, plateX,
  THUMP1, GAVEL1, TORT3, SERRA3, SLAP3, GAVELS4, TOTAL4, WALK5, SET5, SPOT5, BIDS6, HAMMER6, SHEET7, GAPE7, CAT8, LOUPE9, SHRUG9, BIDS10, SWEAT10, PIN12, PROUD12, HOLD13, SLIDE13, PAT13, LID13, ENV14, LID14, WINK14,
} from "./story";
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
export type PropK = { p: number[]; ry?: number; rx?: number; rz?: number; vis?: boolean };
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
const IDX: Record<Who, number> = { maxime: 3, kid: 4, auctioneer: 5, porter: 6, expert: 7, rivalA: 8, rivalB: 9, doubter: 10, boy: 11, girl: 12, c1: 13, c2: 14, c3: 15, c4: 16, c5: 17, c6: 18, c7: 19, c8: 20, c9: 21, c10: 22, c11: 23, c12: 24, c13: 25, c14: 26 };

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
  if (d > L) { H = add3(S, [v.x, v.y, v.z], (L - 1e-3) / d); if (d > L + 0.02) console.warn(`[troyes] f${f} ${who} arm short by ${(d - L).toFixed(2)} m`); }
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
const SS = SR, SY = SR.stage_y, TT = SR.table_top;
const srP = (m: number[], y = 0): V3 => Wm(SRo, m[0], y, m[1]);
/** a held flat thing (catalogue, card, paddle...) drawn as a camera-facing card centred at p */
const held = (out: Stage, key: string, cw: number, ch: number, draw: (p: Pen) => void, p: V3, w: number, h: number) => fxc(out, key, cw, ch, draw, p, w, h);
const heldScan = (out: Stage, name: string, p: V3, h = 0.088) => held(out, "scan" + name, 600, 838, (pp) => art2.heldCard(pp, 600, 838, name), p, h * 0.716, h);
const up3 = (a: V3, dy: number): V3 => [a[0], a[1] + dy, a[2]];
const side3 = (cam: CamInfo, a: V3, d: number, dy = 0, toLens = 0): V3 => [a[0] + cam.right.x * d - cam.fwd.x * toLens, a[1] + dy, a[2] + cam.right.z * d - cam.fwd.z * toLens];
/** the shoebox centre (world) and its lid centre */
const srBoxC = (id: number, f: number): V3 => srP(SS.box, TT + boxLift(id, f) + SS.box_size[1] / 2);
const srLidW = (id: number, f: number): V3 => { const l = lidPose(false, lidOn(id, f), boxLift(id, f) + lidHop(id, f)); return Wm(SRo, l[0], l[1], l[2]); };
const kidLidW = (id: number, f: number): V3 => { const l = lidPose(true, kidLidOn(id, f)); return Wm(BRo, l[0], l[1], l[2]); };

// ---- the auctioneer and his gavel ----
const LECT = (): V3 => Wm(SRo, SS.lectern[0] + 0.28, SS.lectern_top + 0.03, SS.lectern[1] + 0.05);
/** gavel height 0 (resting on the block) .. 1 (raised) */
const gavelUp = (f: number, strikes: number[], wind = 6) => { let v = 0.25; for (const s of strikes) { if (f >= s - wind && f < s) v = Math.max(v, (f - (s - wind)) / wind); if (f >= s && f < s + 3) v = 0; } return v; };
const auctioneer = (out: Stage, cam: CamInfo, f: number, strikes: number[], fo: FrontOpts = {}) => {
  const p = srP(SS.auc, SY), s = person(out, cam, "auctioneer", p, f, { expr: "stern", ...fo }); if (!s) return;
  const blk = LECT(), hi = up3(side3(cam, blk, -0.05), 0.38), k = gavelUp(f, strikes), h = lerp3(up3(blk, 0.06), hi, k);
  arm3d(out, cam, "auctioneer", p, s.fo, 1, h, f); arm3d(out, cam, "auctioneer", p, s.fo, -1, restHand(cam, "auctioneer", p, s.fo, -1), f);
  held(out, "gavel", 200, 120, (pp) => { pp.g.fillStyle = "#1d1b22"; pp.g.fillRect(90, 50, 110, 22); pp.g.fillStyle = "#8a5a34"; pp.g.fillRect(92, 53, 106, 16); pp.g.fillStyle = "#1d1b22"; pp.g.fillRect(20, 10, 80, 100); pp.g.fillStyle = "#6e4428"; pp.g.fillRect(25, 15, 70, 90); }, side3(cam, h, -0.04, 0.02), 0.14, 0.085);
  for (const st of strikes) if (f >= st && f < st + 5) burst(out, f, st, blk[0], blk[1] + 0.03, blk[2], 0.25, 5);
};
// ---- the crowd behind the rail ----
const CROWDW: Who[] = ["c1", "c2", "c3", "c4", "c5", "c6", "c7", "c8", "c9", "c10", "c11", "c12", "c13"];
const PADN = [7, 15, 21, 33, 40, 52, 61, 66, 70, 78, 85, 91, 24];
const paddleAt = (out: Stage, cam: CamInfo, who: Who, p: V3, fo: FrontOpts, f: number, n: number, k: number) => {
  const rest = restHand(cam, who, p, fo, 1), sh = shoulderAt(cam, who, p, fo, 1), upH: V3 = side3(cam, sh, 0.14, 0.42, 0.05), h = lerp3(rest, upH, k);
  arm3d(out, cam, who, p, fo, 1, h, f); arm3d(out, cam, who, p, fo, -1, restHand(cam, who, p, fo, -1), f);
  held(out, "pad" + n, 240, 400, (pp) => art2.paddle(pp, 240, 400, n), up3(h, 0.12), 0.14, 0.24);
};
const pulse = (f: number, f0: number, n = 10) => (f < f0 - 4 || f > f0 + n + 4 ? 0 : smooth((f - (f0 - 4)) / 4) * (1 - smooth((f - (f0 + n)) / 4)));
const crowd = (out: Stage, cam: CamInfo, id: number, f: number) => {
  SS.crowd.forEach((m, i) => {
    const p = srP(m), who = CROWDW[i];
    if (id === 7 && Math.abs(m[0] - SS.doubter[0]) < 1.0 && m[1] > SS.doubter[1]) return; // nobody right behind the doubter in his shot
    let k = 0, expr: Expr = "smile", gape = 0;
    if (id === 4) k = Math.max(pulse(f, 640 + ((i * 7) % 12) * 4, 8), pulse(f, 600 + ((i * 5) % 12) * 3, 6) * (i % 3 === 0 ? 1 : 0));
    if (id === 6 && f >= HAMMER6) { expr = "shock"; gape = 0.6 * smooth((f - HAMMER6) / 6); }
    if (id === 7 || id === 8) { expr = "shock"; gape = 0.3; }
    if (id === 10) expr = "nervous";
    const s = person(out, cam, who, p, f, { expr, gape }); if (!s) return;
    paddleAt(out, cam, who, p, s.fo, f, PADN[i], k);
  });
  // the two rivals stand in the front row in every crowd scene; S06 and S10 draw them themselves
  if (id !== 6 && id !== 10 && id !== 7) for (const [who, m, n] of [["rivalA", SS.rivalA, 12], ["rivalB", SS.rivalB, 48]] as [Who, number[], number][]) {
    const p = srP(m), s = person(out, cam, who, p, f, { expr: id === 7 || id === 8 ? "grin" : "stern" }); if (!s) continue;
    paddleAt(out, cam, who, p, s.fo, f, n, id === 4 ? pulse(f, who === "rivalA" ? 652 : 668, 8) : 0); }
  // the doubter stands in the second row (S07 draws him)
  if (id !== 7) { const p = srP(SS.doubter), s = person(out, cam, "doubter", p, f, { expr: id === 8 ? "shock" : "smile" }); if (s) rest2(out, cam, "doubter", p, s.fo, f); }
};
// ---- Maxime ----
const s01 = (out: Stage, cam: CamInfo, f: number) => {
  const p = srP(SS.max), fo: FrontOpts = { expr: f >= 60 ? "grin" : "smile", crouch: f < THUMP1 + 4 ? 0.1 : 0 };
  const s = person(out, cam, "maxime", p, f, fo, [60]);
  if (s) { if (f < 58) both(out, cam, "maxime", p, s.fo, srBoxC(1, f), SS.box_size[0] / 2 + 0.01, f); else both(out, cam, "maxime", p, s.fo, srLidW(1, f), 0.12, f, 0.02); }
  if (f >= THUMP1 && f < THUMP1 + 10) { const c = srBoxC(1, f); out.fx.push({ key: `puff${q((f - THUMP1) / 10, 20)}`, cw: 400, ch: 400, draw: (pp) => fxPuff(pp, (f - THUMP1) / 10), x: c[0], y: TT + 0.03, z: c[2] + 0.12, w: 0.5, h: 0.3 }); }
  auctioneer(out, cam, f, [GAVEL1], { expr: f >= GAVEL1 ? "smile" : "stern" });
};
const s02 = (out: Stage, cam: CamInfo, f: number) => {
  // two passers-by on the cobbles
  for (const [who, x, z0, dir] of [["c3", 10.2, -6, 1], ["c6", 12.4, 9, -1]] as [Who, number, number, number][]) {
    const z = z0 + dir * 1.2 * ((f - 190) / FPS); side(out, cam, who, ...Wm(SRo, x, 0, z), 0, dir, { mode: "march", phase: walkPhase(f, 2), stride: 0.7, expr: "smile" }, f);
  }
};
const s03 = (out: Stage, cam: CamInfo, f: number) => {
  const p = srP(SS.max), s = person(out, cam, "maxime", p, f, { expr: f >= SLAP3[1] ? "grin" : "smile" }, [TORT3[1], SERRA3[1], SLAP3[1]]); if (!s) return;
  const c = srBoxC(3, f), mat: V3 = srP(SS.mat, TT + 0.01), hiR = side3(cam, shoulderAt(cam, "maxime", p, s.fo, 1), 0.22, 0.2, 0.12), hiL = side3(cam, shoulderAt(cam, "maxime", p, s.fo, -1), -0.22, 0.2, 0.12);
  let R = restHand(cam, "maxime", p, s.fo, 1), L = restHand(cam, "maxime", p, s.fo, -1), tort = false, serra = false;
  if (f >= TORT3[0]) { const inB = up3(c, 0.03); R = f < TORT3[0] + 8 ? lerp3(R, inB, smooth(ramp(f, TORT3[0], TORT3[0] + 8))) : lerp3(inB, hiR, smooth(ramp(f, TORT3[0] + 8, TORT3[1]))); tort = f >= TORT3[0] + 8; }
  if (f >= SERRA3[0]) { const inB = up3(side3(cam, c, -0.06), 0.03); L = f < SERRA3[0] + 8 ? lerp3(L, inB, smooth(ramp(f, SERRA3[0], SERRA3[0] + 8))) : lerp3(inB, hiL, smooth(ramp(f, SERRA3[0] + 8, SERRA3[1]))); serra = f >= SERRA3[0] + 8; }
  if (f >= SLAP3[0]) { L = lerp3(hiL, up3(mat, 0.02), easeOut(ramp(f, SLAP3[0], SLAP3[1]))); if (f >= SLAP3[1]) { L = lerp3(up3(mat, 0.02), restHand(cam, "maxime", p, s.fo, -1), smooth(ramp(f, SLAP3[1] + 4, SLAP3[1] + 14))); serra = false; } }
  arm3d(out, cam, "maxime", p, s.fo, 1, R, f); arm3d(out, cam, "maxime", p, s.fo, -1, L, f);
  if (tort) heldScan(out, "tortank", up3(R, 0.05)); if (serra) heldScan(out, "mtg_serra", up3(L, 0.05));
};
const s04 = (out: Stage, cam: CamInfo, f: number) => { auctioneer(out, cam, f, [...GAVELS4, TOTAL4[1]], { expr: f >= 598 ? "smile" : "stern" }); crowd(out, cam, 4, f); };
const s05 = (out: Stage, cam: CamInfo, f: number) => {
  const A = srP(SS.porter_from, SY), B = srP(SS.porter, SY), card = Wm(SRo, SS.card[0], SS.card[1], SS.card[2]);
  if (f < WALK5[1]) { const pp = walkTo(out, cam, "porter", A, B, f, WALK5[0], WALK5[1], { reach: 0.6, expr: "smile" }); heldScan(out, "dracaufeu", side3(cam, up3(pp, 1.15), -0.28)); }
  else { const s = person(out, cam, "porter", B, f, { expr: "smile" }); if (s) {
    if (f < SET5[1] + 6) { const tgt = f < SET5[1] ? lerp3(up3(card, 0.06), card, ramp(f, SET5[0], SET5[1])) : card; both(out, cam, "porter", B, s.fo, tgt, 0.045, f); if (f < SET5[1]) heldScan(out, "dracaufeu", tgt); }
    else rest2(out, cam, "porter", B, s.fo, f); } }
  if (f >= SPOT5 && f < SPOT5 + 14) { out.fx.push({ key: `spk${q((f - SPOT5) / 14, 30)}`, cw: 400, ch: 400, draw: (pp) => art.sparkle(pp, (f - SPOT5) / 14), x: card[0] + 0.06, y: card[1] + 0.07, z: card[2] + 0.02, w: 0.06, h: 0.06 }); }
  // the auctioneer presents the lot with an open palm
  const p = srP(SS.auc, SY), s = person(out, cam, "auctioneer", p, f, { expr: "smile" });
  if (s) { const k = smooth(ramp(f, 783, 792)) * (1 - smooth(ramp(f, 830, 840))); arm3d(out, cam, "auctioneer", p, s.fo, 1, lerp3(restHand(cam, "auctioneer", p, s.fo, 1), side3(cam, shoulderAt(cam, "auctioneer", p, s.fo, 1), 0.38, -0.05, 0.1), k), f); arm3d(out, cam, "auctioneer", p, s.fo, -1, restHand(cam, "auctioneer", p, s.fo, -1), f); }
  crowd(out, cam, 5, f);
};
const rival = (out: Stage, cam: CamInfo, who: Who, m: number[], f: number, bids: number[], expr: Expr, n: number, gape = 0) => {
  const p = srP(m), s = person(out, cam, who, p, f, { expr, gape }); if (!s) return;
  let k = 0; for (const b of bids) k = Math.max(k, pulse(f, b, 8)); paddleAt(out, cam, who, p, s.fo, f, n, k);
};
const s06 = (out: Stage, cam: CamInfo, f: number) => {
  const g = f >= HAMMER6 ? 0.5 * smooth((f - HAMMER6) / 6) : 0;
  rival(out, cam, "rivalA", SS.rivalA, f, BIDS6.filter((_, i) => i % 2 === 0), f >= HAMMER6 ? "grin" : "stern", 12);
  rival(out, cam, "rivalB", SS.rivalB, f, BIDS6.filter((_, i) => i % 2 === 1), f >= HAMMER6 ? "shock" : "stern", 48, g);
  crowd(out, cam, 6, f);
};
const s07 = (out: Stage, cam: CamInfo, f: number) => {
  const p = srP(SS.doubter), gape = f >= GAPE7 ? 0.8 * smooth((f - GAPE7) / 5) : 0, s = person(out, cam, "doubter", p, f, { expr: "shock", gape }, [GAPE7]);
  if (s) { const hi = side3(cam, shoulderAt(cam, "doubter", p, s.fo, 1), 0.34, 0.12, 0.1), wag = f >= 1112 && f < 1130 ? 0.03 * Math.sin((f - 1112) * 0.7) : 0;
    const h = lerp3(restHand(cam, "doubter", p, s.fo, 1), side3(cam, hi, wag), smooth(ramp(f, SHEET7[0], SHEET7[1])));
    arm3d(out, cam, "doubter", p, s.fo, 1, h, f); arm3d(out, cam, "doubter", p, s.fo, -1, restHand(cam, "doubter", p, s.fo, -1), f);
    held(out, "cardboard", 560, 400, (pp) => art2.cardboard(pp, 560, 400), side3(cam, up3(h, 0.08), 0.12), 0.35, 0.25); }
  crowd(out, cam, 7, f);
};
const s08 = (out: Stage, cam: CamInfo, f: number) => {
  const p = srP(SS.max2), s = person(out, cam, "maxime", p, f, { expr: "nervous" }, [CAT8, 1185, 1210]);
  if (s) { const c = side3(cam, shoulderAt(cam, "maxime", p, s.fo, 1), 0.3, 0.12, 0.12), k = smooth(ramp(f, CAT8 - 6, CAT8 + 4));
    const cc = lerp3(side3(cam, chestAt(cam, "maxime", p, s.fo, 0.5, 0.15), 0.1), c, k);
    both(out, cam, "maxime", p, s.fo, cc, 0.14, f, -0.06); held(out, "catalogue", 600, 400, (pp) => art2.catalogue(pp, 600, 400), cc, 0.3, 0.2); }
  crowd(out, cam, 8, f);
};
const s09 = (out: Stage, cam: CamInfo, f: number) => {
  const p = srP(SS.expert, SY), shrug = smooth(ramp(f, SHRUG9[0], SHRUG9[0] + 6)) * (1 - smooth(ramp(f, SHRUG9[1], SHRUG9[1] + 8)));
  const s = person(out, cam, "expert", p, f, { expr: f >= SHRUG9[0] ? "smile_closed" : "stern" }, [SHRUG9[0]]); if (!s) return;
  const card = Wm(SRo, SS.card[0], SS.card[1], SS.card[2]), lou = side3(cam, card, 0.07, 0.0, 0.12), k = smooth(ramp(f, LOUPE9[0] - 6, LOUPE9[0])) * (1 - smooth(ramp(f, LOUPE9[1], LOUPE9[1] + 6)));
  const R0 = restHand(cam, "expert", p, s.fo, 1), L0 = restHand(cam, "expert", p, s.fo, -1);
  const shR = side3(cam, shoulderAt(cam, "expert", p, s.fo, 1), 0.3, 0.05, 0.05), shL = side3(cam, shoulderAt(cam, "expert", p, s.fo, -1), -0.3, 0.05, 0.05);
  const R = lerp3(lerp3(R0, lou, k), shR, shrug), L = lerp3(L0, shL, shrug);
  arm3d(out, cam, "expert", p, s.fo, 1, R, f); arm3d(out, cam, "expert", p, s.fo, -1, L, f);
  if (shrug < 0.5) held(out, "loupe", 120, 240, (pp) => art2.loupe(pp, 120, 240), up3(R, 0.06), 0.07, 0.14);
};
const s10 = (out: Stage, cam: CamInfo, f: number) => {
  for (const [who, m, bids, n] of [["rivalA", SS.faceA, [BIDS10[0], BIDS10[2]], 12], ["rivalB", SS.faceB, [BIDS10[1], BIDS10[3]], 48]] as [Who, number[], number[], number][]) {
    const p = srP(m), toOther = (who === "rivalA" ? 1 : -1) * Math.sign(-cam.right.x || 1); // turn the face toward the other bidder on screen
    const s = person(out, cam, who, p, f, { expr: "stern", facing: (toOther > 0 ? 1 : -1) as -1 | 1 }); if (!s) continue;
    const k = smooth(ramp(f, bids[0] - 4, bids[0] + 2)); paddleAt(out, cam, who, p, s.fo, f, n, k);
    if (f >= SWEAT10 && f < SWEAT10 + 14) { const t = (f - SWEAT10) / FPS; for (const sd of [-1, 1]) out.fx.push({ key: "sweat", cw: 64, ch: 96, draw: (pp) => { pp.g.fillStyle = "#6fc8f2"; pp.g.beginPath(); pp.g.moveTo(32, 4); pp.g.quadraticCurveTo(60, 60, 32, 90); pp.g.quadraticCurveTo(4, 60, 32, 4); pp.g.fill(); }, x: p[0] + cam.right.x * sd * (0.2 + 0.5 * t), y: 1.72 + 1.2 * t - 4.9 * t * t, z: p[2] + cam.right.z * sd * (0.2 + 0.5 * t), w: 0.035, h: 0.05 }); }
  }
  crowd(out, cam, 10, f);
};
const s11 = (out: Stage, cam: CamInfo, f: number) => {
  const px = plateX(11, f), plate = Wm(KTo, KT.plate[0] + px, KT.top + 0.015, KT.plate[1]);
  for (const [who, m, sd] of [["boy", KT.boy, -1], ["girl", KT.girl, 1]] as [Who, number[], number][]) {
    const p = Wm(KTo, m[0], 0, m[1]), s = person(out, cam, who, p, f, { expr: f >= 1460 ? "stern" : "smile" }); if (!s) continue;
    const rim: V3 = [plate[0] + sd * 0.1, plate[1], plate[2]], k = smooth(ramp(f, 1455, 1462));
    arm3d(out, cam, who, p, s.fo, sd as -1 | 1, lerp3(restHand(cam, who, p, s.fo, sd), rim, k), f); arm3d(out, cam, who, p, s.fo, -sd as -1 | 1, restHand(cam, who, p, s.fo, -sd), f);
  }
};
const s12 = (out: Stage, cam: CamInfo, f: number) => {
  const p = Wm(SRo, STP.auc[0], 0, STP.auc[1]), s = person(out, cam, "auctioneer", p, f, { expr: f >= PROUD12 ? "grin" : "smile" }, [PROUD12]); if (!s) return;
  const nb = Wm(SRo, STP.board[0] + 0.03, STP.board[1], STP.board[2]);
  if (f < PIN12[1] + 4) { const h = lerp3(restHand(cam, "auctioneer", p, s.fo, 1), nb, smooth(ramp(f, PIN12[0], PIN12[1])));
    arm3d(out, cam, "auctioneer", p, s.fo, 1, h, f); arm3d(out, cam, "auctioneer", p, s.fo, -1, restHand(cam, "auctioneer", p, s.fo, -1), f);
    if (f < PIN12[1]) held(out, "poster", 300, 420, (pp) => art2.noticeBoard(pp, 300, 420, false), h, 0.3, 0.42); }
  else { const k = smooth(ramp(f, PROUD12 - 4, PROUD12 + 4)); for (const sd of [-1, 1] as const) arm3d(out, cam, "auctioneer", p, s.fo, sd, lerp3(restHand(cam, "auctioneer", p, s.fo, sd), side3(cam, chestAt(cam, "auctioneer", p, s.fo, 0.15, 0.06), sd * 0.1), k), f); }
};
const s13 = (out: Stage, cam: CamInfo, f: number) => {
  const p = Wm(BRo, BR.kid[0], 0, BR.kid[1]), s = person(out, cam, "kid", p, f, { expr: f >= PAT13 ? "grin" : f >= HOLD13[0] ? "shock" : "smile" }, [HOLD13[0], PAT13]); if (!s) return;
  const pocket = Wm(BRo, BR.binder[0] + 0.118, BR.top + 0.02, BR.binder[1]), hi = side3(cam, shoulderAt(cam, "kid", p, s.fo, 1), 0.05, 0.12, 0.15);
  let R = restHand(cam, "kid", p, s.fo, 1), L = restHand(cam, "kid", p, s.fo, -1), card: V3 | null = null;
  if (f < SLIDE13[0]) { R = lerp3(R, hi, smooth(ramp(f, 1792, HOLD13[0]))); card = R; }
  else if (f < SLIDE13[1]) { R = lerp3(hi, pocket, smooth(ramp(f, SLIDE13[0], SLIDE13[1]))); card = R; }
  else if (f < LID13[0] - 4) { R = lerp3(pocket, restHand(cam, "kid", p, s.fo, 1), smooth(ramp(f, SLIDE13[1] + 4, SLIDE13[1] + 14)));
    if (f >= PAT13 - 4 && f < PAT13 + 6) R = up3(pocket, 0.02 + 0.03 * Math.abs(Math.sin((f - PAT13) * 0.6))); }
  else { const lid = kidLidW(13, f); R = side3(cam, lid, 0.15); L = side3(cam, lid, -0.15); }
  arm3d(out, cam, "kid", p, s.fo, 1, R, f); arm3d(out, cam, "kid", p, s.fo, -1, L, f);
  if (card) heldScan(out, "dracaufeu", up3(card, 0.05), 0.088);
};
const s14 = (out: Stage, cam: CamInfo, f: number) => {
  const p = srP(SS.max), s = person(out, cam, "maxime", p, f, { expr: f >= WINK14 ? "grin" : "smile", blink: f >= WINK14 && f < WINK14 + 8 ? 1 : undefined }, [WINK14]); if (!s) return;
  const c = srBoxC(14, f);
  if (f < ENV14[1]) { const h = lerp3(chestAt(cam, "maxime", p, s.fo, 0.5, 0.15), up3(c, 0.08), smooth(ramp(f, ENV14[0], ENV14[1])));
    both(out, cam, "maxime", p, s.fo, h, 0.08, f); held(out, "envelope", 400, 200, (pp) => art2.envelope(pp, 400, 200), h, 0.22, 0.11); }
  else if (f < LID14[1] + 8) both(out, cam, "maxime", p, s.fo, srLidW(14, f), 0.15, f, 0.01);
  else rest2(out, cam, "maxime", p, s.fo, f);
};

export const stage = (id: number, f: number, cam: CamInfo): Stage => {
  const out: Stage = { places: [], fx: [], props: {} };
  LNAME = SHOTS[id - 1].light; SUN = cam.sun.clone();
  const S: Record<number, (o: Stage, c: CamInfo, f: number) => void> = { 1: s01, 2: s02, 3: s03, 4: s04, 5: s05, 6: s06, 7: s07, 8: s08, 9: s09, 10: s10, 11: s11, 12: s12, 13: s13, 14: s14 };
  S[id](out, cam, f);
  return out;
};
void art; void tier; void fxPuff; void SKIN; void easeOut; void holdHand; void glowAt; void tcardFx; void blob; void fxBurst; void fxSplash; void fxRing;
