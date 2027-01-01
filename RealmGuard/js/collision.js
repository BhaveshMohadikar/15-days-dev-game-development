import { distance } from './art.js';
export function siteAt(s, point) {
  return s.pads.find(site => distance(site, point) <= 37);
}
