import { sprite } from './art.js';
export function debris(c, rocks, img, t) {
  for (const b of rocks) sprite(c, img, b.x, b.y, b.r * 2, b.r * 2, t * .12 + b.x);
}
