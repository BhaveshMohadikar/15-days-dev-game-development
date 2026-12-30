import { box, orb, ring, sprite, panel, portal, cyan, mint, red } from './art.js';
export function draw(c, s, img, t) {
  box(c, 0, 0, 960, 540, '#080b1a80');
  for (let i = 0; i < 46; i++) orb(c, i * 233 % 960, (5400 + i * 125 - t * 24 % 540) % 540, 1.4, cyan, 6);
  for (const wall of s.walls) panel(c, wall, s.lifts.includes(wall) ? '#c59aff' : cyan);
  for (const [x, side, w] of s.spikes) {
    c.save();
    c.translate(x, side === 1 ? 480 : 60);
    c.scale(1, side);
    const teeth = Math.ceil(w / 15);
    for (let i = 0; i < teeth; i++) sprite(c, img.spike, (i + .5) * w / teeth, -12, w / teeth, 24);
    c.restore();
  }
  for (const g of s.gems) {
    orb(c, g.x, g.y, 6, mint, 24);
    sprite(c, img.gem, g.x, g.y + Math.sin(t * 4) * 3, 26, 34);
  }
  portal(c, s.exit, !s.gems.length, t);
  const p = s.p;
  if (s.delay > 0) {
    ring(c, p.x, p.y, 55 - s.delay * 90, red, 3);
    return;
  }
  for (const [x, y] of p.trail) orb(c, x, y, 7, '#ad6bff20');
  c.translate(p.x, p.y);
  if (p.flash) {
    ring(c, 0, 0, 44 - p.flash * 105, "#bf87ff", 2);
    c.rotate(Math.PI * p.flash / .24);
  }
  c.scale(1, p.gravity);
  for (const side of [-1, 1]) box(c, side * 7 - 4, 8, 8, 7 + (p.vx ? Math.sin(t * 20) * side * 2 : 0), '#abb8de', 2);
  sprite(c, img.hero, 0, -3, 32, 28);
}
