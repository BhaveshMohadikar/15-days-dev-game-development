import { distance } from './art.js';
export function march(s, e, dt) {
  const [x, y] = s.path[e.next];
  const d = distance(e, {
      x,
      y
    }),
    step = Math.min(e.speed * dt, d);
  e.x += (x - e.x) * step / d;
  e.y += (y - e.y) * step / d;
  e.travel += step;
  if (step === d && ++e.next === s.path.length) {
    s.health = Math.max(0, s.health - e.damage);
    e.health = 0;
    s.sound = 'hit';
  }
}
