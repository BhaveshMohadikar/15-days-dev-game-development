import { sprite, orb, ring } from './art.js';
export function planet(c, b, img) {
  orb(c, b.x, b.y, b.r, '#56bfff', 28);
  sprite(c, img, b.x, b.y, b.r * 2);
  ring(c, b.x, b.y, b.r, '#acddff');
}
