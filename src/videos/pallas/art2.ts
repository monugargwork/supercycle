// Troyes reel drawings (canvas): the price board, lot tags (LOT / VENDU), the easel plate, the catalogue page, the shoebox sticker,
// the bank envelope, the cardboard sheet, the cake flag, the record poster, the facade lettering, half-timber panels, paintings,
// posters, the binder page, fridge drawings.
// Plain lettering only, no logos. Every card drawn is a REAL scan.
import { Pen, bodyFront, Outfit } from "../../engine/toon";
import { TCG_IMG } from "./art";

export const font = (g: CanvasRenderingContext2D, w: number, px: number, fam = 'Arial, "Helvetica Neue", sans-serif') => { g.font = `${w} ${px}px ${fam}`; };
export const scan = (g: CanvasRenderingContext2D, name: string, x: number, y: number, w: number, h: number, r = 0.045) => {
  const im = TCG_IMG[name];
  g.save(); g.beginPath(); g.roundRect(x, y, w, h, w * r); g.clip();
  if (im) g.drawImage(im, x, y, w, h); else { g.fillStyle = "#c9a24a"; g.fillRect(x, y, w, h); }
  g.restore();
};
export const lt = (g: CanvasRenderingContext2D, s: string, x: number, y: number, px: number, col: string, w = 700, align: CanvasTextAlign = "left", maxW?: number) => {
  font(g, w, px); g.fillStyle = col; g.textAlign = align; g.textBaseline = "middle"; if (maxW) g.fillText(s, x, y, maxW); else g.fillText(s, x, y);
};
export const rrect = (g: CanvasRenderingContext2D, x: number, y: number, w: number, h: number, r: number, fill: string, stroke?: string, lw = 2) => {
  g.beginPath(); g.roundRect(x, y, w, h, r); g.fillStyle = fill; g.fill(); if (stroke) { g.strokeStyle = stroke; g.lineWidth = lw; g.stroke(); }
};
export const plainSign = (p: Pen, W: number, H: number, txt: string, bg: string, fg: string, sub = "", border = "") => {
  const g = p.g; rrect(g, 4, 4, W - 8, H - 8, Math.min(W, H) * 0.12, bg, border || undefined, 8);
  lt(g, txt, W / 2, sub ? H * 0.42 : H / 2 + 2, H * (sub ? 0.4 : 0.55), fg, 900, "center", W - 30);
  if (sub) lt(g, sub, W / 2, H * 0.78, H * 0.2, fg, 700, "center", W - 30);
};
export const letters = (p: Pen, W: number, H: number, txt: string, col: string, px: number) => { lt(p.g, txt, W / 2, H / 2, px, col, 900, "center", W - 20); };
const INK = "#1d1b22";
/** hand lettering (marker): a rounded heavy face with a slight wobble per letter */
const marker = (g: CanvasRenderingContext2D, s: string, cx: number, cy: number, px: number, col: string, seed = 1) => {
  font(g, 900, px, '"Comic Sans MS", "Chalkboard SE", "Marker Felt", Arial, sans-serif'); g.textBaseline = "middle"; g.textAlign = "left";
  const w = g.measureText(s).width; let x = cx - w / 2;
  for (let i = 0; i < s.length; i++) { const ch = s[i], cw = g.measureText(ch).width; g.save(); g.translate(x + cw / 2, cy + 3 * Math.sin(i * 1.7 + seed)); g.rotate(0.05 * Math.sin(i * 2.3 + seed));
    g.fillStyle = col; g.fillText(ch, -cw / 2, 0); g.restore(); x += cw; }
};
const star = (g: CanvasRenderingContext2D, x: number, y: number, r: number, col: string) => {
  g.beginPath(); for (let k = 0; k < 10; k++) { const a = (k / 10) * Math.PI * 2 - Math.PI / 2, rr = k % 2 ? r * 0.42 : r; g.lineTo(x + rr * Math.cos(a), y + rr * Math.sin(a)); } g.closePath(); g.fillStyle = col; g.fill();
};

export const skyPanel = (p: Pen, W: number, H: number) => {
  const g = p.g, gr = g.createLinearGradient(0, 0, 0, H); gr.addColorStop(0, "#3f86e0"); gr.addColorStop(1, "#bfe0fb"); g.fillStyle = gr; g.fillRect(0, 0, W, H);
  const puff = (cx: number, cy: number, s: number) => { const bl = [[0, 0, 1], [-0.9, 0.25, 0.7], [0.9, 0.25, 0.75], [-0.4, -0.35, 0.75], [0.45, -0.3, 0.65]];
    g.fillStyle = "#3a4a6a"; for (const [dx, dy, r] of bl) { g.beginPath(); g.arc(cx + dx * s, cy + dy * s, r * s + 4, 0, Math.PI * 2); g.fill(); }
    g.fillStyle = "#ffffff"; for (const [dx, dy, r] of bl) { g.beginPath(); g.arc(cx + dx * s, cy + dy * s, r * s, 0, Math.PI * 2); g.fill(); } };
  puff(W * 0.25, H * 0.3, W * 0.09); puff(W * 0.7, H * 0.22, W * 0.07); puff(W * 0.55, H * 0.62, W * 0.06);
};
export const heldCard = (p: Pen, W: number, H: number, name: string) => { rrect(p.g, 0, 0, W, H, W * 0.05, "#f4f1ea"); scan(p.g, name, W * 0.02, H * 0.015, W * 0.96, H * 0.97); };

const hsh = (i: number, s = 0) => { const v = Math.sin(i * 127.1 + s * 311.7) * 43758.5453; return v - Math.floor(v); };

const CARDS = ["mtg_hogaak", "mtg_brainstorm", "mtg_fow", "mtg_usea", "mtg_wasteland", "mtg_ponder", "mtg_loam", "mtg_darkdepths"];
// ---------------- sleeved cards ----------------
/** a sleeved card face: the real scan inside a thin coloured sleeve border */
export const sleeveFront = (p: Pen, W: number, H: number, name: string, col: string) => { const g = p.g; g.fillStyle = col; g.fillRect(0, 0, W, H); scan(g, name, W * 0.03, H * 0.022, W * 0.94, H * 0.956, 0.05); };
export const sleeveBack = (p: Pen, W: number, H: number, col: string, dk: string) => {
  const g = p.g; g.fillStyle = col; g.fillRect(0, 0, W, H); g.strokeStyle = dk; g.lineWidth = W * 0.035; g.strokeRect(W * 0.06, H * 0.045, W * 0.88, H * 0.91);
  g.save(); g.translate(W / 2, H / 2); g.rotate(Math.PI / 4); g.fillStyle = dk; g.fillRect(-W * 0.17, -W * 0.17, W * 0.34, W * 0.34); g.fillStyle = "#ffffff"; g.fillRect(-W * 0.09, -W * 0.09, W * 0.18, W * 0.18); g.restore();
};
export const deckEdge = (p: Pen, W: number, H: number, col: string) => { const g = p.g; g.fillStyle = "#fbf7ee"; g.fillRect(0, 0, W, H); g.fillStyle = col; for (let i = 0; i < 15; i++) g.fillRect(0, (i * H) / 15, W, H / 34); };
// ---------------- boards and signs ----------------
const plate = (g: CanvasRenderingContext2D, x: number, y: number, w: number, h: number, txt: string, on: number, col = "#e2453c") => {
  rrect(g, x, y, w, h, 12, on ? col : "#fbf3dc", "#1d1b22", 5); if (txt) lt(g, txt, x + w / 2, y + h / 2 + 2, h * 0.5, on ? "#ffffff" : "#2f4a8a", 900, "center", w - 16);
};
/** the bracket (W:H = 4.2:2.9): k8, k4, k2 = lit stages; res: 0 none, 1 = DQ + champion */
export const bracket = (p: Pen, W: number, H: number, stage: number, res: number) => {
  const g = p.g; rrect(g, 0, 0, W, H, 24, "#e2b032"); rrect(g, 18, 18, W - 36, H - 36, 16, "#2f78d8"); rrect(g, 30, 30, W - 60, 150, 12, "#d8322f");
  lt(g, "LEGACY CHAMPIONSHIP", W / 2, 82, 70, "#ffffff", 900, "center", W - 120); lt(g, "ASIA 2026  ·  692 PLAYERS", W / 2, 146, 44, "#ffe08a", 800, "center", W - 120);
  g.strokeStyle = "#ffffff"; g.lineWidth = 7;
  const bx = (i: number) => 60 + i * ((W - 120) / 8), bw = (W - 120) / 8 - 14;
  const y8 = H - 120, y4 = H - 300, y2 = H - 490, y1 = 235;
  const x4 = (i: number) => (bx(i * 2) + bx(i * 2 + 1) + bw) / 2, x2 = (i: number) => (x4(i * 2) + x4(i * 2 + 1)) / 2;
  for (let i = 0; i < 8; i++) { const cx = bx(i) + bw / 2; g.beginPath(); g.moveTo(cx, y8); g.lineTo(cx, y8 - 60); g.lineTo(x4(Math.floor(i / 2)), y8 - 60); g.lineTo(x4(Math.floor(i / 2)), y4 + 70); g.stroke(); }
  for (let i = 0; i < 4; i++) { g.beginPath(); g.moveTo(x4(i), y4); g.lineTo(x4(i), y4 - 55); g.lineTo(x2(Math.floor(i / 2)), y4 - 55); g.lineTo(x2(Math.floor(i / 2)), y2 + 90); g.stroke(); }
  for (let i = 0; i < 2; i++) { g.beginPath(); g.moveTo(x2(i), y2); g.lineTo(x2(i), y2 - 50); g.lineTo(W / 2, y2 - 50); g.lineTo(W / 2, y1 + 110); g.stroke(); }
  for (let i = 0; i < 8; i++) plate(g, bx(i), y8, bw, 76, "", stage >= 1 ? 1 : 0, "#6fb8e8");
  ["PALLAS", "YANAGI", "", "ITO"].forEach((n, i) => plate(g, x4(i) - 105, y4, 210, 76, n, stage >= 2 ? 1 : 0, "#f2a33a"));
  plate(g, x2(0) - 175, y2, 350, 100, stage >= 3 ? "PALLAS" : "", stage >= 3 ? 1 : 0, "#e2453c"); plate(g, x2(1) - 175, y2, 350, 100, stage >= 3 ? "ITO" : "", stage >= 3 ? 1 : 0, "#e2453c");
  plate(g, W / 2 - 230, y1, 460, 116, res ? "ITO" : "?", res ? 1 : 0, "#e2a81a");
  if (res) { const cx = x2(0); g.save(); g.translate(cx, y2 + 50); g.rotate(-0.1); rrect(g, -120, -62, 240, 124, 14, "#ffffff", "#d8322f", 12); lt(g, "DQ", 0, 6, 104, "#d8322f", 900, "center"); g.restore(); }
};
/** the clip: a hand-drawn re-enactment seen from the stream camera. u = loop phase 0..1 */
export const clip = (p: Pen, W: number, H: number, u: number, o: { views?: string; paused?: boolean; dq?: boolean; tall?: boolean } = {}) => {
  const g = p.g; g.fillStyle = "#1f2f5a"; g.fillRect(0, 0, W, H);
  const top = o.tall ? H * 0.1 : 0, bot = o.tall ? H * 0.82 : H; g.save(); g.beginPath(); g.rect(0, top, W, bot - top); g.clip();
  g.fillStyle = "#e2b884"; g.fillRect(0, top, W, bot - top);
  const cx = W / 2, cy = (top + bot) / 2, mw = Math.min(W * 0.86, (bot - top) * 1.3), mh = o.tall ? (bot - top) * 0.66 : (bot - top) * 0.74;
  rrect(g, cx - mw / 2, cy - mh / 2, mw, mh, 18, "#3fa55a", "#1d1b22", 6); g.strokeStyle = "rgba(255,255,255,0.5)"; g.lineWidth = 4; g.strokeRect(cx - mw / 2 + 24, cy - mh / 2 + 24, mw - 48, mh - 48);
  const s = Math.min(mw, mh) * 0.34, cw = s * 0.72, ch = s;
  const l = Math.sin(Math.PI * Math.min(1, u / 0.45)), mv = u > 0.5 ? Math.min(1, (u - 0.5) / 0.35) : 0, dx = -mw * 0.12;
  const card = (x: number, y: number, col: string) => { rrect(g, x - cw / 2, y - ch / 2, cw, ch, 10, col, "#1d1b22", 5); rrect(g, x - cw / 2 + 12, y - ch / 2 + 12, cw - 24, ch - 24, 6, "rgba(255,255,255,0.22)"); };
  card(cx + dx, cy + 8, "#b8283a"); card(cx + dx + l * cw * 1.15, cy - l * ch * 0.18, "#e2453c");
  if (mv > 0) { const yy = cy - Math.sin(Math.PI * mv) * ch * 0.95; g.save(); g.beginPath(); g.roundRect(cx + dx - cw / 2, yy - ch / 2, cw, ch, 10); g.clip(); const im = TCG_IMG.mtg_mox_diamond; if (im && mv < 0.55) g.drawImage(im, cx + dx - cw / 2, yy - ch / 2, cw, ch); else { g.fillStyle = "#e2453c"; g.fillRect(cx + dx - cw / 2, yy - ch / 2, cw, ch); } g.restore(); g.strokeStyle = "#1d1b22"; g.lineWidth = 5; g.strokeRect(cx + dx - cw / 2, yy - ch / 2, cw, ch); }
  g.lineCap = "round"; const arm = (x0: number, y0: number, x1: number, y1: number, col: string) => { g.strokeStyle = "#1d1b22"; g.lineWidth = W * 0.052; g.beginPath(); g.moveTo(x0, y0); g.lineTo(x1, y1); g.stroke(); g.strokeStyle = col; g.lineWidth = W * 0.036; g.stroke(); };
  arm(-20, cy - ch * 0.7, cx + dx - cw * 0.35, cy - ch * 0.05 - Math.sin(Math.PI * mv) * ch * 0.6, "#3f8fe8"); arm(-20, cy + ch * 0.95, cx + dx + l * cw * 1.1, cy + ch * 0.3 - l * ch * 0.2, "#3f8fe8"); arm(W + 20, cy + ch * 0.4, cx + mw * 0.32, cy + ch * 0.2, "#f2c23a");
  g.restore();
  if (o.tall) { lt(g, "SEMIFINAL · LEGACY", W / 2, H * 0.05, H * 0.034, "#ffffff", 800, "center", W - 30); lt(g, o.views ?? "", W * 0.07, H * 0.875, H * 0.05, "#ffe08a", 900); lt(g, "REPLAY", W * 0.93, H * 0.875, H * 0.03, "#ff6a5a", 900, "right"); }
  else { rrect(g, 24, 24, W * 0.3, H * 0.11, 10, "#d8322f"); lt(g, "SEMIFINAL", 24 + W * 0.15, 24 + H * 0.058, H * 0.06, "#ffffff", 900, "center"); }
  const py = o.tall ? H * 0.95 : H - 40; rrect(g, W * 0.06, py, W * 0.88, 12, 6, "rgba(255,255,255,0.45)"); rrect(g, W * 0.06, py, W * 0.88 * Math.max(0.03, u), 12, 6, "#ff4a3a");
  if (o.paused) { g.strokeStyle = "#ff2f2f"; g.lineWidth = 16; g.beginPath(); g.ellipse(cx + dx, cy - ch * 0.45, cw * 0.95, ch * 1.0, 0, 0, 7); g.stroke(); }
  if (o.dq) { g.fillStyle = "rgba(216,50,47,0.86)"; g.fillRect(0, 0, W, H); lt(g, "DISQUALIFIED", W / 2, H / 2, W * 0.115, "#ffffff", 900, "center", W - 40); }
};
export const stopBlock = (p: Pen, W: number, H: number) => { const g = p.g; g.fillStyle = "#e2302f"; g.fillRect(0, 0, W, H); g.strokeStyle = "#ffffff"; g.lineWidth = 16; g.strokeRect(22, 22, W - 44, H - 44); lt(g, "STOP", W / 2, H / 2 + 6, H * 0.5, "#ffffff", 900, "center", W - 80); };
export const namePlate = (p: Pen, W: number, H: number, txt: string) => { rrect(p.g, 2, 2, W - 4, H - 4, 10, "#fbf7ee", "#2f4a8a", 8); lt(p.g, txt, W / 2, H / 2 + 3, H * 0.58, "#2f4a8a", 900, "center", W - 30); };
export const dqCard = (p: Pen, W: number, H: number) => { rrect(p.g, 4, 4, W - 8, H - 8, 20, "#e2302f", INK, 10); lt(p.g, "DQ", W / 2, H / 2 + 6, H * 0.4, "#ffffff", 900, "center"); };
export const sheet = (p: Pen, W: number, H: number, stamped: boolean) => {
  const g = p.g; rrect(g, 0, 0, W, H, 8, "#fffdf4"); lt(g, "DECK CHECK", W / 2, H * 0.1, H * 0.08, "#2f4a8a", 900, "center");
  for (let i = 0; i < 9; i++) { rrect(g, W * 0.1, H * (0.2 + i * 0.08), W * (0.5 + 0.28 * hsh(i)), H * 0.02, 4, "#b8c8e2"); }
  if (stamped) { g.save(); g.translate(W / 2, H * 0.55); g.rotate(-0.16); g.strokeStyle = "#d8222a"; g.lineWidth = H * 0.03; g.strokeRect(-W * 0.45, -H * 0.16, W * 0.9, H * 0.32); lt(g, "GIAN LẬN", 0, H * 0.01, H * 0.2, "#d8222a", 900, "center", W * 0.82); g.restore(); }
};
export const trophyPlate = (p: Pen, W: number, H: number) => { rrect(p.g, 0, 0, W, H, 8, "#f6d98a"); lt(p.g, "LEGACY 1", W / 2, H / 2, H * 0.6, "#6a4a1a", 900, "center"); };
export const shopSign = (p: Pen, W: number, H: number, txt: string, bg: string, fg = "#ffffff") => { const g = p.g; rrect(g, 4, 4, W - 8, H - 8, 18, bg, "#1d1b22", 6); lt(g, txt, W / 2, H / 2 + 3, H * 0.56, fg, 900, "center", W - 40); };
export const bannerV = (p: Pen, W: number, H: number, txt: string, bg: string) => { const g = p.g; g.fillStyle = bg; g.beginPath(); g.moveTo(0, 0); g.lineTo(W, 0); g.lineTo(W, H); g.lineTo(W / 2, H - W * 0.35); g.lineTo(0, H); g.closePath(); g.fill(); star(g, W / 2, W * 0.5, W * 0.28, "#ffe08a"); for (let i = 0; i < txt.length; i++) lt(g, txt[i], W / 2, W * 1.08 + i * W * 0.28, W * 0.32, "#ffffff", 900, "center"); };
/** a poster of a real card on a bright ground */
export const cardPoster = (p: Pen, W: number, H: number, k: number) => { const g = p.g, bg = ["#f2c23a", "#e2453c", "#6fb8e8", "#3fa55a", "#f2853a", "#f28ab0"][k % 6]; rrect(g, 0, 0, W, H, 6, "#fbf7ee"); g.fillStyle = bg; g.fillRect(14, 14, W - 28, H - 28); for (let i = 0; i < 12; i++) { g.save(); g.translate(W / 2, H / 2); g.rotate((i / 12) * Math.PI * 2); g.fillStyle = "rgba(255,255,255,0.28)"; g.beginPath(); g.moveTo(0, 0); g.lineTo(-W * 0.12, -H); g.lineTo(W * 0.12, -H); g.fill(); g.restore(); }
  g.fillStyle = "#fbf7ee"; g.fillRect(0, 0, 14, H); g.fillRect(W - 14, 0, 14, H); g.fillRect(0, 0, W, 14); g.fillRect(0, H - 14, W, 14); const h = H * 0.78, w = h * 0.716; scan(g, CARDS[k % 8], (W - w) / 2, (H - h) / 2, w, h); };
/** a shelf face: rows of bright product boxes */
export const shelfFace = (p: Pen, W: number, H: number, seed: number) => {
  const g = p.g; g.fillStyle = "#a8703f"; g.fillRect(0, 0, W, H); const rows = 5, rh = H / rows, cols = ["#e2453c", "#f2c23a", "#3f8fe8", "#3fa55a", "#f2853a", "#f28ab0", "#2f9a9a", "#fbf3dc"];
  for (let r = 0; r < rows; r++) { g.fillStyle = "#c98a4e"; g.fillRect(0, r * rh, W, rh - 14); g.fillStyle = "#e2b47a"; g.fillRect(0, (r + 1) * rh - 16, W, 16); let x = 12, i = 0;
    while (x < W - 50) { const w = 50 + 50 * hsh(seed + r * 17 + i, 2), h = rh * (0.5 + 0.3 * hsh(seed + r * 31 + i, 5)), c = cols[Math.floor(hsh(seed + r * 7 + i, 9) * 8)]; if (x + w > W - 10) break; rrect(g, x, (r + 1) * rh - 16 - h, w, h, 4, c, INK, 4); g.fillStyle = "rgba(255,255,255,0.75)"; g.fillRect(x + w * 0.18, (r + 1) * rh - 16 - h * 0.75, w * 0.64, h * 0.2); g.fillStyle = "rgba(0,0,0,0.18)"; g.beginPath(); g.arc(x + w / 2, (r + 1) * rh - 16 - h * 0.28, Math.min(w, h) * 0.16, 0, 7); g.fill(); x += w + 8; i++; } }
};
export const playmat = (p: Pen, W: number, H: number, col: string, dk: string) => { const g = p.g; rrect(g, 0, 0, W, H, 20, dk); rrect(g, 10, 10, W - 20, H - 20, 14, col); g.strokeStyle = "rgba(255,255,255,0.55)"; g.lineWidth = 5; g.strokeRect(34, 34, W - 68, H - 68); g.beginPath(); g.moveTo(W / 2, 34); g.lineTo(W / 2, H - 34); g.stroke(); g.beginPath(); g.arc(W / 2, H / 2, H * 0.14, 0, 7); g.stroke(); };
export const windowV = (p: Pen, W: number, H: number) => { skyPanel(p, W, H); const g = p.g; g.fillStyle = "#4fa548"; for (let i = 0; i < 7; i++) { g.beginPath(); g.arc(i * W / 6, H - 10, W * (0.1 + 0.04 * hsh(i)), 0, 7); g.fill(); } const bc = ["#f2c878", "#fbecc8", "#f2a878", "#e9d7b0"]; for (let i = 0; i < 5; i++) { const x = (i * W) / 5, h = H * (0.14 + 0.14 * hsh(i, 3)); rrect(g, x + 6, H - h - 20, W / 5 - 12, h, 2, bc[i % 4], "#6a5a4a", 3); g.fillStyle = "#6fa8d8"; for (let a = 0; a < 3; a++) for (let b = 0; b < 3; b++) g.fillRect(x + 18 + a * (W / 18), H - h - 6 + b * (h / 4), W / 34, h / 8); } g.fillStyle = "#fbf7ee"; for (const u of [0, 0.5, 1]) g.fillRect(u * (W - 18), 0, 18, H); for (const u of [0, 0.34, 1]) g.fillRect(0, u * (H - 18), W, 18); };
void marker; void star; void bodyFront; export type _O = Outfit;
