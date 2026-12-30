import { panel, portal, sprite, robot, orb, box, red, gold, mint, ring, label } from './art.js';
import { ray, half } from './raycasting.js';
import { walls } from './map.js';
export function draw(c, s, img, t) {
  box(c, 0, 0, 960, 540, '#001d2188');
  const solid = walls(s);
  for (const bot of s.bots) {
    c.beginPath();
    c.moveTo(bot.x, bot.y);
    for (let i = 0; i <= 80; i++) {
      const a = bot.direction + half * (i / 40 - 1),
        r = ray(bot, a, solid);
      c.lineTo(bot.x + Math.cos(a) * r, bot.y + Math.sin(a) * r);
    }
    c.closePath();
    c.fillStyle = bot.state === 'ALERT' ? '#ff223398' : '#ff434347';
    c.fill();
    c.strokeStyle = '#ff656588';
    c.lineWidth = 1;
    c.stroke();
    sprite(c, img.guard, bot.x, bot.y, 36, 36, bot.direction);
    if (bot.state === 'ALERT') label(c, bot.x, bot.y - 22, '!', red, 22);
  }
  for (const wall of solid) panel(c, wall, wall === s.door ? gold : '#568984');
  for (const card of s.items) {
    ring(c, card.x, card.y, 21 + Math.sin(t * 4) * 3, gold);
    sprite(c, img.card, card.x, card.y, 30, 20);
  }
  portal(c, s.exit, s.open, t);
  robot(c, img.hero, s.p, t);
}
