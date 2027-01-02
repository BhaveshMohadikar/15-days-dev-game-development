import { orb, sprite, ring, gold, cyan, mint, box, red } from './art.js';
import { camera } from './camera.js';
import { planet } from './planets.js';
import { debris } from './asteroids.js';
export function draw(c, s, img, t) {
  const p = s.p,
    offset = camera(p);
  box(c, 0, 0, 960, 540, '#03071266');
  for (let i = 0; i < 96; i++) orb(c, (960 + i * 373 - p.x * .13 + t * 2) % 960, (540 + i * 163 - p.y * .15) % 540, i % 3 ? .65 : 1.3, '#e1f3ff');
  c.translate(offset.x, offset.y);
  c.strokeStyle = red;
  c.lineWidth = 4;
  c.strokeRect(-550, -310, 1100, 620);
  for (const b of s.planets) planet(c, b, img.planet);
  debris(c, s.asteroids, img.rock, t);
  sprite(c, img.station, 0, 0, 106, 76);
  ring(c, 0, 0, 60, s.people.length ? cyan : mint);
  for (const a of s.people) {
    ring(c, a.x, a.y, 52, '#facc1566');
    ring(c, a.x, a.y, 19 + 12 * (t % 1), gold);
    sprite(c, img.crew, a.x, a.y, 32, 34, Math.sin(t) * .22);
  }
  for (const f of s.flames) orb(c, f.x, f.y, f.life * 23, '#ff892f', 6);
  c.beginPath();
  c.moveTo(p.x, p.y);
  c.lineTo(p.x + p.vx * .55, p.y + p.vy * .55);
  c.strokeStyle = cyan;
  c.stroke();
  sprite(c, img.hero, p.x, p.y, 44, 36, p.angle);
}
