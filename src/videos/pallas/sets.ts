// The sets of the Pallas reel (the tournament hall, the plaza, the card shop), built once
// (static scenery batched per material) plus the moving pieces as their own objects. People and FX are flat cards placed by cast.ts. Positions come from plan.json.
// Import note: water and stoneHD come from the engine paint module.
import * as THREE from "three";
import { Batch, V, lam, boxGeo, quad, tri } from "../../engine/geo";
import { ctex, rep, grassHD, planksHD, roofHD, beam, jit, brick, water, stoneHD } from "../../engine/paint";
import { Pen } from "../../engine/toon";
import { untone } from "../../engine/shade";
import { NOINK } from "../../engine/ink";
import * as A2 from "./art2";
import { V3, obj, ORIGIN, HL, SH, CW, CH, DT } from "./story";
import { TCG_IMG } from "./art";

// ---------------- painted textures ----------------
const U = (r: () => number, a: number, b: number) => a + (b - a) * r();
const blot = (g: CanvasRenderingContext2D, r: () => number, W: number, H: number, n: number, rgb: string, a: number, s: number) => {
  for (let i = 0; i < n; i++) {
    const x = U(r, 0, W), y = U(r, 0, H), rad = U(r, 0.3, 1) * s, gr = g.createRadialGradient(x, y, 0, x, y, rad);
    gr.addColorStop(0, `rgba(${rgb},${a})`); gr.addColorStop(1, `rgba(${rgb},0)`); g.fillStyle = gr; g.fillRect(x - rad, y - rad, 2 * rad, 2 * rad);
  }
};
export const asphalt = (key = "asphalt", base = "#5f5d66") => ctex(key, 1024, 1024, (g, r) => {
  g.fillStyle = base; g.fillRect(0, 0, 1024, 1024);
  blot(g, r, 1024, 1024, 40, "40,38,48", 0.18, 160); blot(g, r, 1024, 1024, 25, "150,145,150", 0.08, 140);
  for (let i = 0; i < 2600; i++) { g.fillStyle = r() > 0.5 ? "rgba(255,255,255,0.14)" : "rgba(0,0,0,0.18)"; g.fillRect(U(r, 0, 1024), U(r, 0, 1024), 2, 2); }
  g.strokeStyle = "rgba(30,28,36,0.45)"; g.lineWidth = 2;
  for (let i = 0; i < 5; i++) { let x = U(r, 0, 1024), y = U(r, 0, 1024); g.beginPath(); g.moveTo(x, y); for (let k = 0; k < 6; k++) { x += U(r, -40, 40); y += U(r, 10, 50); g.lineTo(x, y); } g.stroke(); }
});
/** concrete slabs with dark seams every tile (one texture = 2 x 2 slabs) */
export const concrete = (key = "concrete", base = "#d9d1c3") => ctex(key, 512, 512, (g, r) => {
  for (let i = 0; i < 2; i++) for (let j = 0; j < 2; j++) { g.fillStyle = jit(r, base, 0.04, 3, 0.1); g.fillRect(i * 256, j * 256, 256, 256); }
  blot(g, r, 512, 512, 18, "120,110,95", 0.08, 90);
  g.fillStyle = "rgba(70,62,58,0.55)";
  for (const k of [0, 256]) { g.fillRect(k, 0, 3, 512); g.fillRect(0, k, 512, 3); }
});
export const stucco = (key: string, base: string) => ctex("stucco" + key, 512, 512, (g, r) => {
  g.fillStyle = base; g.fillRect(0, 0, 512, 512);
  blot(g, r, 512, 512, 22, "255,255,255", 0.09, 110); blot(g, r, 512, 512, 18, "110,85,60", 0.06, 110);
  for (let i = 0; i < 900; i++) { g.fillStyle = "rgba(90,70,50,0.08)"; g.fillRect(U(r, 0, 512), U(r, 0, 512), 2, 2); }
});
const glassTex = () => ctex("glass", 256, 256, (g) => {
  const gr = g.createLinearGradient(0, 0, 0, 256); gr.addColorStop(0, "#9fd0f2"); gr.addColorStop(1, "#3f78b4");
  g.fillStyle = gr; g.fillRect(0, 0, 256, 256);
  g.fillStyle = "rgba(255,255,255,0.35)";
  g.beginPath(); g.moveTo(40, 256); g.lineTo(110, 256); g.lineTo(220, 0); g.lineTo(150, 0); g.fill();
  g.beginPath(); g.moveTo(140, 256); g.lineTo(160, 256); g.lineTo(256, 30); g.lineTo(256, 0); g.fill();
  g.fillStyle = "rgba(30,40,60,0.6)"; g.fillRect(0, 0, 256, 6); g.fillRect(0, 250, 256, 6); g.fillRect(0, 0, 6, 256); g.fillRect(250, 0, 6, 256);
});
const ribbed = () => ctex("rollup", 256, 256, (g) => {
  g.fillStyle = "#c7cbd2"; g.fillRect(0, 0, 256, 256);
  for (let y = 0; y < 256; y += 16) { g.fillStyle = "rgba(60,64,76,0.45)"; g.fillRect(0, y, 256, 3); g.fillStyle = "rgba(255,255,255,0.35)"; g.fillRect(0, y + 3, 256, 2); }
});
const truckSide = () => ctex("truckSide", 1024, 512, (g, r) => {
  g.fillStyle = "#f4f2ee"; g.fillRect(0, 0, 1024, 512);
  blot(g, r, 1024, 512, 10, "150,140,130", 0.07, 160);
  g.fillStyle = "#2f7fbf"; g.fillRect(0, 330, 1024, 46); g.fillStyle = "#f2a33a"; g.fillRect(0, 388, 1024, 18);
  g.fillStyle = "rgba(60,60,70,0.35)"; for (let x = 0; x < 1024; x += 128) g.fillRect(x, 0, 3, 512);
  g.fillStyle = "rgba(60,60,70,0.5)"; g.fillRect(0, 0, 1024, 5); g.fillRect(0, 507, 1024, 5);
});
const cardboard = () => ctex("cardboard", 256, 256, (g, r) => {
  g.fillStyle = "#c99a62"; g.fillRect(0, 0, 256, 256); blot(g, r, 256, 256, 8, "90,60,30", 0.08, 70);
  g.fillStyle = "#e9d7a8"; g.fillRect(112, 0, 32, 256); g.fillStyle = "rgba(90,60,30,0.5)"; g.fillRect(0, 0, 256, 4); g.fillRect(0, 0, 4, 256);
});
const tiles = () => ctex("tiles", 512, 512, (g, r) => {
  for (let i = 0; i < 4; i++) for (let j = 0; j < 4; j++) { g.fillStyle = jit(r, (i + j) % 2 ? "#c9d1d9" : "#d6dde4", 0.03, 2, 0.1); g.fillRect(i * 128, j * 128, 128, 128); }
  g.fillStyle = "rgba(70,80,95,0.5)"; for (let k = 0; k < 512; k += 128) { g.fillRect(k, 0, 3, 512); g.fillRect(0, k, 512, 3); }
});
const rackTex = () => ctex("rack", 256, 512, (g) => {
  g.fillStyle = "#2b313d"; g.fillRect(0, 0, 256, 512);
  for (let y = 16; y < 512; y += 40) {
    g.fillStyle = "#3a4252"; g.fillRect(14, y, 228, 30);
    g.fillStyle = "#1c2129"; for (let x = 24; x < 170; x += 10) g.fillRect(x, y + 8, 5, 14);
    g.fillStyle = "rgba(255,255,255,0.12)"; g.fillRect(14, y, 228, 3);
  }
  g.fillStyle = "#151920"; g.fillRect(0, 0, 10, 512); g.fillRect(246, 0, 10, 512);
});
const siding = (key: string, base: string) => ctex("siding" + key, 512, 512, (g, r) => {
  for (let y = 0; y < 512; y += 32) { g.fillStyle = jit(r, base, 0.03, 2, 0.08); g.fillRect(0, y, 512, 32); g.fillStyle = "rgba(40,50,70,0.35)"; g.fillRect(0, y + 29, 512, 3); g.fillStyle = "rgba(255,255,255,0.2)"; g.fillRect(0, y, 512, 2); }
});
const carpet = () => ctex("carpet", 256, 256, (g, r) => { g.fillStyle = "#9c2f3a"; g.fillRect(0, 0, 256, 256); blot(g, r, 256, 256, 12, "60,10,20", 0.12, 60); });
/** lit storefront lettering on a transparent canvas (plain bold type, not a logo) */
const letters = (big: string, small: string, col: string) => ctex("letters" + big + small, 1600, 200, (g) => {
  g.fillStyle = col; g.textBaseline = "middle";
  let x = 40;
  if (big) { g.font = "900 150px Arial Black, Arial, sans-serif"; g.fillText(big, x, 104); x += g.measureText(big).width + 40; }
  g.font = `700 ${big ? 78 : 110}px Arial, sans-serif`;
  const w = g.measureText(small).width;
  if (!big) x = (1600 - w) / 2;
  g.fillText(small, x, 108);
});
const trunkTex = () => ctex("palmTrunk", 128, 256, (g) => {
  g.fillStyle = "#a07850"; g.fillRect(0, 0, 128, 256);
  for (let y = 0; y < 256; y += 22) { g.fillStyle = "rgba(70,45,25,0.5)"; g.fillRect(0, y, 128, 5); g.fillStyle = "rgba(255,230,190,0.18)"; g.fillRect(0, y + 6, 128, 3); }
});

// ---------------- materials ----------------
const M = {
  asphalt: () => lam("asphalt", () => ({ map: rep(asphalt(), 1, 1) })),
  lot: () => lam("lot", () => ({ map: asphalt("lotA", "#8a8790") })),
  walk: () => lam("walk", () => ({ map: concrete() })),
  curb: () => lam("curb", () => ({ color: "#e6e0d4" })),
  white: () => lam("white", () => ({ color: "#f3f1ec" })),
  dark: () => lam("dark", () => ({ color: "#2c2a33" })),
  tyre: () => lam("tyre", () => ({ color: "#26242b" })),
  hub: () => lam("hub", () => ({ color: "#b9bec6" })),
  glass: () => lam("glass", () => ({ map: glassTex() })),
  line: () => lam("line", () => ({ color: "#f1e9cf" })),
  yline: () => lam("yline", () => ({ color: "#f2c84a" })),
  wood: () => lam("wood", () => ({ map: beam() })),
  leaf: () => { const m = lam("leaf", () => ({ color: "#4fa548", side: THREE.DoubleSide })); return m; },
  leaf2: () => lam("leaf2", () => ({ color: "#3d8f45", side: THREE.DoubleSide })),
  bush: () => lam("bush", () => ({ color: "#5aa64a" })),
  trunk: () => lam("trunk", () => ({ map: trunkTex() })),
  pole: () => lam("pole", () => ({ color: "#5b6170" })),
};
const sign = (tex: THREE.Texture) => new THREE.MeshBasicMaterial({ map: tex, toneMapped: true });

/** cached two-tone Lambert colour (for the separate meshes that are not batched) */
const twoToneLam = (col: string) => lam("tt" + col, () => ({ color: col }));

// ---------------- small builders ----------------
// ---- coplanar-face audit (anti z-fighting): every box and floor quad is recorded; buildSets warns about any two faces
// that lie in the same plane, face the same way and overlap: the GPU can't tell which is in front, so they flicker as the camera
// moves (the Monaco v1 "glitch"). Fix by moving one face 2-5 mm (or trimming the box), never by ignoring the warning.
type Face = { ax: number; c: number; dir: number; r: [number, number, number, number]; set: string; id: number; where: string };
const FACES: Face[] = []; let SETL = "", BOXN = 0;
const INSET = [0, 4, 8, 1, 5, 9, 2, 6, 3, 7].map((i) => 0.0005 + i * 0.00045); // ten insets 0.5-4.6 mm, each 0.45 mm apart
const recBox = (x0: number, y0: number, z0: number, x1: number, y1: number, z1: number, where: string) => {
  const id = ++BOXN, lo = [x0, y0, z0], hi = [x1, y1, z1];
  for (let ax = 0; ax < 3; ax++) {
    const u = (ax + 1) % 3, v = (ax + 2) % 3, r: [number, number, number, number] = [lo[u], hi[u], lo[v], hi[v]];
    if (hi[u] - lo[u] < 1e-6 || hi[v] - lo[v] < 1e-6) continue;
    FACES.push({ ax, c: lo[ax], dir: -1, r, set: SETL, id, where }, { ax, c: hi[ax], dir: 1, r, set: SETL, id, where });
  }
};
const near = (a: number, b: number) => Math.abs(a - b) < 4e-4;
/** would a box lo..hi put a face in the plane of an existing same-facing face of this set, overlapping it? */
const clashes = (lo: THREE.Vector3, hi: THREE.Vector3) => {
  const L = [lo.x, lo.y, lo.z], H = [hi.x, hi.y, hi.z];
  for (const f of FACES) {
    if (f.set !== SETL) continue;
    const c = f.dir > 0 ? H[f.ax] : L[f.ax]; if (!near(c, f.c)) continue;
    const u = (f.ax + 1) % 3, v = (f.ax + 2) % 3;
    if (Math.min(H[u], f.r[1]) - Math.max(L[u], f.r[0]) > 1e-4 && Math.min(H[v], f.r[3]) - Math.max(L[v], f.r[2]) > 1e-4) return true;
  }
  return false;
};
export const coplanarReport = (): string[] => {
  const out: string[] = [], key = (f: Face) => `${f.set}|${f.ax}|${f.dir}|${Math.round(f.c * 2000)}`, bins = new Map<string, Face[]>();
  for (const f of FACES) { const k = key(f); const l = bins.get(k); if (l) l.push(f); else bins.set(k, [f]); }
  for (const l of bins.values()) for (let i = 0; i < l.length; i++) for (let j = i + 1; j < l.length; j++) {
    const a = l[i], b = l[j]; if (a.id === b.id || !near(a.c, b.c) || (a.ax === 1 && a.dir < 0 && Math.abs(a.c) < 1e-3)) continue; // bottoms resting on the floor are never seen
    const ou = Math.min(a.r[1], b.r[1]) - Math.max(a.r[0], b.r[0]), ov = Math.min(a.r[3], b.r[3]) - Math.max(a.r[2], b.r[2]);
    if (ou > 1e-4 && ov > 1e-4) out.push(`[coplanar] ${a.set}: ${"xyz"[a.ax]}=${a.c.toFixed(3)} (${a.dir > 0 ? "+" : "-"}) ${a.where} / ${b.where}, overlap ${(ou * 100).toFixed(0)}x${(ov * 100).toFixed(0)} cm`);
  }
  return out;
};
const where = () => { const l = (new Error().stack ?? "").split("\n")[3] ?? ""; const m = l.match(/:(\d+):\d+\)?$/); return m ? "sets.ts:" + m[1] : "?"; };
const box = (b: Batch, m: THREE.Material, x0: number, y0: number, z0: number, x1: number, y1: number, z1: number, tile = 0) => {
  const lo = V(Math.min(x0, x1), Math.min(y0, y1), Math.min(z0, z1)), hi = V(Math.max(x0, x1), Math.max(y0, y1), Math.max(z0, z1));
  // every box is pulled in by a few tenths of a millimetre to 3 mm (never on a floor-standing bottom), choosing the first inset
  // whose faces don't line up with any face already built in this set, so no two faces ever share a plane
  const L0 = lo.clone(), H0 = hi.clone();
  for (let t = 0; t < INSET.length; t++) {
    const k = INSET[(BOXN + t) % INSET.length], e = [H0.x - L0.x, H0.y - L0.y, H0.z - L0.z].map((d) => Math.min(k, d / 5));
    lo.set(L0.x + e[0], L0.y > 1e-4 ? L0.y + e[1] : L0.y, L0.z + e[2]); hi.set(H0.x - e[0], H0.y - e[1], H0.z - e[2]);
    if (!clashes(lo, hi)) break;
  }
  recBox(lo.x, lo.y, lo.z, hi.x, hi.y, hi.z, where());
  b.add(boxGeo(lo, hi, tile), m);
};
const up = (b: Batch, m: THREE.Material, x0: number, x1: number, z0: number, z1: number, y: number, tile: number) => {
  FACES.push({ ax: 1, c: y, dir: 1, r: [Math.min(z0, z1), Math.max(z0, z1), Math.min(x0, x1), Math.max(x0, x1)], set: SETL, id: ++BOXN, where: where() });
  b.add(quad(V(x0, y, z1), V(x1, y, z1), V(x1, y, z0), V(x0, y, z0), (x1 - x0) / tile, (z1 - z0) / tile), m);
};
const cyl = (b: Batch, m: THREE.Material, x: number, y: number, z: number, r0: number, r1: number, h: number, seg = 14, rot?: THREE.Euler) => {
  const g = new THREE.CylinderGeometry(r1, r0, h, seg); g.translate(0, h / 2, 0);
  const mx = new THREE.Matrix4().compose(V(x, y, z), new THREE.Quaternion().setFromEuler(rot ?? new THREE.Euler()), V(1, 1, 1));
  b.add(g, m, mx);
};
const sph = (b: Batch, m: THREE.Material, x: number, y: number, z: number, r: number, sy = 1) => {
  const g = new THREE.SphereGeometry(r, 16, 12); g.scale(1, sy, 1); g.translate(x, y, z); b.add(g, m);
};
const bush = (b: Batch, x: number, y: number, z: number, s = 1) => {
  for (const [dx, dy, dz, r] of [[0, 0.45, 0, 0.6], [0.5, 0.35, 0.15, 0.45], [-0.48, 0.38, -0.1, 0.48], [0.1, 0.75, -0.1, 0.42]]) sph(b, M.bush(), x + dx * s, y + dy * s, z + dz * s, r * s);
};
/** palm: curved ringed trunk + 9 arching fronds (double-sided ribbons) */
const palm = (b: Batch, x: number, y: number, z: number, h: number, seed = 1) => {
  const lean = 0.25 + 0.2 * Math.sin(seed * 3.1), dir = seed * 1.7;
  const n = 6, pts: THREE.Vector3[] = [];
  for (let i = 0; i <= n; i++) { const u = i / n; pts.push(V(x + Math.cos(dir) * lean * u * u * h * 0.25, y + h * u, z + Math.sin(dir) * lean * u * u * h * 0.25)); }
  for (let i = 0; i < n; i++) {
    const a = pts[i], c = pts[i + 1], r0 = 0.24 - 0.09 * (i / n), r1 = 0.24 - 0.09 * ((i + 1) / n);
    const g = new THREE.CylinderGeometry(r1, r0, a.distanceTo(c), 10); g.translate(0, a.distanceTo(c) / 2, 0);
    const q = new THREE.Quaternion().setFromUnitVectors(V(0, 1, 0), c.clone().sub(a).normalize());
    b.add(g, M.trunk(), new THREE.Matrix4().compose(a, q, V(1, 1, 1)));
  }
  const top = pts[n];
  sph(b, M.trunk(), top.x, top.y, top.z, 0.32, 0.8);
  for (let k = 0; k < 9; k++) {
    const az = (k / 9) * Math.PI * 2 + seed, L = 3.0 + 0.5 * Math.sin(k * 2.3 + seed), lift = 0.55 + 0.25 * Math.sin(k * 1.7);
    const S = 10, pos: number[] = [], idx: number[] = [];
    for (let i = 0; i <= S; i++) {
      const u = i / S, d = L * u, yy = lift * Math.sin(Math.PI * u * 0.8) * 1.6 - 1.7 * u * u, w = 0.42 * Math.sin(Math.PI * Math.min(1, u * 1.15)) + 0.02;
      const cx = top.x + Math.cos(az) * d, cz = top.z + Math.sin(az) * d, px = -Math.sin(az) * w, pz = Math.cos(az) * w;
      pos.push(cx + px, top.y + yy + 0.05 * w, cz + pz, cx - px, top.y + yy + 0.05 * w, cz - pz);
      if (i) { const o = (i - 1) * 2; idx.push(o, o + 2, o + 1, o + 1, o + 2, o + 3); }
    }
    const g = new THREE.BufferGeometry(); g.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3)); g.setIndex(idx); g.computeVertexNormals();
    b.add(g, k % 2 ? M.leaf() : M.leaf2());
  }
};
const lamp = (b: Batch, x: number, y: number, z: number, armDir: number) => {
  cyl(b, M.pole(), x, y, z, 0.09, 0.07, 6.2, 10);
  box(b, M.pole(), x, y + 6.0, z - 0.05, x + armDir * 1.6, y + 6.12, z + 0.05);
  box(b, M.dark(), x + armDir * 1.3, y + 5.75, z - 0.2, x + armDir * 1.9, y + 6.0, z + 0.2);
};
/** parked car along x: centre (x, z), colour, heading sign */
const car = (b: Batch, x: number, z: number, col: string) => {
  const m = lam("car" + col, () => ({ color: col }));
  box(b, m, x - 2.2, 0.35, z - 0.9, x + 2.2, 1.05, z + 0.9);
  box(b, m, x - 1.2, 1.05, z - 0.82, x + 0.9, 1.6, z + 0.82);
  box(b, M.glass(), x - 1.1, 1.08, z - 0.84, x + 0.8, 1.52, z + 0.84);
  for (const dx of [-1.4, 1.4]) for (const dz of [-0.85, 0.85]) cyl(b, M.tyre(), x + dx, 0.36, z + dz - 0.12 * Math.sign(dz), 0.36, 0.36, 0.24, 14, new THREE.Euler(Math.PI / 2, 0, 0));
};
const wheels = (b: Batch, xs: number[], zs: number[], r: number) => {
  for (const x of xs) for (const z of zs) {
    cyl(b, M.tyre(), x, r, z - 0.16, r, r, 0.32, 16, new THREE.Euler(Math.PI / 2, 0, 0));
    cyl(b, M.hub(), x, r, z + Math.sign(z) * 0.18 - 0.03, r * 0.45, r * 0.45, 0.06, 12, new THREE.Euler(Math.PI / 2, 0, 0));
  }
};



const canvasMat = (w: number, h: number) => {
  const cv = document.createElement("canvas"); cv.width = w; cv.height = h;
  const tex = new THREE.CanvasTexture(cv); tex.colorSpace = THREE.SRGBColorSpace; tex.anisotropy = 8;
  return { tex, g: cv.getContext("2d")!, key: "" };
};
/** an axis box with a rotation about z (and x), centred at (cx, cy, cz) */
const slab = (b: Batch, m: THREE.Material, cx: number, cy: number, cz: number, sx: number, sy: number, sz: number, rz = 0, rx = 0) =>
  b.add(new THREE.BoxGeometry(sx, sy, sz), m, new THREE.Matrix4().compose(V(cx, cy, cz), new THREE.Quaternion().setFromEuler(new THREE.Euler(rx, 0, rz)), V(1, 1, 1)));
const C = (col: string) => lam("c" + col, () => ({ color: col }));
const mesh = (g: THREE.BufferGeometry, m: THREE.Material | THREE.Material[], parent: THREE.Object3D, x = 0, y = 0, z = 0) => { const o = new THREE.Mesh(g, m); o.position.set(x, y, z); parent.add(o); return o; };
const local = (set: keyof typeof ORIGIN, id: string) => { const o = obj(set, id), g = ORIGIN[set]; return { p: [o.p[0] - g[0], o.p[1] - g[1], o.p[2] - g[2]] as V3, s: o.s }; };

type Canvas = { tex: THREE.CanvasTexture; g: CanvasRenderingContext2D; key: string };
export type Sets = { groups: Record<string, THREE.Group>; props: Record<string, THREE.Object3D>; boardC: Canvas; monC: Canvas; phoneC: Canvas; sheetC: Canvas; cams: { g: THREE.Group; head: THREE.Group }[] };
export const NCAM = 7;
export const BURST = ["mtg_hogaak", "mtg_brainstorm", "mtg_fow", "mtg_usea", "mtg_wasteland", "mtg_ponder", "mtg_loam", "mtg_darkdepths"];

const stucco2 = (key: string, base: string) => ctex("stuc2" + key, 512, 512, (g, r) => { g.fillStyle = base; g.fillRect(0, 0, 512, 512); blot(g, r, 512, 512, 20, "255,255,255", 0.08, 110); blot(g, r, 512, 512, 14, "120,80,50", 0.05, 110); });
const stripes = (a: string, b: string) => ctex("stripes" + a + b, 256, 64, (g) => { for (let i = 0; i < 8; i++) { g.fillStyle = i % 2 ? a : b; g.fillRect(i * 32, 0, 32, 64); } });
const paintWall = (key: string, base: string) => ctex("wall" + key, 512, 512, (g, r) => { g.fillStyle = base; g.fillRect(0, 0, 512, 512); blot(g, r, 512, 512, 14, "255,255,255", 0.06, 120); blot(g, r, 512, 512, 10, "80,70,60", 0.04, 120); });
const oakFloor = () => ctex("oakFloor", 512, 512, (g, r) => { for (let i = 0; i < 8; i++) { g.fillStyle = jit(r, "#e2b884", 0.05, 3, 0.1); g.fillRect(0, i * 64, 512, 64); g.fillStyle = "#b8865a"; g.fillRect(0, i * 64 + 61, 512, 3); for (let k = 0; k < 2; k++) g.fillRect(((i * 173 + k * 256) % 512), i * 64, 3, 64); } });
const marble = () => ctex("marble", 512, 512, (g, r) => { g.fillStyle = "#f6f1e8"; g.fillRect(0, 0, 512, 512); g.strokeStyle = "rgba(200,180,150,0.35)"; g.lineWidth = 2; for (let i = 0; i < 9; i++) { g.beginPath(); let x = r() * 512, y = 0; g.moveTo(x, y); while (y < 512) { x += (r() - 0.5) * 40; y += 30; g.lineTo(x, y); } g.stroke(); } g.fillStyle = "rgba(160,140,110,0.4)"; g.fillRect(0, 0, 512, 2); g.fillRect(0, 0, 2, 512); });
const pavers = (key: string, a: string, b: string) => ctex("pavers" + key, 512, 512, (g, r) => { for (let i = 0; i < 4; i++) for (let j = 0; j < 8; j++) { g.fillStyle = jit(r, (i + j) % 3 ? a : b, 0.04, 2, 0.1); g.fillRect(i * 128 + (j % 2) * 64, j * 64, 126, 62); g.fillRect(i * 128 + (j % 2) * 64 - 512, j * 64, 126, 62); } });
const ribs = (base: string) => ctex("ribs" + base, 256, 256, (g) => { g.fillStyle = base; g.fillRect(0, 0, 256, 256); for (let x = 0; x < 256; x += 32) { g.fillStyle = "rgba(40,60,90,0.25)"; g.fillRect(x, 0, 6, 256); g.fillStyle = "rgba(255,255,255,0.25)"; g.fillRect(x + 6, 0, 4, 256); } });
const canvasMat2 = (w: number, h: number): Canvas => canvasMat(w, h);

export const buildSets = (root: THREE.Object3D): Sets => {
  const groups: Record<string, THREE.Group> = {};
  const G = (name: string, o: V3) => { const g = new THREE.Group(); g.position.set(...o); root.add(g); groups[name] = g; return g; };
  const plane = (w: number, h: number, m: THREE.Material, parent: THREE.Object3D, x: number, y: number, z: number, ry = 0) => { const o = mesh(new THREE.PlaneGeometry(w, h), m, parent, x, y, z); o.rotation.y = ry; return o; };
  const lamC = (tex: THREE.Texture, transparent = false) => new THREE.MeshBasicMaterial({ map: tex, transparent, alphaTest: transparent ? 0.5 : 0, side: THREE.DoubleSide }); // decals unlit: full brightness
  const tex = (key: string, W: number, H: number, draw: (p: Pen) => void) => ctex(key, W, H, (g) => draw(new Pen(g)));
  const white = C("#f6f3ec"), cream = C("#fbf3dc"), gold = C("#e2b032"), oak = C("#c98a4e"), red = C("#d8322f"), skyB = C("#6fb8e8");
  const MATS: [string, string][] = [["#3f8fe8", "#2f5fb8"], ["#3fa55a", "#2f7a44"], ["#e2453c", "#a82a2a"], ["#f2a33a", "#b86a1a"], ["#2f9a9a", "#1f6a6a"], ["#f28ab0", "#c05a84"]];
  /** a bar-height match table: round foot, pedestal, white top, playmat */
  const table = (b: Batch, parent: THREE.Object3D, x: number, z: number, y0: number, mat: number) => {
    const [tw, td] = HL.tab, T = y0 + HL.top;
    cyl(b, C("#3f5fa8"), x, y0, z, 0.3, 0.28, 0.03, 20); cyl(b, C("#f2c23a"), x, y0 + 0.03, z, 0.05, 0.05, HL.top - 0.08, 12);
    box(b, white, x - tw / 2, T - 0.05, z - td / 2, x + tw / 2, T, z + td / 2); box(b, C("#2f78d8"), x - tw / 2 - 0.006, T - 0.045, z - td / 2 - 0.006, x + tw / 2 + 0.006, T - 0.012, z + td / 2 + 0.006);
    const [c, d] = MATS[mat % MATS.length], m = plane(tw - 0.1, td - 0.1, lamC(tex("mat" + mat, 860, 600, (p) => A2.playmat(p, 860, 600, c, d))), parent, x, T + 0.004, z); m.rotation.set(-Math.PI / 2, 0, 0);
  };
  const shelf = (b: Batch, parent: THREE.Object3D, x: number, z: number, w: number, h: number, ry: number, seed: number) => { // a shelf unit facing +z (ry 0), +x (ry PI/2), -x (ry -PI/2)
    const dx = Math.abs(Math.sin(ry)) > 0.5 ? 0.4 : w, dz = dx === 0.4 ? w : 0.4; box(b, oak, x - dx / 2, 0, z - dz / 2, x + dx / 2, h, z + dz / 2);
    plane(w - 0.08, h - 0.16, lamC(tex("shelf" + seed, 700, 900, (p) => A2.shelfFace(p, 700, 900, seed))), parent, x + Math.sin(ry) * 0.212, h / 2 + 0.04, z + Math.cos(ry) * 0.212, ry);
  };
  const plant = (b: Batch, x: number, z: number, s2 = 1) => { cyl(b, C("#e2683a"), x, 0, z, 0.22 * s2, 0.28 * s2, 0.45 * s2, 14); for (let k = 0; k < 7; k++) { const a = k * 0.9; sph(b, C(k % 2 ? "#3f9a45" : "#4fb84f"), x + 0.28 * s2 * Math.cos(a), (0.9 + 0.22 * (k % 3)) * s2, z + 0.28 * s2 * Math.sin(a), 0.3 * s2, 0.85); } };

  // ===================== THE HALL =====================
  SETL = "hall";
  const hl = G("hall", ORIGIN.hall);
  let b = new Batch();
  const [x0, x1, z0, z1] = HL.room, RH = HL.h, SY = HL.stage_y;
  up(b, lam("hallFloor", () => ({ map: rep(oakFloor(), 1, 1) })), x0, x1, z0, z1, 0, 2.2);
  up(b, lam("hallAisle", () => ({ map: carpet() })), -0.55, 0.55, 0.3, z1 - 0.6, 0.005, 1.2);
  const wall = lam("hallWall", () => ({ map: rep(stucco("hall", "#fbeecb"), 1, 1) })), dado = C("#6fb8e8");
  const W = (a: number, c: number, e: number, g: number) => { box(b, dado, a, 0, e, c, 1.1, g); box(b, wall, a, 1.1, e, c, RH, g, 3); };
  W(x0, x1, z0 - 0.2, z0); W(x0 - 0.2, x0, z0, z1); W(x1, x1 + 0.2, z0, z1); W(x0, x1, z1, z1 + 0.2);
  box(b, gold, x0 + 0.004, 1.06, z0 + 0.3, x0 + 0.03, 1.14, z1 - 0.3); box(b, gold, x1 - 0.03, 1.06, z0 + 0.3, x1 - 0.004, 1.14, z1 - 0.3);
  slab(b, C("#fdf8ea"), 0, RH + 0.06, (z0 + z1) / 2, x1 - x0 + 0.4, 0.12, z1 - z0 + 0.4);
  for (let z = -7.5; z < z1; z += 3) { slab(b, C("#f2d9a0"), 0, RH - 0.14, z, x1 - x0 - 0.02, 0.16, 0.14); }
  for (const x of [-4.6, 0.01, 4.6]) slab(b, C("#f2d9a0"), x, RH - 0.34, (z0 + z1) / 2, 0.12, 0.12, z1 - z0 - 0.1);
  // stage
  const [sx0, sx1, sz0, sz1] = HL.stage;
  box(b, oak, sx0, 0, sz0, sx1, SY - 0.02, sz1); box(b, lam("stageTop", () => ({ map: rep(oakFloor(), 1, 1) })), sx0 - 0.02, SY - 0.02, sz0, sx1 + 0.02, SY, sz1 + 0.02, 2);
  cyl(b, C("#2f78d8"), 0, SY + 0.001, -6.75, 1.3, 1.3, 0.008, 44); cyl(b, gold, 0, SY + 0.009, -6.75, 1.12, 1.12, 0.004, 44); cyl(b, C("#4f9aec"), 0, SY + 0.013, -6.75, 1.02, 1.02, 0.004, 44);
  for (const sd of [-1, 1]) for (let i = 0; i < 3; i++) box(b, C(["#f2a33a", "#3fa55a", "#f28ab0"][i]), sd * 1.9 - 0.2 + 0.03 * i, SY + i * 0.22, -5.9 - 0.2, sd * 1.9 + 0.2 - 0.03 * i, SY + i * 0.22 + 0.215, -5.9 + 0.15); box(b, red, sx0, 0, sz1 + 0.02, sx1, SY - 0.05, sz1 + 0.05); box(b, gold, sx0, SY - 0.08, sz1 + 0.05, sx1, SY - 0.05, sz1 + 0.06);
  for (const sd of [-1, 1]) for (let i = 0; i < 5; i++) cyl(b, C(i % 2 ? "#c0282c" : "#d8322f"), sd * (2.45 + i * 0.3), SY, z0 + 0.22, 0.17, 0.17, 5.4, 14); // drapes
  for (const sd of [-1, 1]) { box(b, gold, sd * 3.05 - 0.75, SY + 5.4, z0 + 0.02, sd * 3.05 + 0.75, SY + 5.52, z0 + 0.42); plant(b, sd * 4.4, -5.0, 1.1); }
  box(b, gold, HL.board[0] - HL.board_size[0] / 2 - 0.1, HL.board[1] - HL.board_size[1] / 2 - 0.1, z0 + 0.002, HL.board[0] + HL.board_size[0] / 2 + 0.1, HL.board[1] + HL.board_size[1] / 2 + 0.1, z0 + 0.03);
  table(b, hl, HL.final[0], HL.final[1], SY, 0); table(b, hl, HL.semi[0], HL.semi[1], 0, 1);
  HL.cols.forEach(([x, z], i) => table(b, hl, x, z, 0, i + 1)); table(b, hl, HL.doubt_t[0], HL.doubt_t[1], 0, 0); table(b, hl, HL.nerv_t[0], HL.nerv_t[1], 0, 2); table(b, hl, HL.last_t[0], HL.last_t[1], 0, 3);
  // stream camera over the semifinal table
  cyl(b, C("#e2352f"), -1.5, 0, -1.6, 0.16, 0.16, 0.05, 16); cyl(b, C("#3f5fa8"), -1.5, 0.05, -1.6, 0.035, 0.03, 2.45, 10); slab(b, C("#3f5fa8"), -1.35, 2.48, -1.5, 0.36, 0.05, 0.05, 0); box(b, C("#2f4a8a"), -1.3, 2.28, -1.6, -1.06, 2.46, -1.3); cyl(b, C("#1d2a4a"), -1.18, 2.2, -1.42, 0.06, 0.07, 0.08, 14);
  // vendor stalls and shelves along the walls
  for (const [z, k] of [[-3.6, 1], [0.2, 2], [4.0, 3], [7.8, 4], [11.6, 5]] as [number, number][]) {
    for (const sd of [-1, 1]) { if (sd < 0 && (k === 2 || k === 3)) continue;
      shelf(b, hl, sd * 6.75, z, 2.4, 2.3, sd < 0 ? Math.PI / 2 : -Math.PI / 2, k * 2 + (sd > 0 ? 1 : 0));
      box(b, lam("awn" + k + sd, () => ({ map: stripes(["#e2453c", "#3f8fe8", "#3fa55a", "#f2a33a", "#e2453c"][k - 1], "#ffffff") })), sd * 6.1 - 0.55, 2.5, z - 1.35, sd * 6.1 + 0.55, 2.56, z + 1.35);
      plane(2.2, 0.4, lamC(tex("stall" + k + sd, 1100, 200, (p) => A2.shopSign(p, 1100, 200, ["SINGLES", "SLEEVES", "PLAYMATS", "BUY & SELL", "BOOSTERS"][k - 1], ["#d8322f", "#2f78d8", "#2f9a55", "#e2861a", "#d8322f"][k - 1])), true), hl, sd * 6.96, 2.85, z, sd < 0 ? Math.PI / 2 : -Math.PI / 2); }
  }
  // judge booth: a striped backdrop, the monitor, the red desk
  const [bx, bz] = HL.booth, MO = HL.mon, [mw, mh] = HL.mon_size, [dx, dz] = HL.desk;
  box(b, lam("booth", () => ({ map: stripes("#fbf7ee", "#4fb06a") })), bx - 1.5, 0, bz - 0.1, bx + 1.5, 3.1, bz); box(b, gold, bx - 1.55, 3.1, bz - 0.14, bx + 1.55, 3.2, bz + 0.04);
  box(b, C("#2f4a8a"), MO[0] - mw / 2 - 0.06, MO[1] - mh / 2 - 0.06, bz + 0.004, MO[0] + mw / 2 + 0.06, MO[1] + mh / 2 + 0.06, MO[2] - 0.01);
  box(b, red, dx - 0.75, 0, dz - 0.25, dx + 0.75, 0.82, dz + 0.25); box(b, white, dx - 0.8, 0.82, dz - 0.3, dx + 0.8, 0.86, dz + 0.3); plant(b, bx - 1.75, bz + 0.4, 0.8); plant(b, bx + 1.8, bz + 0.1, 0.8);
  // front wall: doors and posters; crowd-side plants
  for (const x of [-3, 3]) { box(b, C("#c98a4e"), x - 0.9, 0, z1 - 0.06, x + 0.9, 2.4, z1 - 0.01); } for (const [x, z] of [[-6.3, 13.6], [6.3, 13.6], [2.6, -4.9], [-3.2, -4.9]]) plant(b, x, z);
  b.build(hl);
  plane(1.6, 0.34, lamC(tex("judges", 900, 190, (p) => A2.shopSign(p, 900, 190, "JUDGES", "#2f9a55")), true), hl, bx, 2.92, bz + 0.02);
  plane(1.3, 0.3, lamC(tex("feature", 900, 200, (p) => A2.shopSign(p, 900, 200, "SEMIFINAL", "#d8322f")), true), hl, 0, 0.6, HL.semi[1] + HL.tab[1] / 2 + 0.012);
  for (const sd of [-1, 1]) { for (const [i, z] of [-6.4, -1.7, 2.1, 5.9, 9.7, 13.1].entries()) if (i > 0) plane(1.5, 2.7, lamC(tex("winV", 600, 1080, (p) => A2.windowV(p, 600, 1080))), hl, sd * 6.97, 3.9, z, sd < 0 ? Math.PI / 2 : -Math.PI / 2);
    for (const [i, z] of [-3.6, 0.2, 4.0, 7.8, 11.6].entries()) plane(1.1, 1.5, lamC(tex("poster" + i, 480, 660, (p) => A2.cardPoster(p, 480, 660, i + (sd > 0 ? 3 : 0)))), hl, sd * 6.965, 4.3, z, sd < 0 ? Math.PI / 2 : -Math.PI / 2);
    plane(1.15, 1.55, lamC(tex("posterS" + sd, 480, 660, (p) => A2.cardPoster(p, 480, 660, sd > 0 ? 1 : 4))), hl, sd * 4.6, 3.1, z0 + 0.03);
    for (const [i, z] of [-3.2, 0.8, 4.8, 8.8].entries()) plane(0.7, 1.9, lamC(tex("ban" + (i % 3) , 280, 760, (p) => A2.bannerV(p, 280, 760, "LEGACY", ["#e2352f", "#2f78d8", "#f2a31a"][i % 3])), true), hl, sd * 2.9, RH - 1.45, z); }
  [-5, 0.0, 5].forEach((x, i) => plane(1.3, 1.8, lamC(tex("posterF" + i, 480, 660, (p) => A2.cardPoster(p, 480, 660, i + 2))), hl, x, 3.0, z1 - 0.02, Math.PI));
  plane(0.96, 0.3, lamC(tex("finalS", 640, 200, (p) => A2.shopSign(p, 640, 200, "FINAL", "#d8322f")), true), hl, 0, SY + 0.66, HL.final[1] + HL.tab[1] / 2 + 0.012);
  const boardC = canvasMat(1680, 1160); plane(HL.board_size[0], HL.board_size[1], new THREE.MeshBasicMaterial({ map: boardC.tex }), hl, HL.board[0], HL.board[1], HL.board[2]);
  const monC = canvasMat(1200, 752); plane(mw, mh, new THREE.MeshBasicMaterial({ map: monC.tex }), hl, MO[0], MO[1], MO[2]);
  const sheetC = canvasMat(600, 760); { const s2 = plane(0.34, 0.43, new THREE.MeshBasicMaterial({ map: sheetC.tex, side: THREE.DoubleSide }), hl, dx, 0.985, dz + 0.1); s2.rotation.set(-0.95, 0, 0); const bk = mesh(new THREE.BoxGeometry(0.4, 0.49, 0.02), C("#c98a4e"), hl, dx, 0.975, dz + 0.094); bk.rotation.set(-0.95, 0, 0); }
  // nameplates on the final table's front edge
  for (const [x, n] of [[-0.3, "PALLAS"], [0.3, "ITO"]] as [number, string][]) { const np = plane(0.26, 0.085, lamC(tex("np" + n, 520, 170, (p) => A2.namePlate(p, 520, 170, n))), hl, x, SY + HL.top + 0.047, HL.final[1] + 0.325); np.rotation.x = -0.2; }

  // ===================== THE PLAZA =====================
  SETL = "plaza";
  const pz = G("plaza", ORIGIN.plaza); b = new Batch();
  up(b, lam("plazaP", () => ({ map: pavers("plz", "#f2d9a8", "#e9c48a") })), -16, 16, -9, 12, 0, 1.6);
  up(b, C("#6fc05a"), -40, 40, -60, -9.5, -0.02, 4); up(b, C("#6fc05a"), -60, -16, -9, 30, -0.01, 4); up(b, C("#6fc05a"), 16, 60, -9, 30, -0.012, 4);
  box(b, C("#fbeecb"), -7, 0, -12, 7, 6.2, -9); box(b, skyB, -7.1, 6.2, -12.1, 7.1, 6.5, -8.8); box(b, red, -3.4, 3.1, -9, 3.4, 3.3, -7.2);
  for (const x of [-3.1, 3.1]) cyl(b, gold, x, 0, -7.4, 0.08, 0.08, 3.1, 12);
  for (let x = -6; x <= 6; x += 2) { box(b, lam("glassP", () => ({ map: glassTex() })), x - 0.8, 0.15, -9, x + 0.8, 2.8, -8.94); box(b, lam("glassP2", () => ({ map: glassTex() })), x - 0.8, 3.6, -9, x + 0.8, 5.7, -8.94); box(b, white, x - 1.02, 0, -9, x - 0.98, 6.0, -8.9); }
  for (const [x, z] of [[-3.4, -4.5], [3.5, -5.2], [-4.8, 1.0], [5.0, 0.0], [-2.9, -7.6]]) { cyl(b, C("#8a5a34"), x, 0, z, 0.16, 0.12, 2.0, 10); for (const [a, c, e, r] of [[0, 2.8, 0, 1.0], [0.6, 2.4, 0.2, 0.7], [-0.6, 2.5, -0.1, 0.7], [0.1, 3.5, 0, 0.7]]) sph(b, C(a ? "#5fbf4f" : "#4fae48"), x + a, c, z + e, r); }
  for (const [x, z] of [[-1.9, -5.8], [1.9, -5.8], [-2.2, -2.6], [2.3, -3.2]]) { box(b, C("#e2683a"), x - 0.5, 0, z - 0.25, x + 0.5, 0.45, z + 0.25); for (let i = 0; i < 4; i++) sph(b, C(["#f2c23a", "#e2453c", "#f28ab0", "#ffffff"][i]), x - 0.36 + i * 0.24, 0.55, z, 0.14); }
  // a food kiosk and town blocks
  box(b, C("#f2c23a"), 2.1, 0, -6.9, 3.7, 1.1, -6.2); box(b, lam("awnK", () => ({ map: stripes("#e2453c", "#ffffff") })), 1.9, 2.2, -7.0, 3.9, 2.28, -5.8); for (const x of [2.15, 3.65]) box(b, white, x - 0.04, 1.1, -6.6, x + 0.04, 2.2, -6.52);
  [[-13, 7, "#f2c878"], [-19, 10, "#f2a878"], [11, 8, "#fbecc8"], [17, 11, "#8fc8f2"], [24, 7, "#f2c878"], [-26, 8, "#bfe8a8"]].forEach(([x, h, c]) => { const X = x as number, Hh = h as number; box(b, C(c as string), X - 2.4, 0, -22, X + 2.4, Hh, -18); for (let yy = 1; yy < Hh - 1; yy += 1.6) for (let k = -1; k <= 1; k++) box(b, C("#6fa8d8"), X + k * 1.4 - 0.4, yy, -18, X + k * 1.4 + 0.4, yy + 0.9, -17.96); });
  b.build(pz);
  plane(3.4, 0.8, lamC(tex("expo", 1360, 320, (p) => A2.shopSign(p, 1360, 320, "EXPO HALL", "#d8322f")), true), pz, 0, 3.75, -7.15);
  for (const x of [-4.8, 4.8]) plane(1.0, 2.8, lamC(tex("banP" + x, 280, 760, (p) => A2.bannerV(p, 280, 760, "LEGACY", x < 0 ? "#2f78d8" : "#f2a31a")), true), pz, x, 4.2, -8.85);

  // ===================== THE SHOP =====================
  SETL = "shop";
  const sp = G("shop", ORIGIN.shop); b = new Batch();
  const [q0, q1, q2, q3] = SH.room, QH = SH.h;
  up(b, lam("shopFloor", () => ({ map: rep(oakFloor(), 1, 1) })), q0, q1, q2, q3, 0, 1.8); cyl(b, C("#e2453c"), 0, 0, 0.2, 1.5, 1.5, 0.008, 40); cyl(b, C("#f2c23a"), 0, 0.008, 0.2, 1.25, 1.25, 0.004, 40);
  const yw = lam("shopWall", () => ({ map: rep(stucco("shop", "#f9d98a"), 1, 1) })); const SWl = (a: number, c: number, e: number, g: number) => { box(b, C("#e2683a"), a, 0, e, c, 0.9, g); box(b, yw, a, 0.9, e, c, QH, g, 2); };
  SWl(q0, q1, q2 - 0.2, q2); SWl(q0 - 0.2, q0, q2, q3); SWl(q1, q1 + 0.2, q2, q3); SWl(q0, q1, q3, q3 + 0.2); slab(b, C("#fdf8ea"), 0, QH + 0.05, (q2 + q3) / 2, q1 - q0 + 0.4, 0.1, q3 - q2 + 0.4);
  table(b, sp, 0, 0, 0, 1); shelf(b, sp, -1.05, q2 + 0.25, 1.5, 2.2, 0, 21); shelf(b, sp, 1.25, q2 + 0.25, 1.5, 2.2, 0, 22); shelf(b, sp, q0 + 0.25, -0.4, 1.8, 2.2, Math.PI / 2, 23); shelf(b, sp, q1 - 0.25, -0.4, 1.8, 2.2, -Math.PI / 2, 24);
  for (const x of [-1.45, 1.45]) { cyl(b, C("#8a5a34"), x, 2.45, 0.1, 0.01, 0.01, 0.55, 6); cyl(b, C("#e2352f"), x, 2.3, 0.1, 0.2, 0.06, 0.17, 18); } plant(b, 0.12, q2 + 0.3, 0.75);
  b.build(sp);
  plane(1.9, 0.42, lamC(tex("shopname", 1000, 220, (p) => A2.shopSign(p, 1000, 220, "CARD CORNER", "#2f78d8")), true), sp, 0.1, 2.62, q2 + 0.02); plane(0.42, 0.56, lamC(tex("posterQ", 480, 660, (p) => A2.cardPoster(p, 480, 660, 2))), sp, 0.11, 1.7, q2 + 0.02);

  // ===================== PROPS (world coordinates, posed by cast.ts through Stage.props) =====================
  const props: Record<string, THREE.Object3D> = {};
  const SL: [string, string][] = [["#e2453c", "#a82a2a"], ["#3f8fe8", "#2f5fb8"], ["#3fa55a", "#2f7a44"], ["#f28ab0", "#c05a84"], ["#2f9a9a", "#1f6a6a"], ["#f2a33a", "#b86a1a"]];
  const faceM = (name: string, s2: number) => { const t = tex(`slf${name}${s2}`, 745, 1040, (p) => A2.sleeveFront(p, 745, 1040, name, SL[s2][0])); t.anisotropy = 16; t.generateMipmaps = true; t.minFilter = THREE.LinearMipmapLinearFilter; return new THREE.MeshBasicMaterial({ map: t }); };
  const backM = (s2: number) => new THREE.MeshBasicMaterial({ map: tex("slb" + s2, 420, 588, (p) => A2.sleeveBack(p, 420, 588, SL[s2][0], SL[s2][1])) });
  const edgeM = (s2: number) => new THREE.MeshBasicMaterial({ map: tex("sle" + s2, 64, 128, (p) => A2.deckEdge(p, 64, 128, SL[s2][0])) });
  const block = (key: string, name: string, s2: number, t: number) => { const e = t < 0.01 ? new THREE.MeshBasicMaterial({ color: SL[s2][1] }) : edgeM(s2), o = new THREE.Mesh(new THREE.BoxGeometry(CW, CH, t), [e, e, e, e, faceM(name, s2), backM(s2)]); o.rotation.order = "YXZ"; root.add(o); props[key] = o; if (t < 0.01) o.layers.set(NOINK); return o; };
  for (let d2 = 0; d2 < 6; d2++) { block(`d${d2}a`, BURST[(d2 * 3 + 4) % 8], d2, DT / 2); block(`d${d2}b`, BURST[(d2 * 3 + 1) % 8], d2, DT / 2); }
  block("mox", "mtg_mox_diamond", 0, 0.003); block("mox2", "mtg_mox_diamond", 1, 0.003); block("hog", "mtg_hogaak", 1, 0.003); block("slideA", "mtg_darkdepths", 3, 0.003); block("slideL", "mtg_brainstorm", 5, 0.003);
  for (let i = 0; i < 24; i++) block("c" + i, BURST[i % 8], i % 2, 0.004);
  // crowd decks: a lower half that stays and an upper half that lifts
  for (let i = 0; i < HL.cols.length * 2; i++) { block(`k${i}a`, BURST[i % 8], i % 6, DT / 2); block(`k${i}b`, BURST[(i + 3) % 8], i % 6, DT / 2); }
  const grp = (key: string) => { const g = new THREE.Group(); g.rotation.order = "YXZ"; root.add(g); props[key] = g; return g; };
  { const g = grp("stop"), m = new THREE.MeshBasicMaterial({ map: tex("stop", 800, 560, (p) => A2.stopBlock(p, 800, 560)) }), r = C("#b8222a"); mesh(new THREE.BoxGeometry(0.4, 0.28, 0.08), [r, r, r, r, m, m], g); }
  const phoneC = canvasMat(600, 1240);
  { const g = grp("phone"); mesh(new THREE.BoxGeometry(0.14, 0.28, 0.014), C("#e2352f"), g); mesh(new THREE.PlaneGeometry(0.128, 0.2645), new THREE.MeshBasicMaterial({ map: phoneC.tex }), g, 0, 0, 0.0095); }
  { const g = grp("stamp"); mesh(new THREE.BoxGeometry(0.3, 0.05, 0.16), C("#d8322f"), g, 0, 0.025, 0); mesh(new THREE.BoxGeometry(0.26, 0.06, 0.12), C("#c98a4e"), g, 0, 0.08, 0); mesh(new THREE.CylinderGeometry(0.03, 0.04, 0.16, 16), C("#e2b032"), g, 0, 0.18, 0); mesh(new THREE.SphereGeometry(0.05, 16, 12), C("#e2b032"), g, 0, 0.28, 0); }
  { const g = grp("trophy"), au = C("#f2b81a"), pts = [[0.0, 0.0], [0.1, 0.0], [0.1, 0.03], [0.03, 0.06], [0.025, 0.13], [0.08, 0.17], [0.13, 0.25], [0.14, 0.34], [0.12, 0.34], [0.1, 0.26], [0.0, 0.2]].map(([x, y]) => new THREE.Vector2(x, y));
    mesh(new THREE.LatheGeometry(pts, 28), lam("cupGold", () => ({ color: "#f2b81a", side: THREE.DoubleSide })), g); for (const sd of [-1, 1]) { const h2 = mesh(new THREE.TorusGeometry(0.06, 0.013, 8, 20), au, g, sd * 0.16, 0.26, 0); void h2; } mesh(new THREE.BoxGeometry(0.2, 0.07, 0.2), C("#8a4a26"), g, 0, -0.035, 0); }
  const cams = Array.from({ length: NCAM }, () => { const g = new THREE.Group(); root.add(g); mesh(new THREE.CylinderGeometry(0.018, 0.018, 5, 8), C("#f2c23a"), g, 0, 2.5, 0);
    const head = new THREE.Group(); g.add(head); mesh(new THREE.BoxGeometry(0.15, 0.13, 0.26), C("#fbf7ee"), head, 0, -0.06, 0.02); mesh(new THREE.BoxGeometry(0.17, 0.025, 0.3), C("#e2352f"), head, 0, 0.02, 0.03); mesh(new THREE.CylinderGeometry(0.05, 0.05, 0.05, 16).rotateX(Math.PI / 2), C("#2f4a8a"), head, 0, -0.06, 0.17); mesh(new THREE.CylinderGeometry(0.03, 0.03, 0.02, 16).rotateX(Math.PI / 2), new THREE.MeshBasicMaterial({ color: "#8fd8ff" }), head, 0, -0.06, 0.2); mesh(new THREE.SphereGeometry(0.018, 10, 8), new THREE.MeshBasicMaterial({ color: new THREE.Color(2.4, 0.2, 0.15) }), head, 0.05, -0.02, 0.16); return { g, head }; });

  // transparent things draw no ink
  for (const g of Object.values(groups)) g.traverse((o) => { const m = o as THREE.Mesh; if (!m.isMesh) return; const ms = Array.isArray(m.material) ? m.material : [m.material];
    if (ms.every((x) => x.transparent)) m.layers.set(NOINK); m.castShadow = false; m.receiveShadow = false; });
  void tri; void untone; void local; void sign; void lamp; void car; void wheels; void grassHD; void roofHD; void beam; void brick; void stoneHD; void palm; void bush; void water; void marble; void paintWall; void ribs; void canvasMat2; void tiles; void ribbed; void truckSide; void cardboard; void rackTex; void siding; void letters; void trunkTex; void asphalt; void concrete; void planksHD; void M; void twoToneLam; void cream; void stucco2; void TCG_IMG; void quad; void boxGeo; void jit;
  { const rep2 = coplanarReport(); console.warn(`[coplanar] ${rep2.length} coplanar overlaps`); for (const l of rep2.slice(0, 40)) console.warn(l); }
  return { groups, props, boardC, monC, phoneC, sheetC, cams };
};

/** redraw a live canvas only when its key changes */
export const redraw = (c: Canvas, key: string, draw: (p: Pen) => void) => {
  if (key === c.key) return;
  c.key = key; c.g.setTransform(1, 0, 0, 1, 0, 0); c.g.clearRect(0, 0, c.g.canvas.width, c.g.canvas.height); draw(new Pen(c.g)); c.tex.needsUpdate = true;
};
