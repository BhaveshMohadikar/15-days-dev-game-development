import { gravity } from './gravity.js';
import { engine } from './spacecraft.js';
export function integrate(s, k, dt) {
  const p = s.p,
    g = gravity(p, s.planets),
    a = engine(p, k, dt);
  p.vx += (g.x + a.x) * dt;
  p.vy += (g.y + a.y) * dt;
  p.x += p.vx * dt;
  p.y += p.vy * dt;
  s.speed = Math.hypot(p.vx, p.vy);
}
