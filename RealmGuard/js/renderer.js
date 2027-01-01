import { terrain } from './map.js';
import { box, orb, ring, sprite, label, gold, mint } from './art.js';
export function draw(c, s, img, t) {
  terrain(c, s, img);
  if (s.selected) {
    const pad = s.selected,
      r = (pad.tower || s.towers[s.choice]).range;
    orb(c, pad.x, pad.y, r, '#fffac42a');
    ring(c, pad.x, pad.y, r, '#fff3a7');
  }
  for (const pad of s.pads) {
    orb(c, pad.x, pad.y, 31, '#402e20aa');
    ring(c, pad.x, pad.y, 30, pad === s.selected ? mint : gold, 3);
    if (pad.tower) sprite(c, img['tower' + pad.tower.type], pad.x, pad.y - 12, 74);else label(c, pad.x, pad.y + 9, '+', gold, 30);
  }
  for (const e of s.army) {
    const size = e.type === 2 ? 52 : 40;
    sprite(c, img['enemy' + e.type], e.x, e.y + Math.sin(t * 15) * 2, size);
    box(c, e.x - 18, e.y - 29, 36, 5, '#351609');
    box(c, e.x - 18, e.y - 29, 36 * e.health / s.enemies[e.type].health, 5, '#ff5454');
  }
  for (const shot of s.shots) orb(c, shot.x, shot.y, [4, 8, 6][shot.tower.type], ['#fff6bb', '#302923', '#da81ff'][shot.tower.type], 9);
}
