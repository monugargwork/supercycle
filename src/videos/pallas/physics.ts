// S01: the two decks burst. Rigid-body bake (cannon-es, 240 Hz), sampled per video frame: a pure function of the frame number.
import * as CANNON from "cannon-es";
import { FPS, V3, HL, CW, CH, SLAM1 } from "./story";
export type Pose = { p: V3; q: [number, number, number, number] };
export const NBURST = 24;
const STEP = 1 / 240, SUB = Math.round(1 / FPS / STEP), N = 110;
const hh = (i: number, s = 0) => { const v = Math.sin(i * 127.1 + s * 311.7) * 43758.5453; return v - Math.floor(v); };
let T: Pose[][] | null = null;
const tracks = (): Pose[][] => {
  if (T) return T;
  const w = new CANNON.World({ gravity: new CANNON.Vec3(0, -9.82, 0) });
  w.defaultContactMaterial.friction = 0.5; w.defaultContactMaterial.restitution = 0.15; (w.solver as CANNON.GSSolver).iterations = 20; w.allowSleep = true;
  const st = (x: number, y: number, z: number, sx: number, sy: number, sz: number) => { const b = new CANNON.Body({ mass: 0, shape: new CANNON.Box(new CANNON.Vec3(sx / 2, sy / 2, sz / 2)) }); b.position.set(x, y, z); w.addBody(b); };
  const [fx, fz] = HL.final, SY = HL.stage_y, top = SY + HL.top;
  st(fx, top - 0.05, fz, HL.tab[0], 0.1, HL.tab[1]); st(0, SY - 0.5, -7.2, 10, 1, 3.6); st(0, -0.5, 0, 14, 1, 30);
  st(fx, top + 0.14, fz - 0.1, 0.4, 0.28, 0.08);
  const bodies: CANNON.Body[] = [];
  for (let i = 0; i < NBURST; i++) {
    const sd = i % 2 ? 1 : -1, b = new CANNON.Body({ mass: 0.02, shape: new CANNON.Box(new CANNON.Vec3(CW / 2, CH / 2, 0.004)), linearDamping: 0.32, angularDamping: 0.3 });
    b.position.set(fx + sd * 0.3, top + 0.02 + 0.05 * Math.floor(i / 2), fz + 0.08); b.quaternion.setFromEuler(Math.PI / 2, 0, 0);
    b.velocity.set(sd * (-1.1 + 2.0 * hh(i, 1)), 1.8 + 2.6 * hh(i, 2), 0.05 + 1.5 * hh(i, 3) - 0.3 * hh(i, 7)); b.angularVelocity.set(14 * (hh(i, 4) - 0.5), 12 * (hh(i, 5) - 0.5), 14 * (hh(i, 6) - 0.5));
    b.allowSleep = true; b.sleepSpeedLimit = 0.08; b.sleepTimeLimit = 0.3; w.addBody(b); bodies.push(b);
  }
  T = bodies.map(() => []);
  const rec = () => bodies.forEach((b, i) => T![i].push({ p: [b.position.x, b.position.y, b.position.z], q: [b.quaternion.x, b.quaternion.y, b.quaternion.z, b.quaternion.w] }));
  rec(); for (let k = 0; k < N; k++) { for (let s = 0; s < SUB; s++) w.step(STEP); rec(); }
  return T;
};
/** card i's pose (world = hall frame, origin 0) at frame f >= SLAM1; later shots hold the rest pose */
export const burstAt = (i: number, f: number): Pose => { const t = tracks()[i]; return t[Math.max(0, Math.min(t.length - 1, f - SLAM1))]; };
