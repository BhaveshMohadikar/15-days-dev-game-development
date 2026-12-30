import { overlaps } from './collision.js';
import { clamp } from './art.js';
export function walk(p, k, dt, walls) {
  const dx = Number(!!k.d) - Number(!!k.a),
    dy = Number(!!k.s) - Number(!!k.w);
  const length = Math.hypot(dx, dy);
  p.moving = length > 0;
  if (!length) return;
  p.direction = Math.atan2(dy, dx);
  for (const [axis, change, limit] of [['x', dx, 960], ['y', dy, 540]]) {
    const old = p[axis];
    p[axis] = clamp(old + change * 180 * dt / length, 15, limit - 15);
    if (walls.some(w => overlaps(p, w))) p[axis] = old;
  }
}
