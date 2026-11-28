// The sets of the Troyes reel (the Ivoire saleroom and the Troyes street outside its windows, one frame; the kitchen; the 1999 bedroom), built once
// (static scenery batched per material) plus the moving pieces as their own objects. People and FX are flat cards placed by cast.ts. Positions come from plan.json.
// Import note: water and stoneHD come from the engine paint module.
import * as THREE from "three";
import { Batch, V, lam, boxGeo, quad, tri } from "../../engine/geo";
import { ctex, rep, grassHD, planksHD, roofHD, beam, jit, brick, water, stoneHD } from "../../engine/paint";
import { Pen } from "../../engine/toon";
import { untone } from "../../engine/shade";
import { NOINK } from "../../engine/ink";
import * as A2 from "./art2";
import { V3, obj, ORIGIN, SR, STP, KT, BR } from "./story";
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
export type Sets = {
  groups: Record<string, THREE.Group>;
  boardC: Canvas; tags: THREE.Group[]; srBox: THREE.Group; srLid: THREE.Group; doors: THREE.Group[]; easelCard: THREE.Group; spot: THREE.Mesh; matCard: THREE.Mesh; mat: THREE.Mesh;
  noticeC: Canvas; plate: THREE.Group; flagC: Canvas; kidLid: THREE.Group; binderC: Canvas;
};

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
  const lamC = (tex: THREE.Texture, transparent = false) => new THREE.MeshBasicMaterial({ map: tex, transparent, alphaTest: transparent ? 0.5 : 0 }); // decals unlit: full reference brightness
  const tex = (key: string, W: number, H: number, draw: (p: Pen) => void) => ctex(key, W, H, (g) => draw(new Pen(g)));
  const scanM = (name: string) => { const im = TCG_IMG[name]; const t = im ? new THREE.Texture(im) : new THREE.Texture(); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 16; t.needsUpdate = true; return new THREE.MeshBasicMaterial({ map: t }); };
  const glassMat = (op = 0.22) => new THREE.MeshBasicMaterial({ color: "#eef8fc", transparent: true, opacity: op, depthWrite: false, side: THREE.DoubleSide });
  const white = C("#f6f3ec"), cream = C("#fbf3dc"), gold = C("#e2b032"), oak = C("#c98a4e"), dkoak = C("#7a4a26"), red = C("#c0323c"), brass = C("#d9b04a");
  const sky = (key: string) => lamC(tex("sky" + key, 512, 512, (p) => A2.skyPanel(p, 512, 512)));
  const S = SR;
  const SY = S.stage_y, TT = S.table_top, [BXW, BXH, BXD] = S.box_size;

  // ===================== THE SALEROOM =====================
  SETL = "saleroom";
  const sr = G("saleroom", ORIGIN.saleroom);
  let b = new Batch();
  const [rx0, rx1, rz0, rz1] = S.room, RH = S.h;
  up(b, lam("parquet", () => ({ map: rep(oakFloor(), 1, 1) })), rx0, rx1, rz0, rz1, 0, 2);
  up(b, lam("runner", () => ({ map: carpet() })), rx0 + 0.3, rx1 - 0.5, rz1 - 1.2, rz1 - 0.3, 0.004, 1.4);
  const creamW = lam("saleCream", () => ({ map: rep(stucco("sale", "#f6e8c6"), 1, 1) })), dado = C("#fbf7ee");
  const wallX = (x0: number, x1: number, z0: number, z1: number) => { box(b, dado, x0, 0, z0, x1, 1.0, z1); box(b, creamW, x0, 1.0, z0, x1, RH, z1, 3); };
  wallX(rx0, rx1, rz0 - 0.2, rz0); wallX(rx0, rx1, rz1, rz1 + 0.2);
  // the left wall with the doorway (z door[0]..door[1], 2.7 m)
  const [dz0, dz1] = S.door, DH = S.door_h;
  wallX(rx0 - 0.2, rx0, rz0, dz0); wallX(rx0 - 0.2, rx0, dz1, rz1); box(b, creamW, rx0 - 0.2, DH, dz0, rx0, RH, dz1, 3);
  box(b, white, rx0 - 0.22, 0, dz0 - 0.1, rx0 + 0.03, DH + 0.1, dz0); box(b, white, rx0 - 0.22, 0, dz1, rx0 + 0.03, DH + 0.1, dz1 + 0.1); box(b, white, rx0 - 0.22, DH, dz0, rx0 + 0.03, DH + 0.1, dz1);
  // the hall beyond the doors: a bright cream corridor
  up(b, C("#e9d7b0"), rx0 - 3.2, rx0 - 0.2, dz0 - 1, dz1 + 1, 0, 1); box(b, C("#fbf3dc"), rx0 - 3.4, 0, dz0 - 1, rx0 - 3.2, RH, dz1 + 1); slab(b, C("#fbf3dc"), rx0 - 1.7, RH + 0.05, (dz0 + dz1) / 2, 3.0, 0.1, dz1 - dz0 + 2);
  box(b, C("#fbf3dc"), rx0 - 3.2, 0, dz0 - 1.2, rx0 - 0.2, RH, dz0 - 1); box(b, C("#fbf3dc"), rx0 - 3.2, 0, dz1 + 1, rx0 - 0.2, RH, dz1 + 1.2);
  // the street wall: inner skin x 5.8-6.0 with the three window openings (the facade skin is built with the street)
  const WIN = S.win, [wy0, wy1] = S.win_y;
  const holed = (x0: number, x1: number, m: THREE.Material, zA: number, zB: number, yTop: number, bb: Batch, extra: [number, number][] = []) => {
    const ops = [...WIN.map((c) => [c - 0.8, c + 0.8, wy0, wy1] as number[]), ...extra.map(([c0, c1]) => [c0, c1, 0, 2.6])].sort((p, q) => p[0] - q[0]);
    let z = zA;
    for (const [o0, o1, y0, y1] of ops) { if (o0 > zA && o1 < zB) { box(bb, m, x0, 0, z, x1, yTop, o0); if (y0 > 0) box(bb, m, x0, 0, o0, x1, y0, o1); box(bb, m, x0, y1, o0, x1, yTop, o1); z = o1; } }
    box(bb, m, x0, 0, z, x1, yTop, zB);
  };
  holed(rx1 - 0.2, rx1, creamW, rz0 - 0.2, rz1 + 0.2, RH, b);
  for (const c of WIN) { // white frames and a cross muntin
    box(b, white, rx1 - 0.24, wy0 - 0.06, c - 0.86, rx1 + 0.02, wy0, c + 0.86); box(b, white, rx1 - 0.24, wy1, c - 0.86, rx1 + 0.02, wy1 + 0.06, c + 0.86);
    box(b, white, rx1 - 0.24, wy0, c - 0.86, rx1 + 0.02, wy1, c - 0.8); box(b, white, rx1 - 0.24, wy0, c + 0.8, rx1 + 0.02, wy1, c + 0.86);
  }
  slab(b, C("#fbf3e2"), (rx0 - 0.2 + rx1) / 2, RH + 0.06, (rz0 + rz1) / 2, rx1 - rx0 + 0.2, 0.12, rz1 - rz0 + 0.4); // the ceiling (a full box: box() drops bottoms)
  for (let x = rx0 + 1.5; x < rx1; x += 3) slab(b, C("#f2e6c8"), x, RH - 0.05, (rz0 + rz1) / 2, 0.16, 0.1, rz1 - rz0 - 0.02); // coffer beams
  // wall panels (gold-edged mouldings) and sconces, a banner over the stage
  for (const x of [-5.0, -3.9, 3.9, 5.0]) { box(b, C("#e9cf8a"), x - 0.45, 1.35, rz0 + 0.005, x + 0.45, 3.2, rz0 + 0.03); box(b, C("#f6e8c6"), x - 0.4, 1.4, rz0 + 0.03, x + 0.4, 3.15, rz0 + 0.035); }
  for (const z of [-4.8, -1.8, 1.4, 4.4, 6.8]) { box(b, C("#e9cf8a"), rx0 + 0.005, 1.35, z - 0.5, rx0 + 0.03, 3.2, z + 0.5); box(b, C("#f6e8c6"), rx0 + 0.03, 1.4, z - 0.45, rx0 + 0.035, 3.15, z + 0.45); }
  for (const y of [1.0, 3.6]) { box(b, gold, rx0 + 0.005, y - 0.03, rz0 + 0.005, rx1 - 0.21, y + 0.03, rz0 + 0.03); box(b, gold, rx0 + 0.005, y - 0.03, rz1 - 0.03, rx1 - 0.21, y + 0.03, rz1 - 0.005); }
  // the stage, its red skirt and gold edge
  const [sx0, sx1, sz0, sz1] = S.stage;
  box(b, oak, sx0, 0, sz0, sx1, SY - 0.02, sz1); box(b, C("#a0703f"), sx0 - 0.02, SY - 0.02, sz0, sx1 + 0.02, SY, sz1 + 0.02);
  box(b, red, sx0, 0, sz1 + 0.02, sx1, SY - 0.04, sz1 + 0.05); box(b, gold, sx0, SY - 0.07, sz1 + 0.05, sx1, SY - 0.04, sz1 + 0.06);
  // the lectern
  const [lx, lz] = S.lectern;
  box(b, dkoak, lx - 0.4, SY, lz - 0.25, lx + 0.4, S.lectern_top - 0.04, lz + 0.25); box(b, C("#8a5a34"), lx - 0.45, S.lectern_top - 0.04, lz - 0.3, lx + 0.45, S.lectern_top, lz + 0.3);
  box(b, gold, lx - 0.25, 0.85, lz + 0.25, lx + 0.25, 1.05, lz + 0.262); cyl(b, C("#c79b62"), lx + 0.28, S.lectern_top, lz + 0.05, 0.07, 0.07, 0.03, 16);
  // the easel's plinth and brass easel
  const [ex, ez] = S.easel, CARD = S.card;
  box(b, white, ex - 0.2, SY, ez - 0.2, ex + 0.2, 1.2, ez + 0.2); box(b, gold, ex - 0.215, 1.18, ez - 0.215, ex + 0.215, 1.205, ez + 0.215);
  for (const dx of [-0.05, 0.05]) slab(b, brass, ex + dx, 1.42, CARD[2] - 0.035, 0.012, 0.44, 0.012, 0, -0.17);
  slab(b, brass, ex, 1.42, CARD[2] - 0.09, 0.012, 0.42, 0.012, 0, 0.35);
  box(b, brass, ex - 0.06, CARD[1] - 0.065, CARD[2] - 0.02, ex + 0.06, CARD[1] - 0.052, CARD[2] + 0.025);
  // the lot table: a white cloth to the floor with a gold trim
  const [tx0, tx1, tz0, tz1] = S.table;
  const velvet = lam("velvet", () => ({ map: ctex("velvet", 256, 256, (g) => { g.fillStyle = "#b8283a"; g.fillRect(0, 0, 256, 256); for (let x = 0; x < 256; x += 32) { const gr = g.createLinearGradient(x, 0, x + 32, 0); gr.addColorStop(0, "rgba(255,255,255,0.10)"); gr.addColorStop(0.5, "rgba(0,0,0,0.12)"); gr.addColorStop(1, "rgba(255,255,255,0.10)"); g.fillStyle = gr; g.fillRect(x, 0, 32, 256); } }) }));
  box(b, velvet, tx0, 0, tz0, tx1, TT, tz1, 0.6); box(b, C("#fbf3dc"), tx0 - 0.01, TT - 0.004, tz0 - 0.01, tx1 + 0.01, TT + 0.004, tz1 + 0.01); box(b, gold, tx0 - 0.005, TT - 0.1, tz1, tx1 + 0.005, TT - 0.06, tz1 + 0.012);
  for (let x = tx0 + 0.05; x < tx1; x += 0.12) box(b, gold, x, TT - 0.16, tz1 + 0.004, x + 0.03, TT - 0.1, tz1 + 0.01);
  // the lots: twelve acrylic stands
  const LOTC = ["tortank", "florizarre", "zard_base", "pikachu", "mtg_serra", "mtg_bolt", "mtg_solring", "mtg_llanowar", "tortank", "pikachu", "florizarre", "mtg_bolt"];
  S.lots.forEach(([x, z]) => box(b, C("#dfeef4"), x - 0.06, TT, z - 0.03, x + 0.06, TT + 0.02, z + 0.03));
  // the rope rail
  const posts: number[] = []; for (let x = -4.55; x <= 4.6; x += 1.3) posts.push(x);
  posts.forEach((x) => { cyl(b, brass, x, 0, S.rail_z, 0.11, 0.11, 0.04, 14); cyl(b, brass, x, 0.04, S.rail_z, 0.025, 0.025, 0.86, 10); sph(b, brass, x, 0.93, S.rail_z, 0.045); });
  for (let i = 0; i + 1 < posts.length; i++) { const a = posts[i], c = posts[i + 1]; if (c - a > 1.4) continue;
    for (let k = 0; k < 6; k++) { const u0 = k / 6, u1 = (k + 1) / 6, y0 = 0.86 - 0.18 * Math.sin(Math.PI * u0), y1 = 0.86 - 0.18 * Math.sin(Math.PI * u1), xa = a + (c - a) * u0, xb = a + (c - a) * u1;
      const L = Math.hypot(xb - xa, y1 - y0); slab(b, red, (xa + xb) / 2, (y0 + y1) / 2, S.rail_z, L, 0.03, 0.03, Math.atan2(y1 - y0, xb - xa)); } }
  // chandeliers, palms in pots
  for (const [x, z] of [[-1.5, -1.0], [-1.5, 4.0], [2.5, 1.5]]) { box(b, gold, x - 0.01, 3.7, z - 0.01, x + 0.01, RH, z + 0.01); cyl(b, gold, x, 3.65, z, 0.5, 0.5, 0.05, 24); }
  for (const [x, z] of [[-5.4, -3.4], [5.3, -3.4], [-5.4, 7.3], [5.3, 7.3]]) { cyl(b, C("#c9643a"), x, 0, z, 0.25, 0.3, 0.5, 14); for (let k = 0; k < 7; k++) { const a = k * 0.9; sph(b, C(k % 2 ? "#3f9a45" : "#4fa548"), x + 0.3 * Math.cos(a), 1.0 + 0.25 * (k % 3), z + 0.3 * Math.sin(a), 0.32, 0.8); } }
  b.build(sr);
  const bulbM = new THREE.MeshBasicMaterial({ color: new THREE.Color(2.2, 1.9, 1.3) });
  for (const [x, z] of [[-1.5, -1.0], [-1.5, 4.0], [2.5, 1.5]]) for (let i = 0; i < 8; i++) { const a = (i / 8) * Math.PI * 2; mesh(new THREE.SphereGeometry(0.05, 10, 8), bulbM, sr, x + 0.5 * Math.cos(a), 3.75, z + 0.5 * Math.sin(a)); }
  // window glass, sky glimpses are the real street
  for (const c of WIN) plane(1.6, wy1 - wy0, glassMat(0.12), sr, rx1 - 0.1, (wy0 + wy1) / 2, c, Math.PI / 2);
  // paintings on the left wall and the back wall
  [[-3.6, 0], [0.6, 1], [5.6, 2]].forEach(([z, k]) => plane(1.2, 0.9, lamC(tex("paint" + k, 480, 360, (p) => A2.painting(p, 480, 360, k))), sr, rx0 + 0.012, 2.3, z, Math.PI / 2));
  [[-3.2, 3], [3.2, 4]].forEach(([x, k]) => plane(1.4, 1.05, lamC(tex("paint" + k, 480, 360, (p) => A2.painting(p, 480, 360, k))), sr, x, 2.4, rz1 - 0.012, Math.PI));
  [[3.2, 5]].forEach(([x, k]) => plane(1.4, 1.05, lamC(tex("paint" + k, 480, 360, (p) => A2.painting(p, 480, 360, k))), sr, x, 2.4, rz0 + 0.012));
  plane(3.6, 0.5, lamC(tex("banner", 1440, 200, (p) => A2.shopSign(p, 1440, 200, "VENTE POKEMON & MAGIC", "#9c2f3a"))), sr, 1.6, 3.9, rz0 + 0.02);
  for (const x of [-4.45, 4.45]) { mesh(new THREE.SphereGeometry(0.09, 12, 10), bulbM, sr, x, 3.45, rz0 + 0.12); mesh(new THREE.BoxGeometry(0.06, 0.3, 0.1), gold, sr, x, 3.25, rz0 + 0.06); }
  // the price boards (one live canvas, two frames)
  const boardC = canvasMat(1200, 600), boardM = new THREE.MeshBasicMaterial({ map: boardC.tex }), [BW, BH] = S.board_size;
  plane(BW, BH, boardM, sr, S.board[0], S.board[1], S.board[2]); plane(BW, BH, boardM, sr, S.board_back[0], S.board_back[1], S.board_back[2], Math.PI);
  // the easel's card (real scan in a clear top-loader) and plate, the spotlight
  const easelCard = new THREE.Group(); easelCard.position.set(CARD[0], CARD[1], CARD[2]); easelCard.rotation.x = -0.17; sr.add(easelCard);
  mesh(new THREE.PlaneGeometry(0.076, 0.102), new THREE.MeshBasicMaterial({ color: "#eef6fa", transparent: true, opacity: 0.55, depthWrite: false }), easelCard, 0, 0, -0.001);
  mesh(new THREE.PlaneGeometry(0.063, 0.088), scanM("dracaufeu"), easelCard, 0, 0.004, 0.001);
  mesh(new THREE.PlaneGeometry(0.076, 0.102), new THREE.MeshBasicMaterial({ color: "#ffffff", transparent: true, opacity: 0.08, depthWrite: false }), easelCard, 0, 0, 0.003);
  plane(0.36, 0.09, lamC(tex("plate", 800, 200, (p) => A2.easelPlate(p, 800, 200))), sr, ex, 0.98, ez + 0.203);
  const spot = mesh(new THREE.ConeGeometry(0.42, RH - CARD[1] + 0.25, 28, 1, true), new THREE.MeshBasicMaterial({ color: new THREE.Color(1.0, 0.85, 0.5), transparent: true, opacity: 0.16, depthWrite: false, side: THREE.DoubleSide, blending: THREE.AdditiveBlending }), sr, ex, (RH + CARD[1] - 0.25) / 2, ez);
  spot.layers.set(NOINK);
  // the lots' cards and tags
  const tags: THREE.Group[] = [];
  S.lots.forEach(([x, z], i) => {
    const c = new THREE.Group(); c.position.set(x, TT + 0.07, z - 0.005); c.rotation.x = -0.26; sr.add(c);
    mesh(new THREE.PlaneGeometry(0.076, 0.102), new THREE.MeshBasicMaterial({ color: "#eef6fa" }), c, 0, 0, -0.002); mesh(new THREE.PlaneGeometry(0.063, 0.088), scanM(LOTC[i]), c, 0, 0.004, 0.001);
    const t = new THREE.Group(); t.position.set(x, TT + 0.001, tz1 - 0.04); sr.add(t);
    plane(0.16, 0.09, lamC(tex("tagL" + (i + 1), 320, 180, (p) => A2.tag(p, 320, 180, i + 1, false))), t, 0, 0.045, 0.002);
    plane(0.16, 0.09, lamC(tex("tagV", 320, 180, (p) => A2.tag(p, 320, 180, 0, true))), t, 0, 0.045, -0.002, Math.PI);
    tags.push(t);
  });
  // the playmat and the card slapped on it (S03)
  const mat = plane(0.6, 0.35, C("#3f78d8"), sr, S.mat[0], TT + 0.004, S.mat[1]); mat.rotation.set(-Math.PI / 2, 0, 0);
  const matCard = mesh(new THREE.PlaneGeometry(0.063, 0.088), scanM("mtg_serra"), sr, S.mat[0] + 0.05, TT + 0.007, S.mat[1] + 0.02); matCard.rotation.set(-Math.PI / 2, 0, 0.2);
  // Maxime's shoebox: open base (five panels) + the lid (its own object); the inside shows two rows of cards
  const boxMat = (aged: boolean) => lamC(tex("boxSide" + aged, 256, 96, (p) => A2.boxSide(p, 256, 96, aged)));
  const makeBox = (parent: THREE.Object3D, aged: boolean) => {
    const g = new THREE.Group(); parent.add(g); const m = boxMat(aged), t = 0.006;
    mesh(new THREE.BoxGeometry(BXW, t, BXD), m, g, 0, t / 2, 0);
    mesh(new THREE.BoxGeometry(BXW, BXH, t), m, g, 0, BXH / 2, BXD / 2 - t / 2); mesh(new THREE.BoxGeometry(BXW, BXH, t), m, g, 0, BXH / 2, -BXD / 2 + t / 2);
    mesh(new THREE.BoxGeometry(t, BXH, BXD - 2 * t), m, g, BXW / 2 - t / 2, BXH / 2, 0); mesh(new THREE.BoxGeometry(t, BXH, BXD - 2 * t), m, g, -BXW / 2 + t / 2, BXH / 2, 0);
    const ins = plane(BXW - 0.014, BXD - 0.014, lamC(tex("boxIn" + aged, 512, 300, (p) => A2.boxInside(p, 512, 300, aged ? "tortank" : "florizarre"))), g, 0, BXH - 0.012, 0); ins.rotation.set(-Math.PI / 2, 0, 0);
    const lid = new THREE.Group(); parent.add(lid);
    const top = lamC(tex("lidTop" + aged, 680, 400, (p) => A2.lidTop(p, 680, 400, aged)));
    mesh(new THREE.BoxGeometry(BXW + 0.012, 0.035, BXD + 0.012), [m, m, top, m, m, m], lid, 0, 0, 0);
    return { g, lid };
  };
  const srB = makeBox(sr, true); const srBox = srB.g, srLid = srB.lid;
  // the doors: two oak leaves hinged at the jambs, swinging into the room (+x)
  const doors = [dz0, dz1].map((hz, i) => { const d = new THREE.Group(); d.position.set(rx0 - 0.1, 0, hz); sr.add(d); const w = (dz1 - dz0) / 2, s2 = i ? -1 : 1;
    mesh(new THREE.BoxGeometry(0.06, DH - 0.02, w - 0.01), dkoak, d, 0, (DH - 0.02) / 2, s2 * w / 2);
    mesh(new THREE.BoxGeometry(0.075, 0.9, w - 0.25), C("#8a5a34"), d, 0, 1.8, s2 * w / 2); mesh(new THREE.BoxGeometry(0.075, 0.9, w - 0.25), C("#8a5a34"), d, 0, 0.75, s2 * w / 2);
    mesh(new THREE.SphereGeometry(0.035, 10, 8), gold, d, 0.06, 1.1, s2 * (w - 0.1)); return d; });

  // ===================== THE STREET (outside the x 6 wall) =====================
  SETL = "street";
  const st = G("street", ORIGIN.street);
  b = new Batch();
  const T = STP, [fx0, fx1, fz0, fz1] = T.facade, FH = T.facade_h;
  const stone = lam("ivoireStone", () => ({ map: rep(stucco("ivoire", "#f2e4c4"), 1, 1) }));
  holed(fx0, fx1, stone, fz0, fz1, FH, b);
  for (const y of [4.3, 6.6]) box(b, C("#e6d1a6"), fx1, y, fz0 - 0.1, fx1 + 0.22, y + 0.25, fz1 + 0.1);
  box(b, C("#e6d1a6"), fx1, FH - 0.4, fz0 - 0.2, fx1 + 0.35, FH, fz1 + 0.2);
  slab(b, C("#7f9fcb"), fx0 + 1.3, FH + 1.3, (fz0 + fz1) / 2, 3.4, 0.25, fz1 - fz0 + 0.6, 0.75); // slate roof
  for (const z of [-4, 1, 6]) { box(b, C("#f2e4c4"), fx1 - 0.6, FH + 0.4, z - 0.6, fx1 - 0.1, FH + 1.6, z + 0.6); box(b, C("#7f9fcb"), fx1 - 0.7, FH + 1.6, z - 0.7, fx1, FH + 1.75, z + 0.7); }
  for (const c of WIN) { box(b, white, fx1, wy0 - 0.1, c - 0.9, fx1 + 0.08, wy0, c + 0.9); box(b, white, fx1, wy1, c - 0.9, fx1 + 0.08, wy1 + 0.12, c + 0.9); }
  // the cobbled street and the gutter
  const [cx0, cx1] = T.cobbles;
  up(b, lam("cobbles", () => ({ map: pavers("cob", "#d9c4a0", "#c9b089") })), cx0, cx1, -26, 28, 0, 1.2);
  box(b, C("#bfae90"), (cx0 + cx1) / 2 - 0.25, 0, -26, (cx0 + cx1) / 2 + 0.25, 0.01, 28);
  // half-timbered houses: opposite (fronts at x 16 facing -x) and either side of the facade (fronts at x 6.4 facing +x)
  const fills = ["#e2453c", "#f2c23a", "#6fb8e8", "#fbecc8", "#f2a878", "#bfe8a8"];
  const house = (xf: number, dir: number, z0: number, z1: number, k: number) => {
    const deep = 6, xb = xf + dir * deep, f = fills[k % fills.length], tm = lam("tim" + k, () => ({ map: tex("timber" + k, 512, 512, (p) => A2.timber(p, 512, 512, f, k)) }));
    const lo = (a: number, c: number) => [Math.min(a, c), Math.max(a, c)];
    let [a0, a1] = lo(xf, xb); box(b, lam("gstuc" + k, () => ({ map: stucco2("g" + k, k % 2 ? "#f6e8c6" : "#fbecc8") })), a0, 0, z0, a1, 3.0, z1, 2);
    [a0, a1] = lo(xf - dir * 0.3, xb); box(b, tm, a0, 3.0, z0, a1, 5.6, z1, 2.6);
    const lv = k % 3 ? 2 : 1; if (lv > 1) { [a0, a1] = lo(xf - dir * 0.6, xb); box(b, tm, a0, 5.6, z0 + 0.01, a1, 8.2, z1 - 0.01, 2.6); }
    const top = lv > 1 ? 8.2 : 5.6, xr = xf - dir * (lv > 1 ? 0.6 : 0.3);
    slab(b, C(k % 2 ? "#b8573a" : "#a84a32"), (xr + xb) / 2 - dir * 0.0, top + 1.2, (z0 + z1) / 2, Math.abs(xb - xr) * 0.62, 0.22, z1 - z0 + 0.2, dir * 0.7);
    slab(b, C(k % 2 ? "#b8573a" : "#a84a32"), (xr + xb) / 2 + dir * 1.6, top + 1.2, (z0 + z1) / 2, Math.abs(xb - xr) * 0.62, 0.22, z1 - z0 + 0.2, -dir * 0.7);
    for (let z = z0 + 0.9; z < z1 - 0.8; z += 1.7) { const w = lamC(tex("win" + (k % 3), 300, 400, (p) => A2.window2(p, 300, 400, ["#3f78d8", "#2f9a55", "#c0323c"][k % 3])), true);
      plane(0.9, 1.2, w, st, xf - dir * 0.31, 4.25, z + 0.4, dir > 0 ? -Math.PI / 2 : Math.PI / 2); if (lv > 1) plane(0.9, 1.2, w, st, xf - dir * 0.61, 6.85, z + 0.4, dir > 0 ? -Math.PI / 2 : Math.PI / 2); }
    // ground floor: a door and a shop window
    box(b, lam("glassT", () => ({ map: glassTex() })), xf - dir * 0.02, 0.4, z0 + 0.6, xf, 2.3, z0 + 2.4); box(b, white, xf - dir * 0.05, 0.3, z0 + 0.5, xf, 0.4, z0 + 2.5); box(b, dkoak, xf - dir * 0.02, 0, z1 - 1.6, xf, 2.3, z1 - 0.6);
  };
  let k = 0;
  for (let z = -26; z < 28; z += 5.4) house(T.opposite, 1, z, z + 5.2, k++);
  for (const [z0, z1] of [[-26, -20.6], [-20.4, -15], [-14.8, -8.2], [10.2, 15.6], [15.8, 21.2], [21.4, 28]]) house(fx1, -1, z0, z1, k++);
  // awnings and shop signs on the opposite houses at street level
  for (const [z, s2, col] of [[-1.2, "BOULANGERIE", "#c0323c"], [4.2, "CAFE", "#2f9a55"], [9.6, "FLEURS", "#3f78d8"]] as [number, string, string][]) {
    box(b, lam("awn" + col, () => ({ map: stripes(col, "#ffffff") })), T.opposite - 1.3, 2.55, z - 1.4, T.opposite, 2.62, z + 1.4);
    plane(2.4, 0.5, lamC(tex("sign" + s2, 800, 200, (p) => A2.shopSign(p, 800, 200, s2, col))), st, T.opposite - 0.03, 2.85, z, -Math.PI / 2);
  }
  for (const z of [-6, 8]) { cyl(b, C("#2f4a3a"), cx0 + 0.6, 0, z, 0.07, 0.05, 3.6, 10); box(b, C("#2f4a3a"), cx0 + 0.45, 3.6, z - 0.15, cx0 + 0.75, 4.1, z + 0.15); }
  b.build(st);
  for (const z of [-6, 8]) mesh(new THREE.BoxGeometry(0.22, 0.32, 0.22), new THREE.MeshBasicMaterial({ color: new THREE.Color(1.6, 1.4, 0.9) }), st, cx0 + 0.6, 3.85, z);
  plane(T.letters_size[0], T.letters_size[1], lamC(tex("lettering", 3000, 200, (p) => A2.lettering(p, 3000, 200)), true), st, T.letters[0], T.letters[1], T.letters[2], Math.PI / 2);
  for (const z of [-6.5, -4.6, 0.0, 3.6, 7.0]) for (const y of [5.4, 7.7]) plane(0.9, 1.25, lamC(tex("win1", 300, 400, (p) => A2.window2(p, 300, 400, "#2f9a55")), true), st, fx1 + 0.01, y, z, Math.PI / 2);
  plane(1.0, 2.5, C("#7a4a26"), st, fx1 + 0.01, 1.25, 0.25, Math.PI / 2); // the entrance door
  for (const c of WIN) plane(1.6, wy1 - wy0, glassMat(0.18), st, fx1 + 0.02, (wy0 + wy1) / 2, c, Math.PI / 2);
  const noticeC = canvasMat(650, 500), [nbw, nbh] = T.board_size;
  plane(nbw, nbh, new THREE.MeshBasicMaterial({ map: noticeC.tex }), st, T.board[0], T.board[1], T.board[2], Math.PI / 2);

  // ===================== THE KITCHEN =====================
  SETL = "kitchen";
  const K = KT, kit = G("kitchen", ORIGIN.kitchen);
  b = new Batch();
  const [kx0, kx1, kz0, kz1] = K.room, KH = K.h;
  up(b, lam("kTiles", () => ({ map: ctex("checker", 256, 256, (g) => { for (let i = 0; i < 4; i++) for (let j = 0; j < 4; j++) { g.fillStyle = (i + j) % 2 ? "#f2e4c4" : "#e2453c"; g.fillRect(i * 64, j * 64, 64, 64); } }) })), kx0, kx1, kz0, kz1, 0, 1.2);
  const kt = C("#8fd8b8"), kw = lam("kCream", () => ({ map: rep(stucco("kit", "#fbecc8"), 1, 1) }));
  const kwall = (x0: number, x1: number, z0: number, z1: number) => { box(b, kt, x0, 0, z0, x1, 1.2, z1); box(b, kw, x0, 1.2, z0, x1, KH, z1, 2); };
  kwall(kx0, kx1, kz0 - 0.2, kz0); kwall(kx0 - 0.2, kx0, kz0, kz1); kwall(kx1, kx1 + 0.2, kz0, kz1); kwall(kx0, kx1, kz1, kz1 + 0.2);
  slab(b, C("#fbf7ee"), (kx0 + kx1) / 2, KH + 0.05, (kz0 + kz1) / 2, kx1 - kx0 + 0.4, 0.1, kz1 - kz0 + 0.4);
  const [ux0, ux1, uz0, uz1] = K.counter;
  box(b, C("#7fd0b0"), ux0, 0, uz0, ux1, K.top - 0.04, uz1); box(b, oak, ux0 - 0.03, K.top - 0.04, uz0 - 0.03, ux1 + 0.03, K.top, uz1 + 0.03);
  for (const x of [ux0 + 0.05, (ux0 + ux1) / 2 + 0.02]) { box(b, C("#a8e2c8"), x, 0.08, uz1, x + (ux1 - ux0) / 2 - 0.07, K.top - 0.1, uz1 + 0.012); sph(b, gold, x + (ux1 - ux0) / 4 - 0.035, K.top - 0.2, uz1 + 0.02, 0.02); }
  box(b, C("#6fb8e8"), kx0, 0, kz0, kx1 - 0.9, 0.9, kz0 + 0.6); box(b, oak, kx0, 0.9, kz0, kx1 - 0.9, 0.94, kz0 + 0.62);
  for (const y of [1.55, 1.95]) box(b, oak, kx0 + 0.2, y, kz0, kx0 + 1.6, y + 0.03, kz0 + 0.25);
  for (let i = 0; i < 5; i++) cyl(b, C(["#f2c23a", "#e2453c", "#3f9a45", "#f2853a", "#6fb8e8"][i]), kx0 + 0.35 + i * 0.27, 1.58, kz0 + 0.12, 0.07, 0.07, 0.2, 12);
  box(b, C("#f6f3ec"), kx1 - 0.85, 0, kz0, kx1 - 0.05, 2.0, kz0 + 0.7); // the fridge
  cyl(b, C("#d8322f"), 0.9, 0.94, kz0 + 0.3, 0.1, 0.08, 0.2, 14); // the kettle
  cyl(b, C("#f6f3ec"), 0.5, K.top, -0.15, 0.03, 0.05, 0.12, 12); cyl(b, C("#f6f3ec"), 0.5, K.top + 0.12, -0.15, 0.15, 0.15, 0.015, 24); // empty cake stand
  b.build(kit);
  plane(1.4, 1.0, sky("kit"), kit, -0.6, 1.65, kz0 + 0.005);
  plane(1.5, 0.08, white as THREE.Material, kit, -0.6, 2.18, kz0 + 0.01); plane(1.5, 0.08, white as THREE.Material, kit, -0.6, 1.12, kz0 + 0.01);
  [0, 1, 2].forEach((i) => plane(0.22, 0.3, lamC(tex("draw" + i, 300, 400, (p) => A2.drawing(p, 300, 400, i))), kit, kx1 - 0.7 + i * 0.24, 1.3 + (i % 2) * 0.32, kz0 + 0.705));
  const plate = new THREE.Group(); plate.position.set(K.plate[0], K.top, K.plate[1]); kit.add(plate);
  mesh(new THREE.CylinderGeometry(0.11, 0.09, 0.015, 32), new THREE.MeshLambertMaterial({ color: "#f6f3ec" }), plate, 0, 0.008, 0);
  mesh(new THREE.TorusGeometry(0.1, 0.006, 6, 32).rotateX(Math.PI / 2), new THREE.MeshLambertMaterial({ color: "#3f78d8" }), plate, 0, 0.016, 0);
  const wedge = new THREE.Shape(); wedge.moveTo(0, 0); wedge.lineTo(0.12, -0.035); wedge.lineTo(0.12, 0.035); wedge.lineTo(0, 0);
  const sponge = new THREE.ExtrudeGeometry(wedge, { depth: 0.03, bevelEnabled: false }).rotateX(-Math.PI / 2);
  mesh(sponge, new THREE.MeshBasicMaterial({ color: "#f6d79a" }), plate, -0.06, 0.016, 0); mesh(sponge.clone(), new THREE.MeshBasicMaterial({ color: "#fff6ea" }), plate, -0.06, 0.046, 0).scale.set(1, 0.4, 1);
  mesh(sponge.clone(), new THREE.MeshBasicMaterial({ color: "#f6d79a" }), plate, -0.06, 0.058, 0); mesh(sponge.clone(), new THREE.MeshBasicMaterial({ color: "#fff6ea" }), plate, -0.06, 0.088, 0).scale.set(1, 0.3, 1);
  mesh(new THREE.SphereGeometry(0.016, 12, 10), new THREE.MeshBasicMaterial({ color: "#e8323e" }), plate, 0.02, 0.112, 0);
  mesh(new THREE.CylinderGeometry(0.002, 0.002, 0.12, 6), new THREE.MeshLambertMaterial({ color: "#e9d7b0" }), plate, 0.0, 0.15, 0.0);
  const flagC = canvasMat(300, 200); mesh(new THREE.PlaneGeometry(0.06, 0.04), new THREE.MeshBasicMaterial({ map: flagC.tex, transparent: true, alphaTest: 0.5, side: THREE.DoubleSide }), plate, 0.031, 0.19, 0);

  // ===================== THE 1999 BEDROOM =====================
  SETL = "bedroom";
  const B = BR, bed = G("bedroom", ORIGIN.bedroom);
  b = new Batch();
  const [bx0, bx1, bz0, bz1] = B.room, BHt = B.h;
  up(b, lam("bFloor", () => ({ map: rep(oakFloor(), 1, 1) })), bx0, bx1, bz0, bz1, 0, 1.5);
  cyl(b, C("#e2453c"), 0, 0, 0.6, 1.3, 1.3, 0.008, 32);
  const bw2 = C("#8fc8f2"), sk = C("#f2c23a");
  const bwall = (x0: number, x1: number, z0: number, z1: number) => { box(b, sk, x0, 0, z0, x1, 0.12, z1); box(b, bw2, x0, 0.12, z0, x1, BHt, z1); };
  bwall(bx0, bx1, bz0 - 0.2, bz0); bwall(bx0 - 0.2, bx0, bz0, bz1); bwall(bx0, bx1, bz1, bz1 + 0.2);
  // the right wall with a window (z -0.3..1.3, y 0.9..2.1)
  box(b, bw2, bx1, 0, bz0, bx1 + 0.2, BHt, -0.3); box(b, bw2, bx1, 0, 1.3, bx1 + 0.2, BHt, bz1); box(b, bw2, bx1, 0, -0.3, bx1 + 0.2, 0.9, 1.3); box(b, bw2, bx1, 2.1, -0.3, bx1 + 0.2, BHt, 1.3);
  box(b, white, bx1 - 0.04, 0.86, -0.36, bx1 + 0.02, 0.9, 1.36); box(b, white, bx1 - 0.04, 2.1, -0.36, bx1 + 0.02, 2.14, 1.36);
  slab(b, C("#fbf7ee"), (bx0 + bx1) / 2, BHt + 0.05, (bz0 + bz1) / 2, bx1 - bx0 + 0.4, 0.1, bz1 - bz0 + 0.4);
  const [qx0, qx1, qz0, qz1] = B.desk;
  box(b, C("#e9c48a"), qx0, B.top - 0.04, qz0, qx1, B.top, qz1); for (const x of [qx0 + 0.04, qx1 - 0.08]) for (const z of [qz0 + 0.04, qz1 - 0.08]) box(b, C("#d9b07a"), x, 0, z, x + 0.04, B.top - 0.04, z + 0.04);
  cyl(b, C("#d8322f"), qx1 - 0.1, B.top, qz0 + 0.08, 0.06, 0.06, 0.02, 14); cyl(b, C("#d8322f"), qx1 - 0.1, B.top + 0.02, qz0 + 0.08, 0.01, 0.01, 0.3, 8); sph(b, C("#f2c23a"), qx1 - 0.1, B.top + 0.36, qz0 + 0.1, 0.07, 0.8);
  // the bed against the left wall, the toy shelf, the CRT TV on a cabinet
  box(b, C("#e9c48a"), bx0, 0, -1.0, bx0 + 1.0, 0.42, 1.2); box(b, C("#e2453c"), bx0 + 0.02, 0.42, -0.95, bx0 + 0.98, 0.52, 1.18); box(b, C("#fbf7ee"), bx0 + 0.1, 0.52, -0.9, bx0 + 0.9, 0.62, -0.5);
  box(b, oak, -1.6, 1.5, bz0, -0.4, 1.53, bz0 + 0.28); for (let i = 0; i < 5; i++) { const x = -1.5 + i * 0.24; if (i % 2) sph(b, C(["#f2c23a", "#3f78d8", "#2f9a55"][i % 3]), x, 1.62, bz0 + 0.14, 0.08); else box(b, C(["#e2453c", "#f2853a", "#6fb8e8"][i % 3]), x - 0.07, 1.53, bz0 + 0.06, x + 0.07, 1.72, bz0 + 0.22); }
  box(b, oak, 1.0, 0, bz0, 2.2, 0.55, bz0 + 0.5); box(b, C("#d9d2c4"), 1.25, 0.55, bz0 + 0.04, 1.95, 1.1, bz0 + 0.5); box(b, C("#3f6f8f"), 1.33, 0.62, bz0 + 0.5, 1.87, 1.03, bz0 + 0.505);
  b.build(bed);
  plane(1.55, 1.15, sky("bed"), bed, bx1 + 0.1, 1.5, 0.5, -Math.PI / 2);
  plane(0.6, 0.8, lamC(tex("mposter", 450, 600, (p) => A2.monsterPoster(p, 450, 600))), bed, 0.15, 1.75, bz0 + 0.005);
  plane(0.45, 0.6, lamC(tex("mposter2", 450, 600, (p) => A2.painting(p, 450, 600, 1))), bed, 0.9, 1.7, bz0 + 0.005);
  // the binder: covers flat on the desk, the right page live (the Dracaufeu goes into its middle pocket)
  const [bnx, bnz] = B.binder;
  const cov = plane(0.23, 0.3, C("#d8322f"), bed, bnx - 0.115, B.top + 0.006, bnz); cov.rotation.set(-Math.PI / 2, 0, 0);
  const binderC = canvasMat(460, 600); const pg = plane(0.23, 0.3, new THREE.MeshBasicMaterial({ map: binderC.tex }), bed, bnx + 0.118, B.top + 0.008, bnz); pg.rotation.set(-Math.PI / 2, 0, 0);
  // the new shoebox (the same box in 1999) and its lid
  const kb = makeBox(bed, false); kb.g.position.set(B.box[0], B.top + 0.001, B.box[1]); const kidLid = kb.lid;

  // transparent things draw no ink
  for (const g of Object.values(groups)) g.traverse((o) => { const m = o as THREE.Mesh; if (!m.isMesh) return; const ms = Array.isArray(m.material) ? m.material : [m.material];
    if (ms.every((x) => x.transparent)) m.layers.set(NOINK); m.castShadow = false; m.receiveShadow = false; });
  void quad; void tri; void boxGeo; void untone; void local; void obj; void sign; void lamp; void car; void wheels; void grassHD; void roofHD; void beam; void brick; void stoneHD; void palm; void bush; void water; void marble; void paintWall; void ribs; void canvasMat2; void tiles; void glassTex; void ribbed; void truckSide; void cardboard; void rackTex; void siding; void letters; void trunkTex; void asphalt; void concrete; void planksHD; void jit; void M; void twoToneLam; void cream; void bulbM;
  { const rep2 = coplanarReport(); console.warn(`[coplanar] ${rep2.length} coplanar overlaps`); for (const l of rep2.slice(0, 40)) console.warn(l); }
  return { groups, boardC, tags, srBox, srLid, doors, easelCard, spot, matCard, mat, noticeC, plate, flagC, kidLid, binderC };
};

/** redraw a live canvas only when its key changes */
export const redraw = (c: Canvas, key: string, draw: (p: Pen) => void) => {
  if (key === c.key) return;
  c.key = key; c.g.setTransform(1, 0, 0, 1, 0, 0); c.g.clearRect(0, 0, c.g.canvas.width, c.g.canvas.height); draw(new Pen(c.g)); c.tex.needsUpdate = true;
};
