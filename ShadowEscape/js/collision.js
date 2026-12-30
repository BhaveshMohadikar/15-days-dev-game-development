export function overlaps(p, [x, y, w, h], r = 15) {
  return p.x + r > x && p.x - r < x + w && p.y + r > y && p.y - r < y + h;
}
