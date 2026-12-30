import { clamp } from './art.js';
export function accelerate(p, k, dt) {
  const dir = Number(!!k.d) - Number(!!k.a);
  const target = dir * 215;
  p.vx += clamp(target - p.vx, -1600 * dt, 1600 * dt);
  p.vy = clamp(p.vy + p.gravity * 1350 * dt, -620, 620);
}
