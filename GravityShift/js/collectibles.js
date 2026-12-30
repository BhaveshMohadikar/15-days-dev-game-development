import { distance } from './art.js';
export function collect(s) {
  const left = s.gems.filter(g => distance(s.p, g) > 29);
  if (left.length < s.gems.length) s.sound = 'goal';
  s.gems = left;
  return left.length === 0;
}
