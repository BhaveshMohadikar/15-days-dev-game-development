import { distance } from './art.js';
export const impact = (p, objects) => objects.some(b => distance(p, b) <= b.r + 13);
