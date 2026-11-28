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
// ---------------- the saleroom ----------------
/** the price board (W:H = 2:1): dark green panel, gold frame, cream type; the ADJUGE lamp */
export const board = (p: Pen, W: number, H: number, top: string, main: string, sold: boolean) => {
  const g = p.g; rrect(g, 0, 0, W, H, 18, "#c9a03a"); rrect(g, 16, 16, W - 32, H - 32, 12, "#1f5a44"); rrect(g, 30, 30, W - 60, H - 60, 8, "#236b50");
  lt(g, "IVOIRE · TROYES", W / 2, H * 0.14, H * 0.07, "#e9cf8a", 800, "center");
  if (top) lt(g, top, W / 2, H * 0.33, H * 0.13, "#fbf3dc", 800, "center", W - 120);
  if (main) lt(g, main, W / 2, H * 0.66, H * 0.24, "#ffe08a", 900, "center", W - 100);
  g.fillStyle = sold ? "#ff4a3a" : "#5a2a24"; g.beginPath(); g.arc(W - 70, 70, 22, 0, 7); g.fill();
};
/** a lot tag face (W:H = 16:9): white LOT n, or red VENDU */
export const tag = (p: Pen, W: number, H: number, n: number, sold: boolean) => {
  const g = p.g; rrect(g, 3, 3, W - 6, H - 6, 12, sold ? "#d8322f" : "#fbf7ec", "#c9a03a", 6);
  if (sold) lt(g, "VENDU", W / 2, H / 2 + 2, H * 0.42, "#ffffff", 900, "center", W - 24);
  else { lt(g, "LOT", W / 2, H * 0.3, H * 0.2, "#7a5a3a", 800, "center"); lt(g, String(n), W / 2, H * 0.66, H * 0.42, "#1d1b22", 900, "center"); }
};
/** the easel's brass plate (W:H = 4:1) */
export const easelPlate = (p: Pen, W: number, H: number) => {
  const g = p.g; rrect(g, 2, 2, W - 4, H - 4, 10, "#d9b04a", "#8a6a2a", 4);
  lt(g, "LOT 37 · DRACAUFEU (CHARIZARD)", W / 2, H * 0.36, H * 0.22, "#3a2410", 900, "center", W - 30);
  lt(g, "ESTIMATION 2 500 - 3 000 EUR", W / 2, H * 0.72, H * 0.19, "#3a2410", 700, "center", W - 30);
};
/** the open catalogue (W:H = 3:2): left page text lines, right page the Dracaufeu photo and its estimate */
export const catalogue = (p: Pen, W: number, H: number) => {
  const g = p.g; rrect(g, 0, 0, W, H, 8, "#fbf7ec", INK, 6); g.fillStyle = "#d9cfbd"; g.fillRect(W / 2 - 3, 6, 6, H - 12);
  for (let i = 0; i < 9; i++) { g.fillStyle = "#b8ab96"; g.fillRect(W * 0.07, H * (0.14 + i * 0.08), W * (0.34 - (i % 3) * 0.05), H * 0.025); }
  const cw = W * 0.18, ch = cw * 1.395; scan(g, "dracaufeu", W * 0.66 - cw / 2, H * 0.08, cw, ch);
  lt(g, "LOT 37", W * 0.75, H * 0.66, H * 0.07, "#7a5a3a", 800, "center");
  lt(g, "ESTIMATION", W * 0.75, H * 0.76, H * 0.065, "#1d1b22", 800, "center");
  lt(g, "2 500 - 3 000 EUR", W * 0.75, H * 0.87, H * 0.085, "#d8322f", 900, "center", W * 0.46);
};
/** a flat brown sheet of cardboard (W:H = 7:5) */
export const cardboard = (p: Pen, W: number, H: number) => {
  const g = p.g; rrect(g, 3, 3, W - 6, H - 6, 6, "#c99a62", INK, 6);
  g.strokeStyle = "rgba(120,80,40,0.35)"; g.lineWidth = 4; for (let x = 24; x < W - 10; x += 22) { g.beginPath(); g.moveTo(x, 10); g.lineTo(x, H - 10); g.stroke(); }
};
/** the bank envelope (W:H = 2:1) */
export const envelope = (p: Pen, W: number, H: number) => {
  const g = p.g; rrect(g, 3, 3, W - 6, H - 6, 8, "#f2e2b8", INK, 5);
  g.strokeStyle = "#c9b27a"; g.lineWidth = 4; g.beginPath(); g.moveTo(8, 8); g.lineTo(W / 2, H * 0.55); g.lineTo(W - 8, 8); g.stroke();
  for (let i = 0; i < 3; i++) rrect(g, W * 0.12 + i * 6, H * 0.62 - i * 4, W * 0.3, H * 0.22, 4, "#7fc29a", "#3f8a5a", 3);
};
/** a numbered paddle (W:H = 3:5) */
export const paddle = (p: Pen, W: number, H: number, n: number) => {
  const g = p.g; g.fillStyle = INK; g.fillRect(W / 2 - 14, H * 0.5, 28, H * 0.48); g.fillStyle = "#b98e62"; g.fillRect(W / 2 - 9, H * 0.5, 18, H * 0.47);
  g.beginPath(); g.arc(W / 2, H * 0.3, W * 0.44, 0, 7); g.fillStyle = INK; g.fill(); g.beginPath(); g.arc(W / 2, H * 0.3, W * 0.4, 0, 7); g.fillStyle = "#fbf7ec"; g.fill();
  lt(g, String(n), W / 2, H * 0.31, W * 0.42, "#1d1b22", 900, "center");
};
/** a brass loupe (W:H = 1:2) */
export const loupe = (p: Pen, W: number, H: number) => {
  const g = p.g; g.fillStyle = INK; g.fillRect(W / 2 - 12, H * 0.45, 24, H * 0.52); g.fillStyle = "#7a4a26"; g.fillRect(W / 2 - 8, H * 0.46, 16, H * 0.5);
  g.beginPath(); g.arc(W / 2, H * 0.25, W * 0.44, 0, 7); g.fillStyle = INK; g.fill(); g.beginPath(); g.arc(W / 2, H * 0.25, W * 0.38, 0, 7); g.fillStyle = "#d9b04a"; g.fill();
  g.beginPath(); g.arc(W / 2, H * 0.25, W * 0.3, 0, 7); g.fillStyle = "#cfeaf6"; g.fill(); g.fillStyle = "rgba(255,255,255,0.8)"; g.beginPath(); g.arc(W * 0.4, H * 0.2, W * 0.08, 0, 7); g.fill();
};
/** the shoebox lid's top (W:H = 34:20): faded blue card, the crayon sticker MAXIME 11 ANS */
export const lidTop = (p: Pen, W: number, H: number, aged: boolean) => {
  const g = p.g; g.fillStyle = aged ? "#6f9fcf" : "#4f8fe0"; g.fillRect(0, 0, W, H);
  if (aged) { for (let i = 0; i < 30; i++) { g.fillStyle = `rgba(255,255,255,${0.04 + 0.05 * hsh(i)})`; g.beginPath(); g.arc(hsh(i, 1) * W, hsh(i, 2) * H, 10 + 30 * hsh(i, 3), 0, 7); g.fill(); } }
  g.strokeStyle = "rgba(30,40,70,0.45)"; g.lineWidth = 6; g.strokeRect(6, 6, W - 12, H - 12);
  rrect(g, W * 0.22, H * 0.28, W * 0.56, H * 0.44, 10, "#fbf7ec", "#c9b89a", 3);
  marker(g, "MAXIME", W / 2, H * 0.42, H * 0.15, "#d8322f", 2); marker(g, "11 ANS", W / 2, H * 0.6, H * 0.13, "#d8322f", 5);
};
export const boxSide = (p: Pen, W: number, H: number, aged: boolean) => { const g = p.g; g.fillStyle = aged ? "#5f8fbf" : "#3f7fd0"; g.fillRect(0, 0, W, H); g.fillStyle = "rgba(255,255,255,0.18)"; g.fillRect(0, 0, W, H * 0.12); };
/** the inside of the open box: two rows of card backs and edges, a real card on top */
export const boxInside = (p: Pen, W: number, H: number, top = "tortank") => {
  const g = p.g; g.fillStyle = "#3a5f9a"; g.fillRect(0, 0, W, H);
  for (let r = 0; r < 2; r++) for (let i = 0; i < 26; i++) { g.fillStyle = i % 2 ? "#f4f1ea" : "#e6dccb"; g.fillRect(W * 0.06 + i * W * 0.034, H * (0.1 + r * 0.45), W * 0.03, H * 0.36); }
  const cw = W * 0.2, ch = cw * 1.395; void ch; scan(g, top, W * 0.4, H * 0.08, cw, H * 0.82);
};
/** a framed painting (W:H = 4:3): a calm landscape */
export const painting = (p: Pen, W: number, H: number, k: number) => {
  const g = p.g; rrect(g, 0, 0, W, H, 4, "#c9a03a"); const x0 = 22, y0 = 22, w = W - 44, h = H - 44;
  const gr = g.createLinearGradient(0, y0, 0, y0 + h); gr.addColorStop(0, k % 2 ? "#8fc8f2" : "#f6c88a"); gr.addColorStop(1, "#fbecc8"); g.fillStyle = gr; g.fillRect(x0, y0, w, h);
  g.fillStyle = k % 2 ? "#5aa64a" : "#4f9a5a"; g.beginPath(); g.moveTo(x0, y0 + h * 0.7); for (let i = 0; i <= 8; i++) g.lineTo(x0 + (w * i) / 8, y0 + h * (0.55 + 0.12 * Math.sin(i * 1.3 + k))); g.lineTo(x0 + w, y0 + h); g.lineTo(x0, y0 + h); g.fill();
  if (k % 2) { g.fillStyle = "#f4f1ea"; g.fillRect(x0 + w * 0.6, y0 + h * 0.4, w * 0.16, h * 0.2); g.fillStyle = "#d0623a"; g.beginPath(); g.moveTo(x0 + w * 0.58, y0 + h * 0.4); g.lineTo(x0 + w * 0.68, y0 + h * 0.28); g.lineTo(x0 + w * 0.78, y0 + h * 0.4); g.fill(); }
  else { g.fillStyle = "#fff3b0"; g.beginPath(); g.arc(x0 + w * 0.7, y0 + h * 0.3, h * 0.1, 0, 7); g.fill(); }
};
// ---------------- the street ----------------
/** facade lettering on transparent (W:H = 15:1) */
export const lettering = (p: Pen, W: number, H: number) => { const g = p.g; font(g, 900, H * 0.7, "Georgia, 'Times New Roman', serif"); g.textAlign = "center"; g.textBaseline = "middle"; g.lineWidth = H * 0.08; g.strokeStyle = "#6a4a1a"; g.strokeText("IVOIRE · HOTEL DES VENTES", W / 2, H * 0.55); g.fillStyle = "#e8bf4a"; g.fillText("IVOIRE · HOTEL DES VENTES", W / 2, H * 0.55); };
/** the notice board behind glass (W:H = 13:10), optionally with the record poster */
export const noticeBoard = (p: Pen, W: number, H: number, poster: boolean) => {
  const g = p.g; rrect(g, 0, 0, W, H, 10, "#8a5a34"); rrect(g, 18, 18, W - 36, H - 36, 6, "#e3c79a");
  for (const [x, y, w, h, c] of [[0.08, 0.1, 0.22, 0.3, "#fbf7ec"], [0.08, 0.5, 0.22, 0.38, "#bfe0fb"], [0.72, 0.12, 0.2, 0.34, "#fbecc8"], [0.72, 0.55, 0.2, 0.32, "#fbf7ec"]] as [number, number, number, number, string][]) {
    rrect(g, W * x, H * y, W * w, H * h, 4, c); for (let i = 0; i < 4; i++) { g.fillStyle = "#b8ab96"; g.fillRect(W * (x + 0.02), H * (y + 0.06 + i * 0.06), W * (w - 0.05), 5); } }
  if (poster) {
    const x = W * 0.33, y = H * 0.08, w = W * 0.34, h = H * 0.84; rrect(g, x, y, w, h, 4, "#ffffff", INK, 4); g.fillStyle = "#d8322f"; g.fillRect(x, y + h * 0.06, w, h * 0.16);
    lt(g, "RECORD", x + w / 2, y + h * 0.14, h * 0.1, "#ffffff", 900, "center", w - 10);
    lt(g, "94 / 94", x + w / 2, y + h * 0.36, h * 0.13, "#1d1b22", 900, "center", w - 10); lt(g, "LOTS VENDUS", x + w / 2, y + h * 0.49, h * 0.07, "#1d1b22", 800, "center", w - 10);
    lt(g, "85 000 EUR", x + w / 2, y + h * 0.66, h * 0.1, "#d8322f", 900, "center", w - 10);
    const cw = w * 0.26; scan(g, "dracaufeu", x + w / 2 - cw / 2, y + h * 0.74, cw, h * 0.22);
    for (const [px, py] of [[x + 8, y + 8], [x + w - 8, y + 8], [x + 8, y + h - 8], [x + w - 8, y + h - 8]]) { g.fillStyle = "#d8322f"; g.beginPath(); g.arc(px, py, 7, 0, 7); g.fill(); }
  }
};
/** a half-timbered wall panel texture (W:H = 1:1): coloured infill between wood beams, with St Andrew crosses */
export const timber = (p: Pen, W: number, H: number, fill: string, seed: number) => {
  const g = p.g; g.fillStyle = fill; g.fillRect(0, 0, W, H);
  for (let i = 0; i < 40; i++) { g.fillStyle = `rgba(255,255,255,${0.05 * hsh(i, seed)})`; g.beginPath(); g.arc(hsh(i, seed + 1) * W, hsh(i, seed + 2) * H, 20 + 40 * hsh(i, seed + 3), 0, 7); g.fill(); }
  const B = "#7a4a26", bw = W * 0.05; g.fillStyle = B;
  for (const x of [0, 0.33, 0.66, 1]) g.fillRect(W * x - bw / 2, 0, bw, H);
  g.fillRect(0, 0, W, bw); g.fillRect(0, H - bw, W, bw); g.fillRect(0, H / 2 - bw / 2, W, bw * 0.8);
  g.strokeStyle = B; g.lineWidth = bw * 0.8; g.lineCap = "butt";
  const cross = (x0: number, x1: number, y0: number, y1: number) => { g.beginPath(); g.moveTo(W * x0, H * y0); g.lineTo(W * x1, H * y1); g.moveTo(W * x1, H * y0); g.lineTo(W * x0, H * y1); g.stroke(); };
  if (seed % 2) cross(0.33, 0.66, 0.02, 0.5); else { g.beginPath(); g.moveTo(0, H); g.lineTo(W * 0.33, H / 2); g.moveTo(W, H); g.lineTo(W * 0.66, H / 2); g.stroke(); }
  g.strokeStyle = "rgba(40,20,10,0.35)"; g.lineWidth = 3; for (const x of [0, 0.33, 0.66, 1]) { g.beginPath(); g.moveTo(W * x + bw / 2, 0); g.lineTo(W * x + bw / 2, H); g.stroke(); }
};
/** a shop sign board (W:H = 4:1) */
export const shopSign = (p: Pen, W: number, H: number, txt: string, bg: string) => { const g = p.g; rrect(g, 4, 4, W - 8, H - 8, 14, bg, "#6a4a1a", 6); font(g, 900, H * 0.5, "Georgia, serif"); g.textAlign = "center"; g.textBaseline = "middle"; g.fillStyle = "#fbf3dc"; g.fillText(txt, W / 2, H * 0.55, W - 30); };
/** window with flower box and shutters (W:H = 3:4) */
export const window2 = (p: Pen, W: number, H: number, shutter: string) => {
  const g = p.g; g.fillStyle = shutter; g.fillRect(0, 0, W * 0.22, H * 0.82); g.fillRect(W * 0.78, 0, W * 0.22, H * 0.82);
  g.fillStyle = "#f6f3ec"; g.fillRect(W * 0.22, 0, W * 0.56, H * 0.82); const gr = g.createLinearGradient(0, 0, 0, H); gr.addColorStop(0, "#9fd0f2"); gr.addColorStop(1, "#4f88c4");
  g.fillStyle = gr; g.fillRect(W * 0.27, H * 0.04, W * 0.46, H * 0.74); g.fillStyle = "#f6f3ec"; g.fillRect(W * 0.49, H * 0.04, W * 0.03, H * 0.74); g.fillRect(W * 0.27, H * 0.38, W * 0.46, H * 0.03);
  g.fillStyle = "#8a5a34"; g.fillRect(W * 0.18, H * 0.82, W * 0.64, H * 0.12);
  for (let i = 0; i < 6; i++) { g.fillStyle = "#3f9a45"; g.beginPath(); g.arc(W * (0.24 + i * 0.105), H * 0.82, W * 0.06, 0, 7); g.fill(); g.fillStyle = i % 2 ? "#e2453c" : "#f28ab0"; g.beginPath(); g.arc(W * (0.24 + i * 0.105), H * 0.79, W * 0.04, 0, 7); g.fill(); }
};
// ---------------- kitchen and bedroom ----------------
/** the cake flag (W:H = 3:2): a paper pennant with a price */
export const flag = (p: Pen, W: number, H: number, v: number) => {
  const g = p.g; g.fillStyle = "#fbf7ec"; g.strokeStyle = INK; g.lineWidth = 5; g.beginPath(); g.moveTo(4, 4); g.lineTo(W - 4, H / 2); g.lineTo(4, H - 4); g.closePath(); g.fill(); g.stroke();
  lt(g, `${v} EUR`, W * 0.38, H / 2 + 2, H * (v >= 10 ? 0.26 : 0.3), "#d8322f", 900, "center", W * 0.6);
};
/** a kid's drawing on the fridge (W:H = 3:4) */
export const drawing = (p: Pen, W: number, H: number, k: number) => {
  const g = p.g; g.fillStyle = "#fbf7ec"; g.fillRect(0, 0, W, H); g.lineWidth = 8; g.lineCap = "round";
  g.strokeStyle = ["#e2453c", "#3f78d8", "#2f9a55"][k % 3]; g.beginPath(); g.arc(W / 2, H * 0.35, W * 0.2, 0, 7); g.stroke();
  g.beginPath(); g.moveTo(W / 2, H * 0.55); g.lineTo(W / 2, H * 0.8); g.moveTo(W * 0.3, H * 0.65); g.lineTo(W * 0.7, H * 0.65); g.stroke();
  g.fillStyle = "#f2c23a"; g.beginPath(); g.arc(W * 0.82, H * 0.14, W * 0.1, 0, 7); g.fill();
};
/** a generic cartoon-monster poster under a big sun (no logo) (W:H = 3:4) */
export const monsterPoster = (p: Pen, W: number, H: number) => {
  const g = p.g; const gr = g.createLinearGradient(0, 0, 0, H); gr.addColorStop(0, "#f6c86a"); gr.addColorStop(1, "#f2785a"); g.fillStyle = gr; g.fillRect(0, 0, W, H);
  g.fillStyle = "#fff3b0"; g.beginPath(); g.arc(W / 2, H * 0.3, W * 0.28, 0, 7); g.fill();
  g.fillStyle = "#f2c23a"; g.strokeStyle = INK; g.lineWidth = 8; g.beginPath(); g.ellipse(W / 2, H * 0.62, W * 0.24, H * 0.18, 0, 0, 7); g.fill(); g.stroke();
  g.beginPath(); g.moveTo(W * 0.34, H * 0.48); g.lineTo(W * 0.26, H * 0.3); g.lineTo(W * 0.42, H * 0.45); g.closePath(); g.fill(); g.stroke();
  g.beginPath(); g.moveTo(W * 0.66, H * 0.48); g.lineTo(W * 0.74, H * 0.3); g.lineTo(W * 0.58, H * 0.45); g.closePath(); g.fill(); g.stroke();
  g.fillStyle = INK; g.beginPath(); g.arc(W * 0.43, H * 0.6, W * 0.025, 0, 7); g.arc(W * 0.57, H * 0.6, W * 0.025, 0, 7); g.fill();
  g.fillStyle = "#e2453c"; g.beginPath(); g.arc(W * 0.35, H * 0.66, W * 0.035, 0, 7); g.arc(W * 0.65, H * 0.66, W * 0.035, 0, 7); g.fill();
};
/** the binder's right page: a 9-pocket sheet with real French scans, the middle pocket empty or holding the Dracaufeu */
export const binderPage = (p: Pen, W: number, H: number, withZard: boolean) => {
  const g = p.g; rrect(g, 0, 0, W, H, 6, "#d8322f", INK, 5); rrect(g, 12, 12, W - 24, H - 24, 4, "#eef4f8");
  const cw = (W - 48) / 3, ch = (H - 48) / 3; const names = ["tortank", "florizarre", "", "pikachu", "MID", "", "", "", "zard_base"];
  for (let r = 0; r < 3; r++) for (let c = 0; c < 3; c++) { const x = 16 + c * (cw + 8), y = 16 + r * (ch + 8), n = names[r * 3 + c];
    rrect(g, x, y, cw, ch, 4, "#dfe8ee", "#b8c6d2", 2);
    if (n === "MID") { if (withZard) scan(g, "dracaufeu", x + 4, y + 4, cw - 8, ch - 8); } else if (n) scan(g, n, x + 4, y + 4, cw - 8, ch - 8); }
};
