import { distance } from './art.js';
export function target(pad, army) {
  let first = null;
  for (const e of army) {
    if (e.health > 0 && distance(pad, e) <= pad.tower.range && (!first || first.travel < e.travel)) first = e;
  }
  return first;
}
