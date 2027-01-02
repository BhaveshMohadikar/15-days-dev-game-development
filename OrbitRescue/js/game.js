import { integrate } from './physics.js';
import { impact } from './collision.js';
import { exhaust } from './particles.js';
import { interact } from './rescue.js';
import { distance } from './art.js';
export function create(data) {
  return {
    ...data,
    p: {
      x: 0,
      y: 0,
      vx: 0,
      vy: 0,
      angle: -Math.PI / 2,
      fuel: data.fuel
    },
    people: data.crew.map(([x, y]) => ({
      x,
      y
    })),
    asteroids: data.rocks.map(([x, y, r]) => ({
      x,
      y,
      r
    })),
    speed: 0,
    flames: [],
    notice: 0
  };
}
export function update(s, k, key, dt) {
  if (k.w && !s.p.burning) s.sound = 'action';
  integrate(s, k, dt);
  exhaust(s, dt);
  s.notice -= dt;
  if (impact(s.p, [...s.planets, ...s.asteroids])) s.message = 'Hull breach';else if (Math.abs(s.p.x) > 550 || Math.abs(s.p.y) > 310) s.message = 'Outside radio range';else if (!s.p.fuel) s.message = 'Fuel depleted';
  if (s.message) {
    s.result = 'loss';
    return;
  }
  if (key === 'space') interact(s);
}
export function status(s, t) {
  const p = s.p;
  return ['Fuel <progress value="' + p.fuel + '" max="' + s.fuel + '"></progress>', s.speed.toFixed(0) + ' u/s', 'Crew ' + (3 - s.people.length) + '/3', t.toFixed(1) + ' s', 'Home ' + Math.round(distance(s.station, p)), Math.round((p.angle * 180 / Math.PI % 360 + 450) % 360) + '°', s.notice > 0 ? s.note : s.people.length ? 'Rescue ≤52' : 'Dock ≤60 · speed ≤85'];
}
