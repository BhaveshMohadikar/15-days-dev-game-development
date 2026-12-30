import { overlaps } from './collision.js';
export function platforms(data) {
  return [[0, 0, 960, 60], [0, 480, 960, 60], ...data.ledges, ...data.lifts];
}
export function move(s, dt) {
  const p = s.p;
  s.time += dt;
  for (const lift of s.lifts) {
    const old = lift[1];
    lift[1] = lift.origin + Math.sin(s.time * 1.8) * 105;
    if (p.support === lift) {
      p.y += lift[1] - old;
    } else if (overlaps(p, lift)) {
      // A rising or falling face can reach the robot before its own step.
      p.y = lift[1] < old ? lift[1] - 15 : lift[1] + lift[3] + 15;
      p.vy = 0;
    }
  }
}
export function resolve(p, walls, dt) {
  p.x = Math.max(15, Math.min(945, p.x + p.vx * dt));
  for (const wall of walls) if (overlaps(p, wall)) {
    p.x = p.vx > 0 ? wall[0] - 15 : wall[0] + wall[2] + 15;
    p.vx = 0;
  }
  p.y += p.vy * dt;
  p.support = null;
  p.grounded = false;
  for (const wall of walls) if (overlaps(p, wall)) {
    const below = p.y > wall[1] + wall[3] / 2;
    p.y = below ? wall[1] + wall[3] + 15 : wall[1] - 15;
    p.vy = 0;
    p.grounded = below ? p.gravity < 0 : p.gravity > 0;
    if (p.grounded) p.support = wall;
  }
}
